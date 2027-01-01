/* La voix française de l'appareil. Rien n'est envoyé : on refuse les voix qui passent par internet quand une voix de l'appareil existe. */
const VOIX = (() => {
  const S = typeof speechSynthesis === 'undefined' ? null : speechSynthesis, NEZ = /eddy|flo\b|grandma|grandpa|grand-m|grand-p|jacques|reed|rocko|sandy|shelley|eloquence/i; let n = 0, garde = [], reg = { nom: '', vit: 1 };
  const note = v => (v.localService ? 40 : 0) + (/premium|enhanced|améliorée|amelioree/i.test(v.name + v.voiceURI) ? 20 : 0) + (NEZ.test(v.name + v.voiceURI) ? -30 : 0) + (/fr[-_]FR/i.test(v.lang) ? 10 : 0) + (v.default ? 1 : 0);
  const liste = () => { if (!S) return []; const vus = new Set(); return S.getVoices().filter(v => /^fr/i.test(v.lang)).sort((a, b) => note(b) - note(a)).filter(v => !vus.has(v.name) && vus.add(v.name)); };
  const choisie = () => { const L = liste(); return L.find(v => v.name === reg.nom) || L[0] || null; };
  const stop = () => { n++; garde = []; try { S?.cancel(); } catch (e) { /* rien */ } };
  /* L : textes lus l'un après l'autre, avec un silence entre eux. fin(ok) : ok faux si la voix n'a pas démarré. */
  function dis(L, { vit = 1, pause = 500, fin, suit } = {}) {
    stop(); const moi = n; L = [].concat(L).filter(Boolean); if (!S || !L.length) { fin?.(false); return; } let parti = false; const v = choisie();
    const un = i => {
      if (moi !== n) return; if (i >= L.length) { fin?.(true); return; } const u = new SpeechSynthesisUtterance(L[i]); let clos = false, veille; u.lang = 'fr-FR'; if (v) { u.voice = v; u.lang = v.lang.replace('_', '-'); } u.rate = Math.max(.4, Math.min(1.3, reg.vit * vit)); garde.push(u);
      const suite = () => { if (clos || moi !== n) return; clos = true; clearTimeout(veille); setTimeout(() => un(i + 1), pause); };
      u.onstart = () => { parti = true; if (moi === n) suit?.(i); }; u.onend = suite; u.onerror = () => { if (moi !== n || clos) return; clos = true; clearTimeout(veille); stop(); fin?.(false); };
      veille = setTimeout(() => { if (clos || moi !== n) return; if (!parti) { clos = true; stop(); fin?.(false); } else suite(); }, parti ? 4000 + L[i].length * 260 / u.rate : 6000); u.addEventListener('start', () => { clearTimeout(veille); veille = setTimeout(suite, 4000 + L[i].length * 260 / u.rate); });
      S.speak(u);
    };
    setTimeout(() => un(0), S.speaking || S.pending ? 120 : 0);
  }
  S?.addEventListener?.('voiceschanged', () => {}); if (S) S.getVoices(); if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  return { dis, stop, liste, choisie, regle: r => { reg = { ...reg, ...r }; }, la: () => !!S };
})();
