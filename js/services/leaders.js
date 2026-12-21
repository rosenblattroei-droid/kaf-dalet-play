// Reading leaderboard through Apple Game Center. Off until the reader joins; only then is
// the number of chapters read sent to Apple, under the reader's own Game Center name.
import { plugins, isNative } from './native.js';
import { settings, onChange, load } from './store.js';
import { config } from '../config.js';

const board = () => config.leaderboard;
const isApple = () => isNative() && globalThis.Capacitor?.getPlatform?.() === 'ios';

/** Whether the leaderboard can be offered here (the iPhone app for now). */
export const leadersAvailable = () => isApple() && !!board();
export const leadersJoined = () => leadersAvailable() && !!settings.get().leaderboard;

async function center() { const p = await plugins(); return p?.GameCenter ?? null; }

async function report() {
  if (!leadersJoined()) return;
  const gc = await center(); if (!gc) return;
  const { signedIn } = await gc.signIn();
  if (signedIn) await gc.submitScore({ leaderboard: board(), score: load('read', []).length });
}

/** Signs in to Game Center and sends the current count. Returns false if the reader isn't signed in. */
export async function joinLeaders() {
  const gc = await center(); if (!gc) return false;
  const { signedIn } = await gc.signIn();
  if (!signedIn) return false;
  settings.quiet({ leaderboard: true });
  await report();
  return true;
}

/** Stops sending. What Apple already shows is managed in the device's Game Center settings. */
export const leaveLeaders = () => settings.quiet({ leaderboard: false });

export async function openLeaders() { const gc = await center(); await gc?.showLeaderboard({ leaderboard: board() }); }

/** Keeps the score current while the reader is joined. */
export function watchLeaders() {
  if (!leadersAvailable()) return;
  let timer;
  onChange((key) => { if (key === 'read') { clearTimeout(timer); timer = setTimeout(() => report().catch((e) => console.warn('Leaderboard', e)), 3000); } });
  report().catch((e) => console.warn('Leaderboard', e));
}
