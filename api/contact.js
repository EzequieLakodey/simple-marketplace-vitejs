import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

const LIMIT = 5;
const WINDOW = "10 m";
const WINDOW_MS = 10 * 60 * 1000;
const fallbackHits = new Map();

let rateLimiter;

const getRateLimiter = () => {
    if (rateLimiter !== undefined) {
        return rateLimiter;
    }

    const url =
        process.env.KV_REST_API_URL ||
        process.env.UPSTASH_REDIS_REST_URL;
    const token =
        process.env.KV_REST_API_TOKEN ||
        process.env.UPSTASH_REDIS_REST_TOKEN;

    if (!url || !token) {
        rateLimiter = null;
        return null;
    }

    rateLimiter = new Ratelimit({
        redis: new Redis({ url, token }),
        limiter: Ratelimit.slidingWindow(LIMIT, WINDOW),
        analytics: false,
        prefix: "simple-marketplace:contact",
    });

    return rateLimiter;
};

const fallbackRateLimit = (ip) => {
    const now = Date.now();
    const recent = (fallbackHits.get(ip) || []).filter(
        (timestamp) => now - timestamp < WINDOW_MS,
    );

    if (recent.length >= LIMIT) {
        fallbackHits.set(ip, recent);
        return false;
    }

    recent.push(now);
    fallbackHits.set(ip, recent);
    return true;
};

const getDb = () => {
    if (getApps().length === 0) {
        const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;

        if (!rawServiceAccount) {
            throw new Error("FIREBASE_SERVICE_ACCOUNT is not configured.");
        }

        let serviceAccount;

        try {
            serviceAccount = JSON.parse(rawServiceAccount);
        } catch {
            throw new Error("FIREBASE_SERVICE_ACCOUNT is not valid JSON.");
        }

        initializeApp({ credential: cert(serviceAccount) });
    }

    return getFirestore();
};

const getClientIp = (req) => {
    const forwarded = req.headers["x-forwarded-for"];

    if (typeof forwarded === "string" && forwarded.length > 0) {
        return forwarded.split(",")[0].trim();
    }

    if (Array.isArray(forwarded) && forwarded.length > 0) {
        return forwarded[0];
    }

    return req.socket?.remoteAddress || "unknown";
};

const sanitize = (value) =>
    String(value ?? "")
        .trim()
        .replace(/\s+/g, " ");

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const body =
            typeof req.body === "string" ? JSON.parse(req.body) : req.body;

        if (body?.website) {
            return res.status(200).json({ ok: true });
        }

        const elapsed = Number(body?.elapsedMs);

        if (Number.isFinite(elapsed) && elapsed < 1500) {
            return res.status(200).json({ ok: true });
        }

        const name = sanitize(body?.name);
        const email = sanitize(body?.email).toLowerCase();
        const subject = sanitize(body?.subject);
        const message = String(body?.message ?? "").trim();

        const invalidFields = [];

        if (name.length < 2 || name.length > 80) {
            invalidFields.push("name");
        }

        if (!isEmail(email) || email.length > 160) {
            invalidFields.push("email");
        }

        if (subject.length < 3 || subject.length > 120) {
            invalidFields.push("subject");
        }

        if (message.length < 10 || message.length > 2000) {
            invalidFields.push("message");
        }

        if (invalidFields.length > 0) {
            return res.status(400).json({
                error: "Invalid fields",
                fields: invalidFields,
            });
        }

        const ip = getClientIp(req);
        const limiter = getRateLimiter();

        if (limiter) {
            const { success } = await limiter.limit(ip);

            if (!success) {
                return res.status(429).json({ error: "Too many requests" });
            }
        } else if (!fallbackRateLimit(ip)) {
            return res.status(429).json({ error: "Too many requests" });
        }

        const db = getDb();
        const doc = await db.collection("messages").add({
            name,
            email,
            subject,
            message,
            status: "new",
            createdAt: FieldValue.serverTimestamp(),
            userAgent: sanitize(req.headers["user-agent"]).slice(0, 200),
        });

        return res.status(200).json({ ok: true, id: doc.id });
    } catch (error) {
        console.error("contact:", error);

        const message = error.message || "";
        let reason = "unknown";

        if (/FIREBASE_SERVICE_ACCOUNT is not configured/.test(message)) {
            reason = "missing_service_account";
        } else if (/FIREBASE_SERVICE_ACCOUNT is not valid JSON/.test(message)) {
            reason = "invalid_service_account";
        }

        const status =
            reason === "missing_service_account" ||
            reason === "invalid_service_account"
                ? 503
                : 500;

        return res.status(status).json({
            error: "Could not send message",
            reason,
        });
    }
}
