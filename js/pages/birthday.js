// A date of birth in; the Hebrew birthday, and the Shabbat and portion of the bar or bat mitzvah out.
import { h, icon, toast } from '../ui/dom.js';
import { fullDate, hebrewDateYear } from '../ui/calendar.js';
import { rangeLabel } from '../ui/parasha.js';
import { shareText } from '../ui/share.js';
import { AGES, FIRST, birthdayAt, hebrewBirth, hebrewFull, nextBirthday, shabbatFrom } from '../calendar/birthday.js';
import { NAMES } from '../calendar/names.js';
import { isoIn } from '../calendar/list.js';
import { shift } from '../shabbat/times.js';
import { currentPlace } from '../shabbat/place.js';
import { currentParasha, readingOn } from '../services/parasha.js';
import { addOne, canAdd } from '../services/device-calendar.js';
import { config } from '../config.js';
import { portionLink } from '../router.js';
import { t, localName } from '../i18n/index.js';

// Kept in memory while the app is open, never saved: a date of birth is personal.
const form = { date: '', afterSunset: false, who: 'boy', inIsrael: null };
const hebrew = (iso) => hebrewDateYear(iso, hebrewFull(iso).year);

async function shabbatReading(iso) {
  const reading = await readingOn(iso, form.inIsrael);
  return reading?.festival ? { festival: reading, portion: await currentParasha(iso, form.inIsrael) } : { portion: reading };
}
const portionText = (p) => h('p.bd-portion', {}, h('strong', localName(p.names)), h('span', rangeLabel(p.book, p.from, p.to)));
const festivalText = ({ festival, portion }) => t('bdFestival', localName(NAMES[festival.festival])).replace('{}', localName(portion.names));

async function results(today) {
  const birth = hebrewBirth(form.date, form.afterSunset); const boy = form.who === 'boy'; const age = AGES[form.who];
  const day = birthdayAt(birth, age); const shabbat = shabbatFrom(day); const next = nextBirthday(birth, today);
  const [born, mitzvah] = await Promise.all([shabbatReading(shabbatFrom(birth)), shabbatReading(shabbat)]);
  const title = t(boy ? 'bdBar' : 'bdBat'); const name = localName(mitzvah.portion.names);

  const add = (item) => h('button.quiet.cal-add', { type: 'button', 'aria-label': `${t('calAdd')}: ${item.title}`, onclick: async () => {
    if (!canAdd()) { toast(t('calNoFrame'), 6000); return; }
    try { if (await addOne(item, t('bdCard')) === 'file') toast(t('calFile'), 5000); } catch (e) { console.warn('Calendar', e); toast(t('calFailed'), 6000); }
  } }, icon('calendar'), h('span', t('calAdd')));
  const card = (heading, ...rest) => h('section.bd-card', {}, h('h2', heading), rest);

  return [
    h('section.bd-main', {}, h('p', t('bdHebrew')), h('h2', hebrew(birth)), h('p', fullDate(form.date))),
    card(`${title} · ${t('bdAge', age)}`, h('p.bd-when', hebrew(day)), h('p', fullDate(day)), h('p.hint', t('bdEvening'))),
    card(t(boy ? 'bdShabbatBar' : 'bdShabbatBat'), h('p.bd-when', fullDate(shabbat)), h('p', hebrew(shabbat)),
      mitzvah.festival ? h('p.bd-festival', festivalText(mitzvah)) : portionText(mitzvah.portion),
      h('p.actions', {}, h('a.button', { href: portionLink(mitzvah.portion) }, t('bdRead')),
        mitzvah.festival ? null : h('button.quiet', { type: 'button', onclick: () => shareText(`${t(boy ? 'bdShareBar' : 'bdShareBat', name)}\n${t('bdShareEnd')} ${config.liveSite}#birthday`) }, icon('share'), t('bdShare'))),
      shabbat < today ? null : add({ id: `mitzvah-${form.who}`, from: shabbat, to: shabbat, title: mitzvah.festival ? title : `${title}: ${name}`, notes: mitzvah.festival ? hebrew(shabbat) : `${hebrew(shabbat)}\n${rangeLabel(mitzvah.portion.book, mitzvah.portion.from, mitzvah.portion.to)}` })),
    card(t('bdBirthPortion'), born.festival ? h('p.bd-festival', festivalText(born)) : portionText(born.portion), h('p.hint', t('bdBirthNote'))),
    card(t('bdNext'), h('p.bd-when', fullDate(next.date)), h('p', `${hebrew(next.date)} · ${t('bdTurns', next.age)}`),
      add({ id: 'hebrew-birthday', from: next.date, to: next.date, title: t('bdNext'), notes: hebrew(next.date) })),
    h('p.hint', t('bdNote')),
  ];
}

export function birthdayPage() {
  const place = currentPlace(); const today = isoIn(place.tz); form.inIsrael ??= place.tz === 'Asia/Jerusalem';
  const out = h('div.bd-out', { 'aria-live': 'polite' }); let turn = 0;
  const show = async () => {
    const mine = ++turn; if (!form.date) { out.replaceChildren(); return; }
    if (!(form.date >= FIRST.slice(0, 4) && form.date <= today)) { out.replaceChildren(h('p.status', t('bdRange'))); return; }
    let content; try { content = await results(today); } catch (e) { console.error(e); content = [h('p.status', t('loadError'))]; }
    if (mine === turn) out.replaceChildren(...content);
  };
  const date = h('input', { id: 'bd-date', type: 'date', min: shift(FIRST, -2), max: today, value: form.date, autocomplete: 'off', oninput: () => { form.date = date.value; show(); } });
  const sunset = h('input', { id: 'bd-sunset', type: 'checkbox', checked: form.afterSunset, onchange: () => { form.afterSunset = sunset.checked; show(); } });
  const choice = (key, label, options) => {
    const group = h('div.cal-switch', { role: 'group', 'aria-label': label }, options.map(([value, text]) => h('button', { type: 'button', 'aria-pressed': String(form[key] === value), onclick: (e) => {
      form[key] = value; group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); show();
    } }, t(text)))); return group;
  };
  show();
  return [
    h('section.birthday-hero', {}, h('h1', {}, icon('cake'), h('span', t('bdCard'))), h('p', t('bdLead'))),
    h('div.band.bless.birthday', {},
      h('div.bd-form', {}, h('label.bd-date', { htmlFor: 'bd-date' }, h('span', t('bdDate')), date), h('label.switch', {}, sunset, h('span', t('bdSunset'))), h('p.hint', t('bdSunsetHint')),
        choice('who', t('bdCard'), [['boy', 'bdBoy'], ['girl', 'bdGirl']]), choice('inIsrael', t('readParasha'), [[true, 'bdIsrael'], [false, 'bdAbroad']]), h('p.hint', t('bdPrivacy'))), out)];
}
