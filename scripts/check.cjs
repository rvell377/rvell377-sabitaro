const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let assets = 0;
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const ref = match[1].split('?')[0];
  if (/^(https?:|data:|#)/.test(ref)) continue;
  assert(!ref.startsWith('../'), `Parent dependency: ${ref}`);
  assert(fs.existsSync(path.join(root, ref)), `Missing asset: ${ref}`);
  assets++;
}
const sound = fs.readFileSync(path.join(root, 'core/sound_manager.js'), 'utf8');
for (const match of sound.matchAll(/'([^']+\.mp3)'/g)) assert(fs.existsSync(path.join(root, 'music', match[1])), match[1]);
for (const dir of ['core', 'data', 'logic', 'ui', 'scripts']) {
  for (const name of fs.readdirSync(path.join(root, dir))) {
    if (/\.(js|cjs)$/.test(name)) execFileSync(process.execPath, ['--check', path.join(root, dir, name)]);
  }
}
execFileSync(process.execPath, ['--check', path.join(root, 'main.js')]);
const report = fs.readFileSync(path.join(root, 'core/report_manager.js'), 'utf8');
for (const hostname of ['rvell377.github.io', 'mmm2025.netlify.app', 'localhost', '127.0.0.1']) {
  let calls = 0;
  const context = { window: { location: { hostname } }, navigator: {}, console: { log() {}, warn() {} }, fetch() { calls++; return Promise.resolve({ok:false}); } };
  vm.runInNewContext(report, context);
  context.window.reportManager.sendReport('test', 'deployment test');
  assert.equal(calls, ['localhost','127.0.0.1'].includes(hostname) ? 1 : 0);
}
assert(html.includes('href="https://mmm2025.netlify.app/"'));
console.log(`PASS: ${assets} HTML assets, BGM references, JS syntax, MMM link, public/local report routing`);
