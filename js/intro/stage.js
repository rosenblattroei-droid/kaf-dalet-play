// Turns a scroll position into a picture: cover opens, leaves turn, scenes fold and rise.
import * as THREE from '../../vendor/three.js';
import { Book } from './book.js';
import { Pages } from './pages.js';
import { Popup } from './popup.js';
import { SCENES } from './scenes.js';
import { EVENTS } from './events.js';

const clamp = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { const x = clamp(t); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
const LEAVES = 5;
const CLOSED_SKY = ['#0a1038', '#24409f'];
export const LAST = EVENTS.length + 1; // position at which the closing card is shown

export class Stage {
  /** events: [{ id, page }], scenes: art by id. centred: no room kept for words beside the book. */
  constructor(canvas, { brand, subtitle, rtl, events = EVENTS, scenes = SCENES, centred = false }) {
    this.canvas = canvas; this.rtl = rtl; this.events = events; this.scenes = scenes; this.centred = centred; this.position = 0; this.popups = new Map(); this.pages = new Pages();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NoToneMapping; // keep the paper colours exactly as drawn
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    this.rig = new THREE.Group(); this.scene.add(this.rig);
    this.book = new Book({ brand, subtitle, leaves: LEAVES }); this.rig.add(this.book.group);
    this.popupRoot = new THREE.Group(); this.rig.add(this.popupRoot);

    this.ambient = new THREE.HemisphereLight('#dfe6ff', '#b09a7c', 1.5);
    this.sun = new THREE.DirectionalLight('#fff1d6', 2.05); this.sun.position.set(-1.5, 3.1, 3.3); this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048); Object.assign(this.sun.shadow.camera, { left: -1.7, right: 1.7, top: 1.9, bottom: -1.5, near: 0.5, far: 8 }); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.012; this.sun.shadow.radius = 4;
    this.glow = new THREE.PointLight('#ffd9a0', 0, 3.2, 1.6); this.glow.position.set(0, 0.75, -0.18);
    this.scene.add(this.ambient, this.sun, this.glow);
    this.addDust();
    this.colorA = new THREE.Color(); this.colorB = new THREE.Color();
    this.resize();
  }

  addDust() {
    const n = 70; const g = new THREE.BufferGeometry(); const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 4.6; p[i * 3 + 1] = Math.random() * 3; p[i * 3 + 2] = (Math.random() - 0.5) * 2.6; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.dust = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: { value: 0 }, unit: { value: 1 } },
      vertexShader: 'uniform float time, unit; varying float a; void main(){ vec3 q = position; q.y = mod(q.y + time * .05 + sin(q.x * 9.) * .1, 3.) - .6; q.x += sin(time * .2 + position.y * 7.) * .08; a = smoothstep(-.6, .2, q.y) * (1. - smoothstep(1.4, 2.4, q.y)); vec4 p = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * p; gl_PointSize = unit * 13. / -p.z; }',
      fragmentShader: 'varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1., .88, .62) * a * .55 * smoothstep(.5, 0., d), 0.); }' }));
    this.dust.frustumCulled = false; this.scene.add(this.dust);
  }

  resize() {
    const w = this.canvas.clientWidth || 1; const h = this.canvas.clientHeight || 1; const ratio = Math.min(devicePixelRatio || 1, this.maxRatio ??= 2);
    this.size = [w, h]; this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h, false);
    this.wide = !this.centred && w / h > 1.05; this.unit = h * ratio / 900;
    const cam = this.camera; cam.aspect = w / h;
    // Leave room for the words: below on phones, beside the book on wide screens.
    if (this.wide) cam.setViewOffset(w, h, (this.rtl ? 1 : -1) * w * 0.17, h * 0.01, w, h); else cam.setViewOffset(w, h, 0, h * (this.centred ? 0.06 : 0.11), w, h);
    cam.updateProjectionMatrix();
    const tan = Math.tan(cam.fov * Math.PI / 360);
    this.distance = this.wide ? Math.max(2.5 / (2 * tan), 2.36 / (2 * tan * cam.aspect * 0.64)) : Math.max(2.2 / (2 * tan * cam.aspect), 2.7 / (2 * tan));
  }

  /** On a slow device draw fewer pixels rather than fewer frames. */
  pace(time) {
    const dt = time - (this.lastTime ?? time); this.lastTime = time;
    if (dt <= 0 || dt > 0.2) return; // paused, or a window in the background
    this.slow = (this.slow ?? 0) * 0.96 + (dt > 0.026 ? 0.04 : 0);
    if (this.slow > 0.6 && this.maxRatio > 1) { this.maxRatio = Math.max(1, Math.min(this.maxRatio, devicePixelRatio || 1) - 0.5); this.slow = 0; this.resize(); }
  }

  popup(i) {
    if (!this.popups.has(i)) { const p = new Popup(this.scenes[this.events[i].id], this.wide ? 1.2 : 1); p.set(0, 0, 1); this.popups.set(i, p); this.popupRoot.add(p.group); }
    return this.popups.get(i);
  }
  /** Keep only the neighbours in memory; prepares at most one scene per call. */
  prepare(i) {
    for (const k of this.popups.keys()) if (Math.abs(k - i) > 1) { this.popups.get(k).dispose(); this.popups.delete(k); }
    for (const k of [i, i + 1, i - 1]) if (k >= 0 && k < this.events.length && !this.popups.has(k)) { this.popup(k); return; }
  }
  pageTexture(i, side) {
    const e = this.events[Math.min(this.events.length - 1, Math.max(0, i))]; const scene = this.scenes[e.id];
    return this.pages.get(`${e.id}-${side}`, scene.page, e.page && [...e.page, side]);
  }

  /** position: 0 closed, 1…n the events, n+1 the closing card. */
  render(position, time) {
    this.pace(time);
    const n = this.events.length; const opening = clamp(position); const at = Math.max(0, position - 1);
    const i = Math.min(n - 1, Math.floor(at)); const local = at - i;
    const ending = clamp(position - n); const g = i < n - 1 ? clamp((local - 0.3) / 0.6) : 0;
    const book = this.book;

    // --- opening: the cover swings over while a few leaves riffle after it
    const swing = smooth((opening - 0.3) / 0.42); const riffle = opening < 1;
    book.pose(riffle ? Math.min(swing, 0.9999) : 1, (i + g) / Math.max(1, n - 1));
    if (swing >= 0.999 && riffle) book.pose(1, 0);
    book.left.textures(this.pageTexture(riffle ? 0 : (g > 0 ? i + 1 : i), 0), null);
    book.right.textures(null, this.pageTexture(i, 1));
    for (let j = 0; j < LEAVES; j++) {
      let t = 0;
      if (riffle) t = smooth((opening - 0.56 - j * 0.035) / 0.28); else if (g > 0) t = smooth((g - 0.14 - j * 0.045) / 0.5);
      const from = j === 0 ? i : i + 1; const to = j === LEAVES - 1 ? (riffle ? 0 : i + 1) : i;
      book.leaves[j].textures(this.pageTexture(riffle ? 0 : from, 0), this.pageTexture(to, 1));
      book.turn(j, t);
    }
    if (!riffle && g >= 1) book.right.textures(null, this.pageTexture(i + 1, 1));

    // --- pop-ups: the old one folds before the leaves pass, the new one rises after them
    const now = g > 0.5 ? i + 1 : i;
    const rise = riffle ? smooth((opening - 0.9) / 0.1) : g === 0 ? 1 : g < 0.5 ? 1 - smooth(g / 0.17) : smooth((g - 0.82) / 0.18);
    this.popupRoot.position.y = book.surface;
    this.popups.forEach((p, k) => p.set(k === now ? rise * (1 - smooth(ending * 1.6)) : 0, time, this.unit));
    if (!this.popups.has(now) || !riffle) this.prepare(now); else if (opening > 0.02) this.prepare(0);
    if (opening === 0 && !this.popups.size) this.popup(0);

    // --- light and sky
    const a = this.scenes[this.events[i].id]; const b = this.scenes[this.events[Math.min(n - 1, i + 1)].id]; const cross = smooth((g - 0.2) / 0.6);
    const tint = (from, to, t) => `#${this.colorA.set(from).lerp(this.colorB.set(to), t).getHexString()}`;
    const open = smooth((opening - 0.45) / 0.5);
    this.sky = [0, 1].map((k) => (riffle ? tint(CLOSED_SKY[k], a.sky[k], open) : tint(a.sky[k], b.sky[k], cross)));
    const dark = (id) => (id === 'shoah' ? 0.12 : id === 'destruction' ? 0.62 : 1);
    const day = mix(dark(this.events[i].id), dark(this.events[Math.min(n - 1, i + 1)].id), cross);
    this.sun.intensity = 2.05 * day; this.ambient.intensity = mix(0.35, 1.5, day);
    const s = now === i ? a : b; this.glow.color.set(s.glow[0]); this.glow.intensity = s.glow[1] * 0.72 * rise * (0.92 + 0.08 * Math.sin(time * 5.1) * Math.sin(time * 3.3)); this.glow.position.y = book.surface + 0.62;

    // --- camera and the closed book's slow float
    const lie = smooth((opening - 0.05) / 0.5); const idle = 1 - lie;
    this.rig.rotation.set(mix(0.98 + Math.sin(time * 0.7) * 0.025, 0, lie), mix(-0.32 + Math.sin(time * 0.5) * 0.09, Math.sin(time * 0.35) * 0.025, lie), mix(0.06, 0, lie));
    this.rig.position.set(mix(PAGE_CENTER * Math.cos(0.32), 0, smooth((opening - 0.3) / 0.45)), mix(0.34 + Math.sin(time * 0.9) * 0.025, 0, lie), 0);
    const pitch = mix(0.3, 0.56, lie) + smooth(ending) * 0.5 - rise * 0.06; const zoom = (idle * 0.06 + 1) * (1 - smooth(ending) * 0.18);
    const d = this.distance * zoom; const ty = mix(0.36, 0.42, lie) - smooth(ending) * 0.25;
    this.camera.position.set(Math.sin(time * 0.21) * 0.05, ty + Math.sin(pitch) * d, Math.cos(pitch) * d); this.camera.lookAt(0, ty, 0);
    this.dust.material.uniforms.time.value = time; this.dust.material.uniforms.unit.value = this.unit;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() { this.popups.forEach((p) => p.dispose()); this.pages.dispose(); this.scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((m) => { m?.map?.dispose(); m?.dispose?.(); }); }); this.renderer.dispose(); this.renderer.forceContextLoss(); }
}
const PAGE_CENTER = 0.52;
