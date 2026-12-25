// Project-wide settings. Change the brand, schedule and sources here only.
export const config = {
  brand: { he: 'כ״ד', latin: 'Kaf-Dalet' },
  // Sunday on which chapter 1 of Genesis opens the cycle (Sun–Thu, one chapter a day).
  cycleStart: '2026-12-20',
  timeZone: 'Asia/Jerusalem',
  languages: ['he', 'yi', 'en', 'fr', 'es', 'ru', 'de'],
  defaultLanguage: 'he',
  version: '1.0.1',
  blessingsDraft: false, // true shows readers that a rabbi has not yet checked the blessings
  legalDraft: false, // true shows a "draft" line on the legal pages
  // While testing is true the app shows Google's sample ads, so nobody taps a real one by mistake.
  // Only the release build turns it off (LIVE_ADS=true in codemagic.yaml).
  ads: { enabled: true, testing: true, banner: { ios: 'ca-app-pub-5862967646722743/7337748040', android: 'ca-app-pub-5862967646722743/6658783701' } },
  liveSite: 'https://rosenblattroei-droid.github.io/kaf-dalet-play/', // links in shared messages open here
  appStoreId: '6849784187',
  androidPackage: 'com.rrproductions.kafdalet',
  leaderboard: 'kafdalet.chapters',
  // The monthly subscription without ads. The same id in both stores; plan is the base plan's id in Google Play.
  noAds: { product: 'com.rrproductions.kafdalet.noads.monthly', plan: 'monthly' },
  contactEmail: 'rrproductions.studio@outlook.com',
};
