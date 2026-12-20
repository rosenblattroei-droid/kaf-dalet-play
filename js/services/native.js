// The bridge to the phone. On the web every call here is simply skipped.
export const isNative = () => !!globalThis.Capacitor?.isNativePlatform?.();
let loading;
/** The bundled plugins, or null on the web. */
export const plugins = () => (isNative() ? (loading ??= import('../../vendor/native.js').catch((e) => { console.warn('Plugins unavailable', e); return null; })) : Promise.resolve(null));
