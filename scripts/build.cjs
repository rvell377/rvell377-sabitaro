const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dest = path.join(root, 'dist');
fs.mkdirSync(dest, { recursive: true });
for (const name of ['index.html', 'style.css', 'main.js', 'break_eternity.js', '.nojekyll', 'core', 'data', 'logic', 'ui', 'images', 'music']) {
  fs.cpSync(path.join(root, name), path.join(dest, name), { recursive: true, filter: p => !['.DS_Store'].includes(path.basename(p)) && !path.basename(p).startsWith('._') });
}
console.log('Public game files staged in dist/');
