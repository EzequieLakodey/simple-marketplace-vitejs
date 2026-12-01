import {
    fetchMpPayment,
    finalizeMpPayment,
} from "../lib/mercadopago.js";

export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const paymentId = req.query.payment_id || req.query.collection_id;
        const externalReference = req.query.external_reference;

        if (!paymentId) {
            return res.status(400).json({ error: "Missing payment_id." });
        }

        let payment;

        try {
            payment = await fetchMpPayment(paymentId);
        } catch (error) {
            return res
                .status(error.status === 404 ? 404 : 500)
                .json({ error: error.message });
        }

        if (
            externalReference &&
            payment.external_reference &&
            payment.external_reference !== externalReference
        ) {
            return res.status(400).json({ error: "Order mismatch." });
        }

        if (payment.status !== "approved") {
            return res.status(200).json({
                paid: false,
                status: payment.status,
                orderId: null,
            });
        }

        const result = await finalizeMpPayment(
            payment,
            "mercadopago_success"
        );

        return res.status(200).json({
            paid: true,
            status: payment.status,
            orderId: result.orderId || null,
            alreadyProcessed: Boolean(result.alreadyProcessed),
        });
    } catch (error) {
        console.error("verify-mp-payment:", error);
        return res.status(500).json({ error: error.message });
    }
}
