// What to say over each food. One line per food:
// Hebrew | English | before | after | other names to find it by | note (key into NOTES)
// before: hamotzi mezonot gefen etz adama shehakol · after: mazon grain wine fruit nefashot
const TABLE = `
לחם|Bread|hamotzi|mazon|פת,פרוסה,לחם מלא,שיפון,כוסמין|
חלה|Challah|hamotzi|mazon|חלת שבת|sweet
פיתה|Pita|hamotzi|mazon|לאפה,עיראקית,טאבון,קובנה|
לחמנייה|Roll|hamotzi|mazon|לחמניה,באגט,ג׳בטה,בייגל,המבורגר בלחמנייה|sweet
כריך|Sandwich|hamotzi|mazon|סנדוויץ׳,סנדביץ,טוסט,שווארמה בפיתה,סביח|
מצה|Matzah|hamotzi|mazon|מצות|matzah
מלאווח|Malawach|mezonot|grain|מלווח,ג׳חנון|yemen
פיצה|Pizza|mezonot|grain|משולש פיצה|pizza
בורקס|Burekas|mezonot|grain|בורקסים,מאפה גבינה,סמבוסק|meal
עוגה|Cake|mezonot|grain|עוגת שוקולד,עוגת גבינה,טורט,עוגת שמרים,מאפינס,קאפקייק|meal
עוגיות|Cookies|mezonot|grain|ביסקוויט,ביסקוויטים,עוגיה|meal
קרואסון|Croissant|mezonot|grain|רוגלך,שבלול,דניש|meal
סופגנייה|Doughnut|mezonot|grain|סופגניה,סופגניות,דונאט|
קרקרים|Crackers|mezonot|grain|קרקר,פתית,פתיות|meal
בייגלה|Pretzels|mezonot|grain|ביגלה,מקלות מלוחים|meal
ופלים|Wafers|mezonot|grain|ופל,בפלה,וופל בלגי|
פנקייק|Pancakes|mezonot|grain|קרפ,בלינצ׳ס,חביתיות|
פסטה|Pasta|mezonot|grain|מקרוני,ספגטי,אטריות,לזניה,ניוקי,רביולי,נודלס|
קוסקוס|Couscous|mezonot|grain|בורגול,פתיתים,פתיתים אפויים|
קוגל אטריות|Noodle kugel|mezonot|grain|קוגל ירושלמי|
קובה|Kubbeh|mezonot|grain|קובה סולת,קציצות קובה,כופתאות,קניידלך|
אורז|Rice|mezonot|nefashot|אורז לבן,אורז מלא,סושי,ריזוטו|rice
דייסת שיבולת שועל|Oatmeal|mezonot|grain|קוואקר,דייסה,סולת,דייסת סולת|
גרנולה|Granola|adama|nefashot|מוזלי,חטיף גרנולה|granola
קורנפלקס|Corn flakes|shehakol|nefashot|דגני בוקר,קורנפלקס תירס|cornflakes
צ׳יריוס|Wheat and oat cereal|mezonot|grain|דגני בוקר מחיטה,כריות,ברנפלקס,שוגי חיטה|label
פריכיות אורז|Rice cakes|mezonot|nefashot|פריכית,פצפוצי אורז|disputed
קינואה|Quinoa|adama|nefashot|כוסמת,דוחן|disputed
שניצל|Schnitzel|shehakol|nefashot|שניצל עוף,נאגטס|coating
יין|Wine|gefen|wine|יין אדום,יין לבן,שמפניה|
מיץ ענבים|Grape juice|gefen|wine|תירוש|
ענבים|Grapes|etz|fruit|ענב,צימוקים,צימוק|
תאנים|Figs|etz|fruit|תאנה,דבלים|insects
רימון|Pomegranate|etz|fruit|רימונים,גרגרי רימון|
זיתים|Olives|etz|fruit|זית,זיתים ירוקים,זיתים שחורים|
תמרים|Dates|etz|fruit|תמר,מג׳הול|
תפוח|Apple|etz|nefashot|תפוחים,תפוח עץ|
אגס|Pear|etz|nefashot|אגסים|
תפוז|Orange|etz|nefashot|תפוזים,קלמנטינה,מנדרינה,פומלית,פומלה,אשכולית,לימון מתוק|
אפרסק|Peach|etz|nefashot|נקטרינה,אפרסקים|
שזיף|Plum|etz|nefashot|שזיפים,שזיפים מיובשים|
משמש|Apricot|etz|nefashot|מישמש,משמשים|
דובדבן|Cherry|etz|nefashot|דובדבנים|
מנגו|Mango|etz|nefashot||
ליצ׳י|Lychee|etz|nefashot||
אבוקדו|Avocado|etz|nefashot|אבוקדו מרוח|
אפרסמון|Persimmon|etz|nefashot||
קיווי|Kiwi|etz|nefashot||
גויאבה|Guava|etz|nefashot|גוייבה,פיג׳ויה|
שסק|Loquat|etz|nefashot||
סברס|Prickly pear|etz|nefashot|צבר|
תות עץ|Mulberry|etz|nefashot||insects
אוכמניות|Blueberries|etz|nefashot|פטל,חמוציות,אוכמנית|berries
פסיפלורה|Passion fruit|etz|nefashot|שעונית|disputed
פפאיה|Papaya|adama|nefashot||disputed
אגוזי מלך|Walnuts|etz|nefashot|אגוז,אגוזים,פקאן,אגוזי לוז,מקדמיה,אגוזי ברזיל|
שקדים|Almonds|etz|nefashot|שקד|
קשיו|Cashews|etz|nefashot|קאשיו,פיסטוק,פיסטוקים,צנוברים|
קוקוס|Coconut|etz|nefashot||
ערמונים|Chestnuts|etz|nefashot|ערמון|
פירות יבשים|Dried fruit|etz|nefashot|תפוחים מיובשים|dried
בננה|Banana|adama|nefashot|בננות|
אננס|Pineapple|adama|nefashot||
אבטיח|Watermelon|adama|nefashot||
מלון|Melon|adama|nefashot||
תות שדה|Strawberry|adama|nefashot|תות,תותים|insects
מלפפון|Cucumber|adama|nefashot|מלפפונים,מלפפון חמוץ,חמוצים|
עגבנייה|Tomato|adama|nefashot|עגבניה,עגבניות,שרי|
פלפל|Pepper|adama|nefashot|גמבה,פלפלים|
גזר|Carrot|adama|nefashot||
חסה|Lettuce|adama|nefashot|כרוב,תרד,רוקט,עלים ירוקים|insects
סלט ירקות|Vegetable salad|adama|nefashot|סלט,סלט ישראלי|
בצל|Onion|shehakol|nefashot|שום,בצל חי|onion
תפוח אדמה|Potato|adama|nefashot|תפוחי אדמה,פירה,בטטה,תפוד|
צ׳יפס|Chips and fries|adama|nefashot|ציפס,תפוצ׳יפס,תפוציפס|
לביבות|Potato latkes|adama|nefashot|לאטקעס,לביבה,קוגל תפוחי אדמה|mashed
תירס|Corn|adama|nefashot|קלח תירס|
פופקורן|Popcorn|adama|nefashot||
קטניות מבושלות|Cooked beans|adama|nefashot|שעועית,עדשים,אפונה,פול,גרגרי חומוס,אדממה|
חצילים|Eggplant|adama|nefashot|חציל,קישוא,קישואים,דלעת,ברוקולי,כרובית,סלק|
בוטנים|Peanuts|adama|nefashot|בוטן|
גרעינים|Seeds|adama|nefashot|גרעיני חמנייה,גרעינים שחורים,גרעיני דלעת,פיצוחים|
חומוס|Hummus spread|shehakol|nefashot|חומוס מרוח,ממרח חומוס|mashed
פלאפל|Falafel balls|adama|nefashot|כדורי פלאפל|disputed
חמאת בוטנים|Peanut butter|shehakol|nefashot||mashed
טחינה|Tahini|shehakol|nefashot|חלבה|
פטריות|Mushrooms|shehakol|nefashot|פטרייה|
לב דקל|Hearts of palm|adama|nefashot|לבבות דקל|disputed
בשר|Meat|shehakol|nefashot|סטייק,המבורגר,קציצות,נקניק,נקניקייה,קבב,אסאדו,שווארמה|
עוף|Chicken|shehakol|nefashot|הודו,פרגית,כבד|
דגים|Fish|shehakol|nefashot|דג,טונה,סלמון,דג מלוח,גפילטע פיש|
ביצה|Egg|shehakol|nefashot|ביצים,חביתה,שקשוקה,ביצה קשה|
גבינה|Cheese|shehakol|nefashot|קוטג׳,גבינה צהובה,לבנה|
יוגורט|Yoghurt|shehakol|nefashot|מעדן,מילקי,שמנת|
חלב|Milk|shehakol|nefashot|שוקו,משקה סויה,משקה שקדים|drink
טופו|Tofu|shehakol|nefashot|סויה|
מרק עוף|Chicken soup|shehakol|nefashot|מרק צח|soup
מרק ירקות|Vegetable soup|adama|nefashot|מרק עדשים,מרק אפונה|soup
צ׳ולנט|Cholent|mezonot|grain|חמין,טשולנט|cholent
גלידה|Ice cream|shehakol|nefashot|ארטיק,קרטיב,סורבה|cone
שוקולד|Chocolate|shehakol|nefashot|פרלין,ממרח שוקולד|
סוכריות|Candy|shehakol|nefashot|סוכריה,סוכר,ג׳לי,גומי,מרשמלו,מסטיק|
דבש|Honey|shehakol|nefashot|ריבת חלב,סילאן|
במבה|Bamba|shehakol|nefashot|חטיף תירס,צ׳יטוס,דוריטוס,אפרופו|label
ביסלי|Bissli|mezonot|grain|חטיף חיטה|
רסק תפוחים|Apple sauce|shehakol|nefashot|מחית פרי,ריבה,קומפוט מרוסק|mashed
מים|Water|shehakol|nefashot|סודה|drink
קפה|Coffee|shehakol|nefashot|אספרסו,קפה קר,קפה שחור|drink
תה|Tea|shehakol|nefashot|חליטה|drink
מיץ|Juice|shehakol|nefashot|מיץ תפוזים,מיץ תפוחים,מיץ גזר,לימונדה|drink
משקה קל|Soft drink|shehakol|nefashot|קולה,ספרייט,מוגז|drink
בירה|Beer|shehakol|nefashot|וודקה,ויסקי,ערק,ליקר|drink
שייק פירות|Fruit smoothie|shehakol|nefashot|שייק,סמוזי|drink`;

