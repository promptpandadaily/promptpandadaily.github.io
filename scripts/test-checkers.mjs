import fs from 'node:fs';
import path from 'node:path';

const src = fs.readFileSync(path.join(process.cwd(), 'src/data/projects.ts'), 'utf8');
const bt = String.fromCharCode(96);
const starterRe = new RegExp('starterCode: ' + bt + '([\\s\\S]*?)' + bt + ',', 'g');
const starters = [...src.matchAll(starterRe)].map((m) => m[1]);
const blocks = [...src.matchAll(/tests: \[([\s\S]*?)\],\s*\}/g)].map((m) => m[1]);

if (starters.length !== 6 || blocks.length !== 6) {
  console.error(`Expected 6 starters and 6 test blocks, found ${starters.length} / ${blocks.length}`);
  process.exit(1);
}

let total = 0;
let failed = 0;

starters.forEach((code, idx) => {
  const clean = code.replace(/\\\\/g, '\\');
  const tests = [...blocks[idx].matchAll(/label: '([^']*)', expr: '([^']*)', expected: '([^']*)'/g)];
  for (const t of tests) {
    total++;
    const fn = new Function(`${clean}\nreturn JSON.stringify(${t[2]});`);
    const actual = String(fn());
    if (actual !== t[3]) {
      failed++;
      console.error(`FAIL Project #${idx + 1} [${t[1]}]: got ${actual}, expected ${t[3]}`);
    } else {
      console.log(`PASS Project #${idx + 1} · ${t[1]}`);
    }
  }
});

console.log(`=== Auto-Checker Summary: ${total} tests, ${failed} failed ===`);
if (failed || total === 0) process.exit(1);
