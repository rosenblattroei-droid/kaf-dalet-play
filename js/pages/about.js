import { h } from '../ui/dom.js';
import { t, localName } from '../i18n/index.js';

export const aboutPage = () => h('section.band.page.about', {}, h('h1', t('about')), h('p.lead', t('aboutLead')),
  h('h2', t('sources')),
  h('p', t('srcText'), ' ', h('a', { href: 'https://github.com/openscriptures/morphhb', target: '_blank', rel: 'noopener' }, 'Open Scriptures Hebrew Bible'), ' (CC BY 4.0).'),
  h('p', t('srcCommentary'), ' ', h('a', { href: 'https://www.sefaria.org', target: '_blank', rel: 'noopener' }, 'Sefaria'), '.'),
  h('p', localName({ he: 'הקישור בין כל פסוק לפירושים שלו מבוסס על נתוני הקישורים של ספריא, ברישיון CC-BY, בסינון ובסידור שלנו. ״כ״ד״ אינה שייכת לספריא ואינה פועלת מטעמה.', en: 'The links between verses and commentaries are based on Sefaria’s links data, licensed CC-BY, filtered and arranged by us. Kaf-Dalet is not made or endorsed by Sefaria.' })),
  h('p', t('srcNumbering')));
