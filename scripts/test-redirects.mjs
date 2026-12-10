// Redirect tests for every card in cards.json.
//
//   npm run test:redirects                         builds, starts a local server, tests it
//   npm run test:live -- https://taplinq.vercel.app   tests the live site (no build)
//
// Checks, for every card:
//   - /rN returns 302 (never 301/308) with no-cache headers
//   - assigned cards point to their exact destination
//   - unassigned cards point to /coming-soon
//   - /RN, /rN/ and /r0N behave exactly like /rN
// Plus: unknown cards (/r99999) -> /coming-soon, and core pages load.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cards = JSON.parse(fs.readFileSync(path.join(root, 'cards.json'), 'utf8'));

const urlFlag = process.argv.indexOf('--url');
let baseUrl = urlFlag !== -1 ? process.argv[urlFlag + 1] : process.env.BASE_URL;
let server;

let passed = 0;
const failures = [];
const check = (ok, label, detail = '') => {
  if (ok) passed++;
  else failures.push(`${label}${detail ? `\n      ${detail}` : ''}`);
};

const isUrl = (v) => {
  try {
    const u = new URL(String(v));
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
};

async function startServer() {
  const port = 3999;
  const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
  server = spawn(process.execPath, [nextBin, 'start', '-p', String(port)], {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  server.stdout.on('data', (d) => (log += d));
  server.stderr.on('data', (d) => (log += d));
  const url = `http://localhost:${port}`;
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(url, { redirect: 'manual' });
      return url;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error(`Server did not start:\n${log}`);
}

async function get(p) {
  const res = await fetch(baseUrl + p, { redirect: 'manual', headers: { 'user-agent': 'taplinq-redirect-test' } });
  return res;
}

function sameUrl(a, b) {
  try {
    return new URL(a).href === new URL(b).href;
  } catch {
    return a === b;
  }
}

async function testCardPath(p, card, expected) {
  const res = await get(p);
  const loc = res.headers.get('location') || '';
  check(res.status === 302, `${p} -> status 302`, `got ${res.status}`);
  const cc = res.headers.get('cache-control') || '';
  check(/no-store/.test(cc), `${p} -> Cache-Control no-store`, `got "${cc}"`);
  if (expected === 'coming-soon') {
    const u = new URL(loc, baseUrl);
    check(u.pathname === '/coming-soon', `${p} -> /coming-soon`, `got "${loc}"`);
  } else {
    check(sameUrl(loc, expected), `${p} -> ${expected}`, `got "${loc}"`);
  }
}

async function main() {
  if (!baseUrl) {
    console.log('Starting local production server on :3999 ...');
    baseUrl = await startServer();
  }
  baseUrl = baseUrl.replace(/\/+$/, '');
  console.log(`Testing ${baseUrl}\n`);

  // Validate cards.json itself
  for (const [id, c] of Object.entries(cards)) {
    check(/^r[1-9]\d*$/.test(id), `cards.json key "${id}" looks like r1, r2, ...`);
    check(c && typeof c === 'object' && 'destination' in c, `cards.json "${id}" has a destination field`);
    if (c && c.destination !== null) {
      check(isUrl(c.destination), `cards.json "${id}" destination is a valid http(s) URL`, `got "${c.destination}"`);
    }
  }

  // The old Vercel host serves only r1-r10; everything else is a 302 to taplinq.in (see proxy.ts).
  const legacy = new URL(baseUrl).hostname === 'taplinq-nu.vercel.app';
  const forwarded = async (p) => {
    const res = await get(p);
    const loc = res.headers.get('location') ?? '';
    check(res.status === 302 && loc === `https://taplinq.in${p}`, `${p} -> 302 https://taplinq.in${p}`, `got ${res.status} "${loc}"`);
  };

  const ids = Object.keys(cards).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
  for (const id of ids) {
    const n = id.slice(1);
    if (legacy && parseInt(n, 10) > 10) {
      for (const v of [`/r${n}`, `/R${n}/`]) await forwarded(v);
      console.log(`  ${id.padEnd(5)} -> forwarded to taplinq.in`);
      continue;
    }
    const dest = cards[id]?.destination;
    const expected = isUrl(dest) ? dest : 'coming-soon';
    const variants = [`/r${n}`, `/R${n}`, `/r${n}/`, `/r0${n}`, `/R00${n}/`];
    for (const v of variants) await testCardPath(v, id, expected);
    const label = expected === 'coming-soon' ? 'coming-soon (unassigned)' : `${expected}  (${cards[id].business ?? ''})`;
    console.log(`  ${id.padEnd(5)} -> ${label}`);
  }

  if (legacy) {
    for (const p of ['/r99999', '/', '/menu', '/this-page-does-not-exist']) await forwarded(p);
    const res = await get('/coming-soon');
    check(res.status === 200, '/coming-soon -> 200', `got ${res.status}`);
  }

  // Unknown card
  if (!legacy) await testCardPath('/r99999', 'r99999', 'coming-soon');

  // Pages
  if (!legacy) for (const [p, status] of [
    ['/', 200],
    ['/coming-soon', 200],
    ['/this-page-does-not-exist', 404],
  ]) {
    const res = await get(p);
    check(res.status === status, `${p} -> ${status}`, `got ${res.status}`);
  }

  console.log('');
  if (failures.length) {
    console.log(`FAILED: ${failures.length} check(s) failed, ${passed} passed\n`);
    for (const f of failures) console.log(`  x ${f}`);
    process.exitCode = 1;
  } else {
    console.log(`All ${passed} checks passed (${ids.length} cards).`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server?.kill());
