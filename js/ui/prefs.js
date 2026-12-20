// Accessibility preferences applied to the whole page.
import { settings } from '../services/store.js';

const CLASSES = { contrast: 'contrast', calm: 'calm', readable: 'readable', big: 'big' };
export function applyPrefs() {
  const s = settings.get();
  for (const [key, name] of Object.entries(CLASSES)) document.documentElement.classList.toggle(name, !!s[key]);
}
/** True when movement should be avoided: chosen here, or in the device's own settings. */
export const isCalm = () => settings.get().calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
export const scrollStyle = () => (isCalm() ? 'auto' : 'smooth');
