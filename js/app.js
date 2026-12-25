// Entry point: loads data, then redraws on navigation, language or settings changes.
import { init } from './services/tanakh.js';
import { onChange } from './services/store.js';
import { parse } from './router.js';
import { initLang, t, bookName, chapterLabel } from './i18n/index.js';
import { config } from './config.js';
import { header, footer } from './ui/header.js';
import { openSettings } from './ui/settings.js';
import { tabbar } from './ui/tabbar.js';
import { registerServiceWorker } from './ui/install.js';
import { h } from './ui/dom.js';
import { homePage } from './pages/home.js';
import { booksPage } from './pages/books.js';
import { chapterPage } from './pages/chapter.js';
import { searchPage } from './pages/search.js';
import { savedPage } from './pages/saved.js';
import { introPage, storySeen } from './pages/intro.js';
import { morePage } from './pages/more.js';
import { privacyPage, termsPage } from './pages/legal.js';
import { licencesPage } from './pages/licences.js';
import { placeAds } from './services/ads.js';
import { initQuiet } from './services/quiet.js';
import { initMirror } from './services/backup.js';
import { syncPurchases } from './services/purchases.js';
import { renewReminders } from './services/reminder.js';
import { countVisit, maybeAskForReview } from './services/review.js';
import { watchLeaders } from './services/leaders.js';
import { isNative } from './services/native.js';
import { accessibilityPage } from './pages/accessibility.js';
import { applyPrefs } from './ui/prefs.js';
import { redrawPlayer } from './ui/player.js';
import { birthdayPage } from './pages/birthday.js';
import { parashaPage, portionPage } from './pages/parasha.js';
import { blessingsPage } from './pages/blessings.js';
import { blessingPage } from './pages/blessing.js';
import { takeTarget } from './moments/view.js';
import { openParasha } from './ui/parasha.js';
import { shabbatPage } from './pages/shabbat.js';
import { calendarPage } from './pages/calendar.js';
import { aboutPage } from './pages/about.js';

const PAGES = { more: morePage, privacy: privacyPage, terms: termsPage, licences: licencesPage, home: homePage, books: booksPage, chapter: chapterPage, search: searchPage, saved: savedPage, about: aboutPage, accessibility: accessibilityPage, intro: introPage, parasha: parashaPage, portion: portionPage, birthday: birthdayPage, blessings: blessingsPage, shabbat: shabbatPage, calendar: calendarPage, blessing: blessingPage };
/** The first launch opens with the whole story; after that, straight to today's page. */
const skipOpening = (route) => route.launch && storySeen();
const app = document.getElementById('app');
let previous = null;
let drawing = 0;

async function render() {
  const mine = ++drawing;
  let route = parse();
  if (skipOpening(route)) { history.replaceState(null, '', '#home'); route = parse(); }
  let content;
  try { content = await PAGES[route.page](route); } catch (e) {
    console.error(e);
    content = h('section.band.page', {}, h('p.status', t('loadError')), h('button.button', { type: 'button', onclick: render }, t('retry')));
  }
  if (mine !== drawing) return;
  const sameChapter = previous?.page === 'chapter' && route.page === 'chapter' && previous.book === route.book && previous.chapter === route.chapter;
  const y = scrollY; const focusId = document.activeElement?.id;
  const story = route.page === 'intro';
  app.replaceChildren(...[header(route, openSettings), h('main', { id: 'main' }, content), story ? null : footer(), story ? null : tabbar(route)].filter(Boolean));
  document.body.classList.toggle('story-mode', story);
  document.body.classList.toggle('panel-open', !!route.verse);
  document.title = route.page === 'chapter' ? `${bookName(route.book)} ${chapterLabel(route.chapter)} · ${config.brand.he}` : `${config.brand.he} — ${t('tagline')}`;
  if (sameChapter || previous?.page === route.page && route.page !== 'chapter') scrollTo(0, y); else scrollTo(0, 0);
  if (route.verse) document.getElementById(`v${route.verse}`)?.scrollIntoView({ block: innerWidth < 900 ? 'start' : 'nearest' });
  else if (sameChapter && previous?.verse) document.getElementById(`v${previous.verse}`)?.scrollIntoView({ block: 'center' });
  else takeTarget()?.scrollIntoView({ block: 'start' });
  redrawPlayer();
  document.body.dataset.ad = t('adSample');
  placeAds(route);
  moveFocus(route, sameChapter, focusId);
  if (route.page === 'home') openParasha();
  if (route.page === 'home' && previous && !['home', 'intro'].includes(previous.page)) maybeAskForReview(); // back from something they came for
  previous = route;
}

/** Screen readers and keyboards follow the page: to the panel, back to the verse, or to the new heading. */
function moveFocus(route, sameChapter, focusId) {
  if (!previous || document.querySelector('dialog[open]')) return;
  const same = sameChapter ? previous.verse === route.verse : previous.page === route.page && route.page !== 'chapter';
  const target = same ? focusId && document.getElementById(focusId)
    : route.verse ? document.querySelector('.panel-head h2')
      : sameChapter ? document.querySelector(`#v${previous.verse} .verse`) : document.querySelector('main h1');
  if (!target) return;
  if (!same && /^H/.test(target.tagName)) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

applyPrefs();
initLang(render);
addEventListener('hashchange', () => { document.querySelector('dialog.parasha')?.close(); render(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && parse().verse && !document.querySelector('dialog[open]')) document.querySelector('.panel-close')?.click(); });
onChange((key) => { if (key === 'settings') { applyPrefs(); render(); } });
if (!isNative()) registerServiceWorker();
// iPhone: after the keyboard closes, the page can stay pushed up under the status bar. Nudge it back.
addEventListener('focusout', () => setTimeout(() => {
  if (document.activeElement?.matches?.('input, textarea, select')) return;
  if ((visualViewport?.offsetTop ?? 0) > 0) scrollTo(scrollX, scrollY);
  window.scrollBy(0, 0);
}, 80));
globalThis.caches?.delete('kd-remote-1').catch(() => {}); // texts kept by version 1.0.0 (1–3), no longer used
Promise.all([init(), initMirror(), initQuiet()]).then(() => { initLang(render); applyPrefs(); syncPurchases(); watchLeaders(); countVisit(); renewReminders(); return render(); }).catch(() => { app.textContent = t('loadError'); });
