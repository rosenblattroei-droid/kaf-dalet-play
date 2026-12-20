// The classic works beside each verse, in the order they are shown. `title` is the name used in the source files.
export const WORKS = [
  { id: 'rashi', he: 'רש״י', en: 'Rashi', title: 'Rashi on' },
  { id: 'ibn-ezra', he: 'אבן עזרא', en: 'Ibn Ezra', title: 'Ibn Ezra on' },
  { id: 'ramban', he: 'רמב״ן', en: 'Ramban', title: 'Ramban on' },
  { id: 'rashbam', he: 'רשב״ם', en: 'Rashbam', title: 'Rashbam on' },
  { id: 'radak', he: 'רד״ק', en: 'Radak', title: 'Radak on' },
  { id: 'sforno', he: 'ספורנו', en: 'Sforno', title: 'Sforno on' },
  { id: 'ralbag', he: 'רלב״ג', en: 'Ralbag', title: 'Ralbag on' },
  { id: 'metzudat-david', he: 'מצודת דוד', en: 'Metzudat David', title: 'Metzudat David on' },
  { id: 'metzudat-zion', he: 'מצודת ציון', en: 'Metzudat Zion', title: 'Metzudat Zion on' },
  { id: 'or-hachaim', he: 'אור החיים', en: 'Or HaChaim', title: 'Or HaChaim on' },
  { id: 'kli-yakar', he: 'כלי יקר', en: 'Kli Yakar', title: 'Kli Yakar on' },
  { id: 'malbim', he: 'מלבי״ם', en: 'Malbim', title: 'Malbim on' },
  { id: 'jonathan', he: 'תרגום יונתן', en: 'Targum Jonathan', title: 'Targum Jonathan on', group: 'targum' },
];
export const GROUPS = ['commentary', 'targum'];
export const groupOf = (work) => work.group ?? 'commentary';

/** Translations old enough to belong to everyone. */
export const TRANSLATIONS = { en: 'JPS 1917', fr: 'Bible du Rabbinat, 1899', de: 'Zunz, Berlin 1838' };
