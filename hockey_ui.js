(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = 'qw.save.v2';
  const getS = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const setS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const isHk = () => { const c = $('#mode-grid .mode-chip.is-selected'); return c ? c.dataset.mode === 'hockey' : false; };

  function syncUI() {
    if (!isHk()) return;
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) { mp.classList.remove('is-hidden'); mp.style.display = ''; }
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.hockey;
    if (!m) return;
    if (!m._all) m._all = m.items.slice();
    const s = getS(), seen = s.hkSeen || { easy: [], mid: [], hard: [] }, all = s.hkAll || [];
    const en = document.documentElement.lang === 'en';
    if (mp) {
      $('b', mp).textContent = en ? 'Marathon ' + m._all.length : 'Марафон ' + m._all.length;
      $('small', mp).textContent = Math.min(all.length, m._all.length) + '/' + m._all.length + ' • ×2.5 RP';
    }
    const mults = { easy: '1', mid: '1.5', hard: '2' };
    ['easy', 'mid', 'hard'].forEach(d => {
      const p = $('#difficulty-row [data-diff="' + d + '"]'); if (!p) return;
      const tot = m._all.filter(x => (x.diff || 'easy') === d).length;
      $('small', p).textContent = Math.min((seen[d] || []).length, tot) + '/' + tot + ' • ×' + mults[d] + ' RP';
    });
    const sel = $('#difficulty-row .diff-pill.is-selected');
    if (sel && sel.dataset.diff === 'marathon' && $('#play-meta')) {
      $('#play-meta').textContent = en ? m._all.length + ' questions • ~27 min' : m._all.length + ' вопросов • ~27 мин';
    }
  }

  function trackAnswer() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.hockey;
    if (!m || !isHk()) return;
    const pool = m._all || m.items;
    const qEl = $('#q-text');
    const txt = qEl ? qEl.textContent.trim() : '';
    const idx = pool.findIndex(it => it.text && (it.text.ru === txt || it.text.en === txt));
    if (idx < 0) return;
    const d = pool[idx].diff || 'easy';
    const s = getS();
    s.hkSeen = Object.assign({ easy: [], mid: [], hard: [] }, s.hkSeen || {});
    s.hkAll = Array.isArray(s.hkAll) ? s.hkAll : [];
    if (s.hkAll.indexOf(idx) < 0) s.hkAll.push(idx);
    if (s.hkSeen[d] && s.hkSeen[d].indexOf(idx) < 0) s.hkSeen[d].push(idx);
    setS(s); syncUI();
  }

  function prepDeck() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.hockey;
    if (!m || !isHk()) return;
    if (!m._all) m._all = m.items.slice();
    const sel = $('#difficulty-row .diff-pill.is-selected');
    const d = sel ? sel.dataset.diff : 'easy';
    if (d === 'marathon') { m.items = m._all.slice(); setTimeout(() => { m.items = m._all.slice(); }, 0); return; }
    const s = getS(), seen = (s.hkSeen && s.hkSeen[d]) || [];
    let fresh = m._all.filter((it, i) => (it.diff || 'easy') === d && seen.indexOf(i) < 0);
    if (fresh.length < 10) {
      if (s.hkSeen) s.hkSeen[d] = [];
      setS(s);
      fresh = m._all.filter(it => (it.diff || 'easy') === d);
    }
    m.items = fresh;
    setTimeout(() => { m.items = m._all.slice(); }, 0);
  }

  function init() {
    document.addEventListener('click', e => {
      if (e.target.closest('#btn-play') || e.target.closest('#btn-again')) prepDeck();
      if (e.target.closest('.answer-btn')) setTimeout(trackAnswer, 50);
      setTimeout(syncUI, 15);
    }, true);
    setInterval(syncUI, 250);
    syncUI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
