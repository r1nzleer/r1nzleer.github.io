// Quita los metadatos (ubicación, cámara, fecha) de las imágenes de src/.
// Uso: npm run limpiar
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
let limpias = 0;
for (const nombre of fs.readdirSync('src', { recursive: true })) {
  const archivo = path.join('src', nombre);
  if (!/\.(jpe?g|png|webp)$/i.test(archivo)) continue;
  const original = fs.readFileSync(archivo);
  const m = await sharp(original).metadata();
  if (!m.exif && !m.xmp && !m.iptc && !m.comments?.length) continue;
  const foto = sharp(original).rotate(); // aplica el giro que venía en los metadatos
  if (m.format === 'jpeg') foto.jpeg({ quality: 92 });
  if (m.format === 'webp') foto.webp({ quality: 92 });
  fs.writeFileSync(archivo, await foto.toBuffer());
  console.log(`Limpia: ${archivo}`);
  limpias++;
}
console.log(limpias ? `Imágenes limpiadas: ${limpias}` : 'No había metadatos que quitar.');
