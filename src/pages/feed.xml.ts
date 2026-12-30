import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { sitio } from '../sitio';
import { todos, url } from '../util';

export async function GET(context: APIContext) {
  return rss({
    title: sitio.nombre,
    description: sitio.descripcion,
    site: context.site!,
    items: (await todos()).map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.resumen, link: url(p) })),
  });
}
