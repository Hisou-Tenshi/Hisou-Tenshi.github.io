#!/usr/bin/env node
/* Policy scope and licensing regression checks (no external requests). */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => readFileSync(path.join(root, rel), 'utf8');
const fail = [];

const terms = read('terms-and-conditions/index.html');
const privacy = read('privacy-policy/index.html');
const contentMd = read('CONTENT-LICENSE.md');
const readme = read('README.md');
const tpn = read('THIRD_PARTY_NOTICES.md');
const about = read('about-us/index.html');
const changelog = read('changelog/index.html');

const forbidden = [
  new RegExp('creativecommons' + '\\.org/licenses', 'i'),
  new RegExp('\\b' + 'CC ' + 'BY' + '(?:-NC)?(?:-SA)?\\b'),
  new RegExp('Creative ' + 'Commons', 'i'),
  new RegExp('知识共享' + '署名'),
  new RegExp('AGPL 或 ' + 'CC'),
];

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(html?|md|mjs|cjs|js|json|yml|yaml)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(root)) {
  const text = readFileSync(file, 'utf8');
  for (const re of forbidden) {
    if (re.test(text)) fail.push(`${path.relative(root, file)}: legacy CC licensing text matches ${re}`);
  }
}

const scopeTokens = [
  'hisoutenshi.uk',
  'rp-core.hisoutenshi.uk',
  'calling.hisoutenshi.uk',
  'acggrid.hisoutenshi.uk',
  'RP-Core',
  'Calling',
  'ACGMN-Grid',
  'cognitive-evolution-engine',
  'Hisou-Tenshi.github.io',
  '/blogs/',
  '/horizons/',
  'current and future subdomain',
];

for (const token of scopeTokens) {
  if (!terms.includes(token)) fail.push(`Terms missing scope token: ${token}`);
  if (!privacy.includes(token)) fail.push(`Privacy missing scope token: ${token}`);
}

// Software stays AGPL; original prose is All Rights Reserved + MITNC No Capture (not NonCommercial).
for (const token of [
  'GNU Affero General Public License',
  'All Rights Reserved',
  'No Capture',
  'https://github.com/the-shop/mitnc',
  'MITNC-1.1',
  'LicenseRef-ARR-MITNC-NC-1.1',
  'No Capture</strong>, not NonCommercial',
  'not retroactively revoke',
]) {
  if (!terms.includes(token)) fail.push(`Terms missing licensing clause: ${token}`);
}

if (!terms.includes('<h2 id="coverage">')) fail.push('Terms missing #coverage section');
if (!privacy.includes('<h2 id="hosted-projects">')) fail.push('Privacy missing #hosted-projects section');
if (privacy.includes('no such account system exists')) fail.push('Privacy still claims no accounts exist anywhere');
if (!privacy.includes('Vercel Web Analytics')) fail.push('Privacy missing Vercel Web Analytics disclosure');

for (const token of [
  'All Rights Reserved',
  'No Capture',
  'https://github.com/the-shop/mitnc',
  'MITNC-1.1',
  'LicenseRef-ARR-MITNC-NC-1.1',
  'LICENSE',
  'cognitive-evolution-engine',
  '/blogs/',
  '/horizons/',
]) {
  if (!contentMd.includes(token)) fail.push(`CONTENT-LICENSE.md missing: ${token}`);
}

if (!changelog.includes('No Capture') || /CC\s+BY/.test(changelog)) fail.push('Chronicle licence notice not updated');
if (!about.includes('加密档案及解锁内容由各权利人保留所有权利')) fail.push('About vault notice missing');
if (!readme.includes('MITNC-1.1') || !readme.includes('No Capture')) fail.push('README licence summary not updated');
if (!tpn.includes('All Rights Reserved') && !tpn.includes('所有权利')) fail.push('Third-party notices licence summary not updated');

// Every /terms-and-conditions/#... and /privacy-policy/#... reference from policy pages must resolve.
for (const [name, doc] of [['terms', terms], ['privacy', privacy], ['content-license', contentMd]]) {
  const ids = new Set([...doc.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const [, raw] of doc.matchAll(/href="([^"]+)"/g)) {
    const u = new URL(raw, 'https://hisoutenshi.uk/terms-and-conditions/');
    if (u.hostname !== 'hisoutenshi.uk' && u.hostname !== 'local') continue;
    const clean = u.pathname.replace(/^\//, '');
    if (!clean || clean.endsWith('/')) continue;
    if (clean.startsWith('terms-and-conditions') || clean.startsWith('privacy-policy')) {
      const targetFile = path.join(root, clean, 'index.html');
      if (!existsSync(targetFile)) { fail.push(`${name}: broken link ${raw}`); continue; }
      const targetIds = clean.startsWith('terms-and-conditions')
        ? new Set([...terms.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))
        : new Set([...privacy.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
      if (u.hash && !targetIds.has(decodeURIComponent(u.hash.slice(1)))) fail.push(`${name}: missing anchor ${raw}`);
    }
  }
  void ids;
}

if (fail.length) throw new Error(fail.join('\n'));
console.log('Policy checks passed: generalised subdomain/folder scope, AGPL code, ARR + No Capture text, zero legacy CC grants.');
