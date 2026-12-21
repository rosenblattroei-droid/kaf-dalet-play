// Foods that are never kosher, whoever made them. A blessing is not said over forbidden food.
// he, en, other names. Only clear-cut cases: anything that depends on who made it is left out.
const LIST = `חזיר|Pork|בייקון,בשר חזיר,נקניק חזיר,פרושוטו,חזיר מעושן,ham,bacon,prosciutto,pig
שרימפס|Shrimp|חסילונים,פרונז,prawns,prawn,שרימפ
לובסטר|Lobster|סרטן ים,לנגוסטינו,langoustine
סרטן|Crab|סרטנים,crabs
קלמרי|Calamari|דיונון,squid
תמנון|Octopus|
צדפות|Clams|צדפה,מולים,מול,mussels,oysters,oyster,צדפות סן ז׳אק,scallops,scallop
שפמנון|Catfish|
צלופח|Eel|אונגי,unagi
כריש|Shark|
ארנבת|Rabbit|ארנב
בשר סוס|Horse meat|horse
צפרדע|Frog legs|רגלי צפרדע,frog
חלזונות|Snails|אסקרגו,escargot`;
export const NOT_KOSHER = LIST.split('\n').map((l) => { const [he, en, more] = l.split('|'); return { he, en, more: more ? more.split(',') : [], forbidden: true }; });
export const NOT_KOSHER_NOTE = { he: 'לפי ההלכה זה מאכל לא כשר, ולכן לא מברכים עליו.', en: 'By Jewish law this food is not kosher, so no blessing is said over it.' };
