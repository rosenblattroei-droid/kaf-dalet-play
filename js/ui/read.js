// Read / not read tick marks for chapters and aliyot.
import { h, icon } from './dom.js';
import { readChapters, readAliyot, onChange } from '../services/store.js';
import { t } from '../i18n/index.js';

function tick(isOn, toggle, key, name) {
  const b = h('button.tick', { type: 'button', onclick: toggle });
  const draw = () => { const on = isOn(); const words = t(on ? 'readDone' : 'notRead'); b.classList.toggle('on', on); b.setAttribute('aria-label', `${words}: ${name}`); b.replaceChildren(h('span.tick-box', {}, icon('check')), h('span', words)); };
  draw();
  const off = onChange((k) => { if (k !== key) return; if (b.isConnected) draw(); else off(); });
  return b;
}
export const chapterTick = (index, name) => tick(() => readChapters.all().has(index), () => readChapters.toggle(index), 'read', name);
export const aliyahTick = (date, n, name) => tick(() => readAliyot.has(date, n), () => readAliyot.toggle(date, n), 'aliyot', name);
