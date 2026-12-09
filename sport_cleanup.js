(function () {
  if (!window.QWData || !window.QWData.MODES) return;
  const old = window.QWData.MODES;
  delete old.stadiums;
  delete old.arenas;
  if (old.hockey && old.hockey.name) {
    old.hockey.name.ru = 'Хоккеисты';
    old.hockey.name.en = 'Hockey Players';
  }
  const order = ['footballers', 'hockey', 'clubs', 'sport-quiz'];
  const next = {};
  order.forEach(k => { if (old[k]) next[k] = old[k]; });
  Object.keys(old).forEach(k => { if (!next[k]) next[k] = old[k]; });
  window.QWData.MODES = next;
  const sp = (window.QWData.GENRES || []).find(g => g.id === 'sport');
  if (sp && sp.desc) {
    sp.desc.ru = 'Знаешь состав? Докажи на льду и поле.';
    sp.desc.en = 'Know the roster? Prove it on ice and pitch.';
  }
})();
