// Genera entrega/index.html: un único archivo autónomo (requisito del proyecto final).
// Incrusta three.min.js y las imágenes locales como base64 para que funcione
// abriéndolo con doble clic (file://) o publicado en cualquier ruta (GitHub Pages).
// Uso: node scripts/empaquetar.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
let html = readFileSync(join(raiz, 'index.html'), 'utf8');

// 1) three.js en línea
const three = readFileSync(join(raiz, 'public', 'three.min.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
const antes = html.length;
html = html.replace('<script src="/three.min.js"></script>', () => `<script>${three}</script>`);
if (html.length === antes) throw new Error('No se encontró <script src="/three.min.js">');

// 2) imágenes locales (/src/assets/... o /public/...) como data URI
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
html = html.replace(/(["'(])\/((?:src\/assets|assets)\/[^"')\s]+\.(?:jpe?g|png|svg|webp))/gi, (m, q, ruta) => {
  const candidatos = [join(raiz, ruta), join(raiz, 'public', ruta)];
  const f = candidatos.find(existsSync);
  if (!f) { console.warn('Imagen no encontrada:', ruta); return m; }
  return `${q}data:${mime[extname(f).toLowerCase()]};base64,${readFileSync(f).toString('base64')}`;
});

mkdirSync(join(raiz, 'entrega'), { recursive: true });
writeFileSync(join(raiz, 'entrega', 'index.html'), html);
console.log(`entrega/index.html listo (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
