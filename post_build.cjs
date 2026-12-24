const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const dist = path.join(__dirname, 'dist');
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const assets = walk(path.join(dist, 'assets')).sort();
const essentials = ['index.html', 'admin.html', 'installer.html', 'guide.html', 'content.json', 'app-config.json', 'text-overrides.json',
  'text-catalog.json', 'media-library.json', 'draft-store.js', 'editor-tools.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-cgt-transparent.gif'];
const files = ['./', ...essentials.map(f => './' + f), ...assets.map(f => './' + path.relative(dist, f).split(path.sep).join('/'))];
const hash = createHash('sha256');
for (const file of [...essentials.map(f => path.join(dist, f)), ...assets]) hash.update(fs.readFileSync(file));
const swPath = path.join(dist, 'sw.js');
let sw = fs.readFileSync(swPath, 'utf8');
sw = sw.replace(/const VERSION = "[^"]*";/, 'const VERSION = "cgt-bethune-' + hash.digest('hex').slice(0, 12) + '";');
sw = sw.replace(/const FILES = \[[\s\S]*?\];/, 'const FILES = ' + JSON.stringify(files) + ';');
fs.writeFileSync(swPath, sw);
console.log('Application prête, ' + files.length + ' fichiers disponibles hors connexion.');
