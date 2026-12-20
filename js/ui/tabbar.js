// Bottom navigation for phones; hidden on wide screens.
import { h, icon } from './dom.js';
import { t } from '../i18n/index.js';

const TABS = [['home', 'sun', 'today'], ['books', 'book', 'books'], ['search', 'search', 'search'], ['saved', 'bookmark', 'saved'], ['more', 'dots', 'moreTab']];
export const tabbar = (route) => h('nav.tabbar', { 'aria-label': t('menu') }, TABS.map(([page, symbol, label]) =>
  h('a', { href: `#${page}`, 'aria-current': route.page === page || (page === 'books' && route.page === 'chapter') ? 'page' : null }, icon(symbol), h('span', t(label)))));
