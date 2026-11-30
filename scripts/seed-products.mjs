import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const products = JSON.parse(
    readFileSync(new URL('./products.json', import.meta.url), 'utf8')
);

const serviceAccountPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    join(homedir(), '.config', 'simple-marketplace', 'service-account.json');

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

initializeApp({ credential: cert(serviceAccount) });

const db = getFirestore();

const slugify = (value) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

const batch = db.batch();

products.forEach((product) => {
    const id = slugify(product.title).slice(0, 60);
    batch.set(db.collection('products').doc(id), product);
});

await batch.commit();

console.log(`Seeded ${products.length} products into "products".`);
