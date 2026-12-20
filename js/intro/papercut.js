// A tiny cut-paper drawing kit. Every shape gets a paper rim and a soft shadow on the sheet behind it.
export const SHEET = { w: 1000, h: 620 };

export const INK = {
  night: '#101f63', deep: '#12297a', tekhelet: '#2447b8', sky: '#6f93f2', ice: '#c9d8ff', linen: '#f8f4ea', paper: '#fffdf7',
  gold: '#e9b23c', amber: '#f7d27a', shani: '#c81e3a', coral: '#ff7a73', argaman: '#7a1f63', rose: '#e08ac9',
  sand: '#e6c99a', clay: '#c1844f', stone: '#d9cdb8', stoneDark: '#a9977c', leaf: '#4f7d4a', leafDark: '#2f5a3b', black: '#0b0b12',
};

let grain;
function grainPattern(ctx) {
  if (!grain) {
    grain = document.createElement('canvas'); grain.width = grain.height = 128;
    const g = grain.getContext('2d'); const d = g.createImageData(128, 128);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 16; }
    g.putImageData(d, 0, 0);
  }
  return ctx.createPattern(grain, 'repeat');
}

/** Same numbers every time, so a scene always looks the same. */
export const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export function kit(ctx) {
  const k = {
    ctx,
    cut(path, fill, { rim = 0.45, shadow = true } = {}) {
      ctx.save();
      if (shadow) { ctx.shadowColor = 'rgba(8,10,40,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5; }
      ctx.fillStyle = fill; ctx.fill(path, 'evenodd'); ctx.restore();
      if (rim) { ctx.save(); ctx.clip(path, 'evenodd'); ctx.strokeStyle = `rgba(255,255,255,${rim})`; ctx.lineWidth = 5; ctx.stroke(path); ctx.restore(); }
      return k;
    },
    path: (d, fill, o) => k.cut(new Path2D(d), fill, o),
    poly(points, fill, o) { const p = new Path2D(); points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return k.cut(p, fill, o); },
    circle(x, y, r, fill, o) { const p = new Path2D(); p.arc(x, y, r, 0, 7); return k.cut(p, fill, o); },
    ring(x, y, r, inner, fill, o) { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); p.closePath(); p.moveTo(x + inner, y); p.arc(x, y, inner, 0, Math.PI * 2); return k.cut(p, fill, o); },
    rect(x, y, w, h, fill, r = 0, o) { const p = new Path2D(); p.roundRect(x, y, w, h, r); return k.cut(p, fill, o); },
    /** Smooth silhouette through the points, filled down to the base of the sheet. */
    hills(points, fill, o) {
      // Wide hills taper at both ends so the sheet looks torn, not boxed.
      const ends = (points.at(-1)[0] - points[0][0]) >= 900; if (ends) points = [[0, 606], [70, points[0][1] + 34], ...points.slice(1, -1), [930, points.at(-1)[1] + 34], [1000, 606]];
      const p = new Path2D(); p.moveTo(points[0][0], 640); p.lineTo(...points[0]);
      for (let i = 1; i < points.length; i++) { const [x0, y0] = points[i - 1]; const [x1, y1] = points[i]; const m = (x0 + x1) / 2; p.bezierCurveTo(m, y0, m, y1, x1, y1); }
      p.lineTo(points.at(-1)[0], 640); p.closePath(); return k.cut(p, fill, o);
    },
    waves(y, height, step, fill, shift = 0, x0 = -20, x1 = 1020) {
      const p = new Path2D(); p.moveTo(x0, 640); p.lineTo(x0, y);
      for (let x = x0 + shift; x < x1; x += step) { p.quadraticCurveTo(x + step * 0.3, y - height, x + step * 0.62, y - height * 0.55); p.quadraticCurveTo(x + step * 0.42, y - height * 0.25, x + step, y); }
      p.lineTo(x1, 640); p.closePath(); return k.cut(p, fill);
    },
    line(d, color, width = 4) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(new Path2D(d)); return k; },
    hole(d) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(new Path2D(d)); ctx.restore(); return k; },
    text(s, x, y, size, fill) { ctx.fillStyle = fill; ctx.font = `900 ${size}px "Frank Ruhl Libre", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); return k; },
    times(n, fn) { for (let i = 0; i < n; i++) fn(i); return k; },
    at(x, y, scale, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(scale, Math.abs(scale)); fn(); ctx.restore(); return k; },

    // ---- reusable motifs, drawn from their base point (0,0) upward ----
    palm(x, y, s, leaf = INK.leaf, trunk = INK.clay) {
      return k.at(x, y, s, () => {
        k.path('M-9 10C-4-60 4-120-4-190L12-190C20-120 14-60 14 10Z', trunk);
        [[-100, -150], [-84, -216], [-34, -258], [40, -258], [92, -214], [106, -148]].forEach(([tx, ty]) =>
          k.path(`M2-190Q${tx * 0.5} ${ty - 34} ${tx} ${ty}Q${tx * 0.55} ${ty + 4} 2-182Z`, leaf));
      });
    },
    tree(x, y, s, fill = INK.leafDark) {
      return k.at(x, y, s, () => { k.path('M-8 10Q0-50-14-96L14-96Q6-50 12 10Z', INK.clay); k.circle(-34, -116, 40, fill); k.circle(34, -118, 42, fill); k.circle(0, -158, 48, fill); });
    },
    cypress: (x, y, s, fill = INK.leafDark) => k.at(x, y, s, () => k.path('M-4 8V-10C-40-40-22-150 0-210C22-150 40-40 4-10V8Z', fill)),
    tent(x, y, s, fill, inside) {
      return k.at(x, y, s, () => { k.path('M-130 8Q-60-50 0-130Q60-50 130 8Z', fill); k.path('M-30 8Q-12-50 0-96Q12-50 30 8Z', inside, { shadow: false }); k.line('M0-130L-14-150M0-130L14-150', INK.clay, 5); });
    },
    person(x, y, s, robe, staff) {
      return k.at(x, y, s, () => { if (staff) k.line('M26 4V-84', INK.clay, 5); k.path('M-20 6Q-18-50-9-62Q0-72 9-62Q18-50 20 6Z', robe); k.circle(0, -74, 12, robe); });
    },
    walls(x, y, w, h, fill, tooth = 22) {
      const p = new Path2D(); p.moveTo(x, y); p.lineTo(x, y - h); let cx = x; let up = true;
      while (cx < x + w - 0.5) { const nx = Math.min(cx + tooth, x + w); p.lineTo(cx, y - h - (up ? tooth * 0.8 : 0)); p.lineTo(nx, y - h - (up ? tooth * 0.8 : 0)); cx = nx; up = !up; }
      p.lineTo(x + w, y - h); p.lineTo(x + w, y); p.closePath(); return k.cut(p, fill);
    },
    flame: (x, y, s, outer = INK.coral, inner = INK.amber) => k.at(x, y, s, () => { k.path('M0 0C-26-8-24-38-4-74C2-52 28-36 18-10C14-2 8 0 0 0Z', outer, { shadow: false }); k.path('M0-3C-12-8-11-24-1-44C3-30 14-22 9-9C7-4 4-3 0-3Z', inner, { shadow: false, rim: 0 }); }),
    arch: (x, y, w, h, fill, o) => k.path(`M${x} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2}V${y}Z`, fill, o),
    column(x, y, s, h, fill) {
      return k.at(x, y, s, () => { k.rect(-22, -h, 44, h, fill); [-10, 0, 10].forEach((i) => k.line(`M${i} ${-h + 10}V-8`, 'rgba(60,40,20,.25)', 3)); k.rect(-32, -h - 20, 64, 24, fill, 5); k.rect(-32, -14, 64, 20, fill, 4); });
    },
    masonry(x, y, w, h, row, color, seed = 7) {
      const rnd = seeded(seed);
      for (let yy = y; yy < y + h - 4; yy += row) { let xx = x - rnd() * row; while (xx < x + w) { const bw = row * (1.3 + rnd() * 1.4); const a = Math.max(x, xx); const b = Math.min(x + w, xx + bw); if (b - a > 10) { ctx.fillStyle = `rgba(${color},${0.05 + rnd() * 0.16})`; ctx.fillRect(a + 2, yy + 2, b - a - 4, row - 4); } xx += bw; } }
      return k;
    },
    harp(x, y, s, fill) {
// David's lyre: two curved arms, a crossbar, a sound box and strings.
      return k.at(x, y, s, () => {
        for (let i = 0; i < 7; i++) k.line(`M${-30 + i * 10} -196L${-21 + i * 7} -44`, INK.amber, 2.5);
        k.path('M-50 0C-84-60-92-120-76-168C-70-188-84-206-104-202C-104-226-66-236-54-206C-40-170-64-110-34-62H34C64-110 40-170 54-206C66-236 104-226 104-202C84-206 70-188 76-168C92-120 84-60 50 0Z', fill);
        k.rect(-84, -206, 168, 16, fill, 7); k.circle(0, -30, 13, INK.argaman); k.times(7, (i) => k.circle(-30 + i * 10, -198, 3.5, INK.linen, { shadow: false, rim: 0 }));
      });
    },
  };
  return k;
}

/** Draw one sheet of paper; returns a canvas with a transparent background. */
export function drawSheet(draw, scale = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = SHEET.w * scale; canvas.height = SHEET.h * scale;
  const ctx = canvas.getContext('2d'); ctx.scale(scale, scale);
  draw(kit(ctx));
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = grainPattern(ctx); ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}
