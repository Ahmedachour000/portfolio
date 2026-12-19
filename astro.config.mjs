import { defineConfig } from 'astro/config';

// SITE and BASE_PATH are set by the GitHub Actions workflow (from actions/configure-pages),
// so the site works under any repository name, e.g. https://<user>.github.io/<repo>/.
// Locally they fall back to the values below.
const site = process.env.SITE ?? 'https://ahmedachour000.github.io';
const base = process.env.BASE_PATH ?? '/portfolio';

export default defineConfig({
  site,
  base: base === '' ? '/' : base,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
