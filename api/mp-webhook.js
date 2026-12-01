import {
    fetchMpPayment,
    finalizeMpPayment,
} from "../lib/mercadopago.js";

const getNotificationData = (req) => {
    const body =
        typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body;
    const type =
        body?.type || body?.topic || req.query.type || req.query.topic;
    const paymentId =
        body?.data?.id ||
        req.query["data.id"] ||
        req.query.id ||
        req.query["data[id]"];

    return { type, paymentId };
};

export default async function handler(req, res) {
    if (req.method !== "POST" && req.method !== "GET") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { type, paymentId } = getNotificationData(req);

        if (type !== "payment" || !paymentId) {
            return res.status(200).json({
                received: true,
                ignored: type || "unknown",
            });
        }

        let payment;

        try {
            payment = await fetchMpPayment(paymentId);
        } catch (error) {
            if (error.status === 404) {
                return res.status(200).json({
                    received: true,
                    ignored: "payment_not_found",
                });
            }

            throw error;
        }

        const result = await finalizeMpPayment(
            payment,
            "mercadopago_webhook"
        );

        return res.status(200).json({ received: true, ...result });
    } catch (error) {
        console.error("mp-webhook:", error);
        return res.status(500).json({ error: "Webhook handler failed" });
    }
}
