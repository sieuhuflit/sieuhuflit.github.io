import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

export interface Section {
  key: string;          // folder path, e.g. "easy" or "design_patterns/creational_design_patterns"
  label: string;        // from the folder's _category_.json
  group: string;        // top-level label, e.g. "Design Patterns"
  notes: Note[];
}

interface Category {
  label?: string;
  position?: number;
}

const categories = import.meta.glob<Category>('../../docs/**/_category_.json', {
  eager: true,
  import: 'default',
});

function category(folder: string): Category {
  return categories[`../../docs/${folder}/_category_.json`] ?? {};
}

function humanize(folder: string): string {
  const last = folder.split('/').pop() ?? folder;
  return last.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/** The note's title: its first "# Heading" line, else the file name. */
export function noteTitle(note: Note): string {
  const m = note.body?.match(/^#\s+(.+?)\s*$/m);
  return m ? m[1] : humanize(note.id);
}

function sortKey(folder: string): [number, number, string] {
  const parts = folder.split('/');
  const top = category(parts[0]).position ?? 99;
  const sub = parts.length > 1 ? category(folder).position ?? 99 : 0;
  return [top, sub, folder];
}

/** All notes grouped by folder, in the order the folders' _category_.json positions give. */
export async function noteSections(): Promise<Section[]> {
  const notes = await getCollection('notes');
  const byFolder = new Map<string, Note[]>();
  for (const n of notes) {
    const folder = n.id.includes('/') ? n.id.slice(0, n.id.lastIndexOf('/')) : '';
    if (!byFolder.has(folder)) byFolder.set(folder, []);
    byFolder.get(folder)!.push(n);
  }
  const sections: Section[] = [];
  for (const [folder, list] of byFolder) {
    list.sort((a, b) => noteTitle(a).localeCompare(noteTitle(b)));
    const top = folder.split('/')[0];
    sections.push({
      key: folder,
      label: category(folder).label ?? humanize(folder || 'notes'),
      group: category(top).label ?? humanize(top),
      notes: list,
    });
  }
  return sections.sort((a, b) => {
    const ka = sortKey(a.key);
    const kb = sortKey(b.key);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2].localeCompare(kb[2]);
  });
}
