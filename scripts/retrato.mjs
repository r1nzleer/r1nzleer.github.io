// Fotocopia el avatar: puntos negros y el audífono en rojo.
// Uso: node scripts/retrato.mjs   (lee src/assets/avatar.jpg)
import sharp from 'sharp';
const W = 460;
const { data, info } = await sharp('src/assets/avatar.jpg').resize(W, null, { kernel: 'cubic' }).removeAlpha().sharpen({ sigma: 1.6, m2: 4 }).raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const suave = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const luz = new Float32Array(w * h), rojo = new Uint8Array(w * h);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = y * w + x, [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
  rojo[i] = r > 165 && g > 55 && b < 110 && r - b > 95 && x > w * 0.2 ? 1 : 0;
  // El fondo rosado y celeste es luminoso: al mirar el canal más fuerte, la figura queda sola.
  let v = suave(0.3, 0.8, Math.max(r, g, b) / 255);
  const orilla = Math.max(1 - suave(0, 0.3, x / w), 1 - suave(0, 0.16, y / h), suave(0.62, 1, x / w) * (1 - suave(0.5, 0.8, y / h)));
  luz[i] = v + (1 - v) * orilla;
}
const salida = async (archivo, tinta) => {
  const v = Float32Array.from(luz), out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, blanco = v[i] > 0.5 ? 1 : 0, e = v[i] - blanco;
    if (x + 1 < w) v[i + 1] += e * 0.4375;
    if (y + 1 < h) { if (x) v[i + w - 1] += e * 0.1875; v[i + w] += e * 0.3125; if (x + 1 < w) v[i + w + 1] += e * 0.0625; }
    const c = rojo[i] ? [214, 16, 36] : !blanco ? tinta : null;
    if (c) out.set([...c, 255], i * 4);
  }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } }).png({ palette: true }).toFile(archivo);
};
await salida('src/assets/fotocopia.png', [17, 19, 20]);
