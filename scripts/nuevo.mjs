// Uso: npm run nuevo -- "Título del post"
// Copia docs/plantilla.md con el título y la fecha de hoy.
import fs from 'node:fs';
const titulo = process.argv.slice(2).join(' ').trim();
if (!titulo) { console.error('Falta el título. Ejemplo: npm run nuevo -- "Mi primer post personal"'); process.exit(1); }
const d = new Date();
const fecha = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const slug = titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) { console.error('El título necesita al menos una letra o un número.'); process.exit(1); }
const base = 'src/content/posts';
if (fs.readdirSync(base).some((c) => c.replace(/^\d{4}-\d{2}-\d{2}-/, '') === slug)) { console.error(`Ya existe un post con la dirección /posts/${slug}/`); process.exit(1); }
const dir = `${base}/${fecha}-${slug}`;
const texto = fs.readFileSync('docs/plantilla.md', 'utf8')
  .replace(/^title:.*$/m, () => `title: ${JSON.stringify(titulo)}`)
  .replace(/^date:.*$/m, `date: ${fecha}`);
fs.mkdirSync(dir);
fs.writeFileSync(`${dir}/index.md`, texto);
console.log(`Creado: ${dir}/index.md`);
