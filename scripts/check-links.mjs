#!/usr/bin/env node
/* Offline link check for `godot:` sources against scripts/godot-doc-pages.txt
 * (the page list of godot-docs, one path per line, no extension).
 *   node scripts/check-links.mjs        exit 1 when a godot: slug is not in the list
 * Other source kinds (wiki:, blender:, fowler:, gpp:, refactor:) need the network; see AGENTS.md.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = new Set(readFileSync(join(ROOT, 'scripts', 'godot-doc-pages.txt'), 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean));
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []; });

let bad = 0, total = 0;
for (const file of walk(join(ROOT, 'content'))) {
  const text = readFileSync(file, 'utf8');
  let id = '';
  text.split(/\r?\n/).forEach((line, i) => {
    const m0 = line.match(/^@\s*(\S+)/);
    if (m0) id = m0[1];
    for (const m of line.matchAll(/(?:^|[\s;:])godot:([^\s;|]+)/g)) {
      total++;
      const slug = m[1];
      if (!pages.has(slug)) { bad++; console.log(`  ${file.replace(ROOT + '/', '')}:${i + 1} @${id}  godot:${slug}`); }
    }
  });
}
console.log(`${total} godot: links checked, ${bad} not found`);
process.exit(bad ? 1 : 0);
