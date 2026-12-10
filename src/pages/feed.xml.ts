import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { site } from '../lib/site';

export async function GET() {
  const posts = (await getPosts()).slice(0, 10);
  return rss({
    title: `${site.name} – Paul Lunow`,
    description: site.description,
    site: site.url,
    trailingSlash: false,
    items: posts.map((p) => ({ title: p.title, description: p.teaser, pubDate: p.date, link: p.url })),
  });
}
