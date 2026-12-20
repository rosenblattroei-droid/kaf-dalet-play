// The 3D book: boards, page blocks and bending leaves. A Hebrew book, so leaves turn from left to right.
import * as THREE from '../../vendor/three.js';

export const PAGE = { w: 1, h: 1.36 };
const COLS = 22;
const GUTTER = 0.045;
const dip = (s) => GUTTER * (1 - Math.exp(-9 * s));
const mix = (a, b, t) => a + (b - a) * t;

/** One leaf. turn = 0 lies on the left, 1 lies on the right. Front faces up on the left, back on the right. */
class Leaf {
  constructor(group) {
    const index = []; const n = COLS + 1;
    for (let i = 0; i < COLS; i++) index.push(i, i + n, i + 1, i + 1, i + n, i + n + 1);
    this.position = new THREE.BufferAttribute(new Float32Array(n * 2 * 3), 3);
    this.normal = new THREE.BufferAttribute(new Float32Array(n * 2 * 3), 3);
    this.sides = [0, 1].map((side) => {
      const uv = new Float32Array(n * 2 * 2);
      for (let i = 0; i < n; i++) for (let r = 0; r < 2; r++) { const k = (r * n + i) * 2; uv[k] = side ? i / COLS : 1 - i / COLS; uv[k + 1] = r ? 0 : 1; }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', this.position); g.setAttribute('normal', this.normal); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(index);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ side: side ? THREE.FrontSide : THREE.BackSide, roughness: 0.92, metalness: 0 }));
      m.castShadow = side === 0; m.receiveShadow = true; m.frustumCulled = false; group.add(m);
      return m;
    });
    this.sides[0].material.shadowSide = THREE.DoubleSide;
  }
  set(turn, leftY, rightY, lift = 0) {
    const n = COLS + 1; const p = this.position.array; const q = this.normal.array;
    const air = Math.sin(Math.PI * turn); const base = mix(leftY, rightY, turn);
    let x = 0; let y = 0;
    for (let i = 0; i < n; i++) {
      const s = i / COLS;
      // The free edge trails behind the spine edge, which bends the paper.
      const lag = air * (0.95 * s + 0.35 * Math.sin(Math.PI * s));
      const a = Math.min(Math.PI, Math.max(0, Math.PI * (1 - turn) + lag));
      if (i) { x += Math.cos(a) / COLS; y += Math.sin(a) / COLS; }
      const flat = dip(s) * (1 - air);
      for (let r = 0; r < 2; r++) {
        const k = (r * n + i) * 3;
        p[k] = x * PAGE.w; p[k + 1] = base + y * PAGE.w + flat + lift; p[k + 2] = (r ? 0.5 : -0.5) * PAGE.h;
        q[k] = -Math.sin(a); q[k + 1] = Math.cos(a); q[k + 2] = 0;
      }
    }
    this.position.needsUpdate = true; this.normal.needsUpdate = true;
  }
  show(on) { this.sides.forEach((m) => { m.visible = on; }); }
  textures(front, back) { [front, back].forEach((t, i) => { const m = this.sides[i].material; if (t && m.map !== t) { const fresh = !m.map; m.map = t; if (fresh) m.needsUpdate = true; } }); }
}

