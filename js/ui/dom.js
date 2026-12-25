/** h('a.button', { href, onclick }, ...children). Strings are always text, never markup. */
export function h(spec, props = {}, ...children) {
  if (props === null || typeof props !== 'object' || props instanceof Node || Array.isArray(props)) { children.unshift(props); props = {}; }
  const [tag, ...classes] = spec.split('.');
  const el = document.createElement(tag || 'div');
  if (classes.length) el.className = classes.join(' ');
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list' && !k.startsWith('aria') && k !== 'role') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

const ICONS = {
  hands: 'M3 13c2-1 4-1 6 1l2 1.500M3 19c4-.5 6 1.500 9 1.500 4 0 6-3 9-7.500-1.500-1-3-.5-4 .8L14.500 16H10M12 11V3M9 6l3-3 3 3',
  calendar: 'M4 6h16v14H4ZM4 10.500h16M8 3v4M16 3v4M8 14.500h.01M12 14.500h.01M16 14.500h.01',
  cake: 'M4 20h16v-8H4ZM4 16c2 1.500 3 1.500 5.300 0 2 1.500 3.400 1.500 5.400 0 2 1.500 3.300 1.500 5.300 0M8 12V9M12 12V9M16 12V9M8 6V5.500M12 6V5.500M16 6V5.500',
  candle: 'M9 21h6V11H9ZM12 11V9M12 2.500c2 2.500 2 4.500 0 6.500-2-2-2-4 0-6.500Z',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  flame: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 0-4 0-6.500 2-9.500Z',
  share: 'M12 15V3.500M7.500 7.500 12 3l4.500 4.500M6 11H5v10h14V11h-1',
  access: 'M12 2.800a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400ZM4 8.500l5.500 1.300v4L7.500 21M20 8.500l-5.500 1.300v4l2 7.200M9.500 9.800h5M9.500 13.800h5',
  sound: 'M4 9.500v5h3.500L12 19V5L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11',
  play: 'M8 5v14l11-7Z', pause: 'M8 5v14M16 5v14',
  down: 'M12 4v15M6 13l6 6 6-6',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.400 1.400M6.400 17.600 5 19',
  book: 'M12 6C10 4.500 7 4 3 4v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2Zm0 0v14',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 11.500L20 20',
  bookmark: 'M6 4h12v16l-6-4-6 4Z',
  close: 'M6 6l12 12M18 6L6 18',
  text: 'M4 19 9.500 5 15 19M6 14h7M17 10v9M14.500 10h5',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1-1',
  check: 'M5 12.500 10 17 19 7',
  next: 'M9 5l7 7-7 7', prev: 'M15 5l-7 7 7 7',
};
export function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', `icon icon-${name}`); svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path'); path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

let toastTimer;
export function toast(message, ms = 2200) {
  const el = document.getElementById('toast');
  el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
export async function copy(text, message) {
  try { await navigator.clipboard.writeText(text); toast(message); } catch { toast('—'); }
}
