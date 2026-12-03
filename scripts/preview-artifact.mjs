// Makes a copy of the built site (dist/) that works as a private Claude preview page.
// The preview has no web server, so links like "/work/x" must become relative file paths
// like "../work/x/index.html". Run after `npm run build`:
//   node scripts/preview-artifact.mjs <output folder>
import { cpSync, rmSync, renameSync, readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, dirname, extname, posix } from 'node:path';

const out = process.argv[2];
if (!out) { console.error('Usage: node scripts/preview-artifact.mjs <output folder>'); process.exit(1); }
rmSync(out, { recursive: true, force: true });
cpSync('dist', out, { recursive: true });
// The preview service reserves names that start with "_", so Astro's _astro folder becomes assets.
renameSync(join(out, '_astro'), join(out, 'assets'));

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(out);

// "/work/x#y" seen from the file at `from` -> "../work/x/index.html#y"
function rel(from, url) {
  const [path, hash = ''] = url.split(/(?=#)/);
  let target = path.replace(/^\//, '');
  if (!extname(target)) target = posix.join(target, 'index.html');
  let r = posix.relative(dirname(relative(out, from)).split('\\').join('/'), target) || 'index.html';
  return r + hash;
}

let count = 0;
for (const f of files) {
  const ext = extname(f);
  if (ext !== '.html' && ext !== '.css') continue;
  // The live site lives under /portfolio (see astro.config.mjs); the preview has no such folder.
  let s = readFileSync(f, 'utf8').replace(/(["(])\/portfolio(\/|")/g, (m, a, b) => a + '/' + (b === '"' ? '"' : '')).replaceAll('/_astro/', '/assets/');
  const fix = (u) => { count++; return rel(f, u); };
  s = s.replace(/\b(href|src)="(\/[^"\/][^"]*|\/)"/g, (_, a, u) => `${a}="${fix(u)}"`);
  s = s.replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)(\/[^\s,]+)/g, (m, p, u) => p + fix(u))}"`);
  s = s.replace(/url\((["']?)(\/[^)"']+)\1\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
  writeFileSync(f, s);
}
console.log(`Preview ready in ${out}: ${files.length} files, ${count} links made relative.`);
