// When the sun reaches a given height in the evening. Standard solar position formulas (NOAA), at sea level.
const RAD = Math.PI / 180;
const DAY = 86400000;
const J2000 = Date.UTC(2000, 0, 1, 12);

function sun(ms) {
  const T = (ms - J2000) / DAY / 36525;
  const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = (357.52911 + T * (35999.05029 - T * 0.0001537)) * RAD;
  const e = 0.016708634 - T * 0.000042037;
  const C = Math.sin(M) * (1.914602 - T * 0.004817) + Math.sin(2 * M) * 0.019993 + Math.sin(3 * M) * 0.000289;
  const node = (125.04 - 1934.136 * T) * RAD;
  const seen = (L + C - 0.00569 - 0.00478 * Math.sin(node)) * RAD;
  const tilt = (23.439291 - 0.0130042 * T + 0.00256 * Math.cos(node)) * RAD;
  const y = Math.tan(tilt / 2) ** 2; const l = L * RAD;
  const equation = 4 / RAD * (y * Math.sin(2 * l) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * l) - y * y / 2 * Math.sin(4 * l) - 1.25 * e * e * Math.sin(2 * M));
  return { declination: Math.asin(Math.sin(tilt) * Math.sin(seen)), equation };
}

/** The evening moment, as a Date, at which the sun stands `height` degrees over the horizon; null where that never happens. */
export function evening(iso, lat, lon, height) {
  const midnight = Date.parse(`${iso}T00:00:00Z`); let at = midnight + (1080 - 4 * lon) * 60000;
  for (let k = 0; k < 3; k++) {
    const { declination, equation } = sun(at);
    const cos = (Math.sin(height * RAD) - Math.sin(lat * RAD) * Math.sin(declination)) / (Math.cos(lat * RAD) * Math.cos(declination));
    if (Math.abs(cos) > 1) return null;
    at = midnight + (720 - 4 * lon - equation + 4 * Math.acos(cos) / RAD) * 60000;
  }
  return new Date(at);
}
export const sunset = (iso, lat, lon) => evening(iso, lat, lon, -0.833);
