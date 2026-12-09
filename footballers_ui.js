(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = 'qw.save.v2';
  const getS = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const setS = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const getMode = () => { const c = $('#mode-grid .mode-chip.is-selected'); return c ? c.dataset.mode : ''; };
  const isFb = () => getMode() === 'footballers';

  function syncUI() {
    const mode = getMode();
    const mp = $('#difficulty-row [data-diff="marathon"]');
    if (mp) {
      if (['footballers','ai-real','brands','myth','flags','flag-original','clubs'].indexOf(mode) >= 0) {
        mp.classList.remove('is-hidden');
        mp.style.display = '';
      } else {
        mp.classList.add('is-hidden');
        mp.style.display = 'none';
      }
    }
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.footballers;
    if (!m || !isFb()) return;
    if (!m._all) m._all = m.items.slice();
    const s = getS(), seen = s.fbSeen || { easy: [], mid: [], hard: [] }, all = s.fbAll || [];
    const en = document.documentElement.lang === 'en';
    if (mp) {
      $('b', mp).textContent = en ? 'Marathon 100' : 'Марафон 100';
      $('small', mp).textContent = all.length + '/' + m._all.length + ' • ×2.5 RP';
    }
    const mults = { easy: '1', mid: '1.5', hard: '2' };
    ['easy', 'mid', 'hard'].forEach(d => {
      const p = $('#difficulty-row [data-diff="' + d + '"]');
      if (!p) return;
      const tot = m._all.filter(x => (x.diff || 'easy') === d).length;
      const cnt = Math.min((seen[d] || []).length, tot);
      $('small', p).textContent = cnt + '/' + tot + ' • ×' + mults[d] + ' RP';
    });
    const sel = $('#difficulty-row .diff-pill.is-selected');
    if (sel && sel.dataset.diff === 'marathon') {
      $('#play-meta').textContent = en ? m._all.length + ' questions • ~27 min' : m._all.length + ' вопросов • ~27 мин';
    }
  }

  function trackAnswer() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.footballers;
    if (!m || !isFb()) return;
    const pool = m._all || m.items;
    const qEl = $('#q-text');
    const txt = qEl ? qEl.textContent.trim() : '';
    const idx = pool.findIndex(it => ((it.text && (it.text.ru === txt || it.text.en === txt))));
    if (idx < 0) return;
    const d = pool[idx].diff || 'easy';
    const s = getS();
    s.fbSeen = Object.assign({ easy: [], mid: [], hard: [] }, s.fbSeen || {});
    s.fbAll = Array.isArray(s.fbAll) ? s.fbAll : [];
    if (s.fbAll.indexOf(idx) < 0) s.fbAll.push(idx);
    if (s.fbSeen[d] && s.fbSeen[d].indexOf(idx) < 0) s.fbSeen[d].push(idx);
    setS(s);
  }

  function prepDeck() {
    const m = window.QWData && window.QWData.MODES && window.QWData.MODES.footballers;
    if (!m || !isFb()) return;
    if (!m._all) m._all = m.items.slice();
    const sel = $('#difficulty-row .diff-pill.is-selected');
    const d = sel ? sel.dataset.diff : 'easy';
    if (d === 'marathon') { m.items = m._all.slice(); return; }
    const s = getS(), seen = (s.fbSeen && s.fbSeen[d]) || [];
    let fresh = m._all.filter((it, i) => (it.diff || 'easy') === d && seen.indexOf(i) < 0);
    if (fresh.length < 10) {
      if (s.fbSeen) s.fbSeen[d] = [];
      setS(s);
      fresh = m._all.filter(it => (it.diff || 'easy') === d);
    }
    m.items = fresh;
    setTimeout(() => { m.items = m._all.slice(); }, 0);
  }

  function init() {
    document.addEventListener('click', e => {
      if (e.target.closest('#btn-play')) prepDeck();
      if (e.target.closest('.answer-btn')) setTimeout(trackAnswer, 50);
      setTimeout(syncUI, 10);
    }, true);
    setTimeout(syncUI, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
