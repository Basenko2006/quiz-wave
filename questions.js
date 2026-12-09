window.QWData = (function () {
  'use strict';
  const T = (ru, en) => ({ ru, en });
  const q = (text, a, w, info, diff) => ({ text, a, w, info, diff: diff || 'easy' });
  const vq = (a, w, art, info, diff) => ({ a, w, art, info, diff: diff || 'easy' });

  function svg(inner) {
    return '<svg viewBox="0 0 200 120" xmlns="http://w3.org" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>';
  }
  function star(cx, cy, r, fill) {
    let p = '';
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r;
      p += (cx + Math.cos(ang) * rr).toFixed(1) + ',' + (cy + Math.sin(ang) * rr).toFixed(1) + ' ';
    }
    return '<polygon points="' + p.trim() + '" fill="' + fill + '"/>';
  }
  const bg = c => '<rect width="200" height="120" fill="' + c + '"/>';

  const FLAGS = {
    fr: { n: T('Франция', 'France'), gen: T('Франции', 'France'), t: 'v', c: ['#0055A4', '#FFFFFF', '#EF4135'], f: T('Триколор Франции появился во время Великой французской революции 1789 года.', 'The French tricolour originated during the 1789 Revolution.') },
    de: { n: T('Германия', 'Germany'), gen: T('Германии', 'Germany'), t: 'h', c: ['#000000', '#DD0000', '#FFCE00'], f: T('Цвета флага Германии восходят к мундирам добровольцев 1813 года.', 'Germany’s colours trace back to volunteer uniforms of 1813.') },
    it: { n: T('Италия', 'Italy'), gen: T('Италии', 'Italy'), t: 'v', c: ['#009246', '#FFFFFF', '#CE2B37'], f: T('Итальянский триколор вдохновлён французским и был принят в 1797 году.', 'Inspired by the French flag, Italy adopted its tricolour in 1797.') },
    ru: { n: T('Россия', 'Russia'), gen: T('России', 'Russia'), t: 'h', c: ['#FFFFFF', '#0039A6', '#D52B1E'], f: T('Бело-сине-красный флаг впервые подняли на русском корабле «Орёл» в 1668 году.', 'The white-blue-red flag was first raised on the Russian ship Oryol in 1668.') },
    nl: { n: T('Нидерланды', 'Netherlands'), gen: T('Нидерландов', 'the Netherlands'), t: 'h', c: ['#AE1C28', '#FFFFFF', '#21468B'], f: T('Флаг Нидерландов — старейший триколор в мире, используемый до сих пор.', 'The Dutch flag is the oldest tricolour still in continuous use.') },
    pl: { n: T('Польша', 'Poland'), gen: T('Польши', 'Poland'), t: 'h', c: ['#FFFFFF', '#DC143C'], f: T('Белый и красный цвета происходят от герба Польши — белого орла на красном щите.', 'White and red come from Poland’s coat of arms: a white eagle on red.') },
    ua: { n: T('Украина', 'Ukraine'), gen: T('Украины', 'Ukraine'), t: 'h', c: ['#0057B7', '#FFD700'], f: T('Синяя и жёлтая полосы символизируют чистое небо и пшеничные поля.', 'Blue and yellow symbolise clear skies and wheat fields.') },
    es: { n: T('Испания', 'Spain'), gen: T('Испании', 'Spain'), t: 'h', c: ['#AA151B', '#F1BF00', '#AA151B'], r: [1, 2, 1], f: T('Жёлтая полоса на флаге Испании вдвое шире каждой из красных.', 'Spain’s yellow stripe is twice as wide as each red stripe.') },
    ar: { n: T('Аргентина', 'Argentina'), gen: T('Аргентины', 'Argentina'), t: 'h', c: ['#74ACDF', '#FFFFFF', '#74ACDF'], sun: true, f: T('«Майское солнце» в центре флага Аргентины имеет ровно 32 луча.', 'The Sun of May on Argentina’s flag has 32 rays.') },
    jp: { n: T('Япония', 'Japan'), gen: T('Японии', 'Japan'), s: 'jp', f: T('Красный круг в центре флага Японии называется «Хиномару» — солнечный диск.', 'The red disc on Japan’s flag is called Hinomaru — circle of the sun.') },
    se: { n: T('Швеция', 'Sweden'), gen: T('Швеции', 'Sweden'), nd: ['#006AA7', '#FECC00'], f: T('Скандинавский крест на флаге Швеции смещён ближе к древку.', 'The Nordic cross on Sweden’s flag is shifted toward the hoist.') },
    no: { n: T('Норвегия', 'Norway'), gen: T('Норвегии', 'Norway'), nd: ['#BA0C2F', '#FFFFFF', '#00205B'], f: T('Флаг Норвегии называют «матерью всех флагов», так как в нём спрятаны ещё 6 флагов.', 'Norway’s flag contains the designs of six other national flags.') },
    fi: { n: T('Финляндия', 'Finland'), gen: T('Финляндии', 'Finland'), nd: ['#FFFFFF', '#003580'], f: T('Синий крест символизирует тысячи озёр Финляндии, а белый — снег.', 'Blue stands for Finland’s lakes and white for winter snow.') },
    dk: { n: T('Дания', 'Denmark'), gen: T('Дании', 'Denmark'), nd: ['#C8102E', '#FFFFFF'], f: T('Даннеброг — старейший непрерывно используемый государственный флаг (с XIII века).', 'Dannebrog is the oldest continuously used national flag, dating to the 13th century.') },
    gr: { n: T('Греция', 'Greece'), gen: T('Греции', 'Greece'), s: 'gr', f: T('Девять полос на флаге Греции соответствуют девяти слогам девиза «Свобода или смерть».', 'The nine stripes match the nine syllables of "Freedom or Death".') },
    tr: { n: T('Турция', 'Turkey'), gen: T('Турции', 'Turkey'), s: 'tr', f: T('Полумесяц и звезда — исторические символы Малой Азии и Византии.', 'The crescent and star have been symbols of Asia Minor for centuries.') },
    ch: { n: T('Швейцария', 'Switzerland'), gen: T('Швейцарии', 'Switzerland'), s: 'ch', f: T('Швейцария и Ватикан — единственные страны с квадратным государственным флагом.', 'Switzerland and Vatican City are the only countries with square flags.') },
    cz: { n: T('Чехия', 'Czechia'), gen: T('Чехии', 'Czechia'), s: 'cz', f: T('Синий треугольник добавили в 1920 году, чтобы отличать флаг от польского.', 'The blue triangle was added in 1920 to distinguish it from Poland’s flag.') }
  };
  const FLAG_KEYS = Object.keys(FLAGS);
  function flagSVG(code, fake) {
    const s = FLAGS[code]; if (!s) return '';
    let inner = '';
    if (s.t === 'v') {
      let c = s.c.slice(); if (fake) c.reverse();
      const w = 200 / c.length;
      inner = c.map((col, i) => '<rect x="' + (i * w) + '" width="' + (w + .6) + '" height="120" fill="' + col + '"/>').join('');
    } else if (s.t === 'h') {
      let c = s.c.slice(); if (fake) c = c.slice().reverse();
      const r = s.r || c.map(() => 1), tot = r.reduce((a, b) => a + b, 0);
      let y = 0;
      inner = c.map((col, i) => {
        const h = 120 * r[i] / tot;
        const out = '<rect y="' + y + '" width="200" height="' + (h + .6) + '" fill="' + col + '"/>';
        y += h; return out;
      }).join('');
      if (s.sun) inner += '<circle cx="100" cy="60" r="13" fill="#F6B40E"/>';
    } else if (s.nd) {
      let a = s.nd[0], b = s.nd[1]; if (fake) { const t = a; a = b; b = t; }
      inner = bg(a) + '<rect x="60" width="24" height="120" fill="' + b + '"/><rect y="48" width="200" height="24" fill="' + b + '"/>';
      if (s.nd[2]) inner += '<rect x="66" width="12" height="120" fill="' + s.nd[2] + '"/><rect y="54" width="200" height="12" fill="' + s.nd[2] + '"/>';
    } else if (s.s === 'jp') {
      inner = bg('#FFFFFF') + '<circle cx="' + (fake ? 132 : 100) + '" cy="60" r="36" fill="#BC002D"/>';
    } else if (s.s === 'gr') {
      const st = 120 / 9; inner = '';
      for (let i = 0; i < 9; i++) inner += '<rect y="' + (i * st) + '" width="200" height="' + (st + .5) + '" fill="' + (i % 2 ? '#FFFFFF' : '#0D5EAF') + '"/>';
      inner += '<rect width="' + (st * 5) + '" height="' + (st * 5) + '" fill="' + (fake ? '#FFFFFF' : '#0D5EAF') + '"/><rect x="' + (st * 2) + '" width="' + st + '" height="' + (st * 5) + '" fill="' + (fake ? '#0D5EAF' : '#FFFFFF') + '"/><rect y="' + (st * 2) + '" width="' + (st * 5) + '" height="' + st + '" fill="' + (fake ? '#0D5EAF' : '#FFFFFF') + '"/>';
    } else if (s.s === 'tr') {
      inner = bg('#E30A17') + '<circle cx="' + (fake ? 92 : 78) + '" cy="60" r="30" fill="#fff"/><circle cx="' + (fake ? 104 : 88) + '" cy="60" r="24" fill="#E30A17"/>' + star(122, 60, 15, '#fff');
    } else if (s.s === 'ch') {
      inner = bg('#D52B1E') + (fake ? '<rect x="84" y="24" width="32" height="72" fill="#fff" transform="rotate(45 100 60)"/><rect x="64" y="44" width="72" height="32" fill="#fff" transform="rotate(45 100 60)"/>' : '<rect x="84" y="24" width="32" height="72" fill="#fff"/><rect x="64" y="44" width="72" height="32" fill="#fff"/>');
    } else if (s.s === 'cz') {
      inner = bg('#FFFFFF') + '<rect y="60" width="200" height="60" fill="#D7141A"/><polygon points="0,0 ' + (fake ? 60 : 100) + ',60 0,120" fill="#11457E"/>';
    }
    return svg(inner + '<rect x="1" y="1" width="198" height="118" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2"/>');
  }

  function renderArt(key) {
    if (!key) return '';
    if (key.startsWith('flag:')) return flagSVG(key.slice(5), false);
    if (key.startsWith('flagfake:')) return flagSVG(key.slice(9), true);
    return '<img src="' + key + '" alt="" loading="eager">';
  }

  const GENRES = [
    { id: 'fake', ru: 'Правда или Миф', en: 'Truth or Myth', tag: T('Отличи правду от вымысла', 'Separate fact from fiction'), desc: T('Флаги, логотипы и кадры: где правда, а где работа нейросети.', 'Flags, logos and frames: what is real and what is AI-generated.') },
    { id: 'sport', ru: 'Спорт: Футбол и Хоккей', en: 'Sport: Football & Hockey', tag: T('Знаешь состав? Докажи на льду и поле', 'Know the roster? Prove it on ice and pitch'), desc: T('Футболисты, клубы, стадионы, арены и текстовые викторины по футболу и хоккею.', 'Players, clubs, stadiums, arenas and football/hockey trivia.') },
    { id: 'cinema', ru: 'Кино и Сериалы', en: 'Movies & Series', tag: T('Кадры, цитаты и вечная классика', 'Frames, quotes and timeless classics'), desc: T('Угадай фильм по кадру, вспомни советскую классику и сериалы.', 'Guess films from frames, recall Soviet classics and cartoons.') },
    { id: 'anime', ru: 'Аниме', en: 'Anime', tag: T('Тайтлы, герои и знание лора', 'Titles, heroes and lore'), desc: T('Персонажи, кадры из тайтлов и текстовая викторина для фанатов аниме.', 'Characters, anime frames and trivia for anime fans.') },
    { id: 'games', ru: 'Видеоигры', en: 'Video Games', tag: T('Кадры, герои и игровая викторина', 'Frames, heroes and gaming quiz'), desc: T('Угадай игру по кадру, героя по внешности или проверь знания в игровой викторине.', 'Guess the game, the hero or test your gaming knowledge.') },
    { id: 'history', ru: 'Мир и История', en: 'World & History', tag: T('Даты, личности и империи', 'Dates, figures and empires'), desc: T('Важные даты, великие личности, эпохи и поворотные события.', 'Key dates, great figures, eras and turning points.') }
  ];
  const BRANDS = [
    { id: 'nike', n: T('Nike', 'Nike'), f: T('Знаменитый «свуш» Nike в 1971 году нарисовала студентка за 35 долларов.', 'The Nike Swoosh was drawn in 1971 by a student for $35.') },
    { id: 'adidas', n: T('Adidas', 'Adidas'), f: T('Три полоски Adidas символизируют гору — препятствия, которые преодолевают спортсмены.', 'Adidas’s three stripes form a mountain symbolising athletic challenges.') },
    { id: 'apple', n: T('Apple', 'Apple'), f: T('Надкушенный край у яблока Apple сделали, чтобы логотип не путали с вишней.', 'The bite in the Apple logo prevents it from being mistaken for a cherry.') },
    { id: 'mcdonalds', n: T("McDonald's", "McDonald's"), f: T('Золотые арки повторяли архитектуру первых ресторанов сети в 1950-х.', 'The Golden Arches echoed the architecture of the earliest restaurants.') },
    { id: 'audi', n: T('Audi', 'Audi'), f: T('Четыре кольца означают слияние четырёх немецких автопроизводителей в 1932 году.', 'The four rings represent the 1932 merger of four German automakers.') },
    { id: 'mercedes', n: T('Mercedes-Benz', 'Mercedes-Benz'), f: T('Трёхлучевая звезда символизирует господство моторов на земле, в воде и в воздухе.', 'The three-pointed star stands for engines on land, sea and air.') },
    { id: 'bmw', n: T('BMW', 'BMW'), f: T('Сине-белые сектора повторяют цвета флага Баварии.', 'BMW’s blue and white quadrants reflect the Bavarian flag.') },
    { id: 'pepsi', n: T('Pepsi', 'Pepsi'), f: T('Красно-бело-синий круг появился у Pepsi в 1940-х годах.', 'Pepsi adopted its red, white and blue globe in the 1940s.') },
    { id: 'toyota', n: T('Toyota', 'Toyota'), f: T('Три овала в эмблеме складываются в букву T и символизируют доверие.', 'Three overlapping ovals form a T and represent trust.') },
    { id: 'starbucks', n: T('Starbucks', 'Starbucks'), f: T('На логотипе Starbucks изображена двухвостая сирена из морских мифов.', 'The Starbucks emblem depicts a twin-tailed siren.') },
    { id: 'puma', n: T('Puma', 'Puma'), f: T('Компанию Puma основал Рудольф Дасслер — брат основателя Adidas.', 'Puma was founded by Rudolf Dassler, brother of Adidas founder Adi Dassler.') },
    { id: 'playstation', n: T('PlayStation', 'PlayStation'), f: T('Буква S лежит в тени стоящей буквы P, создавая 3D-иллюзию.', 'The flat S forms the shadow of the upright P to create a 3D illusion.') }
  ];

  const AI_PAIRS = [
    { id: '01', f: T('Нейросети часто путают мелкие детали: пальцы, серьги или нечитаемый текст.', 'AI often struggles with fine details like fingers, earrings or garbled text.') },
    { id: '02', f: T('Проверяй отражения в воде и стёклах — генераторы часто рисуют их нефизично.', 'Check reflections in water and glass — generators render them inconsistently.') },
    { id: '03', f: T('На фото реального города вывески имеют осмысленные буквы, у ИИ — набор символов.', 'In real street photos signs have readable letters; AI produces gibberish.') },
    { id: '04', f: T('Слишком гладкая «пластиковая» кожа и одинаковый блик в глазах — признак генерации.', 'Overly smooth skin and identical eye catchlights are common AI tells.') },
    { id: '05', f: T('У животных на ИИ-картинках нередко сливаются усы или не совпадает рисунок шерсти.', 'AI animals often have fused whiskers or asymmetrical fur patterns.') },
    { id: '06', f: T('Прямые линии архитектуры (карнизы, рамы) в реальности строго параллельны.', 'Architectural lines stay strictly straight in real photographs.') },
    { id: '07', f: T('Тени на настоящем снимке всегда падают в одну сторону от источника света.', 'Shadows in a real photo always fall consistently from the light source.') },
    { id: '08', f: T('Складки одежды на живом фото имеют естественные микродефекты.', 'Real fabric folds show natural micro-imperfections.') },
    { id: '09', f: T('Нейросеть часто превращает дальних прохожих на фоне в размытые силуэты.', 'AI often turns distant pedestrians into distorted shapes.') },
    { id: '10', f: T('Реальные пейзажи не выглядят как глянцевый рендер с кислотной подсветкой.', 'Real landscapes have natural lighting rather than glossy render glow.') }
  ];
  const MODES = {
    flags: {
      genre: 'fake', type: 'quad', icon: 'i-flag', name: T('Флаги', 'Flags'),
      stem: T('Чей это флаг?', 'Whose flag is this?'),
      items: FLAG_KEYS.map(k => ({ a: FLAGS[k].n, art: 'flag:' + k, info: FLAGS[k].f, diff: 'easy' }))
    },
    'flag-original': {
      genre: 'fake', type: 'versus', icon: 'i-eye', name: T('Найди оригинал флага', 'Find the real flag'),
      items: FLAG_KEYS.map(k => ({
        flag: k,
        stem: T('Где настоящий флаг ' + FLAGS[k].gen.ru + '?', 'Which one is the real flag of ' + FLAGS[k].gen.en + '?'),
        info: FLAGS[k].f, diff: 'easy'
      }))
    },
    myth: {
      genre: 'fake', type: 'duo', icon: 'i-target', name: T('Миф или Правда', 'Myth or Truth'),
      options: [T('МИФ', 'MYTH'), T('ПРАВДА', 'TRUTH')],
      items: [
        q(T('Великая Китайская стена видна с Луны невооружённым глазом.', 'The Great Wall of China is visible from the Moon with the naked eye.'), 0, null, T('С Луны не виден ни один рукотворный объект — стена слишком узкая.', 'No man-made structure is visible from the Moon.'), 'easy'),
        q(T('Мёд может храниться тысячелетиями и не портиться.', 'Honey can be stored for millennia without spoiling.'), 1, null, T('Низкая влажность и высокая кислотность мешают бактериям размножаться.', 'Low moisture and natural acidity prevent bacteria growth.'), 'easy'),
        q(T('У осьминога три сердца.', 'An octopus has three hearts.'), 1, null, T('Два сердца качают кровь через жабры, а третье — по всему телу.', 'Two hearts pump blood through the gills and the third circulates it.'), 'easy'),
        q(T('Молния никогда не бьёт дважды в одно место.', 'Lightning never strikes the same place twice.'), 0, null, T('В Эмпайр-стейт-билдинг молния попадает в среднем 20–25 раз в год.', 'The Empire State Building is struck about 20–25 times a year.'), 'easy'),
        q(T('Бананы с точки зрения ботаники — ягоды.', 'Botanically, bananas are berries.'), 1, null, T('Банан развивается из одного цветка с одной завязью, а вот клубника — нет.', 'Bananas develop from a single ovary, whereas strawberries do not.'), 'mid'),
        q(T('Люди используют только 10% своего мозга.', 'Humans use only 10% of their brain.'), 0, null, T('МРТ показывает, что задействованы все области мозга, просто в разное время.', 'Brain scans show all regions are active throughout the day.'), 'easy'),
        q(T('Венера — самая горячая планета Солнечной системы.', 'Venus is the hottest planet in the Solar System.'), 1, null, T('Плотная атмосфера Венеры разогревает поверхность до +465 °C.', 'Venus’s dense atmosphere traps heat up to 465 °C.'), 'mid'),
        q(T('Память золотой рыбки длится всего три секунды.', 'A goldfish memory lasts only three seconds.'), 0, null, T('Золотые рыбки помнят события месяцами и способны обучаться трюкам.', 'Goldfish retain memories for months and learn routines.'), 'easy'),
        q(T('Акулы появились на Земле раньше деревьев.', 'Sharks appeared on Earth before trees.'), 1, null, T('Акулы жили более 400 млн лет назад, а деревья появились около 350 млн лет назад.', 'Sharks date back over 400 Mya, trees appeared ~350 Mya.'), 'mid'),
        q(T('В открытом космосе можно услышать громкий взрыв.', 'You can hear a loud explosion in open space.'), 0, null, T('Звуковым волнам нужна среда, в вакууме царит полная тишина.', 'Sound waves need a medium; outer space is silent.'), 'easy'),
        q(T('Пингвины в дикой природе живут только в Антарктиде.', 'Wild penguins live only in Antarctica.'), 0, null, T('Галапагосский пингвин обитает прямо на экваторе.', 'The Galápagos penguin lives right at the equator.'), 'mid'),
        q(T('Эверест — самая высокая гора от подножия до вершины.', 'Everest is the tallest mountain from base to summit.'), 0, null, T('Мауна-Кеа на Гавайях выше Эвереста на 1,3 км, если мерить от океанского дна.', 'Mauna Kea is 1.3 km taller when measured from the ocean floor.'), 'hard')
      ]
    },
    'ai-real': {
      genre: 'fake', type: 'versus', icon: 'i-sparkle', name: T('Нейросеть или Реал', 'AI or Real'),
      stem: T('Какое изображение создала нейросеть?', 'Which image was generated by AI?'),
      items: AI_PAIRS.map(p => ({ aiImg: 'img/ai/ai_' + p.id + '.webp', realImg: 'img/ai/real_' + p.id + '.webp', info: p.f, diff: 'easy' }))
    },
    brands: {
      genre: 'fake', type: 'quad', icon: 'i-star', name: T('Логотипы брендов', 'Brand logos'),
      stem: T('Какой бренд скрывается за этим логотипом?', 'Which brand is behind this logo?'),
      items: BRANDS.map(b => vq(b.n, null, 'img/brands/' + b.id + '.webp', b.f, 'easy'))
    },
    footballers: {
      genre: 'sport', type: 'quad', icon: 'i-user', name: T('Футболисты', 'Footballers'),
      items: [
        q(T('Кто выиграл «Золотой мяч» 2023 года?', 'Who won the 2023 Ballon d\'Or?'), T('Лионель Месси', 'Lionel Messi'), [T('Эрлинг Холанд', 'Erling Haaland'), T('Килиан Мбаппе', 'Kylian Mbappé'), T('Карим Бензема', 'Karim Benzema')], T('Для Месси эта награда стала восьмой в карьере — абсолютный рекорд.', 'This was Messi’s record eighth Ballon d’Or.'), 'easy'),
        q(T('За какой клуб Мбаппе играл до перехода в «Реал»?', 'Which club did Mbappé play for before Real Madrid?'), T('ПСЖ', 'PSG'), [T('Монако', 'Monaco'), T('Лилль', 'Lille'), T('Марсель', 'Marseille')], T('Мбаппе провёл в ПСЖ семь сезонов и стал лучшим бомбардиром в истории клуба.', 'Mbappé spent seven seasons at PSG and became their all-time top scorer.'), 'easy'),
        q(T('Автор легендарного гола «рукой Бога» на ЧМ-1986.', 'Scorer of the "Hand of God" goal at the 1986 World Cup.'), T('Диего Марадона', 'Diego Maradona'), [T('Пеле', 'Pelé'), T('Зико', 'Zico'), T('Ромарио', 'Romário')], T('В том же матче против Англии Марадона забил и «Гол столетия», обыграв полкоманды.', 'In the same match against England, Maradona also scored the Goal of the Century.'), 'easy'),
        q(T('Рекордсмен по голам на чемпионатах мира (16 мячей).', 'All-time World Cup top scorer (16 goals).'), T('Мирослав Клозе', 'Miroslav Klose'), [T('Роналдо', 'Ronaldo'), T('Герд Мюллер', 'Gerd Müller'), T('Жюст Фонтен', 'Just Fontaine')], T('Клозе побил рекорд бразильца Роналдо на победном для Германии ЧМ-2014.', 'Klose broke Ronaldo’s record during Germany’s 2014 World Cup triumph.'), 'mid'),
        q(T('Кто забил 5 голов за 9 минут в матче за «Баварию»?', 'Who scored 5 goals in 9 minutes for Bayern?'), T('Роберт Левандовски', 'Robert Lewandowski'), [T('Томас Мюллер', 'Thomas Müller'), T('Арьен Роббен', 'Arjen Robben'), T('Харри Кейн', 'Harry Kane')], T('Это произошло в сентябре 2015 года в игре против «Вольфсбурга» после выхода на замену.', 'He achieved this off the bench against Wolfsburg in September 2015.'), 'mid'),
        q(T('Какому футболисту принадлежит прозвище CR7?', 'Which footballer is known as CR7?'), T('Криштиану Роналду', 'Cristiano Ronaldo'), [T('Кака', 'Kaká'), T('Роберто Карлос', 'Roberto Carlos'), T('Луиш Фигу', 'Luís Figo')], T('CR7 объединяет инициалы Криштиану Роналду и его культовый 7-й номер.', 'CR7 combines Cristiano Ronaldo’s initials with his iconic number 7.'), 'easy'),
        q(T('Египетский нападающий и лидер атак «Ливерпуля».', 'The Egyptian forward and attacking leader of Liverpool.'), T('Мохаммед Салах', 'Mohamed Salah'), [T('Садио Мане', 'Sadio Mané'), T('Рияд Марез', 'Riyad Mahrez'), T('Омар Мармуш', 'Omar Marmoush')], T('Салах трижды становился лучшим бомбардиром Английской Премьер-лиги.', 'Salah has won the Premier League Golden Boot three times.'), 'easy'),
        q(T('Норвежский форвард «Манчестер Сити», побивший рекорд голов за сезон АПЛ.', 'Norwegian Man City striker who broke the single-season PL scoring record.'), T('Эрлинг Холанд', 'Erling Haaland'), [T('Мартин Эдегор', 'Martin Ødegaard'), T('Александр Сёрлот', 'Alexander Sørloth'), T('Уле Гуннар Сульшер', 'Ole Gunnar Solskjær')], T('В дебютном сезоне АПЛ 2022/23 Холанд забил 36 мячей в 35 матчах.', 'Haaland scored 36 goals in 35 matches during his debut 2022/23 PL campaign.'), 'easy'),
        q(T('Кто стал обладателем «Золотого мяча» 2024 года?', 'Who won the 2024 Ballon d\'Or?'), T('Родри', 'Rodri'), [T('Винисиус Жуниор', 'Vinícius Júnior'), T('Джуд Беллингем', 'Jude Bellingham'), T('Дани Карвахаль', 'Dani Carvajal')], T('Родри стал первым опорным полузащитником с 1990 года, взявшим этот трофей.', 'Rodri became the first defensive midfielder since 1990 to win the award.'), 'mid'),
        q(T('Вратарь, единственный в истории получивший «Золотой мяч».', 'The only goalkeeper in history to win the Ballon d\'Or.'), T('Лев Яшин', 'Lev Yashin'), [T('Джанлуиджи Буффон', 'Gianluigi Buffon'), T('Мануэль Нойер', 'Manuel Neuer'), T('Икер Касильяс', 'Iker Casillas')], T('Лев Яшин получил награду в 1963 году; за игру в чёрном свитере его звали «Чёрным пауком».', 'Yashin won it in 1963 and was nicknamed the Black Spider for his all-black kit.'), 'easy')
      ]
    },
    clubs: {
      genre: 'sport', type: 'quad', icon: 'i-shield', name: T('Клубы', 'Clubs'),
      items: [
        q(T('Английский клуб с прозвищем «Красные дьяволы».', 'English club nicknamed the Red Devils.'), T('Манчестер Юнайтед', 'Manchester United'), [T('Ливерпуль', 'Liverpool'), T('Арсенал', 'Arsenal'), T('Челси', 'Chelsea')], T('Прозвище «Красные дьяволы» закрепил за клубом тренер Мэтт Басби в 1960-х.', 'Manager Matt Busby adopted the Red Devils nickname in the 1960s.'), 'easy'),
        q(T('Каталонский гранд с девизом «Больше, чем клуб».', 'Catalan giant with the motto "More than a club".'), T('Барселона', 'Barcelona'), [T('Реал Мадрид', 'Real Madrid'), T('Атлетико', 'Atlético Madrid'), T('Севилья', 'Sevilla')], T('Девиз «Més que un club» отражает культурную и общественную роль «Барсы» в Каталонии.', 'Més que un club reflects Barça’s cultural role in Catalonia.'), 'easy'),
        q(T('Туринский клуб, играющий в чёрно-белую полоску.', 'Turin club playing in black and white stripes.'), T('Ювентус', 'Juventus'), [T('Торино', 'Torino'), T('Интер', 'Inter'), T('Милан', 'Milan')], T('Чёрно-белую форму «Ювентус» позаимствовал в 1903 году у английского «Ноттс Каунти».', 'Juventus took its black-and-white stripes from English club Notts County in 1903.'), 'easy'),
        q(T('Лондонский клуб с прозвищем «Канониры».', 'London club nicknamed the Gunners.'), T('Арсенал', 'Arsenal'), [T('Тоттенхэм', 'Tottenham'), T('Вест Хэм', 'West Ham'), T('Фулхэм', 'Fulham')], T('Клуб основали рабочие артиллерийского завода «Ройал Арсенал» в 1886 году.', 'Founded in 1886 by workers at the Royal Arsenal armament factory.'), 'easy'),
        q(T('Шотландский клуб из Глазго в бело-зелёную горизонтальную полоску.', 'Glasgow club playing in green and white horizontal hoops.'), T('Селтик', 'Celtic'), [T('Рейнджерс', 'Rangers'), T('Абердин', 'Aberdeen'), T('Хартс', 'Hearts')], T('В 1967 году «Селтик» стал первым британским клубом, выигравшим Кубок европейских чемпионов.', 'In 1967 Celtic became the first British club to win the European Cup.'), 'mid'),
        q(T('Дортмундский клуб, знаменитый фанатской трибуной «Жёлтая стена».', 'Dortmund club famous for its "Yellow Wall" stand.'), T('Боруссия Дортмунд', 'Borussia Dortmund'), [T('Шальке 04', 'Schalke 04'), T('Бавария', 'Bayern Munich'), T('Байер', 'Bayer Leverkusen')], T('Южная трибуна «Сигнал Идуна Парк» вмещает почти 25 000 стоячих зрителей.', 'The South Stand at Signal Iduna Park holds nearly 25,000 standing fans.'), 'mid'),
        q(T('Лиссабонский клуб, перед матчами которого над стадионом летает орёл.', 'Lisbon club where an eagle flies over the stadium before kick-off.'), T('Бенфика', 'Benfica'), [T('Порту', 'Porto'), T('Спортинг', 'Sporting CP'), T('Брага', 'Braga')], T('Орёл по имени Витория символизирует эмблему клуба и садится прямо на герб в центре поля.', 'The eagle Vitória lands right on the club crest in the centre circle.'), 'mid'),
        q(T('Какой клуб выиграл больше всего титулов Лиги чемпионов УЕФА?', 'Which club has won the most UEFA Champions League titles?'), T('Реал Мадрид', 'Real Madrid'), [T('Милан', 'AC Milan'), T('Бавария', 'Bayern Munich'), T('Ливерпуль', 'Liverpool')], T('Мадридский «Реал» выигрывал главный еврокубок 15 раз.', 'Real Madrid has lifted the European Cup/Champions League 15 times.'), 'easy')
      ]
    },
    stadiums: {
      genre: 'sport', type: 'quad', icon: 'i-globe', name: T('Стадионы', 'Stadiums'),
      stem: T('Какой стадион изображён на фото?', 'Which stadium is shown in the photo?'),
      items: [
        vq(T('Камп Ноу', 'Camp Nou'), [T('Сантьяго Бернабеу', 'Santiago Bernabéu'), T('Месталья', 'Mestalla'), T('Метрополитано', 'Metropolitano')], 'img/stadiums/camp_nou.webp', T('«Камп Ноу» в Барселоне — крупнейший футбольный стадион Европы (почти 100 тыс. мест).', 'Camp Nou in Barcelona is Europe’s largest football stadium.'), 'easy'),
        vq(T('Сантьяго Бернабеу', 'Santiago Bernabéu'), [T('Камп Ноу', 'Camp Nou'), T('Сан-Сиро', 'San Siro'), T('Альянц Арена', 'Allianz Arena')], 'img/stadiums/bernabeu.webp', T('После реконструкции мадридский «Сантьяго Бернабеу» получил раздвижную крышу и выдвижное поле.', 'The renovated Bernabéu features a retractable roof and pitch.'), 'easy'),
        vq(T('Олд Траффорд', 'Old Trafford'), [T('Этихад', 'Etihad'), T('Энфилд', 'Anfield'), T('Стэмфорд Бридж', 'Stamford Bridge')], 'img/stadiums/old_trafford.webp', T('Бобби Чарльтон назвал домашнюю арену «Манчестер Юнайтед» «Театром мечты».', 'Bobby Charlton nicknamed Man United’s home the Theatre of Dreams.'), 'easy'),
        vq(T('Альянц Арена', 'Allianz Arena'), [T('Сигнал Идуна Парк', 'Signal Iduna Park'), T('Олимпиаштадион', 'Olympiastadion'), T('Уэмбли', 'Wembley')], 'img/stadiums/allianz.webp', T('Фасад мюнхенской «Альянц Арены» подсвечивается красным во время матчей «Баварии».', 'Allianz Arena’s facade glows red when Bayern Munich play at home.'), 'easy'),
        vq(T('Уэмбли', 'Wembley'), [T('Эмирейтс', 'Emirates'), T('Тоттенхэм Стэдиум', 'Tottenham Stadium'), T('Лужники', 'Luzhniki')], 'img/stadiums/wembley.webp', T('Стальная арка «Уэмбли» высотой 133 метра видна почти из любой точки Лондона.', 'Wembley’s 133-metre steel arch is a London landmark.'), 'mid'),
        vq(T('Сан-Сиро', 'San Siro'), [T('Олимпийский стадион', 'Stadio Olimpico'), T('Маракана', 'Maracanã'), T('Парк де Пренс', 'Parc des Princes')], 'img/stadiums/san_siro.webp', T('Миланский «Сан-Сиро» делят два главных соперника — «Интер» и «Милан».', 'Milan’s San Siro is shared by rivals Inter and AC Milan.'), 'mid')
      ]
    },
    hockey: {
      genre: 'sport', type: 'quad', icon: 'i-user', name: T('Хоккеисты КХЛ/НХЛ', 'KHL/NHL players'),
      items: [
        q(T('Капитан «Питтсбург Пингвинз», играющий под №87.', 'Pittsburgh Penguins captain wearing No. 87.'), T('Сидни Кросби', 'Sidney Crosby'), [T('Евгений Малкин', 'Evgeni Malkin'), T('Крис Летанг', 'Kris Letang'), T('Марк-Андре Флёри', 'Marc-André Fleury')], T('Кросби родился 7 августа 1987 года (8/7/87), поэтому всю карьеру играет под №87.', 'Born on 8/7/87, Crosby has worn number 87 throughout his career.'), 'easy'),
        q(T('«Великая восьмёрка» и многолетний капитан «Вашингтон Кэпиталз».', 'The "Great Eight" and longtime Washington Capitals captain.'), T('Александр Овечкин', 'Alexander Ovechkin'), [T('Никлас Бэкстрём', 'Nicklas Bäckström'), T('Евгений Кузнецов', 'Evgeny Kuznetsov'), T('Сергей Фёдоров', 'Sergei Fedorov')], T('Овечкин — первый хоккеист в истории НХЛ, забросивший более 850 шайб за один клуб.', 'Ovechkin is the first NHL player to score over 850 goals with one franchise.'), 'easy'),
        q(T('Абсолютный рекордсмен НХЛ по очкам за карьеру (2857).', 'All-time NHL career points leader (2,857).'), T('Уэйн Гретцки', 'Wayne Gretzky'), [T('Марио Лемьё', 'Mario Lemieux'), T('Яромир Ягр', 'Jaromír Jágr'), T('Горди Хоу', 'Gordie Howe')], T('Номер 99 Уэйна Гретцки выведен из обращения во всех клубах НХЛ.', 'Wayne Gretzky’s number 99 is retired league-wide across the NHL.'), 'easy'),
        q(T('Капитан «Эдмонтон Ойлерз» под №97.', 'Edmonton Oilers captain wearing No. 97.'), T('Коннор Макдэвид', 'Connor McDavid'), [T('Леон Драйзайтль', 'Leon Draisaitl'), T('Натан Маккиннон', 'Nathan MacKinnon'), T('Остон Мэттьюс', 'Auston Matthews')], T('В 2024 году Макдэвид выиграл «Конн Смайт Трофи» как MVP плей-офф НХЛ.', 'McDavid won the Conn Smythe Trophy as 2024 playoff MVP.'), 'easy'),
        q(T('Российский нападающий «Тампа-Бэй Лайтнинг» под №86.', 'Russian forward of the Tampa Bay Lightning wearing No. 86.'), T('Никита Кучеров', 'Nikita Kucherov'), [T('Андрей Василевский', 'Andrei Vasilevskiy'), T('Артемий Панарин', 'Artemi Panarin'), T('Кирилл Капризов', 'Kirill Kaprizov')], T('В сезоне 2023/24 Кучеров набрал 144 очка и стал первым крайним форвардом со 100 передачами.', 'In 2023/24 Kucherov tallied 144 points with 100 assists.'), 'mid'),
        q(T('Легендарный советский вратарь, трёхкратный олимпийский чемпион, №20.', 'Legendary Soviet goaltender, 3-time Olympic champion, No. 20.'), T('Владислав Третьяк', 'Vladislav Tretiak'), [T('Владимир Мышкин', 'Vladimir Myshkin'), T('Николай Хабибулин', 'Nikolai Khabibulin'), T('Евгений Набоков', 'Evgeni Nabokov')], T('Третьяк стал первым европейским хоккеистом в Зале хоккейной славы в Торонто.', 'Tretiak was the first European player inducted into the Hockey Hall of Fame.'), 'easy')
      ]
    },
    arenas: {
      genre: 'sport', type: 'quad', icon: 'i-trophy', name: T('Ледовые арены', 'Ice arenas'),
      stem: T('Какая ледовая арена на фото?', 'Which ice arena is shown in the photo?'),
      items: [
        vq(T('Мэдисон-сквер-гарден', 'Madison Square Garden'), [T('Барклайс Центр', 'Barclays Center'), T('TD Garden', 'TD Garden'), T('Capital One Arena', 'Capital One Arena')], 'img/arenas/msg.webp', T('«Мэдисон-сквер-гарден» в Нью-Йорке называют самой известной ареной мира.', 'New York’s Madison Square Garden is billed as the World’s Most Famous Arena.'), 'easy'),
        vq(T('ЦСКА Арена', 'CSKA Arena'), [T('ВТБ Арена', 'VTB Arena'), T('Мегаспорт', 'Megasport'), T('СКА Арена', 'SKA Arena')], 'img/arenas/cska_arena.webp', T('Московская «ЦСКА Арена» принимала матчи чемпионата мира по хоккею 2016 года.', 'Moscow’s CSKA Arena hosted games of the 2016 IIHF World Championship.'), 'easy'),
        vq(T('СКА Арена', 'SKA Arena'), [T('Ледовый дворец', 'Ice Palace'), T('ЦСКА Арена', 'CSKA Arena'), T('Арена Омск', 'G-Drive Arena')], 'img/arenas/ska_arena.webp', T('«СКА Арена» в Санкт-Петербурге — крупнейший хоккейный стадион мира (более 21 500 зрителей).', 'St. Petersburg’s SKA Arena is the largest ice hockey arena in the world.'), 'mid'),
        vq(T('Белл-центр', 'Bell Centre'), [T('Скоушабэнк Арена', 'Scotiabank Arena'), T('Роджерс Арена', 'Rogers Arena'), T('T-Mobile Arena', 'T-Mobile Arena')], 'img/arenas/bell_centre.webp', T('Домашняя арена «Монреаль Канадиенс» вмещает более 21 тысячи болельщиков — рекорд НХЛ.', 'Home of the Montreal Canadiens, Bell Centre holds over 21,000 fans.'), 'hard'),
        vq(T('T-Mobile Arena', 'T-Mobile Arena'), [T('Ball Arena', 'Ball Arena'), T('Honda Center', 'Honda Center'), T('Crypto.com Arena', 'Crypto.com Arena')], 'img/arenas/tmobile.webp', T('Арена «Вегас Голден Найтс» расположена прямо рядом со знаменитым бульваром Лас-Вегас-Стрип.', 'Home of the Vegas Golden Knights right off the Las Vegas Strip.'), 'mid')
      ]
    },
    'sport-quiz': {
      genre: 'sport', type: 'quad', icon: 'i-ball', name: T('Спортивная викторина', 'Sports trivia'),
      items: [
        q(T('Сколько минут длится один период в хоккее с шайбой?', 'How many minutes is one period in ice hockey?'), T('20 минут', '20 minutes'), [T('15 минут', '15 minutes'), T('30 минут', '30 minutes'), T('25 минут', '25 minutes')], T('Матч состоит из трёх периодов по 20 минут чистого игрового времени.', 'A regulation game has three 20-minute periods of stop-time play.'), 'easy'),
        q(T('Сколько игроков одной команды одновременно находится на футбольном поле?', 'How many players per team are on a football pitch at once?'), T('11 игроков', '11 players'), [T('10 игроков', '10 players'), T('12 игроков', '12 players'), T('9 игроков', '9 players')], T('Десять полевых игроков и один вратарь — стандарт с XIX века.', 'Ten outfield players and one goalkeeper has been standard since the 19th century.'), 'easy'),
        q(T('Как называется главный трофей Континентальной хоккейной лиги (КХЛ)?', 'What is the championship trophy of the KHL called?'), T('Кубок Гагарина', 'Gagarin Cup'), [T('Кубок Стэнли', 'Stanley Cup'), T('Кубок Харламова', 'Kharlamov Cup'), T('Кубок Континента', 'Continental Cup')], T('Трофей назван в честь первого космонавта Юрия Гагарина и вручается с 2009 года.', 'Named after cosmonaut Yuri Gagarin, it has been awarded since 2009.'), 'easy'),
        q(T('Какая сборная чаще всех выигрывала чемпионат мира по футболу?', 'Which national team has won the most FIFA World Cups?'), T('Бразилия', 'Brazil'), [T('Германия', 'Germany'), T('Италия', 'Italy'), T('Аргентина', 'Argentina')], T('Сборная Бразилии становилась чемпионом мира 5 раз (1958, 1962, 1970, 1994, 2002).', 'Brazil has won the FIFA World Cup five times.'), 'easy'),
        q(T('Сколько очков даётся за победу в основное время в КХЛ и НХЛ?', 'How many points are awarded for a regulation win in the KHL and NHL?'), T('2 очка', '2 points'), [T('3 очка', '3 points'), T('1 очко', '1 point'), T('4 очка', '4 points')], T('За победу даётся 2 очка, а проигравший в овертайме или по буллитам получает 1 очко.', 'A win earns 2 points, while an OT or shootout loss earns 1 point.'), 'mid'),
        q(T('Как в футболе называется ситуация, когда игрок забивает 3 гола за матч?', 'What is it called in football when a player scores 3 goals in one match?'), T('Хет-трик', 'Hat-trick'), [T('Покер', 'Poker'), T('Дубль', 'Brace'), T('Пента-трик', 'Haul')], T('Термин пришёл из крикета XIX века, где боулеру за три выбитых калитки дарили шляпу.', 'The term originated in 19th-century cricket.'), 'easy')
      ]
    },
    'movie-frame': {
      genre: 'cinema', type: 'quad', icon: 'i-film', name: T('Кадр из кино', 'Movie frame'),
      stem: T('Из какого фильма этот кадр?', 'Which film is this frame from?'),
      items: [
        vq(T('Титаник', 'Titanic'), [T('Аватар', 'Avatar'), T('Пираты Карибского моря', 'Pirates of the Caribbean'), T('Водный мир', 'Waterworld')], 'img/cinema/titanic.webp', T('«Титаник» Джеймса Кэмерона получил 11 премий «Оскар» — рекорд, который делит только с «Бен-Гуром» и «Властелином колец».', 'James Cameron’s Titanic won 11 Academy Awards.'), 'easy'),
        vq(T('Властелин колец', 'The Lord of the Rings'), [T('Хоббит', 'The Hobbit'), T('Хроники Нарнии', 'Narnia'), T('Ведьмак', 'The Witcher')], 'img/cinema/lotr.webp', T('Все три фильма трилогии Питера Джексона снимались одновременно в Новой Зеландии.', 'All three films in Peter Jackson’s trilogy were shot simultaneously in New Zealand.'), 'easy'),
        vq(T('Гарри Поттер', 'Harry Potter'), [T('Фантастические твари', 'Fantastic Beasts'), T('Перси Джексон', 'Percy Jackson'), T('Доктор Стрэндж', 'Doctor Strange')], 'img/cinema/potter.webp', T('Для съёмок фильмов о Гарри Поттере было изготовлено более 160 пар круглых очков.', 'Over 160 pairs of round glasses were made for Harry Potter during filming.'), 'easy'),
        vq(T('Интерстеллар', 'Interstellar'), [T('Гравитация', 'Gravity'), T('Марсианин', 'The Martian'), T('Прибытие', 'Arrival')], 'img/cinema/interstellar.webp', T('Визуализация чёрной дыры Гаргантюа создавалась совместно с физиком-теоретиком Кипом Торном.', 'Gargantua’s black hole visual was built with physicist Kip Thorne.'), 'mid'),
        vq(T('Начало', 'Inception'), [T('Довод', 'Tenet'), T('Остров проклятых', 'Shutter Island'), T('Престиж', 'The Prestige')], 'img/cinema/inception.webp', T('Сцену драки в коридоре снимали в огромной вращающейся центрифуге без компьютерной графики.', 'The rotating hallway fight was filmed in a giant spinning set without CGI.'), 'mid'),
        vq(T('Пираты Карибского моря', 'Pirates of the Caribbean'), [T('Остров сокровищ', 'Treasure Island'), T('Хозяин морей', 'Master and Commander'), T('Мумия', 'The Mummy')], 'img/cinema/pirates.webp', T('Образ капитана Джека Воробья Джонни Депп во многом списал с гитариста The Rolling Stones Кита Ричардса.', 'Johnny Depp modeled Jack Sparrow largely on Rolling Stones guitarist Keith Richards.'), 'easy')
      ]
    },
    soviet: {
      genre: 'cinema', type: 'quad', icon: 'i-star', name: T('Советское кино', 'Soviet cinema'),
      stem: T('Из какого фильма эта цитата?', 'Which film is this quote from?'),
      items: [
        q(T('«Какая гадость эта ваша заливная рыба!»', '"What a nastiness this jellied fish of yours is!"'), T('Ирония судьбы', 'The Irony of Fate'), [T('Служебный роман', 'Office Romance'), T('Карнавальная ночь', 'Carnival Night'), T('Чародеи', 'Magicians')], T('Фраза была чистой импровизацией Юрия Яковлева — рыба на съёмках действительно оказалась невкусной.', 'This line was improvised by Yuri Yakovlev because the prop fish genuinely tasted awful.'), 'easy'),
        q(T('«Людк, а Людк!»', '"Lyudk, oh Lyudk!"'), T('Любовь и голуби', 'Love and Doves'), [T('Калина красная', 'The Red Snowball Tree'), T('Афоня', 'Afonya'), T('Мимино', 'Mimino')], T('Фильм Владимира Меньшова сняли в карельском городе Медвежьегорске.', 'Vladimir Menshov’s comedy was filmed in Medvezhyegorsk, Karelia.'), 'easy'),
        q(T('«Птичку жалко!»', '"Pity the birdie!"'), T('Кавказская пленница', 'Kidnapping, Caucasian Style'), [T('Операция «Ы»', 'Operation Y'), T('Бриллиантовая рука', 'The Diamond Arm'), T('12 стульев', '12 Chairs')], T('Комедия Леонида Гайдая стала лидером советского кинопроката 1967 года (76,5 млн зрителей).', 'Gaidai’s comedy topped the 1967 Soviet box office with 76.5 million viewers.'), 'easy'),
        q(T('«Я требую продолжения банкета!»', '"I demand the banquet continue!"'), T('Иван Васильевич меняет профессию', 'Ivan Vasilievich'), [T('Ирония судьбы', 'The Irony of Fate'), T('Собачье сердце', 'Heart of a Dog'), T('Гараж', 'The Garage')], T('Фильм снят по пьесе Михаила Булгакова «Иван Васильевич».', 'The film is adapted from Mikhail Bulgakov’s play Ivan Vasilievich.'), 'easy'),
        q(T('«Утром деньги — вечером стулья.»', '"Money in the morning — chairs in the evening."'), T('12 стульев', '12 Chairs'), [T('Золотой телёнок', 'The Golden Calf'), T('Бриллиантовая рука', 'The Diamond Arm'), T('Не может быть!', 'It Can\'t Be!')], T('Крылатую формулу монтёра Мечникова придумали Илья Ильф и Евгений Петров в 1928 году.', 'Ilf and Petrov coined this classic line in their 1928 novel.'), 'easy'),
        q(T('«Кто ж его посадит? Он же памятник!»', '"Who would jail him? He is a monument!"'), T('Джентльмены удачи', 'Gentlemen of Fortune'), [T('Берегись автомобиля', 'Beware of the Car'), T('Старики-разбойники', 'Old Robbers'), T('Неуловимые мстители', 'The Elusive Avengers')], T('Георгий Данелия выступил художественным руководителем и соавтором сценария этой комедии.', 'Georgiy Daneliya co-wrote and supervised this beloved 1971 comedy.'), 'easy')
      ]
    },
    cartoons: {
      genre: 'cinema', type: 'quad', icon: 'i-sparkle', name: T('Сериалы', 'Cartoons'),
      stem: T('Из какого мультфильма этот кадр?', 'Which cartoon is this frame from?'),
      items: [
        vq(T('Кунг-фу Панда', 'Kung Fu Panda'), [T('Мадагаскар', 'Madagascar'), T('Зверополис', 'Zootopia'), T('Я краснею', 'Turning Red')], 'img/cartoons/panda.webp', T('Панда По в оригинале озвучен актёром и музыкантом Джеком Блэком.', 'Po is voiced in English by actor and musician Jack Black.'), 'easy'),
        vq(T('Король Лев', 'The Lion King'), [T('Мадагаскар', 'Madagascar'), T('Братец медвежонок', 'Brother Bear'), T('Тарзан', 'Tarzan')], 'img/cartoons/lion_king.webp', T('Сюжет «Короля Льва» вдохновлён трагедией Уильяма Шекспира «Гамлет».', 'The Lion King’s story is loosely inspired by Shakespeare’s Hamlet.'), 'easy'),
        vq(T('ВАЛЛ-И', 'WALL-E'), [T('Город героев', 'Big Hero 6'), T('Роботы', 'Robots'), T('Мегамозг', 'Megamind')], 'img/cartoons/walle.webp', T('Первые 35 минут мультфильма «ВАЛЛ-И» проходят практически без человеческой речи.', 'The first 35 minutes of WALL-E contain almost no spoken dialogue.'), 'easy'),
        vq(T('Шрек', 'Shrek'), [T('Корпорация монстров', 'Monsters, Inc.'), T('Храбрая сердцем', 'Brave'), T('Тролли', 'Trolls')], 'img/cartoons/shrek.webp', T('«Шрек» стал первым в истории лауреатом премии «Оскар» за лучший анимационный полнометражный фильм.', 'Shrek won the very first Academy Award for Best Animated Feature in 2002.'), 'easy'),
        vq(T('Холодное сердце', 'Frozen'), [T('Рапунцель', 'Tangled'), T('Моана', 'Moana'), T('Храбрая сердцем', 'Brave')], 'img/cartoons/frozen.webp', T('Имена героев Ханс, Кристофф, Анна и Свен — отсылка к сказочнику Хансу Кристиану Андерсену.', 'Hans, Kristoff, Anna and Sven are a nod to author Hans Christian Andersen.'), 'easy'),
        vq(T('Вверх', 'Up'), [T('Головоломка', 'Inside Out'), T('Душа', 'Soul'), T('Коко', 'Coco')], 'img/cartoons/up.webp', T('Чтобы поднять настоящий дом в воздух, понадобилось бы около 100 тысяч воздушных шаров.', 'Lifting a real house would require roughly 100,000 helium balloons.'), 'mid')
      ]
    },
    'anime-chars': {
      genre: 'anime', type: 'quad', icon: 'i-user', name: T('Персонажи аниме', 'Anime characters'),
      stem: T('Кто этот персонаж?', 'Who is this character?'),
      items: [
        vq(T('Наруто Узумаки', 'Naruto Uzumaki'), [T('Саске Учиха', 'Sasuke Uchiha'), T('Какаси Хатаке', 'Kakashi Hatake'), T('Боруто', 'Boruto')], 'img/anime_chars/naruto.webp', T('Любимое блюдо Наруто — рамен из закусочной «Ичираку», реально существовавшей рядом с университетом автора манги.', 'Naruto’s favourite ramen shop Ichiraku was inspired by a real restaurant near creator Masashi Kishimoto’s university.'), 'easy'),
        vq(T('Манки Д. Луффи', 'Monkey D. Luffy'), [T('Ророноа Зоро', 'Roronoa Zoro'), T('Шанкс', 'Shanks'), T('Трафальгар Ло', 'Trafalgar Law')], 'img/anime_chars/luffy.webp', T('Свою знаменитую соломенную шляпу Луффи получил в подарок от пирата Шанкса.', 'Luffy received his signature straw hat from pirate captain Shanks.'), 'easy'),
        vq(T('Сон Гоку', 'Son Goku'), [T('Веджита', 'Vegeta'), T('Гохан', 'Gohan'), T('Броли', 'Broly')], 'img/anime_chars/goku.webp', T('Образ Сон Гоку вдохновлён королём обезьян Сунь Укуном из классического китайского романа «Путешествие на Запад».', 'Son Goku was inspired by Sun Wukong from the classic novel Journey to the West.'), 'easy'),
        vq(T('Эрен Йегер', 'Eren Yeager'), [T('Леви Аккерман', 'Levi Ackerman'), T('Армин Арлерт', 'Armin Arlert'), T('Райнер Браун', 'Reiner Braun')], 'img/anime_chars/eren.webp', T('Автор «Атаки титанов» Хадзимэ Исаяма черпал вдохновение в архитектуре немецкого города Нёрдлинген.', 'Creator Hajime Isayama drew inspiration from the walled German town of Nördlingen.'), 'easy'),
        vq(T('Сатору Годзё', 'Satoru Gojo'), [T('Сугуру Гето', 'Suguru Geto'), T('Юдзи Итадори', 'Yuji Itadori'), T('Мэгуми Фусигуро', 'Megumi Fushiguro')], 'img/anime_chars/gojo.webp', T('Годзё носит чёрную повязку, чтобы экономить энергию от своих сверхчувствительных «Шести глаз».', 'Gojo wears a blindfold to conserve stamina from his hyper-perceptive Six Eyes.'), 'easy'),
        vq(T('Аня Форджер', 'Anya Forger'), [T('Йор Форджер', 'Yor Forger'), T('Бекки Блэкбелл', 'Becky Blackbell'), T('Фиона Фрост', 'Fiona Frost')], 'img/anime_chars/anya.webp', T('Аня умеет читать мысли окружающих, но тщательно скрывает эту способность от приёмных родителей.', 'Anya can read minds while keeping her telepathy secret from her adoptive parents.'), 'easy')
      ]
    },
    'anime-frame': {
      genre: 'anime', type: 'quad', icon: 'i-eye', name: T('Угадай тайтл по кадру', 'Guess the title'),
      stem: T('Из какого аниме этот кадр?', 'Which anime is this frame from?'),
      items: [
        vq(T('Наруто', 'Naruto'), [T('Блич', 'Bleach'), T('Ван-Пис', 'One Piece'), T('Хантер х Хантер', 'Hunter x Hunter')], 'img/anime_frame/naruto.webp', T('Первая серия аниме «Наруто» вышла в Японии 3 октября 2002 года.', 'The Naruto anime premiered in Japan on October 3, 2002.'), 'easy'),
        vq(T('Атака титанов', 'Attack on Titan'), [T('Токийский гуль', 'Tokyo Ghoul'), T('Обещанный Неверленд', 'The Promised Neverland'), T('Винландская сага', 'Vinland Saga')], 'img/anime_frame/aot.webp', T('Аниме-адаптация «Атаки титанов» выходила на протяжении 10 лет — с 2013 по 2023 год.', 'The Attack on Titan anime spanned a decade from 2013 to 2023.'), 'easy'),
        vq(T('Клинок, рассекающий демонов', 'Demon Slayer'), [T('Магическая битва', 'Jujutsu Kaisen'), T('Адский рай', 'Hell\'s Paradise'), T('Дороро', 'Dororo')], 'img/anime_frame/demon_slayer.webp', T('Полнометражный фильм «Поезд „Бесконечный“» стал самым кассовым аниме в истории Японии.', 'Demon Slayer: Mugen Train became the highest-grossing film in Japanese box office history.'), 'easy'),
        vq(T('Магическая битва', 'Jujutsu Kaisen'), [T('Человек-бензопила', 'Chainsaw Man'), T('Токийские мстители', 'Tokyo Revengers'), T('Блич', 'Bleach')], 'img/anime_frame/jjk.webp', T('В 2024 году «Магическая битва» вошла в Книгу рекордов Гиннесса как самое востребованное аниме в мире.', 'Jujutsu Kaisen entered Guinness World Records as the world’s most in-demand anime.'), 'easy'),
        vq(T('Стальной алхимик', 'Fullmetal Alchemist'), [T('Синий экзорцист', 'Blue Exorcist'), T('Семь смертных грехов', 'Seven Deadly Sins'), T('Маги', 'Magi')], 'img/anime_frame/fma.webp', T('Версия «Стальной алхимик: Братство» 2009 года точно следует сюжету оригинальной манги Хирому Аракавы.', 'Fullmetal Alchemist: Brotherhood closely follows Hiromu Arakawa’s original manga.'), 'mid'),
        vq(T('Семья шпиона', 'Spy x Family'), [T('Госпожа Кагуя', 'Kaguya-sama'), T('Хоримия', 'Horimiya'), T('Торадора!', 'Toradora!')], 'img/anime_frame/spyxfamily.webp', T('Действие разворачивается в вымышленных государствах Весталис и Остания, напоминающих Европу времён холодной войны.', 'Set in Westalis and Ostania, inspired by Cold War-era Europe.'), 'easy')
      ]
    },
    'anime-quiz': {
      genre: 'anime', type: 'quad', icon: 'i-book', name: T('Знаток аниме', 'Anime trivia'),
      items: [
        q(T('Как называется тетрадь, в которую Лайт Ягами записывает имена людей?', 'What is the notebook Light Yagami writes names into called?'), T('Тетрадь смерти', 'Death Note'), [T('Тетрадь судеб', 'Book of Fate'), T('Дневник будущего', 'Future Diary'), T('Гримуар теней', 'Shadow Grimoire')], T('Правило тетради гласит: человек умрёт, только если пишущий знает его лицо и настоящее имя.', 'The Death Note works only if the writer knows both the target’s face and real name.'), 'easy'),
        q(T('Какой знаменитый мультфильм Хаяо Миядзаки получил премию «Оскар» в 2003 году?', 'Which Hayao Miyazaki film won the Academy Award in 2003?'), T('Унесённые призраками', 'Spirited Away'), [T('Ходячий замок', 'Howl\'s Moving Castle'), T('Мой сосед Тоторо', 'My Neighbor Totoro'), T('Принцесса Мононоке', 'Princess Mononoke')], T('«Унесённые призраками» стали первым рисованным неанглоязычным фильмом, взявшим «Оскар».', 'Spirited Away was the first hand-drawn non-English film to win an Oscar.'), 'easy'),
        q(T('Какую мечту с детства преследует Наруто Узумаки?', 'What lifelong dream does Naruto Uzumaki pursue?'), T('Стать Хокаге', 'Become Hokage'), [T('Стать Королём пиратов', 'Become Pirate King'), T('Найти Философский камень', 'Find the Philosopher\'s Stone'), T('Победить всех титанов', 'Defeat all Titans')], T('Хокаге — глава и сильнейший шиноби Деревни Скрытого Листа.', 'The Hokage is the leader and strongest shinobi of the Hidden Leaf Village.'), 'easy'),
        q(T('Как называется организация охотников на демонов, в которую вступает Тандзиро?', 'What is the demon-hunting organisation Tanjiro joins called?'), T('Истребители демонов', 'Demon Slayer Corps'), [T('Разведкорпус', 'Survey Corps'), T('Акацуки', 'Akatsuki'), T('Общество душ', 'Soul Society')], T('Корпус истребителей демонов действует тайно и не признан официальным правительством Японии.', 'The Demon Slayer Corps operates in secret without official government recognition.'), 'mid'),
        q(T('Какой предмет оставил Шанкс маленькому Луффи на хранение?', 'What item did Shanks leave with young Luffy?'), T('Соломенную шляпу', 'Straw hat'), [T('Компас Лог Пос', 'Log Pose compass'), T('Дьявольский плод', 'Devil Fruit'), T('Пиратский флаг', 'Pirate flag')], T('Изначально эта соломенная шляпа принадлежала самому Королю пиратов Гол Д. Роджеру.', 'The straw hat originally belonged to Pirate King Gol D. Roger himself.'), 'easy'),
        q(T('В каком городе разворачиваются события «Атаки титанов» внутри трёх гигантских стен?', 'What are the three giant walls in Attack on Titan named after?'), T('Мария, Роза и Сина', 'Maria, Rose and Sina'), [T('Афина, Гера и Артемида', 'Athena, Hera and Artemis'), T('Луна, Солнце и Звезда', 'Moon, Sun and Star'), T('Север, Центр и Юг', 'North, Center and South')], T('Внешняя стена Мария имеет окружность почти 3000 километров.', 'The outermost Wall Maria spans roughly 3,000 km in circumference.'), 'mid')
      ]
    },
    'game-frame': {
      genre: 'games', type: 'quad', icon: 'i-gamepad', name: T('Угадай игру по кадру', 'Guess the game'),
      stem: T('Из какой игры этот кадр?', 'Which game is this frame from?'),
      items: [
        vq(T('Minecraft', 'Minecraft'), [T('Terraria', 'Terraria'), T('Roblox', 'Roblox'), T('Lego Worlds', 'Lego Worlds')], 'img/game_frame/minecraft.webp', T('Minecraft — самая продаваемая видеоигра в истории (более 300 млн копий).', 'Minecraft is the best-selling video game in history with over 300 million copies sold.'), 'easy'),
        vq(T('The Witcher 3', 'The Witcher 3'), [T('Skyrim', 'Skyrim'), T('Dragon Age', 'Dragon Age'), T('Dark Souls', 'Dark Souls')], 'img/game_frame/witcher3.webp', T('«Ведьмак 3: Дикая Охота» собрал более 800 наград «Игра года».', 'The Witcher 3: Wild Hunt won over 800 Game of the Year awards.'), 'easy'),
        vq(T('Grand Theft Auto V', 'Grand Theft Auto V'), [T('Cyberpunk 2077', 'Cyberpunk 2077'), T('Watch Dogs 2', 'Watch Dogs 2'), T('Mafia III', 'Mafia III')], 'img/game_frame/gtav.webp', T('GTA V заработала 1 миллиард долларов всего за три дня после релиза в 2013 году.', 'GTA V grossed $1 billion within just three days of its 2013 launch.'), 'easy'),
        vq(T('Cyberpunk 2077', 'Cyberpunk 2077'), [T('Deus Ex', 'Deus Ex'), T('Detroit: Become Human', 'Detroit: Become Human'), T('Ghostrunner', 'Ghostrunner')], 'img/game_frame/cyberpunk.webp', T('Роль рокера Джонни Сильверхенда в игре исполнил Киану Ривз.', 'Keanu Reeves portrayed rockerboy Johnny Silverhand in the game.'), 'easy'),
        vq(T('Counter-Strike 2', 'Counter-Strike 2'), [T('Valorant', 'Valorant'), T('Call of Duty', 'Call of Duty'), T('Rainbow Six Siege', 'Rainbow Six Siege')], 'img/game_frame/cs2.webp', T('Серия Counter-Strike выросла из фанатской модификации для Half-Life в 1999 году.', 'Counter-Strike began as a fan-made Half-Life mod in 1999.'), 'easy'),
        vq(T('Red Dead Redemption 2', 'Red Dead Redemption 2'), [T('Call of Juarez', 'Call of Juarez'), T('Gun', 'Gun'), T('Fallout: New Vegas', 'Fallout: New Vegas')], 'img/game_frame/rdr2.webp', T('Над созданием мира и сценария RDR 2 студия Rockstar работала более восьми лет.', 'Rockstar spent over eight years crafting Red Dead Redemption 2.'), 'mid')
      ]
    },
    'game-hero': {
      genre: 'games', type: 'quad', icon: 'i-user', name: T('Угадай героя', 'Guess the hero'),
      stem: T('Кто этот игровой персонаж?', 'Who is this game character?'),
      items: [
        vq(T('Марио', 'Mario'), [T('Луиджи', 'Luigi'), T('Варио', 'Wario'), T('Тоад', 'Toad')], 'img/game_hero/mario.webp', T('Впервые Марио появился в 1981 году в аркаде Donkey Kong под именем Jumpman.', 'Mario debuted in 1981’s Donkey Kong under the name Jumpman.'), 'easy'),
        vq(T('Кратос', 'Kratos'), [T('Атрей', 'Atreus'), T('Зевс', 'Zeus'), T('Данте', 'Dante')], 'img/game_hero/kratos.webp', T('Белый цвет кожи Кратоса — это пепел его погибшей семьи, навсегда приросший к телу.', 'Kratos’s pale skin comes from the ashes of his fallen family.'), 'easy'),
        vq(T('Геральт из Ривии', 'Geralt of Rivia'), [T('Весемир', 'Vesemir'), T('Ламберт', 'Lambert'), T('Эскель', 'Eskel')], 'img/game_hero/geralt.webp', T('Геральт носит два меча: стальной — против людей и зверей, серебряный — против чудовищ.', 'Geralt carries two swords: steel for humans and silver for monsters.'), 'easy'),
        vq(T('Лара Крофт', 'Lara Croft'), [T('Элой', 'Aloy'), T('Джилл Валентайн', 'Jill Valentine'), T('Хлоя Фрейзер', 'Chloe Frazer')], 'img/game_hero/lara.webp', T('Лара Крофт занесена в Книгу рекордов Гиннесса как самая узнаваемая героиня видеоигр.', 'Lara Croft holds Guinness records as the most recognisable video game heroine.'), 'easy'),
        vq(T('Мастер Чиф', 'Master Chief'), [T('Думгай', 'Doomguy'), T('Коммандер Шепард', 'Commander Shepard'), T('Айзек Кларк', 'Isaac Clarke')], 'img/game_hero/chief.webp', T('Настоящее имя Мастера Чифа — Джон-117, спартанец из программы суперсолдат.', 'Master Chief’s real name is John-117, a Spartan supersoldier.'), 'mid'),
        vq(T('Соник', 'Sonic'), [T('Тейлз', 'Tails'), T('Наклз', 'Knuckles'), T('Шэдоу', 'Shadow')], 'img/game_hero/sonic.webp', T('Синий цвет Соника выбрали в тон логотипу компании Sega.', 'Sonic was coloured blue to match Sega’s corporate logo.'), 'easy')
      ]
    },
    'game-quiz': {
      genre: 'games', type: 'quad', icon: 'i-book', name: T('Игровая викторина', 'Gaming trivia'),
      items: [
        q(T('Как называется вымышленный город, в котором происходит действие Cyberpunk 2077?', 'What is the fictional city where Cyberpunk 2077 takes place called?'), T('Найт-Сити', 'Night City'), [T('Лос-Сантос', 'Los Santos'), T('Вайс-Сити', 'Vice City'), T('Раккун-Сити', 'Raccoon City')], T('Найт-Сити расположен в Свободном штате Северная Калифорния между Сан-Франциско и Лос-Анджелесом.', 'Night City sits in the Free State of Northern California.'), 'easy'),
        q(T('Какая компания разработала серию игр «Ведьмак» (The Witcher) и Cyberpunk 2077?', 'Which studio developed The Witcher series and Cyberpunk 2077?'), T('CD Projekt RED', 'CD Projekt RED'), [T('BioWare', 'BioWare'), T('Bethesda', 'Bethesda'), T('Ubisoft', 'Ubisoft')], T('Польская студия CD Projekt RED была основана в Варшаве в 2002 году.', 'Polish developer CD Projekt RED was founded in Warsaw in 2002.'), 'easy'),
        q(T('Как зовут зелёного моба в Minecraft, который тихо подкрадывается и взрывается?', 'What is the green mob in Minecraft that sneaks up and explodes called?'), T('Крипер', 'Creeper'), [T('Эндермен', 'Enderman'), T('Зомби', 'Zombie'), T('Скелет', 'Skeleton')], T('Крипер появился случайно из-за ошибки в коде при попытке разработчика создать модель свиньи.', 'The Creeper was born from a coding bug while trying to model a pig.'), 'easy'),
        q(T('Как называется игровая валюта в королевской битве Fortnite?', 'What is the in-game currency in Fortnite called?'), T('В-баксы', 'V-Bucks'), [T('Робуксы', 'Robux'), T('Примогемы', 'Primogems'), T('Гемы', 'Gems')], T('Название V-Bucks расшифровывается как Vindertech Bucks — от имени корпорации в сюжете игры.', 'V-Bucks stands for Vindertech Bucks from the game’s lore.'), 'easy'),
        q(T('Какая студия создала серии Grand Theft Auto и Red Dead Redemption?', 'Which studio created Grand Theft Auto and Red Dead Redemption?'), T('Rockstar Games', 'Rockstar Games'), [T('Valve', 'Valve'), T('Electronic Arts', 'Electronic Arts'), T('Naughty Dog', 'Naughty Dog')], T('Rockstar Games была основана в Нью-Йорке в 1998 году братьями Сэмом и Дэном Хаузерами.', 'Rockstar Games was founded in New York in 1998 by Sam and Dan Houser.'), 'easy'),
        q(T('Как зовут главного героя серии игр The Legend of Zelda, которого часто путают с принцессой?', 'What is the name of the main hero in The Legend of Zelda?'), T('Линк', 'Link'), [T('Зельда', 'Zelda'), T('Ганон', 'Ganon'), T('Марио', 'Mario')], T('Зельда — это имя принцессы Хайрула, а отважного юношу в зелёной тунике зовут Линк.', 'Zelda is the princess of Hyrule; the hero in green is named Link.'), 'mid')
      ]
    },
    dates: {
      genre: 'history', type: 'quad', icon: 'i-globe', name: T('Даты и личности истории', 'Dates & figures'),
      items: [
        q(T('В каком году Юрий Гагарин совершил первый полёт человека в космос?', 'In what year did Yuri Gagarin make the first human spaceflight?'), '1961', ['1957', '1963', '1969'], T('Полёт на корабле «Восток-1» состоялся 12 апреля 1961 года и длился 108 минут.', 'The Vostok 1 flight took place on April 12, 1961, lasting 108 minutes.'), 'easy'),
        q(T('В каком году началась Вторая мировая война?', 'In what year did World War II begin?'), '1939', ['1938', '1941', '1937'], T('Война началась 1 сентября 1939 года с вторжения Германии в Польшу.', 'The war began on September 1, 1939, with the invasion of Poland.'), 'easy'),
        q(T('В каком году состоялось Крещение Руси?', 'In what year did the Christianisation of Rus take place?'), '988', ['1054', '912', '1147'], T('Князь Владимир Святославич крестил Русь в 988 году.', 'Prince Vladimir the Great adopted Christianity in 988.'), 'easy'),
        q(T('В каком году Христофор Колумб открыл Америку?', 'In what year did Christopher Columbus reach America?'), '1492', ['1498', '1453', '1519'], T('12 октября 1492 года экспедиция Колумба достигла Багамских островов.', 'On October 12, 1492, Columbus’s expedition landed in the Bahamas.'), 'easy'),
        q(T('В каком году человек впервые ступил на поверхность Луны?', 'In what year did humans first walk on the Moon?'), '1969', ['1965', '1972', '1961'], T('20 июля 1969 года астронавт Нил Армстронг сделал первый шаг по Луне в рамках миссии «Аполлон-11».', 'Neil Armstrong stepped onto the Moon on July 20, 1969, during Apollo 11.'), 'easy'),
        q(T('В каком году в России было отменено крепостное право?', 'In what year was serfdom abolished in Russia?'), '1861', ['1855', '1881', '1905'], T('Манифест об отмене крепостного права подписал император Александр II 19 февраля 1861 года.', 'Emperor Alexander II signed the Emancipation Manifesto in 1861.'), 'mid'),
        q(T('В каком году произошло Бородинское сражение?', 'In what year did the Battle of Borodino take place?'), '1812', ['1805', '1815', '1825'], T('Крупнейшее сражение Отечественной войны 1812 года состоялось 7 сентября близ села Бородино.', 'The largest battle of the 1812 campaign took place near Borodino.'), 'easy'),
        q(T('В каком году пал Константинополь и прекратила существование Византийская империя?', 'In what year did Constantinople fall, ending the Byzantine Empire?'), '1453', ['1204', '1492', '1380'], T('Город был взят османским султаном Мехмедом II в мае 1453 года.', 'The city fell to Ottoman Sultan Mehmed II in May 1453.'), 'hard')
      ]
    },
    epochs: {
      genre: 'history', type: 'quad', icon: 'i-chart', name: T('Эпохи и события', 'Eras & events'),
      items: [
        q(T('Как назывался культурный расцвет Европы XIV–XVI веков?', 'What was the European cultural rebirth of the 14th–16th centuries called?'), T('Возрождение', 'Renaissance'), [T('Барокко', 'Baroque'), T('Просвещение', 'Enlightenment'), T('Романтизм', 'Romanticism')], T('Эпоха Возрождения подарила миру Леонардо да Винчи, Микеланджело и Рафаэля.', 'The Renaissance produced Leonardo da Vinci, Michelangelo and Raphael.'), 'easy'),
        q(T('Гробницу какого фараона археолог Говард Картер нашёл в 1922 году?', 'Whose tomb did archaeologist Howard Carter discover in 1922?'), T('Тутанхамон', 'Tutankhamun'), [T('Рамзес II', 'Ramesses II'), T('Хеопс', 'Khufu'), T('Эхнатон', 'Akhenaten')], T('Гробница Тутанхамона оказалась почти нетронутой грабителями и содержала более 5000 артефактов.', 'Tutankhamun’s tomb was largely intact and held over 5,000 artifacts.'), 'easy'),
        q(T('Кто был первым президентом Соединённых Штатов Америки?', 'Who was the first President of the United States?'), T('Джордж Вашингтон', 'George Washington'), [T('Томас Джефферсон', 'Thomas Jefferson'), T('Авраам Линкольн', 'Abraham Lincoln'), T('Бенджамин Франклин', 'Benjamin Franklin')], T('Вашингтон был избран единогласно в 1789 году и стал единственным президентом США, не состоявшим ни в одной партии.', 'Washington was elected unanimously in 1789 and belonged to no political party.'), 'easy'),
        q(T('Какая древняя цивилизация построила высокогорный город Мачу-Пикчу?', 'Which ancient civilisation built the mountain city of Machu Picchu?'), T('Инки', 'Inca'), [T('Ацтеки', 'Aztec'), T('Майя', 'Maya'), T('Ольмеки', 'Olmec')], T('Мачу-Пикчу расположен на высоте 2430 метров в Андах на территории современного Перу.', 'Machu Picchu sits 2,430 metres high in the Peruvian Andes.'), 'easy'),
        q(T('Кто создал крупнейшую континентальную империю в истории в XIII веке?', 'Who founded the largest contiguous land empire in history in the 13th century?'), T('Чингисхан', 'Genghis Khan'), [T('Тамерлан', 'Timur'), T('Александр Македонский', 'Alexander the Great'), T('Аттила', 'Attila')], T('Монгольская империя простиралась от Японского моря до Восточной Европы.', 'The Mongol Empire stretched from the Sea of Japan to Eastern Europe.'), 'easy'),
        q(T('Как назывался караванный путь из Китая в Средиземноморье в древности и Средние века?', 'What was the ancient trade network connecting China and the Mediterranean called?'), T('Великий шёлковый путь', 'Silk Road'), [T('Путь из варяг в греки', 'Varangian Route'), T('Янтарный путь', 'Amber Road'), T('Путь специй', 'Spice Route')], T('По Великому шёлковому пути перевозили не только шёлк, но и бумагу, порох, стекло и пряности.', 'Along with silk, merchants traded paper, gunpowder, glass and spices.'), 'easy')
      ]
    }
  };

  function wrongsFor(mode, item) {
    if (item.w) return item.w;
    if (mode === 'flags') {
      const others = FLAG_KEYS.filter(k => FLAGS[k].n.ru !== item.a.ru);
      return others.sort(() => Math.random() - 0.5).slice(0, 3).map(k => FLAGS[k].n);
    }
    if (mode === 'brands') {
      const others = BRANDS.filter(b => b.n.ru !== item.a.ru);
      return others.sort(() => Math.random() - 0.5).slice(0, 3).map(b => b.n);
    }
    return [];
  }

  return { FLAGS, FLAG_KEYS, GENRES, MODES, renderArt, wrongsFor };
})();
