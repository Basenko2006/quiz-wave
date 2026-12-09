(function () {
  'use strict';
  const T = (ru, en) => ({ ru, en });
  const STADIUMS = [
    ['camp_nou','Камп Ноу','Camp Nou','Барселона • Барселона, 99 354 зрителей.','Barcelona • Barcelona, capacity 99,354.','easy'],
    ['bernabeu','Сантьяго Бернабеу','Santiago Bernabéu','Реал Мадрид • Мадрид, 85 000 зрителей.','Real Madrid • Madrid, capacity 85,000.','easy'],
    ['wembley','Уэмбли','Wembley','Сборная Англии • Лондон, 90 000 зрителей.','England NT • London, capacity 90,000.','easy'],
    ['old_trafford','Олд Траффорд','Old Trafford','Манчестер Юнайтед • Манчестер, 74 310 зрителей.','Manchester United • Manchester, capacity 74,310.','easy'],
    ['anfield','Энфилд','Anfield','Ливерпуль • Ливерпуль, 61 276 зрителей.','Liverpool • Liverpool, capacity 61,276.','easy'],
    ['allianz','Альянц Арена','Allianz Arena','Бавария • Мюнхен, 75 000 зрителей.','Bayern Munich • Munich, capacity 75,000.','easy'],
    ['san_siro','Сан-Сиро','San Siro','Милан и Интер • Милан, 75 817 зрителей.','AC Milan & Inter • Milan, capacity 75,817.','easy'],
    ['signal_iduna','Сигнал Идуна Парк','Signal Iduna Park','Боруссия Дортмунд • Дортмунд, 81 365 зрителей.','Borussia Dortmund • Dortmund, capacity 81,365.','easy'],
    ['parc_des_princes','Парк де Пренс','Parc des Princes','ПСЖ • Париж, 47 929 зрителей.','Paris Saint-Germain • Paris, capacity 47,929.','easy'],
    ['luzhniki','Лужники','Luzhniki Stadium','Арена финала ЧМ-2018 • Москва, 81 000 зрителей.','2018 World Cup Final venue • Moscow, capacity 81,000.','easy'],
    ['maracana','Маракана','Maracanã','Фламенго и Флуминенсе • Рио-де-Жанейро, 78 838 зрителей.','Flamengo & Fluminense • Rio de Janeiro, capacity 78,838.','easy'],
    ['stamford_bridge','Стэмфорд Бридж','Stamford Bridge','Челси • Лондон, 40 341 зритель.','Chelsea • London, capacity 40,341.','easy'],
    ['emirates','Эмирейтс','Emirates Stadium','Арсенал • Лондон, 60 704 зрителя.','Arsenal • London, capacity 60,704.','easy'],
    ['etihad','Этихад','Etihad Stadium','Манчестер Сити • Манчестер, 53 400 зрителей.','Manchester City • Manchester, capacity 53,400.','easy'],
    ['tottenham','Тоттенхэм Хотспур Стэдиум','Tottenham Hotspur Stadium','Тоттенхэм • Лондон, 62 850 зрителей.','Tottenham Hotspur • London, capacity 62,850.','easy'],
    ['juventus','Альянц Стэдиум','Allianz Stadium','Ювентус • Турин, 41 507 зрителей.','Juventus • Turin, capacity 41,507.','easy'],
    ['olimpico','Олимпийский стадион','Stadio Olimpico','Рома и Лацио • Рим, 70 634 зрителя.','AS Roma & Lazio • Rome, capacity 70,634.','easy'],
    ['metropolitano','Метрополитано','Metropolitano','Атлетико Мадрид • Мадрид, 70 460 зрителей.','Atlético Madrid • Madrid, capacity 70,460.','easy'],
    ['johan_cruyff','Йохан Кройф Арена','Johan Cruyff Arena','Аякс • Амстердам, 55 865 зрителей.','Ajax • Amsterdam, capacity 55,865.','easy'],
    ['velodrome','Велодром','Stade Vélodrome','Олимпик Марсель • Марсель, 67 394 зрителя.','Olympique de Marseille • Marseille, capacity 67,394.','easy'],
    ['spb_arena','Газпром Арена','Gazprom Arena','Арена полуфинала ЧМ-2018 • Санкт-Петербург, 68 000 зрителей.','2018 World Cup venue • Saint Petersburg, capacity 68,000.','easy'],
    ['mestalla','Месталья','Mestalla','Валенсия • Валенсия, 49 430 зрителей.','Valencia CF • Valencia, capacity 49,430.','easy'],
    ['bombonera','Бомбонера','La Bombonera','Бока Хуниорс • Буэнос-Айрес, 54 000 зрителей.','Boca Juniors • Buenos Aires, capacity 54,000.','easy'],
    ['monumental','Монументаль','Estadio Monumental','Ривер Плейт • Буэнос-Айрес, 84 567 зрителей.','River Plate • Buenos Aires, capacity 84,567.','easy'],
    ['azteca','Ацтека','Estadio Azteca','Арена финалов ЧМ-1970 и 1986 • Мехико, 87 523 зрителя.','1970 & 1986 World Cup Final venue • Mexico City, capacity 87,523.','easy'],
    ['stade_de_france','Стад де Франс','Stade de France','Арена финала ЧМ-1998 • Сен-Дени, 80 698 зрителей.','1998 World Cup Final venue • Saint-Denis, capacity 80,698.','easy'],
    ['olympiastadion','Олимпиаштадион','Olympiastadion Berlin','Арена финала ЧМ-2006 • Берлин, 74 475 зрителей.','2006 World Cup Final venue • Berlin, capacity 74,475.','easy'],
    ['da_luz','Эштадиу да Луш','Estádio da Luz','Бенфика • Лиссабон, 64 642 зрителя.','Benfica • Lisbon, capacity 64,642.','easy'],
    ['dragao','Драгау','Estádio do Dragão','Порту • Порту, 50 033 зрителя.','FC Porto • Porto, capacity 50,033.','easy'],
    ['otkritie','Открытие Банк Арена','Otkritie Bank Arena','Арена ЧМ-2018 • Москва, 45 360 зрителей.','2018 World Cup venue • Moscow, capacity 45,360.','easy'],
    ['maradona','Диего Армандо Марадона','Stadio Diego Armando Maradona','Наполи • Неаполь, 54 726 зрителей.','SSC Napoli • Naples, capacity 54,726.','mid'],
    ['pizjuan','Рамон Санчес Писхуан','Ramón Sánchez-Pizjuán','Севилья • Севилья, 43 883 зрителя.','Sevilla FC • Seville, capacity 43,883.','mid'],
    ['san_mames','Сан-Мамес','San Mamés','Атлетик Бильбао • Бильбао, 53 289 зрителей.','Athletic Bilbao • Bilbao, capacity 53,289.','mid'],
    ['villa_park','Вилла Парк','Villa Park','Астон Вилла • Бирмингем, 42 640 зрителей.','Aston Villa • Birmingham, capacity 42,640.','mid'],
    ['st_james','Сент-Джеймс Парк','St James\u2019 Park','Ньюкасл Юнайтед • Ньюкасл, 52 305 зрителей.','Newcastle United • Newcastle, capacity 52,305.','mid'],
    ['celtic_park','Селтик Парк','Celtic Park','Селтик • Глазго, 60 411 зрителей.','Celtic • Glasgow, capacity 60,411.','mid'],
    ['ibrox','Айброкс','Ibrox Stadium','Рейнджерс • Глазго, 50 987 зрителей.','Rangers • Glasgow, capacity 50,987.','mid'],
    ['de_kuip','Де Кёйп','De Kuip','Фейеноорд • Роттердам, 51 117 зрителей.','Feyenoord • Rotterdam, capacity 51,117.','mid'],
    ['jose_alvalade','Жозе Алваладе','Estádio José Alvalade','Спортинг • Лиссабон, 50 095 зрителей.','Sporting CP • Lisbon, capacity 50,095.','mid'],
    ['groupama','Групама Стэдиум','Groupama Stadium','Олимпик Лион • Лион, 59 186 зрителей.','Olympique Lyonnais • Lyon, capacity 59,186.','mid'],
    ['deutsche_bank','Дойче Банк Парк','Deutsche Bank Park','Айнтрахт • Франкфурт, 58 000 зрителей.','Eintracht Frankfurt • Frankfurt, capacity 58,000.','mid'],
    ['veltins','Фельтинс-Арена','Veltins-Arena','Шальке 04 • Гельзенкирхен, 62 271 зритель.','Schalke 04 • Gelsenkirchen, capacity 62,271.','mid'],
    ['red_bull_leipzig','Ред Булл Арена','Red Bull Arena','РБ Лейпциг • Лейпциг, 47 069 зрителей.','RB Leipzig • Leipzig, capacity 47,069.','mid'],
    ['bayarena','Бай-Арена','BayArena','Байер 04 • Леверкузен, 30 210 зрителей.','Bayer Leverkusen • Leverkusen, capacity 30,210.','mid'],
    ['fisht','Фишт','Fisht Olympic Stadium','Арена ЧМ-2018 • Сочи, 45 994 зрителя.','2018 World Cup venue • Sochi, capacity 45,994.','mid'],
    ['kazan_arena','Ак Барс Арена','Ak Bars Arena','Арена ЧМ-2018 • Казань, 45 379 зрителей.','2018 World Cup venue • Kazan, capacity 45,379.','mid'],
    ['soccer_city','Соккер Сити','FNB Stadium (Soccer City)','Арена финала ЧМ-2010 • Йоханнесбург, 94 736 зрителей.','2010 World Cup Final venue • Johannesburg, capacity 94,736.','mid'],
    ['lusail','Лусаил Айконик','Lusail Stadium','Арена финала ЧМ-2022 • Лусаил, 88 966 зрителей.','2022 World Cup Final venue • Lusail, capacity 88,966.','mid'],
    ['rose_bowl','Роуз Боул','Rose Bowl','Арена финала ЧМ-1994 • Пасадена, 89 702 зрителя.','1994 World Cup Final venue • Pasadena, capacity 89,702.','mid'],
    ['rams_park','Рамс Парк','RAMS Park','Галатасарай • Стамбул, 52 280 зрителей.','Galatasaray • Istanbul, capacity 52,280.','mid'],
    ['goodison','Гудисон Парк','Goodison Park','Эвертон • Ливерпуль, 39 414 зрителей.','Everton • Liverpool, capacity 39,414.','mid'],
    ['london_stadium','Лондон Стэдиум','London Stadium','Вест Хэм Юнайтед • Лондон, 62 500 зрителей.','West Ham United • London, capacity 62,500.','mid'],
    ['artemio_franchi','Артемио Франки','Stadio Artemio Franchi','Фиорентина • Флоренция, 43 147 зрителей.','Fiorentina • Florence, capacity 43,147.','mid'],
    ['villamarin','Бенито Вильямарин','Estadio Benito Villamarín','Реал Бетис • Севилья, 60 721 зритель.','Real Betis • Seville, capacity 60,721.','mid'],
    ['pierre_mauroy','Пьер Моруа','Stade Pierre-Mauroy','Лилль • Вильнёв-д’Аск, 50 186 зрителей.','LOSC Lille • Villeneuve-d\u2019Ascq, capacity 50,186.','mid'],
    ['philips_stadion','Филипс Стадион','Philips Stadion','ПСВ • Эйндховен, 35 119 зрителей.','PSV Eindhoven • Eindhoven, capacity 35,119.','mid'],
    ['sukru_saracoglu','Шюкрю Сараджоглу','Şükrü Saracoğlu Stadium','Фенербахче • Стамбул, 47 430 зрителей.','Fenerbahçe • Istanbul, capacity 47,430.','mid'],
    ['volgograd','Волгоград Арена','Volgograd Arena','Арена ЧМ-2018 • Волгоград, 45 568 зрителей.','2018 World Cup venue • Volgograd, capacity 45,568.','mid'],
    ['samara','Солидарность Самара Арена','Solidarnost Samara Arena','Арена ЧМ-2018 • Самара, 44 918 зрителей.','2018 World Cup venue • Samara, capacity 44,918.','mid'],
    ['yokohama','Ниссан Стэдиум','Nissan Stadium','Арена финала ЧМ-2002 • Иокогама, 72 327 зрителей.','2002 World Cup Final venue • Yokohama, capacity 72,327.','mid'],
    ['braga','Мунисипал де Брага','Estádio Municipal de Braga','Брага • Брага, 30 286 зрителей.','SC Braga • Braga, capacity 30,286.','hard'],
    ['louis_ii','Луи II','Stade Louis II','Монако • Фонвьей, 18 523 зрителя.','AS Monaco • Fontvieille, capacity 18,523.','hard'],
    ['gewiss','Джевисс Стэдиум','Gewiss Stadium','Аталанта • Бергамо, 24 950 зрителей.','Atalanta • Bergamo, capacity 24,950.','hard'],
    ['luigi_ferraris','Луиджи Феррарис','Stadio Luigi Ferraris','Дженоа и Сампдория • Генуя, 33 205 зрителей.','Genoa & Sampdoria • Genoa, capacity 33,205.','hard'],
    ['reale_arena','Реале Арена (Аноэта)','Reale Arena','Реал Сосьедад • Сан-Себастьян, 39 313 зрителей.','Real Sociedad • San Sebastián, capacity 39,313.','hard'],
    ['ceramica','Эстадио де ла Серамика','Estadio de la Cerámica','Вильярреал • Вильярреал, 23 008 зрителей.','Villarreal CF • Villarreal, capacity 23,008.','hard'],
    ['ballymore','Крейвен Коттедж','Craven Cottage','Фулхэм • Лондон, 24 500 зрителей.','Fulham • London, capacity 24,500.','hard'],
    ['elland_road','Элланд Роуд','Elland Road','Лидс Юнайтед • Лидс, 37 608 зрителей.','Leeds United • Leeds, capacity 37,608.','hard'],
    ['molineux','Молинью','Molineux Stadium','Вулверхэмптон • Вулверхэмптон, 31 750 зрителей.','Wolverhampton Wanderers • capacity 31,750.','hard'],
    ['parken','Паркен','Parken Stadium','Копенгаген и сборная Дании • Копенгаген, 38 065 зрителей.','FC Copenhagen & Denmark NT • capacity 38,065.','hard'],
    ['ernst_happel','Эрнст Хаппель','Ernst-Happel-Stadion','Арена финала Евро-2008 • Вена, 50 865 зрителей.','Euro 2008 Final venue • Vienna, capacity 50,865.','hard'],
    ['puskas','Пушкаш Арена','Puskás Aréna','Сборная Венгрии • Будапешт, 67 215 зрителей.','Hungary NT • Budapest, capacity 67,215.','hard'],
    ['narodowy','Национальный стадион','PGE Narodowy','Сборная Польши • Варшава, 58 580 зрителей.','Poland NT • Warsaw, capacity 58,580.','hard'],
    ['karaiskakis','Караискакис','Karaiskakis Stadium','Олимпиакос • Пирей, 33 334 зрителя.','Olympiacos • Piraeus, capacity 33,334.','hard'],
    ['rajko_mitic','Райко Митич (Маракана)','Rajko Mitić Stadium','Црвена Звезда • Белград, 51 755 зрителей.','Red Star Belgrade • Belgrade, capacity 51,755.','hard'],
    ['maksimir','Максимир','Stadion Maksimir','Динамо Загреб • Загреб, 24 851 зритель.','Dinamo Zagreb • Zagreb, capacity 24,851.','hard'],
    ['jan_breydel','Ян Брейдел','Jan Breydel Stadium','Брюгге и Серкль Брюгге • Брюгге, 29 062 зрителя.','Club Brugge • Bruges, capacity 29,062.','hard'],
    ['st_jakob','Санкт-Якоб Парк','St. Jakob-Park','Базель • Базель, 38 512 зрителей.','FC Basel • Basel, capacity 38,512.','hard'],
    ['friends_arena','Френдс Арена (Строберри)','Strawberry Arena','АИК и сборная Швеции • Стокгольм, 50 000 зрителей.','AIK & Sweden NT • Stockholm, capacity 50,000.','hard'],
    ['wankdorf','Ванкдорф','Stadion Wankdorf','Янг Бойз • Берн, 32 000 зрителей.','BSC Young Boys • Bern, capacity 32,000.','hard'],
    ['centenario','Сентенарио','Estadio Centenario','Арена первого финала ЧМ-1930 • Монтевидео, 60 235 зрителей.','1930 World Cup Final venue • Montevideo, capacity 60,235.','hard'],
    ['mineirao','Минейран','Mineirão','Крузейро • Белу-Оризонти, 61 927 зрителей.','Cruzeiro • Belo Horizonte, capacity 61,927.','hard'],
    ['morumbi','Морумби','Estádio do Morumbi','Сан-Паулу • Сан-Паулу, 66 795 зрителей.','São Paulo FC • São Paulo, capacity 66,795.','hard'],
    ['allianz_parque','Альянц Парк','Allianz Parque','Палмейрас • Сан-Паулу, 43 713 зрителей.','Palmeiras • São Paulo, capacity 43,713.','hard'],
    ['seoul_wc','Сеул Уорлд Кап Стэдиум','Seoul World Cup Stadium','ФК Сеул • Сеул, 66 704 зрителя.','FC Seoul • Seoul, capacity 66,704.','hard'],
    ['saitama','Сайтама 2002','Saitama Stadium 2002','Урава Ред Даймондс • Сайтама, 63 700 зрителей.','Urawa Red Diamonds • Saitama, capacity 63,700.','hard'],
    ['king_fahd','Международный стадион им. Короля Фахда','King Fahd Sports City','Эр-Рияд, 58 398 зрителей.','Riyadh, capacity 58,398.','hard'],
    ['nizhny_novgorod','Стадион Нижний Новгород','Nizhny Novgorod Stadium','Арена ЧМ-2018 • Нижний Новгород, 44 899 зрителей.','2018 World Cup venue • Nizhny Novgorod, capacity 44,899.','hard'],
    ['rostov_arena','Ростов Арена','Rostov Arena','Арена ЧМ-2018 • Ростов-на-Дону, 45 000 зрителей.','2018 World Cup venue • Rostov-on-Don, capacity 45,000.','hard'],
    ['ekaterinburg','Екатеринбург Арена','Ekaterinburg Arena','Арена ЧМ-2018 с выносными трибунами • Екатеринбург, 35 000 зрителей.','2018 World Cup venue • Yekaterinburg, capacity 35,000.','hard'],
    ['la_cartuja','Ла Картуха','Estadio de La Cartuja','Финалы Кубка Испании • Севилья, 57 619 зрителей.','Copa del Rey Finals venue • Seville, capacity 57,619.','marathon'],
    ['hampden','Хэмпден Парк','Hampden Park','Сборная Шотландии • Глазго, 51 866 зрителей.','Scotland NT • Glasgow, capacity 51,866.','marathon'],
    ['aviva','Авива Стэдиум','Aviva Stadium','Сборная Ирландии • Дублин, 51 711 зрителей.','Ireland NT • Dublin, capacity 51,711.','marathon'],
    ['millennium','Принсипалити (Миллениум)','Principality Stadium','Сборная Уэльса • Кардифф, 73 931 зритель.','Wales NT • Cardiff, capacity 73,931.','marathon'],
    ['king_baudouin','Стадион короля Бодуэна','King Baudouin Stadium','Сборная Бельгии • Брюссель, 50 093 зрителя.','Belgium NT • Brussels, capacity 50,093.','marathon'],
    ['vodafone_park','Тюпраш Стэдиум (Водафон Парк)','Tüpraş Stadyumu','Бешикташ • Стамбул, 42 590 зрителей.','Beşiktaş • Istanbul, capacity 42,590.','marathon'],
    ['al_bayt','Эль-Байт','Al Bayt Stadium','Арена открытия ЧМ-2022 • Эль-Хаур, 68 895 зрителей.','2022 World Cup Opening venue • Al Khor, capacity 68,895.','marathon'],
    ['kaliningrad','Ростех Арена (Калининград)','Kaliningrad Stadium','Арена ЧМ-2018 • Калининград, 35 016 зрителей.','2018 World Cup venue • Kaliningrad, capacity 35,016.','marathon'],
    ['mordovia','Мордовия Арена','Mordovia Arena','Арена ЧМ-2018 • Саранск, 44 442 зрителя.','2018 World Cup venue • Saransk, capacity 44,442.','marathon'],
    ['bmo_field','БМО Филд','BMO Field','Торонто и арена ЧМ-2026 • Торонто, 45 736 зрителей.','Toronto FC & 2026 WC venue • Toronto, capacity 45,736.','marathon']
  ];
  function build() {
    const items = STADIUMS.map(([code, ru, en, fru, fen, diff]) => ({
      code, diff, a: T(ru, en), art: 'img/stadiums/' + code + '.jpg', info: T(fru, fen)
    }));
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.stadiums;
    if (m) {
      m.items = items.slice();
      m._all = items.slice();
      m.stem = T('Какой стадион изображён на фото?', 'Which stadium is shown in the photo?');
    }
  }
  const origWrongs = window.QWData && window.QWData.wrongsFor;
  if (window.QWData) {
    window.QWData.wrongsFor = function (mode, item) {
      if (mode === 'stadiums') {
        const diff = item.diff || 'easy';
        const pool = STADIUMS.filter(s => s[1] !== item.a.ru && s[5] === diff);
        const src = pool.length >= 3 ? pool : STADIUMS.filter(s => s[1] !== item.a.ru);
        return src.sort(() => Math.random() - 0.5).slice(0, 3).map(s => T(s[1], s[2]));
      }
      return origWrongs ? origWrongs(mode, item) : [];
    };
  }
  window.QWStadiums = { STADIUMS, rebuild: build };
  build();
})();


