import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

let cachedDb;

export const getDb = () => {
    if (cachedDb) {
        return cachedDb;
    }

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

    cachedDb = getFirestore();
    return cachedDb;
};
