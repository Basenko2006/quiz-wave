(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = 'qw.save.v2';
  const getS = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const setS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const getMode = () => { const c = $('#mode-grid .mode-chip.is-selected'); return c ? c.dataset.mode : ''; };
  const isClubs = () => getMode() === 'clubs';

  const PAL = {
    juventus:['rgba(235,240,250,.48)','rgba(120,130,150,.18)'], marseille:['rgba(47,174,224,.45)','rgba(255,255,255,.16)'],
    wolves:['rgba(253,185,19,.42)','rgba(35,31,32,.22)'], atalanta:['rgba(30,113,184,.48)','rgba(15,25,50,.22)'],
    fiorentina:['rgba(115,65,195,.46)','rgba(227,6,19,.18)'], penguins:['rgba(252,181,20,.42)','rgba(30,30,35,.2)'],
    blackhawks:['rgba(207,10,44,.44)','rgba(255,209,0,.18)'], bruins:['rgba(255,184,28,.48)','rgba(40,35,25,.2)'],
    redwings:['rgba(206,17,38,.46)','rgba(255,255,255,.16)'], lightning:['rgba(0,115,230,.34)','rgba(0,30,85,.18)'],
    goldenknights:['rgba(180,151,90,.46)','rgba(51,63,66,.22)'], avalanche:['rgba(111,38,61,.48)','rgba(35,97,146,.24)'],
    kraken:['rgba(104,210,210,.44)','rgba(0,45,75,.24)'], akbars:['rgba(0,145,75,.45)','rgba(204,0,0,.18)'],
    avangard:['rgba(213,0,50,.45)','rgba(35,35,40,.22)'], salavat:['rgba(0,155,75,.45)','rgba(0,163,224,.2)'],
    metallurg:['rgba(25,95,210,.46)','rgba(227,6,19,.2)'], predators:['rgba(255,184,28,.45)','rgba(4,30,66,.24)'],
    blues:['rgba(35,105,220,.46)','rgba(252,181,20,.2)'], sharks:['rgba(0,155,165,.46)','rgba(234,114,0,.18)'],
    stars:['rgba(0,150,95,.46)','rgba(170,180,185,.18)'], hurricanes:['rgba(204,0,0,.46)','rgba(40,40,45,.22)'],
    flames:['rgba(215,25,50,.46)','rgba(241,190,72,.2)'], ducks:['rgba(244,122,56,.45)','rgba(185,151,91,.2)'],
    wild:['rgba(28,125,85,.46)','rgba(166,25,46,.2)'], devils:['rgba(206,17,38,.46)','rgba(35,35,40,.22)'],
    flyers:['rgba(247,73,2,.46)','rgba(40,40,45,.22)'], canucks:['rgba(30,100,210,.46)','rgba(0,150,75,.2)'],
    coyotes:['rgba(155,45,60,.46)','rgba(226,214,181,.2)'], sabres:['rgba(35,100,215,.46)','rgba(255,184,28,.2)'],
    senators:['rgba(200,32,50,.46)','rgba(194,145,44,.2)'], bluejackets:['rgba(35,95,195,.46)','rgba(206,17,38,.2)'],
    jets:['rgba(75,150,235,.50)','rgba(15,45,95,.24)'], torpedo:['rgba(25,95,215,.46)','rgba(227,6,19,.2)'],
    spartakhockey:['rgba(227,6,19,.46)','rgba(255,255,255,.18)'], admiral:['rgba(45,115,205,.46)','rgba(197,155,39,.2)'],
    severstal:['rgba(255,184,28,.45)','rgba(40,40,45,.22)'], neftekhimik:['rgba(30,115,210,.46)','rgba(227,6,19,.18)'],
    dinamominsk:['rgba(40,145,235,.48)','rgba(255,255,255,.18)'], canadiens:['rgba(185,30,45,.46)','rgba(35,60,150,.22)']
  };

  function fixClubArt() {
    const on = isClubs();
    const vs = $('#visual-single'), st = $('#q-media');
    if (vs) vs.classList.toggle('is-club-bg', on);
    if (st) st.classList.toggle('is-club', on);
    if (!on) { document.body.classList.remove('is-club-bg'); return; }
    const img = $('img', st);
    const src = (img && img.getAttribute('src')) || '';
    const m = src.match(/clubs\/([a-z0-9]+)\.png/i);
    const cols = (m && PAL[m[1]]) || ['rgba(100,210,255,.32)','rgba(30,50,90,.18)'];
    document.body.style.setProperty('--c1', cols[0]); document.body.style.setProperty('--c2', cols[1]);
    vs.style.setProperty('--c2', cols[1]);
  }

  function syncUI() {
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp && isClubs()) { mp.classList.remove('is-hidden'); mp.style.display = ''; }
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.clubs;
    if (!m || !isClubs()) return;
    if (!m._all) m._all = m.items.slice();
    const s = getS(), seen = s.clubSeen || { easy: [], mid: [], hard: [] }, all = s.clubAll || [];
    const en = document.documentElement.lang === 'en';
    if (mp) {
      $('b', mp).textContent = en ? 'Marathon ' + m._all.length : 'Марафон ' + m._all.length;
      $('small', mp).textContent = all.length + '/' + m._all.length + ' • ×2.5 RP';
    }
    const mults = { easy: '1', mid: '1.5', hard: '2' };
    ['easy', 'mid', 'hard'].forEach(d => {
      const p = $('#difficulty-row [data-diff="' + d + '"]'); if (!p) return;
      const tot = m._all.filter(x => x.diff === d).length;
      $('small', p).textContent = (seen[d] || []).length + '/' + tot + ' • ×' + mults[d] + ' RP';
    });
  }

  function prepDeck() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.clubs;
    if (!m || !isClubs()) return;
    if (window.QWClubs && window.QWClubs.rebuild) { window.QWClubs.rebuild(); m._all = m.items.slice(); }
    const dp = $('#difficulty-row .diff-pill.is-selected');
    const diff = dp ? dp.dataset.diff : 'easy';
    const s = getS(), seen = s.clubSeen || { easy: [], mid: [], hard: [] }, all = s.clubAll || [];
    const pool = diff === 'marathon' ? m._all.slice() : m._all.filter(x => x.diff === diff);
    const used = new Set(diff === 'marathon' ? all : (seen[diff] || []));
    let fresh = pool.filter(x => !used.has(x.code));
    if (!fresh.length) {
      if (diff === 'marathon') s.clubAll = []; else seen[diff] = [];
      s.clubSeen = seen; setS(s); fresh = pool.slice();
    }
    m.items = fresh;
    setTimeout(() => { m.items = m._all.slice(); }, 0);
  }

  function trackAnswer() {
    if (!isClubs()) return;
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.clubs;
    if (!m || !m._all) return;
    const img = $('#q-media img');
    const src = (img && img.getAttribute('src')) || '';
    const found = m._all.find(x => src.indexOf(x.code + '.png') !== -1);
    if (!found) return;
    const s = getS();
    s.clubSeen = s.clubSeen || { easy: [], mid: [], hard: [] }; s.clubAll = s.clubAll || [];
    if (found.diff && s.clubSeen[found.diff] && s.clubSeen[found.diff].indexOf(found.code) === -1) s.clubSeen[found.diff].push(found.code);
    if (s.clubAll.indexOf(found.code) === -1) s.clubAll.push(found.code);
    setS(s); syncUI();
  }

  function init() {
    document.addEventListener('click', e => {
      if (e.target.closest('#btn-play') || e.target.closest('#btn-again')) prepDeck();
      if (e.target.closest('.answer-btn')) setTimeout(trackAnswer, 50);
      setTimeout(() => { syncUI(); fixClubArt(); }, 20);
    }, true);
    setInterval(() => { syncUI(); fixClubArt(); }, 250);
    syncUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