export const NOTES = {
  sweet: { he: 'בלחמנייה או חלה שטעמן מתוק בגלל סוכר, דבש או מיץ: לעדות המזרח מזונות, ובאשכנז המוציא, אלא אם רוב הנוזלים הם מיץ ולא מים.', en: 'If the dough tastes sweet: Edot HaMizrach say mezonot; Ashkenazim say hamotzi unless most of the liquid is juice rather than water.' },
  matzah: { he: 'מחוץ לפסח הרבה מעדות המזרח מברכים עליה מזונות. באשכנז המוציא כל השנה.', en: 'Outside Passover many of Edot HaMizrach say mezonot. Ashkenazim say hamotzi all year.' },
  yemen: { he: 'יש דעות שונות, והברכה תלויה גם בכמות ובדרך ההכנה.', en: 'Opinions differ, and it also depends on the amount and the way it is made.' },
  pizza: { he: 'תלוי בבצק: אם נילוש במים, לדעת רבים המוציא. אם נילוש בחלב או במיץ ומרגישים את הטעם, מזונות. בסעודה שלמה: המוציא.', en: 'It depends on the dough: made with water, many say hamotzi; made with milk or juice that can be tasted, mezonot. As a full meal: hamotzi.' },
  meal: { he: 'מי שאוכל כמות של סעודה, בערך 216 גרם ומעלה, נוטל ידיים ומברך המוציא. יש שיעורים נוספים.', en: 'For a meal-sized amount, about 216 g or more, wash and say hamotzi. Other measures exist.' },
  rice: { he: 'לפני אורז מברכים מזונות, אבל אחריו בורא נפשות ולא על המחיה.', en: 'Mezonot before, but borei nefashot after, not al hamichya.' },
  granola: { he: 'כשהשיבולת אפויה ושלמה. אם השיבולת בושלה או אודתה לפני האפייה, יש אומרים מזונות. כדאי לבדוק על האריזה.', en: 'When the oats are whole and baked. If they were cooked or steamed first, some say mezonot. Check the package.' },
  cornflakes: { he: 'ברוב המותגים בארץ התירס נטחן. אם הפתיתים עשויים מגרעיני תירס שלמים שנמעכו: האדמה.', en: 'In most brands the corn is ground. If the flakes are pressed from whole kernels: haadama.' },
  label: { he: 'תלוי ברכיבים: קמח חיטה או שיבולת שועל מזונות, קמח תירס שהכל.', en: 'It depends on the ingredients: wheat or oat flour is mezonot, corn flour is shehakol.' },
  disputed: { he: 'יש בזה מחלוקת, ולכן כדאי לשאול את הרב שלך. כאן מופיע מנהג נפוץ.', en: 'Opinions differ, so ask your rabbi. This is one common practice.' },
  coating: { he: 'אם הציפוי עבה ונותן טעם של ממש, יש אומרים מזונות. יש בזה מחלוקת.', en: 'If the coating is thick and adds real taste, some say mezonot. Opinions differ.' },
  insects: { he: 'לפני האכילה צריך לבדוק או לנקות מחרקים.', en: 'Check or clean for insects before eating.' },
  berries: { he: 'פטל וחמוציות גדלים על שיחים, ויש מי שמברך עליהם האדמה.', en: 'Raspberries and cranberries grow on bushes, and some say haadama.' },
  dried: { he: 'כמו הפרי הטרי. על צימוקים, תמרים ותאנים יבשים מברכים אחר כך מעין שלוש.', en: 'The same as the fresh fruit. After raisins, dates and dried figs say the three-in-one blessing.' },
  onion: { he: 'בצל ושום חיים שלא רגילים לאכול לבדם: שהכל. מבושלים או מטוגנים: האדמה.', en: 'Raw onion and garlic, not usually eaten alone: shehakol. Cooked or fried: haadama.' },
  mashed: { he: 'כשהמאכל טחון לגמרי ולא ניכר מה היה, שהכל. כשהוא עדיין ניכר, כמו הברכה של המאכל המקורי. יש בזה מחלוקת.', en: 'When ground until unrecognizable: shehakol. When still recognizable: as for the original food. Opinions differ.' },
  drink: { he: 'ברכה אחרונה רק אם שתו רביעית, כ־86 מ״ל, ברצף. על משקה חם שלוגמים לאט לרוב לא מברכים אחר כך.', en: 'After-blessing only for a revi’it, about 86 ml, drunk without a break; usually none after a hot drink sipped slowly.' },
  soup: { he: 'אם יש במרק אטריות, שקדי מרק או קניידלך, מברכים עליהם מזונות.', en: 'If there are noodles, croutons or matzah balls in it, say mezonot on those.' },
  cholent: { he: 'כשיש בו גריסי חיטה או שעורה. בלי דגנים: לפי העיקר, תפוח אדמה ושעועית האדמה, ובשר שהכל.', en: 'When it has wheat or barley. Without grain, go by the main part: potato and beans haadama, meat shehakol.' },
  cone: { he: 'אם אוכלים את הגביע כי הוא טעים, מברכים עליו גם מזונות.', en: 'If you also eat the cone for its taste, say mezonot on it as well.' },
};

/** A different first blessing for one tradition. */
const BY_NUSACH = { מצה: { m: ['mezonot', 'grain'] } };

export const FOODS = TABLE.trim().split('\n').map((line) => {
  const [he, en, before, after, more, note] = line.split('|');
  return { he, en, before, after, more: more ? more.split(',') : [], note: note || null };
});
/** Which page holds each after-blessing, and what to tick there. */
export const AFTER = { mazon: ['mazon'], grain: ['shalosh', 'grain'], wine: ['shalosh', 'wine'], fruit: ['shalosh', 'fruit'], nefashot: ['nefashot'] };
export function blessingsFor(food, nusach) { const own = BY_NUSACH[food.he]?.[nusach]; return own ? { before: own[0], after: own[1] } : food; }
