import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function seoOriginRewritePlugin(): Plugin {
  return {
    name: 'vinura-seo-origin-rewrite',
    closeBundle() {
      const siteOrigin = (process.env.VITE_SITE_URL || process.env.URL || '').replace(/\/+$/, '');
      if (!siteOrigin) return;

      const distDir = path.resolve(process.cwd(), 'dist');
      for (const file of ['sitemap.xml', 'robots.txt']) {
        const target = path.join(distDir, file);
        if (fs.existsSync(target)) {
          const raw = fs.readFileSync(target, 'utf8');
          fs.writeFileSync(target, raw.replaceAll('https://your-domain.com', siteOrigin), 'utf8');
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoOriginRewritePlugin()],
});
