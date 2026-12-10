// Run after `npm run build`. Fails if an old URL, an internal link or an image is broken, or a page ships scripts it should not.
import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const errors = [];
const isFile = (p) => fs.existsSync(p) && fs.statSync(p).isFile();

/** Mirrors how GitHub Pages resolves a URL path. */
const resolves = (url) => {
  const p = path.posix.join(dist, decodeURIComponent(url.split(/[?#]/)[0]));
  return url.split(/[?#]/)[0].endsWith('/') ? isFile(p + 'index.html') || isFile(p + '/index.html') : isFile(p) || isFile(p + '.html') || isFile(p + '/index.html');
};

for (const url of fs.readFileSync('scripts/legacy-urls.txt', 'utf8').trim().split('\n'))
  if (!resolves(url)) errors.push(`Old URL is gone: ${url}`);

const pages = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html') && !/^(demo|google)/.test(f));
for (const page of pages) {
  const html = fs.readFileSync(path.join(dist, page), 'utf8');
  for (const [, , url] of html.matchAll(/<(a|img|link)\b[^>]*?\s(?:href|src)="(\/(?!\/)[^"]*)"/g))
    if (!resolves(url)) errors.push(`${page}: broken link ${url}`);
  for (const [tag, src] of html.matchAll(/<script\b[^>]*\ssrc="?([^">]+)/g)) errors.push(`${page}: unexpected script ${src}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages checked, no problems.`);
