// A pop-up scene: paper sheets hinged to the spread, with glowing sparks.
import * as THREE from '../../vendor/three.js';
import { drawSheet, SHEET } from './papercut.js';

const WIDTH = 1.86; const SCALE = WIDTH / SHEET.w; const HEIGHT = SHEET.h * SCALE;
const back = (t) => { const c = 1.4; const u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const clamp = (t) => Math.min(1, Math.max(0, t));

let sparkTexture;
function spark() {
  if (sparkTexture) return sparkTexture;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.2, 'rgba(255,255,255,.75)'); g.addColorStop(0.5, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); sparkTexture = new THREE.CanvasTexture(c); return sparkTexture;
}

export class Popup {
  constructor(scene, resolution) {
    this.group = new THREE.Group(); this.scene = scene;
    this.sheets = scene.sheets.map((s, i) => {
      const map = new THREE.CanvasTexture(drawSheet(s.draw, resolution)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
      const options = { map, alphaTest: 0.5, side: THREE.DoubleSide, alphaToCoverage: true };
      const material = s.lit ? new THREE.MeshBasicMaterial({ ...options, toneMapped: false }) : new THREE.MeshStandardMaterial({ ...options, roughness: 0.95 });
      const geometry = new THREE.PlaneGeometry(WIDTH, HEIGHT); geometry.translate(0, HEIGHT / 2 - 0.035, 0);
      const mesh = new THREE.Mesh(geometry, material); mesh.position.z = s.z; mesh.castShadow = !s.lit; mesh.receiveShadow = !s.lit;
      this.group.add(mesh); return { mesh, delay: (scene.sheets.length - 1 - i) * 0.07 };
    });
    if (scene.sparks.length) {
      const g = new THREE.BufferGeometry(); const n = scene.sparks.length; const pos = []; const col = []; const size = []; const c = new THREE.Color();
      scene.sparks.forEach(([x, y, s, color]) => { pos.push((x - 500) * SCALE, (620 - y) * SCALE, -0.1 + (s > 40 ? 0.16 : -Math.random() * 0.4)); c.set(color); col.push(c.r, c.g, c.b); size.push(s * 2.4, Math.random() * 6.3); });
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.setAttribute('spark', new THREE.BufferAttribute(new Float32Array(size), 2));
      this.sparks = new THREE.Points(g, new THREE.ShaderMaterial({
        transparent: true, premultipliedAlpha: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { map: { value: spark() }, time: { value: 0 }, rise: { value: 0 }, unit: { value: 1 } },
        vertexShader: 'attribute vec2 spark; attribute vec3 color; varying vec3 tint; uniform float time, rise, unit; void main(){ float f = .72 + .28 * sin(time * 2.6 + spark.y * 3.); tint = color * f * rise; vec4 p = modelViewMatrix * vec4(position.x, position.y * rise, position.z, 1.); gl_Position = projectionMatrix * p; gl_PointSize = spark.x * unit * (.85 + .15 * f) / -p.z; }',
        fragmentShader: 'uniform sampler2D map; varying vec3 tint; void main(){ gl_FragColor = vec4(tint * texture2D(map, gl_PointCoord).a, 0.); /* light only, no coverage */ }',
      }));
      this.sparks.frustumCulled = false; this.sparks.userData.count = n; this.group.add(this.sparks);
    }
  }
  /** rise: 0 folded flat … 1 standing. */
  set(rise, time, unit) {
    this.group.visible = rise > 0.002;
    if (!this.group.visible) return;
    this.sheets.forEach(({ mesh, delay }) => {
      const t = clamp((rise - delay) / (1 - delay)); const e = t >= 1 ? 1 : back(t);
      mesh.rotation.x = -Math.PI / 2 * (1 - e) + Math.sin(time * 0.9 + mesh.position.z * 5) * 0.008 * t;
      mesh.visible = t > 0.01;
    });
    if (this.sparks) { const u = this.sparks.material.uniforms; u.time.value = time; u.rise.value = clamp(rise * 1.6 - 0.6); u.unit.value = unit; }
  }
  dispose() { this.sheets.forEach(({ mesh }) => { mesh.geometry.dispose(); mesh.material.map.dispose(); mesh.material.dispose(); }); if (this.sparks) { this.sparks.geometry.dispose(); this.sparks.material.dispose(); } this.group.removeFromParent(); }
}
