/* Monsieur Cupping — fenêtre d'offre 3D (promos de fin d'année)
   S'affiche une fois par visite, après l'intro, jusqu'au 3 janvier 2027 inclus. */
(function () {
  'use strict';
  var FIN = new Date(2027, 0, 4, 0, 0, 0); /* le 4 janvier à minuit, heure locale : plus rien */
  var CLE = 'mc_offre_vue';
  var BASE = (window.MC_OFFRE_BASE || '');
  var CARTES = [
    { img: 'offre-promos.jpg', alt: 'Promos de fin d’année : séance Full à 40 € au lieu de 45 €, location −10 € par pack, jusqu’au 3 janvier' },
    { img: 'offre-seances.jpg', alt: 'Séances : Basic 35 €, Full 40 € au lieu de 45 €, Ultimate 55 €' },
    { img: 'offre-location.jpg', alt: 'Location : Détente 30 €, Jambes légères 40 €, L’Intégral 65 €, jusqu’au 3 janvier' }
  ];

  var CSS = '' +
  '#mc-offre{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,2.2vh,22px);padding:calc(14px + env(safe-area-inset-top)) 14px calc(16px + env(safe-area-inset-bottom));background:radial-gradient(90% 70% at 50% 45%,rgba(40,32,22,.78),rgba(6,6,6,.94));-webkit-backdrop-filter:blur(12px) saturate(.8);backdrop-filter:blur(12px) saturate(.8);font-family:Inter,system-ui,sans-serif;color:#F4EFE4;opacity:0;transition:opacity .6s ease;overflow:hidden;touch-action:pan-y}' +
  '#mc-offre.on{opacity:1}#mc-offre.off{opacity:0;pointer-events:none}' +
  '#mc-offre canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
  '#mc-offre .mo-top{position:relative;text-align:center}' +
  '#mc-offre .mo-k{font-size:11px;font-weight:800;letter-spacing:.42em;padding-left:.42em;color:#C5A576}' +
  '#mc-offre .mo-t{margin-top:8px;font-size:13px!important;letter-spacing:.04em;color:#a89f90!important;font-size:clamp(15px,2.2vh,19px);font-weight:600;color:#EDE5D6}' +
  '#mc-offre .mo-x{position:absolute;top:calc(10px + env(safe-area-inset-top));right:12px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(197,165,118,.6);background:rgba(10,10,10,.5);color:#F4EFE4;font-size:22px;line-height:1;cursor:pointer;z-index:3}' +
  '#mc-offre .mo-x:focus-visible,#mc-offre a:focus-visible,#mc-offre .mo-d button:focus-visible{outline:2px solid #E9D3A3;outline-offset:3px}' +
  '#mc-offre .mo-stage{position:relative;width:100%;height:var(--h);perspective:1300px;perspective-origin:50% 40%;cursor:grab}' +
  '#mc-offre .mo-stage.drag{cursor:grabbing}' +
  '#mc-offre .mo-c{position:absolute;left:50%;top:0;width:var(--w);height:var(--h);margin-left:calc(var(--w) / -2);transform-style:preserve-3d;transition:transform .85s cubic-bezier(.2,.8,.2,1),opacity .85s,filter .85s;will-change:transform}' +
  '#mc-offre .mo-in{position:absolute;inset:0;border-radius:18px;overflow:hidden;transform-style:preserve-3d;box-shadow:0 40px 80px rgba(0,0,0,.7),0 0 0 1px rgba(197,165,118,.5);transition:transform .25s ease-out}' +
  '#mc-offre .mo-in img{display:block;width:100%;height:100%;object-fit:cover;-webkit-user-drag:none;user-select:none}' +
  '#mc-offre .mo-sh{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,236,200,.28) 47%,rgba(255,255,255,.10) 52%,transparent 64%);background-size:250% 100%;background-position:var(--sx,80%) 0;mix-blend-mode:screen;pointer-events:none}' +
  '#mc-offre .mo-rf{position:absolute;left:0;right:0;top:100%;height:30%;margin-top:6px;border-radius:18px;overflow:hidden;opacity:.28;transform:scaleY(-1);-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 70%);mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 70%);pointer-events:none}' +
  '#mc-offre .mo-rf{background-size:100% 333.4%;background-position:50% 100%;background-repeat:no-repeat}' +
  '#mc-offre .mo-d{position:relative;display:flex;gap:4px}' +
  '#mc-offre .mo-d button{width:44px;height:28px;border:0;background:none;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}' +
  '#mc-offre .mo-d button::after{content:"";width:26px;height:3px;border-radius:3px;background:rgba(244,239,228,.25);transition:background .4s,width .4s}' +
  '#mc-offre .mo-d button[aria-current=true]::after{background:#C5A576;width:38px}' +
  '#mc-offre .mo-b{position:relative;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}' +
  '#mc-offre .mo-b a{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:40px;font-size:14px;font-weight:800;letter-spacing:.06em;text-decoration:none}' +
  '#mc-offre .mo-b .p{background:linear-gradient(180deg,#E9D3A3,#C5A576 55%,#A98A57);color:#101113;box-shadow:0 10px 30px rgba(197,165,118,.3)}' +
  '#mc-offre .mo-b .s{border:1px solid rgba(197,165,118,.7);color:#F4EFE4}' +
  '#mc-offre .mo-cd{display:flex;justify-content:center;gap:8px;margin-top:10px}' +
  '#mc-offre .mo-cd span{display:flex;flex-direction:column;align-items:center;min-width:58px;padding:7px 6px 6px;border-radius:12px;background:linear-gradient(180deg,rgba(40,34,26,.9),rgba(14,13,12,.9));border:1px solid rgba(197,165,118,.55);box-shadow:inset 0 1px 0 rgba(255,240,210,.12),0 10px 24px rgba(0,0,0,.45)}' +
  '#mc-offre .mo-cd b{font:400 clamp(26px,3.6vh,34px)/1 Anton,Impact,sans-serif;background:linear-gradient(180deg,#FBF6EC,#D9C49A 60%,#C5A576);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}' +
  '#mc-offre .mo-cd i{font-style:normal;font-size:10px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#a89f90;margin-top:3px}' +
  '#mc-offre .mo-rib{position:absolute;z-index:2;top:26px;right:-50px;transform:rotate(38deg);width:220px;text-align:center;padding:6px 0;background:linear-gradient(180deg,#E9D3A3,#C5A576 55%,#A98A57);color:#101113;font-size:11px;font-weight:800;letter-spacing:.1em;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.45)}' +
  '#mc-offre .mo-rib em{font-style:normal}' +
  '#mc-offre .mo-k{animation:moPulse 2.4s ease-in-out infinite}' +
  '@keyframes moPulse{50%{opacity:.55}}' +
  '@media (prefers-reduced-motion:reduce){#mc-offre,#mc-offre *{transition:none!important;animation:none!important}}';

  function peutAfficher() {
    if (new Date() >= FIN) return false;
    if (/[?&]offre\b/.test(location.search)) return true;
    try { if (sessionStorage.getItem(CLE) === '1') return false; } catch (_) {}
    return true;
  }

  function ouvrir() {
    if (document.getElementById('mc-offre') || !peutAfficher()) return;
    try { sessionStorage.setItem(CLE, '1'); } catch (_) {}
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var o = document.createElement('div');
    o.id = 'mc-offre'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Offres de fin d’année');
    o.innerHTML =
      '<canvas aria-hidden="true"></canvas>' +
      '<button class="mo-x" type="button" aria-label="Fermer">×</button>' +
      '<div class="mo-top"><div class="mo-k">OFFRE ÉPHÉMÈRE</div>' +
      '<div class="mo-cd" aria-live="off"><span><b data-u="j">00</b><i>jours</i></span><span><b data-u="h">00</b><i>h</i></span><span><b data-u="m">00</b><i>min</i></span><span><b data-u="s">00</b><i>s</i></span></div><div class="mo-t">Jusqu’au 3 janvier inclus</div></div>' +
      '<div class="mo-stage">' + CARTES.map(function (c, i) {
        return '<div class="mo-c" data-i="' + i + '"><div class="mo-in"><span class="mo-rib"><em class="mo-rest"></em></span><img src="' + BASE + c.img + '" alt="' + c.alt + '" draggable="false"><div class="mo-sh"></div></div>' +
               '<div class="mo-rf" aria-hidden="true" style="background-image:url(' + BASE + c.img + ')"></div></div>';
      }).join('') + '</div>' +
      '<div class="mo-d" role="tablist">' + CARTES.map(function (c, i) { return '<button type="button" role="tab" aria-label="Visuel ' + (i + 1) + '"></button>'; }).join('') + '</div>' +
      '<div class="mo-b"><a class="p" href="' + BASE + 'reserver.html">RÉSERVER UNE SÉANCE</a><a class="s" href="' + BASE + 'location.html">LOUER LE MATÉRIEL</a></div>';
    document.body.appendChild(o);
    var reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var stage = o.querySelector('.mo-stage'), cartes = [].slice.call(o.querySelectorAll('.mo-c')), points = [].slice.call(o.querySelectorAll('.mo-d button'));
    var n = cartes.length, cur = 0, auto = null, touche = false, tick = 0;

    function taille() {
      var h = Math.min(window.innerHeight * 0.54, 640, (window.innerWidth * 0.68) * 16 / 9);
      o.style.setProperty('--h', Math.round(h) + 'px');
      o.style.setProperty('--w', Math.round(h * 9 / 16) + 'px');
    }
    function placer(entree) {
      var w = parseFloat(o.style.getPropertyValue('--w'));
      cartes.forEach(function (c, i) {
        var d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
        var t;
        if (entree) t = 'translate3d(' + (d * w * 0.3) + 'px,60px,-900px) rotateX(25deg) rotateY(' + (d * -30) + 'deg)';
        else t = 'translate3d(' + (d * w * 0.78) + 'px,0,' + (d === 0 ? 0 : -w * 0.55) + 'px) rotateY(' + (d * -38) + 'deg)';
        c.style.transform = t;
        c.style.opacity = entree ? 0 : (d === 0 ? 1 : 0.7);
        c.style.filter = d === 0 ? 'none' : 'brightness(.55) saturate(.8)';
        c.style.zIndex = 10 - Math.abs(d);
        c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
        c.querySelector('.mo-in').style.transform = '';
      });
      points.forEach(function (p, i) { p.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    }
    function aller(i) { cur = (i % n + n) % n; placer(false); }
    function lancerAuto() { if (reduit || touche) return; clearInterval(auto); auto = setInterval(function () { aller(cur + 1); }, 4200); }
    function stopAuto() { touche = true; clearInterval(auto); }

    /* glisser pour tourner */
    var x0 = null, moved = false;
    stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; stage.classList.add('drag'); });
    window.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null; stage.classList.remove('drag');
      if (Math.abs(dx) > 40) { stopAuto(); aller(cur + (dx < 0 ? 1 : -1)); moved = true; }
    });
    stage.addEventListener('click', function (e) {
      if (moved) return;
      var c = e.target.closest('.mo-c'); if (!c) return;
      var i = +c.dataset.i; if (i !== cur) { stopAuto(); aller(i); }
    });
    /* inclinaison et reflet qui suivent le doigt ou la souris */
    stage.addEventListener('pointermove', function (e) {
      if (reduit) return;
      var c = cartes[cur], r = c.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      if (Math.abs(px) > 0.9 || Math.abs(py) > 0.9) return;
      c.querySelector('.mo-in').style.transform = 'rotateY(' + (px * 14) + 'deg) rotateX(' + (-py * 10) + 'deg)';
      c.querySelector('.mo-sh').style.setProperty('--sx', (50 - px * 90) + '%');
    });
    stage.addEventListener('pointerleave', function () { var c = cartes[cur]; c.querySelector('.mo-in').style.transform = ''; });
    points.forEach(function (p, i) { p.addEventListener('click', function () { stopAuto(); aller(i); }); });

    function fermer() {
      o.classList.add('off'); document.removeEventListener('keydown', clavier);
      setTimeout(function () { o.remove(); st.remove(); cancelAnimationFrame(raf); clearInterval(tick); }, 650);
    }
    function clavier(e) {
      if (e.key === 'Escape') fermer();
      else if (e.key === 'ArrowRight') { stopAuto(); aller(cur + 1); }
      else if (e.key === 'ArrowLeft') { stopAuto(); aller(cur - 1); }
    }
    o.querySelector('.mo-x').addEventListener('click', fermer);
    o.addEventListener('click', function (e) { if (e.target === o) fermer(); });
    document.addEventListener('keydown', clavier);
    window.addEventListener('resize', function () { taille(); placer(false); });

    /* poussière dorée */
    var cv = o.querySelector('canvas'), cx = cv.getContext('2d'), raf = 0, pts = [];
    function dim() { var dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    dim(); window.addEventListener('resize', dim);
    for (var k = 0; k < 70; k++) pts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.25 + 0.05, a: Math.random() * 6.28 });
    function boucle() {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      pts.forEach(function (p) {
        p.y -= p.v; p.a += 0.02; if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
        cx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(p.a));
        cx.fillStyle = '#E9D3A3'; cx.beginPath(); cx.arc(p.x + Math.sin(p.a) * 6, p.y, p.r, 0, 6.29); cx.fill();
      });
      raf = requestAnimationFrame(boucle);
    }
    if (!reduit) boucle();

    var cd = {}; ['j','h','m','s'].forEach(function (u) { cd[u] = o.querySelector('[data-u="' + u + '"]'); });
    var rests = [].slice.call(o.querySelectorAll('.mo-rest'));
    function deux(v) { return (v < 10 ? '0' : '') + v; }
    function tic() {
      var ms = Math.max(0, FIN - new Date()), t = Math.floor(ms / 1000);
      var j = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60;
      cd.j.textContent = deux(j); cd.h.textContent = deux(h); cd.m.textContent = deux(m); cd.s.textContent = deux(sec);
      var txt = j < 1 ? 'DERNIER JOUR' : (j === 1 ? 'PLUS QUE 1 JOUR' : 'PLUS QUE ' + j + ' JOURS');
      rests.forEach(function (r) { r.textContent = txt; });
      if (ms <= 0) fermer();
    }
    tic(); tick = setInterval(tic, 1000);
    taille(); placer(true);
    requestAnimationFrame(function () {
      o.classList.add('on');
      setTimeout(function () { placer(false); lancerAuto(); }, 120);
    });
    setTimeout(function () { o.querySelector('.mo-x').focus({ preventScroll: true }); }, 900);
  }

  window.mcOuvrirOffre = ouvrir;

  /* après l'intro : on attend que le voile et l'iframe d'intro aient disparu */
  function quandPret() {
    var essais = 0;
    (function verif() {
      var intro = document.getElementById('mc-intro');
      var voile = document.documentElement.classList.contains('mc-voile');
      if ((!intro || intro.classList.contains('out')) && !voile) { setTimeout(ouvrir, 1200); return; }
      if (++essais < 120) setTimeout(verif, 500);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', quandPret);
  else quandPret();
})();
