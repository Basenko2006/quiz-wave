(function () {
  'use strict';
  const T = (ru, en) => ({ ru, en });
  const MOVIES = [
    ['hard','2001_space','Космическая одиссея 2001 года','2001: A Space Odyssey',['Интерстеллар','Interstellar','Солярис','Solaris','Чужой','Alien'],'Кадр из культового произведения «Космическая одиссея 2001 года».','Frame from the iconic title "2001: A Space Odyssey".' ],
    ['mid','alien','Чужой','Alien',['Хищник','Predator','Нечто','The Thing','Прометей','Prometheus'],'Кадр из культового произведения «Чужой».','Frame from the iconic title "Alien".' ],
    ['mid','avatar','Аватар','Avatar',['Титаник','Titanic','Дюна','Dune','Стражи Галактики','Guardians of the Galaxy'],'Кадр из культового произведения «Аватар».','Frame from the iconic title "Avatar".' ],
    ['easy','breaking_bad','Во все тяжкие','Breaking Bad',['Лучше звоните Солу','Better Call Saul','Нарко','Narcos','Озарк','Ozark'],'Кадр из культового произведения «Во все тяжкие».','Frame from the iconic title "Breaking Bad".' ],
    ['hard','breaking_saul','Во все тяжкие (Озимандия)','Breaking Bad',['Лучше звоните Солу','Better Call Saul','Фарго','Fargo','Настоящий детектив','True Detective'],'Кадр из культового произведения «Во все тяжкие (Озимандия)».','Frame from the iconic title "Breaking Bad".' ],
    ['mid','dune','Дюна','Dune',['Звёздные войны','Star Wars','Бегущий по лезвию 2049','Blade Runner 2049','Аватар','Avatar'],'Кадр из культового произведения «Дюна».','Frame from the iconic title "Dune".' ],
    ['mid','forrest_gump','Форрест Гамп','Forrest Gump',['Зелёная миля','The Green Mile','Изгой','Cast Away','Поймай меня, если сможешь','Catch Me If You Can'],'Кадр из культового произведения «Форрест Гамп».','Frame from the iconic title "Forrest Gump".' ],
    ['easy','friends','Друзья','Friends',['Как я встретил вашу маму','How I Met Your Mother','Теория большого взрыва','The Big Bang Theory','Офис','The Office'],'Кадр из культового произведения «Друзья».','Frame from the iconic title "Friends".' ],
    ['easy','inception','Начало','Inception',['Матрица','The Matrix','Остров проклятых','Shutter Island','Довод','Tenet'],'Кадр из культового произведения «Начало».','Frame from the iconic title "Inception".' ],
    ['easy','interstellar','Интерстеллар','Interstellar',['Марсианин','The Martian','Гравитация','Gravity','Прибытие','Arrival'],'Кадр из культового произведения «Интерстеллар».','Frame from the iconic title "Interstellar".' ],
    ['hard','jaws','Челюсти','Jaws',['Парк юрского периода','Jurassic Park','Глубокое синее море','Deep Blue Sea','Мег','The Meg'],'Кадр из культового произведения «Челюсти».','Frame from the iconic title "Jaws".' ],
    ['easy','lotr','Властелин колец','The Lord of the Rings',['Хоббит','The Hobbit','Хроники Нарнии','The Chronicles of Narnia','Ведьмак','The Witcher'],'Кадр из культового произведения «Властелин колец».','Frame from the iconic title "The Lord of the Rings".' ],
    ['easy','pulp_fiction','Криминальное чтиво','Pulp Fiction',['Бешеные псы','Reservoir Dogs','Джеки Браун','Jackie Brown','Убить Билла','Kill Bill'],'Кадр из культового произведения «Криминальное чтиво».','Frame from the iconic title "Pulp Fiction".' ],
    ['mid','schindler','Список Шиндлера','Schindlers List',['Пианист','The Pianist','Спасти рядового Райана','Saving Private Ryan','Жизнь прекрасна','Life Is Beautiful'],'Кадр из культового произведения «Список Шиндлера».','Frame from the iconic title "Schindlers List".' ],
    ['hard','silence_lambs','Молчание ягнят','The Silence of the Lambs',['Семь','Se7en','Зодиак','Zodiac','Ганнибал','Hannibal'],'Кадр из культового произведения «Молчание ягнят».','Frame from the iconic title "The Silence of the Lambs".' ],
    ['easy','titanic','Титаник','Titanic',['Аватар','Avatar','Перл-Харбор','Pearl Harbor','Посейдон','Poseidon'],'Кадр из культового произведения «Титаник».','Frame from the iconic title "Titanic".' ]
  ];
  const mapV = f => ([diff, code, aru, aen, w, fru, fen]) => ({
    diff, a: T(aru, aen), art: 'img/' + f + '/' + code + '.webp',
    w: [T(w[0], w[1]), T(w[2], w[3]), T(w[4], w[5])],
    info: T(fru, fen)
  });
  const M = window.QWData && window.QWData.MODES;
  if (M) {
    if (M['movie-frame']) { M['movie-frame'].items = MOVIES.map(mapV('cinema')); M['movie-frame']._all = M['movie-frame'].items.slice(); }

  }
})();



