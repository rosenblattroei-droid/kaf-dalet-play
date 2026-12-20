// Yiddish dates. Most phones do not know how to write them, so they are spelled out here.
const DAYS = { Sun: 'זונטיק', Mon: 'מאָנטיק', Tue: 'דינסטיק', Wed: 'מיטוואָך', Thu: 'דאָנערשטיק', Fri: 'פֿרײַטיק', Sat: 'שבת' };
const MONTHS = ['יאַנואַר', 'פֿעברואַר', 'מערץ', 'אַפּריל', 'מײַ', 'יוני', 'יולי', 'אויגוסט', 'סעפּטעמבער', 'אָקטאָבער', 'נאָוועמבער', 'דעצעמבער'];
export function yiddishDate(date, short, timeZone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short', day: 'numeric', month: 'numeric' }).formatToParts(date).map((x) => [x.type, x.value]));
  const day = Number(p.day);
  return short ? `${DAYS[p.weekday]}, ${day}.${p.month}` : `${DAYS[p.weekday]}, ${day}${day < 20 ? 'טן' : 'סטן'} ${MONTHS[p.month - 1]}`;
}
