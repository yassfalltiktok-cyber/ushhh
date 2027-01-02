/* v532 — Zaïra, écran principal (#zaira). Réservé à la fondatrice tant que l'étape 5 n'est pas validée.
   Même infini et mêmes dessins que l'écran de conversation (moteur « v403 » + js/dessins.js). */
(function(){
const T=(f,e,s)=>{const L=window.USH_LANG;return L==='en'?e:L==='es'?s:f},E=()=>window.__dzE(),$=q=>V.querySelector(q);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nf=(n,d)=>{const s=(+n).toFixed(d==null?1:d).replace(/\.0+$/,'');return window.USH_LANG==='en'?s:s.replace('.',',')};
let V=null,on=false,tm=[],dit0=0,etat='';
const later=(ms,f)=>{const t=setTimeout(f,ms);tm.push(t);return t},stop=()=>{tm.forEach(clearTimeout);tm=[]};
const ici=()=>on&&location.hash==='#zaira';
const BLOC=['#lg','#soon','#sexPick','#lkO','#lockM','#ioO','#intro','#introAsk','#wel','#ug','#splash','#sg','#dtO','#ebO','#zwO'];
const bloque=()=>document.hidden||document.body.classList.contains('ioon')||BLOC.some(q=>{const e=document.querySelector(q);if(!e||e.hidden)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>.05});
/* ---- voix enregistrée, avec émotion : seulement quand la phrase est vraie, et en français pour l'instant ---- */
function voix(f,apres){const fin=()=>{apres&&apres();apres=null};if(window.ushZAcc&&window.ushZAcc()==='silence')return fin();if((window.USH_LANG||'fr')!=='fr')return fin();
 try{const a=window._zAu||(window._zAu=new Audio());a.onended=fin;a.src='son/zaira/'+f+'-fr.mp3';window._zGA=a;a.play().catch(()=>{window._zGA=null;fin()})}catch(_){fin()}}
const taire=()=>{try{const a=window._zGA;if(a&&!a.paused){a.onended=null;a.pause()}}catch(_){}};
/* ---- écran ---- */
const MIC='<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#170626" stroke-width="2.1" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function monte(){if(V)return;V=document.createElement('section');V.className='v';V.id='v-zaira';V.dataset.noi18n='1';
 V.innerHTML=`<div class="zh"><div class="eb-orbw" data-d="2"></div><div class="zh-b"><div class="zh-n">Zaïra</div><div class="zh-t" aria-live="polite"></div><div class="zh-c"></div><button type="button" class="zh-m" data-echonav="1" data-zmic="1" aria-label="${T('Parler à Zaïra','Talk to Zaïra','Hablar con Zaïra')}">${MIC}</button></div></div>`;
 document.querySelector('main').appendChild(V);
 $('.zh-c').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.z==='oui'){taire();stop();location.hash='aujourdhui'}
  else if(d.z==='non'){taire();dismoi(T('Dis-moi.','Tell me.','Dime.'))}
  else if(d.q)reponse(d.q);
  else if(d.go){taire();fin();location.hash=d.go}});}
function mesure(){if(!V)return;const h=document.querySelector('body>header'),n=document.querySelector('nav.tabs');const a=h?Math.max(0,h.getBoundingClientRect().bottom):0,r=n?n.getBoundingClientRect():null,b=r&&r.top>innerHeight*.5?innerHeight-r.top:0;V.style.setProperty('--zt',Math.round(a)+'px');V.style.setProperty('--zb',Math.round(b)+'px');if(window.ushZD)window.ushZD.max=Math.round((innerHeight-a-b)*.64)}
const texte=(a,b)=>{$('.zh-t').innerHTML=a||b?`<b>${esc(a)}</b>${b?`<span>${esc(b)}</span>`:''}`:''};
const boutons=(h,l)=>{const c=$('.zh-c');c.className='zh-c'+(l?' l':'');c.innerHTML=h;c.scrollLeft=0};
const QS=()=>[['progres',T('Mes progrès','My progress','Mi progreso')],['eau',T('J’ai bu 2 verres','I drank 2 glasses','Bebí 2 vasos')],['semaine',T('Ma semaine','My week','Mi semana')],['coeur',T('Motive-moi','Motivate me','Motívame')]];
function dismoi(a){fin();etat='dismoi';texte(a||T('Dis-moi.','Tell me.','Dime.'),T('Je suis là si tu as besoin.','I’m here if you need me.','Estoy aquí si me necesitas.'));
 boutons(`<button type="button" data-z="oui">${T('Ma journée','My day','Mi día')}</button>`+QS().map(q=>`<button type="button" data-q="${q[0]}">${q[1]}</button>`).join(''),1)}
