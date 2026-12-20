// Textures for the printed pages: real columns of scripture set on warm paper.
import * as THREE from '../../vendor/three.js';
import { loadBook, getBook } from '../services/tanakh.js';
import { readingText, shape, gematria } from '../services/text.js';

const W = 560; const H = 760;

function paper(tint) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = tint; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(120,90,40,${Math.random() * 0.05})`; x.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1); }
  return [c, x];
}
function finish(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** A page set in two columns, like a printed Tanakh. */
function setText(x, words, title) {
  x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#12297a'; x.font = '700 30px "Frank Ruhl Libre", serif'; x.fillText(title, W / 2, 56);
  x.fillStyle = 'rgba(200,30,58,.7)'; x.fillRect(W / 2 - 60, 70, 120, 2);
  x.fillStyle = 'rgba(30,24,40,.82)'; x.font = '500 19px "Frank Ruhl Libre", serif'; x.textAlign = 'right';
  let i = 0;
  for (const right of [W - 44, W / 2 - 14]) {
    const width = W / 2 - 58;
    for (let y = 108; y < H - 40 && words.length; y += 27) {
      const line = []; let used = 0;
      while (true) { const w = words[i % words.length]; const m = x.measureText(`${w} `).width; if (used + m > width) break; line.push([w, m]); used += m; i++; }
      const gap = line.length > 1 ? (width - used) / (line.length - 1) : 0; let px = right;
      for (const [w, m] of line) { x.fillText(w, px, y); px -= m + gap; }
      if (!line.length) i++;
    }
  }
}

export class Pages {
  constructor() { this.cache = new Map(); }
  /** Returns a texture at once and fills in its text when the book has loaded. */
  get(key, tint, source, onready) {
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, x] = paper(tint); const t = finish(c); this.cache.set(key, t);
    if (source) {
      const [slug, chapter, offset] = source;
      loadBook(slug).then((text) => {
        const words = shape(readingText(text.slice(chapter - 1, chapter + 2).flat().join(' ')), 'nikud').split(/\s+/);
        setText(x, words.slice(offset ? 130 : 0), `${getBook(slug).names.he} ${gematria(chapter)}`); t.needsUpdate = true; onready?.();
      }).catch(() => {});
    }
    return t;
  }
  dispose() { this.cache.forEach((t) => t.dispose()); this.cache.clear(); }
}
