(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));

  function cleanLeaderboard() {
    const tabBtn = $('#profile-tabs [data-tab="leaders"]');
    if (tabBtn) tabBtn.style.display = 'none';
    const tabPanel = $('#tab-leaders');
    if (tabPanel) tabPanel.style.display = 'none';

    const isEn = document.documentElement.lang === 'en';
    const title = $('#profile-title');
    if (title) title.textContent = isEn ? 'PROFILE & ACHIEVEMENTS' : 'ПРОФИЛЬ И ДОСТИЖЕНИЯ';

    const menuTitle = $('#btn-profile .mp-text b');
    const menuSub = $('#btn-profile .mp-text small');
    if (menuTitle) menuTitle.textContent = isEn ? 'PROFILE & ACHIEVEMENTS' : 'ПРОФИЛЬ И ДОСТИЖЕНИЯ';
    if (menuSub) menuSub.textContent = isEn ? 'rank • progress • achievements' : 'ранг • прогресс • достижения';
  }

  function renderGenreProgress() {
    const tabStats = $('#tab-stats');
    if (!tabStats || !window.QWData) return;

    let wrap = $('#genre-progress-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'genre-progress-wrap';
      wrap.style.marginTop = '16px';
      tabStats.appendChild(wrap);
    }

    const isEn = document.documentElement.lang === 'en';
    const save = JSON.parse(localStorage.getItem('qw.save.v2') || '{}');
    const seen = save.seen || {};
    const flagAll = Array.isArray(save.flagAll) ? save.flagAll.length : 0;

    const { GENRES, MODES } = window.QWData;
    const cols = {
      fake: ['#8b2fff', '#ff2fd6'],
      sport: ['#00c853', '#7dffef'],
      cinema: ['#8e1e3c', '#ff6b81'],
      anime: ['#7b2ff7', '#ff7a18'],
      games: ['#0057ff', '#00e5ff'],
      history: ['#2b4bff', '#ffc93c']
    };

    const rowsHtml = GENRES.map(g => {
      const modes = Object.keys(MODES).filter(k => MODES[k].genre === g.id);
      let total = 0, done = 0;
      modes.forEach(mKey => {
        const m = MODES[mKey];
        total += m.items.length;
        if (mKey === 'flags' || mKey === 'flag-original') {
          done += Math.min(flagAll, m.items.length);
        } else {
          const sCount = Array.isArray(seen[mKey]) ? seen[mKey].length : 0;
          done += Math.min(sCount, m.items.length);
        }
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      const c = cols[g.id] || ['#c8ff2e', '#00d5ff'];
      return `
        <div class="recent-row" style="flex-direction:column;align-items:stretch;gap:6px;padding:10px 14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="display:flex;align-items:center;gap:8px;font-weight:700;">
              <span class="rr-dot" style="--d1:${c[0]};--d2:${c[1]}"></span>
              ${isEn ? g.en : g.ru}
            </span>
            <b style="font-size:13px;opacity:.9;">${done} / ${total} (${pct}%)</b>
          </div>
          <div class="rank-bar" style="height:6px;"><i style="--p:${pct}%;background:linear-gradient(90deg,${c[0]},${c[1]})"></i></div>
        </div>`;
    }).join('');

    wrap.innerHTML = `<span class="mp-label">${isEn ? 'GENRE PROGRESS' : 'ПРОГРЕСС ПО ЖАНРАМ'}</span><div class="recent-list">${rowsHtml}</div>`;
  }

  function init() {
    cleanLeaderboard();
    renderGenreProgress();
    const btnProfile = $('#btn-profile');
    if (btnProfile) {
      btnProfile.addEventListener('click', () => {
        cleanLeaderboard();
        renderGenreProgress();
      });
    }
    $$('#lang-toggle .seg-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => {
      cleanLeaderboard();
      renderGenreProgress();
    }, 30)));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