function fin(){try{if(window.ushDessin&&window.ushDessin.cur())window.ushDessin.fin()}catch(_){}V&&V.classList.remove('rep')}
function pose(t,s,b,go){texte(t,s);V.classList.add('rep');boutons((b?`<button type="button" class="p" data-go="${go}">${b}</button>`:'')+`<button type="button" data-z="non">${T('Merci','Thanks','Gracias')}</button>`)}
/* ---- réponses dessinées, avec les vrais chiffres ---- */
function reponse(k){taire();stop();fin();etat='rep';boutons('');texte('','');const x=E(),S=x.S,D=f=>window.ushDessin({forme:f});
 if(k==='progres'){const w=S.sample?[]:[...(S.w||[])].sort((a,b)=>a[0]<b[0]?-1:1).slice(-14),dt=d=>new Date(d+'T12:00:00').toLocaleDateString(T('fr-FR','en-GB','es-ES'),{day:'numeric',month:'long'});
  if(w.length<2)return pose(w.length?T('Une seule pesée pour l’instant.','Only one weigh-in so far.','Solo un pesaje por ahora.'):T('Pas encore de pesée.','No weigh-in yet.','Todavía no hay pesajes.'),T('Il m’en faut deux pour tracer ta courbe.','I need two to draw your curve.','Necesito dos para dibujar tu curva.'),T('Noter mon poids','Log my weight','Anotar mi peso'),'progres');
  D('courbe');const a=+w[0][1],z=+w[w.length-1][1],e=Math.round((z-a)*10)/10,q=dt(w[0][0]);
  later(2300,()=>{pose(nf(z)+' kg.',e===0?T('Stable depuis le '+q+'.','Steady since '+q+'.','Estable desde el '+q+'.'):T(nf(Math.abs(e))+' kg de '+(e<0?'moins':'plus')+' depuis le '+q+'.',nf(Math.abs(e))+' kg '+(e<0?'less':'more')+' since '+q+'.',nf(Math.abs(e))+' kg '+(e<0?'menos':'más')+' desde el '+q+'.'),T('Voir en détail','See details','Ver en detalle'),'progres');if(e<0&&+S.p.cible<a)voix('r0')})}
 else if(k==='eau'){const m0=+S.water[x.TODAY]||0;x.water(500);window.ushDessin({forme:'verres',nombre:2});let g=0;try{g=x.calc().water}catch(_){}
  later(2600,()=>{voix('r1');pose(T('C’est noté, deux verres.','Noted, two glasses.','Anotado, dos vasos.'),T('Tu n’as rien à cocher.','Nothing to tick.','No tienes que marcar nada.'),T('Voir mon eau','See my water','Ver mi agua'),'diete')})}
 else if(k==='semaine'){const r=D('semaine'),m=/, (\d+) séance\(s\) faite\(s\) sur (\d+)/.exec(r)||[0,0,0],f=+m[1],p=+m[2],au=/aujourd’hui (repos|séance faite|séance à faire)/.exec(r),A=au&&au[1];
  later(1900,()=>pose(T(f+(f>1?' séances faites':' séance faite')+' sur '+p+'.',f+' of '+p+' workouts done.',f+' de '+p+' sesiones hechas.'),A==='repos'?T('Aujourd’hui, c’est repos.','Today is a rest day.','Hoy toca descanso.'):A==='séance faite'?T('Celle d’aujourd’hui est faite.','Today’s is done.','La de hoy está hecha.'):T('Celle d’aujourd’hui t’attend.','Today’s is waiting for you.','La de hoy te espera.'),T('Voir ma séance','See my workout','Ver mi sesión'),'sport'))}
 else if(k==='coeur'){D('coeur');later(900,()=>{voix('r3');pose(T('Mets juste tes baskets.','Just put your trainers on.','Ponte solo las zapatillas.'),T('Cinq minutes. Après, c’est toi qui décides.','Five minutes. Then it’s up to you.','Cinco minutos. Después decides tú.'),T('Je fais 5 minutes','I’ll do 5 minutes','Hago 5 minutos'),'sport')})}}
