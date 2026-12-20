// Open-source notices, one collapsible entry each. Long licence files load only when opened.
import { h } from '../ui/dom.js';
import { LICENCES } from '../legal/licences.js';
import { t } from '../i18n/index.js';

function entry({ name, kind, text, file }) {
  const body = h('p.licence-text', text ?? ''); let loaded = !!text;
  return h('details.licence', { ontoggle: async (e) => {
    if (!e.target.open || loaded) return;
    try { const res = await fetch(file); if (!res.ok) throw new Error(String(res.status)); body.textContent = await res.text(); loaded = true; } catch { body.textContent = t('actionFailed'); }
  } }, h('summary', {}, h('strong', name), h('span.hint', kind)), body);
}
export const licencesPage = () => h('section.band.page.about', {}, h('h1', t('licences')), h('p.lead', t('licencesLead')), h('div', { dir: 'ltr', lang: 'en' }, LICENCES.map(entry)));
