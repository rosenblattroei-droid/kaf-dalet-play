// Project-wide settings. Change the brand, schedule and sources here only.
export const config = {
  brand: { he: 'כ״ד', latin: 'Kaf-Dalet' },
  // Sunday on which chapter 1 of Genesis opens the cycle (Sun–Thu, one chapter a day).
  cycleStart: '2026-12-20',
  timeZone: 'Asia/Jerusalem',
  languages: ['he', 'yi', 'en', 'fr', 'es', 'ru', 'de'],
  defaultLanguage: 'he',
  version: '1.0.0',
  legalDraft: true, // shows a "draft" line on the legal pages until a lawyer has approved them
  ads: { enabled: true, testing: true, banner: 'ca-app-pub-3940256099942544/2435281174' }, // Google's public test unit; replace both before release
  removeAdsProduct: 'com.rrproductions.kafdalet.removeads',
  contactEmail: 'rrproductions.studio@outlook.com',
  liveSite: 'https://rosenblattroei-droid.github.io/kaf-dalet-play/',
  sefariaApi: 'https://www.sefaria.org/api',
  sefariaSite: 'https://www.sefaria.org',
  requestTimeoutMs: 30000,
};
