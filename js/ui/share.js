// A picture of one verse, ready for WhatsApp: the chapter's own scene when it has one, or the book's cover cloth.
import { h, icon, copy, toast } from './dom.js';
import { config } from '../config.js';
import { flatScene } from '../intro/still.js';
import { momentsIn } from '../moments/list.js';
import { MOMENT_SCENES } from '../moments/scenes.js';
import { verseText } from './verse.js';
import { plugins } from '../services/native.js';
import { t } from '../i18n/index.js';

const W = 1080; const H = 1350; const ART = 670; // same proportions as a scene sheet
const DYES = ['#ffffff', '#f3a3df', '#ff6f7d'];

function lines(x, text, width) {
  const out = []; let line = '';
  for (const w of text.split(' ')) { const next = line ? `${line} ${w}` : w; if (line && x.measureText(next).width > width) { out.push(line); line = w; } else line = next; }
  return [...out, line];
}
/** The largest type that fits the space. */
function fit(x, text, width, height) {
  for (let size = 76; ; size -= 2) {
    x.font = `500 ${size}px "Noto Serif Hebrew", "Frank Ruhl Libre", serif`;
    const rows = lines(x, text, width); const step = size * 1.55;
    if (rows.length * step <= height || size <= 24) return { rows, step };
  }
}
function weaveBand(x, y, rows) {
  const n = 36; const c = W / n;
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const over = (i + r) % 2 === 0; x.fillStyle = DYES[r % 3]; x.beginPath(); x.roundRect(i * c + (over ? 1 : c * 0.2), y + r * c + (over ? c * 0.2 : 1), over ? c - 2 : c * 0.6, over ? c * 0.6 : c - 2, 4); x.fill(); }
}

async function picture(book, chapter, raw, label) {
  await Promise.all(['900 60px "Frank Ruhl Libre"', '500 60px "Noto Serif Hebrew"'].map((f) => document.fonts.load(f, 'אבג').catch(() => {})));
  const canvas = h('canvas', { width: W, height: H }); const x = canvas.getContext('2d');
  const moment = momentsIn(book.slug, chapter)[0]; const scene = moment && MOMENT_SCENES[moment.scene];
  const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, scene ? scene.sky[0] : '#2446b4'); bg.addColorStop(1, '#0a1038'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  if (scene) x.drawImage(flatScene(scene, 1.08), 0, 0); else weaveBand(x, 0, 6);
  const top = scene ? ART + 30 : 230; const bottom = H - 190;
  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fffdf7';
  const { rows, step } = fit(x, verseText(raw, 'nikud').replace(/:$/, ''), W - 140, bottom - top);
  const start = top + (bottom - top - rows.length * step) / 2 + step / 2;
  rows.forEach((r, i) => x.fillText(r, W / 2, start + i * step));
  x.fillStyle = '#f7d27a'; x.font = '700 42px "Frank Ruhl Libre", serif'; x.fillText(label, W / 2, H - 140);
  x.fillStyle = '#ffffff'; x.font = '900 50px "Frank Ruhl Libre", serif'; x.fillText(config.brand.he, W / 2, H - 66);
  return canvas;
}

/** A short message through the phone's own share sheet; where there is none, it is copied. */
export async function shareText(text) {
  const phone = await plugins();
  try {
    if (phone) await phone.Share.share({ text }); else if (navigator.share && window.top === window) await navigator.share({ text }); else await copy(text, t('copied'));
  } catch (e) { if (e.name !== 'AbortError' && !/cancel/i.test(e.message)) toast(t('actionFailed'), 4000); }
}

export async function shareVerse({ book, chapter, verse, raw, label }) {
  let canvas;
  try { canvas = await picture(book, chapter, raw, label); } catch (e) { console.error(e); toast(t('loadError')); return; }
  const url = canvas.toDataURL('image/jpeg', 0.9); const name = `${book.slug}-${chapter}-${verse}.jpg`;
  const link = `${config.liveSite}#${book.slug}-${chapter}-${verse}`;
  const blob = await new Promise((r) => { canvas.toBlob(r, 'image/jpeg', 0.9); });
  const data = { files: [new File([blob], name, { type: 'image/jpeg' })], text: `${label}\n${link}` };
  let canShare = false; try { canShare = !!navigator.canShare?.(data); } catch { /* not offered here */ }
  const phone = await plugins(); if (phone) canShare = true;
  const framed = window.top !== window; // previews refuse both sharing and downloads
  const send = async () => { try { if (phone) { const { uri } = await phone.Filesystem.writeFile({ path: name, data: url.split(',')[1], directory: 'CACHE' }); await phone.Share.share({ text: data.text, files: [uri] }); } else await navigator.share(data); dialog.close(); } catch (e) { if (e.name !== 'AbortError') toast(t('shareFailed'), 4000); } };
  const dialog = h('dialog.sheet.share', { 'aria-label': t('share'), onclose: () => dialog.remove(), onclick: (e) => { if (e.target === dialog) dialog.close(); } },
    h('div.sheet-body', {}, h('div.sheet-head', {}, h('h2', t('share')), h('button.tool', { type: 'button', 'aria-label': t('close'), onclick: () => dialog.close() }, icon('close'))),
      h('img', { src: url, alt: `${label}: ${verseText(raw, 'nikud')}` }),
      h('div.actions', {}, canShare && !framed ? h('button.button', { type: 'button', onclick: send }, icon('share'), t('sendPicture')) : null,
        framed || phone ? null : h(`a.${canShare ? 'quiet' : 'button'}`, { href: url, download: name }, t('savePicture')),
        h('button.quiet', { type: 'button', onclick: () => copy(link, t('copied')) }, t('copyLink'))),
      framed ? h('p.hint', t('holdToSave')) : null));
  document.body.append(dialog); dialog.showModal();
}
