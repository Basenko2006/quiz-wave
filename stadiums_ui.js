(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = 'qw.save.v2';
  const getS = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const setS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const isStad = () => { const c = $('#mode-grid .mode-chip.is-selected'); return c ? c.dataset.mode === 'stadiums' : false; };

  function syncUI() {
    const on = isStad(), st = $('#q-media'), img = $('#q-media img');
    if (st) st.classList.toggle('is-stad-photo', on);
    if (!on) return;
    if (st && img && img.getAttribute('src')) st.style.setProperty('--stad-bg', 'url("' + img.getAttribute('src') + '")');
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) { mp.classList.remove('is-hidden'); mp.style.display = ''; }
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.stadiums;
    if (!m) return;
    if (!m._all) m._all = m.items.slice();
    const s = getS(), seen = s.stadSeen || { easy: [], mid: [], hard: [] }, all = s.stadAll || [];
    const en = document.documentElement.lang === 'en';
    if (mp) {
      $('b', mp).textContent = en ? 'Marathon ' + m._all.length : 'Марафон ' + m._all.length;
      $('small', mp).textContent = all.length + '/' + m._all.length + ' • ×2.5 RP';
    }
    const hudDiff = $('#hud-diff');
    if (hudDiff && /195/.test(hudDiff.textContent)) hudDiff.textContent = hudDiff.textContent.replace('195', m._all.length);
    const mults = { easy: '1', mid: '1.5', hard: '2' };
    ['easy', 'mid', 'hard'].forEach(d => {
      const p = $('#difficulty-row [data-diff="' + d + '"]'); if (!p) return;
      const tot = m._all.filter(x => x.diff === d).length;
      $('small', p).textContent = (seen[d] || []).length + '/' + tot + ' • ×' + mults[d] + ' RP';
    });
  }

  function prepDeck() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.stadiums;
    if (!m || !isStad()) return;
    if (window.QWStadiums && window.QWStadiums.rebuild) { window.QWStadiums.rebuild(); m._all = m.items.slice(); }
    const dp = $('#difficulty-row .diff-pill.is-selected');
    const diff = dp ? dp.dataset.diff : 'easy';
    const s = getS(), seen = s.stadSeen || { easy: [], mid: [], hard: [] }, all = s.stadAll || [];
    const pool = diff === 'marathon' ? m._all.slice() : m._all.filter(x => x.diff === diff);
    const used = new Set(diff === 'marathon' ? all : (seen[diff] || []));
    let fresh = pool.filter(x => !used.has(x.code));
    if (!fresh.length) {
      if (diff === 'marathon') s.stadAll = []; else seen[diff] = [];
      s.stadSeen = seen; setS(s); fresh = pool.slice();
    }
    m.items = fresh;
    setTimeout(() => { m.items = m._all.slice(); }, 0);
  }

  function trackAnswer() {
    if (!isStad()) return;
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.stadiums;
    if (!m || !m._all) return;
    const img = $('#q-media img');
    const src = (img && img.getAttribute('src')) || '';
    const found = m._all.find(x => src.indexOf('/' + x.code + '.') !== -1);
    if (!found) return;
    const s = getS();
    s.stadSeen = s.stadSeen || { easy: [], mid: [], hard: [] }; s.stadAll = s.stadAll || [];
    if (found.diff && s.stadSeen[found.diff] && s.stadSeen[found.diff].indexOf(found.code) === -1) s.stadSeen[found.diff].push(found.code);
    if (s.stadAll.indexOf(found.code) === -1) s.stadAll.push(found.code);
    setS(s); syncUI();
  }

  function init() {
    const css = document.createElement('style');
    css.textContent = '#q-media.is-stad-photo{position:relative;padding:0!important;overflow:hidden;border-radius:18px;aspect-ratio:16/9;max-height:275px;width:100%;background:#0c1322}#q-media.is-stad-photo::before{content:"";position:absolute;inset:-18px;background-image:var(--stad-bg);background-size:cover;background-position:center;filter:blur(18px) brightness(.45);transform:scale(1.08);z-index:0}#q-media.is-stad-photo img{position:relative;z-index:1;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;border-radius:14px!important;display:block}';
    document.head.appendChild(css);
    document.addEventListener('click', e => {
      if (e.target.closest('#btn-play') || e.target.closest('#btn-again')) prepDeck();
      if (e.target.closest('.answer-btn')) setTimeout(trackAnswer, 50);
      setTimeout(syncUI, 20);
    }, true);
    setInterval(syncUI, 200);
    syncUI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

