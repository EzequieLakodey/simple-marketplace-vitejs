import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { cert } from 'firebase-admin/app';

const project = process.env.FIREBASE_PROJECT_ID || 'simple-marketplace-prod';

const serviceAccountPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    join(homedir(), '.config', 'simple-marketplace', 'service-account.json');

const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));
const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');

const { access_token: accessToken } = await cert(serviceAccount).getAccessToken();

const baseUrl = `https://firebaserules.googleapis.com/v1/projects/${project}`;
const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
};

const createResponse = await fetch(`${baseUrl}/rulesets`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
        source: { files: [{ name: 'firestore.rules', content: rules }] },
    }),
});

const ruleset = await createResponse.json();

if (!createResponse.ok) {
    console.error('Failed to create ruleset:', ruleset);
    process.exit(1);
}

console.log('Ruleset created:', ruleset.name);

const updateResponse = await fetch(`${baseUrl}/releases/cloud.firestore`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({
        release: {
            name: `projects/${project}/releases/cloud.firestore`,
            rulesetName: ruleset.name,
        },
    }),
});

const release = await updateResponse.json();

if (!updateResponse.ok) {
    console.error('Failed to update release:', release);
    process.exit(1);
}

console.log('Release updated:', release.name);
