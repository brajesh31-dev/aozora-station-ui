const fs = require('node:fs'),
  path = require('node:path'),
  { spawnSync } = require('node:child_process');
const scripts = fs
  .readdirSync(__dirname)
  .filter((x) => /^test-[a-z]+\.cjs$/.test(x))
  .sort();
if (scripts.length !== 9)
  throw Error('Expected eight chapters and gallery tests, found ' + scripts.length);
for (const file of scripts) {
  const r = spawnSync(process.execPath, [path.join(__dirname, file)], {
    stdio: 'inherit',
    env: process.env
  });
  if (r.status !== 0) process.exit(r.status || 1);
}
console.log('All eight Aozora chapters and gallery verified.');
