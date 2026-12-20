// The fourteen stops of the opening story. Dates before the monarchy follow tradition.
// quote: [book slug, chapter, verse, first word, number of words] taken live from the bundled text.
// page: [book slug, chapter] printed on the book's pages behind the scene.
export const EVENTS = [
  { id: 'creation', quote: ['genesis', 1, 3, 2, 3], page: ['genesis', 1], text: {
    yi: ['בראשית', 'דער אָנהייב פֿון דער געשיכטע', 'ליכט, ים און יבשה, און אַ מענטש באַשאַפֿן אין גאָטס געשטאַלט.'],
    he: ['בראשית', 'תחילת הסיפור', 'אור, ים ויבשה, ואדם שנברא בצלם.'], en: ['In the beginning', 'Where the story starts', 'Light, sea and land, and a human being made in the image of God.'],
    fr: ['Au commencement', 'Le début du récit', 'La lumière, la mer et la terre, et un être humain créé à l’image de Dieu.'], es: ['En el principio', 'Donde empieza la historia', 'Luz, mar y tierra, y un ser humano creado a imagen de Dios.'],
    ru: ['В начале', 'Начало истории', 'Свет, море и суша, и человек, созданный по образу Бога.'], de: ['Am Anfang', 'Wo die Geschichte beginnt', 'Licht, Meer und Land, und ein Mensch im Ebenbild Gottes.'] } },
  { id: 'abraham', quote: ['genesis', 12, 2, 0, 3], page: ['genesis', 12], text: {
    yi: ['לך־לך', 'די צײַט פֿון די אָבֿות', 'אַבֿרהם און שׂרה גייען אַרויס צו אַ נײַ לאַנד, און איין משפּחה ווערט דער אָנהייב פֿון אַ פֿאָלק.'],
    he: ['לך לך', 'תקופת האבות', 'אברהם ושרה יוצאים לארץ חדשה, ומשפחה אחת נעשית התחלה של עם.'], en: ['Go forth', 'The age of the patriarchs', 'Abraham and Sarah leave for a new land, and one family becomes the start of a people.'],
    fr: ['Va vers toi', 'L’époque des patriarches', 'Abraham et Sarah partent vers une terre nouvelle : une famille devient le début d’un peuple.'], es: ['Vete de tu tierra', 'La época de los patriarcas', 'Abraham y Sara parten hacia una tierra nueva, y una familia se vuelve el inicio de un pueblo.'],
    ru: ['Лех леха', 'Эпоха праотцев', 'Авраам и Сара уходят в новую землю, и одна семья становится началом народа.'], de: ['Geh hin', 'Die Zeit der Erzväter', 'Abraham und Sara ziehen in ein neues Land, und aus einer Familie beginnt ein Volk.'] } },
  { id: 'exodus', quote: ['exodus', 14, 22, 0, 5], page: ['exodus', 14], text: {
    yi: ['יציאת־מצרים', 'לויט דער מסורה, אין יאָר 2448', 'קנעכט גייען אַרויס אויף דער פֿרײַ, און דער ים שפּאַלט זיך פֿאַר זיי.'],
    he: ['יציאת מצרים', 'לפי המסורת, שנת 2448 לבריאה', 'עבדים יוצאים לחירות, והים נפתח לפניהם.'], en: ['The Exodus', 'By tradition, the year 2448', 'Slaves walk out to freedom, and the sea opens before them.'],
    fr: ['La sortie d’Égypte', 'Selon la tradition, l’an 2448', 'Des esclaves marchent vers la liberté, et la mer s’ouvre devant eux.'], es: ['La salida de Egipto', 'Según la tradición, el año 2448', 'Los esclavos salen a la libertad, y el mar se abre ante ellos.'],
    ru: ['Исход из Египта', 'По традиции, 2448 год', 'Рабы выходят на свободу, и море расступается перед ними.'], de: ['Der Auszug aus Ägypten', 'Nach der Überlieferung im Jahr 2448', 'Sklaven gehen in die Freiheit, und das Meer teilt sich vor ihnen.'] } },
  { id: 'sinai', quote: ['exodus', 19, 18, 0, 4], page: ['exodus', 20], text: {
    yi: ['מתּן־תּורה', 'זיבן וואָכן נאָך יציאת־מצרים', 'בײַם פֿוס פֿון באַרג סיני באַקומט דאָס פֿאָלק די עשׂרת־הדיברות.'],
    he: ['מתן תורה', 'שבעה שבועות אחרי היציאה', 'למרגלות הר סיני מקבל העם את עשרת הדיברות.'], en: ['The Torah at Sinai', 'Seven weeks after the Exodus', 'At the foot of Mount Sinai the people receive the Ten Commandments.'],
    fr: ['Le don de la Torah', 'Sept semaines après la sortie', 'Au pied du mont Sinaï, le peuple reçoit les Dix Commandements.'], es: ['La entrega de la Torá', 'Siete semanas después de la salida', 'Al pie del monte Sinaí, el pueblo recibe los Diez Mandamientos.'],
    ru: ['Дарование Торы', 'Через семь недель после Исхода', 'У подножия горы Синай народ получает Десять заповедей.'], de: ['Die Tora am Sinai', 'Sieben Wochen nach dem Auszug', 'Am Fuß des Sinai empfängt das Volk die Zehn Gebote.'] } },
  { id: 'land', quote: ['joshua', 1, 6, 0, 2], page: ['joshua', 6], text: {
    yi: ['אַרײַן אין ארץ־ישׂראל', 'נאָך פֿערציק יאָר אין מידבר', 'יהושע פֿירט די שבֿטים איבערן ירדן, און די מויערן פֿון יריחו פֿאַלן.'],
    he: ['הכניסה לארץ', 'אחרי ארבעים שנה במדבר', 'יהושע מוביל את השבטים אל מעבר לירדן, וחומות יריחו נופלות.'], en: ['Into the land', 'After forty years in the desert', 'Joshua leads the tribes across the Jordan, and the walls of Jericho fall.'],
    fr: ['L’entrée en terre d’Israël', 'Après quarante ans de désert', 'Josué fait passer le Jourdain aux tribus, et les murs de Jéricho tombent.'], es: ['La entrada a la tierra', 'Tras cuarenta años en el desierto', 'Josué guía a las tribus a través del Jordán, y caen los muros de Jericó.'],
    ru: ['Вступление в страну', 'После сорока лет в пустыне', 'Йеошуа переводит колена через Иордан, и стены Иерихона рушатся.'], de: ['Der Einzug ins Land', 'Nach vierzig Jahren Wüste', 'Josua führt die Stämme über den Jordan, und die Mauern von Jericho fallen.'] } },
  { id: 'david', quote: ['samuel2', 5, 7, 0, 5], page: ['samuel2', 5], text: {
    yi: ['דוד און ירושלים', 'אַרום 1000 פֿאַר דער ציווילער צײַטרעכענונג', 'דער פּאַסטעך פֿון בית־לחם ווערט אַ מלך, און ירושלים ווערט די הויפּטשטאָט.'],
    he: ['דוד וירושלים', 'בערך 1000 לפנה״ס', 'הרועה מבית לחם נעשה מלך, וירושלים נעשית בירה.'], en: ['David and Jerusalem', 'About 1000 BCE', 'The shepherd from Bethlehem becomes king, and Jerusalem his capital.'],
    fr: ['David et Jérusalem', 'Vers 1000 av. n. è.', 'Le berger de Bethléem devient roi, et Jérusalem sa capitale.'], es: ['David y Jerusalén', 'Hacia el 1000 a. e. c.', 'El pastor de Belén se convierte en rey, y Jerusalén en su capital.'],
    ru: ['Давид и Иерусалим', 'Около 1000 года до н. э.', 'Пастух из Бейт-Лехема становится царём, а Иерусалим — столицей.'], de: ['David und Jerusalem', 'Um 1000 v. d. Z.', 'Der Hirte aus Bethlehem wird König und Jerusalem seine Hauptstadt.'] } },
  { id: 'temple1', quote: ['kings1', 6, 14, 0, 4], page: ['kings1', 6], text: {
    yi: ['דער ערשטער בית־המקדש', '10טער יאָרהונדערט פֿאַר דער ציווילער צײַטרעכענונג', 'שלמה בויט אין ירושלים איין הויז פֿאַר גאַנץ ישׂראל.'],
    he: ['בית המקדש הראשון', 'המאה העשירית לפנה״ס', 'שלמה בונה בירושלים בית אחד לכל ישראל.'], en: ['The First Temple', '10th century BCE', 'In Jerusalem, Solomon builds one house for all Israel.'],
    fr: ['Le Premier Temple', 'Xe siècle av. n. è.', 'À Jérusalem, Salomon bâtit une maison pour tout Israël.'], es: ['El Primer Templo', 'Siglo X a. e. c.', 'En Jerusalén, Salomón construye una casa para todo Israel.'],
    ru: ['Первый Храм', 'X век до н. э.', 'Шломо строит в Иерусалиме один дом для всего Израиля.'], de: ['Der Erste Tempel', '10. Jahrhundert v. d. Z.', 'Salomo baut in Jerusalem ein Haus für ganz Israel.'] } },
  { id: 'babylon', quote: ['psalms', 137, 1, 0, 6], page: ['psalms', 137], text: {
    yi: ['בײַ די טײַכן פֿון בבֿל', '586 פֿאַר דער ציווילער צײַטרעכענונג', 'דער בית־המקדש ווערט חרובֿ, און דאָס פֿאָלק גייט אין גלות. אין גלות לערנט מען זיך צו געדענקען.'],
    he: ['על נהרות בבל', '586 לפנה״ס', 'המקדש נחרב והעם גולה. בגלות לומדים לזכור.'], en: ['By the rivers of Babylon', '586 BCE', 'The Temple falls and the people are exiled. In exile they learn to remember.'],
    fr: ['Aux fleuves de Babylone', '586 av. n. è.', 'Le Temple est détruit, le peuple exilé. En exil, on apprend à se souvenir.'], es: ['Junto a los ríos de Babilonia', '586 a. e. c.', 'El Templo cae y el pueblo es exiliado. En el exilio aprende a recordar.'],
    ru: ['У рек вавилонских', '586 год до н. э.', 'Храм разрушен, народ изгнан. В изгнании учатся помнить.'], de: ['An den Strömen Babels', '586 v. d. Z.', 'Der Tempel fällt, das Volk wird verbannt. Im Exil lernt es, sich zu erinnern.'] } },
  { id: 'temple2', quote: ['psalms', 126, 1, 2, 6], page: ['psalms', 126], text: {
    yi: ['שיבֿת־ציון און דער צווייטער בית־המקדש', '516 ביז 164 פֿאַר דער ציווילער צײַטרעכענונג', 'די פֿאַרטריבענע קומען צוריק און בויען פֿון ס׳נײַ. אַרום 350 יאָר שפּעטער צינדן די חשמונאָים ווידער אָן די מנורה.'],
    he: ['שיבת ציון ובית שני', '516 עד 164 לפנה״ס', 'הגולים שבים ובונים מחדש. כעבור כ־350 שנה החשמונאים מדליקים שוב את המנורה.'], en: ['Return and Second Temple', '516 to 164 BCE', 'The exiles return and rebuild. Some 350 years later the Maccabees relight the menorah.'],
    fr: ['Le retour et le Second Temple', 'De 516 à 164 av. n. è.', 'Les exilés reviennent et rebâtissent. Environ 350 ans plus tard, les Maccabées rallument la ménorah.'], es: ['El regreso y el Segundo Templo', 'Del 516 al 164 a. e. c.', 'Los exiliados vuelven y reconstruyen. Unos 350 años después, los macabeos reencienden la menorá.'],
    ru: ['Возвращение и Второй Храм', '516–164 годы до н. э.', 'Изгнанники возвращаются и строят заново. Через 350 лет Маккавеи вновь зажигают менору.'], de: ['Rückkehr und Zweiter Tempel', '516 bis 164 v. d. Z.', 'Die Verbannten kehren heim und bauen neu. Rund 350 Jahre später entzünden die Makkabäer wieder die Menora.'] } },
  { id: 'destruction', quote: ['lamentations', 1, 1, 0, 3], page: ['lamentations', 1], text: {
    yi: ['דער חורבן פֿון צווייטן בית־המקדש', 'אין יאָר 70', 'רוים פֿאַרברענט ירושלים און דעם בית־המקדש. דער כּותל־מערבֿי בלײַבט שטיין.'],
    he: ['חורבן בית שני', 'שנת 70', 'רומא שורפת את ירושלים ואת המקדש. הכותל המערבי נשאר עומד.'], en: ['The Second Temple falls', '70 CE', 'Rome burns Jerusalem and the Temple. The Western Wall is left standing.'],
    fr: ['La chute du Second Temple', 'An 70', 'Rome brûle Jérusalem et le Temple. Le Mur occidental reste debout.'], es: ['Cae el Segundo Templo', 'Año 70', 'Roma quema Jerusalén y el Templo. El Muro Occidental queda en pie.'],
    ru: ['Разрушение Второго Храма', '70 год', 'Рим сжигает Иерусалим и Храм. Западная стена остаётся стоять.'], de: ['Der Fall des Zweiten Tempels', 'Im Jahr 70', 'Rom verbrennt Jerusalem und den Tempel. Die Westmauer bleibt stehen.'] } },
  { id: 'sages', quote: ['joshua', 1, 8, 5, 4], page: ['proverbs', 3], text: {
    yi: ['די מישנה און דער תּלמוד', 'אַרום 200 ביז 500', 'חז״ל מאַכן פֿון לערנען אַ היים, וואָס מע קען מיטנעמען אומעטום.'],
    he: ['המשנה והתלמוד', 'בערך 200 עד 500', 'חז״ל הופכים את הלימוד לבית שאפשר לקחת לכל מקום.'], en: ['Mishnah and Talmud', 'About 200 to 500 CE', 'The Sages turn learning into a home that can be carried anywhere.'],
    fr: ['La Michna et le Talmud', 'Vers 200 à 500', 'Les Sages font de l’étude une maison que l’on emporte partout.'], es: ['La Mishná y el Talmud', 'Hacia 200 a 500', 'Los Sabios hacen del estudio un hogar que se lleva a todas partes.'],
    ru: ['Мишна и Талмуд', 'Около 200–500 годов', 'Мудрецы превращают учение в дом, который можно взять с собой.'], de: ['Mischna und Talmud', 'Etwa 200 bis 500', 'Die Weisen machen das Lernen zu einem Zuhause, das man überallhin mitnehmen kann.'] } },
  { id: 'exile', quote: ['psalms', 137, 5, 0, 4], page: ['psalms', 122], text: {
    yi: ['דורות אין גלות', 'פֿון תּימן ביז ווילנע, פֿון באַגדאַד ביז שפּאַניע', 'קהילות ווערן געבויט, פֿאַרטריבן און ווידער געבויט. אין 1492 ווערן די ייִדן פֿאַרטריבן פֿון שפּאַניע.'],
    he: ['דורות של גלות', 'מתימן ועד וילנה, מבגדד ועד ספרד', 'קהילות נבנות, מגורשות ונבנות שוב. ב־1492 מגורשים יהודי ספרד.'], en: ['Generations of exile', 'From Yemen to Vilna, Baghdad to Spain', 'Communities are built, driven out and built again. In 1492 the Jews are expelled from Spain.'],
    fr: ['Des générations d’exil', 'Du Yémen à Vilna, de Bagdad à l’Espagne', 'Des communautés se bâtissent, sont chassées et renaissent. En 1492, les Juifs sont expulsés d’Espagne.'], es: ['Generaciones de exilio', 'De Yemen a Vilna, de Bagdad a España', 'Las comunidades se levantan, son expulsadas y renacen. En 1492 los judíos son expulsados de España.'],
    ru: ['Поколения изгнания', 'От Йемена до Вильны, от Багдада до Испании', 'Общины строятся, изгоняются и строятся снова. В 1492 году евреев изгоняют из Испании.'], de: ['Generationen im Exil', 'Vom Jemen bis Wilna, von Bagdad bis Spanien', 'Gemeinden entstehen, werden vertrieben und entstehen neu. 1492 werden die Juden aus Spanien vertrieben.'] } },
  { id: 'shoah', quote: ['lamentations', 5, 1, 0, 4], page: null, text: {
    yi: ['דער חורבן', '1939 ביז 1945', 'זעקס מיליאָן ייִדן זענען אומגעבראַכט געוואָרן. מיר געדענקען יעדן איינעם.'],
    he: ['השואה', '1939 עד 1945', 'שישה מיליון יהודים נרצחו. זוכרים כל אחת ואחד.'], en: ['The Holocaust', '1939 to 1945', 'Six million Jews were murdered. We remember each one.'],
    fr: ['La Shoah', '1939 à 1945', 'Six millions de Juifs ont été assassinés. Nous nous souvenons de chacun.'], es: ['La Shoá', '1939 a 1945', 'Seis millones de judíos fueron asesinados. Recordamos a cada uno.'],
    ru: ['Холокост', '1939–1945', 'Шесть миллионов евреев были убиты. Мы помним каждого.'], de: ['Die Schoa', '1939 bis 1945', 'Sechs Millionen Juden wurden ermordet. Wir erinnern uns an jeden Einzelnen.'] } },
  { id: 'state', quote: ['ezekiel', 37, 14, 0, 7], page: ['ezekiel', 37], text: {
    yi: ['מדינת־ישׂראל', 'דעם 14טן מײַ 1948', 'אין ארץ־ישׂראל ווערט פּראָקלאַמירט אַ ייִדישע מדינה, און העברעיִש ווערט ווידער אַ שפּראַך פֿון יעדן טאָג.'],
    he: ['מדינת ישראל', 'ה׳ באייר תש״ח, 1948', 'מוכרזת מדינה יהודית בארץ ישראל, והעברית שוב שפת יום־יום.'], en: ['The State of Israel', '14 May 1948', 'A Jewish state is declared in the Land of Israel, and Hebrew is an everyday language again.'],
    fr: ['L’État d’Israël', '14 mai 1948', 'Un État juif est proclamé en terre d’Israël, et l’hébreu redevient une langue de tous les jours.'], es: ['El Estado de Israel', '14 de mayo de 1948', 'Se proclama un Estado judío en la Tierra de Israel, y el hebreo vuelve a ser una lengua cotidiana.'],
    ru: ['Государство Израиль', '14 мая 1948 года', 'На Земле Израиля провозглашено еврейское государство, и иврит снова — язык каждого дня.'], de: ['Der Staat Israel', '14. Mai 1948', 'Im Land Israel wird ein jüdischer Staat ausgerufen, und Hebräisch ist wieder Alltagssprache.'] } },
];
