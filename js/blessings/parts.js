// Shared openings, so every blessing starts with exactly the same words.
export const BARUCH = 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם';
export const MITZVA = `${BARUCH}, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ`;
export const END = 'בָּרוּךְ אַתָּה יְיָ';

/* Text format:
   \n               new paragraph
   [[shabbat|...]]  shown only when that day or food is switched on; [[a,b|...]] for either
   {shabbat:...}    the same, inside a longer passage
   %day%            the name of the festival that is switched on
   <<psalms 126 1-6>>  verses taken from the Tanakh in this app
   A text is a string, or { a, s, m } for Ashkenaz, Sefard and Edot HaMizrach; a missing one falls back to `a`. */
