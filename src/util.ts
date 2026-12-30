import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function todos(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.borrador);
  return posts.sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
}
export const fecha = (d: Date) =>
  d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const url = (p: Post) => `/posts/${p.id}/`;
/** Título sin los emojis del final, para los listados. */
export const titulo = (p: Post) => p.data.title.replace(/[\s\p{Extended_Pictographic}\u200d\ufe0f]+$/u, '');
