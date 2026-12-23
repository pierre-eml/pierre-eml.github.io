import { to } from '../link.js';
export const GET = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(to('sitemap-index.xml'), site)}\n`);
