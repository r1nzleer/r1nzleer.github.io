import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

// Si el blog cambia de dirección (por ejemplo, a un dominio propio), edita solo esta línea.
export default defineConfig({
  site: 'https://r1nzleer.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Sin puntuación automática: deja comillas y guiones tal como los escribes.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }), shikiConfig: { theme: 'github-dark-default', wrap: false } },
});
