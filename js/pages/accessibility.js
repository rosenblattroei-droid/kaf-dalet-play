import { h } from '../ui/dom.js';
import { config } from '../config.js';
import { openSettings } from '../ui/settings.js';
import { t } from '../i18n/index.js';

export const accessibilityPage = () => h('section.band.page.about', {}, h('h1', t('a11yPage')), h('p.lead', t('a11yLead')),
  h('p', h('button.button', { type: 'button', onclick: () => openSettings() }, t('a11yOpen'))),
  h('h2', t('a11yHas')), h('ul.plain', {}, ['a11y1', 'a11y2', 'a11y3', 'a11y4', 'a11y5', 'a11y6'].map((k) => h('li', t(k)))),
  h('h2', t('a11yLimits')), h('p', t('a11yTarget')), h('p', t('a11yLimitsText')),
  h('h2', t('a11yContact')), h('p', t('a11yContactText'), ' ', h('a', { href: `mailto:${config.contactEmail}`, dir: 'ltr' }, config.contactEmail)));
