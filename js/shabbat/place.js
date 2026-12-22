// Whose Shabbat times to show: the phone's position if the reader asked for it, a chosen city, or a city in the same time zone.
// The position is rounded to about a kilometre, kept on the device and never sent anywhere.
import { settings } from '../services/store.js';
import { isNative, plugins } from '../services/native.js';
import { CITIES, cityById, nearest } from './cities.js';

const deviceZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const NEAR = 15; // km: close enough to be called by the city's name and to follow its custom

export function currentPlace() {
  const { place, candle } = settings.get(); let found;
  if (place && typeof place === 'object') {
    const close = nearest(place); const same = close.km <= NEAR;
    found = { id: 'here', name: same ? close.city.name : null, lat: place.lat, lon: place.lon, tz: same ? close.city.tz : deviceZone(), candle: same ? close.city.candle : deviceZone() === 'Asia/Jerusalem' ? 30 : 18 };
  } else found = { ...(cityById(place) ?? CITIES.find((c) => c.tz === deviceZone()) ?? CITIES[0]), guessed: !cityById(place) };
  return { ...found, custom: found.candle, candle: candle || found.candle };
}
export const chooseCity = (id) => settings.set({ place: id, candle: 0 });
export const chooseCandle = (minutes) => settings.set({ candle: minutes });

const browserPosition = (options) => new Promise((ok, no) => { if (!navigator.geolocation) no(new Error('No geolocation')); else navigator.geolocation.getCurrentPosition(ok, no, options); });
/** Asks the device where it is. Throws if the reader or the device says no. */
export async function useMyLocation() {
  const options = { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 };
  const native = isNative() ? (await plugins())?.Geolocation : null;
  const { coords } = await (native ? native.getCurrentPosition(options) : browserPosition(options));
  const round = (x) => Math.round(x * 100) / 100;
  settings.set({ place: { lat: round(coords.latitude), lon: round(coords.longitude) }, candle: 0 });
}
