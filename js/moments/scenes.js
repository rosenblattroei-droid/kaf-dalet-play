// Pop-up art for the great moments inside the chapters. Same format as js/intro/scenes.js.
import { INK as C, seeded } from '../intro/papercut.js';
import { SCENES as STORY } from '../intro/scenes.js';

const stars = (n, seed, color = '#fff6d8', bottom = 280) => { const r = seeded(seed); return Array.from({ length: n }, () => [40 + r() * 920, r() * bottom, 5 + r() * 11, color]); };
const sheep = (k, x, y, s, face = C.deep) => k.at(x, y, s, () => { [-16, 16].forEach((i) => k.rect(i - 4, -18, 8, 22, face, 2)); [[-24, -34, 20], [0, -42, 24], [24, -34, 20], [0, -26, 24]].forEach(([a, b, r]) => k.circle(a, b, r, C.paper, { shadow: false, rim: 0 })); k.path('M30-52q22-6 26 10q-2 16-18 14q-14-4-8-24Z', face); });
const wheat = (k, x, y, s, lean = 0) => k.at(x, y, s, () => { k.line(`M0 6Q${lean * 0.4}-70 ${lean}-150`, C.clay, 5); k.times(5, (i) => { const t = -150 + i * 20; const c = lean * (1 - i * 0.09); k.path(`M${c} ${t + 16}q-24-8-20-34q20 6 20 34Z`, C.gold); k.path(`M${c} ${t + 16}q24-8 20-34q-20 6-20 34Z`, C.amber); }); });
const sword = 'M-9 0V-210L0-238L9-210V0ZM-40 0H40V14H-40ZM-8 14H8V58H-8Z';

