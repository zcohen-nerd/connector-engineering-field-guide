// README links are outside Docusaurus's broken-link check. Verify that every
// link into the published site names a slug that a page under docs/ declares.
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const base = 'https://zcohen-nerd.github.io/connector-engineering-field-guide';
const docsDir = join(root, 'docs');

const slugs = new Set(['/']);
for (const path of readdirSync(docsDir, {recursive: true})) {
  if (!/\.mdx?$/.test(path)) continue;
  const text = readFileSync(join(docsDir, path), 'utf8');
  const frontMatter = text.match(/^---\n([\s\S]*?)\n---/);
  const slug = frontMatter?.[1].match(/^slug:\s*["']?([^"'\n]+)["']?\s*$/m);
  if (slug) slugs.add(slug[1].replace(/\/$/, '') || '/');
}

const readme = readFileSync(join(root, 'README.md'), 'utf8');
const pattern = new RegExp(
  `${base.replaceAll('.', '\\.')}(/[A-Za-z0-9/_-]*)?`,
  'g',
);
const missing = new Set();
let checked = 0;
for (const [, path = '/'] of readme.matchAll(pattern)) {
  checked += 1;
  const route = path.replace(/\/$/, '') || '/';
  if (!slugs.has(route)) missing.add(route);
}
assert.ok(checked > 0, 'README.md: no site links found; check the base URL');
assert.equal(
  missing.size,
  0,
  `README.md links to routes no page declares: ${[...missing].join(', ')}`,
);
console.log(
  `README site links resolve to declared page slugs (${checked} checked).`,
);
