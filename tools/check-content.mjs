import fs from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
import { processTexts } from './text-catalog.mjs';

const read = file => fs.readFileSync(file, 'utf8');
const catalog = JSON.parse(read('public/text-catalog.json'));
assert(catalog.length > 100, 'Catalogue de textes incomplet');
assert.equal(new Set(catalog.map(x => x.id)).size, catalog.length, 'Identifiants de textes en double');
const sample = processTexts('const Page = () => <p>Bonjour &amp; bienvenue</p>;', 'components/Exemple.tsx');
assert.equal(sample.entries[0].original, 'Bonjour & bienvenue');
assert(sample.code.includes('__cgtText('));
const overrides = JSON.parse(read('public/text-overrides.json'));
assert(Object.values(overrides).every(x => typeof x === 'string'), 'Les textes doivent être des chaînes');
const media = JSON.parse(read('public/media-library.json'));
assert(Array.isArray(media), 'Médiathèque invalide');
for (const file of ['public/editor-tools.js','public/draft-store.js']) new Script(read(file), { filename:file });
for (const match of read('public/admin.html').matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(match[1], { filename:'admin.html' });
console.log('Textes et administration vérifiés.');
