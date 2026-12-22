// Shared pieces for Shabbat times: the clock, the pair of times, and the card on the home page.
import { h, icon } from './dom.js';
import { currentPlace } from '../shabbat/place.js';
import { upcoming } from '../shabbat/times.js';
import { t, localName, lang } from '../i18n/index.js';
import { shabbatDate } from './parasha.js';

export const clock = (date, tz) => (date ? new Intl.DateTimeFormat(lang() === 'yi' ? 'he' : lang(), { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(date) : '—');
export const placeName = (place) => (place.name ? localName(place.name) : t('myPlace'));
export const timePair = (s, tz) => h('div.shabbat-times', {},
  h('p', {}, h('span', t('candles')), h('strong', clock(s.start, tz))), h('p', {}, h('span', t('shabbatEnds')), h('strong', clock(s.end, tz))));

export function shabbatCard() {
  const place = currentPlace(); const [next] = upcoming(place, place.candle);
  return h('a.shabbat-card', { href: '#shabbat' }, h('div.portion-in', {},
    h('div', {}, h('p', shabbatDate(next.date)), h('h2', {}, icon('candle'), h('span', t('shabbatIn', placeName(place))))), timePair(next, place.tz), h('span.button.light', t(place.guessed ? 'choosePlace' : 'moreTimes'))));
}
