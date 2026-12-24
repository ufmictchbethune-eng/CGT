import fs from 'node:fs';
import path from 'node:path';
import { isEditableFile, processTexts } from './text-catalog.mjs';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const file = path.join(dir, e.name);
    return e.isDirectory() ? walk(file) : [file];
  });
}
const files = ['App.tsx', 'constants.tsx', ...walk('components')].map(f => f.split(path.sep).join('/')).filter(isEditableFile).sort();
const entries = files.flatMap(file => processTexts(fs.readFileSync(file, 'utf8'), file).entries);
fs.writeFileSync('public/text-catalog.json', JSON.stringify(entries, null, 2) + '\n');
console.log(entries.length + ' textes disponibles dans l’administration.');
