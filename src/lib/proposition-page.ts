import type { Proposition } from "@/lib/crm-suivi";

/* Habillage des propositions privées : les slides telles quelles sur ordinateur, remises en colonne sur téléphone. */

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const BASE_CSS = `
@font-face { font-family: 'Bebas Neue'; src: url(/fonts/bebas-neue.woff2) format('woff2'); font-display: swap; }
@font-face { font-family: 'Inter'; font-weight: 100 900; src: url(/fonts/inter.woff2) format('woff2'); font-display: swap; }
*, *::before, *::after { box-sizing: border-box; }
html { background: #06040f; -webkit-text-size-adjust: 100%; }
body { margin: 0; background: #06040f; }
section { position: relative; width: 1920px; height: 1080px; overflow: hidden; margin: 0 auto; zoom: var(--pz, 0.7); }
img { max-width: 100%; }
`;

/* Après le style du deck : gagne aussi sur les tailles écrites dans les slides. */
const APRES_CSS = `
@media (max-width: 820px) {
  section { width: auto; height: auto; min-height: 0; zoom: 1; padding: 64px 24px 84px !important; }
  section.cover { min-height: 80vh; }
  h1 { font-size: 56px !important; }
  h2 { font-size: 42px !important; }
  h3 { font-size: 21px !important; }
  p, li { font-size: 17px !important; }
  .eyebrow { font-size: 13px !important; letter-spacing: 2px; margin-bottom: 12px; }
  .tag { font-size: 13px !important; letter-spacing: 1.5px; }
  .num { font-size: 48px !important; }
  .x { font-size: 36px !important; }
  .note { font-size: 15px !important; margin-top: 24px !important; }
  .cover .sub { font-size: 18px !important; }
  .cover .logos { gap: 20px; margin-bottom: 32px; }
  .cover .yj { width: 96px; height: auto; }
  .cover .bg { width: 140px; height: auto; }
  .spectrum { width: 120px; height: 5px; margin: 20px 0; }
  .grid2, .grid3, .steps, [style*='grid-template-columns'] { grid-template-columns: 1fr !important; gap: 14px !important; margin-top: 28px !important; }
  .split { flex-direction: column; align-items: stretch !important; gap: 24px !important; margin-top: 28px !important; }
  .split > * { width: auto !important; flex: none !important; }
  .split > img { width: 100% !important; height: auto !important; }
  .card { padding: 20px 22px !important; border-radius: 20px; gap: 8px !important; }
  .col { gap: 14px !important; }
  .pt { gap: 14px; }
  .dot { width: 10px; height: 10px; margin-top: 7px; }
  .eq { flex-wrap: wrap; gap: 12px; margin-top: 32px; }
  .pill { font-size: 17px !important; padding: 10px 18px; }
  .op { font-size: 36px !important; }
  table { display: block; max-width: 100%; overflow-x: auto; font-size: 15px !important; }
  .foot { left: 24px; right: 24px; bottom: 24px; width: auto; }
  .foot p { font-size: 12px !important; }
  .foot .logo { width: 84px; height: 31px; }
}
@media (prefers-reduced-motion: reduce) { .rise { animation: none; } }

.pz-fin, .pz-bandeau, .pz-moi { font: 400 15px/1.5 'Inter', Arial, sans-serif; color: #c9c4d6; }
.pz-fin { padding: 48px 24px 64px; text-align: center; border-top: 1px solid #2a2140; }
.pz-fin a.pz-cta { display: inline-block; padding: 14px 28px; border-radius: 999px; background: linear-gradient(100deg, #ffd21e, #ff7a18, #ff2e9a); color: #14100a; font-weight: 700; text-decoration: none; }
.pz-fin small { display: block; max-width: 560px; margin: 28px auto 0; font-size: 13px; color: #9a93ab; }
.pz-fin small a, .pz-fin small button { color: inherit; text-decoration: underline; background: none; border: 0; padding: 0; font: inherit; cursor: pointer; }
.pz-bandeau { position: fixed; left: 16px; bottom: 16px; z-index: 10; max-width: 380px; padding: 16px; border-radius: 16px; background: #0b0810; border: 1px solid rgba(255,255,255,.15); box-shadow: 0 20px 50px rgba(0,0,0,.6); }
.pz-bandeau strong { color: #f6f4fb; }
.pz-bandeau div { display: flex; gap: 8px; margin-top: 12px; }
.pz-bandeau div button { flex: 1; padding: 10px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,.25); background: none; color: #f6f4fb; font: 600 14px 'Inter', Arial, sans-serif; cursor: pointer; }
.pz-bandeau div button:hover { border-color: #ff2e9a; }
.pz-bandeau a { color: inherit; }
.pz-moi { position: fixed; right: 16px; bottom: 16px; z-index: 10; padding: 8px 14px; border-radius: 999px; background: #0b0810; border: 1px solid #104a5c; font-size: 13px; }
[hidden] { display: none !important; }
@media (max-width: 820px) { .pz-bandeau { right: 16px; max-width: none; } }
@media print {
  @page { size: 1920px 1080px; margin: 0; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  section { width: 1920px; height: 1080px; zoom: 1; break-after: page; }
  .rise { animation: none; }
  .pz-fin, .pz-bandeau, .pz-moi { display: none; }
}
`;

