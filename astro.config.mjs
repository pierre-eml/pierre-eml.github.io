import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content.js';

// The address is worked out by itself, so the same files work in any repository:
// - repository "yourname.github.io"  -> https://yourname.github.io/
// - any other repository, "new-site" -> https://yourname.github.io/new-site/
// - customDomain filled in content.js -> https://your-domain.ch/
const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'pierre-eml/pierre-eml.github.io').split('/');
const isMainSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: site.customDomain ? `https://${site.customDomain}` : `https://${owner.toLowerCase()}.github.io`,
  base: site.customDomain || isMainSite ? '/' : `/${repo}`,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
