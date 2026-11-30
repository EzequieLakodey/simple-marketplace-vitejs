import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const DEMO_EMAIL = 'demo@simple-marketplace.dev';
const DEMO_PASSWORD = 'Demo1234!';
const DEMO_NAME = 'Demo Shopper';

const serviceAccountPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    join(homedir(), '.config', 'simple-marketplace', 'service-account.json');

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

initializeApp({ credential: cert(serviceAccount) });

const auth = getAuth();
const db = getFirestore();

let user;

try {
    user = await auth.createUser({
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
        displayName: DEMO_NAME,
    });
} catch (error) {
    if (error.code === 'auth/email-already-exists') {
        user = await auth.getUserByEmail(DEMO_EMAIL);
    } else {
        throw error;
    }
}

await db.doc(`users/${user.uid}`).set(
    {
        displayName: DEMO_NAME,
        email: DEMO_EMAIL,
        createdAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
);

console.log(`Demo user ready: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
