/* ushhh. — couche native (Android / iOS). Ne fait rien sur le site web. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {};
  var platform = C.getPlatform ? C.getPlatform() : '';

  // L'app est installée : pas d'écran « installe l'app ».
  try { localStorage.setItem('ushhhGateOff', '1'); } catch (e) {}
  document.documentElement.classList.add('native', 'native-' + platform);

  function lang() { try { return localStorage.getItem('ushhh.lang') || 'fr'; } catch (e) { return 'fr'; } }
  function state() { try { return JSON.parse(localStorage.getItem('cadence.v1') || '{}'); } catch (e) { return {}; } }

  /* ---------- Barre d'état ---------- */
  try { P.StatusBar && P.StatusBar.setStyle({ style: 'DARK' }); } catch (e) {}

  /* ---------- Bouton retour Android ---------- */
  try {
    P.App && P.App.addListener('backButton', function (ev) {
      var open = document.querySelector('[role="dialog"]:not([hidden]) .x, .ov.on .x, #menuSh:not([hidden]) .x');
      if (open) { open.click(); return; }
      if (ev && ev.canGoBack) history.back(); else P.App.minimizeApp();
    });
  } catch (e) {}

  /* ---------- Petites vibrations ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('button.pri, nav button, nav a, [data-like], .like, [data-proxy="fullGo"]');
    if (!t || !P.Haptics) return;
    try { P.Haptics.impact({ style: 'LIGHT' }); } catch (x) {}
  }, true);

  /* ---------- Scanner de code-barres natif ---------- */
  var bypass = false;
  async function nativeScan() {
    var B = P.BarcodeScanner; if (!B) throw new Error('no plugin');
    if (platform === 'android') {
      var a = await B.isGoogleBarcodeScannerModuleAvailable();
      if (!a.available) { await B.installGoogleBarcodeScannerModule(); }
    } else {
      var p = await B.checkPermissions();
      if (p.camera !== 'granted') { p = await B.requestPermissions(); if (p.camera !== 'granted') throw new Error('perm'); }
    }
    var r = await B.scan({ formats: ['EAN_13', 'EAN_8', 'UPC_A', 'UPC_E'] });
    var c = r && r.barcodes && r.barcodes[0] && (r.barcodes[0].rawValue || r.barcodes[0].displayValue);
    return c || null;
  }
  document.addEventListener('click', function (e) {
    if (bypass) return;
    var t = e.target.closest && e.target.closest('#scGo, #xScGo');
    if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    nativeScan().then(function (code) {
      if (!code) return;
      try { P.Haptics && P.Haptics.notification({ type: 'SUCCESS' }); } catch (x) {}
      if (t.id === 'scGo') {
        var i = document.getElementById('scCode'), f = document.getElementById('scForm');
        if (i && f) { i.value = code; f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
      } else {
        var bx = document.getElementById('xScBox'); if (bx) bx.hidden = false;
        var j = document.getElementById('xScCode'), ok = document.getElementById('xScOk');
        if (j && ok) { j.value = code; ok.click(); }
      }
    }).catch(function () {
      // Si le scanner natif ne marche pas, on garde le scanner de l'app.
      bypass = true; t.click(); bypass = false;
    });
  }, true);


  /* ---------- Abonnement Premium (Apple / Google) ---------- */
  var PID = 'com.ushhh.app.premium.mensuel';
  var PIDY = 'com.ushhh.app.premium.annuel';
  // v234 : 2 niveaux — « ushhh. » (premium.*) et « ushhh. Premium » (plus.*)
  var PIDP = 'com.ushhh.app.plus.mensuel', PIDPY = 'com.ushhh.app.plus.annuel', ALL = [PID, PIDY, PIDP, PIDPY];
  function isPlus(id) { return id === PIDP || id === PIDPY; }
  var IAP = { ready: false, loading: true, active: false, tier: null, price: '9,99 €', priceY: '69,99 €', priceP: '19,99 €', pricePY: '149,99 €', hasY: false, hasP: false, hasPY: false, pid: PID, pidY: PIDY };
  try { var ce = +localStorage.getItem('ushhh.iapExp') || 0; if (ce > Date.now()) { IAP.active = true; IAP.tier = localStorage.getItem('ushhh.iapTier') || 'base'; } } catch (e) {}
  window.ushhhIAP = IAP;
  function iapEmit() { try { window.dispatchEvent(new Event('ushhh-iap')); } catch (e) {} }
  async function iapRefresh() {
    var N = P.NativePurchases; if (!N) return;
    try {
      var r = await N.getPurchases({ productType: 'subs' });
      var now = Date.now(), exp = 0, plus = false;
      IAP.active = (r.purchases || []).filter(function (t) {
        if (ALL.indexOf(t.productIdentifier) < 0) return false;
        var e = t.expirationDate ? new Date(t.expirationDate).getTime() : 0;
        if (e > exp) exp = e;
        if (t.revocationDate) return false;
        if (t.isActive === true || t.subscriptionState === 'subscribed' || t.subscriptionState === 'inGracePeriod' || t.subscriptionState === 'inBillingRetryPeriod') { if (!e) exp = Math.max(exp, now + 864e5); return true; }
        if (!e && t.isActive == null && !t.subscriptionState) { exp = Math.max(exp, now + 864e5); return true; }
        return e > now;
      }).map(function (t) { if (isPlus(t.productIdentifier)) plus = true; return t; }).length > 0;
      IAP.tier = IAP.active ? (plus ? 'plus' : 'base') : null;
      if (!IAP.active) { var bt = +localStorage.getItem('ushhh.iapBuyT') || 0, ce = +localStorage.getItem('ushhh.iapExp') || 0; if (bt && now - bt < 15 * 6e4 && ce > now) { IAP.active = true; exp = ce; IAP.tier = localStorage.getItem('ushhh.iapTier') || 'base'; } }
      try { if (IAP.active) { localStorage.setItem('ushhh.iapExp', String(exp)); localStorage.setItem('ushhh.iapTier', IAP.tier); } else { localStorage.removeItem('ushhh.iapExp'); localStorage.removeItem('ushhh.iapTier'); } } catch (e) {}
    } catch (e) {}
  }
  function iapMark(t) {
    if (!t || (t.productIdentifier && ALL.indexOf(t.productIdentifier) < 0) || t.revocationDate) return false;
    var now = Date.now(), e = t.expirationDate ? new Date(t.expirationDate).getTime() : 0;
    if (!(e > now)) e = now + 15 * 864e5;
    IAP.active = true; if (isPlus(t.productIdentifier) || IAP.tier !== 'plus') IAP.tier = isPlus(t.productIdentifier) ? 'plus' : 'base';
    try { localStorage.setItem('ushhh.iapExp', String(e)); localStorage.setItem('ushhh.iapBuyT', String(now)); localStorage.setItem('ushhh.iapTier', IAP.tier); } catch (x) {}
    return true;
  }
  try { P.NativePurchases && P.NativePurchases.addListener && P.NativePurchases.addListener('transactionUpdated', function (t) { if (iapMark(t)) iapEmit(); }); } catch (e) {}
  async function iapInit() {
    IAP.loading = true;
    try { await iapLoad(); } catch (e) {}
    IAP.loading = false; iapEmit();
  }
  IAP.retry = function () { IAP.loading = true; iapEmit(); return iapInit(); };
  async function iapLoad() {
    var N = P.NativePurchases; if (!N) return;
    try { var s = await N.isBillingSupported(); if (!s || !s.isBillingSupported) return; } catch (e) { return; }
    try {
      var r = await N.getProducts({ productIdentifiers: ALL, productType: 'subs' });
      (r && r.products || []).forEach(function (p) {
        var id = p.identifier || p.productIdentifier;
        /* v512 : 1 = plus d'essai gratuit pour ce compte Apple */
        if (ALL.indexOf(id) >= 0 && p.introEligibility === 1) IAP.trial = false;
        if (id === PID) { IAP.price = p.priceString || IAP.price; IAP.ready = true; }
        if (id === PIDY) { IAP.priceY = p.priceString || IAP.priceY; IAP.hasY = true; IAP.ready = true; }
        if (id === PIDP) { IAP.priceP = p.priceString || IAP.priceP; IAP.hasP = true; IAP.ready = true; }
        if (id === PIDPY) { IAP.pricePY = p.priceString || IAP.pricePY; IAP.hasPY = true; IAP.ready = true; }
      });
    } catch (e) {}
    if (!IAP.ready) return;
    await iapRefresh();
  }
  IAP.buy = async function (plan) {
    var N = P.NativePurchases;
    var id = plan === 'py' && IAP.hasPY ? PIDPY : (plan === 'pm' || plan === 'py') && IAP.hasP ? PIDP : (plan === 'y' && IAP.hasY) ? PIDY : PID;
    var opt = { productIdentifier: id, productType: 'subs', quantity: 1 };
    /* build 7 : l'achat porte l'identifiant du membre (UUID), pour que le serveur relie les notifications Apple au bon compte */
    try { var au = JSON.parse(localStorage.getItem('ushhh.auth') || 'null'); if (au && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(au.uid || '')) opt.appAccountToken = au.uid.toLowerCase(); } catch (x) {}
    var tx = await N.purchaseProduct(opt);
    if (tx && (tx.transactionId || tx.productIdentifier)) iapMark(tx.productIdentifier ? tx : Object.assign({ productIdentifier: id }, tx));
    var want = isPlus(id) ? 'plus' : 'base', done = function () { return IAP.active && (want === 'base' || IAP.tier === 'plus'); };
    for (var k = 0; k < 6 && !done(); k++) { await iapRefresh(); if (!done()) await new Promise(function (r) { setTimeout(r, 2500); }); }
    if (IAP.active) iapRefresh().then(iapEmit);
    iapEmit(); return IAP.active;
  };
  IAP.restore = async function () {
    var N = P.NativePurchases;
    await N.restorePurchases(); await iapRefresh(); iapEmit(); return IAP.active;
  };
  IAP.manage = async function () { var N = P.NativePurchases; if (N && N.manageSubscriptions) await N.manageSubscriptions(); };
  iapInit();
  try { P.App && P.App.addListener('resume', function () { if (IAP.ready) iapRefresh().then(iapEmit); }); } catch (e) {}

  /* ---------- Rappel de séance (notification locale) ---------- */
  var HOURS = { matin: 9, midi: 11, soir: 18, libre: 17 };
  async function scheduleReminder() {
    var N = P.LocalNotifications; if (!N) return;
    var S = state(); if (!S.p || !S.p.plan) return;
    var perm = await N.checkPermissions();
    if (perm.display !== 'granted') {
      var asked = localStorage.getItem('ushhh.nperm');
      if (asked) return;
      localStorage.setItem('ushhh.nperm', '1');
      perm = await N.requestPermissions();
      if (perm.display !== 'granted') return;
    }
    var h = HOURS[S.p.hs] != null ? HOURS[S.p.hs] : 17;
    var es = lang() === 'es';
    try { await N.cancel({ notifications: [{ id: 101 }] }); } catch (x) {}
    await N.schedule({ notifications: [{
      id: 101,
      title: 'ushhh.',
      body: es ? 'Tu sesión de hoy te espera. Sin ruido, solo hazla.' : lang() === 'en' ? 'Today’s workout is waiting. No noise, just do it.' : 'Ta séance du jour t’attend. Sans bruit, fais-la.',
      schedule: { on: { hour: h, minute: 0 }, allowWhileIdle: true }
    }] });
  }
  setTimeout(function () { scheduleReminder().catch(function () {}); }, 20000);
  try { P.App && P.App.addListener('resume', function () { scheduleReminder().catch(function () {}); }); } catch (e) {}
  try { P.LocalNotifications && P.LocalNotifications.addListener('localNotificationActionPerformed', function () { location.hash = 'sport'; }); } catch (e) {}
})();
