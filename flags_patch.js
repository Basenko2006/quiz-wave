(function () {
  'use strict';
  const T = (ru, en) => ({ ru, en });
  const F = (ru, en, gru, gen, d, fk, fru, fen) => ({ n: T(ru, en), gen: T(gru, gen), d, fk, f: T(fru, fen) });
  const FLAGS = {
    ru: F('Россия', 'Russia', 'России', 'Russia', 'easy', 'transform:scaleY(-1)', 'Бело-сине-красный флаг впервые подняли на корабле «Орёл» в 1668 году.', 'First raised on the Russian ship Oryol in 1668.'),
    us: F('США', 'USA', 'США', 'the USA', 'easy', 'transform:scaleX(-1)', '50 звёзд символизируют штаты, а 13 полос — первые колонии.', '50 stars represent states and 13 stripes the original colonies.'),
    gb: F('Великобритания', 'United Kingdom', 'Великобритании', 'the UK', 'easy', 'filter:hue-rotate(150deg)', '«Юнион Джек» объединяет кресты Англии, Шотландии и Ирландии.', 'The Union Jack combines the crosses of England, Scotland and Ireland.'),
    fr: F('Франция', 'France', 'Франции', 'France', 'easy', 'transform:scaleX(-1)', 'Триколор Франции появился в 1789 году.', 'The French tricolour originated in 1789.'),
    de: F('Германия', 'Germany', 'Германии', 'Germany', 'easy', 'transform:scaleY(-1)', 'Цвета восходят к мундирам добровольцев 1813 года.', 'Colours trace back to volunteer uniforms of 1813.'),
    it: F('Италия', 'Italy', 'Италии', 'Italy', 'easy', 'transform:scaleX(-1)', 'Итальянский триколор принят в 1797 году.', 'The Italian tricolour was adopted in 1797.'),
    es: F('Испания', 'Spain', 'Испании', 'Spain', 'easy', 'transform:scaleX(-1)', 'Герб Испании расположен ближе к левому краю.', 'Spain’s coat of arms sits closer to the hoist.'),
    cn: F('Китай', 'China', 'Китая', 'China', 'easy', 'transform:scaleX(-1)', 'Крупная звезда символизирует компартию, четыре малые — классы общества.', 'The big star symbolises the Party and four small ones social classes.'),
    jp: F('Япония', 'Japan', 'Японии', 'Japan', 'easy', 'filter:hue-rotate(210deg)', 'Красный круг называется «Хиномару» — солнечный диск.', 'The red disc is called Hinomaru — circle of the sun.'),
    kr: F('Южная Корея', 'South Korea', 'Южной Кореи', 'South Korea', 'easy', 'transform:scaleY(-1)', 'В центре изображён символ Инь-Ян, а по углам — четыре триграммы.', 'Features the Taegeuk Yin-Yang symbol surrounded by four trigrams.'),
    br: F('Бразилия', 'Brazil', 'Бразилии', 'Brazil', 'easy', 'filter:hue-rotate(140deg)', '27 звёзд на сфере соответствуют штатам Бразилии.', '27 stars represent Brazil’s states and Federal District.'),
    ca: F('Канада', 'Canada', 'Канады', 'Canada', 'easy', 'filter:hue-rotate(210deg)', 'Кленовый лист стал символом флага Канады в 1965 году.', 'The maple leaf became Canada’s flag emblem in 1965.'),
    tr: F('Турция', 'Turkey', 'Турции', 'Turkey', 'easy', 'transform:scaleX(-1)', 'Полумесяц и звезда открыты в правую сторону.', 'The crescent and star open toward the right.'),
    gr: F('Греция', 'Greece', 'Греции', 'Greece', 'easy', 'transform:scaleX(-1)', 'Девять полос соответствуют слогам девиза «Свобода или смерть».', 'Nine stripes match the syllables of "Freedom or Death".'),
    ch: F('Швейцария', 'Switzerland', 'Швейцарии', 'Switzerland', 'easy', 'filter:invert(1)', 'Швейцария и Ватикан — единственные страны с квадратным флагом.', 'Switzerland and Vatican City have square flags.'),
    se: F('Швеция', 'Sweden', 'Швеции', 'Sweden', 'easy', 'transform:scaleX(-1)', 'Скандинавский крест смещён ближе к древку.', 'The Nordic cross is shifted toward the hoist.'),
    ua: F('Украина', 'Ukraine', 'Украины', 'Ukraine', 'easy', 'transform:scaleY(-1)', 'Синий и жёлтый символизируют небо и пшеничные поля.', 'Blue and yellow symbolise skies and wheat fields.'),
    by: F('Беларусь', 'Belarus', 'Беларуси', 'Belarus', 'easy', 'transform:scaleX(-1)', 'Слева расположен традиционный национальный орнамент.', 'Features a traditional woven ornament along the hoist.'),
    kz: F('Казахстан', 'Kazakhstan', 'Казахстана', 'Kazakhstan', 'easy', 'transform:scaleX(-1)', 'Под солнцем парит степной орёл — символ свободы.', 'A steppe eagle soars beneath the sun.'),
    in: F('Индия', 'India', 'Индии', 'India', 'easy', 'transform:scaleY(-1)', 'В центре расположено колесо Дхармы с 24 спицами.', 'Features the 24-spoke Ashoka Chakra in the centre.'),
    pl: F('Польша', 'Poland', 'Польши', 'Poland', 'easy', 'transform:scaleY(-1)', 'Цвета происходят от герба Польши — белого орла на красном щите.', 'Colours come from Poland’s white eagle coat of arms.'),
    nl: F('Нидерланды', 'Netherlands', 'Нидерландов', 'the Netherlands', 'easy', 'transform:scaleY(-1)', 'Старейший триколор в мире, используемый до сих пор.', 'Oldest tricolour still in continuous use.'),
    ar: F('Аргентина', 'Argentina', 'Аргентины', 'Argentina', 'mid', 'filter:hue-rotate(155deg)', '«Майское солнце» в центре имеет 32 луча.', 'The Sun of May has 32 rays.'),
    au: F('Австралия', 'Australia', 'Австралии', 'Australia', 'mid', 'transform:scaleX(-1)', 'На флаге изображено созвездие Южного Креста.', 'Features the Southern Cross constellation.'),
    mx: F('Мексика', 'Mexico', 'Мексики', 'Mexico', 'mid', 'transform:scaleX(-1)', 'На гербе орёл на кактусе держит змею.', 'The eagle devouring a serpent recalls Tenochtitlan.'),
    be: F('Бельгия', 'Belgium', 'Бельгии', 'Belgium', 'mid', 'transform:scaleX(-1)', 'Полосы идут в порядке: чёрный, жёлтый, красный.', 'Stripes run black, yellow, red.'),
    at: F('Австрия', 'Austria', 'Австрии', 'Austria', 'mid', 'filter:hue-rotate(200deg)', 'Один из старейших флагов мира (известен с 1230 года).', 'One of the oldest national banners, dating to 1230.'),
    pt: F('Португалия', 'Portugal', 'Португалии', 'Portugal', 'mid', 'transform:scaleX(-1)', 'На стыке зелёной и красной полос изображена армиллярная сфера.', 'Features an armillary sphere on the border of green and red.'),
    no: F('Норвегия', 'Norway', 'Норвегии', 'Norway', 'mid', 'transform:scaleX(-1)', 'Внутри флага Норвегии спрятаны цвета ещё 6 флагов.', 'Contains the designs of six other flags.'),
    fi: F('Финляндия', 'Finland', 'Финляндии', 'Finland', 'mid', 'transform:scaleX(-1)', 'Синий крест символизирует озёра, белый — снег.', 'Blue stands for lakes and white for snow.'),
    dk: F('Дания', 'Denmark', 'Дании', 'Denmark', 'mid', 'transform:scaleX(-1)', 'Даннеброг — старейший непрерывно используемый флаг.', 'Dannebrog is the oldest continuously used flag.'),
    ie: F('Ирландия', 'Ireland', 'Ирландии', 'Ireland', 'mid', 'transform:scaleX(-1)', 'Зелёный и оранжевый символизируют традиции, белый — мир.', 'Green and orange stand for traditions, white for peace.'),
    cz: F('Чехия', 'Czechia', 'Чехии', 'Czechia', 'mid', 'transform:scaleX(-1)', 'Синий треугольник добавили в 1920 году для отличия от Польши.', 'The blue triangle was added in 1920.'),
    rs: F('Сербия', 'Serbia', 'Сербии', 'Serbia', 'mid', 'transform:scaleY(-1)', 'Красно-сине-белый триколор с двуглавым орлом.', 'Red-blue-white tricolour with a double-headed eagle.'),
    hr: F('Хорватия', 'Croatia', 'Хорватии', 'Croatia', 'mid', 'transform:scaleY(-1)', 'В центре герба расположен красно-белый шахматный щит.', 'Features the red-and-white chequy shield.'),
    ge: F('Грузия', 'Georgia', 'Грузии', 'Georgia', 'mid', 'filter:hue-rotate(200deg)', 'Пять красных крестов на белом полотнище.', 'Five red crosses on a white field.'),
    am: F('Армения', 'Armenia', 'Армении', 'Armenia', 'mid', 'transform:scaleY(-1)', 'Красный, синий и оранжевый (абрикосовый) цвета.', 'Red, blue and apricot-orange stripes.'),
    az: F('Азербайджан', 'Azerbaijan', 'Азербайджана', 'Azerbaijan', 'mid', 'transform:scaleY(-1)', 'Восьмиконечная звезда символизирует восемь ветвей тюркских народов.', 'The eight-pointed star represents Turkic peoples.'),
    uz: F('Узбекистан', 'Uzbekistan', 'Узбекистана', 'Uzbekistan', 'mid', 'transform:scaleY(-1)', '12 звёзд символизируют 12 исторических областей страны.', '12 stars symbolise the country’s historical regions.'),
    eg: F('Египет', 'Egypt', 'Египта', 'Egypt', 'mid', 'transform:scaleY(-1)', 'В центре белой полосы изображён золотой орёл Саладина.', 'Features the golden Eagle of Saladin in the centre.'),
    ae: F('ОАЭ', 'UAE', 'ОАЭ', 'the UAE', 'mid', 'transform:scaleX(-1)', 'Четыре панарабских цвета: красный, зелёный, белый и чёрный.', 'Uses the four Pan-Arab colours.'),
    sa: F('Саудовская Аравия', 'Saudi Arabia', 'Саудовской Аравии', 'Saudi Arabia', 'mid', 'transform:scaleX(-1)', 'Флаг Саудовской Аравии никогда не приспускают в знак траура.', 'Never flown at half-mast because of the sacred inscription.'),
    th: F('Таиланд', 'Thailand', 'Таиланда', 'Thailand', 'mid', 'filter:hue-rotate(150deg)', 'Полосы символизируют народ, религию и монархию.', 'Stripes symbolise nation, religion and monarchy.'),
    vn: F('Вьетнам', 'Vietnam', 'Вьетнама', 'Vietnam', 'mid', 'filter:hue-rotate(190deg)', 'Пять лучей звезды символизируют пять слоёв общества.', 'The five star points represent key pillars of society.'),
    za: F('ЮАР', 'South Africa', 'ЮАР', 'South Africa', 'mid', 'transform:scaleX(-1)', 'Один из немногих государственных флагов мира с шестью цветами.', 'One of the few national flags with six colours.'),
    np: F('Непал', 'Nepal', 'Непала', 'Nepal', 'hard', 'transform:scaleX(-1)', 'Единственный в мире непрямоугольный государственный флаг.', 'The only non-rectangular national flag in the world.'),
    bt: F('Бутан', 'Bhutan', 'Бутана', 'Bhutan', 'hard', 'transform:scaleX(-1)', 'На флаге изображён Громовой Дракон (Друк), держащий драгоценности.', 'Features Druk, the Thunder Dragon, holding jewels.'),
    lk: F('Шри-Ланка', 'Sri Lanka', 'Шри-Ланки', 'Sri Lanka', 'hard', 'transform:scaleX(-1)', 'Золотой лев с мечом на тёмно-бордовом фоне.', 'Features a golden lion holding a sword.'),
    mn: F('Монголия', 'Mongolia', 'Монголии', 'Mongolia', 'hard', 'transform:scaleX(-1)', 'Слева изображён древний знак Соёмбо — символ свободы.', 'Features the ancient Soyombo emblem on the left.'),
    kg: F('Кыргызстан', 'Kyrgyzstan', 'Кыргызстана', 'Kyrgyzstan', 'hard', 'filter:hue-rotate(180deg)', 'Внутри солнца с 40 лучами изображён тундук — свод юрты.', 'The 40-ray sun frames a tunduk, the crown of a yurt.'),
    tj: F('Таджикистан', 'Tajikistan', 'Таджикистана', 'Tajikistan', 'hard', 'transform:scaleY(-1)', 'Корона и семь звёзд в центре символизируют единство.', 'The crown and seven stars symbolise unity.'),
    tm: F('Туркменистан', 'Turkmenistan', 'Туркменистана', 'Turkmenistan', 'hard', 'transform:scaleX(-1)', 'Слева проходят пять ковровых гёлей — узоров племён.', 'Displays five traditional carpet guls along the hoist.'),
    md: F('Молдова', 'Moldova', 'Молдовы', 'Moldova', 'hard', 'transform:scaleX(-1)', 'В центре жёлтой полосы изображён орёл со щитом.', 'Features an eagle with a shield on the yellow band.'),
    ro: F('Румыния', 'Romania', 'Румынии', 'Romania', 'hard', 'transform:scaleX(-1)', 'Синий, жёлтый и красный — цвета исторических княжеств.', 'Blue, yellow and red represent historic principalities.'),
    bg: F('Болгария', 'Bulgaria', 'Болгарии', 'Bulgaria', 'hard', 'transform:scaleY(-1)', 'Белая, зелёная и красная горизонтальные полосы.', 'White, green and red horizontal stripes.'),
    hu: F('Венгрия', 'Hungary', 'Венгрии', 'Hungary', 'hard', 'transform:scaleY(-1)', 'Красный символизирует силу, белый — верность, зелёный — надежду.', 'Red stands for strength, white for fidelity, green for hope.'),
    sk: F('Словакия', 'Словакия', 'Словакии', 'Slovakia', 'hard', 'transform:scaleY(-1)', 'Слева расположен герб с двойным крестом на трёх вершинах.', 'Features the double cross over three peaks.'),
    si: F('Словения', 'Slovenia', 'Словении', 'Slovenia', 'hard', 'transform:scaleY(-1)', 'На гербе изображена гора Триглав — высшая точка страны.', 'The coat of arms depicts Mount Triglav.'),
    ee: F('Эстония', 'Estonia', 'Эстонии', 'Estonia', 'hard', 'transform:scaleY(-1)', 'Синий, чёрный и белый напоминают зимний лес и небо.', 'Blue, black and white evoke winter skies, forest and snow.'),
    lv: F('Латвия', 'Latvia', 'Латвии', 'Latvia', 'hard', 'filter:hue-rotate(170deg)', 'Тёмно-карминовый цвет с узкой белой полосой известен с XIII века.', 'The dark carmine banner dates back to the 13th century.'),
    lt: F('Литва', 'Lithuania', 'Литвы', 'Lithuania', 'hard', 'transform:scaleY(-1)', 'Жёлтый, зелёный и красный символизируют солнце, природу и смелость.', 'Yellow, green and red represent sun, nature and courage.'),
    is: F('Исландия', 'Iceland', 'Исландии', 'Iceland', 'hard', 'transform:scaleX(-1)', 'Красный крест символизирует огонь, белый — лёд, синий — океан.', 'Red fire, white ice and blue ocean.'),
    cl: F('Чили', 'Chile', 'Чили', 'Chile', 'hard', 'transform:scaleX(-1)', 'Одинокая белая звезда символизирует честь и прогресс.', 'The single white star symbolises honour and progress.'),
    co: F('Колумбия', 'Colombia', 'Колумбии', 'Colombia', 'hard', 'transform:scaleY(-1)', 'Верхняя жёлтая полоса занимает ровно половину высоты флага.', 'The top yellow band takes up half the flag’s height.'),
    pe: F('Перу', 'Peru', 'Перу', 'Peru', 'hard', 'filter:hue-rotate(180deg)', 'Красные и белая вертикальные полосы приняты в 1825 году.', 'Red and white vertical bands adopted in 1825.'),
    cu: F('Куба', 'Cuba', 'Кубы', 'Cuba', 'hard', 'transform:scaleX(-1)', 'Пять полос и красный треугольник с «Одинокой звездой».', 'Five stripes and a red triangle with the Lone Star.'),
    jm: F('Ямайка', 'Jamaica', 'Ямайки', 'Jamaica', 'hard', 'filter:hue-rotate(140deg)', 'Единственный флаг в мире, в котором нет ни красного, ни белого, ни синего цветов.', 'The only national flag with no red, white or blue.'),
    ng: F('Нигерия', 'Nigeria', 'Нигерии', 'Nigeria', 'hard', 'filter:hue-rotate(180deg)', 'Зелёные полосы символизируют леса, белая — мир.', 'Green bands represent forests and white stands for peace.'),
    ke: F('Кения', 'Kenya', 'Кении', 'Kenya', 'hard', 'transform:scaleY(-1)', 'В центре изображён традиционный щит масаев и два скрещённых копья.', 'Features a traditional Maasai shield and two crossed spears.'),
    ma: F('Марокко', 'Morocco', 'Марокко', 'Morocco', 'hard', 'filter:hue-rotate(160deg)', 'Зелёная пентаграмма на красном фоне — печать Сулеймана.', 'The green pentagram on red is the Seal of Solomon.'),
    id: F('Индонезия', 'Indonesia', 'Индонезии', 'Indonesia', 'hard', 'transform:scaleY(-1)', 'Красный символизирует отвагу, белый — чистоту помыслов.', 'Red stands for courage and white for purity.'),
    sg: F('Сингапур', 'Singapore', 'Сингапура', 'Singapore', 'hard', 'transform:scaleX(-1)', 'Полумесяц и пять звёзд олицетворяют демократию, мир и прогресс.', 'Crescent and five stars stand for democracy, peace and progress.'),
    ph: F('Филиппины', 'Philippines', 'Филиппин', 'the Philippines', 'hard', 'transform:scaleY(-1)', 'Единственный флаг, который переворачивают красной полосой вверх во время войны.', 'The only flag flipped red-side-up during wartime.'),
    nz: F('Новая Зеландия', 'New Zealand', 'Новой Зеландии', 'New Zealand', 'hard', 'transform:scaleX(-1)', 'Четыре красные звезды с белой окантовкой образуют Южный Крест.', 'Four red stars with white borders form the Southern Cross.'),
    il: F('Израиль', 'Israel', 'Израиля', 'Israel', 'hard', 'filter:hue-rotate(140deg)', 'Звезда Давида между двумя синими полосами.', 'The Star of David between two blue stripes.'),
    bb: F('Барбадос', 'Barbados', 'Барбадоса', 'Barbados', 'hard', 'filter:hue-rotate(160deg)', 'Трезубец в центре символизирует разрыв с колониальным прошлым.', 'The broken trident symbolises independence.'),
    sc: F('Сейшелы', 'Seychelles', 'Сейшел', 'Seychelles', 'hard', 'transform:scaleX(-1)', 'Косые лучи пяти цветов символизируют динамичную молодую страну.', 'Five oblique bands represent a dynamic young nation.'),
    sz: F('Эсватини', 'Eswatini', 'Эсватини', 'Eswatini', 'hard', 'transform:scaleX(-1)', 'В центре изображён традиционный щит народа свази и два копья.', 'Features a traditional Swazi shield and two spears.'),
    pg: F('Папуа — Новая Гвинея', 'Papua New Guinea', 'Папуа — Новой Гвинеи', 'Papua New Guinea', 'hard', 'transform:scaleX(-1)', 'На флаге изображены райская птица и созвездие Южного Креста.', 'Depicts a bird-of-paradise and the Southern Cross.'),
    la: F('Лаос', 'Laos', 'Лаоса', 'Laos', 'hard', 'filter:hue-rotate(170deg)', 'Белый круг символизирует полную луну над рекой Меконг.', 'The white disc represents the full moon over the Mekong River.')
  };
  const EXTRA = [
    ['ad','Андорра','Andorra'],['af','Афганистан','Afghanistan'],['ag','Антигуа и Барбуда','Antigua and Barbuda'],['al','Албания','Albania'],
    ['ao','Ангола','Angola'],['ba','Босния и Герцеговина','Bosnia and Herzegovina'],['bd','Бангладеш','Bangladesh'],['bf','Буркина-Фасо','Burkina Faso'],
    ['bh','Бахрейн','Bahrain'],['bi','Бурунди','Burundi'],['bj','Бенин','Benin'],['bn','Бруней','Brunei'],['bo','Боливия','Bolivia'],
    ['bs','Багамы','Bahamas'],['bw','Ботсвана','Botswana'],['bz','Белиз','Belize'],['cd','ДР Конго','DR Congo'],['cf','ЦАР','Central African Republic'],
    ['cg','Республика Конго','Republic of the Congo'],['ci','Кот-д’Ивуар','Côte d’Ivoire'],['cm','Камерун','Cameroon'],['cr','Коста-Рика','Costa Rica'],
    ['cv','Кабо-Верде','Cabo Verde'],['cy','Кипр','Cyprus'],['dj','Джибути','Djibouti'],['dm','Доминика','Dominica'],['do','Доминиканская Республика','Dominican Republic'],
    ['dz','Алжир','Algeria'],['ec','Эквадор','Ecuador'],['er','Эритрея','Eritrea'],['et','Эфиопия','Ethiopia'],['fj','Фиджи','Fiji'],
    ['fm','Микронезия','Micronesia'],['ga','Габон','Gabon'],['gd','Гренада','Grenada'],['gh','Гана','Ghana'],['gm','Гамбия','Gambia'],
    ['gn','Гвинея','Guinea'],['gq','Экваториальная Гвинея','Equatorial Guinea'],['gt','Гватемала','Guatemala'],['gw','Гвинея-Бисау','Guinea-Bissau'],
    ['gy','Гайана','Guyana'],['hn','Гондурас','Honduras'],['ht','Гаити','Haiti'],['iq','Ирак','Iraq'],['ir','Иран','Iran'],['jo','Иордания','Jordan'],
    ['kh','Камбоджа','Cambodia'],['ki','Кирибати','Kiribati'],['km','Коморы','Comoros'],['kn','Сент-Китс и Невис','Saint Kitts and Nevis'],
    ['kp','КНДР','North Korea'],['kw','Кувейт','Kuwait'],['lb','Ливан','Lebanon'],['lc','Сент-Люсия','Saint Lucia'],['li','Лихтенштейн','Liechtenstein'],
    ['lr','Либерия','Liberia'],['ls','Лесото','Lesotho'],['lu','Люксембург','Luxembourg'],['ly','Ливия','Libya'],['mc','Монако','Monaco'],
    ['me','Черногория','Montenegro'],['mg','Мадагаскар','Madagascar'],['mh','Маршалловы Острова','Marshall Islands'],['mk','Северная Македония','North Macedonia'],
    ['ml','Мали','Mali'],['mm','Мьянма','Myanmar'],['mr','Мавритания','Mauritania'],['mt','Мальта','Malta'],['mu','Маврикий','Mauritius'],
    ['mv','Мальдивы','Maldives'],['mw','Малави','Malawi'],['my','Малайзия','Malaysia'],['mz','Мозамбик','Mozambique'],['na','Намибия','Namibia'],
    ['ne','Нигер','Niger'],['ni','Никарагуа','Nicaragua'],['nr','Науру','Nauru'],['om','Оман','Oman'],['pa','Панама','Panama'],['pk','Пакистан','Pakistan'],['pw','Палау','Palau'],
    ['py','Парагвай','Paraguay'],['qa','Катар','Qatar'],['rw','Руанда','Rwanda'],['sb','Соломоновы Острова','Solomon Islands'],['sd','Судан','Sudan'],
    ['sl','Сьерра-Леоне','Sierra Leone'],['sm','Сан-Марино','San Marino'],['sn','Сенегал','Senegal'],['so','Сомали','Somalia'],['sr','Суринам','Suriname'],
    ['ss','Южный Судан','South Sudan'],['st','Сан-Томе и Принсипи','São Tomé and Príncipe'],['sv','Сальвадор','El Salvador'],['sy','Сирия','Syria'],
    ['td','Чад','Chad'],['tg','Того','Togo'],['tl','Восточный Тимор','Timor-Leste'],['tn','Тунис','Tunisia'],['to','Тонга','Tonga'],
    ['tt','Тринидад и Тобаго','Trinidad and Tobago'],['tv','Тувалу','Tuvalu'],['tz','Танзания','Tanzania'],['ug','Уганда','Uganda'],['uy','Уругвай','Uruguay'],
    ['va','Ватикан','Vatican City'],['ps','Палестина','Palestine'],['vc','Сент-Винсент и Гренадины','Saint Vincent and the Grenadines'],['ve','Венесуэла','Venezuela'],['vu','Вануату','Vanuatu'],
    ['ws','Самоа','Samoa'],['ye','Йемен','Yemen'],['zm','Замбия','Zambia'],['zw','Зимбабве','Zimbabwe']
  ];
  EXTRA.forEach(([c, ru, en]) => {
    if (!FLAGS[c]) FLAGS[c] = F(ru, en, ru, en, 'hard', 'filter:hue-rotate(155deg)', 'Государственный флаг страны ' + ru + '.', 'National flag of ' + en + '.');
  });
  const FLAG_KEYS = Object.keys(FLAGS);
  window.QWData.FLAGS = FLAGS;
  window.QWData.FLAG_KEYS = FLAG_KEYS;
  window.QWData.renderArt = function (key) {
    if (!key) return '';
    if (key.startsWith('flag:')) return '<img src="img/flags/' + key.slice(5) + '.png" alt="">';
    if (key.startsWith('flagfake:')) { const c = key.slice(9); return '<img src="img/flags/' + c + '.png" alt="" style="' + (FLAGS[c]?.fk || 'transform:scaleX(-1)') + '">'; }
    return '<img src="' + key + '" alt="">';
  };
  window.QWData.MODES.flags.items = FLAG_KEYS.map(k => ({ code: k, a: FLAGS[k].n, art: 'flag:' + k, info: FLAGS[k].f, diff: FLAGS[k].d }));
  window.QWData.MODES['flag-original'].items = FLAG_KEYS.map(k => ({ code: k,
    flag: k, stem: T('Где настоящий флаг: ' + FLAGS[k].gen.ru + '?', 'Which one is the real flag of ' + FLAGS[k].gen.en + '?'), info: FLAGS[k].f, diff: FLAGS[k].d
  }));
  const origWrongs = window.QWData.wrongsFor;
  window.QWData.wrongsFor = function (mode, item) {
    if (mode === 'flags') {
      const diff = item.diff || 'easy';
      const pool = FLAG_KEYS.filter(k => FLAGS[k].n.ru !== item.a.ru && FLAGS[k].d === diff);
      return pool.sort(() => Math.random() - 0.5).slice(0, 3).map(k => FLAGS[k].n);
    }
    return origWrongs(mode, item);
  };
})();



