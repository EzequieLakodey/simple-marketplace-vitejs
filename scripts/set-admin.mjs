import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const email = process.argv[2];

if (!email) {
    console.error('Usage: npm run admin:grant -- email@example.com');
    process.exit(1);
}

const serviceAccountPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    join(homedir(), '.config', 'simple-marketplace', 'service-account.json');

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

initializeApp({ credential: cert(serviceAccount) });

const auth = getAuth();
const user = await auth.getUserByEmail(email);

await auth.setCustomUserClaims(user.uid, { admin: true });

console.log(`Admin claim set for ${email} (uid: ${user.uid}).`);
console.log('The user must sign in again (or refresh the token) to pick it up.');
