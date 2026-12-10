import { getPosts } from '../lib/posts';
import { site } from '../lib/site';

export async function GET() {
  const urls = ['/', ...(await getPosts()).map((p) => p.url)];
  const body = urls.map((u) => `<url><loc>${site.url}${u}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
