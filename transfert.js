'use strict';
/* Sur iPad et iPhone, Safari et l'icône de l'écran d'accueil gardent chacun leur partie. Ici : prévenir dans Safari, et passer la partie vers l'icône.
   Une partie n'est jamais remplacée sans montrer les deux et demander. Une partie moins avancée est refusée à l'enfant (l'espace parent, lui, peut tout charger). */
const TRANSFERT = A => {
  const { btn, montre, dit, actions, $ } = A, S = A.st; let dit1 = false, lu = null;
  const safari = () => navigator.standalone === false, icone = () => navigator.standalone === true;
  const nb = s => Object.values(s.sk || {}).filter(e => e.m !== null).length, rep = s => Object.values(s.sk || {}).reduce((a, e) => a + (e.n || 0), 0) + (s.parties || 0) * 5;
  const resume = s => `<b>${A.fr(s.crocs || 0)} Crocs</b>, ${A.pl(nb(s), 'notion vue', 'notions vues')}, ${A.pl((s.jv || []).length, 'journée validée', 'journées validées')}`;
  /* Une bulle par ouverture, jamais de fenêtre. */
  function bulle() {
    if (dit1) return false;
    if (safari() && rep(S()) > 0) { dit1 = true; dit('<b>Tu joues dans Safari.</b><p>L’icône de l’écran d’accueil garde une autre partie. Choisis l’icône, et emmène ta partie avec toi.</p>', btn('Emmener ma partie', 'emmene'), 'malin'); return true; }
    if (icone() && !S().recu && rep(S()) < 60) { dit1 = true; dit('<b>Tu avais déjà une partie dans Safari ?</b><p>Tu peux la retrouver ici, avec tous tes Crocs.</p>', btn('Retrouver ma partie', 'retrouve'), 'content'); return true; }
    return false;
  }
  const premier = () => icone() ? `<p>Tu as déjà joué dans Safari ? ${btn('Retrouver ma partie', 'retrouve', 'doux')}</p>` : '';
  actions.emmene = () => {
    montre(`<div class="page"><section class="carte"><h1>Emmener ma partie</h1><p>Ta partie dans Safari : ${resume(S())}.</p><ol><li>Touche le bouton rouge, ici.</li><li>Ferme Safari, puis ouvre le jeu avec son <b>icône</b> sur l’écran d’accueil. Pas d’icône ? Dans Safari : Partager, puis « Sur l’écran d’accueil ».</li><li>Dans le jeu, touche <b>« Retrouver ma partie »</b>, puis « Coller ».</li></ol><div class="rang">${btn('Copier ma partie', 'copiepartie', 'gros')}${btn('Retour', 'accueil', 'doux')}</div><p id="tr" role="status"></p></section></div>`);
    dit('Rien ne s’efface ici. On fait juste une copie.', '', 'content');
  };
  actions.copiepartie = async (_, b) => { const ok = await A.copie(A.encode(), b); const z = $('#tr'); if (z) z.innerHTML = ok ? '<b>C’est copié.</b> Ouvre maintenant le jeu avec son icône, sans rien copier d’autre.' : 'La copie est bloquée ici. Demande à un parent : Espace parent, puis « Envoyer à mon parent ».'; };
  actions.retrouve = () => {
    lu = null; montre(`<div class="page"><section class="carte"><h1>Retrouver ma partie</h1><p>D’abord, dans Safari : touche « Emmener ma partie », puis « Copier ma partie ». Ensuite, reviens ici.</p><div class="rang">${btn('Coller', 'colle', 'gros')}${btn('Retour', 'accueil', 'doux')}</div><p><label for="code2">Si rien ne se passe, appuie longtemps dans la case et choisis « Coller » :</label></p><textarea id="code2"></textarea><div id="tr" role="status"></div></section></div>`);
    $('#code2').addEventListener('input', e => voit(e.target.value)); dit('Je compare les deux parties avant de toucher à quoi que ce soit.', '', 'content');
  };
  actions.colle = async () => { let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) { /* refusé : la case reste là */ } if (t && $('#code2')) $('#code2').value = t; voit(t); };
  function voit(t) {
    const z = $('#tr'); if (!z) return; lu = A.lisCode(t || '');
    if (!lu) { z.innerHTML = '<p>Je ne trouve pas de partie copiée. Retourne dans Safari, touche « Copier ma partie », puis reviens.</p>'; return; }
    if (rep(lu) < rep(S())) { lu = null; z.innerHTML = `<p><b>Ta partie ici est plus avancée :</b> ${resume(S())}. Je la garde.</p>`; return; }
    z.innerHTML = `<p>Partie copiée : ${resume(lu)}.</p><p>Partie d’ici, qui sera remplacée : ${resume(S())}.</p>${btn('Mettre la partie copiée', 'metpartie', 'gros')}`;
  }
  actions.metpartie = () => { if (!lu) return; lu.recu = 1; A.charge(lu); lu = null; dit1 = true; A.accueil(); dit('<b>Ta partie est là !</b><p>Maintenant, joue toujours avec cette icône.</p>', '', 'content'); };
  return { bulle, premier };
};