const NEW = {
  eden: {
    sky: ['#0f3a4a', '#7cc3a0'], page: '#fbf6e2', glow: ['#ffe7a0', 2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(500, 210, 170, '#f7e6a6'); k.hills([[0, 420], [250, 350], [520, 400], [780, 340], [1000, 420]], '#3f8f7a'); } },
      { z: -0.26, draw: (k) => { [[110, 1.5], [240, 1.1], [770, 1.15], [890, 1.5]].forEach(([x, s], i) => k.tree(x, 600, s * 1.25, i % 2 ? C.leaf : C.leafDark)); } },
      { z: 0, draw: (k) => { k.path('M470 620Q490 470 452 330L486 340L498 250L520 336L560 318Q516 470 540 620Z', C.clay); [[400, 240, 92], [600, 240, 96], [500, 170, 112], [452, 300, 74], [560, 300, 74]].forEach(([x, y, r]) => k.circle(x, y, r, C.leaf)); [[400, 250], [470, 160], [560, 190], [620, 262], [520, 290], [440, 320], [362, 210]].forEach(([x, y]) => k.circle(x, y, 17, C.shani)); } },
      { z: 0.1, draw: (k) => { k.line('M560 600Q440 570 470 520T545 455T478 395', C.gold, 20); k.circle(474, 386, 16, C.gold); k.circle(470, 382, 4, C.deep); k.line('M460 392l-20 8', C.shani, 4); } },
      { z: 0.32, draw: (k) => { k.waves(600, 24, 110, C.sky); [[120, C.rose], [200, C.amber], [300, C.coral], [700, C.rose], [800, C.linen], [900, C.coral]].forEach(([x, c]) => { k.line(`M${x} 604V560`, C.leafDark, 5); k.times(5, (i) => k.circle(x + Math.cos(i * 1.26) * 13, 552 + Math.sin(i * 1.26) * 13, 10, c, { shadow: false })); k.circle(x, 552, 8, C.gold); }); } },
    ], sparks: [],
  },
  noah: {
    sky: ['#26408f', '#9cc3e8'], page: '#f7f2e2', glow: ['#fff0c4', 1.8],
    sheets: [
      { z: -0.5, draw: (k) => { [C.shani, C.coral, C.gold, C.leaf, C.sky, C.tekhelet, C.argaman].forEach((c, i) => k.ring(500, 560, 440 - i * 26, 416 - i * 26, c, { rim: 0.15, shadow: false })); } },
      { z: -0.26, draw: (k) => { k.waves(500, 50, 140, C.tekhelet, 10); } },
      { z: -0.02, draw: (k) => { k.path('M190 420Q220 590 340 596H680Q790 586 826 420Q700 470 500 466T190 420Z', C.clay); k.line('M222 490Q500 530 794 490M256 540Q500 572 760 540', '#7c4a24', 5); k.rect(330, 320, 350, 140, C.sand, 6); k.poly([[300, 326], [505, 224], [712, 326]], C.shani); [380, 480, 580].forEach((x) => k.arch(x, 430, 56, 74, C.deep)); k.path('M392 426q-4-40 18-46q-2-30 14-32q2 24-2 78Z', C.gold); sheep(k, 606, 432, 0.62); k.circle(508, 396, 15, C.ice); } },
      { z: 0.2, draw: (k) => k.waves(560, 56, 128, C.sky, -30) },
      { z: 0.3, draw: (k) => { k.path('M760 190q40-34 78-8q34-30 72-18q-26 8-40 34q-22 30-58 24l-34 14q8-18 4-28q-14-2-22-18Z', C.paper); k.line('M762 196l-34 12', C.leaf, 5); k.path('M734 204q-16-12-26 2q12 12 26-2ZM744 212q-6 16-22 12q4-14 22-12Z', C.leaf); } },
      { z: 0.42, draw: (k) => k.waves(602, 36, 100, C.ice, 12) },
    ], sparks: [],
  },
  babel: {
    sky: ['#4a2c7a', '#f3a86a'], page: '#f8ecd6', glow: ['#ffcf8a', 2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(760, 190, 80, C.amber); k.hills([[0, 460], [300, 420], [700, 450], [1000, 410]], '#8a5aa0'); } },
      { z: -0.2, draw: (k) => { k.times(7, (i) => { const w = 470 - i * 56; const y = 620 - i * 78; k.poly([[500 - w / 2, y], [500 - w / 2 + 18, y - 84], [500 + w / 2 - 18, y - 84], [500 + w / 2, y]], i % 2 ? C.sand : C.clay); const n = 7 - i; k.times(n, (j) => k.arch(500 - w / 2 + 26 + j * (w - 52) / n + 4, y - 4, Math.max(14, (w - 52) / n - 14), 52, i % 2 ? C.argaman : C.deep, { shadow: false })); }); k.path('M430 74l14-34 18 20 20-40 18 36 24-22 10 44Z', C.sand); } },
      { z: 0, draw: (k) => { [[170, 120], [830, 250]].forEach(([x, y]) => { const p = 'M-70 10q-6-44 40-42q22-40 66-18q44-10 48 30q22 22-6 34q-80 12-148-4Z'; k.at(x, y, 1, () => k.path(p, C.linen)); }); [['א', 250, 260, C.coral], ['Ω', 760, 330, C.gold], ['R', 200, 400, C.sky], ['ש', 820, 440, C.rose]].forEach(([s, x, y, c]) => { k.circle(x, y, 38, c); k.text(s, x, y + 3, 44, C.deep); }); } },
      { z: 0.28, draw: (k) => { k.hills([[0, 596], [500, 580], [1000, 596]], C.sand); k.times(10, (i) => k.person(130 + i * 84, 606, 0.75 + (i % 3) * 0.12, [C.tekhelet, C.shani, C.argaman, C.gold, C.leafDark][i % 5], i % 3 === 0)); } },
    ], sparks: [],
  },
  akeda: {
    sky: ['#1c1a5a', '#f0a070'], page: '#f7ecd9', glow: ['#ffd08a', 2.4],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(500, 250, 130, C.amber); k.hills([[0, 420], [220, 330], [500, 400], [800, 310], [1000, 400]], '#70508f'); } },
      { z: -0.24, draw: (k) => { k.path('M60 640Q240 560 340 440Q430 380 560 384Q700 400 780 500Q860 580 960 640Z', C.clay); } },
      { z: 0, draw: (k) => { [[400, 500, 92], [490, 500, 100], [586, 500, 80], [420, 446, 110], [528, 446, 112]].forEach(([x, y, w], i) => k.rect(x, y, w, 58, i % 2 ? C.stone : C.stoneDark, 12)); k.times(5, (i) => k.at(430 + i * 42, 440, 1, () => k.rect(0, -16, 76, 17, i % 2 ? '#8a5a34' : C.clay, 8))); } },
      { z: 0.16, draw: (k) => { k.at(790, 596, 1.7, () => { [-22, 18].forEach((i) => k.rect(i, -30, 9, 34, C.deep, 2)); k.path('M-44-40q-4-40 44-42q50 0 46 36q-40 22-90 6Z', C.linen); k.path('M34-76q30-14 40 10q0 22-24 20q-18-6-16-30Z', C.sand); k.line('M50-80q-30-26-40 2q0 20 20 16', C.gold, 8); }); const r = seeded(3); k.times(20, () => { const x = 720 + r() * 190; k.line(`M${x} 610q${-30 + r() * 60}-70 ${-40 + r() * 80}-${110 + r() * 60}`, C.leafDark, 5); }); } },
      { z: 0.34, draw: (k) => { k.hills([[0, 590], [400, 580], [1000, 596]], C.sand); k.person(230, 600, 1.8, C.tekhelet, true); k.person(310, 602, 1.25, C.shani); } },
    ], sparks: [...stars(14, 4, '#fff3c4', 160), [500, 190, 110, '#ffe2a0']],
  },
  ladder: {
    sky: ['#070d35', '#3b4bb8'], page: '#f4efe2', glow: ['#ffe9b0', 3],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { k.circle(540, 204, 190, '#8f9cf0'); k.circle(540, 204, 140, '#f5dfa0'); k.circle(540, 204, 92, '#fff5d4'); } },
      { z: -0.3, lit: true, draw: (k) => { k.path('M380 600L528 20H548L404 600ZM600 600L580 20H600L626 600Z', C.gold); k.times(13, (i) => { const y = 570 - i * 43; const t = (600 - y) / 580; k.rect(394 + t * 140, y, 222 - t * 158, 14, C.amber, 5); }); } },
      { z: -0.1, draw: (k) => { k.path('M270 270q10-46 66-40q30-34 72-8q44-8 40 34q-84 26-178 14Z', C.ice); k.path('M620 320q10-46 66-40q30-34 72-8q44-8 40 34q-84 26-178 14Z', C.ice); k.hills([[0, 540], [300, 500], [640, 560], [1000, 510]], '#4a3b86'); } },
      { z: 0.16, draw: (k) => { k.hills([[0, 580], [400, 570], [1000, 590]], C.clay); k.rect(230, 548, 70, 40, C.stone, 16); k.path('M284 556q40-34 130-22q90-6 120 40q-120 24-250 14Z', C.argaman); k.circle(268, 540, 21, C.sand); k.palm(850, 590, 1.2, C.leafDark); } },
    ], sparks: [...stars(50, 15), ...Array.from({ length: 9 }, (_, i) => [455 + i * 16 + (i % 2 ? 34 : -30), 520 - i * 54, 44, '#ffe6a6'])],
  },
  joseph: {
    sky: ['#101a5c', '#8a5cc0'], page: '#fbf3de', glow: ['#ffdc94', 2.4],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(230, 140, 74, C.gold); k.path('M800 60A80 80 0 1 0 872 178A64 64 0 1 1 800 60Z', C.linen); k.hills([[0, 430], [300, 360], [650, 420], [1000, 350]], '#5a4aa6'); } },
      { z: -0.26, draw: (k) => { k.times(9, (i) => { const x = 110 + i * 98; if (Math.abs(x - 500) > 60) [-14, 0, 14].forEach((d) => wheat(k, x + d, 560, 1.15, (x < 500 ? 46 : -46) + d)); }); } },
      { z: 0, draw: (k) => { const stripes = [C.shani, C.gold, C.tekhelet, C.rose, C.leaf, C.coral, C.argaman, C.amber]; k.ctx.save(); const coat = new Path2D('M420 170Q500 200 580 170L720 300L664 372L606 320L640 600H360L394 320L336 372L280 300Z'); k.cut(coat, C.linen); k.ctx.clip(coat); stripes.forEach((c, i) => { k.ctx.fillStyle = c; k.ctx.fillRect(270 + i * 58, 150, 46, 470); }); k.ctx.restore(); k.ctx.save(); k.ctx.clip(coat); k.ctx.strokeStyle = 'rgba(255,255,255,.6)'; k.ctx.lineWidth = 7; k.ctx.stroke(coat); k.ctx.restore(); k.path('M452 178Q500 250 548 178Q500 196 452 178Z', C.deep); k.rect(372, 420, 256, 24, C.gold, 8); } },
      { z: 0.3, draw: (k) => { k.hills([[0, 596], [500, 588], [1000, 598]], C.sand); k.times(5, (i) => k.person(90 + i * 46, 606, 0.8, [C.deep, C.leafDark, C.argaman, C.tekhelet, C.clay][i])); k.times(5, (i) => k.person(730 + i * 46, 606, 0.8, [C.clay, C.argaman, C.leafDark, C.deep, C.tekhelet][i])); } },
    ], sparks: Array.from({ length: 11 }, (_, i) => [320 + (i % 6) * 72, 60 + (i % 3) * 44, 34, '#fff3c4']),
  },
  basket: {
    sky: ['#1b4f8a', '#f6d9a0'], page: '#f7f0dc', glow: ['#ffe6b0', 2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(700, 190, 88, C.amber); k.poly([[90, 440], [230, 230], [370, 440]], C.clay); k.poly([[300, 440], [390, 310], [480, 440]], C.sand); k.hills([[0, 440], [1000, 430]], C.sand); } },
      { z: -0.28, draw: (k) => { k.waves(480, 34, 130, C.tekhelet, 0); k.palm(890, 480, 1); } },
      { z: -0.06, draw: (k) => { const r = seeded(8); k.times(34, (i) => { const x = i < 17 ? 20 + r() * 270 : 720 + r() * 270; const h = 190 + r() * 200; const d = -20 + r() * 40; k.line(`M${x} 630Q${x} ${620 - h / 2} ${x + d} ${620 - h}`, i % 2 ? C.leaf : C.leafDark, 8); k.rect(x + d - 8, 596 - h, 16, 56, C.clay, 8); }); } },
      { z: 0.1, draw: (k) => { k.path('M350 480Q360 590 500 592T650 480Q500 520 350 480Z', C.gold); k.line('M366 520Q500 560 634 520M384 552Q500 586 616 552', C.clay, 5); k.path('M350 480Q370 360 480 350Q440 420 470 500Q400 500 350 480Z', C.clay); k.path('M470 498q10-60 80-54q60 4 82 44q-70 26-162 10Z', C.ice); k.circle(496, 452, 25, C.sand); k.line('M488 454q4 4 8 0M500 454q4 4 8 0', C.deep, 3); } },
      { z: 0.3, draw: (k) => k.waves(584, 42, 118, C.sky, -20) },
    ], sparks: [[500, 410, 120, '#ffe9b8']],
  },
  bush: {
    sky: ['#160c30', '#8a3550'], page: '#f5e8d2', glow: ['#ff9a3c', 4],
    sheets: [
      { z: -0.5, draw: (k) => { k.path('M0 640L180 300L280 380L430 180L560 320L700 240L1000 640Z', '#4b2a5a'); } },
      { z: -0.2, lit: true, draw: (k) => { const r = seeded(2); k.times(9, (i) => k.flame(350 + i * 38, 560, 2.6 + Math.sin(i / 8 * Math.PI) * 2.6 + r() * 0.5, i % 2 ? '#f0662c' : '#f78f3a', '#ffd25c')); } },
      { z: -0.02, draw: (k) => { const r = seeded(19); k.times(26, (i) => { const a = -Math.PI * (0.12 + 0.76 * (i / 25)); const l = 170 + r() * 160; const x = 500 + Math.cos(a) * l; const y = 600 + Math.sin(a) * l; k.line(`M500 606Q${500 + Math.cos(a) * l * 0.4} ${590 + Math.sin(a) * l * 0.7} ${x} ${y}`, '#4a2c20', 7); k.times(3, (j) => { const t = 0.55 + j * 0.2; k.circle(500 + Math.cos(a) * l * t, 600 + Math.sin(a) * l * t, 12, j % 2 ? C.leaf : C.leafDark, { shadow: false }); }); }); } },
      { z: 0.26, draw: (k) => { k.hills([[0, 590], [300, 600], [700, 596], [1000, 580]], C.clay); k.person(180, 600, 1.8, C.tekhelet, true); [[255, 606], [300, 612]].forEach(([x, y]) => k.path(`M${x} ${y}q-4-16 10-18h22q12 6 8 18Z`, '#5c3518')); sheep(k, 800, 606, 1.1); sheep(k, 890, 610, 0.9); } },
    ], sparks: stars(26, 14, '#ffb04d', 420).map(([x, y, s, c]) => [300 + x * 0.4, y + 60, s, c]),
  },
  tabernacle: {
    sky: ['#1a1d60', '#e6a878'], page: '#fbf2de', glow: ['#ffd27a', 2.6],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { [[170, 330, 62], [270, 290, 84], [390, 262, 96], [510, 250, 104], [630, 262, 96], [740, 290, 84], [835, 330, 62]].forEach(([x, y, r]) => k.circle(x, y, r, '#cfd6f5', { shadow: false })); [[270, 350, 62], [390, 330, 76], [510, 322, 84], [630, 330, 76], [740, 350, 62]].forEach(([x, y, r]) => k.circle(x, y, r, '#f9e3ad', { shadow: false, rim: 0.2 })); } },
      { z: -0.28, draw: (k) => { [[90, 1], [200, 0.8], [800, 0.8], [910, 1]].forEach(([x, s], i) => k.tent(x, 520, s, [C.linen, C.rose, C.ice, C.linen][i], C.gold)); } },
      { z: -0.08, draw: (k) => { k.path('M290 560V350Q500 270 710 350V560Z', C.argaman); k.path('M290 350Q500 270 710 350L740 390Q500 310 260 390Z', C.shani); k.rect(310, 384, 380, 186, C.linen, 3); [C.tekhelet, C.argaman, C.shani, C.linen, C.tekhelet, C.argaman, C.shani].forEach((c, i) => k.rect(400 + i * 29, 384, 28, 186, c, 2, { shadow: false })); [318, 370, 612, 664].forEach((x) => k.rect(x, 372, 20, 198, C.gold, 5)); } },
      { z: 0.16, draw: (k) => { k.rect(440, 520, 120, 70, C.clay, 3); [440, 536].forEach((x) => k.poly([[x, 522], [x + 12, 496], [x + 24, 522]], C.clay)); k.flame(500, 522, 1.1); k.path('M250 560h90l-16 30h-58Z', C.gold); } },
      { z: 0.36, draw: (k) => { k.times(11, (i) => { k.rect(40 + i * 92, 500, 11, 120, C.gold, 3); if (i < 10 && i !== 4 && i !== 5) k.rect(51 + i * 92, 520, 81, 92, C.linen, 1); }); } },
    ], sparks: [[400, 290, 90, '#ffe9b8'], [600, 290, 90, '#ffe9b8']],
  },
  grapes: {
    sky: ['#2c6cc4', '#f6e0a0'], page: '#fcf5e0', glow: ['#fff0bc', 1.8],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(220, 170, 84, C.amber); k.hills([[0, 400], [260, 300], [560, 390], [820, 300], [1000, 380]], '#7fae7a'); } },
      { z: -0.26, draw: (k) => { k.hills([[0, 500], [300, 430], [700, 490], [1000, 430]], C.leaf); k.cypress(120, 500, 0.8); k.cypress(880, 490, 0.9); k.tree(780, 500, 0.8); } },
      { z: 0, draw: (k) => { k.person(230, 606, 3, C.tekhelet); k.person(770, 606, 3, C.argaman); k.rect(170, 400, 660, 18, C.clay, 8); const r = seeded(23); for (let row = 0; row < 7; row++) k.times(7 - row, (i) => k.circle(500 + (i - (6 - row) / 2) * 34, 424 + row * 27, 20 + r() * 3, row % 2 ? '#5b2a86' : C.argaman)); k.path('M500 410q-80-70-130-20q20 50 130 34Z', C.leafDark); k.path('M500 410q80-70 130-20q-20 50-130 34Z', C.leaf); } },
      { z: 0.3, draw: (k) => { k.hills([[0, 596], [500, 586], [1000, 598]], C.sand); [[90, C.shani], [130, C.shani], [880, C.coral], [920, C.shani]].forEach(([x, c]) => { k.circle(x, 590, 22, c); k.poly([[x - 8, 572], [x, 558], [x + 8, 572]], c, { shadow: false }); }); } },
    ], sparks: [],
  },
  nevo: {
    sky: ['#2b3f9c', '#ffc48a'], page: '#faf0dc', glow: ['#ffdca0', 2.2],
    sheets: [
      { z: -0.52, draw: (k) => { k.circle(640, 210, 110, C.amber); k.hills([[0, 330], [240, 270], [480, 320], [760, 260], [1000, 320]], '#9fb0ea'); } },
      { z: -0.34, draw: (k) => { k.hills([[0, 430], [300, 380], [640, 430], [1000, 380]], '#8fb58a'); k.waves(500, 18, 120, C.sky); [[560, 420, 0.5], [640, 424, 0.6], [880, 410, 0.55]].forEach(([x, y, s]) => k.palm(x, y, s)); [[720, 380], [752, 370], [790, 384]].forEach(([x, y]) => k.walls(x, y + 30, 28, 40, C.linen, 8)); } },
      { z: -0.02, draw: (k) => { k.path('M0 640V330L90 270L190 300L300 340L390 440L520 520L700 640Z', C.clay); k.path('M0 640V450L120 430L260 500L400 640Z', '#9a6238'); } },
      { z: 0.06, draw: (k) => { k.person(212, 314, 1.9, C.paper, true); } },
      { z: 0.36, draw: (k) => k.hills([[0, 610], [500, 596], [1000, 606]], C.sand) },
    ], sparks: [],
  },
  samson: {
    sky: ['#3a1440', '#e07a50'], page: '#f5e6cf', glow: ['#ffb36a', 2.2],
    sheets: [
      { z: -0.46, draw: (k) => { k.rect(100, 250, 800, 380, '#7a3c52', 3); k.times(5, (i) => k.arch(140 + i * 156, 620, 100, 250, '#4b1f3c')); } },
      { z: -0.2, draw: (k) => { k.ctx.save(); k.ctx.translate(500, 190); k.ctx.rotate(-0.07); k.poly([[-430, 0], [0, -130], [430, 0]], C.stone); k.rect(-430, 0, 860, 44, C.linen, 3); k.line('M-120-70L-60 0L-100 40M160-60L120-10L170 40', '#7c5a3a', 7); k.ctx.restore(); } },
      { z: 0, draw: (k) => { [[330, -9], [670, 9]].forEach(([x, a]) => { k.ctx.save(); k.ctx.translate(x, 610); k.ctx.rotate(a * Math.PI / 180); k.column(0, 0, 1.5, 250, C.sand); k.line('M-20-160L14-130L-10-100L20-70', '#7c5a3a', 7); k.ctx.restore(); }); k.at(500, 606, 2.6, () => { k.path('M-24 6Q-20-60-14-74Q0-84 14-74Q20-60 24 6Z', C.tekhelet); k.path('M-12-72L-66-84L-64-68L-12-54ZM12-72L66-84L64-68L12-54Z', C.sand); k.circle(0, -90, 13, C.sand); k.path('M-15-88Q-18-110 0-108Q18-110 15-88Q20-70 14-62Q10-84 0-98Q-10-84-14-62Q-20-70-15-88Z', '#4a2818'); }); } },
      { z: 0.28, draw: (k) => { [[100, 14], [220, -10], [780, 8], [890, -16]].forEach(([x, a], i) => { k.ctx.save(); k.ctx.translate(x, 600); k.ctx.rotate(a * Math.PI / 180); k.rect(-50, -46, 100, 54, i % 2 ? C.stone : C.stoneDark, 4); k.ctx.restore(); }); } },
    ], sparks: [],
  },
  goliath: {
    sky: ['#24489c', '#f5c98a'], page: '#fbf1dc', glow: ['#ffe0a0', 1.9],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(330, 180, 84, C.amber); k.hills([[0, 350], [260, 290], [500, 440], [760, 290], [1000, 360]], '#8f9fd8'); } },
      { z: -0.28, draw: (k) => { k.hills([[0, 450], [240, 420], [500, 540], [780, 400], [1000, 440]], C.leaf); k.times(8, (i) => k.line(`M${760 + i * 28} 470V${330 - (i % 3) * 18}`, C.clay, 5)); k.times(5, (i) => k.tent(110 + i * 62, 470 - i * 6, 0.45, C.linen, C.gold)); } },
      { z: 0, draw: (k) => { k.at(700, 610, 1, () => { k.line('M150 10V-520', '#5c3518', 16); k.poly([[126, -500], [150, -590], [174, -500]], C.stone); k.rect(-70, -130, 54, 136, C.gold, 8); k.rect(16, -130, 54, 136, C.gold, 8); k.path('M-96-130Q-110-330-80-390H80Q110-330 96-130Z', '#b9772f'); for (let r = 0; r < 6; r++) k.times(7, (i) => k.circle(-72 + i * 24 + (r % 2) * 8, -350 + r * 38, 13, C.gold, { shadow: false })); k.path('M76-380L160-300L140-250L80-300Z', C.sand); k.circle(0, -440, 50, C.sand); k.path('M-60-430Q-66-520 0-524Q66-520 60-430H34V-460H-34V-430Z', C.gold); k.path('M-10-520Q-30-580 10-590Q40-570 12-520Z', C.shani); k.circle(-110, -240, 84, C.shani); k.circle(-110, -240, 58, C.gold); k.circle(-110, -240, 20, C.shani); }); } },
      { z: 0.16, draw: (k) => { k.at(250, 606, 1.75, () => { k.path('M-20 6Q-18-50-9-62Q0-72 9-62Q18-50 20 6Z', C.tekhelet); k.circle(0, -76, 13, C.sand); k.path('M-14-78Q-14-96 0-94Q14-96 14-78Q0-88-14-78Z', '#8a3a1c'); k.line('M8-56L34-84', C.sand, 7); k.line('M34-84Q70-150 96-120Q80-96 34-84', C.clay, 3); k.circle(96, -120, 7, C.stoneDark); }); } },
      { z: 0.34, draw: (k) => { k.waves(604, 18, 90, C.sky); k.times(5, (i) => k.circle(330 + i * 34, 604, 11, i % 2 ? C.stone : C.stoneDark)); } },
    ], sparks: [],
  },
  ruth: {
    sky: ['#d9783a', '#ffe3a0'], page: '#fff8e4', glow: ['#ffe9a8', 1.6],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(500, 210, 120, '#fff0c0'); k.hills([[0, 400], [300, 330], [640, 400], [1000, 320]], '#c98a5a'); [[420, 350], [456, 340], [500, 352], [540, 342]].forEach(([x, y]) => k.walls(x, y + 20, 34, 44, C.linen, 9)); } },
      { z: -0.28, draw: (k) => { k.times(15, (i) => wheat(k, 50 + i * 64, 560, 1.25, i % 2 ? 22 : -18)); } },
      { z: 0, draw: (k) => { k.person(440, 606, 2.6, C.tekhelet); k.at(440, 606, 2.6, () => k.path('M-15-70Q-18-94 0-92Q18-94 15-70Q22-40 18-20Q10-60 0-84Q-10-60-18-20Q-22-40-15-70Z', C.paper)); [-16, 0, 16].forEach((d) => wheat(k, 500 + d * 0.4, 520, 0.8, d * 2.4)); k.person(690, 606, 2.1, C.argaman); k.person(810, 606, 2.2, C.clay, true); } },
      { z: 0.32, draw: (k) => { k.times(17, (i) => { if (i < 5 || i > 14) wheat(k, 20 + i * 60, 640, 0.95, i % 2 ? -16 : 24); else wheat(k, 20 + i * 60, 636, 0.4, i % 2 ? -10 : 14); }); } },
    ], sparks: [],
  },
  elijah: {
    sky: ['#1a1048', '#e0663c'], page: '#f9ecd6', glow: ['#ff9440', 3.4],
    sheets: [
      { z: -0.5, draw: (k) => { k.path('M60 60q30-60 120-30q60-40 130 10q90-20 80 60q-160 60-330 10Z', '#5a3a86'); k.path('M620 100q30-60 120-30q60-40 130 10q90-20 80 60q-160 60-330 10Z', '#5a3a86'); k.hills([[0, 540], [300, 500], [1000, 530]], '#4a2a5c'); } },
      { z: -0.2, lit: true, draw: (k) => { k.times(12, (i) => { k.ctx.save(); k.ctx.translate(120 + i * 62, 470 - i * 24); k.ctx.rotate(-1.15); k.flame(0, 0, 2.2 + (i % 3) * 0.6, i % 2 ? '#f0662c' : '#f78f3a', '#ffd25c'); k.ctx.restore(); }); } },
      { z: 0, lit: true, draw: (k) => { k.ctx.save(); k.ctx.translate(520, 350); k.ctx.rotate(-0.28); k.path('M-130-100Q-140 30-60 40H130Q150-30 90-30Q20-20 10-110Q-60-60-130-100Z', C.gold); k.line('M120 20H300', C.amber, 10); [[300, -6], [360, 10]].forEach(([x, y]) => k.path(`M${x} ${y}q-6-60 60-66q20-50 64-50l-4 18l22 22l-34 8q-8 60-30 70l14 60h-18l-22-50q-30 6-44-4l-20 54h-18l14-60Z`, '#ffb54a')); k.ring(-40, 60, 66, 48, C.amber); k.times(8, (i) => k.line(`M-40 60L${-40 + Math.cos(i * 0.785) * 56} ${60 + Math.sin(i * 0.785) * 56}`, C.amber, 7)); k.person(-50, -40, 1.5, C.paper); k.ctx.restore(); } },
      { z: 0.28, draw: (k) => { k.waves(606, 22, 110, C.sky); k.person(240, 604, 1.5, C.tekhelet, true); k.path('M330 470q50-20 90 10q-10 60-50 70q-40-20-40-80Z', C.argaman); } },
    ], sparks: stars(40, 12, '#ffb04d', 460),
  },
  peace: {
    sky: ['#2a62c8', '#ffe6b4'], page: '#fffaf0', glow: ['#fff0c4', 2],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { k.circle(500, 250, 230, '#f9e0a0'); k.circle(500, 250, 160, '#fff3cc'); } },
      { z: -0.3, draw: (k) => { k.path('M80 640Q300 520 400 330Q500 240 600 330Q700 520 920 640Z', C.leaf); k.rect(440, 190, 120, 130, C.linen, 3); k.rect(430, 178, 140, 18, C.gold, 3); k.column(462, 318, 0.4, 260, C.stone); k.column(538, 318, 0.4, 260, C.stone); k.arch(482, 320, 36, 76, C.gold); k.line('M500 330Q440 420 530 480T480 620', C.sand, 20); } },
      { z: 0, draw: (k) => { k.at(210, 560, 1.25, () => { k.ctx.rotate(-0.25); k.path(sword, C.stone); k.rect(-40, 0, 80, 14, C.gold, 4); }); k.line('M300 440Q370 380 440 440', C.gold, 10); k.poly([[440, 416], [470, 452], [428, 462]], C.gold); k.at(700, 590, 1.25, () => { k.line('M-150-150Q-60-130-20-30L130-30', C.clay, 18); k.path('M-60-40L40-40L90 20Q0 30-60-40Z', C.stone); k.line('M110-30L170-90', C.clay, 12); }); } },
      { z: 0.3, draw: (k) => { k.hills([[0, 596], [1000, 596]], C.clay); k.times(9, (i) => { k.line(`M${80 + i * 106} 606v-30`, C.leafDark, 6); k.path(`M${80 + i * 106} 580q-26-6-28-28q28 0 28 28ZM${80 + i * 106} 580q26-6 28-28q-28 0-28 28Z`, C.leaf); }); } },
    ], sparks: [],
  },
  jonah: {
    sky: ['#0b1c50', '#3f7fc0'], page: '#f0f2ea', glow: ['#ffe0a0', 2],
    sheets: [
      { z: -0.5, draw: (k) => { k.path('M60 90q30-60 120-30q60-40 130 10q90-20 80 60q-160 60-330 10Z', '#56679e'); k.path('M600 70q30-60 120-30q60-40 130 10q90-20 80 60q-160 60-330 10Z', '#56679e'); k.line('M300 150L270 220L306 214L262 310', C.amber, 8); k.at(760, 330, 0.62, () => { k.path('M-160 0H160Q130 90 60 92H-80Q-150 80-160 0Z', C.clay); k.line('M0 0V-230', '#5c3518', 12); k.path('M10-220Q130-150 120-20Q60-50 10-20Z', C.linen); }); k.waves(400, 60, 170, '#27458f', 10); } },
      { z: -0.2, draw: (k) => { k.path('M130 430Q200 250 480 250Q740 260 800 420Q880 400 900 310Q960 330 990 270Q990 400 900 470Q860 560 760 560H300Q150 560 130 430Z', C.tekhelet); k.path('M130 440Q250 500 470 490Q620 480 700 560H300Q150 560 130 440Z', C.ice); k.times(8, (i) => k.line(`M${220 + i * 46} 500Q${240 + i * 46} 530 ${236 + i * 46} 556`, C.sky, 5)); k.circle(262, 388, 20, C.paper); k.circle(258, 390, 10, C.deep); k.path('M470 440q70 70 10 130q-70-30-80-110Z', C.deep); k.line('M480 250Q470 170 420 150M480 250Q494 170 548 156M480 250V150', C.ice, 11); } },
      { z: -0.02, lit: true, draw: (k) => { k.circle(600, 400, 78, '#f7d27a'); k.circle(600, 400, 60, '#fff0c4'); k.person(600, 446, 1.15, C.argaman); } },
      { z: 0.2, draw: (k) => { k.waves(560, 70, 150, C.sky, -40); } },
      { z: 0.4, draw: (k) => k.waves(600, 44, 112, C.ice, 8) },
    ], sparks: [[600, 400, 130, '#ffe2a0']],
  },
  daniel: {
    sky: ['#0d0b28', '#4a3a78'], page: '#efe4d0', glow: ['#ffdf9a', 3],
    sheets: [
      { z: -0.5, draw: (k) => { k.path('M0 640V0H1000V640H860V260Q820 70 500 70T140 260V640Z', '#4a3c5e'); k.masonry(0, 0, 1000, 620, 60, '20,10,40', 31); k.circle(500, 130, 66, C.ice); } },
      { z: -0.3, lit: true, draw: (k) => { k.ctx.globalAlpha = 1; k.path('M440 150H560L690 620H310Z', '#6f5f9a', { shadow: false, rim: 0 }); } },
      { z: 0, draw: (k) => { [[190, 1.15], [350, 0.85], [660, 0.85], [820, 1.15]].forEach(([x, s], n) => k.at(x, 606, s * (n > 1 ? -1 : 1), () => { k.path('M-110 8Q-120-110-20-120Q80-110 90 8Z', C.clay); k.line('M-104-20Q-160-60-140-120', C.clay, 12); k.circle(-140, -126, 14, '#7c3a1c'); k.times(14, (i) => k.circle(50 + Math.cos(i * 0.449) * 58, -136 + Math.sin(i * 0.449) * 58, 24, i % 2 ? '#9a4a1e' : '#7c3a1c', { shadow: false })); k.circle(50, -136, 50, C.gold); k.circle(34, -146, 6, C.deep); k.circle(68, -146, 6, C.deep); k.path('M40-126h20l-10 12Z', C.deep, { shadow: false }); k.line('M50-114q-10 12-22 4M50-114q10 12 22 4', C.deep, 4); })); } },
      { z: 0.14, draw: (k) => { k.person(508, 606, 2.4, C.paper); } },
      { z: 0.36, draw: (k) => k.hills([[0, 606], [500, 600], [1000, 606]], '#6d5a44') },
    ], sparks: [[500, 130, 170, '#dfe6ff'], [508, 420, 130, '#ffe9b8']],
  },
  esther: {
    sky: ['#3a1260', '#e0689a'], page: '#fff6ea', glow: ['#ffd48a', 2.2],
    sheets: [
      { z: -0.5, draw: (k) => { [[150, 180], [320, 250], [500, 330], [680, 250], [850, 180]].forEach(([x, h], i) => { k.rect(x - 60, 600 - h, 120, h + 30, i % 2 ? C.rose : C.argaman, 3); k.path(`M${x - 66} ${602 - h}q-10-70 66-110q76 40 66 110Z`, C.gold); k.line(`M${x} ${494 - h}v-26`, C.amber, 6); k.arch(x - 24, 610 - h + 80, 48, 72, C.deep); }); } },
      { z: -0.22, draw: (k) => { [120, 300, 700, 880].forEach((x) => k.column(x, 606, 0.85, 320, C.linen)); k.path('M100 270Q200 370 300 270Q500 400 700 270Q800 370 900 270V236H100Z', C.tekhelet); } },
      { z: 0.02, draw: (k) => { k.path('M330 430L300 250L390 330L430 210L500 320L570 210L610 330L700 250L670 430Z', C.gold); k.rect(322, 424, 356, 44, C.amber, 8); [[300, 246], [430, 206], [570, 206], [700, 246]].forEach(([x, y]) => k.circle(x, y, 17, C.shani)); [380, 440, 500, 560, 620].forEach((x, i) => k.circle(x, 446, 13, i % 2 ? C.shani : C.tekhelet)); } },
      { z: 0.22, draw: (k) => { k.rect(220, 520, 560, 76, C.paper, 2); k.times(3, (r) => k.line(`M260 ${540 + r * 18}H${730 - r * 40}`, C.deep, 4)); [[206, C.clay], [770, C.clay]].forEach(([x, c]) => { k.rect(x, 490, 26, 130, c, 10); k.circle(x + 13, 484, 15, C.gold); }); } },
    ], sparks: stars(34, 27, '#ffe2a0', 360),
  },
  shepherd: {
    sky: ['#3b86c8', '#e9f3c8'], page: '#fbf8e8', glow: ['#fff2c0', 1.7],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(760, 170, 80, C.amber); k.hills([[0, 380], [260, 270], [540, 370], [800, 280], [1000, 360]], '#9cc5a0'); } },
      { z: -0.28, draw: (k) => { k.hills([[0, 480], [300, 400], [620, 470], [1000, 400]], C.leaf); k.tree(180, 440, 1.2); k.cypress(870, 430, 0.9); k.cypress(930, 440, 0.7); } },
      { z: -0.02, draw: (k) => { k.hills([[0, 560], [400, 520], [1000, 560]], '#7fae6a'); sheep(k, 560, 550, 1.3); sheep(k, 700, 566, 1.5); sheep(k, 830, 556, 1.15); sheep(k, 640, 520, 0.85); } },
      { z: 0.14, draw: (k) => { k.at(340, 600, 2.5, () => { k.line('M30 4V-92Q30-112 44-110Q56-106 50-92', C.clay, 5); }); k.person(340, 600, 2.5, C.linen); sheep(k, 200, 604, 1.2); } },
      { z: 0.34, draw: (k) => { k.waves(600, 14, 140, C.sky); k.times(6, (i) => k.path(`M${90 + i * 170} 612q-10-40-24-56M${90 + i * 170} 612q4-44 20-66`, C.leafDark, { rim: 0 })); } },
    ], sparks: [],
  },
  spring: {
    sky: ['#c85a8a', '#ffe0c0'], page: '#fff9f0', glow: ['#ffe9c0', 1.7],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(500, 230, 130, '#fff0c8'); k.hills([[0, 400], [300, 320], [700, 400], [1000, 320]], '#b58ac0'); } },
      { z: -0.26, draw: (k) => { [[160, 1.5], [840, 1.5]].forEach(([x, s], n) => { k.at(x, 606, s * (n ? -1 : 1), () => { k.line('M0 10Q-10-110 20-190M10-120Q60-170 110-190M6-90Q-50-140-70-200', C.clay, 12); const r = seeded(37 + n); k.times(30, (i) => { const bx = -100 + r() * 230; const by = -270 + r() * 130; k.times(5, (j) => k.circle(bx + Math.cos(j * 1.26) * 9, by + Math.sin(j * 1.26) * 9, 7, i % 3 ? C.rose : C.paper, { shadow: false, rim: 0 })); k.circle(bx, by, 4, C.gold, { shadow: false, rim: 0 }); }); }); }); } },
      { z: 0, draw: (k) => { [[420, 1], [580, -1]].forEach(([x, s]) => k.at(x, 440, s * 1.3, () => { k.path('M-50 10q10-50 60-44q10-26 34-20q12 6 10 18l12 6l-12 6q-4 44-44 50l-70 4q-22 8-34 2q18-14 44-22Z', C.paper); k.path('M-20 4q20-34 50-18q-10 30-50 18Z', C.ice); k.circle(42, -42, 3.5, C.deep, { rim: 0 }); })); k.path('M500 330q-40-54-70-12q-10 40 70 84q80-44 70-84q-30-42-70 12Z', C.shani); k.line('M330 470Q500 440 670 470', C.clay, 10); } },
      { z: 0.24, draw: (k) => { const r = seeded(51); k.times(16, (i) => { const x = 40 + i * 62; const y = 500 + r() * 50; k.line(`M${x} 620Q${x + 8} 570 ${x} ${y}`, C.leafDark, 5); const c = [C.shani, C.rose, C.coral, C.linen, C.gold][i % 5]; k.path(`M${x} ${y + 12}q-30-8-22-46q12 4 14 16q4-22 14-26q10 6 10 26q6-12 18-14q4 38-34 44Z`, c); }); } },
    ], sparks: [],
  },
};
export const MOMENT_SCENES = { ...STORY, ...NEW };
