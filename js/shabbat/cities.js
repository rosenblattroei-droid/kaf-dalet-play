// Places to choose from. candle: the local custom, minutes before sunset, 20 is common in Israel, 18 abroad; some cities light earlier.
const IL = 'Asia/Jerusalem';
const c = (id, he, en, lat, lon, tz = IL, candle = tz === IL ? 20 : 18) => ({ id, name: { he, en }, lat, lon, tz, candle });
export const CITIES = [
  c('jerusalem', 'ירושלים', 'Jerusalem', 31.778, 35.235, IL, 40),
  c('telaviv', 'תל אביב', 'Tel Aviv', 32.08, 34.78),
  c('haifa', 'חיפה', 'Haifa', 32.8, 34.99, IL, 30),
  c('beersheva', 'באר שבע', 'Beer Sheva', 31.25, 34.79),
  c('petahtikva', 'פתח תקווה', 'Petah Tikva', 32.09, 34.89, IL, 40),
  c('bneibrak', 'בני ברק', 'Bnei Brak', 32.08, 34.83),
  c('netanya', 'נתניה', 'Netanya', 32.33, 34.86),
  c('rishon', 'ראשון לציון', 'Rishon LeZion', 31.97, 34.79),
  c('ashdod', 'אשדוד', 'Ashdod', 31.8, 34.65),
  c('modiin', 'מודיעין', 'Modiin', 31.9, 35.01),
  c('beitshemesh', 'בית שמש', 'Beit Shemesh', 31.75, 34.99, IL, 30),
  c('tiberias', 'טבריה', 'Tiberias', 32.79, 35.53, IL, 30),
  c('safed', 'צפת', 'Safed', 32.965, 35.497, IL, 30),
  c('eilat', 'אילת', 'Eilat', 29.557, 34.95, IL, 30),
  c('newyork', 'ניו יורק', 'New York', 40.71, -74.01, 'America/New_York'),
  c('losangeles', 'לוס אנג׳לס', 'Los Angeles', 34.05, -118.24, 'America/Los_Angeles'),
  c('miami', 'מיאמי', 'Miami', 25.76, -80.19, 'America/New_York'),
  c('chicago', 'שיקגו', 'Chicago', 41.88, -87.63, 'America/Chicago'),
  c('toronto', 'טורונטו', 'Toronto', 43.65, -79.38, 'America/Toronto'),
  c('montreal', 'מונטריאול', 'Montreal', 45.5, -73.57, 'America/Toronto'),
  c('mexico', 'מקסיקו סיטי', 'Mexico City', 19.43, -99.13, 'America/Mexico_City'),
  c('buenosaires', 'בואנוס איירס', 'Buenos Aires', -34.6, -58.38, 'America/Argentina/Buenos_Aires'),
  c('saopaulo', 'סאו פאולו', 'São Paulo', -23.55, -46.63, 'America/Sao_Paulo'),
  c('london', 'לונדון', 'London', 51.51, -0.13, 'Europe/London'),
  c('manchester', 'מנצ׳סטר', 'Manchester', 53.48, -2.24, 'Europe/London'),
  c('paris', 'פריז', 'Paris', 48.86, 2.35, 'Europe/Paris'),
  c('marseille', 'מרסיי', 'Marseille', 43.3, 5.37, 'Europe/Paris'),
  c('madrid', 'מדריד', 'Madrid', 40.42, -3.7, 'Europe/Madrid'),
  c('rome', 'רומא', 'Rome', 41.9, 12.5, 'Europe/Rome'),
  c('antwerp', 'אנטוורפן', 'Antwerp', 51.22, 4.4, 'Europe/Brussels'),
  c('berlin', 'ברלין', 'Berlin', 52.52, 13.4, 'Europe/Berlin'),
  c('zurich', 'ציריך', 'Zurich', 47.37, 8.54, 'Europe/Zurich'),
  c('vienna', 'וינה', 'Vienna', 48.21, 16.37, 'Europe/Vienna'),
  c('budapest', 'בודפשט', 'Budapest', 47.5, 19.04, 'Europe/Budapest'),
  c('kyiv', 'קייב', 'Kyiv', 50.45, 30.52, 'Europe/Kiev'),
  c('moscow', 'מוסקבה', 'Moscow', 55.75, 37.62, 'Europe/Moscow'),
  c('johannesburg', 'יוהנסבורג', 'Johannesburg', -26.2, 28.05, 'Africa/Johannesburg'),
  c('melbourne', 'מלבורן', 'Melbourne', -37.81, 144.96, 'Australia/Melbourne'),
  c('sydney', 'סידני', 'Sydney', -33.87, 151.21, 'Australia/Sydney'),
];
export const cityById = (id) => CITIES.find((x) => x.id === id);

const RAD = Math.PI / 180;
const km = (a, b) => 6371 * Math.acos(Math.min(1, Math.sin(a.lat * RAD) * Math.sin(b.lat * RAD) + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.cos((a.lon - b.lon) * RAD)));
/** The closest listed city and its distance, for a name and for the local custom. */
export function nearest(point) {
  return CITIES.map((city) => ({ city, km: km(point, city) })).sort((a, b) => a.km - b.km)[0];
}
