// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Polska typografia: jednoliterowe słowa (i, w, z, a, o, u) nie zostają na końcu linii.
const sierotki = {
  name: 'sierotki',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
      for (const file of walk(fileURLToPath(dir))) {
        const html = fs.readFileSync(file, 'utf8');
        let skip = false;
        const out = html.split(/(<[^>]+>)/).map((part) => {
          if (part.startsWith('<')) {
            if (/^<(script|style)\b/i.test(part)) skip = true;
            if (/^<\/(script|style)>/i.test(part)) skip = false;
            return part;
          }
          return skip ? part : part.replace(/(^|[\s(])([aiouwzAIOUWZ]) /g, '$1$2 ');
        }).join('');
        fs.writeFileSync(file, out);
      }
    },
  },
};

// SITE i BASE_PATH ustawia workflow GitHub Pages (.github/workflows/deploy.yml).
// Lokalnie strona działa pod "/".
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sierotki],
});
