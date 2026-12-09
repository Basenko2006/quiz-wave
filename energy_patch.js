(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const SAVE_KEY = 'qw.save.v2';
  const REVIVE_MS = 30000;
  let lastResultHandled = null;

  function readSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { return {}; }
  }
  function getState() {
    return (window.QWApp && window.QWApp.S) ? window.QWApp.S : readSave();
  }
  function saveState(S) {
    if (window.QWApp && window.QWApp.save) { window.QWApp.save(); return; }
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
  }
  function syncEnergyUI(energy) {
    if (window.QWApp && window.QWApp.renderEnergy) window.QWApp.renderEnergy();
    ['#energy-bar', '#game-energy'].forEach(sel => {
      const bar = $(sel); if (!bar) return;
      bar.querySelectorAll('.energy-cell').forEach((c, i) => c.classList.toggle('is-full', i < energy));
      bar.classList.toggle('is-low', energy <= 1);
    });
    const cnt = $('#energy-count');
    if (cnt) cnt.textContent = energy + '/3';
  }
  function lang() { return getState().lang || 'ru'; }
  function L(ru, en) { return lang() === 'en' ? en : ru; }

  function syncReviveTexts() {
    const t = $('#revive-title'), d = $('#revive-desc'), rl = $('#rt-label');
    const at = $('#revive-ad-title'), as = $('#revive-ad-sub'), ex = $('#revive-exit-label');
    if (t) t.textContent = L('ЗАРЯД НА НУЛЕ', 'OUT OF ENERGY');
    if (d) d.textContent = L(
      'Заряды закончились. Подожди 30 секунд для бесплатного восстановления или возьми заряд сразу',
      'Out of charges. Wait 30 seconds for a free recharge or get one right away'
    );
    if (rl) rl.textContent = L('Бесплатный заряд', 'Free charge');
    if (at) at.textContent = L('ПОЛУЧИТЬ СРАЗУ (+1 ЗАРЯД)', 'GET NOW (+1 CHARGE)');
    if (as) as.textContent = L('за просмотр рекламы', 'watch short ad');
    if (ex) ex.textContent = L('ВЫЙТИ В МЕНЮ', 'EXIT TO MENU');
  }

  function checkResultBonus() {
    const modal = $('#modal-result'), chip = $('#result-energy');
    if (!modal || !chip) return;
    if (!modal.classList.contains('is-open')) { lastResultHandled = null; return; }
    const S = getState(), last = S.recent && S.recent[0];
    const key = (S.rounds || 0) + ':' + (last ? last.s + '/' + last.t : '');
    if (lastResultHandled === key) return;
    lastResultHandled = key;

    if (!last || !last.t || last.s < Math.ceil(last.t * 0.7) || (S.energy || 0) >= 3) {
      chip.classList.add('is-hidden'); return;
    }
    const selPill = document.querySelector('#difficulty-row .diff-pill.is-selected');
    const diff = (selPill && selPill.dataset.diff) || S.lastDiff || 'easy';
    const add = (diff === 'hard' || diff === 'marathon') ? 2 : (diff === 'mid' ? 1 : 0);
    const gained = Math.min(3 - (S.energy || 0), add);
    if (gained <= 0) { chip.classList.add('is-hidden'); return; }

    S.energy = (S.energy || 0) + gained;
    delete S.reviveEndAt;
    saveState(S); syncEnergyUI(S.energy);
    const label = gained === 2
      ? L('+2 заряда за победу', '+2 charges for win')
      : L('+1 заряд за победу', '+1 charge for win');
    chip.innerHTML = '<svg><use href="#i-bolt"/></svg>' + label;
    chip.classList.remove('is-hidden');
  }

  function tick() {
    const S = getState(), revModal = $('#modal-revive');
    checkResultBonus();

    if ((S.energy || 0) > 0) {
      if (S.reviveEndAt) { delete S.reviveEndAt; saveState(S); }
      return;
    }
    if (!S.reviveEndAt) { S.reviveEndAt = Date.now() + REVIVE_MS; saveState(S); }
    const leftMs = Math.max(0, S.reviveEndAt - Date.now());
    const secs = Math.ceil(leftMs / 1000);
    const pct = Math.min(100, Math.max(0, ((REVIVE_MS - leftMs) / REVIVE_MS) * 100));
    const clock = $('#rt-clock'), fill = $('#rt-fill');
    if (clock) clock.textContent = '0:' + String(secs).padStart(2, '0');
    if (fill) fill.style.setProperty('--p', pct.toFixed(1) + '%');

    if (leftMs <= 0) {
      delete S.reviveEndAt;
      const wasOpen = revModal && revModal.classList.contains('is-open');
      if (window.QWApp && window.QWApp.grantCharge) {
        window.QWApp.grantCharge();
      } else {
        S.energy = Math.min(3, (S.energy || 0) + 1);
        saveState(S); syncEnergyUI(S.energy);
      }
      if (wasOpen && window.QWApp) {
        window.QWApp.closeModalEl(revModal);
        if (window.QWApp.pendingStart) { window.QWApp.pendingStart = false; window.QWApp.startRound(); }
        else if (window.QWApp.round) { window.QWApp.renderQuestion(); }
      }
    }
  }

  function bind() {
    const adBtn = $('#btn-revive-ad');
    if (adBtn) adBtn.addEventListener('click', () => {
      const S = getState(); delete S.reviveEndAt; saveState(S);
    }, true);
    document.querySelectorAll('#lang-toggle .seg-btn').forEach(b => {
      b.addEventListener('click', () => setTimeout(syncReviveTexts, 0));
    });
    syncReviveTexts();
    setInterval(tick, 200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
