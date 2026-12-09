(function () {
  'use strict';
  const D = window.QWData;
  if (!D || !D.MODES || !D.MODES.brands) return;
  const T = (ru, en) => ({ ru, en });
  const q = (slug, name, cat, ru, en, diff) => ({
    art: 'img/logos/' + slug + '.svg', a: name, cat, diff, info: T(ru, en)
  });
  const ITEMS = [
    q('apple','Apple','tech','Надкус на яблоке придумали, чтобы его не путали с вишней.','The bite was added so the apple would not be confused with a cherry.','easy'),
    q('nike','Nike','sport','Знаменитый свуш стоил студентке-дизайнеру всего 35 долларов в 1971 году.','The famous Swoosh cost just 35 dollars when designed by a student in 1971.','easy'),
    q('adidas','Adidas','sport','Три полоски изначально придумали для укрепления боковой части кроссовок.','Three stripes were originally designed to stabilize the sides of sneakers.','easy'),
    q('puma','Puma','sport','Бренд основал Рудольф Дасслер после ссоры с братом — основателем Adidas.','Founded by Rudolf Dassler after splitting with his brother who started Adidas.','easy'),
    q('mcdonalds','McDonalds','food','Золотые арки символизировали архитектуру первых ресторанов сети в 1950-х.','The Golden Arches came from the architecture of early 1950s restaurants.','easy'),
    q('starbucks','Starbucks','food','На логотипе изображена двухвостая сирена из старинной морской гравюры.','The logo depicts a twin-tailed siren from an old maritime woodcut.','easy'),
    q('pepsi','Pepsi','food','Волна на круге символизирует магнитное поле Земли и улыбку.','The wave inside the circle represents a smile and the Earth magnetic field.','easy'),
    q('telegram','Telegram','social','Бумажный самолётик стал символом свободы и скорости передачи сообщений.','The paper plane symbolizes freedom and instant message delivery.','easy'),
    q('youtube','YouTube','social','Красная кнопка воспроизведения стала главной иконкой видео в интернете.','The red play button became the universal icon for online video.','easy'),
    q('whatsapp','WhatsApp','social','Название — игра слов от фразы Whats Up и слова App (приложение).','The name is a pun on the phrase Whats Up and App.','easy'),
    q('instagram','Instagram','social','Стилизованный фотоаппарат — фирменный знак соцсети.','A stylized camera is the signature icon of the social network.','easy'),
    q('tiktok','TikTok','social','Знак напоминает музыкальную ноту и стилизованную букву d (Douyin).','The mark resembles a musical note and a stylized letter d for Douyin.','easy'),
    q('playstation','PlayStation','games','Первая консоль Sony вышла в Японии в декабре 1994 года.','Sony first console launched in Japan in December 1994.','easy'),
    q('xbox','Xbox','games','Название происходит от DirectX Box — графической технологии Microsoft.','The name comes from DirectX Box, referencing Microsoft graphics API.','easy'),
    q('steam','Steam','games','Иконка изображает кривошипно-шатунный механизм парового двигателя.','The icon depicts a steam engine piston rod linkage.','easy'),
    q('discord','Discord','social','Маскота-контроллера внутри логотипа зовут Клайд (Clyde).','The controller-shaped mascot inside the logo is named Clyde.','easy'),
    q('spotify','Spotify','social','Три дуги означают звуковые волны; сервис основан в Швеции в 2006 году.','The three arcs represent sound waves; founded in Sweden in 2006.','easy'),
    q('netflix','Netflix','social','Компания начиналась в 1997 году с проката DVD-дисков по почте.','Started in 1997 as a DVD-by-mail rental service.','easy'),
    q('audi','Audi','auto','Четыре кольца символизируют слияние четырёх немецких автопроизводителей в 1932 году.','The four rings represent the 1932 merger of four German automakers.','easy'),
    q('dacia','Dacia','auto','Геометрический знак из букв D и C — эмблема румынского автопроизводителя.','A geometric D and C emblem marks the Romanian automaker.','easy'),
    q('mercedes','Mercedes-Benz','auto','Трёхлучевая звезда означает господство на земле, в воде и в воздухе.','The three-pointed star symbolizes dominance on land, sea, and air.','easy'),
    q('volkswagen','Volkswagen','auto','В переводе с немецкого название буквально означает народный автомобиль.','In German, the name literally translates to peoples car.','easy'),
    q('toyota','Toyota','auto','Три овала складываются в букву T и символизируют сердце клиента и компании.','Three ovals form the letter T and symbolize trust between driver and brand.','easy'),
    q('tesla','Tesla','auto','Буква T стилизована под поперечное сечение ротора электродвигателя.','The stylized T represents a cross-section of an electric motor rotor.','easy'),
    q('ferrari','Ferrari','auto','Гарцующий жеребец изначально был эмблемой итальянского лётчика-аса Франческо Баракки.','The Prancing Horse was originally the emblem of Italian WWI ace Francesco Baracca.','easy'),
    q('smart','Smart','auto','Буква C и стрелка символизируют компактность и движение.','The C and arrow symbolize compact design and forward thinking.','easy'),
    q('seat','SEAT','auto','Стилизованная буква S из двух полос — знак испанского автобренда.','A stylized two-part S marks the Spanish car manufacturer.','easy'),
    q('android','Android','tech','Зелёного робота-маскота внутри команды называют Багдроид (Bugdroid).','The green robot mascot is affectionately called Bugdroid.','easy'),
    q('windows','Windows','tech','Четыре прямоугольника символизируют оконные стёкла — главную метафору системы.','Four panes symbolize window glass, the core visual metaphor of the OS.','easy'),
    q('safari','Safari','tech','Компас в круге — фирменный знак браузера Apple.','The compass in a circle is the signature icon of Apple browser.','easy'),
    q('reebok','Reebok','sport','Название происходит от африканской антилопы косули (rhebok).','Named after the grey rhebok, a species of African antelope.','mid'),
    q('underarmour','Under Armour','sport','Переплетение букв U и A образует симметричный спортивный знак.','Interlocking letters U and A form a symmetrical athletic mark.','mid'),
    q('newbalance','New Balance','sport','Компания начинала в 1906 году с производства ортопедических супинаторов.','Started in 1906 making orthopedic arch supports.','mid'),
    q('jordan','Air Jordan','sport','Силуэт Jumpman срисован с фотографии Майкла Джордана в прыжке 1984 года.','The Jumpman silhouette was traced from a 1984 photo of Michael Jordan.','mid'),
    q('tripadvisor','Tripadvisor','social','Глаза совы — фирменный знак сервиса для путешественников.','Owl eyes are the signature icon of the travel platform.','mid'),
    q('garmin','Garmin','sport','Синий треугольник — логотип производителя спортивных часов и навигаторов.','A blue triangle is the logo of the sports watch and GPS maker.','mid'),
    q('justeat','Just Eat','food','Домик с ножом и вилкой — эмблема крупного сервиса доставки еды.','A house with a knife and fork is the emblem of the food delivery service.','mid'),
    q('hellofresh','HelloFresh','food','Долька лайма — эмблема сервиса доставки наборов для готовки.','A lime slice is the emblem of the meal-kit delivery service.','mid'),
    q('tacobell','Taco Bell','food','Колокол в логотипе — это игра слов с фамилией основателя сети Глена Белла.','The bell in the logo is a visual pun on the surname of founder Glen Bell.','mid'),
    q('counterstrike','Counter-Strike','games','Силуэт оперативника — культовый знак легендарного шутера.','The operative silhouette is the iconic mark of the legendary shooter.','mid'),
    q('unilever','Unilever','food','Буква U, собранная из 25 мелких символов природы и быта.','A letter U woven from 25 tiny symbols of nature and daily life.','mid'),
    q('monster','Monster Energy','food','Три зелёные царапины от когтей складываются в стилизованную букву M.','Three green claw marks form a stylized letter M.','mid'),
    q('twitch','Twitch','social','Фиолетовый бабл с глазами отсылает к чату и общению во время стримов.','The purple speech bubble with eyes highlights live chat interaction.','mid'),
    q('pinterest','Pinterest','social','Буква P стилизована под канцелярскую булавку (pin), которой прикалывают идеи.','The letter P is shaped like a map pin for pinning ideas.','mid'),
    q('reddit','Reddit','social','Инопланетянина-маскота на логотипе зовут Сну (Snoo).','The alien mascot on the logo is named Snoo.','mid'),
    q('snapchat','Snapchat','social','Привидение на жёлтом фоне символизирует исчезающие сообщения.','The ghost on yellow represents disappearing messages.','mid'),
    q('dropbox','Dropbox','tech','Открытая синяя коробка символизирует облачное хранилище файлов.','An open blue box symbolizes cloud file storage.','mid'),
    q('airbnb','Airbnb','social','Символ Bélo объединяет знаки человека, места, любви и буквы A.','The Bélo symbol combines people, places, love, and the letter A.','mid'),
    q('waze','Waze','tech','Улыбающийся призрак на колёсиках — маскот навигатора.','A smiling ghost on wheels is the mascot of the navigation app.','mid'),
    q('xiaomi','Xiaomi','tech','Буквы MI расшифровываются как Mobile Internet и Mission Impossible.','MI stands for both Mobile Internet and Mission Impossible.','mid'),
    q('huawei','Huawei','tech','В переводе с китайского название означает достижение Китая.','In Chinese the name means Chinese achievement.','mid'),
    q('atari','Atari','games','Символ напоминает гору Фудзи и три дорожки игры Pong.','The mark resembles Mount Fuji and the three lanes of Pong.','mid'),
    q('nintendoswitch','Nintendo Switch','games','Два контроллера Joy-Con в фирменной асимметричной рамке.','Two Joy-Con controllers in an iconic asymmetric frame.','mid'),
    q('ubisoft','Ubisoft','games','Спираль вихря символизирует творческую энергию.','The swirl represents creative energy.','mid'),
    q('rockstargames','Rockstar Games','games','Буква R со звездой — знак создателей GTA и Red Dead.','The R with a star is the mark of GTA creators.','mid'),
    q('riotgames','Riot Games','games','Сжатый кулак — символ создателей League of Legends.','The clenched fist is the emblem of Riot Games.','mid'),
    q('suzuki','Suzuki','auto','Угловатая буква S — фирменный знак японского производителя авто и мотоциклов.','The angular S is the signature emblem of the Japanese auto and motorcycle maker.','mid'),
    q('chevrolet','Chevrolet','auto','Эмблема галстук-бабочка используется с 1913 года.','The Bowtie emblem has been used since 1913.','mid'),
    q('honda','Honda','auto','Буква H выполнена с широкой верхней частью.','The automotive H widens toward the top.','mid'),
    q('hyundai','Hyundai','auto','Наклонная буква H символизирует рукопожатие.','The slanted H symbolizes a handshake.','mid'),
    q('subaru','Subaru','auto','Шесть звёзд изображают звёздное скопление Плеяды.','Six stars depict the Pleiades star cluster.','hard'),
    q('mazda','Mazda','auto','Крылья внутри овала складываются в букву M.','Wings inside an oval form an M.','hard'),
    q('mitsubishi','Mitsubishi','auto','Три ромба означают три алмаза.','Three diamonds in Japanese.','hard'),
    q('infiniti','Infiniti','auto','Две линии, уходящие в бесконечность, символизируют дорогу к горизонту.','Two lines meeting at a peak symbolize a road toward the horizon.','hard'),
    q('acura','Acura','auto','Стилизованный кронциркуль — знак точности инженерии.','A stylized caliper symbolizes engineering precision.','hard'),
    q('renault','Renault','auto','Знаменитый ромб используется с 1925 года.','The diamond emblem has been used since 1925.','hard'),
    q('peugeot','Peugeot','auto','Геральдический лев появился на эмблеме в 1858 году.','The heraldic lion debuted in 1858.','hard'),
    q('citroen','Citroen','auto','Двойной шеврон повторяет форму шевронных шестерён.','The double chevron represents herringbone gears.','hard'),
    q('opel','Opel','auto','Молния в круге появилась после грузовика Opel Blitz.','The lightning bolt followed the Opel Blitz truck.','hard'),
    q('skoda','Skoda','auto','Крылатая стрела символизирует скорость и прогресс.','The winged arrow symbolizes speed and progress.','hard'),
    q('bentley','Bentley','auto','Крылатая буква B отсылает к авиационным двигателям.','The winged B honors aero-engine roots.','hard'),
    q('maserati','Maserati','auto','Трезубец взят со статуи Нептуна в Болонье.','The trident was inspired by Neptune in Bologna.','hard'),
    q('cadillac','Cadillac','auto','Геральдический щит в венке — символ американской автоклассики.','The heraldic crest in a wreath marks American luxury cars.','hard'),
    q('nvidia','Nvidia','tech','Зелёный глаз стал символом графики и ИИ.','The green eye is an icon of graphics and AI.','hard'),
    q('amd','AMD','tech','Геометрическая стрелка символизирует вычислительную мощь.','The corner arrow symbolizes computing power.','hard'),
    q('bluetooth','Bluetooth','tech','Символ объединяет скандинавские руны короля Харальда Синезубого.','The symbol merges Nordic runes of King Harald Bluetooth.','hard'),
    q('cloudflare','Cloudflare','tech','Оранжевое облако символизирует защиту и ускорение сайтов.','The orange cloud symbolizes web security and acceleration.','hard'),
    q('firefox','Firefox','tech','Огненная лиса, обвивающая земной шар — логотип браузера.','A fiery fox wrapping around the globe is the browser logo.','hard'),
    q('opera','Opera','tech','Красное кольцо символизирует портал в интернет.','The red ring symbolizes a portal to the internet.','hard'),
    q('razer','Razer','tech','Трёхголовый змей — символ геймерского бренда с 2005 года.','The triple-headed snake is the emblem of the gaming brand.','hard'),
    q('blender','Blender','tech','Бесплатный пакет 3D-графики, логотип напоминает глаз и три оси.','Free 3D suite whose icon resembles an eye and three axes.','hard'),
    q('unrealengine','Unreal Engine','games','Стилизованная буква U в круге — знак игрового движка Epic.','A stylized U in a circle marks the Epic game engine.','hard'),
    q('unity','Unity','games','Куб из трёх стрелок символизирует 3D-пространство разработки.','A cube of three arrows symbolizes 3D game development.','hard'),
    q('figma','Figma','tech','Пять разноцветных фигур складываются в букву F.','Five colorful geometric shapes combine to form the letter F.','hard'),
    q('github','GitHub','tech','Маскот Октокошка объединяет кота и осьминога.','The Octocat mascot merges a cat and octopus.','hard'),
    q('gitlab','GitLab','tech','Минималистичная мордочка рыжего енота тануки.','A minimalist geometric tanuki face represents the platform.','hard'),
    q('docker','Docker','tech','Синий кит перевозит стопку контейнеров с приложениями.','A blue whale carrying shipping containers illustrates containers.','hard'),
    q('linux','Linux','tech','Пингвина-маскота зовут Такс — его выбрал Линус Торвальдс.','The penguin mascot is named Tux.','hard'),
    q('python','Python','tech','Два питона названы в честь шоу Монти Пайтон.','Two intertwined pythons named after Monty Python.','hard'),
    q('mastercard','Mastercard','fin','Пересечение красного и жёлтого кругов символизирует связь.','Overlapping red and yellow circles symbolize connection.','hard'),
    q('target','Target','fin','Красная мишень с яблочком в центре — знак сети магазинов.','The red bullseye target is the mark of the retail chain.','marathon'),
    q('cashapp','Cash App','fin','Знак доллара в зелёном квадрате — логотип мобильного платёжного сервиса.','A dollar sign in a green square is the mobile payment app logo.','marathon'),
    q('bitcoin','Bitcoin','fin','Первая децентрализованная криптовалюта, запущенная в 2009 году.','The first decentralized cryptocurrency, launched in 2009.','marathon'),
    q('ethereum','Ethereum','fin','Октаэдр — символ блокчейн-платформы смарт-контрактов.','The octahedron represents the smart-contract blockchain.','marathon'),
    q('shopify','Shopify','fin','Зелёная сумка с буквой S — знак платформы интернет-магазинов.','A green shopping bag with an S marks the e-commerce platform.','marathon'),
    q('wordpress','WordPress','tech','Буква W в круге украшает систему для создания сайтов.','A circled W represents the popular website CMS.','marathon'),
    q('wikipedia','Wikipedia','social','Сферу-пазл украшают символы разных письменностей мира.','The puzzle globe features glyphs from many writing systems.','marathon'),
    q('shazam','Shazam','social','Два звена цепи символизируют соединение музыки и слушателя.','Two chain links symbolize connecting listeners with music.','marathon'),
    q('soundcloud','SoundCloud','social','Оранжевое облако со звуковыми волнами запустили в Берлине.','The orange sound-wave cloud launched in Berlin.','marathon'),
    q('duolingo','Duolingo','social','Зелёную сову-маскота зовут Дуо.','The green owl mascot is named Duo.','marathon')
  ];
    const DECOYS = {
    auto: ['Polestar','Lucid','Rivian','Genesis','Koenigsegg','Pagani','Lotus','Maybach','Cupra','Lancia','Buick','Dodge','Lincoln','Pontiac','Saab','Saturn','Scion','Vauxhall','Holden','Aston Martin','Bugatti','Corvette','Maserati','Alfa Romeo'],
    sport: ['Salomon','Umbro','Diadora','Ellesse','Mizuno','Lotto','Kelme','Joma','Hummel','Yonex','Head','Babolat','Wilson','Spalding','Champion','Fila','Kappa','Asics','Saucony','Brooks'],
    tech: ['Trello','Notion','Asana','Jira','Confluence','Slack','Webflow','Wix','Squarespace','Corsair','SteelSeries','HyperX','BenQ','Gigabyte','MSI','ASRock','Zotac','EVGA','Kingston','SanDisk','Synology','QNAP'],
    social: ['Viber','Signal','Line','WeChat','KakaoTalk','Deezer','Tidal','Bandcamp','Vimeo','Dailymotion','Bilibili','Medium','Substack','Tumblr','Flickr','Behance','Dribbble','Clubhouse','Mastodon','Threads'],
    games: ['Blizzard','Bethesda','Capcom','Konami','Sega','Square Enix','Bandai Namco','CD Projekt','FromSoftware','Naughty Dog','Insomniac','Crytek','Bungie','BioWare','Obsidian','Larian','Supercell','Garena'],
    food: ['Chipotle','Wendys','Dunkin','Shake Shack','Five Guys','Papa Johns','Little Caesars','Krispy Kreme','Baskin-Robbins','Tim Hortons','Dairy Queen','Popeyes','Arbys','Chick-fil-A','Pret A Manger'],
    fin: ['Stripe','Square','Klarna','Revolut','Wise','Venmo','Zelle','Alipay','WeChat Pay','Monzo','N26','Chime','Robinhood','Coinbase','Kraken','Binance']
  };
  
  D.MODES.brands.items = ITEMS;
  const origWrongs = D.wrongsFor;
  D.wrongsFor = function (mode, item) {
    if (mode === 'brands' || mode === 'logos') {
      const sameCat = ITEMS.filter(x => x.a !== item.a && x.cat === item.cat).map(x => x.a);
      const extra = (DECOYS[item.cat] || []).filter(n => n !== item.a);
      const pool = Array.from(new Set(sameCat.concat(extra)));
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      return pool.slice(0, 3);
    }
    return origWrongs ? origWrongs(mode, item) : [];
  };
})();