import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const products = JSON.parse(
    readFileSync(new URL("./products.json", import.meta.url), "utf8")
);

const serviceAccountPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    join(homedir(), ".config", "simple-marketplace", "service-account.json");

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf8"));

initializeApp({ credential: cert(serviceAccount) });

const db = getFirestore();
const batch = db.batch();
let updated = 0;

products.forEach((product) => {
    if (!product.slug) {
        return;
    }

    batch.set(
        db.collection("products").doc(product.slug),
        { price: product.price, taxRate: product.taxRate },
        { merge: true }
    );
    updated += 1;
});

await batch.commit();

console.log(`Updated ${updated} products with ARS prices and taxRate.`);
