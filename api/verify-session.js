import Stripe from "stripe";

import { finalizeOrder } from "../lib/finalizeOrder.js";

const getStripe = () => {
    const secretKey =
        process.env.STRIPE_SECRET_KEY || process.env.STRIPE_API;

    if (!secretKey) {
        throw new Error("Stripe secret key is not configured.");
    }

    return new Stripe(secretKey);
};

export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const stripe = getStripe();
        const sessionId = req.query.session_id;

        if (!sessionId) {
            return res.status(400).json({ error: "Missing session_id." });
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ["line_items"],
        });

        let finalization = { processed: false, orderId: null };

        if (session.payment_status === "paid") {
            finalization = await finalizeOrder({
                session,
                source: "success",
            });
        }

        return res.status(200).json({
            paid: session.payment_status === "paid",
            status: session.payment_status,
            sessionId: session.id,
            orderId: finalization.orderId || null,
            alreadyProcessed: Boolean(finalization.alreadyProcessed),
            amountTotal: session.amount_total,
            currency: session.currency,
            userId: session.client_reference_id,
            customerEmail: session.customer_details?.email,
            items:
                session.line_items?.data?.map((item) => ({
                    description: item.description,
                    quantity: item.quantity,
                    amount: item.amount_total,
                })) || [],
        });
    } catch (error) {
        console.error("verify-session:", error);
        return res.status(500).json({ error: error.message });
    }
}
