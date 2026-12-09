(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const isT = v => v && typeof v === 'object' && 'ru' in v;
  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; }

  const { GENRES, MODES, renderArt, wrongsFor } = window.QWData;
  const G = id => GENRES.find(g => g.id === id);

  const SAVE_KEY = 'qw.save.v2';
  const DEFAULTS = {
    rp: 0, energy: 3, rounds: 0, answered: 0, correct: 0, bestStreak: 0,
    lang: 'ru', music: 15, sfx: 80, sound: true,
    plays: { fake: 0, sport: 0, cinema: 0, anime: 0, games: 0, history: 0 },
    counters: { flags: 0, cinema: 0, anime: 0, games: 0, history: 0, sportHard: 0, perfect: 0 },
    flagSeen: { easy: [], mid: [], hard: [] }, flagAll: [],
    unlocked: [], recent: [], lastMode: {}, lastDiff: 'easy'
  };
  let S = load();
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
      const p = JSON.parse(raw), base = JSON.parse(JSON.stringify(DEFAULTS));
      Object.keys(base).forEach(k => { if (p[k] !== undefined) base[k] = p[k]; });
      base.counters = Object.assign({}, DEFAULTS.counters, p.counters || {});
      base.plays = Object.assign({}, DEFAULTS.plays, p.plays || {});
      base.flagSeen = Object.assign({ easy: [], mid: [], hard: [] }, p.flagSeen || {});
      base.flagAll = Array.isArray(p.flagAll) ? p.flagAll : [];
      return base;
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  let saveTimer = null;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }, 200); }
  const lang = () => S.lang;
  const tx = v => isT(v) ? (lang() === 'en' ? v.en : v.ru) : v;
  const L = (ru, en) => lang() === 'en' ? en : ru;
  const DIFFS = { easy: { ru: 'Новичок', en: 'Rookie', mult: 1, time: 30 }, mid: { ru: 'Опытный', en: 'Experienced', mult: 1.5, time: 20 }, hard: { ru: 'Гений', en: 'Genius', mult: 2, time: 14 }, marathon: { ru: 'Марафон 195', en: 'Marathon 195', mult: 2.5, time: 16 } };
  const RANKS = [
    { ru: 'Новичок I', en: 'Rookie I', min: 0 }, { ru: 'Бронза III', en: 'Bronze III', min: 150 },
    { ru: 'Бронза II', en: 'Bronze II', min: 350 }, { ru: 'Бронза I', en: 'Bronze I', min: 600 },
    { ru: 'Серебро III', en: 'Silver III', min: 900 }, { ru: 'Серебро II', en: 'Silver II', min: 1250 },
    { ru: 'Золото III', en: 'Gold III', min: 1650 }, { ru: 'Золото II', en: 'Gold II', min: 2200 },
    { ru: 'Платина', en: 'Platinum', min: 3200 }, { ru: 'Легенда лиги', en: 'League Legend', min: 5000 }
  ];
  function rankOf(rp) {
    let i = 0; for (let k = 0; k < RANKS.length; k++) if (rp >= RANKS[k].min) i = k;
    const cur = RANKS[i], next = RANKS[i + 1] || null;
    const p = next ? clamp((rp - cur.min) / (next.min - cur.min) * 100, 0, 100) : 100;
    return { cur, next, p, left: next ? next.min - rp : 0 };
  }
  const rankName = r => lang() === 'en' ? r.en : r.ru;

  const ACHV = [
    { id: 'first', ico: 'i-play', name: { ru: 'Первый эфир', en: 'First Broadcast' }, desc: { ru: 'Заверши первый раунд', en: 'Finish your first round' }, rarity: 92, goal: 1, get: () => S.rounds > 0 ? 1 : 0 },
    { id: 'streak5', ico: 'i-fire', name: { ru: 'На волне', en: 'On the Wave' }, desc: { ru: 'Серия ×5 без ошибок', en: 'A ×5 streak without mistakes' }, rarity: 41, goal: 5, get: () => S.bestStreak },
    { id: 'perfect', ico: 'i-target', name: { ru: 'Идеальный раунд', en: 'Perfect Round' }, desc: { ru: 'Закрой раунд на 100%', en: 'Finish a round with 100%' }, rarity: 12, goal: 1, get: () => S.counters.perfect },
    { id: 'flags50', ico: 'i-flag', name: { ru: 'Флагман', en: 'Flagship' }, desc: { ru: '50 верных ответов про флаги', en: '50 correct flag answers' }, rarity: 18, goal: 50, get: () => S.counters.flags },
    { id: 'world195', ico: 'i-globe', name: { ru: 'Гражданин мира', en: 'World Citizen' }, desc: { ru: 'Угадай все 195 флагов мира', en: 'Guess all 195 world flags' }, rarity: 1, goal: 195, get: () => S.flagAll.length },
    { id: 'sportgen', ico: 'i-ball', name: { ru: 'Гений спорта', en: 'Sports Genius' }, desc: { ru: 'Пройди спорт на сложности «Гений»', en: 'Win sport on Genius difficulty' }, rarity: 6, goal: 1, get: () => S.counters.sportHard },
    { id: 'cine30', ico: 'i-film', name: { ru: 'Киноман', en: 'Cinephile' }, desc: { ru: '30 верных ответов в кино', en: '30 correct cinema answers' }, rarity: 22, goal: 30, get: () => S.counters.cinema },
    { id: 'otaku', ico: 'i-sparkle', name: { ru: 'Отаку', en: 'Otaku' }, desc: { ru: '25 верных ответов в аниме', en: '25 correct anime answers' }, rarity: 19, goal: 25, get: () => S.counters.anime },
    { id: 'gamer', ico: 'i-gamepad', name: { ru: 'Геймер', en: 'Gamer' }, desc: { ru: '20 верных ответов в играх', en: '20 correct game answers' }, rarity: 24, goal: 20, get: () => S.counters.games },
    { id: 'hist25', ico: 'i-globe', name: { ru: 'Историк', en: 'Historian' }, desc: { ru: '25 верных дат и событий', en: '25 correct history answers' }, rarity: 15, goal: 25, get: () => S.counters.history },
    { id: 'legend', ico: 'i-crown', name: { ru: 'Легенда лиги', en: 'League Legend' }, desc: { ru: 'Набери 5 000 RP за сезон', en: 'Reach 5,000 RP this season' }, rarity: 3, goal: 5000, get: () => S.rp }
  ];
  let BOTS = [
    { name: 'NEONFOX', rp: 4820, t: { ru: 'Легенда лиги', en: 'League Legend' }, a: ['#8b2fff', '#ff2fd6'], i: 'NF' },
    { name: 'Кира', rp: 4515, t: { ru: 'Гений спорта', en: 'Sports Genius' }, a: ['#00c853', '#7dffef'], i: 'К' },
    { name: 'DrWave', rp: 4210, t: { ru: 'Флагман', en: 'Flagship' }, a: ['#0057ff', '#00e5ff'], i: 'DW' },
    { name: 'Атом', rp: 3905, t: { ru: 'Отаку', en: 'Otaku' }, a: ['#ff7a18', '#ffb347'], i: 'А' },
    { name: 'Miko', rp: 3640, t: { ru: 'Киноман', en: 'Cinephile' }, a: ['#8e1e3c', '#ff6b81'], i: 'M' },
    { name: 'Вектор', rp: 3310, t: { ru: 'Историк', en: 'Historian' }, a: ['#2b4bff', '#ffc93c'], i: 'В' },
    { name: 'Лиса', rp: 850, t: { ru: 'На волне', en: 'On the Wave' }, a: ['#ff2fd6', '#ff7ad9'], i: 'Л' }
  ];
  const body = document.body, A = window.QWAudio;
  const screens = { menu: $('#screen-menu'), hub: $('#screen-hub'), game: $('#screen-game') };
  const cards = $$('.genre-card'), dots = $$('#carousel-dots .dot');
  const answerTpl = $('#tpl-answer');
  let active = 0, curGenre = 'fake', curMode = 'flags', curDiff = 'easy';
  let round = null, timerRAF = null, qStart = 0, qLocked = false;
  let duel = null, pendingStart = false, adTimer = null, toastTimer = null;
  const steamQueue = []; let steamBusy = false, openModal = null, resetArmed = false, resetTimer = null, wheelLock = 0, swipeX = null, swiped = false;

  function ensureMarathonPill() {
    const row = $('#difficulty-row');
    if (row && !row.querySelector('[data-diff="marathon"]')) {
      const btn = document.createElement('button');
      btn.className = 'diff-pill'; btn.dataset.diff = 'marathon'; btn.type = 'button';
      btn.innerHTML = '<svg class="dp-ico"><use href="#i-globe"/></svg><span class="dp-text"><b>Марафон 195</b><small>×2.5 RP</small></span>';
      row.appendChild(btn);
    }
    return $$('#difficulty-row .diff-pill');
  }

  function showScreen(name) {
    Object.keys(screens).forEach(k => screens[k].classList.toggle('is-active', k === name));
    body.dataset.screen = name;
    body.dataset.genre = name === 'menu' ? 'base' : (name === 'game' && round ? round.genre : curGenre);
    screens[name].scrollTop = 0;
    if (A) A.whoosh();
  }

  function layoutCarousel() {
    const n = cards.length;
    cards.forEach((c, i) => {
      let d = ((i - active) % n + n) % n; if (d > n / 2) d -= n;
      c.classList.remove('pos-0', 'pos-1', 'pos-2', 'pos-3', 'pos-n1', 'pos-n2', 'pos-n3', 'is-active');
      c.classList.add(d === 0 ? 'pos-0' : d === 1 ? 'pos-1' : d === 2 ? 'pos-2' : d === 3 ? 'pos-3' : d === -1 ? 'pos-n1' : d === -2 ? 'pos-n2' : 'pos-n3');
      if (d === 0) c.classList.add('is-active');
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === active));
  }
  function goTo(i) { active = ((i % cards.length) + cards.length) % cards.length; layoutCarousel(); selectGenre(GENRES[active].id); }
  const step = d => goTo(active + d);

  function selectGenre(id) {
    curGenre = id; body.dataset.genre = id;
    const g = G(id), en = lang() === 'en';
    $('#mode-genre-title').textContent = en ? g.en : g.ru;
    $('#mode-genre-desc').textContent = tx(g.desc);
    const modes = Object.keys(MODES).filter(k => MODES[k].genre === id);
    const remembered = S.lastMode[id];
    curMode = modes.indexOf(remembered) >= 0 ? remembered : modes[0];
    $('#mode-grid').innerHTML = modes.map(k => {
      const m = MODES[k], opts = m.type === 'quad' ? 4 : 2;
      const sub = (m.type === 'versus' ? (en ? 'A vs B' : 'Оригинал vs Фейк') : opts + ' ' + (en ? 'options' : 'варианта')) + ' • ' + m.items.length + ' ' + (en ? 'q.' : 'вопр.');
      return '<button class="mode-chip' + (k === curMode ? ' is-selected' : '') + '" data-mode="' + k + '" type="button">' +
        '<span class="mc-ico"><svg><use href="#' + m.icon + '"/></svg></span>' +
        '<span class="mc-text"><b>' + tx(m.name) + '</b><small>' + sub + '</small></span>' +
        '<span class="mc-check"><svg><use href="#i-check"/></svg></span></button>';
    }).join('');
    $$('#mode-grid .mode-chip').forEach(chip => chip.addEventListener('click', () => {
      $$('#mode-grid .mode-chip').forEach(c => c.classList.toggle('is-selected', c === chip));
      curMode = chip.dataset.mode; S.lastMode[curGenre] = curMode; save(); updateDiffUI(); updatePlayMeta();
    }));
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) {
      mp.style.display = (id === 'fake' && (curMode === 'flags' || curMode === 'flag-original')) ? '' : 'none';
      if (mp.style.display === 'none' && curDiff === 'marathon') curDiff = 'easy';
    }
    updateDiffUI(); updatePlayMeta();
  }

  function updateDiffUI() {
    const isFlag = curMode === 'flags' || curMode === 'flag-original';
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) mp.style.display = isFlag ? '' : 'none';
    ensureMarathonPill().forEach(p => {
      const d = p.dataset.diff;
      p.classList.toggle('is-selected', d === curDiff);
      const sm = $('.dp-text small', p);
      if (!sm) return;
      if (isFlag && MODES[curMode]) {
        if (d === 'marathon') sm.textContent = S.flagAll.length + '/' + MODES[curMode].items.length + ' • ×2.5 RP';
        else {
          const tot = MODES[curMode].items.filter(it => (it.diff || 'easy') === d).length;
          const seen = (S.flagSeen[d] || []).length;
          sm.textContent = Math.min(seen, tot) + '/' + tot + ' • ×' + DIFFS[d].mult + ' RP';
        }
      } else sm.textContent = '×' + DIFFS[d].mult + ' RP';
    });
  }

  function updatePlayMeta() {
    const m = MODES[curMode]; if (!m) return;
    const n = curDiff === 'marathon' ? m.items.length : Math.min(10, m.items.length);
    const mins = Math.max(1, Math.round(n * DIFFS[curDiff].time / 60));
    $('#play-meta').textContent = L(n + ' вопросов • ~' + mins + ' мин', n + ' questions • ~' + mins + ' min');
  }
  function renderEnergy() {
    [$('#energy-bar'), $('#game-energy')].forEach(bar => {
      if (!bar) return;
      $$('.energy-cell', bar).forEach((c, i) => c.classList.toggle('is-full', i < S.energy));
      bar.classList.toggle('is-low', S.energy <= 1);
    });
    $('#energy-count').textContent = S.energy + '/3';
  }
  function renderRank() {
    const r = rankOf(S.rp);
    $('#rank-name').textContent = rankName(r.cur); $('#rank-fill').style.setProperty('--p', r.p + '%'); $('#rp-value').textContent = fmt(S.rp);
    $('.rh-name').textContent = rankName(r.cur); $('.rh-rp b').textContent = fmt(S.rp); $('.rank-hero .rank-bar i').style.setProperty('--p', r.p + '%');
    $('.rh-next').textContent = r.next ? L('До «' + r.next.ru + '» осталось ' + fmt(r.left) + ' RP', fmt(r.left) + ' RP to ' + r.next.en) : L('Максимальный ранг сезона', 'Top rank of the season');
  }
  function renderStats() {
    const acc = S.answered ? Math.round(S.correct / S.answered * 100) : 0;
    let fav = null, best = 0;
    Object.keys(S.plays).forEach(k => { if (S.plays[k] > best) { best = S.plays[k]; fav = k; } });
    const cells = $$('#tab-stats .stat-cell');
    const vals = [S.rounds, acc + '%', '×' + S.bestStreak, fav ? (lang() === 'en' ? G(fav).en : G(fav).ru) : '—'];
    const labels = [L('раундов', 'rounds'), L('точность', 'accuracy'), L('лучшая серия', 'best streak'), L('любимый жанр', 'top genre')];
    cells.forEach((c, i) => { $('b', c).textContent = vals[i]; $('span', c).textContent = labels[i]; });
    const list = $('.recent-list');
    if (!S.recent.length) { list.innerHTML = '<div class="recent-row"><span class="rr-name">' + L('Пока нет раундов — сыграй первый!', 'No rounds yet — play your first!') + '</span></div>'; return; }
    list.innerHTML = S.recent.slice(0, 4).map(r => {
      const g = G(r.g), m = MODES[r.m];
      const cols = { fake: ['#8b2fff', '#ff2fd6'], sport: ['#00c853', '#7dffef'], cinema: ['#8e1e3c', '#ff6b81'], anime: ['#7b2ff7', '#ff7a18'], games: ['#0057ff', '#00e5ff'], history: ['#2b4bff', '#ffc93c'] }[r.g];
      return '<div class="recent-row"><span class="rr-dot" style="--d1:' + cols[0] + ';--d2:' + cols[1] + '"></span><span class="rr-name">' + (lang() === 'en' ? g.en : g.ru) + ' • ' + tx(m.name) + '</span><b class="rr-score">' + r.s + '/' + r.t + '</b><span class="rr-rp">+' + r.rp + ' RP</span></div>';
    }).join('');
  }
  function renderAchv() {
    let unlocked = 0;
    $('#achv-grid').innerHTML = ACHV.map(a => {
      const val = Math.min(a.get(), a.goal), done = S.unlocked.indexOf(a.id) >= 0;
      if (done) unlocked++;
      const prog = done ? '<span class="achv-done"><svg><use href="#i-check"/></svg>' + L('ПОЛУЧЕНО', 'UNLOCKED') + '</span>'
        : '<div class="achv-bar"><i style="--p:' + Math.round(val / a.goal * 100) + '%"></i></div><small>' + fmt(val) + ' / ' + fmt(a.goal) + '</small>';
      return '<div class="achv' + (done ? ' is-unlocked' : '') + '"><span class="achv-ico"><svg><use href="#' + a.ico + '"/></svg>' + (done ? '' : '<i class="achv-lock"><svg><use href="#i-lock"/></svg></i>') + '</span>' +
        '<div class="achv-body"><b>' + tx(a.name) + '</b><small>' + tx(a.desc) + '</small>' + prog + '</div><span class="achv-rarity">' + a.rarity + '%</span></div>';
    }).join('');
    $('#achv-count').textContent = unlocked + ' / ' + ACHV.length;
    $('.achv-total i').style.setProperty('--p', (unlocked / ACHV.length * 100) + '%');
  }
  function checkAchv() {
    ACHV.forEach(a => { if (S.unlocked.indexOf(a.id) < 0 && a.get() >= a.goal) { S.unlocked.push(a.id); steamQueue.push(a); } });
    save(); renderAchv(); pumpSteam();
  }
  function pumpSteam() {
    if (steamBusy || !steamQueue.length) return; steamBusy = true;
    const a = steamQueue.shift();
    $('#steam-toast-name').textContent = tx(a.name);
    $('#steam-toast-rarity').textContent = (a.rarity <= 5 ? L('Эпическое', 'Epic') : a.rarity <= 15 ? L('Редкое', 'Rare') : L('Обычное', 'Common')) + ' • ' + a.rarity + '%';
    const t = $('#steam-toast'); t.classList.add('is-shown'); if (A) A.unlock();
    setTimeout(() => { t.classList.remove('is-shown'); setTimeout(() => { steamBusy = false; pumpSteam(); }, 500); }, 3500);
  }
  function renderLeaders() {
    const r = rankOf(S.rp);
    const rows = BOTS.map(b => ({ name: b.name, rp: b.rp, t: tx(b.t), a: b.a, i: b.i, self: false }))
      .concat([{ name: L('Ты', 'You'), rp: S.rp, t: rankName(r.cur), a: ['#c8ff2e', '#00d5ff'], i: L('ТЫ', 'YOU'), self: true }]).sort((x, y) => y.rp - x.rp);
    $('.lb-list').innerHTML = rows.map((row, idx) => {
      const pos = idx + 1, posHtml = pos <= 3 ? '<span class="lb-pos"><svg class="lb-medal"><use href="#i-medal"/></svg></span>' : '<span class="lb-pos"><b>' + pos + '</b></span>';
      return '<div class="lb-row' + (row.self ? ' is-self' : '') + '" data-pos="' + pos + '">' + posHtml + '<span class="lb-ava" style="--av1:' + row.a[0] + ';--av2:' + row.a[1] + '">' + row.i + '</span><span class="lb-name">' + row.name + '<small>' + row.t + '</small></span><span></span><b class="lb-rp">' + fmt(row.rp) + '</b></div>';
    }).join('');
  }
  function buildRound(genre, mode, diff) {
    const m = MODES[mode], isFlag = mode === 'flags' || mode === 'flag-original';
    let pool = diff === 'marathon' ? m.items.slice() : m.items.filter(it => (it.diff || 'easy') === diff);
    if (!pool.length) pool = m.items.slice();
    if (isFlag && diff !== 'marathon') {
      const seen = S.flagSeen[diff] || [];
      let fresh = pool.filter(it => seen.indexOf(it.flag || (it.art && it.art.slice(5))) < 0);
      if (fresh.length < 10) { S.flagSeen[diff] = []; fresh = pool; save(); }
      pool = fresh;
    }
    const items = shuffle(pool).slice(0, diff === 'marathon' ? pool.length : Math.min(10, pool.length));
    return { genre, mode, diff, items, i: 0, correct: 0, streak: 0, best: 0, rp: 0, marks: [] };
  }
  function startRound() {
    if (S.energy <= 0) { pendingStart = true; openModalEl($('#modal-revive')); return; }
    round = buildRound(curGenre, curMode, curDiff);
    S.plays[curGenre] = (S.plays[curGenre] || 0) + 1; S.lastMode[curGenre] = curMode; S.lastDiff = curDiff; save();
    showScreen('game'); renderHUD(); renderQuestion();
  }
  function renderHUD() {
    if (!round) return;
    const m = MODES[round.mode], d = DIFFS[round.diff];
    $('#q-counter').innerHTML = '<b>' + (round.i + 1) + '</b>/' + round.items.length;
    const dt = $('#q-difficulty'); dt.dataset.diff = round.diff; dt.textContent = (lang() === 'en' ? d.en : d.ru).toUpperCase();
    $('#q-mode-name').textContent = tx(m.name).toUpperCase();
    $('#q-progress').innerHTML = round.items.map((_, i) => '<i class="' + (i < round.i ? (round.marks[i] ? 'is-done' : 'is-miss') : i === round.i ? 'is-current' : '') + '"></i>').join('');
    renderEnergy();
    $('#streak-chip').classList.toggle('is-hidden', round.streak < 2);
    $('#streak-value').textContent = '×' + round.streak;
  }
  function questionText(m, item) {
    if (item.stem) return tx(item.stem);
    if (m.type === 'duo' || m.type === 'versus') return tx(item.text || m.stem);
    if (item.text && m.stem) return tx(m.stem) + ' ' + tx(item.text);
    return tx(item.text || m.stem);
  }
  function renderQuestion() {
    const m = MODES[round.mode], item = round.items[round.i];
    qLocked = false; $('#q-feedback').className = 'q-feedback is-hidden'; $('#btn-next').classList.add('is-hidden');
    $$('.vs-pane').forEach(p => p.classList.remove('is-right', 'is-wrong'));
    const visual = $('#q-visual'), answers = $('#answers'); answers.innerHTML = '';
    let correctIdx = 0, labels = [];
    if (m.type === 'versus') {
      visual.dataset.kind = 'versus';
      const first = Math.random() < 0.5;
      const aKey = round.mode === 'flag-original' ? (first ? 'flag:' + item.flag : 'flagfake:' + item.flag) : (first ? item.aiImg : item.realImg);
      const bKey = round.mode === 'flag-original' ? (first ? 'flagfake:' + item.flag : 'flag:' + item.flag) : (first ? item.realImg : item.aiImg);
      $('#vs-media-a').innerHTML = renderArt(aKey); $('#vs-media-b').innerHTML = renderArt(bKey);
      $('#vs-pane-a figcaption').textContent = L('ВАРИАНТ А', 'VARIANT A'); $('#vs-pane-b figcaption').textContent = L('ВАРИАНТ Б', 'VARIANT B');
      $('#q-text').textContent = questionText(m, item);
      labels = [L('ВАРИАНТ А', 'VARIANT A'), L('ВАРИАНТ Б', 'VARIANT B')];
      correctIdx = first ? 0 : 1; answers.dataset.layout = 'duo'; round.info = item.info;
    } else if (m.type === 'duo') {
      visual.dataset.kind = 'none'; $('#q-text').textContent = questionText(m, item);
      labels = m.options.map(tx); correctIdx = item.a; answers.dataset.layout = 'duo'; round.info = item.info;
    } else {
      const hasArt = !!item.art; visual.dataset.kind = hasArt ? 'single' : 'none';
      if (hasArt) $('#q-media').innerHTML = renderArt(item.art);
      $('#q-text').textContent = questionText(m, item);
      const opts = shuffle([item.a].concat(wrongsFor(round.mode, item).slice(0, 3)));
      correctIdx = opts.indexOf(item.a); labels = opts.map(tx); answers.dataset.layout = 'quad'; round.info = item.info;
    }
    labels.forEach((lab, i) => {
      const node = answerTpl.content.firstElementChild.cloneNode(true);
      $('.a-key', node).textContent = answers.dataset.layout === 'duo' ? (i === 0 ? 'A' : 'B') : String(i + 1);
      $('.a-label', node).textContent = lab;
      node.addEventListener('click', () => answer(i));
      answers.appendChild(node);
    });
    round.correctIdx = correctIdx; round.labels = labels; renderHUD(); startTimer();
  }
  function startTimer() {
    stopTimer(); const total = DIFFS[round.diff].time * 1000; qStart = performance.now();
    const fill = $('#q-timer-fill'), wrap = $('#q-timer'); fill.style.setProperty('--p', '100%'); wrap.classList.remove('is-low');
    const loop = now => {
      if (!round || qLocked) return;
      const left = clamp(1 - (now - qStart) / total, 0, 1);
      fill.style.setProperty('--p', (left * 100) + '%'); wrap.classList.toggle('is-low', left < 0.28);
      if (left <= 0) { answer(-1); return; }
      timerRAF = requestAnimationFrame(loop);
    };
    timerRAF = requestAnimationFrame(loop);
  }
  function stopTimer() { if (timerRAF) { cancelAnimationFrame(timerRAF); timerRAF = null; } }
  function answer(idx) {
    if (qLocked || !round) return; qLocked = true; stopTimer();
    const ok = idx === round.correctIdx, item = round.items[round.i];
    $$('.answer-btn', $('#answers')).forEach((b, i) => { b.disabled = true; if (i === round.correctIdx) b.classList.add('is-correct'); else if (i === idx) b.classList.add('is-wrong'); else b.classList.add('is-dim'); });
    if (MODES[round.mode].type === 'versus') [$('#vs-pane-a'), $('#vs-pane-b')].forEach((p, i) => { if (i === round.correctIdx) p.classList.add('is-right'); else if (i === idx) p.classList.add('is-wrong'); });
    round.marks[round.i] = ok;
    const fb = $('#q-feedback'); fb.className = 'q-feedback ' + (ok ? 'is-ok' : 'is-no');
    if (ok) {
      round.correct++; round.streak++; round.best = Math.max(round.best, round.streak); S.correct++;
      if (round.mode === 'flags' || round.mode === 'flag-original') {
        S.counters.flags++;
        const fc = item.flag || (item.art && item.art.slice(5));
        if (fc) {
          if (S.flagAll.indexOf(fc) < 0) S.flagAll.push(fc);
          if (round.diff !== 'marathon' && S.flagSeen[round.diff] && S.flagSeen[round.diff].indexOf(fc) < 0) S.flagSeen[round.diff].push(fc);
        }
      }
      if (round.genre === 'cinema') S.counters.cinema++; if (round.genre === 'anime') S.counters.anime++;
      if (round.genre === 'games') S.counters.games++; if (round.genre === 'history') S.counters.history++;
      const gain = Math.round(10 * DIFFS[round.diff].mult + Math.min(10, Math.max(0, round.streak - 2) * 2));
      round.rp += gain;
      $('#fb-title').textContent = L('Верно!', 'Correct!');
      $('#fb-text').textContent = (round.info ? tx(round.info) + ' ' : '') + '(+' + gain + ' RP)';
      if (A) A.correct();
    } else {
      round.streak = 0; S.energy = Math.max(0, S.energy - 1);
      $('#fb-title').textContent = idx === -1 ? L('Время вышло!', 'Time is up!') : L('Неверно!', 'Wrong!');
      $('#fb-text').textContent = L('Правильный ответ: ', 'Correct answer: ') + round.labels[round.correctIdx] + (round.info ? '. ' + tx(round.info) : '');
      if (A) A.wrong();
    }
    S.answered++; S.bestStreak = Math.max(S.bestStreak, round.best); renderEnergy(); renderHUD(); updateDiffUI(); save(); checkAchv();
    const next = $('#btn-next'); next.classList.remove('is-hidden');
    $('span', next).textContent = round.i === round.items.length - 1 ? L('ИТОГИ', 'RESULTS') : L('ДАЛЬШЕ', 'NEXT');
    if (S.energy <= 0) setTimeout(() => { pendingStart = false; openModalEl($('#modal-revive')); }, 750);
  }
  function nextQuestion() {
    if (!round) return; if (S.energy <= 0) { pendingStart = false; openModalEl($('#modal-revive')); return; }
    if (round.i >= round.items.length - 1) { finishRound(); return; }
    round.i++; renderQuestion();
  }
  function finishRound() {
    stopTimer(); const total = round.items.length, score = round.correct, perfect = score === total;
    let rp = round.rp + (perfect ? 25 : 0); const before = rankOf(S.rp).p; S.rp += rp; S.rounds++;
    if (perfect) S.counters.perfect = 1;
    if (round.genre === 'sport' && round.diff === 'hard' && score >= Math.ceil(total * 0.8)) S.counters.sportHard = 1;
    S.recent.unshift({ g: round.genre, m: round.mode, s: score, t: total, rp }); S.recent = S.recent.slice(0, 6);
    BOTS.forEach(b => { b.rp = Math.max(200, b.rp + Math.round(rnd(-18, 26))); }); save();
    const g = G(round.genre), m = MODES[round.mode], d = DIFFS[round.diff];
    $('#result-score').textContent = score; $('.result-score span').textContent = '/' + total;
    $('#result-title').textContent = perfect ? L('ИДЕАЛЬНО!', 'FLAWLESS!') : score >= total * 0.7 ? L('МОЩНО!', 'STRONG!') : score >= total * 0.4 ? L('НЕПЛОХО!', 'NOT BAD!') : L('ЕЩЁ ПОПЫТКА?', 'TRY AGAIN?');
    $('#result-sub').textContent = (lang() === 'en' ? g.en : g.ru) + ' • ' + tx(m.name) + ' • ' + (lang() === 'en' ? d.en : d.ru);
    $('#result-rp').innerHTML = '<svg><use href="#i-bolt"/></svg>+' + rp + ' RP';
    $('#result-acc').innerHTML = '<svg><use href="#i-target"/></svg>' + Math.round(score / total * 100) + '% ' + L('точность', 'accuracy');
    $('#result-streak').innerHTML = '<svg><use href="#i-fire"/></svg>×' + round.best + ' ' + L('серия', 'streak');
    const r = rankOf(S.rp); $('#result-rank-fill').style.setProperty('--p', r.p + '%');
    $('.result-rank small').textContent = rankName(r.cur) + ' • +' + Math.max(0, Math.round(r.p - before)) + '%';
    const dc = $('#duel-compare');
    if (duel) {
      dc.classList.remove('is-hidden'); const rows = $$('.duel-row', dc);
      $('.duel-name', rows[0]).textContent = L('ТЫ', 'YOU'); $('.duel-bar i', rows[0]).style.setProperty('--p', (score / total * 100) + '%'); $('.duel-score', rows[0]).textContent = score + '/' + total;
      $('.duel-name', rows[1]).textContent = duel.n; $('.duel-bar i', rows[1]).style.setProperty('--p', (duel.s / duel.t * 100) + '%'); $('.duel-score', rows[1]).textContent = duel.s + '/' + duel.t;
      const v = $('#duel-verdict'), win = score / total > duel.s / duel.t, draw = score / total === duel.s / duel.t;
      v.textContent = win ? L('ТЫ ПОБЕДИЛ!', 'YOU WIN!') : draw ? L('НИЧЬЯ!', 'DRAW!') : L('СОПЕРНИК ВПЕРЕДИ', 'RIVAL WINS');
      duel = null; $('#duel-banner').classList.add('is-hidden');
    } else dc.classList.add('is-hidden');
    renderRank(); renderStats(); renderLeaders(); checkAchv(); openModalEl($('#modal-result'));
    setTimeout(() => $('#result-ring').style.setProperty('--p', Math.round(score / total * 100)), 80);
    if (A) A.finish(); if (score >= total * 0.7) confetti(score === total ? 60 : 35); round = null;
  }
  function confetti(n) {
    const box = $('#confetti'), cols = ['#c8ff2e', '#00d5ff', '#ff2fb3', '#7a1fd0', '#3dff9e', '#ffc233'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.className = 'confetti-piece'; p.style.left = rnd(0, 100) + 'vw';
      p.style.setProperty('--cc', pick(cols)); p.style.setProperty('--dx', rnd(-140, 140) + 'px');
      p.style.setProperty('--dur', rnd(2.2, 3.8) + 's'); p.style.setProperty('--rot', rnd(360, 1080) + 'deg');
      box.appendChild(p); setTimeout(() => p.remove(), 4200);
    }
  }
  function openModalEl(el) { if (!el) return; openModal = el; el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
  function closeModalEl(el) { if (!el) return; el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); if (openModal === el) openModal = null; if (el.id === 'modal-result' && !round && body.dataset.screen === 'game') { showScreen('hub'); goTo(active); } }
  function showAd(cb) {
    const ov = $('#ad-overlay'); let left = 5; $('#ad-count').textContent = left; $('#ad-bar-fill').style.width = '0%';
    ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false'); clearInterval(adTimer);
    adTimer = setInterval(() => {
      left--; $('#ad-count').textContent = Math.max(0, left); $('#ad-bar-fill').style.width = ((5 - left) / 5 * 100) + '%';
      if (left > 0 && A) A.tick();
      if (left <= 0) { clearInterval(adTimer); adTimer = null; ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); cb(); }
    }, 1000);
  }
  function grantCharge() { S.energy = Math.min(3, S.energy + 1); save(); renderEnergy(); toast(L('+1 заряд восстановлен', '+1 charge restored')); if (A) A.correct(); }
  function toast(msg) { $('#toast-text').textContent = msg; const t = $('#toast'); t.classList.add('is-shown'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('is-shown'), 2600); }
  function readDuel() {
    try {
      const p = new URLSearchParams(location.search).get('duel'); if (!p) return;
      const d = JSON.parse(decodeURIComponent(escape(atob(p)))); if (!d || !MODES[d.m]) return;
      duel = d; $('#duel-banner-text').innerHTML = L('Вызов от <b>' + d.n + '</b>: побей <b>' + d.s + '/' + d.t + '</b>', 'Challenge from <b>' + d.n + '</b>: beat <b>' + d.s + '/' + d.t + '</b>');
      $('#duel-banner').classList.remove('is-hidden');
    } catch (e) {}
  }
  function applyLang() {
    const en = lang() === 'en'; document.documentElement.lang = en ? 'en' : 'ru';
    $('.logo-sub').textContent = en ? 'THE BIG BROWSER QUIZ' : 'БОЛЬШОЙ БРАУЗЕРНЫЙ КВИЗ';
    $('#btn-start .mp-text b').textContent = en ? 'START' : 'НАЧАТЬ';
    $('#btn-settings .mp-text b').textContent = en ? 'SETTINGS' : 'НАСТРОЙКИ';
    $('#btn-profile .mp-text b').textContent = en ? 'PROFILE & RANKING' : 'ПРОФИЛЬ И РЕЙТИНГ';
    $('.hub-title').textContent = en ? 'CHOOSE A GENRE' : 'ВЫБЕРИ ЖАНР';
    cards.forEach((c, i) => { const g = GENRES[i]; $('.gc-title', c).textContent = en ? g.en : g.ru; $('.gc-tag', c).textContent = tx(g.tag); $('.gc-cta span', c).textContent = en ? 'OPEN' : 'ОТКРЫТЬ'; });
    ensureMarathonPill().forEach(p => { $('.dp-text b', p).textContent = en ? DIFFS[p.dataset.diff].en : DIFFS[p.dataset.diff].ru; });
    $('#btn-play .pc-text b').textContent = en ? 'START ROUND' : 'НАЧАТЬ РАУНД';
    renderRank(); renderStats(); renderAchv(); renderLeaders(); selectGenre(curGenre);
    if (body.dataset.screen === 'menu') body.dataset.genre = 'base';
  }

  const _origApplyLang = applyLang;
  applyLang = function () {
    _origApplyLang();
    const en = lang() === 'en';
    const setT = (s, ru, e) => { const el = $(s); if (el) el.textContent = en ? e : ru; };
    setT('#btn-start .mp-text small', '6 жанров • 22 режима • дуэли', '6 genres • 20 modes • duels');
    setT('#btn-settings .mp-text small', 'звук • музыка • язык', 'sound • music • language');
    setT('#btn-profile .mp-text small', 'ранг • достижения • топ игроков', 'rank • achievements • leaderboard');
    setT('#btn-ad-energy .tb-btn-label', '+1 заряд', '+1 charge');
    setT('.hub-hint', 'колесо • стрелки • свайп', 'wheel • arrows • swipe');
    const mpk = $('.mp-kicker'); if (mpk) mpk.innerHTML = (en ? 'GENRE MODES' : 'РЕЖИМЫ ЖАНРА') + ' <i>///</i>';
    setT('.diff-block .mp-label', 'СЛОЖНОСТЬ', 'DIFFICULTY');
    cards.forEach((c, i) => {
      const k = $('.gc-kicker', c); if (k) k.textContent = (en ? 'GENRE 0' : 'ЖАНР 0') + (i + 1);
      const chips = $$('.gc-meta .chip', c);
      const cnt = Object.keys(MODES).filter(m => MODES[m].genre === GENRES[i].id).length;
      if (chips[0]) chips[0].textContent = en ? (cnt + ' MODES') : (cnt + (cnt === 1 ? ' режим' : cnt < 5 ? ' режима' : ' режимов'));
      if (chips[1]) chips[1].textContent = en ? 'QUESTIONS' : 'вопросы';
    });
    const tk = $('.ticker-track');
    if (tk) {
      const sp = en
        ? ['NEW SEASON STARTED', 'MODE: AI OR REAL', 'KHL & NHL IN SPORTS', 'LEAGUE UPDATED — CLAIM TOP-1', 'BEAT YOUR PERSONAL RECORD']
        : ['НОВЫЙ СЕЗОН СТАРТОВАЛ', 'РЕЖИМ: НЕЙРОСЕТЬ ИЛИ РЕАЛ', 'КХЛ И НХЛ УЖЕ В СПОРТЕ', 'ЛИГА ОБНОВЛЕНА — ЗАБЕРИ ТОП-1', 'ПОБЕЙ СВОЙ ЛИЧНЫЙ РЕКОРД'];
      const html = sp.map(s => '<span>' + s + '</span><i>///</i>').join('');
      tk.innerHTML = html + html;
    }
    setT('#settings-title', 'НАСТРОЙКИ', 'SETTINGS');
    const sr = $$('#modal-settings .set-label b');
    if (sr[0]) sr[0].textContent = en ? 'Music' : 'Музыка';
    if (sr[1]) sr[1].textContent = en ? 'Key sounds' : 'Звук клавиш';
    if (sr[2]) sr[2].textContent = en ? 'Language' : 'Язык';
    setT('#btn-reset span', 'Сбросить прогресс', 'Reset progress');
    setT('#modal-settings .set-note', 'Прогресс, ранг и достижения хранятся в этом браузере.', 'Progress, rank, and achievements are saved in this browser.');
    setT('#profile-title', 'ПРОФИЛЬ И РЕЙТИНГ', 'PROFILE & RATING');
    const pt = $$('#profile-tabs .tab span');
    if (pt[0]) pt[0].textContent = en ? 'Stats & Rank' : 'Статистика и Ранг';
    if (pt[1]) pt[1].textContent = en ? 'Achievements' : 'Достижения';
    if (pt[2]) pt[2].textContent = en ? 'Leaderboard' : 'Таблица лидеров';
    setT('#tab-stats > .mp-label', 'ПОСЛЕДНИЕ РАУНДЫ', 'RECENT ROUNDS');
    setT('#tab-leaders .set-note', 'Таблица обновляется после каждого раунда.', 'Leaderboard updates after every round.');
    setT('#btn-game-back span', 'ВЫЙТИ', 'EXIT');
    const gh = $('.game-hint'); if (gh) gh.innerHTML = en ? 'Keys <kbd>1</kbd>–<kbd>4</kbd> — answer • <kbd>Enter</kbd> — next' : 'Клавиши <kbd>1</kbd>–<kbd>4</kbd> — ответ • <kbd>Enter</kbd> — дальше';
    setT('#revive-title', 'ЗАРЯД НА НУЛЕ', 'OUT OF CHARGE');
    setT('#revive-desc', 'Заряды закончились. Подожди 30 секунд для бесплатного восстановления или возьми заряд сразу', 'No charges left. Wait 30 seconds for a free recharge or get one instantly');
    setT('#rt-label', 'Бесплатный заряд', 'Free charge');
    setT('#revive-ad-title', 'ПОЛУЧИТЬ СРАЗУ (+1 ЗАРЯД)', 'GET NOW (+1 CHARGE)');
    setT('#revive-ad-sub', 'за просмотр рекламы', 'by watching an ad');
    setT('#revive-exit-label', 'ВЫЙТИ В МЕНЮ', 'EXIT TO MENU');
    const re = $('#result-energy'); if (re) re.innerHTML = '<svg><use href="#i-bolt"/></svg>' + (en ? '+1 charge for win' : '+1 заряд за победу');
    setT('#btn-again span', 'ЕЩЁ РАУНД', 'PLAY AGAIN');
    setT('#btn-result-menu span', 'В МЕНЮ', 'TO MENU');
  };
  function wire() {
    document.addEventListener('pointerdown', e => { if (A) A.resume(); if (e.target.closest('button, .genre-card, .dot')) { if (A) A.click(); } }, { passive: true });
    $('#btn-start').addEventListener('click', () => { showScreen('hub'); goTo(active); });
    $('#btn-settings').addEventListener('click', () => openModalEl($('#modal-settings')));
    $('#btn-profile').addEventListener('click', () => { renderStats(); renderAchv(); renderLeaders(); openModalEl($('#modal-profile')); });
    $('#btn-hub-back').addEventListener('click', () => showScreen('menu'));
    $('#carousel-prev').addEventListener('click', () => step(-1)); $('#carousel-next').addEventListener('click', () => step(1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    cards.forEach((c, i) => c.addEventListener('click', () => { if (!swiped && i !== active) goTo(i); }));
    const car = $('#ps5-carousel');
    car.addEventListener('wheel', e => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(d) < 8) return; e.preventDefault(); const now = Date.now(); if (now - wheelLock < 280) return; wheelLock = now; step(d > 0 ? 1 : -1); }, { passive: false });
    car.addEventListener('pointerdown', e => { swipeX = e.clientX; swiped = false; });
    car.addEventListener('pointerup', e => { if (swipeX === null) return; const dx = e.clientX - swipeX; swipeX = null; if (Math.abs(dx) > 45) { swiped = true; step(dx < 0 ? 1 : -1); setTimeout(() => swiped = false, 60); } });
    ensureMarathonPill().forEach(p => p.addEventListener('click', () => { curDiff = p.dataset.diff; S.lastDiff = curDiff; save(); updateDiffUI(); updatePlayMeta(); }));
    $('#btn-play').addEventListener('click', startRound);
    $('#btn-game-back').addEventListener('click', () => { stopTimer(); round = null; showScreen('menu'); });
    $('#btn-next').addEventListener('click', nextQuestion);
    const vm = $('#vol-music'), vs = $('#vol-sfx');
    vm.addEventListener('input', () => { S.music = +vm.value; vm.style.setProperty('--val', S.music + '%'); $('#vol-music-val').textContent = S.music + '%'; if (A) A.setMusicVolume(S.music / 100); save(); });
    vs.addEventListener('input', () => { S.sfx = +vs.value; vs.style.setProperty('--val', S.sfx + '%'); $('#vol-sfx-val').textContent = S.sfx + '%'; if (A) A.setSfxVolume(S.sfx / 100); save(); });
    $$('#lang-toggle .seg-btn').forEach(b => b.addEventListener('click', () => { $$('#lang-toggle .seg-btn').forEach(x => x.classList.toggle('is-active', x === b)); S.lang = b.dataset.lang; save(); applyLang(); }));
    $('#btn-reset').addEventListener('click', () => { if (!resetArmed) { resetArmed = true; $('#btn-reset span').textContent = L('Нажми ещё раз', 'Tap again'); clearTimeout(resetTimer); resetTimer = setTimeout(() => { resetArmed = false; applyLang(); }, 3000); return; } localStorage.removeItem(SAVE_KEY); location.reload(); });
    $$('#profile-tabs .tab').forEach(t => t.addEventListener('click', () => { $$('#profile-tabs .tab').forEach(x => x.classList.toggle('is-active', x === t)); $$('.tab-panel').forEach(p => p.classList.toggle('is-active', p.id === 'tab-' + t.dataset.tab)); }));
    $('#btn-revive-ad').addEventListener('click', () => { closeModalEl($('#modal-revive')); showAd(() => { grantCharge(); if (pendingStart) { pendingStart = false; startRound(); } else if (round) renderQuestion(); }); });
    $('#btn-revive-exit').addEventListener('click', () => { closeModalEl($('#modal-revive')); stopTimer(); round = null; showScreen('menu'); });
    $('#btn-ad-energy').addEventListener('click', () => { if (S.energy >= 3) { toast(L('Заряды полные', 'Charges full')); return; } showAd(grantCharge); });
    $('#btn-again').addEventListener('click', () => { closeModalEl($('#modal-result')); startRound(); });
    $('#btn-result-menu').addEventListener('click', () => { closeModalEl($('#modal-result')); showScreen('menu'); });
    const sb = $('#btn-sound'); sb.setAttribute('aria-pressed', S.sound ? 'true' : 'false');
    sb.addEventListener('click', () => { S.sound = !S.sound; sb.setAttribute('aria-pressed', S.sound ? 'true' : 'false'); if (A) { A.resume(); A.setMuted(!S.sound); } save(); });
    $('#btn-duel-accept').addEventListener('click', () => { if (!duel) return; curGenre = duel.g; curMode = duel.m; curDiff = duel.d || 'easy'; showScreen('hub'); goTo(GENRES.findIndex(g => g.id === curGenre)); $('#duel-banner').classList.add('is-hidden'); });
    $('#btn-duel-dismiss').addEventListener('click', () => { duel = null; $('#duel-banner').classList.add('is-hidden'); });
    $$('.modal [data-close]').forEach(el => el.addEventListener('click', () => closeModalEl(el.closest('.modal'))));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && openModal && openModal.id !== 'modal-revive') closeModalEl(openModal); if (!openModal && body.dataset.screen === 'game' && round) { if (e.key >= '1' && e.key <= '4') { const b = $$('#answers .answer-btn')[+e.key - 1]; if (b && !qLocked) b.click(); } if (e.key === 'Enter' && !$('#btn-next').classList.contains('is-hidden')) nextQuestion(); } });
  }
  function init() { if (A) { A.setMusicVolume(S.music / 100); A.setSfxVolume(S.sfx / 100); A.setMuted(!S.sound); } ensureMarathonPill(); applyLang(); renderEnergy(); layoutCarousel(); wire(); readDuel(); showScreen('menu'); body.dataset.genre = 'base'; window.QWApp = { get S() { return S; }, get round() { return round; }, get pendingStart() { return pendingStart; }, set pendingStart(v) { pendingStart = v; }, renderEnergy, save, grantCharge, startRound, renderQuestion, openModalEl, closeModalEl }; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
