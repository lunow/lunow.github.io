import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';
import type { ImageMetadata } from 'astro';

export const PAGE_SIZE = 15;

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.jpg', { eager: true });

export type Post = ReturnType<typeof toPost>;

function toPost(entry: CollectionEntry<'posts'>) {
  const match = entry.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!match) throw new Error(`Post "${entry.id}" must be named YYYY-MM-DD-slug.md`);
  const [, year, month, day, name] = match;
  const slug = entry.data.slug ?? name.normalize('NFC');

  const { background } = entry.data;
  const image = background ? images[`../assets/img/${background}.jpg`]?.default : undefined;
  if (background && !image) throw new Error(`Post "${entry.id}": src/assets/img/${background}.jpg does not exist`);

  if (!entry.data.abstract && Number(year) > 2008) throw new Error(`Post "${entry.id}" has no abstract`);
  const teaser = plain(entry.data.abstract || (entry.body ?? '').trim().split(/\n\s*\n/)[0]);

  return {
    entry,
    year,
    slug,
    image,
    url: `/${year}/${encodeURIComponent(slug)}`,
    date: new Date(`${year}-${month}-${day}T00:00:00Z`),
    title: entry.data.title,
    /** Plain text, for lists, meta tags and feeds. */
    teaser,
    abstractHtml: entry.data.abstract && (marked.parse(entry.data.abstract, { async: false }) as string),
    categories: entry.data.categories,
  };
}

export async function getPosts() {
  const posts = (await getCollection('posts')).map(toPost);
  return posts.sort((a, b) => b.date.valueOf() - a.date.valueOf() || b.entry.id.localeCompare(a.entry.id));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const pageUrl = (n: number) => (n === 1 ? '/' : `/page/${n}/`);

/** Abstracts contain a little Markdown, this strips it. */
const plain = (md: string) =>
  md.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/[*_`]{1,3}(\S(?:.*?\S)?)[*_`]{1,3}/g, '$1').replace(/\s+/g, ' ').trim();

/** Keeps the last two words of a headline on one line. */
export const noWidow = (s: string) => s.replace(/\s(\S+)$/, ' $1');
