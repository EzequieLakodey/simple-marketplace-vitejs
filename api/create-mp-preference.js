import {
    buildCheckoutDraft,
    deletePendingOrder,
    getSiteUrl,
    savePendingOrder,
} from "../lib/checkout.js";
import { getMpAccessToken } from "../lib/mercadopago.js";

const MP_PREFERENCES_URL = "https://api.mercadopago.com/checkout/preferences";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    let orderId;

    try {
        const body =
            typeof req.body === "string" ? JSON.parse(req.body) : req.body;
        const { items, customer, userId } = body || {};

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: "Cart is empty." });
        }

        const draft = await buildCheckoutDraft(items);
        orderId = draft.orderId;

        await savePendingOrder({
            orderId,
            validatedItems: draft.validatedItems,
            totals: draft.totals,
            customer,
            userId,
        });

        const siteUrl = getSiteUrl();
        const preferenceItems = draft.validatedItems.map(
            ({ product, quantity }) => ({
                title: product.title,
                quantity,
                unit_price: Number(product.price),
                currency_id: "ARS",
            })
        );

        if (draft.totals.tax > 0) {
            preferenceItems.push({
                title: "Impuestos",
                quantity: 1,
                unit_price: Number(draft.totals.tax),
                currency_id: "ARS",
            });
        }

        const payer = {};

        if (customer?.email) {
            payer.email = customer.email;
        }

        if (customer?.name) {
            payer.name = customer.name;
        }

        if (customer?.lastName) {
            payer.surname = customer.lastName;
        }

        const preference = {
            items: preferenceItems,
            payer,
            external_reference: orderId,
            metadata: {
                orderId,
                userId: userId || "",
            },
            back_urls: {
                success: `${siteUrl}/checkout/success?provider=mercadopago`,
                failure: `${siteUrl}/checkout/cancel?provider=mercadopago`,
                pending: `${siteUrl}/checkout/success?provider=mercadopago&pending=1`,
            },
            auto_return: "approved",
            notification_url: `${siteUrl}/api/mp-webhook`,
            statement_descriptor: "SIMPLE MARKETPLACE",
        };

        const accessToken = getMpAccessToken();
        const mpResponse = await fetch(MP_PREFERENCES_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(preference),
        });

        const preferenceData = await mpResponse.json();

        if (!mpResponse.ok) {
            throw new Error(
                preferenceData?.message ||
                    "Mercado Pago could not create the preference."
            );
        }

        const useSandbox = process.env.MP_SANDBOX === "true";
        const initPoint = useSandbox
            ? preferenceData.sandbox_init_point || preferenceData.init_point
            : preferenceData.init_point;

        return res.status(200).json({
            init_point: initPoint,
            orderId,
            subtotal: draft.totals.subtotal,
            tax: draft.totals.tax,
            total: draft.totals.total,
            currency: "ars",
        });
    } catch (error) {
        console.error("create-mp-preference:", error);

        if (orderId) {
            await deletePendingOrder(orderId);
        }

        const isConfigError = /MP_ACCESS_TOKEN|FIREBASE_SERVICE_ACCOUNT/.test(
            error.message || ""
        );

        return res
            .status(isConfigError ? 503 : 502)
            .json({ error: error.message || "Could not start Mercado Pago." });
    }
}
