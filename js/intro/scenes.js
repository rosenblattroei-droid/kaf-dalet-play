// The pop-up art: for every event a background, page tint, light, and sheets from back to front.
// Each sheet: { z: depth on the spread, draw(kit), lit: ignores shadows (glowing paper) }.
// sparks: [x, y, size, colour] glowing points, in sheet coordinates.
import { INK as C, seeded } from './papercut.js';

const stars = (n, seed, color = '#fff6d8', top = 10, bottom = 300) => { const r = seeded(seed); return Array.from({ length: n }, () => [40 + r() * 920, top + r() * (bottom - top), 5 + r() * 11, color]); };

export const SCENES = {
  creation: {
    sky: ['#0a1038', '#3557c9'], page: '#fffaf0', glow: ['#ffe2a0', 3],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { k.times(24, (i) => { const a = i / 24 * Math.PI * 2; const r = i % 2 ? 330 : 390; k.poly([[500 + Math.cos(a - 0.05) * 190, 330 + Math.sin(a - 0.05) * 190], [500 + Math.cos(a) * r, 330 + Math.sin(a) * r], [500 + Math.cos(a + 0.05) * 190, 330 + Math.sin(a + 0.05) * 190]], C.amber, { rim: 0.2 }); }); k.circle(500, 330, 205, C.gold); k.circle(500, 330, 160, C.amber); k.circle(500, 330, 112, '#fff3c9'); } },
      { z: -0.28, draw: (k) => { k.path('M205 60A92 92 0 1 0 290 190A74 74 0 1 1 205 60Z', C.linen); k.hills([[0, 470], [180, 400], [380, 500], [560, 470], [800, 380], [1000, 460]], C.tekhelet); k.palm(840, 400, 0.72); k.tree(170, 415, 0.75, C.leaf); k.tree(700, 440, 0.6, C.leaf); } },
      { z: -0.02, draw: (k) => { k.waves(500, 62, 125, C.sky, 30); k.path('M600 470q46-46 96-8l34-26-6 40 12 32-42-20q-52 28-94-18Z', C.coral); } },
      { z: 0.2, draw: (k) => k.waves(548, 58, 143, C.tekhelet, -40) },
      { z: 0.4, draw: (k) => { k.waves(590, 44, 111, C.ice, 12); } },
    ],
    sparks: stars(26, 11, '#fff', 0, 240),
  },
  abraham: {
    sky: ['#0b1040', '#5b3a8c'], page: '#f7ecd6', glow: ['#ffb45e', 2.4],
    sheets: [
      { z: -0.5, draw: (k) => { k.hills([[0, 330], [200, 240], [420, 350], [640, 230], [860, 320], [1000, 260]], '#3d2f86'); } },
      { z: -0.28, draw: (k) => { k.hills([[0, 420], [240, 360], [520, 440], [780, 350], [1000, 420]], '#7a4a8c'); k.palm(860, 385, 0.7, C.leafDark); k.palm(930, 400, 0.52, C.leafDark); } },
      { z: -0.05, draw: (k) => { k.hills([[0, 500], [300, 470], [600, 520], [1000, 470]], C.clay); k.tent(330, 508, 1.75, C.linen, C.gold); k.tent(610, 518, 1.15, C.rose, C.amber); } },
      { z: 0.2, draw: (k) => { k.hills([[0, 570], [260, 545], [560, 585], [1000, 540]], C.sand); k.person(690, 565, 1.15, C.tekhelet, true); k.person(745, 570, 1.02, C.argaman); k.person(800, 568, 0.8, C.shani); } },
    ],
    sparks: stars(60, 5, '#fff3c4', 0, 300),
  },
  exodus: {
    sky: ['#13256e', '#f0a36a'], page: '#f4ecd9', glow: ['#ffd9a0', 2.6],
    sheets: [
      { z: -0.52, draw: (k) => { k.circle(500, 300, 96, C.amber); k.poly([[330, 470], [455, 262], [580, 470]], C.clay); k.poly([[455, 262], [580, 470], [500, 470]], '#9a6238', { shadow: false }); k.poly([[530, 480], [625, 330], [720, 480]], C.sand); k.hills([[0, 480], [1000, 470]], C.sand); } },
      { z: -0.28, draw: (k) => { k.path('M0 640V70C90 20 190 60 250 130C214 124 196 150 220 190C290 260 330 420 350 640Z', C.sky); k.path('M1000 640V70C910 20 810 60 750 130C786 124 804 150 780 190C710 260 670 420 650 640Z', C.sky); } },
      { z: -0.04, draw: (k) => { k.path('M0 640V170C80 120 160 150 206 214C176 212 166 234 188 268C240 340 270 480 282 640Z', C.tekhelet); k.path('M1000 640V170C920 120 840 150 794 214C824 212 834 234 812 268C760 340 730 480 718 640Z', C.tekhelet); [[90, 330], [170, 470], [880, 360], [810, 500]].forEach(([x, y], i) => k.at(x, y, i > 1 ? -0.5 : 0.5, () => k.path('M0 0q46-46 96-8l34-26-6 40 12 32-42-20q-52 28-94-18Z', i % 2 ? C.coral : C.amber))); } },
      { z: 0.16, draw: (k) => { k.hills([[230, 600], [500, 570], [770, 600]], C.sand); k.person(500, 590, 1.5, C.linen, true); [[410, 1.05, C.shani], [452, 0.86, C.gold], [570, 1.1, C.argaman], [612, 0.8, C.coral], [372, 0.8, C.deep], [650, 1, C.leafDark]].forEach(([x, s, c]) => k.person(x, 600, s, c)); } },
      { z: 0.38, draw: (k) => { k.path('M0 640V360C60 320 120 350 150 400C126 402 124 424 144 446C176 500 190 570 196 640Z', C.ice); k.path('M1000 640V360C940 320 880 350 850 400C874 402 876 424 856 446C824 500 810 570 804 640Z', C.ice); } },
    ],
    sparks: [],
  },
  sinai: {
    sky: ['#160f3d', '#a03c6e'], page: '#f3e6d2', glow: ['#ffcf7a', 3.4],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { [[500, 180, 190], [330, 220, 120], [680, 220, 130]].forEach(([x, y, r]) => k.circle(x, y, r, '#f6c987')); k.circle(500, 190, 130, '#fff0c4'); } },
      { z: -0.36, draw: (k) => { k.path('M300 330L420 140L450 170L500 90L560 168L590 150L700 330L860 560L1000 640H0L160 540Z', '#5c2e5e'); } },
      { z: -0.16, draw: (k) => { k.path('M120 640L280 440L350 470L470 320L540 400L620 330L740 480L800 450L920 640Z', '#8a4a5a'); k.path('M100 250q10-50 66-46q26-46 84-24q52-22 74 26q46 4 40 44q-130 22-264 0Z', C.linen); k.path('M650 250q10-50 66-46q26-46 84-24q52-22 74 26q46 4 40 44q-130 22-264 0Z', C.linen); } },
      { z: 0.04, lit: true, draw: (k) => { [[-1, 'אבגדה'], [1, 'וזחטי']].forEach(([s, letters]) => { const x = 500 - s * 62; k.arch(x - 56, 420, 112, 250, C.paper); [...letters].forEach((l, i) => k.text(l, x, 226 + i * 41, 34, C.deep)); }); k.line('M210 270L176 350L214 344L170 440M800 270L838 350L798 346L842 450', C.amber, 9); } },
      { z: 0.28, draw: (k) => { k.hills([[0, 580], [300, 560], [700, 580], [1000, 555]], C.clay); [[110, 0.7, C.linen], [250, 0.85, C.rose], [760, 0.85, C.ice], [900, 0.7, C.linen]].forEach(([x, s, c]) => k.tent(x, 585, s, c, C.gold)); k.times(14, (i) => k.person(360 + i * 23, 598 + (i % 3) * 5, 0.52 + (i % 4) * 0.06, [C.tekhelet, C.shani, C.linen, C.argaman, C.gold][i % 5])); } },
    ],
    sparks: stars(20, 21, '#ffe9b0', 60, 260),
  },
  land: {
    sky: ['#2a55c8', '#ffd59a'], page: '#fbf1dc', glow: ['#ffe0a0', 2.2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(740, 200, 84, C.amber); k.hills([[0, 360], [220, 270], [460, 350], [720, 290], [1000, 370]], '#8fa8e6'); } },
      { z: -0.28, draw: (k) => { k.walls(270, 600, 460, 300, C.sand, 30); k.masonry(270, 310, 460, 290, 34, '120,70,30', 3); k.walls(330, 600, 110, 400, C.clay, 22); k.walls(560, 600, 110, 400, C.clay, 22); k.arch(455, 600, 90, 150, C.argaman); [[368, 260], [598, 260]].forEach(([x, y]) => k.arch(x, y + 50, 34, 60, C.deep)); k.line('M500 290L486 350L512 390L494 440M312 320L330 390L306 440M700 320L684 400L706 450', '#6b3a1c', 6); } },
      { z: -0.02, draw: (k) => { k.palm(150, 590, 1.35); k.palm(860, 590, 1.5); k.palm(250, 600, 0.9, C.leafDark); k.poly([[430, 600], [470, 545], [520, 600]], C.sand); k.poly([[620, 600], [664, 556], [716, 600]], C.clay); } },
      { z: 0.24, draw: (k) => { k.waves(590, 34, 100, C.sky); const horn = 'M0 0C60-6 120-40 150-110C160-136 190-140 204-118C186-40 110 34 6 30Z'; k.at(90, 560, 1.15, () => k.path(horn, C.linen)); k.at(910, 560, -1.15, () => k.path(horn, C.linen)); } },
    ],
    sparks: [],
  },
  david: {
    sky: ['#1a1f6b', '#e58b6b'], page: '#f9edd6', glow: ['#ffc46b', 2.6],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(290, 210, 90, C.amber); k.hills([[0, 400], [250, 320], [560, 260], [820, 330], [1000, 400]], '#6a56b0'); } },
      { z: -0.28, draw: (k) => { k.hills([[0, 520], [300, 440], [600, 380], [1000, 480]], C.clay); [[390, 470, 74, 130], [470, 450, 90, 190], [570, 440, 70, 130], [650, 440, 110, 230], [770, 460, 80, 150], [860, 480, 70, 110]].forEach(([x, y, w, h], i) => { k.walls(x, y + 60, w, h + 40, i % 2 ? C.sand : C.linen, 16); k.arch(x + w / 2 - 11, y - h / 2 + 20, 22, 42, C.argaman); }); } },
      { z: -0.02, draw: (k) => { k.walls(300, 640, 700, 130, C.stone, 28); k.masonry(300, 510, 700, 130, 30, '90,60,30', 9); k.arch(610, 640, 92, 116, C.deep); k.cypress(380, 560, 0.8); k.cypress(930, 560, 0.95); } },
      { z: 0.24, draw: (k) => { k.harp(170, 596, 1.55, C.gold); k.path('M330 596l14-74 34 34 26-50 26 50 34-34 14 74Z', C.gold); [[357, 560], [404, 552], [451, 560]].forEach(([x, y]) => k.circle(x, y, 9, C.shani)); } },
    ],
    sparks: stars(16, 8, '#fff3c4', 0, 160),
  },
  temple1: {
    sky: ['#16308f', '#f5cf8c'], page: '#fffaf0', glow: ['#ffd27a', 3.2],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { k.circle(500, 300, 270, '#f9dd9c'); k.circle(500, 300, 200, '#fff0c4'); } },
      { z: -0.3, draw: (k) => { k.rect(210, 250, 580, 380, C.stone, 4); k.masonry(210, 250, 580, 350, 36, '120,90,50', 5); [[250, 330], [320, 330], [650, 330], [720, 330]].forEach(([x, y]) => k.rect(x, y, 34, 60, C.deep, 4)); k.rect(195, 232, 610, 30, C.gold, 4); } },
      { z: -0.1, draw: (k) => { k.rect(350, 110, 300, 520, C.linen, 4); k.masonry(350, 130, 300, 480, 36, '150,110,60', 8); k.rect(334, 92, 332, 34, C.gold, 5); k.times(9, (i) => k.poly([[344 + i * 36, 94], [358 + i * 36, 62], [372 + i * 36, 94]], C.gold)); k.rect(430, 280, 140, 350, C.gold, 5); k.rect(440, 292, 56, 330, '#c98a22', 3); k.rect(504, 292, 56, 330, '#c98a22', 3); [468, 532].forEach((x) => k.times(3, (i) => k.circle(x, 340 + i * 80, 15, C.amber))); } },
      { z: 0.1, draw: (k) => { k.column(385, 600, 1.15, 280, '#c77a35'); k.column(615, 600, 1.15, 280, '#c77a35'); [385, 615].forEach((x) => { k.circle(x, 248, 36, C.gold); k.times(5, (i) => k.circle(x - 32 + i * 16, 278, 7, C.shani)); }); } },
      { z: 0.3, draw: (k) => { k.times(4, (i) => k.rect(250 - i * 34 + 60, 560 + i * 18, 380 + i * 68, 22, i % 2 ? C.stone : C.linen, 2)); k.cypress(110, 610, 1.2); k.cypress(890, 610, 1.2); k.cypress(190, 615, 0.8); k.cypress(812, 615, 0.8); } },
    ],
    sparks: stars(14, 33, '#ffe9b0', 40, 220),
  },
  babylon: {
    sky: ['#2b0f3a', '#d1504a'], page: '#ecdcc6', glow: ['#ff9460', 2.2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(215, 190, 92, C.coral); k.times(5, (i) => { const w = 560 - i * 96; const y = 480 - i * 62; k.poly([[500 - w / 2, y + 8], [500 - w / 2 + 16, y - 62], [500 + w / 2 - 16, y - 62], [500 + w / 2, y + 8]], ['#3d1c48', '#4a2352', '#58295b', '#673064', '#77386d'][i]); k.times(5 - i, (j) => k.arch(500 - w / 2 + (j + 0.5) * w / (5 - i) - 9, y + 2, 18, 34, '#f2a06a', { shadow: false, rim: 0 })); }); } },
      { z: -0.28, draw: (k) => { k.hills([[0, 470], [300, 500], [700, 480], [1000, 460]], '#5a2450'); k.palm(90, 480, 0.8, '#3c2b4e', '#3c1c3a'); k.palm(915, 470, 0.8, '#3c2b4e', '#3c1c3a'); } },
      { z: -0.04, draw: (k) => { [[210, 1], [790, -1]].forEach(([x, s]) => k.at(x, 610, s, () => { k.path('M-22 10C-6-120-30-220 10-330L44-322C20-220 40-110 34 10Z', '#4a2a35'); const r = seeded(17); k.times(17, (i) => { const x0 = -110 + i * 17; const top = -330 - Math.sin(i / 16 * Math.PI) * 90; const len = 190 + r() * 120; k.path(`M${x0} ${top}q-22 ${len * 0.5} ${-8 + r() * 10} ${len}q16 ${-len * 0.5} 22 ${-len}Z`, i % 2 ? '#48745a' : '#2f5a4b'); }); })); k.harp(330, 480, 0.7, C.gold); k.harp(670, 486, 0.7, C.gold); } },
      { z: 0.2, draw: (k) => { k.waves(580, 30, 120, '#3b5bb5', 20); k.person(440, 588, 1.1, C.linen); k.person(492, 592, 1, C.ice); k.person(546, 590, 1.1, C.rose); } },
      { z: 0.4, draw: (k) => k.waves(606, 26, 95, C.sky) },
    ],
    sparks: [],
  },
  temple2: {
    sky: ['#0d1a5c', '#4a6fd6'], page: '#fffaf0', glow: ['#ffcb66', 1.7],
    sheets: [
      { z: -0.46, draw: (k) => { k.rect(130, 330, 740, 300, C.stone, 3); k.times(9, (i) => k.column(170 + i * 82, 620, 0.62, 330, C.linen)); k.rect(120, 300, 760, 32, C.linen, 3); k.rect(330, 120, 340, 500, C.paper, 3); k.rect(314, 100, 372, 32, C.gold, 4); k.times(4, (i) => k.column(372 + i * 85, 600, 0.75, 440, C.stone)); k.arch(440, 620, 120, 330, C.gold); } },
      { z: -0.05, lit: true, draw: (k) => { const g = C.gold; [70, 150, 230].forEach((r) => { const p = new Path2D(); p.arc(500, 262, r + 13, 0, Math.PI); p.arc(500, 262, r - 13, Math.PI, 0, true); p.closePath(); k.cut(p, g); }); k.rect(487, 230, 26, 320, g, 4); k.times(7, (i) => { const x = 270 + i * 76.7; k.path(`M${x - 24} 232h48l-9 34h-30Z`, g); }); k.times(3, (i) => k.circle(500, 345 + i * 80, 21, C.amber)); k.path('M410 600l34-50h112l34 50Z', g); k.rect(380, 594, 240, 26, g, 4); } },
      { z: 0.02, lit: true, draw: (k) => k.times(7, (i) => k.flame(270 + i * 76.7, 232, 1)) },
      { z: 0.32, draw: (k) => { [[120, 1], [880, -1]].forEach(([x, s]) => k.at(x, 610, s, () => { k.line('M-60 10C0-50 60-110 70-210', C.leafDark, 8); k.times(9, (i) => { const t = i / 8; const px = -50 + t * 120; const py = -6 - t * 190; k.path(`M${px} ${py}q${i % 2 ? -50 : 50}-16 ${i % 2 ? -64 : 64}-48q-${i % 2 ? -44 : 44} 0-${i % 2 ? -64 : 64} 48Z`, C.leaf); }); })); } },
    ],
    sparks: Array.from({ length: 7 }, (_, i) => [270 + i * 76.7, 195, 46, '#ffc560']),
  },
  destruction: {
    sky: ['#12060f', '#b8321f'], page: '#e8d6bd', glow: ['#ff6a2a', 4],
    sheets: [
      { z: -0.5, lit: true, draw: (k) => { const r = seeded(4); k.times(11, (i) => k.flame(60 + i * 88, 560, 2.8 + r() * 2.6, i % 2 ? '#e2472c' : '#f07a35', '#ffc04d')); } },
      { z: -0.28, draw: (k) => { k.path('M180 640V230L230 200L262 250L300 190L330 300L350 640Z', '#4b2630'); k.path('M640 640L660 280L700 240L730 300L780 180L830 260V640Z', '#4b2630'); k.column(440, 620, 1, 250, '#6d3a3a'); k.at(570, 620, 1, () => k.path('M-24 0V-150L-6-128L8-170L24-140V0Z', '#6d3a3a')); } },
      { z: -0.02, draw: (k) => { k.rect(120, 350, 760, 290, C.stone, 2); k.masonry(120, 350, 760, 270, 54, '90,50,30', 12); const r = seeded(6); k.times(12, () => { const x = 160 + r() * 680; const y = 380 + r() * 170; k.times(5, (j) => k.path(`M${x} ${y}q${-14 + j * 7} 10 ${-22 + j * 11} ${26 + (j % 2) * 10}q${4} -8 ${22 - j * 11} ${-26 - (j % 2) * 10}Z`, C.leaf, { shadow: false, rim: 0.2 })); }); } },
      { z: 0.24, draw: (k) => { [[90, 596, 120, 48, -8], [240, 610, 90, 40, 10], [640, 604, 130, 46, 6], [800, 598, 110, 54, -12]].forEach(([x, y, w, h, a]) => { k.ctx.save(); k.ctx.translate(x, y); k.ctx.rotate(a * Math.PI / 180); k.rect(0, -h, w, h + 12, C.stoneDark, 3); k.ctx.restore(); }); k.person(455, 606, 1.1, C.deep); k.person(510, 606, 1, C.argaman); } },
    ],
    sparks: stars(46, 9, '#ff9a45', 20, 460).map(([x, y, s, c]) => [x, y, s * 0.8, c]),
  },
  sages: {
    sky: ['#1b1440', '#6b4a9c'], page: '#fffaf0', glow: ['#ffcf80', 3.4],
    sheets: [
      { z: -0.5, draw: (k) => { [60, 360, 660].forEach((x) => { k.arch(x, 640, 280, 520, '#3b2a6e'); k.arch(x + 24, 640, 232, 480, C.deep); }); const r = seeded(13); [60, 360, 660].forEach((x) => k.times(3, (s) => { k.rect(x + 26, 360 + s * 100, 228, 10, C.clay); let bx = x + 34; while (bx < x + 240) { const w = 14 + r() * 15; const h = 54 + r() * 26; k.rect(bx, 360 + s * 100 - h, w, h, [C.shani, C.gold, C.argaman, C.linen, C.leafDark, C.tekhelet][Math.floor(r() * 6)], 2, { shadow: false }); bx += w + 2; } })); } },
      { z: -0.14, draw: (k) => { [[270, C.linen], [370, C.rose], [620, C.ice], [725, C.linen]].forEach(([x, c], i) => k.person(x, 590, 2.3 + (i % 2) * 0.25, c)); } },
      { z: 0.08, draw: (k) => { k.path('M150 520H850L880 566H120Z', C.clay); k.rect(180, 566, 28, 70, C.clay); k.rect(792, 566, 28, 70, C.clay); k.path('M330 516Q420 470 500 506Q580 470 670 516L690 536Q580 500 500 530Q420 500 310 536Z', C.paper); k.line('M360 508Q420 486 480 506M520 506Q580 486 640 508', C.deep, 3); } },
      { z: 0.14, lit: true, draw: (k) => { k.path('M720 520q-6-34 30-38h54q34-2 48-18q2 48-38 56Z', C.gold); k.flame(852, 466, 0.8); k.path('M150 520q-6-34 30-38h54q34-2 48-18q2 48-38 56Z', C.gold); k.flame(282, 466, 0.8); } },
    ],
    sparks: [[852, 430, 70, '#ffc560'], [282, 430, 70, '#ffc560']],
  },
  exile: {
    sky: ['#0c2350', '#7fa3c9'], page: '#f3ead8', glow: ['#ffe0b0', 2],
    sheets: [
      { z: -0.5, draw: (k) => { k.circle(760, 150, 70, C.linen); const roofs = [[40, 90, 150], [140, 60, 220], [210, 100, 130], [330, 70, 190], [420, 110, 140], [560, 80, 210], [650, 100, 150], [760, 70, 230], [850, 110, 140]]; roofs.forEach(([x, w, h], i) => { k.rect(x, 470 - h, w, h + 60, i % 2 ? '#54649f' : '#6f80b8'); if (i % 3 === 0) k.path(`M${x} ${470 - h}q${w / 2}-90 ${w} 0Z`, '#8d6aa8'); else k.poly([[x - 8, 470 - h], [x + w / 2, 400 - h], [x + w + 8, 470 - h]], i % 3 === 1 ? C.argaman : '#a04c66'); k.times(2, (j) => k.arch(x + w * (0.22 + j * 0.38), 530 - h, w * 0.18, 44, C.amber, { shadow: false })); }); } },
      { z: -0.26, draw: (k) => k.waves(500, 44, 140, '#4468b4', 10) },
      { z: -0.04, draw: (k) => { k.path('M240 500H760Q730 610 640 612H350Q270 600 240 500Z', C.clay); k.line('M270 530H730', '#7c4a24', 5); k.line('M500 500V90M360 500V190M640 500V190', '#5c3518', 11); k.path('M512 110Q650 190 640 330Q570 300 512 330Z', C.linen); k.path('M488 110Q370 190 376 330Q430 300 488 330Z', C.paper); k.path('M512 350Q640 350 650 470H512Z', C.ice); k.path('M488 350Q370 350 356 470H488Z', C.linen); k.path('M650 200Q740 270 730 400Q690 380 650 400Z', C.rose); k.path('M350 200Q262 270 270 400Q310 380 350 400Z', C.rose); k.path('M500 90q40-30 80 0q-40 14-80 24Z', C.shani); k.times(6, (i) => k.person(330 + i * 68, 516, 0.62, [C.tekhelet, C.argaman, C.shani, C.linen, C.gold, C.leafDark][i])); } },
      { z: 0.2, draw: (k) => k.waves(570, 48, 125, C.sky, -30) },
      { z: 0.4, draw: (k) => k.waves(604, 34, 100, C.ice, 14) },
    ],
    sparks: stars(22, 41, '#fff', 0, 180),
  },
  shoah: {
    sky: ['#050507', '#17171d'], page: '#b9b4ab', glow: ['#ffb35a', 2.6],
    sheets: [
      { z: -0.02, lit: true, draw: (k) => k.times(6, (i) => { const x = 225 + i * 110; const h = 190 + [0, 34, 12, 48, 20, 6][i]; k.rect(x - 20, 620 - h, 40, h, '#a39d92', 4); k.path(`M${x - 20} ${626 - h}h40v${26 + (i % 3) * 12}q-8 14-14 0v-16q-8-8-12 2v${12 + (i % 2) * 14}q-8 10-14-6Z`, '#c9c2b4', { shadow: false }); k.line(`M${x} ${620 - h}v-16`, '#2a2a2a', 4); }) },
      { z: 0, lit: true, draw: (k) => k.times(6, (i) => k.flame(225 + i * 110, 610 - 190 - [0, 34, 12, 48, 20, 6][i], 0.95, '#f5a03c', '#fff0c0')) },
    ],
    sparks: Array.from({ length: 6 }, (_, i) => [225 + i * 110, 382 - [0, 34, 12, 48, 20, 6][i], 62, '#ffb860']),
  },
  state: {
    sky: ['#2f6fe0', '#ffe3b0'], page: '#ffffff', glow: ['#fff0c0', 2.6],
    sheets: [
      { z: -0.52, draw: (k) => { k.circle(500, 260, 150, C.amber); k.circle(500, 260, 110, '#fff0c4'); k.hills([[0, 400], [220, 330], [480, 400], [760, 320], [1000, 390]], '#9db9f5'); } },
      { z: -0.32, draw: (k) => { [[60, 80, 230], [150, 60, 330], [222, 90, 260], [720, 74, 300], [804, 96, 220], [910, 60, 360]].forEach(([x, w, h], i) => { k.rect(x, 600 - h, w, h + 30, i % 2 ? C.paper : C.ice, 3); for (let y = 616 - h; y < 560; y += 30) k.times(3, (j) => { k.ctx.fillStyle = '#6f93f2'; k.ctx.fillRect(x + w * (0.16 + j * 0.27), y, w * 0.15, 15); }); }); k.walls(310, 620, 390, 170, C.sand, 24); k.masonry(310, 450, 390, 170, 32, '140,90,40', 15); k.path('M410 450a78 78 0 0 1 156 0Z', C.linen); k.rect(594, 330, 44, 140, C.linen); k.poly([[586, 332], [616, 280], [646, 332]], C.shani); k.arch(455, 620, 90, 130, C.deep); } },
      { z: -0.06, draw: (k) => { const flag = (x, y, s) => k.at(x, y, s, () => { k.line('M0 10V-330', '#8a8a96', 9); k.path('M4-326Q80-350 150-322T296-326V-146Q220-122 150-146T4-146Z', C.paper); k.path('M4-304Q80-328 150-300T296-304V-280Q220-256 150-278T4-280Z', C.tekhelet, { shadow: false, rim: 0 }); k.path('M4-192Q80-216 150-188T296-192V-168Q220-144 150-166T4-168Z', C.tekhelet, { shadow: false, rim: 0 }); k.line('M150-272L176-226H124ZM150-210L176-256H124Z', C.tekhelet, 6); }); flag(300, 610, 1.25); } },
      { z: 0.24, draw: (k) => { k.hills([[0, 590], [300, 570], [650, 595], [1000, 565]], C.leaf); k.cypress(110, 600, 1); k.tree(880, 605, 1.15, C.leaf); k.tree(770, 610, 0.8); k.cypress(190, 606, 0.7); k.times(9, (i) => k.person(330 + i * 44, 608, 0.66 + (i % 3) * 0.1, [C.tekhelet, C.coral, C.gold, C.argaman, C.linen][i % 5])); } },
    ],
    sparks: [],
  },
};
