(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = 'qw.save.v2';
  const getS = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const setS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const isSQ = () => { const c = $('#mode-grid .mode-chip.is-selected'); return c ? c.dataset.mode === 'sport-quiz' : false; };

  function syncUI() {
    if (!isSQ()) return;
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) { mp.classList.add('is-hidden'); mp.style.display = 'none'; }
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES['sport-quiz'];
    if (!m) return;
    if (!m._all) m._all = m.items.slice();
    const s = getS(), seen = s.sqSeen || { easy: [], mid: [], hard: [] };
    const mults = { easy: '1', mid: '1.5', hard: '2' };
    ['easy', 'mid', 'hard'].forEach(d => {
      const p = $('#difficulty-row [data-diff="' + d + '"]'); if (!p) return;
      const tot = m._all.filter(x => x.diff === d).length;
      $('small', p).textContent = (seen[d] || []).length + '/' + tot + ' • ×' + mults[d] + ' RP';
    });
  }

  function prepDeck() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES['sport-quiz'];
    if (!m || !isSQ()) return;
    if (!m._all) m._all = m.items.slice();
    const dp = $('#difficulty-row .diff-pill.is-selected');
    const diff = dp ? dp.dataset.diff : 'easy';
    const s = getS(), seen = s.sqSeen || { easy: [], mid: [], hard: [] };
    const pool = m._all.filter(x => x.diff === diff);
    const used = new Set(seen[diff] || []);
    let fresh = pool.filter(x => !used.has(x.id));
    if (!fresh.length) { seen[diff] = []; s.sqSeen = seen; setS(s); fresh = pool.slice(); }
    m.items = fresh;
    setTimeout(() => { m.items = m._all.slice(); }, 0);
  }

  function trackAnswer() {
    if (!isSQ()) return;
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES['sport-quiz'];
    if (!m || !m._all) return;
    const qt = ($('#q-text') && $('#q-text').textContent || '').trim();
    const found = m._all.find(x => x.text && (x.text.ru === qt || x.text.en === qt));
    if (!found) return;
    const s = getS();
    s.sqSeen = s.sqSeen || { easy: [], mid: [], hard: [] };
    if (found.diff && s.sqSeen[found.diff] && s.sqSeen[found.diff].indexOf(found.id) === -1) s.sqSeen[found.diff].push(found.id);
    setS(s); syncUI();
  }

  function init() {
    document.addEventListener('click', e => {
      if (e.target.closest('#btn-play') || e.target.closest('#btn-again')) prepDeck();
      if (e.target.closest('.answer-btn')) setTimeout(trackAnswer, 50);
      setTimeout(syncUI, 20);
    }, true);
    setInterval(syncUI, 250);
    syncUI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