function edgeTexture() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d');
  for (let i = 0; i < 64; i++) { const v = 205 + Math.random() * 45; x.fillStyle = `rgb(${v},${v - 8},${v - 28})`; x.fillRect(0, i, 8, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function coverTexture(brand, subtitle) {
  const c = document.createElement('canvas'); c.width = 760; c.height = 1020; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 760, 1020); g.addColorStop(0, '#2446b4'); g.addColorStop(1, '#101f63'); x.fillStyle = g; x.fillRect(0, 0, 760, 1020);
  x.globalAlpha = 0.09; x.fillStyle = '#fff';
  for (let i = 0; i < 1020; i += 6) for (let j = (i / 6) % 2 * 6; j < 760; j += 12) x.fillRect(j, i, 6, 3);
  x.globalAlpha = 1;
  const gold = x.createLinearGradient(0, 0, 760, 1020); ['#f9e3a0', '#d79a2b', '#fbe9b4', '#c98a22', '#f5d78a'].forEach((v, i) => gold.addColorStop(i / 4, v));
  x.strokeStyle = gold; x.lineWidth = 7; x.strokeRect(44, 44, 672, 932); x.lineWidth = 2; x.strokeRect(60, 60, 640, 900);
  // woven band in the three dyes, the site's own motif
  const dyes = ['#ffffff', '#f3a3df', '#ff6f7d'];
  for (const y0 of [96, 836]) for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { const over = (i + r) % 2 === 0; x.fillStyle = dyes[r]; x.beginPath(); x.roundRect(94 + i * 29 + (over ? 0 : 6), y0 + r * 29 + (over ? 6 : 0), over ? 29 : 17, over ? 17 : 29, 4); x.fill(); }
  x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 6; x.shadowOffsetY = 4;
  x.font = '900 330px "Frank Ruhl Libre", serif'; x.fillText(brand, 380, 470);
  x.font = '700 58px "Frank Ruhl Libre", serif'; x.fillText(subtitle, 380, 690);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

const THICK = 0.045;   // the page block when everything is on one side
const REST = 0.065;  // what always stays on each side
const BOARD = 0.035;

export class Book {
  constructor({ brand, subtitle, leaves = 5 }) {
    this.group = new THREE.Group();
    const edge = edgeTexture();
    const paper = new THREE.MeshStandardMaterial({ map: edge, roughness: 1 });
    this.blocks = [-1, 1].map((side) => { const m = new THREE.Mesh(new THREE.BoxGeometry(PAGE.w, 1, PAGE.h), paper); m.position.x = side * PAGE.w / 2; m.receiveShadow = true; m.castShadow = true; this.group.add(m); return m; });

    const cloth = new THREE.MeshStandardMaterial({ color: '#1b3a9c', roughness: 0.75 });
    const front = new THREE.MeshStandardMaterial({ map: coverTexture(brand, subtitle), roughness: 0.85 });
    const board = new THREE.BoxGeometry(PAGE.w + 0.05, BOARD, PAGE.h + 0.09);
    const back = new THREE.Mesh(board, cloth); back.position.set(-(PAGE.w + 0.05) / 2, BOARD / 2, 0); back.castShadow = back.receiveShadow = true;
    this.hinge = new THREE.Group();
    const cover = new THREE.Mesh(board, [cloth, cloth, front, cloth, cloth, cloth]); cover.position.set(-(PAGE.w + 0.05) / 2, BOARD / 2, 0); cover.castShadow = cover.receiveShadow = true;
    this.hinge.add(cover);
    this.spine = new THREE.Mesh(new THREE.BoxGeometry(BOARD, 1, PAGE.h + 0.09), cloth); this.spine.castShadow = true;
    this.group.add(back, this.hinge, this.spine);

    this.left = new Leaf(this.group); this.right = new Leaf(this.group);
    this.leaves = Array.from({ length: leaves }, () => new Leaf(this.group));
    this.leaves.forEach((l) => l.show(false));
  }

  /** open: 0 closed … 1 cover flat. progress: share of the pages already on the right. */
  pose(open, progress) {
    const total = THICK + REST * 2;
    const moved = open < 1 ? 0 : REST + THICK * progress;
    const l = total - moved; const r = Math.max(moved, 0.001);
    this.leftTop = BOARD + l; this.rightTop = BOARD + r;
    [l, r].forEach((h, i) => { const b = this.blocks[i]; const hh = Math.max(0.002, h - GUTTER - 0.004); b.scale.y = hh; b.position.y = BOARD + hh / 2; b.visible = i === 0 || open >= 1; });
    const y = mix(BOARD + total + 0.006, 0, Math.min(1, open * 1.15));
    this.hinge.position.y = y + (open > 0.5 ? BOARD * (open - 0.5) * 2 : 0);
    this.hinge.rotation.z = -Math.PI * open;
    const spineH = total + BOARD * 2;
    this.spine.scale.y = spineH; const lay = Math.min(1, open * 1.15);
    this.spine.rotation.z = -Math.PI / 2 * lay; this.spine.position.set(mix(BOARD / 2 + 0.004, 0, lay), mix(spineH / 2, BOARD / 2 - 0.004, lay), 0);
    this.spine.scale.y = mix(spineH, 0.1, lay);
    this.left.set(0, this.leftTop - GUTTER, this.leftTop - GUTTER);
    this.right.set(1, this.rightTop - GUTTER, this.rightTop - GUTTER); this.right.show(open >= 1);
  }
  turn(i, t) { const on = t > 0 && t < 1; this.leaves[i].show(on); if (on) this.leaves[i].set(t, this.leftTop - GUTTER, this.rightTop - GUTTER, 0.004 + (this.leaves.length - i) * 0.0012 * (1 - t) + i * 0.0012 * t); }
  get surface() { return Math.max(this.leftTop, this.rightTop); }
}
