import type { CollectionEntry } from 'astro:content';

export const chapterOrder = ['school', 'college', 'work', 'travel', 'family', 'misc'] as const;

/** Memories in story order: by chapter, featured first, then by `order`, then title. No dates involved. */
export const sortMemories = (list: CollectionEntry<'life'>[]) =>
  [...list].sort(
    (a, b) =>
      chapterOrder.indexOf(a.data.chapter) - chapterOrder.indexOf(b.data.chapter) ||
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
