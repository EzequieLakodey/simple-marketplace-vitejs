import { FieldValue } from "firebase-admin/firestore";

import { getDb } from "./firebaseAdmin.js";

const buildFallbackItems = (session) => {
    const lineItems = session.line_items?.data || [];

    return lineItems.map((item) => {
        const quantity = Number(item.quantity) || 1;
        const amount = Number(item.amount_total) || 0;

        return {
            id: null,
            title: item.description || "Item",
            price: amount / 100 / (quantity || 1),
            count: quantity,
        };
    });
};

export const finalizeOrder = async ({
    session,
    source = "webhook",
    provider = "stripe",
    paymentReference,
}) => {
    const orderId = session?.metadata?.orderId || session?.id;

    if (!orderId) {
        return { processed: false, reason: "missing_order_id" };
    }

    if (session.payment_status !== "paid") {
        return { processed: false, reason: "unpaid" };
    }

    const db = getDb();
    const orderRef = db.collection("orders").doc(orderId);
    const pendingRef = db.collection("pendingOrders").doc(orderId);

    return db.runTransaction(async (transaction) => {
        const orderSnapshot = await transaction.get(orderRef);

        if (orderSnapshot.exists) {
            return { processed: true, orderId, alreadyProcessed: true };
        }

        const pendingSnapshot = await transaction.get(pendingRef);
        const pending = pendingSnapshot.exists ? pendingSnapshot.data() : null;

        const items =
            pending?.items?.length > 0
                ? pending.items
                : buildFallbackItems(session);
        const total =
            typeof pending?.total === "number"
                ? pending.total
                : (Number(session.amount_total) || 0) / 100;
        const subtotal =
            typeof pending?.subtotal === "number"
                ? pending.subtotal
                : total;
        const tax =
            typeof pending?.tax === "number" ? pending.tax : 0;
        const currency =
            pending?.currency || session.currency || "ars";
        const customer = pending?.customer || {
            email: session.customer_details?.email || "",
            name: session.customer_details?.name || "",
        };
        const userId =
            pending?.userId ||
            session.client_reference_id ||
            session.metadata?.userId ||
            "";

        const productUpdates = [];

        for (const item of items) {
            if (!item?.id) {
                continue;
            }

            const productRef = db.collection("products").doc(item.id);
            const productSnapshot = await transaction.get(productRef);

            if (!productSnapshot.exists) {
                continue;
            }

            const currentStock = Number(productSnapshot.data().stock) || 0;
            const quantity = Math.max(1, Number(item.count) || 1);

            productUpdates.push({
                ref: productRef,
                stock: Math.max(0, currentStock - quantity),
            });
        }

        productUpdates.forEach(({ ref, stock }) => {
            transaction.update(ref, { stock });
        });

        transaction.set(orderRef, {
            userId,
            items,
            subtotal,
            tax,
            total,
            currency,
            customer,
            stripeSessionId: provider === "stripe" ? session.id : null,
            paymentProvider: provider,
            paymentReference: paymentReference || session.id,
            status: "paid",
            stockDecremented: Boolean(pendingSnapshot.exists),
            finalizedBy: source,
            createdAt: FieldValue.serverTimestamp(),
        });

        if (pendingSnapshot.exists) {
            transaction.delete(pendingRef);
        }

        return { processed: true, orderId, alreadyProcessed: false };
    });
};
