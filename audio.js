window.QWAudio = (function () {
  'use strict';
  let ctx = null, master = null, sfxBus = null;
  let muted = false, musicVol = 0.15, sfxVol = 0.8;
  const bgm = new Audio('audio/bgm.mp3');
  bgm.loop = true; bgm.volume = musicVol * 0.5;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = sfxVol; sfxBus.connect(master);
    return ctx;
  }
  function ready() { if (!ensure()) return false; if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return !muted && !document.hidden; }
  function env(node, t, peak, a, d) { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); node.connect(g); return g; }
  function click() { if (!ready()) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(980, t); o.frequency.exponentialRampToValueAtTime(1420, t + 0.022); const g = env(o, t, 0.09, 0.002, 0.032); g.connect(sfxBus); o.start(t); o.stop(t + 0.045); }
  function whoosh() { if (!ready()) return; const t = ctx.currentTime; [523.25, 783.99].forEach((fr, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(fr, t + i * 0.035); o.frequency.exponentialRampToValueAtTime(fr * 1.18, t + i * 0.035 + 0.14); const g = env(o, t + i * 0.035, 0.045, 0.02, 0.14); g.connect(sfxBus); o.start(t + i * 0.035); o.stop(t + i * 0.035 + 0.18); }); }
  function tone(fr, t, dur, peak) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(fr, t); const g = env(o, t, peak, 0.012, dur); g.connect(sfxBus); o.start(t); o.stop(t + dur + 0.05); }
  function correct() { if (!ready()) return; const t = ctx.currentTime; tone(659.25, t, 0.16, 0.11); tone(880, t + 0.06, 0.22, 0.11); }
  function wrong() { if (!ready()) return; const t = ctx.currentTime; tone(311.13, t, 0.16, 0.09); tone(233.08, t + 0.08, 0.22, 0.09); }
  function unlock() { if (!ready()) return; const t = ctx.currentTime; [523.25, 659.25, 783.99, 1046.5].forEach((fr, i) => tone(fr, t + i * 0.08, 0.32, 0.09)); }
  function finish() { if (!ready()) return; const t = ctx.currentTime; [523.25, 659.25, 783.99, 987.77].forEach((fr, i) => tone(fr, t + i * 0.05, 0.65, 0.08)); }
  function tick() { if (!ready()) return; tone(1100, ctx.currentTime, 0.03, 0.03); }

  function playBgm() { if (!muted && !document.hidden) bgm.play().catch(() => {}); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) bgm.pause(); else playBgm(); });

  return {
    resume() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {}); playBgm(); },
    click, correct, wrong, whoosh, unlock, finish, tick,
    setMuted(m) { muted = !!m; if (muted) bgm.pause(); else playBgm(); if (master && ctx) master.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime); },
    setMusicVolume(v) { musicVol = Math.max(0, Math.min(1, v)); bgm.volume = musicVol * 0.5; },
    setSfxVolume(v) { sfxVol = Math.max(0, Math.min(1, v)); if (sfxBus && ctx) sfxBus.gain.setValueAtTime(sfxVol, ctx.currentTime); },
    isMuted() { return muted; }
  };
})();
