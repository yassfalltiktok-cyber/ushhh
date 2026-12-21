const CACHE='ushhh-v125';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('.html'))){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(u.host))){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}return res}).catch(()=>m)));
});

var COACH_L=["Personne n’a besoin de savoir. Toi, tu sais.","Fais-le pour la personne que tu seras dans 3 mois.","Pas besoin de motivation. Juste d’être là.","Une séance faite à moitié vaut plus qu’une séance rêvée.","Tu n’as rien à prouver. Tu as tout à construire.","Le calme, c’est aussi une force.","Aujourd’hui, on avance. Même un peu.","Ton corps entend tout ce que tu te dis. Parle-lui bien.","La discipline, c’est se choisir tous les jours.","Tu n’es pas en retard. Tu es en route.","Bois ton eau, fais ta séance, garde le silence.","Les résultats arrivent en silence, puis d’un coup.","Peu d’énergie ? Version courte. Mais tu la fais.","Tu as déjà fait le plus dur : recommencer.","Moins tu en dis, plus tu avances.","Ce que tu fais en privé finit par se voir.","Une bonne journée commence par une promesse tenue à toi-même.","Ton seul objectif aujourd’hui : faire mieux qu’hier.","Respire. Tu as le temps, et tu as la force.","Le progrès ne fait pas de bruit.","Tu mérites l’effort que tu fournis.","Petit à petit, tu deviens qui tu voulais être.","Pas de perfection. Juste de la constance.","Tu peux être douce avec toi et exigeante à la fois.","Ta séance t’attend. Toi, dans 3 mois, tu te remercies déjà.","Chaque répétition compte, même celle que personne ne voit.","Le meilleur moment pour commencer, c’est maintenant.","Prends soin de ton énergie : elle est précieuse.","Tu es plus fort·e que ton excuse du jour.","Travaille en silence. Laisse parler tes résultats."];
function coachLine(){const d=new Date(),s=new Date(d.getFullYear(),0,0),n=Math.floor((d-s)/864e5);return COACH_L[n%COACH_L.length]}
self.addEventListener('push',e=>{let body=coachLine();try{const t=e.data&&e.data.text();if(t)body=t}catch(_){}e.waitUntil(self.registration.showNotification('ushhh.',{body,icon:'icon-192.png',badge:'icon-192.png',tag:'ushhh-matin',data:{url:'./#aujourdhui'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate&&c.navigate(u);return c.focus()}}return self.clients.openWindow(u)}))});
