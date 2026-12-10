# interaktionsdesigner.de

Paul Lunow's blog. Static Astro site on GitHub Pages; every push to `master` deploys.

Priorities, in order:
1. **Speed.** No client-side JavaScript except the Matomo snippet and the table-of-contents highlight. Fonts are self-hosted.
2. **Easy for an agent to publish to.** See below.
3. **Send readers to paul-lunow.de and Paul's LinkedIn profile**, then to the Product & Cake podcast. All link targets live in `src/lib/site.ts`. Links that count towards this carry `data-cta`, which Matomo records.

## Publishing a post

Paul hands over text in any state. Create `src/content/posts/YYYY-MM-DD-slug.md`:

```yaml
---
title: "Title"
abstract: "Two or three sentences. Shown in the list, as the intro and as the search description. Not repeated in the post."
categories: "Development"
background: "image-name"   # optional: src/assets/img/image-name.jpg, 1500 px wide
---
```

- The file name sets date and URL: `2026-12-10-my-post.md` becomes `/2026/my-post`. Slug: lowercase, ASCII, umlauts as ae/oe/ue. Never change it after publishing.
- Categories already in use: run `grep -h ^categories src/content/posts/* | sort | uniq -c`. Reuse one.
- Headings start at `##`. The title is the only h1.
- Images: put the file in `src/assets/img/`, then `![Description](../../assets/img/file.jpg)`. Always write alt text. Resizing is automatic.
- Code: fenced blocks with a language.
- Don't add links to paul-lunow.de, LinkedIn or the podcast by hand. The layout does that on every post.

Language: English for everything: posts, interface, alt texts. Slugs of old posts stay German, because URLs never change. Use the `clarity` skill. Paul's voice: first person, direct "you", short sentences, cheerful asides. Contractions are fine, British spelling. Fix spelling and structure, but do not add facts, opinions or anecdotes Paul did not give you. Ask when something is missing.

Then run `npm run check`, show Paul the result and publish only once Paul approves.

Unfinished posts go in `drafts/`, which is not built.

## Rules

- **Keep the design, change it only when Paul asks.** It reproduces the original Jekyll design 1:1. `bootstrap.css` and `id.css` in `src/styles` are the original stylesheets; `bootstrap.css` is reduced to the rules in use, so a new Bootstrap class needs its rule added back.
- **Never break a URL.** `scripts/legacy-urls.txt` lists every URL from the Jekyll days; `npm run check` fails if one disappears. Posts have no trailing slash, `/page/2/` has one.
- `redirect_from` revives old WordPress URLs. Leave it in place.

## Commands

- `npm run dev`: local server with live reload
- `npm run check`: build, then verify URLs, links and images. CI runs the same.
