// The events as a standard calendar file (RFC 5545), which every calendar app can open.
import { shift } from '../shabbat/times.js';
const compact = (iso) => iso.replaceAll('-', '');
const escape = (s) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
/** Lines may be at most 75 bytes long; longer ones continue on the next line after a space. */
function fold(line) {
  const size = (c) => new TextEncoder().encode(c).length; let out = ''; let used = 0;
  for (const c of line) { if (used + size(c) > 74) { out += '\r\n '; used = 1; } out += c; used += size(c); }
  return out;
}
/** items: [{ id, from, to, title, notes }], whole days, both ends included. */
export function toIcs(items, name, stamp = new Date()) {
  const now = `${stamp.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  const event = (e) => ['BEGIN:VEVENT', `UID:${e.id}-${e.from}@kaf-dalet`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${compact(e.from)}`, `DTEND;VALUE=DATE:${compact(shift(e.to, 1))}`,
    `SUMMARY:${escape(e.title)}`, `DESCRIPTION:${escape(e.notes)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'];
  return `${['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RR Productions//Kaf-Dalet//HE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${escape(name)}`, ...items.flatMap(event), 'END:VCALENDAR'].map(fold).join('\r\n')}\r\n`;
}
