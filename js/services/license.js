// Which editions may be shown in an app that earns money. Anything unclear is treated as not allowed.
const ALLOWED = new Set(['public domain', 'pd', 'cc0', 'cc-by', 'cc-by-sa']);
export const isAllowed = (license) => ALLOWED.has(String(license ?? '').trim().toLowerCase().replace(/\s+\d\.\d$/, ''));
const filled = (text) => (Array.isArray(text) ? text.flat(Infinity).some(Boolean) : !!text);

/** The best permitted edition in one language. read picks the part that is needed from an edition's text. */
export function pickEdition(versions, lang, read = (v) => v.text) {
  const all = (versions ?? []).filter((v) => (v.actualLanguage ?? v.language) === lang && filled(read(v)));
  const best = all.filter((v) => isAllowed(v.license)).sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0))[0] ?? null;
  return { edition: best, restricted: !best && all.length > 0 };
}
