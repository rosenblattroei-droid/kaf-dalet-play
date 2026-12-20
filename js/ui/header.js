import { h, icon } from './dom.js';
import { config } from '../config.js';
import { t, lang, setLang, LANGUAGES } from '../i18n/index.js';

const logo = (size) => h('img.logo', { src: 'icons/logo.png', alt: config.brand.he, width: size, height: size });

export function header(route, openSettings) {
  const item = (page, label) => h('a', { href: `#${page}`, 'aria-current': route.page === page ? 'page' : null }, label);
  return h('header.top', {},
    h('button.skip-link', { type: 'button', onclick: () => { const m = document.querySelector('main h1, main'); m.tabIndex = -1; m.focus(); m.scrollIntoView(); } }, t('skipToContent')),
    h('a.brand', { href: '#home' },
      logo(44), h('span.brand-tag', t('tagline'))),
    h('nav', { 'aria-label': t('menu') }, item('home', t('today')), item('books', t('books')), item('blessings', t('blessTab')), item('saved', t('saved')), item('more', t('moreTab'))),
    h('div.tools', {},
      h('a.tool.wide-only', { href: '#search', 'aria-label': t('search') }, icon('search')),
      h('button.tool', { type: 'button', onclick: () => openSettings(), 'aria-label': t('display') }, icon('text')),
      h('button.tool.access', { type: 'button', onclick: () => openSettings('access'), 'aria-label': t('accessibility') }, icon('access')),
      h('select.lang', { id: 'lang', 'aria-label': t('language'), onchange: (e) => setLang(e.target.value) },
        LANGUAGES.map((l) => h('option', { value: l.code, selected: l.code === lang() }, l.name)))));
}

export function footer() {
  return h('footer.bottom', {},
    logo(96),
    h('p', t('footer')),
    h('p', h('a', { href: '#about' }, t('about'))), h('p.foot-links', {}, h('a', { href: '#privacy' }, t('privacy')), h('a', { href: '#terms' }, t('terms')), h('a', { href: '#accessibility' }, t('a11yPage'))));
}
