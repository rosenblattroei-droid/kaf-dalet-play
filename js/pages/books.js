import { h, icon } from '../ui/dom.js';
import { allBooks } from '../services/tanakh.js';
import { readChapters, onChange } from '../services/store.js';
import { t, bookName, chapterLabel } from '../i18n/index.js';
import { link } from '../router.js';

/** One book: its progress, and its chapters as links or, in marking mode, as tick boxes. */
function bookRow(book, view) {
  const summary = h('summary'); const body = h('div.book-body'); const row = h('details.book', { name: 'book' }, summary, body);
  function draw() {
    const read = readChapters.all(); const all = book.verses.map((_, i) => book.start + i); const done = all.filter((i) => read.has(i)).length;
    summary.replaceChildren(h('span', bookName(book)), h('span.count', { 'aria-label': t('progressBook', `${done} / ${all.length}`) }, done === all.length ? icon('check') : null, done ? `${done} / ${all.length}` : String(all.length)));
    row.style.setProperty('--done', done / all.length); row.hidden = view.unread && done === all.length;
    const cells = all.flatMap((index, i) => {
      const on = read.has(index); if (view.unread && on) return [];
      const name = `${bookName(book)} ${chapterLabel(i + 1)}`; const label = [chapterLabel(i + 1), on ? icon('check') : null];
      return view.marking
        ? h('button', { type: 'button', className: on ? 'read' : '', 'aria-pressed': String(on), 'aria-label': name, onclick: () => { readChapters.toggle(index); body.querySelectorAll('.chapters > *')[i]?.focus(); } }, label)
        : h('a', { href: link(book, i + 1), className: on ? 'read' : '', 'aria-label': on ? `${name}, ${t('readDone')}` : name }, label);
    });
    body.replaceChildren(h('div.chapters', {}, cells), ...(view.marking ? [h('p.actions', {}, h('button.quiet', { type: 'button', onclick: () => readChapters.mark(all, done < all.length) }, t(done < all.length ? 'markBook' : 'clearBook')))] : []));
  }
  draw();
  return { row, draw };
}

export function bookGrid(view = {}) {
  const rows = [];
  const grid = h('div.sections', {}, ['torah', 'neviim', 'ketuvim'].map((section) => h(`section.books.${section}`, {},
    h('h3', t(section)), allBooks().filter((b) => b.section === section).map((b) => { const r = bookRow(b, view); rows.push(r); return r.row; }))));
  const off = onChange((key) => { if (key !== 'read') return; if (grid.isConnected) rows.forEach((r) => r.draw()); else off(); });
  grid.redraw = () => rows.forEach((r) => r.draw());
  return grid;
}

export function booksPage() {
  const view = { marking: false, unread: false }; const grid = bookGrid(view);
  const toggle = (key, label) => h('label.switch', {}, h('input', { id: `books-${key}`, type: 'checkbox', onchange: (e) => { view[key] = e.target.checked; grid.redraw(); } }), h('span', t(label)));
  return h('section.band.page', {}, h('h1', t('allBooks')), h('p.lead', t('booksLead')), h('div.switches', {}, toggle('marking', 'quickMark'), toggle('unread', 'onlyUnread')), grid);
}
