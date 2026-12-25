// The way to the Hebrew birthday page from the home page.
import { h, icon } from './dom.js';
import { t } from '../i18n/index.js';

export const birthdayCard = () => h('a.birthday-card', { href: '#birthday' }, h('div.portion-in', {}, h('div', {}, h('h2', {}, icon('cake'), h('span', t('bdCard'))), h('p', t('bdLead'))), h('span.button.light', t('bdGo'))));
