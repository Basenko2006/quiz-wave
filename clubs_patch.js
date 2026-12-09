(function () {
  'use strict';
  const T = (ru, en) => ({ ru, en });
  const c = (code, sport, ru, en, infoRu, infoEn, diff) => ({
    code, sport, a: T(ru, en), art: 'img/clubs/' + code + '.png',
    info: T(infoRu, infoEn), diff
  });

  const CLUBS = [
    c('juventus', 'football', 'Ювентус', 'Juventus',
      'В 2017 году клуб сменил овальный герб на минималистичную стилизованную литеру J.',
      'In 2017, the club replaced its oval crest with a minimalist stylized J.', 'easy'),
    c('marseille', 'football', 'Марсель', 'Olympique de Marseille',
      'Обновлённая минималистичная эмблема французского клуба без лишних надписей.',
      'The updated minimalist emblem of the French club without extra lettering.', 'easy'),
    c('wolves', 'football', 'Вулверхэмптон', 'Wolverhampton Wanderers',
      'Минималистичная голова волка в золотом шестиугольнике считается эталоном футбольного дизайна.',
      'The minimalist wolf head in a gold hexagon is widely praised as an icon of football design.', 'easy'),
    c('atalanta', 'football', 'Аталанта', 'Atalanta',
      'Клуб из Бергамо назван в честь быстроногой героини древнегреческих мифов Аталанты.',
      'The Bergamo club is named after Atalanta, the swift-footed heroine of Greek mythology.', 'easy'),
    c('fiorentina', 'football', 'Фиорентина', 'Fiorentina',
      'Красная флорентийская лилия на гербе является историческим символом Флоренции с XI века.',
      'The red Florentine lily on the crest has been the historic emblem of Florence since the 11th century.', 'easy'),
    c('penguins', 'hockey', 'Питтсбург Пингвинз', 'Pittsburgh Penguins',
      'Пингвин в коньках на золотом треугольнике символизирует «Золотой треугольник» центра Питтсбурга.',
      'The skating penguin on a gold triangle represents downtown Pittsburgh\'s Golden Triangle.', 'easy'),
    c('blackhawks', 'hockey', 'Чикаго Блэкхокс', 'Chicago Blackhawks',
      'Клуб назван в честь вождя племени сауков Чёрного Ястреба, жившего в Иллинойсе.',
      'The team is named after Black Hawk, a prominent Sauk leader from Illinois.', 'easy'),
    c('bruins', 'hockey', 'Бостон Брюинз', 'Boston Bruins',
      'Бурый медведь стал символом клуба в 1924 году: слово «Bruin» в сказках означает медведя.',
      'The brown bear became the club\'s symbol in 1924, as "Bruin" is a folk name for a bear.', 'easy'),
    c('redwings', 'hockey', 'Детройт Ред Уингз', 'Detroit Red Wings',
      'Крылатое колесо символизирует автомобильную столицу мира — Детройт.',
      'The winged wheel symbolizes Detroit\'s heritage as the automotive capital of the world.', 'easy'),
    c('lightning', 'hockey', 'Тампа-Бэй Лайтнинг', 'Tampa Bay Lightning',
      'Название и символ молнии клуб получил из-за частых гроз в регионе Тампа-Бэй.',
      'The team took its lightning emblem from Tampa Bay\'s reputation as North America\'s lightning capital.', 'easy'),
    c('goldenknights', 'hockey', 'Вегас Голден Найтс', 'Vegas Golden Knights',
      'Шлем рыцаря с V-образным вырезом отсылает к Лас-Вегасу и крепости T-Mobile Arena.',
      'The knight\'s helmet features a V-shaped visor nodding to Vegas and its "Fortress" arena.', 'easy'),
    c('avalanche', 'hockey', 'Колорадо Эвеланш', 'Colorado Avalanche',
      'Снежный вихрь вокруг шайбы отражает горный характер штата Колорадо.',
      'The swirling snow around a puck reflects Colorado\'s Rocky Mountain identity.', 'easy'),
    c('kraken', 'hockey', 'Сиэтл Кракен', 'Seattle Kraken',
      'Морское чудовище с щупальцем вдохновлено легендами залива Пьюджет-Саунд.',
      'The sea monster tentacle draws from maritime legends of Seattle\'s Puget Sound.', 'easy'),
    c('akbars', 'hockey', 'Ак Барс', 'Ak Bars',
      'Крылатый снежный барс на зелёном щите повторяет государственный герб Татарстана.',
      'The winged snow leopard on a green shield mirrors the coat of arms of Tatarstan.', 'easy'),
    c('avangard', 'hockey', 'Авангард', 'Avangard',
      'Красно-чёрный ястреб стал главным символом омского клуба в конце 1990-х годов.',
      'The red-and-black hawk became the signature emblem of the Omsk club in the late 1990s.', 'easy'),    c('salavat', 'hockey', 'Салават Юлаев', 'Salavat Yulaev',
      'Куница и цветок курая в оформлении клуба отсылают к национальным символам Башкортостана.',
      'The marten and kurai flower motif honor the national symbols of Bashkortostan.', 'easy'),
    c('metallurg', 'hockey', 'Металлург Мг', 'Metallurg Magnitogorsk',
      'Хитрый лис в хоккейном шлеме стал маскотом и символом магнитогорского клуба.',
      'A sly fox wearing a hockey helmet serves as the mascot and symbol of the Magnitogorsk club.', 'mid'),
    c('predators', 'hockey', 'Нэшвилл Предаторз', 'Nashville Predators',
      'Эмблема саблезубого тигра вдохновлена находкой костей смилодона при стройке в Нэшвилле.',
      'The saber-toothed cat crest was inspired by fossil bones unearthed during construction in Nashville.', 'mid'),
    c('blues', 'hockey', 'Сент-Луис Блюз', 'St. Louis Blues',
      'Крылатая синяя нота названа в честь знаменитой композиции «Saint Louis Blues».',
      'The winged blue musical note is named after W. C. Handy\'s famous song "Saint Louis Blues".', 'mid'),
    c('sharks', 'hockey', 'Сан-Хосе Шаркс', 'San Jose Sharks',
      'Акула, перекусывающая хоккейную клюшку, отсылает к тихоокеанскому побережью Калифорнии.',
      'The shark biting through a hockey stick nods to California\'s Pacific coast waters.', 'mid'),
    c('stars', 'hockey', 'Даллас Старз', 'Dallas Stars',
      'Большая звезда на эмблеме отсылает к прозвищу Техаса — «Штат одинокой звезды».',
      'The prominent star on the crest honors Texas\'s nickname as the Lone Star State.', 'mid'),
    c('hurricanes', 'hockey', 'Каролина Харрикейнз', 'Carolina Hurricanes',
      'Красно-чёрный вихрь с глазом бури в центре символизирует мощные атлантические ураганы.',
      'The red-and-black swirl with a storm eye in the center represents Atlantic hurricanes.', 'mid'),
    c('flames', 'hockey', 'Калгари Флэймз', 'Calgary Flames',
      'Пылающий язык пламени остался в наследство от переезда клуба из Атланты в 1980 году.',
      'The blazing flame emblem dates back to the franchise\'s roots in Atlanta before relocating in 1980.', 'mid'),
    c('ducks', 'hockey', 'Анахайм Дакс', 'Anaheim Ducks',
      'Маска хоккейного вратаря в форме утиного клюва стала культовым символом клуба из Калифорнии.',
      'The goalie mask shaped like a duck bill became an iconic symbol of the California club.', 'mid'),
    c('wild', 'hockey', 'Миннесота Уайлд', 'Minnesota Wild',
      'Силуэт лесного хищника скрывает внутри себя пейзаж с соснами, рекой и Полярной звездой.',
      'The wild animal silhouette conceals a forest landscape, river, and the North Star inside.', 'mid'),
    c('devils', 'hockey', 'Нью-Джерси Девилз', 'New Jersey Devils',
      'Клуб назван в честь легенды о Дьяволе из Джерси, якобы обитающем в сосновых лесах штата.',
      'The team is named after the Jersey Devil folklore legend from the New Jersey Pine Barrens.', 'mid'),
    c('flyers', 'hockey', 'Филадельфия Флайерз', 'Philadelphia Flyers',
      'Крылатая эмблема с оранжевым кругом в центре символизирует скорость и стремительность атаки.',
      'The winged emblem with an orange circle at its core symbolizes speed and fast-paced play.', 'mid'),
    c('canucks', 'hockey', 'Ванкувер Кэнакс', 'Vancouver Canucks',
      'Косатка, выпрыгивающая из ледяной волны, отражает природу тихоокеанского побережья Канады.',
      'The orca breaching from an icy wave reflects the wildlife of Canada\'s Pacific coast.', 'mid'),
    c('traktor', 'hockey', 'Трактор', 'Traktor Chelyabinsk',
      'Белый медведь, перекусывающий клюшку, является знаменитым символом челябинского хоккея.',
      'The polar bear biting a hockey stick is the famous symbol of Chelyabinsk ice hockey.', 'mid'),
    c('coyotes', 'hockey', 'Аризона Койотис', 'Arizona Coyotes',
      'Эмблема койота в стиле индейского искусства качина считается одной из самых самобытных в НХЛ.',
      'The Kachina-style coyote crest is regarded as one of the most distinctive designs in the NHL.', 'hard'),
    c('sabres', 'hockey', 'Баффало Сейбрз', 'Buffalo Sabres',
      'Атакующий буйвол над скрещёнными саблями объединяет название города и имя команды.',
      'The charging buffalo above crossed sabres unites the city\'s name with the team\'s identity.', 'hard'),
    c('senators', 'hockey', 'Оттава Сенаторз', 'Ottawa Senators',
      'Профиль римского центуриона в лавровом венке украшает форму столичного канадского клуба.',
      'The profile of a Roman centurion in a laurel wreath adorns the Canadian capital\'s NHL jerseys.', 'hard'),
    c('bluejackets', 'hockey', 'Коламбус Блю Джекетс', 'Columbus Blue Jackets',
      'Звёздная лента вокруг серебряной звезды посвящена истории штата Огайо.',
      'The star-spangled ribbon wrapping a silver star honors Ohio\'s historical heritage.', 'hard'),
    c('jets', 'hockey', 'Виннипег Джетс', 'Winnipeg Jets',
      'Истребитель на фоне кленового листа отдаёт дань авиационной истории Манитобы.',
      'The fighter jet overlaid on a maple leaf pays tribute to Manitoba\'s aviation heritage.', 'hard'),
    c('torpedo', 'hockey', 'Торпедо НН', 'Torpedo Nizhny Novgorod',
      'Олень с городского герба Нижнего Новгорода украшает форму волжского хоккейного клуба.',
      'The stag from Nizhny Novgorod\'s coat of arms adorns the Volga club\'s hockey jerseys.', 'hard'),
    c('spartakhockey', 'hockey', 'Спартак Хоккей', 'Spartak Moscow Hockey',
      'Гладиатор в шлеме и красно-белый ромб являются фирменными знаками хоккейного «Спартака».',
      'A helmeted gladiator and the red-and-white diamond are signatures of Spartak Moscow hockey.', 'hard'),
    c('admiral', 'hockey', 'Адмирал', 'Admiral Vladivostok',
      'Морской якорь и штурвал в тёмно-синих тонах отражают статус Владивостока как порта Тихого океана.',
      'The naval anchor and helm in deep blue reflect Vladivostok\'s identity as a Pacific port city.', 'hard'),
    c('severstal', 'hockey', 'Северсталь', 'Severstal Cherepovets',
      'Рысь в жёлто-чёрной гамме является главным маскотом и символом клуба из Череповца.',
      'The lynx in yellow-and-black colors serves as the signature mascot of the Cherepovets club.', 'hard'),
    c('neftekhimik', 'hockey', 'Нефтехимик', 'Neftekhimik Nizhnekamsk',
      'Волк в сине-белых цветах символизирует командную сплочённость нижнекамского клуба.',
      'The wolf in blue-and-white colors symbolizes the pack mentality of the Nizhnekamsk club.', 'hard'),
    c('dinamominsk', 'hockey', 'Динамо Минск', 'Dinamo Minsk',
      'Зубр — могучий лесной великан Беловежской пущи и главный символ минского клуба.',
      'The European bison of Bialowieza Forest serves as the mighty emblem of the Minsk club.', 'marathon'),
    c('canadiens', 'hockey', 'Монреаль Канадиенс', 'Montreal Canadiens',
      'Самый титулованный клуб в истории НХЛ, завоевавший 24 Кубка Стэнли.',
      'The most decorated franchise in NHL history, having won 24 Stanley Cup championships.', 'marathon')
  ];

  function pick(arr, n) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, n);
  }

  function wrongsFor(item) {
    let pool = CLUBS.filter(x => x.code !== item.code && x.sport === item.sport && x.diff === item.diff);
    if (pool.length < 3) pool = CLUBS.filter(x => x.code !== item.code && x.sport === item.sport);
    return pick(pool, 3).map(x => x.a);
  }

  const STEM_FB = T('Какой футбольный клуб изображён на эмблеме?', 'Which football club is shown on the crest?');
  const STEM_HK = T('Какой хоккейный клуб изображён на эмблеме?', 'Which hockey club is shown on the crest?');

  window.QWClubs = {
    CLUBS,
    rebuild() {
      const D = window.QWData;
      if (D && D.MODES && D.MODES.clubs) {
        D.MODES.clubs.items = CLUBS.map(x => ({
          code: x.code, sport: x.sport, stem: x.sport === 'hockey' ? STEM_HK : STEM_FB,
          a: x.a, w: wrongsFor(x), art: x.art, info: x.info, diff: x.diff
        }));
      }
    }
  };
  window.QWClubs.rebuild();
})();
