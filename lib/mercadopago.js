import { finalizeOrder } from "./finalizeOrder.js";

export const getMpAccessToken = () => {
    const accessToken = process.env.MP_ACCESS_TOKEN;

    if (!accessToken) {
        throw new Error("MP_ACCESS_TOKEN is not configured.");
    }

    return accessToken;
};

export const fetchMpPayment = async (paymentId) => {
    const accessToken = getMpAccessToken();
    const response = await fetch(
        `https://api.mercadopago.com/v1/payments/${encodeURIComponent(
            paymentId
        )}`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    const payment = await response.json();

    if (!response.ok) {
        const error = new Error(
            payment?.message || `Mercado Pago payment ${paymentId} not found.`
        );
        error.status = response.status;
        throw error;
    }

    return payment;
};

export const toMpSession = (payment) => ({
    id: String(payment.id),
    payment_status: payment.status === "approved" ? "paid" : "unpaid",
    amount_total: Math.round(
        (Number(payment.transaction_amount) || 0) * 100
    ),
    currency: String(payment.currency_id || "ARS").toLowerCase(),
    metadata: {
        orderId: payment.external_reference || "",
        userId: payment.metadata?.user_id || payment.metadata?.userId || "",
    },
    client_reference_id: payment.external_reference || "",
    customer_details: {
        email: payment.payer?.email || "",
        name: [payment.payer?.first_name, payment.payer?.last_name]
            .filter(Boolean)
            .join(" "),
    },
    line_items: { data: [] },
});

export const finalizeMpPayment = async (payment, source = "mercadopago") => {
    if (!payment.external_reference) {
        return { processed: false, reason: "missing_external_reference" };
    }

    if (payment.status !== "approved") {
        return { processed: false, reason: payment.status || "not_approved" };
    }

    return finalizeOrder({
        session: toMpSession(payment),
        source,
        provider: "mercadopago",
        paymentReference: String(payment.id),
    });
};
