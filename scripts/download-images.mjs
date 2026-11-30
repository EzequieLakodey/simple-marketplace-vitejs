import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const products = JSON.parse(
    readFileSync(new URL('./products.json', import.meta.url), 'utf8')
);

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDir = join(projectRoot, 'public', 'products');

await mkdir(outputDir, { recursive: true });

for (const product of products) {
    const response = await fetch(product.sourceImage);

    if (!response.ok) {
        throw new Error(
            `Failed to download ${product.sourceImage}: HTTP ${response.status}`
        );
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(join(outputDir, `${product.slug}.webp`), buffer);
    console.log(`saved ${product.slug}.webp`);
}

console.log(`Downloaded ${products.length} images into public/products.`);
