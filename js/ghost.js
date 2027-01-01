/* ushhh. — course fantôme (duo)
   Enregistre le rythme de la séance sur ce téléphone, rejoue celui du binôme (reçu chiffré dans le duo)
   ou le sien. On ne partage que l'avancée en %, jamais les kilos. */
(function () {
  var K = 'ushhh.ghost';
  var T = function (f, e, s) { var l = window.USH_LANG; return l === 'en' ? e : l === 'es' ? s : f; };
  var TEST = /[?&]duodemo=1/.test(location.search);
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nm = function (x) { return window.ushTr ? window.ushTr(x) : x; };
  var iso = function (d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function get() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  function put(g) { try { localStorage.setItem(K, JSON.stringify(g)); } catch (e) {} }
  function pct() { try { return window.ushSetsPct ? window.ushSetsPct() : 0; } catch (e) { return 0; } }
  function title() { try { var u = window.ushDay(iso()); return u && u.sess && !u.sess.rest ? String(u.sess.t || '').slice(0, 30) : ''; } catch (e) { return ''; } }
  function restDay() { try { var u = window.ushDay(iso()); return !u || !u.sess || !!u.sess.rest; } catch (e) { return false; } }
  var total = function (ev) { return ev.length ? ev[ev.length - 1][0] : 0; };
  /* avancée du fantôme après t secondes */
  function at(ev, t) { var p = 0; for (var i = 0; i < ev.length && ev[i][0] <= t; i++) p = ev[i][1]; return p; }
  function timeAt(ev, p) { if (!p) return 0; for (var i = 0; i < ev.length; i++) if (ev[i][1] >= p) return ev[i][0]; return total(ev); }

  /* ---------- enregistrement ---------- */
  function record() {
    if (TEST && !window._ghRec) return;
    var d = iso(), p = pct(), g = get(), r = g.rec, now = Math.round(Date.now() / 1000);
    if (r && r.d !== d) { delete g.rec; r = null; put(g); }
    if (!p) return;
    if (!r) { if (p >= 100) return; g.rec = { d: d, g: title(), ev: [[45, p]], l: now }; put(g); return; }
    if (r.done || p <= r.ev[r.ev.length - 1][1]) return;
    /* une longue pause compte au plus 5 min */
    r.ev.push([total(r.ev) + Math.max(1, Math.min(300, now - r.l)), p]); r.l = now;
    if (p >= 100) {
      r.done = 1;
      /* séance cochée d'un coup : pas de rythme, pas de fantôme */
      if (r.ev.length >= 4 && total(r.ev) >= 360) {
        g.mine = (g.mine || []).filter(function (x) { return x.d !== d; });
        g.mine.unshift({ d: d, g: r.g, ev: r.ev }); g.mine = g.mine.slice(0, 10);
      }
    }
    put(g);
  }
  setInterval(record, 3000);

  /* ---------- envoi / réception ---------- */
  function pack(m) { var ev = m.ev, s = Math.max(1, Math.ceil(ev.length / 30)), o = ev.filter(function (x, i) { return i % s === 0 || i === ev.length - 1; }); return JSON.stringify({ d: m.d, g: m.g, e: o.map(function (x) { return x[0] + '.' + x[1]; }).join(' ') }); }
  function unpack(t) {
    try {
      var o = JSON.parse(t); if (!/^\d{4}-\d{2}-\d{2}$/.test(o.d)) return null;
      var ev = String(o.e).split(' ').slice(0, 60).map(function (x) { var q = x.split('.'); return [+q[0], +q[1]]; }), lt = 0, lp = 0;
      for (var i = 0; i < ev.length; i++) { if (!(ev[i][0] >= lt && ev[i][0] < 20000 && ev[i][1] >= lp && ev[i][1] <= 100)) return null; lt = ev[i][0]; lp = ev[i][1]; }
      return ev.length > 1 && lp === 100 ? { d: o.d, g: String(o.g || '').slice(0, 30), ev: ev } : null;
    } catch (e) { return null; }
  }
  /* retire les fantômes de la conversation et garde le dernier reçu */
  window.ushGhostIn = function (list) {
    return list.filter(function (m) {
      if (!m || !m.gh) return true;
      if (!m.mine) { var x = unpack(m.gh), g = get(); if (x && (!g.peer || (m.id || 0) >= (g.peer.id || 0))) { x.id = m.id || 0; g.peer = x; put(g); } }
      return false;
    });
  };
  async function leave(b) {
    var g = get(), m = (g.mine || [])[0]; if (!m || m.d !== iso() || !window.ushDuoGhost) return;
    b.disabled = true; var ok = await window.ushDuoGhost(pack(m));
    if (ok) { g = get(); g.sent = m.d; put(g); b.textContent = T('C’est parti, à l’autre de jouer', 'Sent, their turn now', 'Enviado, ahora le toca'); setTimeout(card, 1500); }
    else { b.disabled = false; try { window.ushToast(T('Pas envoyé. Réessaie dans un instant.', 'Not sent. Try again in a moment.', 'No enviado. Inténtalo en un momento.')); } catch (e) {} }
  }

  /* ---------- choix du fantôme ---------- */
  function duo() { try { return window.ushDuoState ? window.ushDuoState() : null; } catch (e) { return null; } }
  function old(d) { return Math.round((new Date(iso() + 'T12:00:00') - new Date(d + 'T12:00:00')) / 864e5); }
  function day(d) { var n = old(d); return n <= 0 ? T('aujourd’hui', 'today', 'hoy') : n === 1 ? T('hier', 'yesterday', 'ayer') : new Date(d + 'T12:00:00').toLocaleDateString(window.USH_LANG === 'en' ? 'en-GB' : window.USH_LANG === 'es' ? 'es-ES' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function ghosts() {
    var g = get(), o = [], s = duo(), t = title();
    if (g.peer && s && s.st === 'duo' && old(g.peer.d) <= 7) o.push({ k: 'peer', n: s.name || T('Ton binôme', 'Your partner', 'Tu pareja'), x: g.peer });
    var m = (g.mine || []).filter(function (x) { return x.d !== iso(); }), same = m.filter(function (x) { return x.g === t; })[0] || m[0];
    if (same) o.push({ k: 'me', n: T('Toi, avant', 'You, before', 'Tú, antes'), x: same });
    return o;
  }

  /* ---------- carte dans la page Duo ---------- */
  function card() {
    var O = document.getElementById('duO'); if (!O) return;
    var old0 = O.querySelector('.gh-card'), g = get(), race = g.race && g.race.d === iso() && !g.race.end;
    if (O.querySelector('.gh-race')) { old0 && old0.remove(); return; }
    var tab = O.querySelector('.du-seg .on'), onDuo = tab && tab.dataset.tab === 'duo';
    if (race && onDuo && pct() < 100 && !O.classList.contains('lvm') && !window._ghHide) { open(); return; }
    var h = '', p = pct(), s = duo(), G = ghosts(), m = (g.mine || [])[0];
    if (onDuo && !O.classList.contains('lvm') && s && s.st !== 'load') {
      if (m && m.d === iso() && g.sent !== m.d && s.st === 'duo') h = '<span><b>' + T('Laisse ton fantôme', 'Leave your ghost', 'Deja tu fantasma') + '</b><small>' + esc(s.name || '') + T(' pourra courir contre ta séance', ' can race your workout', ' podrá correr contra tu sesión') + '</small></span><button type="button" data-gh="leave">' + T('Laisser', 'Leave', 'Dejar') + '</button>';
      else if (G.length && p < 100 && !restDay()) h = '<span><b>' + T('Course fantôme', 'Ghost race', 'Carrera fantasma') + '</b><small>' + (G[0].k === 'peer' ? esc(G[0].n) + T(' a fini sa séance avant toi', ' finished before you', ' ha terminado antes que tú') : T('Cours contre ta dernière séance', 'Race your last workout', 'Corre contra tu última sesión')) + '</small></span><button type="button" data-gh="open">' + (race ? T('Reprendre', 'Resume', 'Seguir') : T('Courir', 'Race', 'Correr')) + '</button>';
    }
    if (!h) { old0 && old0.remove(); return; }
    if (old0) { if (old0._h !== h) { old0._h = h; old0.innerHTML = '<canvas></canvas>' + h; } }
    else { var a = O.querySelector('.du-seg'); if (!a) return; old0 = document.createElement('div'); old0.className = 'gh-card'; old0.setAttribute('data-noi18n', ''); old0._h = h; old0.innerHTML = '<canvas></canvas>' + h; a.insertAdjacentElement('afterend', old0); }
    old0.querySelectorAll('[data-gh]').forEach(function (b) { b.onclick = function () { if (b.dataset.gh === 'leave') leave(b); else { window._ghHide = 0; open(); } }; });
    loop();
  }
  setInterval(function () { if (document.getElementById('duO')) { try { card(); } catch (e) {} } }, 900);

  /* ---------- la course ---------- */
  var R = null, src = null, W = null, lock = 0, tk = 0, dm = 0, dg = 0, sig = '';
  function open() {
    var O = document.getElementById('duO'); if (!O || O.querySelector('.gh-race')) return;
    W = document.createElement('div'); W.className = 'gh-race'; W.setAttribute('data-noi18n', ''); O.appendChild(W);
    var g = get(); R = g.race && g.race.d === iso() && !g.race.end ? g.race : null;
    if (R) { src = R; run(); } else pick();
    loop();
  }
  function shut() { clearInterval(tk); if (W) W.remove(); W = null; R = null; sig = ''; try { window.ushDuoRedraw && window.ushDuoRedraw(); } catch (e) {} }
  var top = function () { return '<div class="gh-top"><button type="button" class="du-bk" data-g="x" aria-label="' + T('Fermer', 'Close', 'Cerrar') + '">‹</button><span class="du-wm">ushhh.<em>duo</em></span></div>'; };
  function bind(sel, fn) { W.querySelectorAll(sel).forEach(function (b) { b.onclick = function () { fn(b); }; }); }
  function pick() {
    var G = ghosts(); if (!G.length) { shut(); return; } var c = 0;
    (function paint() {
      var x = G[c], pe = G[0].k === 'peer';
      W.innerHTML = top() + '<canvas class="gh-big" data-m="idle"></canvas><h2>' + (pe ? esc(G[0].n) + T(' a fini sa séance avant toi', ' finished before you', ' ha terminado antes que tú') : T('Rattrape-toi', 'Catch yourself', 'Alcánzate')) + '</h2><p class="gh-p">' + T('Le fantôme avance à son rythme pendant ta séance du jour. Aller trop vite ne fait pas gagner, le repos est obligatoire.', 'The ghost moves at its own pace during today’s workout. Rushing won’t win it, rest is mandatory.', 'El fantasma avanza a su ritmo durante tu sesión de hoy. Ir demasiado rápido no hace ganar, el descanso es obligatorio.') + '</p><div class="gh-pick">' + G.map(function (q, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === c) + '"><b>' + (q.k === 'peer' ? T('Courir contre ', 'Race ', 'Correr contra ') + esc(q.n) : T('Courir contre toi', 'Race yourself', 'Correr contra ti')) + '</b><small>' + esc([nm(q.x.g), day(q.x.d), Math.max(1, Math.round(total(q.x.ev) / 60)) + ' min'].filter(Boolean).join(' · ')) + '</small></button>'; }).join('') + '</div><button type="button" class="du-go" data-g="go">' + T('Lancer la course', 'Start the race', 'Empezar la carrera') + '</button>';
      bind('[data-g=x]', function () { window._ghHide = 1; shut(); }); bind('[data-i]', function (b) { c = +b.dataset.i; paint(); });
      bind('[data-g=go]', function () {
        var g = get(), p = pct(); if (p >= 100) { shut(); return; }
        R = { d: iso(), k: x.k, n: x.n, ev: x.x.ev, t0: Date.now() - timeAt(x.x.ev, p) * 1000, lk: 0 }; g.race = R; put(g); src = R; count();
      });
    })();
  }
  function count() {
    run(true); var n = 3, el = W.querySelector('.gh-gap');
    (function s() { if (!W || !el.isConnected) return; if (!n) { R.t0 += 3 * 700; save(); el.removeAttribute('data-c'); hud(); return; } el.dataset.c = '1'; el.textContent = n--; try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} setTimeout(s, 700); })();
  }
  function save() { var g = get(); g.race = R; put(g); }
  function run() {
    dm = dg = 0; sig = '';
    W.innerHTML = top() + '<div class="gh-hero"></div><div class="gh-track"><canvas data-m="race"></canvas><div class="gh-gap" aria-live="polite"></div></div><div class="gh-ex"></div>';
    bind('[data-g=x]', function () { window._ghHide = 1; shut(); });
    clearInterval(tk); tk = setInterval(hud, 1000); hud();
  }
  function hud() {
    if (!W || !R) return; var p = pct(), el = (Date.now() - R.t0) / 1000, q = at(R.ev, el), n = window.ushSetsNow ? window.ushSetsNow() : null, left = Math.max(0, Math.ceil((R.lk - Date.now()) / 1000));
    if (p >= 100) { end(el); return; }
    dm = p / 100; dg = q / 100;
    var H = W.querySelector('.gh-hero'), o = function (c, v, name, st) { return '<div class="du-o ' + c + ' on"><span class="du-pc">' + v + '<i>%</i></span><small>' + esc(name) + '</small><u>' + st + '</u></div>'; }, hs = p + '|' + q;
    if (H._s !== hs) { H._s = hs; if (!H.firstChild) H.innerHTML = '<div class="du-hero lv">' + o('a', p, T('Toi', 'You', 'Tú'), T('en séance', 'working out', 'en sesión')) + '<div class="du-beam on"></div>' + o('b gh', q, R.n, T('fantôme', 'ghost', 'fantasma')) + '</div>'; else { var v = H.querySelectorAll('.du-pc'); v[0].firstChild.nodeValue = p; v[1].firstChild.nodeValue = q; } }
    var gp = W.querySelector('.gh-gap'), d = p - q, ga = Math.abs(d);
    if (!gp.dataset.c) gp.textContent = ga < 3 ? T('Côte à côte', 'Side by side', 'Codo con codo') : d > 0 ? T('Tu as ' + ga + ' % d’avance', 'You’re ' + ga + '% ahead', 'Vas un ' + ga + ' % por delante') : T((R.k === 'peer' ? R.n : 'Ton fantôme') + ' a ' + ga + ' % d’avance', (R.k === 'peer' ? R.n + ' is ' : 'Your ghost is ') + ga + '% ahead', (R.k === 'peer' ? R.n : 'Tu fantasma') + ' va un ' + ga + ' % por delante');
    if (!n) return; var s2 = [n.k, n.name, n.set, left > 0].join('|'), E = W.querySelector('.gh-ex');
    if (s2 !== sig) {
      sig = s2;
      E.innerHTML = '<small>' + T('Exercice ', 'Exercise ', 'Ejercicio ') + n.i + T(' sur ', ' of ', ' de ') + n.n + ' · ' + T('série ', 'set ', 'serie ') + n.set + T(' sur ', ' of ', ' de ') + n.sets + '</small><b class="gh-n">' + esc(nm(n.name)) + '</b><p>' + n.sets + ' × ' + esc(n.rp || '') + (n.rest ? ' · ' + T('repos ', 'rest ', 'descanso ') + n.rest + ' s' : '') + '</p><div class="gh-fig">' + (n.fig || '') + '</div>' + (n.alt ? '<button type="button" class="du-alt zsw" data-swx="' + esc(String(n.alt.swx)) + '" data-swi="' + n.alt.swi + '">' + (n.alt.back ? T('Revenir à ', 'Back to ', 'Volver a ') : T('Alternative · ', 'Alternative · ', 'Alternativa · ')) + esc(nm(n.alt.n)) + '</button>' : '') + '<button type="button" class="du-go" data-g="set"></button>';
      bind('[data-g=set]', function (b) {
        if (Date.now() < R.lk) return; b.disabled = true; var r = window.ushSetDone && window.ushSetDone(); try { window.ushPulseSes && window.ushPulseSes(); } catch (e) {}
        /* repos minimum : la moitié du repos prévu, 20 à 60 s */
        if (r && r.rest) { R.lk = Date.now() + (TEST ? 1200 : Math.max(20, Math.min(60, Math.round(r.rest / 2))) * 1000); save(); if (window.ushRest) window.ushRest(r.rest, r.next, function () { try { hud(); } catch (e) {} }); }
        record(); hud();
      });
    }
    var b = E.querySelector('[data-g=set]'); b.disabled = left > 0; b.textContent = left > 0 ? T('Repos, encore ' + left + ' s', 'Rest, ' + left + ' s left', 'Descanso, quedan ' + left + ' s') : T('Série faite', 'Set done', 'Serie hecha');
  }
  function end(el) {
    clearInterval(tk); record(); var win = el <= total(R.ev), me = R.k === 'me', who = R.n; R.end = 1; R.win = win; save();
    var s = duo(), g = get(), m = (g.mine || [])[0], can = s && s.st === 'duo' && m && m.d === iso() && g.sent !== m.d;
    W.innerHTML = top() + '<div class="gh-end"><canvas class="gh-big" data-m="end"></canvas><h2>' + (win ? (me ? T('Plus fort qu’avant', 'Stronger than before', 'Más fuerte que antes') : T('Fantôme rattrapé', 'Ghost caught', 'Fantasma alcanzado')) : T('Jusqu’au bout', 'All the way', 'Hasta el final')) + '</h2><p class="gh-p">' + (win ? (me ? T('Ta séance est finie, et l’ancien toi est derrière.', 'Your workout is done, and the old you is behind.', 'Has terminado, y tu versión de antes se queda atrás.') : T('Ta séance est finie, repos respectés. Bravo.', 'Your workout is done, rests respected. Well done.', 'Has terminado, con los descansos respetados. Bravo.')) : (me ? T('Ton fantôme a fini devant. Il sera là à la prochaine.', 'Your ghost finished ahead. It will be there next time.', 'Tu fantasma ha llegado antes. Estará ahí la próxima vez.') : esc(who) + T(' a fini devant. La revanche est à toi.', ' finished ahead. The rematch is yours.', ' ha llegado antes. La revancha es tuya.'))) + '</p>' + (can ? '<button type="button" class="du-go" data-g="lv">' + T('Laisser mon fantôme à ', 'Leave my ghost to ', 'Dejar mi fantasma a ') + esc(s.name || '') + '</button>' : '') + '<button type="button" class="du-alt" data-g="x">' + T('Terminer', 'Finish', 'Terminar') + '</button></div>';
    bind('[data-g=x]', shut); bind('[data-g=lv]', leave);
  }
  /* changer d'exercice pendant la course redessine la course, pas la séance à deux */
  setTimeout(function () { var f = window.ushDuRe; window.ushDuRe = function () { if (W && W.isConnected && R) { sig = ''; hud(); } else if (f) f(); }; }, 0);

  /* ---------- dessin de l'infini ---------- */
  var P = []; for (var i = 0; i < 420; i++) P.push([Math.random() * 6.283, (Math.random() - .5) * 5, (Math.random() - .5) * 5, Math.random()]);
  var raf = 0, sm = 0, sg = 0;
  function pt(a, w, h) { var d = 1 + Math.pow(Math.sin(a), 2), r = Math.min(w * .41, h * 1.05); return [w / 2 + r * Math.cos(a) / d, h / 2 + r * Math.sin(a) * Math.cos(a) / d * 1.25]; }
  function light(x, v, col, rad, w, h, gh) {
    var a = -4.712 + v * 6.283;
    for (var k = 0; k < (still ? 1 : 14); k++) { if (k && v * 6.283 - k * .035 < 0) break; var q = pt(a - k * .035, w, h), g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], rad * (1 - k / 20)); g.addColorStop(0, 'rgba(' + col + ',' + ((gh ? .5 : .95) * (1 - k / 14)) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); x.fillStyle = g; x.beginPath(); x.arc(q[0], q[1], rad, 0, 7); x.fill(); }
    if (gh) { q = pt(a, w, h); x.strokeStyle = 'rgba(200,225,255,.8)'; x.setLineDash([3, 4]); x.beginPath(); x.arc(q[0], q[1], rad * .6, 0, 7); x.stroke(); x.setLineDash([]); }
  }
  function inf(c, t) {
    var w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; var q = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * q)) { c.width = Math.round(w * q); c.height = Math.round(h * q); }
    var x = c.getContext('2d'), m = c.dataset.m, sc = h < 60 ? .4 : 1, fill = m === 'race' ? sm : 1; x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter';
    for (var i = 0; i < P.length; i += (h < 60 ? 4 : 1)) { var p = P[i], u = ((p[0] + 4.712) % 6.283) / 6.283, z = pt(p[0], w, h), on = u <= fill; x.fillStyle = on ? 'rgba(216,180,254,' + (.45 + .5 * Math.abs(Math.sin(t * 1.6 + p[3] * 9))) + ')' : 'rgba(124,90,200,.3)'; x.fillRect(z[0] + p[1] * sc, z[1] + p[2] * sc, on ? 2.2 * sc + .4 : 1.4, on ? 2.2 * sc + .4 : 1.4); }
    if (m === 'race') { light(x, Math.min(.995, sg), '170,205,255', 17, w, h, 1); light(x, Math.min(.995, sm), '240,200,255', 19, w, h, 0); }
    else if (m === 'end') { light(x, (t * .16) % 1, '240,200,255', 20, w, h, 0); light(x, (t * .16 + .08) % 1, '170,205,255', 16, w, h, 1); }
    else { light(x, (t * .08) % 1, '190,215,255', h < 60 ? 6 : 17, w, h, 1); light(x, (t * .08 + .88) % 1, '232,190,255', h < 60 ? 6 : 17, w, h, 0); }
  }
  function loop() { if (raf) return; var f = function (n) { var l = document.querySelectorAll('#duO .gh-card canvas,#duO .gh-race canvas'); if (!l.length) { raf = 0; return; } sm += (dm - sm) * .06; sg += (dg - sg) * .06; if (!document.hidden) l.forEach(function (c) { if (c.closest('.gh-ex')) return; inf(c, still ? 0 : n / 1000); }); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }

  var st = document.createElement('style');
  st.textContent = '#duO .gh-card{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:9px 10px;border-radius:20px;border:1px solid #a855f766;background:linear-gradient(100deg,#2a1557,#120a24);flex:none}#duO .gh-card canvas{width:58px;height:34px;flex:none}#duO .gh-card span{flex:1;min-width:0}#duO .gh-card b{display:block;font:600 14.5px/1.25 Inter,system-ui,sans-serif;color:#fff}#duO .gh-card small{display:block;font:400 12.5px/1.3 Inter,system-ui,sans-serif;color:#c9bbe8}#duO .gh-card button{flex:none;min-height:40px;padding:0 16px;border:0;border-radius:99px;color:#fff;font:600 14px Inter,system-ui,sans-serif;background:linear-gradient(90deg,#6d28d9,#a855f7)}#duO .gh-card button:disabled{opacity:.7}' +
    '#duO .gh-race{position:fixed;inset:0;z-index:30;overflow-y:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(120% 46% at 50% 0,#2b1260,#07050d 75%) #07050d;padding:calc(env(safe-area-inset-top) + 14px) 16px calc(env(safe-area-inset-bottom) + 18px);display:flex;flex-direction:column;gap:10px;color:#fff}#duO .gh-top{display:flex;align-items:center;gap:12px;flex:none}#duO .gh-race h2{font:700 28px/1.15 Georgia,serif;text-align:center;margin:0;color:#fff}#duO .gh-p{margin:0;text-align:center;color:#c9bbe8;font:400 15.5px/1.5 Inter,system-ui,sans-serif}#duO .gh-big{width:100%;height:200px;flex:none;display:block}#duO .gh-pick{display:grid;gap:10px;margin:6px 0 auto}#duO .gh-pick button{display:block;text-align:left;padding:14px 16px;border-radius:20px;border:1px solid #4a2f86;background:#160d2b;color:#fff}#duO .gh-pick [aria-pressed=true]{border-color:#c084fc;background:#2a1557;box-shadow:0 0 22px -4px #a855f7}#duO .gh-pick b{display:block;font:600 16px Inter,system-ui,sans-serif}#duO .gh-pick small{color:#c9bbe8;font:400 13.5px/1.4 Inter,system-ui,sans-serif}' +
    '#duO .gh-hero{flex:none}#duO .gh-race .du-hero{height:150px;margin:0}#duO .gh-race .du-o{top:6px;width:86px;height:86px}#duO .gh-race .du-o small{top:92px}#duO .gh-race .du-o u{top:110px}#duO .gh-race .du-beam{left:calc(10% + 90px);right:calc(10% + 90px);top:48px}#duO .gh-race .du-o.gh{opacity:.72;outline:1.5px dashed #cfe2ffaa;outline-offset:4px}' +
    '#duO .gh-track{flex:none;border:1px solid #4a2f86;border-radius:24px;background:radial-gradient(circle at 50% 45%,#2b1260,#0d0719 75%)}#duO .gh-track canvas{display:block;width:100%;height:136px}#duO .gh-gap{text-align:center;font:700 16px/1.3 Inter,system-ui,sans-serif;padding:0 10px 11px;min-height:32px}#duO .gh-gap[data-c]{font:700 30px/1 Georgia,serif}#duO .gh-ex{flex:1 0 auto;display:flex;flex-direction:column;gap:6px;border:1px solid #4a2f86;border-radius:22px;background:#160d2b;padding:13px}#duO .gh-ex>small{color:#d8b4fe;font:600 12.5px Inter,system-ui,sans-serif}#duO .gh-n{font:700 20px/1.2 Georgia,serif}#duO .gh-ex p{margin:0;color:#c9bbe8;font:400 14px Inter,system-ui,sans-serif}#duO .gh-fig{border-radius:16px;overflow:hidden;margin:auto 0}#duO .gh-ex .du-alt{margin:0;white-space:normal}#duO .gh-ex [data-g=set]{margin:auto 0 0;min-height:54px}#duO .gh-race button:disabled{opacity:.55}#duO .gh-end{margin:auto 0;display:grid;gap:12px}';
  document.head.appendChild(st);
  window.ushGhost = { card: card, pct: pct, _get: get, _put: put, pack: pack, unpack: unpack };
})();
