import { randomUUID } from "node:crypto";
import Stripe from "stripe";
import { FieldValue } from "firebase-admin/firestore";

import { getDb } from "../lib/firebaseAdmin.js";
import {
    STORE_CURRENCY,
    calculateOrderTotals,
} from "../shared/tax.js";

const getStripe = () => {
    const secretKey =
        process.env.STRIPE_SECRET_KEY || process.env.STRIPE_API;

    if (!secretKey) {
        throw new Error("Stripe secret key is not configured.");
    }

    return new Stripe(secretKey);
};

const getSiteUrl = () => {
    if (process.env.PUBLIC_SITE_URL) {
        return process.env.PUBLIC_SITE_URL.replace(/\/$/, "");
    }

    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    }

    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL}`;
    }

    return "http://localhost:5173";
};

const getFirebaseConfig = () => {
    const projectId =
        process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID;
    const apiKey =
        process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY;

    if (!projectId || !apiKey) {
        throw new Error("Firebase project configuration is missing.");
    }

    return { projectId, apiKey };
};

const fetchProduct = async (id) => {
    const { projectId, apiKey } = getFirebaseConfig();
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/products/${encodeURIComponent(
        id
    )}?key=${apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Product ${id} was not found.`);
    }

    const document = await response.json();
    const fields = document.fields || {};

    const price = Number(
        fields.price?.doubleValue ?? fields.price?.integerValue ?? 0
    );
    const title = fields.title?.stringValue;
    const image = fields.image?.stringValue;
    const rawTaxRate = Number(
        fields.taxRate?.doubleValue ?? fields.taxRate?.integerValue ?? 21
    );
    const taxRate = Number.isFinite(rawTaxRate) ? rawTaxRate : 21;

    if (!title || !Number.isFinite(price) || price <= 0) {
        throw new Error(`Product ${id} is invalid.`);
    }

    return { id, title, price, image, taxRate };
};

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const stripe = getStripe();
        const siteUrl = getSiteUrl();
        const body =
            typeof req.body === "string" ? JSON.parse(req.body) : req.body;
        const { items, customer, userId } = body || {};

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: "Cart is empty." });
        }

        const validatedItems = await Promise.all(
            items.map(async (item) => {
                const product = await fetchProduct(item.id);
                const quantity = Math.min(
                    99,
                    Math.max(1, Math.floor(Number(item.quantity) || 1))
                );

                return { product, quantity };
            })
        );

        const totals = calculateOrderTotals(
            validatedItems.map(({ product, quantity }) => ({
                price: product.price,
                count: quantity,
                taxRate: product.taxRate,
            }))
        );

        const lineItems = validatedItems.map(({ product, quantity }) => ({
            quantity,
            price_data: {
                currency: STORE_CURRENCY,
                unit_amount: Math.round(product.price * 100),
                product_data: {
                    name: product.title,
                    images:
                        product.image && product.image.startsWith("/")
                            ? [`${siteUrl}${product.image}`]
                            : product.image
                            ? [product.image]
                            : [],
                },
            },
        }));

        if (totals.taxCents > 0) {
            lineItems.push({
                quantity: 1,
                price_data: {
                    currency: STORE_CURRENCY,
                    unit_amount: totals.taxCents,
                    product_data: {
                        name: "Taxes",
                    },
                },
            });
        }

        const orderId = randomUUID();
        const pendingRef = getDb()
            .collection("pendingOrders")
            .doc(orderId);

        await pendingRef.set({
            userId: userId || "",
            items: validatedItems.map(({ product, quantity }) => ({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image || "",
                taxRate: product.taxRate,
                count: quantity,
            })),
            subtotal: totals.subtotal,
            tax: totals.tax,
            total: totals.total,
            currency: STORE_CURRENCY,
            customer: customer || {},
            status: "pending",
            createdAt: FieldValue.serverTimestamp(),
        });

        let session;

        try {
            session = await stripe.checkout.sessions.create({
                mode: "payment",
                line_items: lineItems,
                customer_email: customer?.email,
                client_reference_id: userId || undefined,
                metadata: {
                    userId: userId || "",
                    orderId,
                    customerName: `${customer?.name || ""} ${
                        customer?.lastName || ""
                    }`.trim(),
                },
                success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${siteUrl}/checkout/cancel`,
            });
        } catch (stripeError) {
            await pendingRef.delete().catch(() => {});
            throw stripeError;
        }

        return res.status(200).json({
            id: session.id,
            url: session.url,
            orderId,
            subtotal: totals.subtotal,
            tax: totals.tax,
            total: totals.total,
            currency: STORE_CURRENCY,
        });
    } catch (error) {
        console.error("create-checkout-session:", error);

        const isConfigError = /FIREBASE_SERVICE_ACCOUNT/.test(
            error.message || ""
        );

        return res
            .status(isConfigError ? 503 : 500)
            .json({ error: error.message });
    }
}
