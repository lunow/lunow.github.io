import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { satteri, satteriHighlightPlugin } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { common, createLowlight } from 'lowlight';

// highlight.js at build time, colours in src/styles/extra.css.
const lowlight = createLowlight(common);
const highlight = async (code, lang) => ({
  type: 'element',
  tagName: 'pre',
  properties: { tabIndex: 0 },
  children: [{
    type: 'element',
    tagName: 'code',
    properties: { className: [`language-${lang}`] },
    children: lowlight.registered(lang) ? lowlight.highlight(lang, code).children : [{ type: 'text', value: code }],
  }],
});

// Images in Markdown claim to be as wide as their file. They never exceed the text
// column, so tell the browser that and it downloads a smaller file.
const columnSizes = {
  name: 'column-sizes',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const file of fs.readdirSync(root, { recursive: true })) {
        if (!file.endsWith('.html')) continue;
        const html = fs.readFileSync(root + file, 'utf8');
        const out = html.replace(/sizes="\(min-width: (\d+)px\) \1px, 100vw"/g, 'sizes="(min-width: 1200px) 763px, 90vw"');
        if (out !== html) fs.writeFileSync(root + file, out);
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.interaktionsdesigner.de',
  // "preserve" keeps the old Jekyll URLs: /2021/fokus (no slash) and /page/2/ (slash).
  build: { format: 'preserve', inlineStylesheets: 'always' },
  image: { layout: 'constrained', responsiveStyles: false },
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ hastPlugins: [satteriHighlightPlugin(highlight, [])] }),
  },
  integrations: [columnSizes],
});
