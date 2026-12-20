// Reading settings dialog.
import { h, icon } from './dom.js';
import { settings } from '../services/store.js';
import { voicesFor } from '../services/speech.js';
import { t, LANGUAGES } from '../i18n/index.js';

/** section: 'access' opens the panel at the accessibility options. */
export function openSettings(section) {
  const s = settings.get();
  const radios = (key, options) => h('fieldset', {}, h('legend', t(`set_${key}`)),
    h('div.segments', {}, options.map(([value, label]) => h('label', {},
      h('input', { type: 'radio', name: key, value: String(value), checked: s[key] === value, onchange: () => settings.set({ [key]: value }) }),
      h('span', label)))));
  const check = (key) => h('label.row', {}, h('span', t(`set_${key}`)), h('input', { id: `set-${key}`, type: 'checkbox', checked: s[key], onchange: (e) => settings.set({ [key]: e.target.checked }) }));
  const voices = voicesFor('he');
  const translations = [['auto', t('tr_auto')], ['none', t('tr_none')], ...LANGUAGES.filter((l) => !['he', 'yi'].includes(l.code)).map((l) => [l.code, l.name])];
  const dialog = h('dialog.sheet', { 'aria-label': t('settings'), onclose: () => { dialog.remove(); if (document.activeElement === document.body) document.querySelector('.tool.access')?.focus(); }, onclick: (e) => { if (e.target === dialog) dialog.close(); } },
    h('div.sheet-body', {},
      h('div.sheet-head', {}, h('h2', t('settings')), h('button.tool', { type: 'button', 'aria-label': t('close'), onclick: () => dialog.close() }, icon('close'))),
      radios('text', [['teamim', t('teamim')], ['nikud', t('nikud')], ['plain', t('plain')]]),
      radios('size', [[0, t('small')], [1, t('medium')], [2, t('large')], [3, t('xlarge')]]),
      radios('layout', [['verses', t('byVerse')], ['flow', t('flow')]]),
      h('label.row', {}, h('span', t('set_translation')),
        h('select', { id: 'set-translation', onchange: (e) => settings.set({ translation: e.target.value }) },
          translations.map(([v, l]) => h('option', { value: v, selected: v === s.translation }, l)))),
      h('label.row', {}, h('span', t('rashiScript')),
        h('input', { id: 'set-rashi', type: 'checkbox', checked: s.rashiScript, onchange: (e) => settings.set({ rashiScript: e.target.checked }) })),
      h('fieldset', {}, h('legend', `${t('nusach')} · ${t('blessings')}`), h('div.segments', {}, ['a', 's', 'm'].map((n) => h('label', {}, h('input', { type: 'radio', name: 'set-nusach', value: n, checked: s.nusach === n, onchange: () => settings.set({ nusach: n }) }), h('span', t(`nusach_${n}`)))))),
      h('h3', { id: 'set-access' }, t('accessibility')), check('big'), check('contrast'), check('readable'), check('calm'),
      h('h3', t('listening')), radios('holyName', [['hashem', 'השם'], ['adonai', 'אדוני']]),
      voices.length > 1 ? h('label.row', {}, h('span', t('voice')), h('select', { id: 'set-voice', onchange: (e) => settings.set({ voice: e.target.value }) }, voices.map((v) => h('option', { value: v.voiceURI, selected: v.voiceURI === s.voice }, v.name)))) : null,
      h('a', { href: '#accessibility', onclick: () => dialog.close() }, t('a11yPage'))));
  document.body.append(dialog);
  dialog.showModal();
  if (section === 'access') dialog.querySelector('#set-access').scrollIntoView();
}
