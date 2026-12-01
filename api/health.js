export default function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const upstashUrl =
        process.env.UPSTASH_REDIS_REST_URL ||
        process.env.KV_REST_API_URL;
    const upstashToken =
        process.env.UPSTASH_REDIS_REST_TOKEN ||
        process.env.KV_REST_API_TOKEN;

    const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
    let serviceAccountValid = false;

    if (rawServiceAccount) {
        try {
            const serviceAccount = JSON.parse(rawServiceAccount);
            serviceAccountValid = Boolean(
                serviceAccount.project_id &&
                    serviceAccount.client_email &&
                    serviceAccount.private_key
            );
        } catch {
            serviceAccountValid = false;
        }
    }

    return res.status(200).json({
        ok: true,
        env: {
            stripe: Boolean(
                process.env.STRIPE_SECRET_KEY || process.env.STRIPE_API
            ),
            stripeWebhook: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
            mercadopago: Boolean(process.env.MP_ACCESS_TOKEN),
            firebaseServiceAccount: serviceAccountValid,
            firebaseServiceAccountConfigured: Boolean(rawServiceAccount),
            upstash: Boolean(upstashUrl && upstashToken),
            publicSiteUrl: Boolean(process.env.PUBLIC_SITE_URL),
        },
    });
}
