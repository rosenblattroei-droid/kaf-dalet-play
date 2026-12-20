import { h } from '../ui/dom.js';
import { t } from '../i18n/index.js';

export const aboutPage = () => h('section.band.page.about', {}, h('h1', t('about')), h('p.lead', t('aboutLead')),
  h('h2', t('sources')),
  h('p', t('srcText'), ' ', h('a', { href: 'https://github.com/openscriptures/morphhb', target: '_blank', rel: 'noopener' }, 'Open Scriptures Hebrew Bible'), ' (CC BY 4.0).'),
  h('p', t('srcCommentary'), ' ', h('a', { href: 'https://www.sefaria.org', target: '_blank', rel: 'noopener' }, 'Sefaria'), '.'),
  h('p', t('srcNumbering')));
