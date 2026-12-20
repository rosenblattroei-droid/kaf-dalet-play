// Bottom navigation for phones; hidden on wide screens.
import { h, icon } from './dom.js';
import { t } from '../i18n/index.js';

const TABS = [['home', 'sun', 'today'], ['books', 'book', 'books'], ['blessings', 'hands', 'blessTab'], ['search', 'search', 'search'], ['more', 'dots', 'moreTab']];
export const tabbar = (route) => h('nav.tabbar', { 'aria-label': t('menu') }, TABS.map(([page, symbol, label]) =>
  h('a', { href: `#${page}`, 'aria-current': route.page === page || (page === 'books' && route.page === 'chapter') || (page === 'blessings' && route.page === 'blessing') ? 'page' : null }, icon(symbol), h('span', t(label)))));
