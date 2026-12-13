import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://helloluneta.app',
    integrations: [sitemap()],
    // Keep first-party scripts external so the static CSP never needs inline JavaScript.
    vite: { build: { assetsInlineLimit: 0 } },
});
