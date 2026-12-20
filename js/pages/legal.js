import { h } from '../ui/dom.js';
import { config } from '../config.js';
import { privacy, updated as privacyDate } from '../legal/privacy.js';
import { terms, updated as termsDate } from '../legal/terms.js';
import { t, lang, formatDate } from '../i18n/index.js';

/** Plain text with {email} turned into a link. */
const line = (text) => h('p', text.split(/(\{email\})/).map((s) => (s === '{email}' ? h('a', { href: `mailto:${config.contactEmail}`, dir: 'ltr' }, config.contactEmail) : s)));
function legalPage(title, texts, date) {
  const code = texts[lang()] ? lang() : 'en';
  return h('section.band.page.about', {}, h('h1', t(title)), config.legalDraft ? h('p.draft', t('legalDraft')) : null,
    h('p.hint', `${t('updated')} ${formatDate(new Date(`${date}T12:00:00Z`))} ${date.slice(0, 4)}`), code === lang() ? null : h('p.hint', t('legalLanguage')),
    h('div', { lang: code, dir: code === 'he' ? 'rtl' : 'ltr' }, texts[code].map(([head, parts]) => [h('h2', head), parts.map(line)])));
}
export const privacyPage = () => legalPage('privacy', privacy, privacyDate);
export const termsPage = () => legalPage('terms', terms, termsDate);
