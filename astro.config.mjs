import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The site is published with GitHub Pages at https://lauraokas.github.io/portfolio/
// (a "project site", so every address starts with /portfolio).
// When you buy a domain: set `site` to it, delete `base`, and add the domain in Settings → Pages.
const site = 'https://lauraokas.github.io';
const base = '/portfolio';

// Links written as "/work/x" or "/images/y" (in components and in the case-study Markdown) would
// point outside /portfolio. After each build, this adds /portfolio in front of them.
// (Astro already does this for its own files.) Note: in `npm run dev` those links are not fixed.
function addBaseToLinks() {
  return {
    name: 'add-base-to-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
        const fix = (u) => (u.startsWith(base + '/') || u === base || u.startsWith('//') ? u : base + u);
        for (const file of walk(root).filter((f) => /\.(html|css)$/.test(f))) {
          let s = readFileSync(file, 'utf8');
          s = s.replace(/\b(href|src)="(\/[^"]*)"/g, (_, a, u) => `${a}="${fix(u)}"`);
          s = s.replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)(\/[^\s,]+)/g, (m, p, u) => p + fix(u))}"`);
          s = s.replace(/url\((["']?)(\/[^)"']+)\1\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
          writeFileSync(file, s);
        }
      },
    },
  };
}

export default defineConfig({ site, base, integrations: [addBaseToLinks()] });