/* ---- arrivée : les étoiles, puis son petit mot, puis la question une fois par demi-journée ---- */
function arrive(){if(!ici())return;stop();mesure();fin();etat='arrive';texte('','');boutons('');let n=0;
 const go=()=>{if(!ici())return;if(bloque()){if(++n<2400)later(250,go);return}mesure();const now=Date.now(),premier=!V.dataset.vu;V.dataset.vu='1';
  later(premier?2700:250,()=>{if(!ici()||bloque()){return arrive()}let t='';
   if(Date.now()-dit0>20000){dit0=Date.now();try{const l=localStorage.getItem('ushhh.zLast');if(window._zL0===undefined)window._zL0=l?+l:0;const S=E().S,p=Object.assign({},S.p||{});if(p.prenomDit)p.prenom=p.prenomDit;window._zId='';const r=window.ushZGreet(p,window.USH_LANG==='en'?'en':window.USH_LANG==='es'?'es':'fr');t=window._zTxt||r||'';if(p.prenomDit)t=t.split(p.prenomDit).join(S.p.prenom)}catch(_){}}
   const id=String(window._zId||'');window._zId='';
   if(/^[jbl]/.test(id)){etat='question';texte(t,'');let fait=0;const q=()=>{if(fait||!ici())return;fait=1;texte(t,T('Veux-tu savoir ce qu’il te reste à faire aujourd’hui ?','Want to know what’s left to do today?','¿Quieres saber qué te queda por hacer hoy?'));boutons(`<button type="button" class="p" data-z="oui">${T('Oui, montre-moi','Yes, show me','Sí, enséñame')}</button><button type="button" data-z="non">${T('Plus tard','Later','Más tarde')}</button>`);voix('question')};
    const a=window._zGA;if(a&&!a.paused&&!a.ended){a.onended=()=>{a.onended=null;later(200,q)};later(4500,q)}else later(1100,q)}
   else dismoi(t)})};go()}
function change(){const z=ici();document.body.classList.toggle('zhOn',z);const c=document.querySelector('nav.tabs a[data-echonav]');if(c&&on){if(z)c.setAttribute('aria-current','page');else c.removeAttribute('aria-current')}
 if(z)arrive();else{stop();taire();if(V)fin();if(on)aide()}}
function aide(){try{if(!on||localStorage.getItem('ushhh.zAide')||!V||!V.dataset.vu)return;const c=document.querySelector('nav.tabs a[data-echonav]');if(!c||!c.getBoundingClientRect().width)return;localStorage.setItem('ushhh.zAide','1');const d=document.createElement('div');d.className='zh-aide';d.textContent=T('Touche-moi pour revenir','Tap me to come back','Tócame para volver');document.body.appendChild(d);setTimeout(()=>d.remove(),5200)}catch(_){}}
/* la bulle du milieu : ramène à Zaïra ; chez elle, elle ferme le dessin. Le micro, lui, ouvre la conversation. */
window.ushZhNav=n=>{if(!on||n.dataset.zmic)return false;const o=document.getElementById('ebO');if(o)return false;if(ici()){taire();dismoi()}else location.hash='zaira';return true};
window.ushZhOn=()=>on;
function active(){if(on)return;on=true;try{localStorage.setItem('ushhh.zh','1')}catch(_){}const x=E();monte();if(!x.VIEWS.includes('zaira'))x.VIEWS.push('zaira');
 const h=location.hash,H=window._ushHS||[];window.ushHome&&window.ushHome('#zaira');
 if(x.S&&x.S.bdone&&H.length<2&&(!h||h==='#'||h==='#today'||h==='#aujourdhui'||h==='#zaira')){if(h!=='#zaira')history.replaceState(null,'','#zaira');x.route()}
 addEventListener('hashchange',()=>setTimeout(change,0));addEventListener('resize',()=>ici()&&mesure());setInterval(()=>{if(ici())mesure()},1500);change();
 /* retour d'une conversation : on la retrouve, sans nouveau bonjour */
 let eb=false;setInterval(()=>{const o=!!document.getElementById('ebO');if(eb&&!o&&ici()){window._zL0=undefined;dit0=Date.now();dismoi()}if(!eb&&o){stop();if(V)fin()}eb=o},300);
 window.ushDzFin=()=>{if(ici()&&etat==='rep'&&!document.getElementById('ebO'))dismoi()}}
function voit(n){let ok=false;try{ok=!!(window.__dzE&&window.ushDzOn&&window.ushDzOn()&&E().S.bdone)}catch(_){}if(ok)return active();if(n<60)setTimeout(()=>voit(n+1),n<8?120:500);else try{localStorage.removeItem('ushhh.zh')}catch(_){}}
voit(0);
})();
