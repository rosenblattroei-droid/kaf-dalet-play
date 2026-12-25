import { h, icon } from '../ui/dom.js';
import { streak } from '../services/streak.js';
import { weave } from '../ui/weave.js';
import { verseText } from '../ui/verse.js';
import { today, isoToday } from '../services/schedule.js';
import { chapterAt, loadBook } from '../services/tanakh.js';
import { load, readChapters, settings } from '../services/store.js';
import { t, bookName, localName, chapterLabel, formatDate } from '../i18n/index.js';
import { link, parse } from '../router.js';
import { bookGrid } from './books.js';
import { installButton } from '../ui/install.js';
import { momentGallery } from '../moments/view.js';
import { currentParasha } from '../services/parasha.js';
import { rangeLabel, shabbatDate } from '../ui/parasha.js';
import { warmUp } from '../services/commentary.js';
import { birthdayCard } from '../ui/birthday-card.js';
import { calendarCard } from '../ui/calendar.js';
import { reminderCard } from '../ui/reminder-card.js';
import { shabbatCard } from '../ui/shabbat.js';
import { noAdsLine } from '../ui/no-ads.js';
import { config } from '../config.js';

export async function homePage() {
  const plan = today();
  const { book, chapter } = chapterAt(plan.index);
  const text = (await loadBook(book.slug))[chapter - 1];
  const read = readChapters.all(); const days = streak(load('days', []), isoToday());
  const portion = await currentParasha().catch(() => null);
  const last = load('last', null);
  const lastRoute = last && parse(`#${last}`);
  const status = !plan.started ? t('startsOn', formatDate(new Date(`${config.cycleStart}T12:00:00Z`)))
    : plan.isRest ? t('restDay') : formatDate(new Date(), true);

  const week = h('ol.week', {}, plan.week.map((d) => {
    const x = chapterAt(d.index);
    return h('li', { className: d.isToday ? 'now' : '' }, h('a', { href: link(x.book, x.chapter) },
      h('span.day', formatDate(d.date, true)), h('strong', chapterLabel(x.chapter)), h('span', bookName(x.book)),
      read.has(d.index) ? h('span.done', t('readDone')) : null));
  }));

  setTimeout(() => warmUp(book, chapter), 3000);
  return [
    reminderCard(),
    h('section.hero', {},
      h('div.hero-text', {},
        h('p.status-line', status),
        h('h1', `${bookName(book)} ${chapterLabel(chapter)}`),
        h('p.opening', { dir: 'rtl', lang: 'he' }, verseText(text[0], settings.get().text)),
        h('p.actions', {}, h('a.button.light', { href: link(book, chapter) }, t('readToday')),
          lastRoute?.page === 'chapter' ? h('a.quiet', { href: link(lastRoute.book, lastRoute.chapter) }, t('continueAt', `${bookName(lastRoute.book)} ${chapterLabel(lastRoute.chapter)}`)) : null), h('div.install', {}, installButton())),
      h('div.hero-map', {}, weave(plan.index), h('p.progress', t('progress', read.size)), days > 1 ? h('p.streak', {}, icon('flame'), h('span', t('streakDays', days))) : null)),
    portion ? h('a.portion', { href: '#parasha' }, h('div.portion-in', {}, h('div', {}, h('p', `${t(portion.soon ? 'parashaWeek' : 'parashaNext')} · ${shabbatDate(portion.date)}`), h('h2', localName(portion.names))), h('p', rangeLabel(portion.book, portion.from, portion.to)), h('span.button.light', t('readParasha')))) : null,
    shabbatCard(), calendarCard(), birthdayCard(), noAdsLine(),
    h('a.bless-card', { href: '#blessings' }, h('div.portion-in', {}, h('h2', t('blessHome')), h('p', t('blessLead')), h('span.button', t('blessings')))),
    h('section.moments', {}, h('h2', t('moments')), h('p.lead', t('momentsLead')), momentGallery()),
    h('section.band', {}, h('h2', t('thisWeek')), week),
    h('section.band', {}, h('h2', t('allBooks')), bookGrid()),
    h('section.band.again', {}, h('a', { href: '#intro' }, t('watchIntro'))),
  ].filter(Boolean);
}
