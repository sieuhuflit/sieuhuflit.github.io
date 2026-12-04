import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Coding notes: every Markdown file under docs/. The id is the file path without `.md`
// (easy/binary_search), so notes keep their old /docs/... URLs.
const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './docs',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
});

export const collections = { notes };
