import Stripe from "stripe";

import { getDb } from "../lib/firebaseAdmin.js";
import { finalizeOrder } from "../lib/finalizeOrder.js";

export const config = {
    api: {
        bodyParser: false,
    },
};

const RELEVANT_EVENTS = new Set([
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
    "checkout.session.expired",
]);

const getStripe = () => {
    const secretKey =
        process.env.STRIPE_SECRET_KEY || process.env.STRIPE_API;

    if (!secretKey) {
        throw new Error("Stripe secret key is not configured.");
    }

    return new Stripe(secretKey);
};

const getWebhookSecret = () => {
    const secret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!secret) {
        throw new Error("STRIPE_WEBHOOK_SECRET is not configured.");
    }

    return secret;
};

const readRawBody = (req) =>
    new Promise((resolve, reject) => {
        if (req.readableEnded) {
            resolve(Buffer.alloc(0));
            return;
        }

        const chunks = [];

        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", () => resolve(Buffer.concat(chunks)));
        req.on("error", reject);
    });

const normalizeType = (type) => String(type || "").replace(/^v[12]\./, "");

const parseEvent = (stripe, rawBody, signature, secret) => {
    const parsedPayload = JSON.parse(rawBody.toString("utf8"));

    if (parsedPayload.object === "v2.core.event") {
        return {
            event: stripe.parseEventNotification(
                rawBody,
                signature,
                secret
            ),
            payloadStyle: "thin",
        };
    }

    return {
        event: stripe.webhooks.constructEvent(
            rawBody,
            signature,
            secret
        ),
        payloadStyle: "snapshot",
    };
};

const getSessionId = (event, payloadStyle) => {
    if (payloadStyle === "thin") {
        return event.related_object?.id || null;
    }

    const object = event?.data?.object;
    return object?.id || null;
};

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const stripe = getStripe();
        const signature = req.headers["stripe-signature"];

        if (!signature) {
            return res.status(400).json({
                error: "Missing stripe-signature",
                reason: "missing_signature",
            });
        }

        let rawBody = await readRawBody(req);

        if (rawBody.length === 0 && req.body) {
            if (Buffer.isBuffer(req.body)) {
                rawBody = req.body;
            } else if (typeof req.body === "string") {
                rawBody = Buffer.from(req.body);
            } else {
                rawBody = Buffer.from(JSON.stringify(req.body));
            }
        }

        let parsedEvent;

        try {
            parsedEvent = parseEvent(
                stripe,
                rawBody,
                signature,
                getWebhookSecret()
            );
        } catch (signatureError) {
            console.error(
                "stripe-webhook signature:",
                signatureError.message
            );

            return res.status(400).json({
                error: "Invalid signature",
                reason: "signature_failed",
            });
        }

        const { event, payloadStyle } = parsedEvent;
        const eventType = normalizeType(event.type);

        if (!RELEVANT_EVENTS.has(eventType)) {
            return res.status(200).json({
                received: true,
                ignored: eventType || event.type,
            });
        }

        const sessionId = getSessionId(event, payloadStyle);

        if (!sessionId) {
            return res.status(200).json({
                received: true,
                ignored: "missing_session_id",
            });
        }

        let session;

        try {
            session = await stripe.checkout.sessions.retrieve(sessionId, {
                expand: ["line_items"],
            });
        } catch (retrieveError) {
            if (retrieveError.code === "resource_missing") {
                return res.status(200).json({
                    received: true,
                    ignored: "session_not_found",
                });
            }

            throw retrieveError;
        }

        if (eventType === "checkout.session.expired") {
            const orderId = session.metadata?.orderId;

            if (orderId) {
                await getDb()
                    .collection("pendingOrders")
                    .doc(orderId)
                    .delete()
                    .catch(() => {});
            }

            return res.status(200).json({
                received: true,
                cleaned: Boolean(orderId),
            });
        }

        const result = await finalizeOrder({
            session,
            source: "webhook",
        });

        return res.status(200).json({ received: true, ...result });
    } catch (error) {
        console.error("stripe-webhook:", error);

        return res.status(500).json({
            error: "Webhook handler failed",
        });
    }
}
