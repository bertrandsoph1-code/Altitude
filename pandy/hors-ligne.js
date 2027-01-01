'use strict';
/* Jouer sans internet : installe sw.js, dit quand tout est prêt, et passe à la nouvelle version seulement depuis l'accueil. */
const HORS = (() => {
  const H = { etat: 'attente', quand: null }; let reg = null, voulu = false, change = false; // change : nouvelle version installée, page encore ancienne
  const pose = x => { if (H.etat !== x) { H.etat = x; H.quand?.(); } };
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol) || window.top !== window) { H.etat = 'impossible'; H.accueil = () => {}; return H; }
  const S = navigator.serviceWorker, demande = () => S.controller?.postMessage('etat');
  S.addEventListener('message', e => { if (e.data && 'horsligne' in e.data) { H.version = e.data.version; pose(e.data.horsligne ? 'pret' : 'attente'); } });
  S.addEventListener('controllerchange', () => { if (!voulu) return demande(); voulu = false; change = true; H.accueil(); });
  addEventListener('load', () => S.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; navigator.storage?.persist?.().catch(() => {}); demande(); r.addEventListener('updatefound', () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed') H.neuf?.(); if (w.state === 'redundant' && !S.controller) pose('attente'); }); }); if (r.waiting) H.neuf?.(); }).catch(() => pose('impossible')));
  addEventListener('online', () => { reg?.update().catch(() => {}); demande(); });
  /* Appelé à l'affichage de l'accueil : si une nouvelle version attend, on l'installe, la page se recharge une fois. */
  H.accueil = () => { if (!document.querySelector('.camp') || document.querySelector('dialog[open]')) return; if (change) { change = false; return location.reload(); } if (reg?.waiting && !voulu) { voulu = true; reg.waiting.postMessage('remplace'); } };
  return H;
})();
