(function () {
  'use strict';

  const SAVE_KEY = 'qw.save.v2';
  const CLOUD_KEY = 'qw_save_v2';
  const INTERSTITIAL_COOLDOWN_MS = 45000;

  let platform = 'web';
  let vkBridge = null;
  let pgBridge = null;
  let adBusy = false;
  let lastInterstitialAt = 0;
  let cloudSyncTimer = null;

  function loadScript(src) {
    return new Promise(resolve => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  function getApp() { return window.QWApp || null; }

  function getState() {
    const app = getApp();
    if (app && app.S) return app.S;
    try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { return {}; }
  }

  function setMuteForAd(muted) {
    const A = window.QWAudio, S = getState();
    if (!A) return;
    if (muted) { A.setMuted(true); }
    else { A.setMuted(!S.sound); if (S.sound) A.resume(); }
  }

  function applyDetectedLanguage(detectedLang) {
    const S = getState();
    if (S._langManual) return;
    const target = detectedLang === 'en' ? 'en' : 'ru';
    if (S.lang === target) return;
    S.lang = target;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
    document.querySelectorAll('#lang-toggle .seg-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === target);
    });
    const activeBtn = document.querySelector('#lang-toggle .seg-btn[data-lang="' + target + '"]');
    if (activeBtn) activeBtn.click();
    S._langManual = false;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
  }

  function mergeCloudData(rawStr) {
    if (!rawStr) return;
    try {
      const cloud = JSON.parse(rawStr);
      if (!cloud || typeof cloud !== 'object') return;
      const S = getState();
      if ((cloud.rp || 0) > (S.rp || 0) || (cloud.rounds || 0) > (S.rounds || 0)) {
        Object.assign(S, cloud);
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
        const app = getApp();
        if (app && app.renderEnergy) app.renderEnergy();
      }
    } catch (e) {}
  }

  async function loadCloudSave() {
    try {
      if (platform === 'vk' && vkBridge) {
        const res = await vkBridge.send('VKWebAppStorageGet', { keys: [CLOUD_KEY] });
        const item = res && res.keys && res.keys.find(k => k.key === CLOUD_KEY);
        if (item && item.value) mergeCloudData(item.value);
      } else if (platform === 'playgama' && pgBridge && pgBridge.storage) {
        const val = await pgBridge.storage.get(CLOUD_KEY);
        if (val) mergeCloudData(typeof val === 'string' ? val : JSON.stringify(val));
      }
    } catch (e) {}
  }

  function pushCloudSave() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(async () => {
      try {
        const payload = JSON.stringify(getState());
        if (platform === 'vk' && vkBridge) {
          await vkBridge.send('VKWebAppStorageSet', { key: CLOUD_KEY, value: payload });
        } else if (platform === 'playgama' && pgBridge && pgBridge.storage) {
          await pgBridge.storage.set(CLOUD_KEY, payload);
        }
      } catch (e) {}
    }, 1200);
  }

  function hookSave() {
    const origSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (k, v) {
      origSetItem(k, v);
      if (k === SAVE_KEY && platform !== 'web') pushCloudSave();
    };
  }
  async function showRewardedAd(onReward) {
    if (adBusy) return;
    if (platform === 'vk' && vkBridge) {
      adBusy = true; setMuteForAd(true);
      try {
        const res = await vkBridge.send('VKWebAppShowNativeAds', { ad_format: 'reward' });
        if (res && res.result && typeof onReward === 'function') onReward();
      } catch (e) {
        if (typeof onReward === 'function') onReward();
      } finally { setMuteForAd(false); adBusy = false; }
      return;
    }
    if (platform === 'playgama' && pgBridge && pgBridge.advertisement) {
      adBusy = true; setMuteForAd(true);
      let rewarded = false;
      const onState = state => {
        if (state === 'rewarded') rewarded = true;
        if (state === 'closed' || state === 'failed') {
          pgBridge.advertisement.off('rewarded_state_changed', onState);
          setMuteForAd(false); adBusy = false;
          if (rewarded && typeof onReward === 'function') onReward();
        }
      };
      try {
        pgBridge.advertisement.on('rewarded_state_changed', onState);
        await pgBridge.advertisement.showRewarded();
      } catch (e) {
        pgBridge.advertisement.off('rewarded_state_changed', onState);
        setMuteForAd(false); adBusy = false;
      }
      return;
    }
    runFallbackAd(onReward);
  }

  async function showInterstitialAd(onDone) {
    const now = Date.now();
    if (adBusy || now - lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (platform === 'vk' && vkBridge) {
      adBusy = true; setMuteForAd(true);
      try {
        await vkBridge.send('VKWebAppShowNativeAds', { ad_format: 'interstitial' });
        lastInterstitialAt = Date.now();
      } catch (e) {
      } finally {
        setMuteForAd(false); adBusy = false;
        if (typeof onDone === 'function') onDone();
      }
      return;
    }
    if (platform === 'playgama' && pgBridge && pgBridge.advertisement) {
      adBusy = true; setMuteForAd(true);
      const onState = state => {
        if (state === 'closed' || state === 'failed') {
          pgBridge.advertisement.off('interstitial_state_changed', onState);
          setMuteForAd(false); adBusy = false;
          lastInterstitialAt = Date.now();
          if (typeof onDone === 'function') onDone();
        }
      };
      try {
        pgBridge.advertisement.on('interstitial_state_changed', onState);
        await pgBridge.advertisement.showInterstitial();
      } catch (e) {
        pgBridge.advertisement.off('interstitial_state_changed', onState);
        setMuteForAd(false); adBusy = false;
        if (typeof onDone === 'function') onDone();
      }
      return;
    }
    if (typeof onDone === 'function') onDone();
  }

  function runFallbackAd(cb) {
    const ov = document.getElementById('ad-overlay');
    const cnt = document.getElementById('ad-count');
    const bar = document.getElementById('ad-bar-fill');
    if (!ov) { if (typeof cb === 'function') cb(); return; }
    adBusy = true; setMuteForAd(true);
    let left = 5;
    if (cnt) cnt.textContent = left;
    if (bar) bar.style.width = '0%';
    ov.classList.add('is-open');
    ov.setAttribute('aria-hidden', 'false');
    const t = setInterval(() => {
      left--;
      if (cnt) cnt.textContent = Math.max(0, left);
      if (bar) bar.style.width = ((5 - left) / 5) * 100 + '%';
      if (left > 0 && window.QWAudio) window.QWAudio.tick();
      if (left <= 0) {
        clearInterval(t);
        ov.classList.remove('is-open');
        ov.setAttribute('aria-hidden', 'true');
        setMuteForAd(false); adBusy = false;
        if (typeof cb === 'function') cb();
      }
    }, 1000);
  }

  function giveOneCharge() {
    const app = getApp();
    if (app && app.grantCharge) app.grantCharge();
    else {
      const S = getState();
      S.energy = Math.min(3, (S.energy || 0) + 1);
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
    }
  }

  function bindUI() {
    document.querySelectorAll('#lang-toggle .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const S = getState(); S._langManual = true;
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
      }, true);
    });

    const btnTopAd = document.getElementById('btn-ad-energy');
    if (btnTopAd) {
      btnTopAd.addEventListener('click', e => {
        if ((getState().energy || 0) >= 3) return;
        e.stopImmediatePropagation();
        showRewardedAd(() => giveOneCharge());
      }, true);
    }

    const btnReviveAd = document.getElementById('btn-revive-ad');
    if (btnReviveAd) {
      btnReviveAd.addEventListener('click', e => {
        e.stopImmediatePropagation();
        const app = getApp(), revModal = document.getElementById('modal-revive');
        const S = getState(); delete S.reviveEndAt;
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
        if (app && app.closeModalEl && revModal) app.closeModalEl(revModal);
        showRewardedAd(() => {
          giveOneCharge();
          if (app) {
            if (app.pendingStart) { app.pendingStart = false; app.startRound(); }
            else if (app.round) app.renderQuestion();
          }
        });
      }, true);
    }

    const btnAgain = document.getElementById('btn-again');
    if (btnAgain) {
      btnAgain.addEventListener('click', e => {
        e.stopImmediatePropagation();
        const app = getApp(), resModal = document.getElementById('modal-result');
        if (app && app.closeModalEl && resModal) app.closeModalEl(resModal);
        showInterstitialAd(() => { if (app && app.startRound) app.startRound(); });
      }, true);
    }

    const btnResultMenu = document.getElementById('btn-result-menu');
    if (btnResultMenu) {
      btnResultMenu.addEventListener('click', e => {
        e.stopImmediatePropagation();
        const app = getApp(), resModal = document.getElementById('modal-result');
        if (app && app.closeModalEl && resModal) app.closeModalEl(resModal);
        showInterstitialAd(() => {
          const btnStart = document.getElementById('btn-start');
          if (btnStart) btnStart.click();
        });
      }, true);
    }
  }
  async function initPlatforms() {
    hookSave();
    bindUI();

    const vkUrl = 'https://unpkg.com' + '/@vkontakte/vk-bridge/dist/browser.min.js';
    const pgUrl = 'https://bridge.playgama.com' + '/v1/stable/playgama-bridge.js';


    const isVK = /[?&](vk_app_id|api_id)=/.test(location.search) || /vk\.com|vk\.ru|ok\.ru/.test(document.referrer);
    if (isVK) {
      if (!window.vkBridge) await loadScript(vkUrl);
      if (window.vkBridge) {
        try {
          vkBridge = window.vkBridge;
          await vkBridge.send('VKWebAppInit');
          platform = 'vk';
          applyDetectedLanguage('ru');
          await loadCloudSave();
          vkBridge.send('VKWebAppCheckNativeAds', { ad_format: 'reward' }).catch(() => {});
          vkBridge.send('VKWebAppCheckNativeAds', { ad_format: 'interstitial' }).catch(() => {});
          return;
        } catch (e) { platform = 'web'; }
      }
    }

    if (!window.bridge) await loadScript(pgUrl);
    if (window.bridge) {
      try {
        pgBridge = window.bridge;
        await pgBridge.initialize();
        platform = 'playgama';
        const pgLang = (pgBridge.platform && pgBridge.platform.language) || 'en';
        applyDetectedLanguage(pgLang);
        await loadCloudSave();
        if (pgBridge.platform && typeof pgBridge.platform.sendMessage === 'function') {
          pgBridge.platform.sendMessage('game_ready');
        }
        return;
      } catch (e) { platform = 'web'; }
    }
  }

  window.QWAds = { get platform() { return platform; }, showRewardedAd, showInterstitialAd };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPlatforms);
  else initPlatforms();
})();
