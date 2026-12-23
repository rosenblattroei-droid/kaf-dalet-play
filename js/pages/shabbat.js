import { h, icon, toast } from '../ui/dom.js';
import { clock, placeName, timePair } from '../ui/shabbat.js';
import { shabbatDate } from '../ui/parasha.js';
import { CITIES } from '../shabbat/cities.js';
import { chooseCandle, chooseCity, currentPlace, useMyLocation } from '../shabbat/place.js';
import { upcoming } from '../shabbat/times.js';
import { t, localName } from '../i18n/index.js';

const WEEKS = 6; const CUSTOMS = [18, 20, 22, 30, 40];

export function shabbatPage() {
  const place = currentPlace(); const list = upcoming(place, place.candle, WEEKS); const [next, ...later] = list;
  const find = h('button.button', { type: 'button', onclick: async () => {
    find.disabled = true; toast(t('locating'), 4000);
    try { await useMyLocation(); toast(t('located')); } catch { toast(t('locationFailed'), 6000); find.disabled = false; }
  } }, t('useLocation'));
  const city = h('select', { id: 'shabbat-city', onchange: (e) => { if (e.target.value !== 'here') chooseCity(e.target.value); } },
    place.id === 'here' ? h('option', { value: 'here', selected: true }, t('myPlace')) : null, CITIES.map((c) => h('option', { value: c.id, selected: c.id === place.id }, localName(c.name))));
  const candle = h('select', { id: 'shabbat-candle', onchange: (e) => chooseCandle(Number(e.target.value)) },
    CUSTOMS.map((m) => h('option', { value: m, selected: m === place.candle }, t('minutesBefore', m))));
  const row = (s) => h('tr', {}, h('th', { scope: 'row' }, shabbatDate(s.date), s.festival ? ' *' : ''), h('td', clock(s.start, place.tz)), h('td', clock(s.end, place.tz)));
  return [
    h('section.shabbat-hero', {}, h('p', shabbatDate(next.date)), h('h1', {}, icon('candle'), h('span', t('shabbatIn', placeName(place)))), timePair(next, place.tz),
      h('p.shabbat-tam', t('rabbenuTam', clock(next.tam, place.tz))), next.festival ? h('p.shabbat-tam', t('festivalNote')) : null),
    h('div.band.bless.shabbat', {},
      h('div.shabbat-place', {}, find, h('label', { htmlFor: 'shabbat-city' }, h('span', t('city')), city), h('label', { htmlFor: 'shabbat-candle' }, h('span', t('candles')), candle)),
      h('p.hint', t('locationPrivacy')),
      h('h2', t('nextShabbatot')),
      h('table.shabbat-list', {}, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, t('shabbatDay')), h('th', { scope: 'col' }, t('candles')), h('th', { scope: 'col' }, t('shabbatEnds')))), h('tbody', {}, later.map(row))),
      later.some((s) => s.festival) ? h('p.hint', `* ${t('festivalNote')}`) : null,
      h('p.actions', {}, h('a.button', { href: '#bless-candles' }, t('candleBlessing')), h('a.quiet', { href: '#parasha' }, t('readParasha'))),
      h('p.hint', t('shabbatMethod')))];
}