/* Mêmes clés que src/lib/suivi.ts : un choix fait sur le site vaut ici, et inversement. */
const SCRIPT = String.raw`
(function () {
  var root = document.documentElement, sections = [].slice.call(document.querySelectorAll('section'));
  function fit() { root.style.setProperty('--pz', Math.min(root.clientWidth / 1920, innerHeight / 1080)); }
  fit(); addEventListener('resize', fit);

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }

  // Lien « Ouvrir sans compter » du CRM : ce navigateur n'est plus jamais suivi.
  if (location.hash === '#moi') { set('bga-moi', '1'); set('bga-visiteur', null); }
  if (location.hash || location.search) history.replaceState(null, '', location.pathname);
  if (get('bga-moi') === '1') { document.querySelector('.pz-moi').hidden = false; return; }

  var view = crypto.randomUUID(), times = {}, last = Date.now(), current = sections[0].id;
  var banner = document.querySelector('.pz-bandeau');

  function visible() {
    var best = 0, id = current;
    sections.forEach(function (s) {
      var r = s.getBoundingClientRect(), h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (h > best) { best = h; id = s.id; }
    });
    return id;
  }
  function send() {
    var body = { kind: 'proposition', token: root.dataset.jeton, view: view };
    // Sans accord : la seule ouverture, rien sur le lecteur ni sur sa lecture.
    if (get('bga-suivi') === 'oui' && get('bga-visiteur')) {
      body.visitor = get('bga-visiteur'); body.current = current; body.slides = {};
      for (var k in times) body.slides[k] = Math.round(times[k]);
    }
    fetch('/api/suivi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify(body) }).catch(function () {});
    opened = true;
  }
  var opened = false, sentAt = 0;
  ['scroll', 'pointermove', 'keydown', 'touchstart'].forEach(function (e) { addEventListener(e, function () { last = Date.now(); }, { passive: true }); });

  // Chaque seconde où la page est à l'écran, sauf après 2 min sans aucun geste.
  var ticks = 0;
  setInterval(function () {
    if (document.hidden || Date.now() - last > 120000) return;
    ticks++;
    var now = visible(), moved = now !== current;
    current = now;
    if (get('bga-suivi') === 'oui') times[current] = (times[current] || 0) + 1;
    if (!opened) { if (ticks >= 2) { sentAt = ticks; send(); } }
    else if (get('bga-suivi') === 'oui' && (ticks - sentAt >= 15 || (moved && ticks - sentAt >= 4))) { sentAt = ticks; send(); }
  }, 1000);
  document.addEventListener('visibilitychange', function () { if (document.hidden && opened && get('bga-suivi') === 'oui') send(); });

  function choose(v) {
    set('bga-suivi', v);
    if (v === 'oui') { if (!get('bga-visiteur')) set('bga-visiteur', crypto.randomUUID()); send(); }
    else { set('bga-visiteur', null); times = {}; }
    banner.hidden = v !== null;
  }
  banner.hidden = get('bga-suivi') !== null;
  document.querySelector('[data-oui]').onclick = function () { choose('oui'); };
  document.querySelector('[data-non]').onclick = function () { choose('non'); };
  document.querySelector('[data-choix]').onclick = function () { choose(null); };
})();
`;

const HEAD = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><link rel="icon" href="/icon.png">`;

export function pageProposition(p: Proposition, jeton: string, nonce: string) {
  return `<!DOCTYPE html>
<html lang="fr" data-jeton="${esc(jeton)}">
<head>${HEAD}<title>${esc(p.title)}</title>
<style>${BASE_CSS}</style><style>${p.css}</style><style>${APRES_CSS}</style></head>
<body>
<main>${p.slides.map((s) => s.html).join("\n")}</main>
<footer class="pz-fin">
<a class="pz-cta" href="/rendez-vous">En parler de vive voix</a>
<small>Page privée, préparée pour vous. Nous sommes prévenus de son ouverture ; le détail de votre lecture n’est suivi qu’avec votre accord. <a href="/politique-de-confidentialite">Confidentialité</a> · <button type="button" data-choix>Modifier mon choix</button></small>
</footer>
<aside class="pz-bandeau" aria-label="Suivi de votre lecture" hidden>
<strong>On suit votre lecture ?</strong><br>
Si vous acceptez, nous voyons les pages de cette proposition et du site que vous consultez, et le temps passé. Nous les relions à vos coordonnées pour mieux vous répondre. <a href="/politique-de-confidentialite">En savoir plus</a>
<div><button type="button" data-non>Refuser</button><button type="button" data-oui>Accepter</button></div>
</aside>
<div class="pz-moi" hidden>Aperçu : tes visites ne sont pas comptées</div>
<script nonce="${nonce}">${SCRIPT}</script>
</body></html>`;
}

export function pageIndisponible(titre: string) {
  return `<!DOCTYPE html>
<html lang="fr"><head>${HEAD}<title>${esc(titre)}</title>
<style>${BASE_CSS} main { min-height: 100vh; display: grid; place-content: center; padding: 24px; text-align: center; color: #c9c4d6; font: 17px/1.5 'Inter', Arial, sans-serif; } h1 { margin: 0 0 12px; font: 400 48px/1 'Bebas Neue', Impact, sans-serif; color: #f6f4fb; } a { color: #ff2e9a; }</style></head>
<body><main><h1>${esc(titre)}</h1><p><a href="/#contact">Écrivez-nous</a>, on vous renvoie le bon lien.</p></main></body></html>`;
}
