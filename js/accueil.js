/* v534 — Zaïra, écran principal (#zaira). Réservé à la fondatrice tant que l'étape 5 n'est pas validée.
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
 V.innerHTML=`<div class="zh"><div class="eb-orbw" data-d="2"></div><div class="zh-b"><div class="zh-n">Zaïra</div><div class="zh-t" aria-live="polite"></div><div class="zh-l"></div><div class="zh-c"></div><button type="button" class="zh-m" data-echonav="1" data-zmic="1" aria-label="${T('Parler à Zaïra','Talk to Zaïra','Hablar con Zaïra')}">${MIC}</button></div><div class="zh-f"></div><button type="button" class="zh-x" aria-label="${T('Retour','Back','Volver')}">‹</button></div>`;
 document.querySelector('main').appendChild(V);
 $('.zh-c').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.z==='oui')jour()
  else if(d.z==='reponds')dicte()
  else if(d.z==='fil'){const o=ebo();V.classList.remove('rpe');if(o)o.classList.remove('zd');else dismoi()}
  else if(d.z==='suite')jour('',PG+1)
  else if(d.ask)demande(d.ask)
  else if(d.z==='non'){taire();dismoi(T('Dis-moi.','Tell me.','Dime.'));if(!auto)later(900,ecoute)}
  else if(d.q)reponse(d.q);
  else if(d.go){taire();fin();location.hash=d.go}});
 $('.zh-x').addEventListener('click',()=>{if(V.classList.contains('fiche'))fermeFiche();else{V.classList.remove('jour');dismoi()}});
 $('.zh-l').addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(!k)return;const c=CARTES[+k.dataset.k];if(!c)return;if(e.target.closest('.ck'))coche(c);else ouvreCarte(c)});
 $('.zh-f').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!FI)return;const a=b.dataset.a;if(a==='fait'){const c=FI;fermeFiche();if(!c.fait)coche(c);else jour()}else if(a==='autre'){changePlat(FI)}else if(a==='go'){taire();V.classList.remove('fiche');try{window.ushBackSes(true)}catch(_){location.hash='sport'}}else if(a==='prog'){location.hash='sport'}})}
function mesure(){if(!V)return;const h=document.querySelector('body>header'),n=document.querySelector('nav.tabs');const a=h?Math.max(0,h.getBoundingClientRect().bottom):0,r=n?n.getBoundingClientRect():null,b=r&&r.top>innerHeight*.5?innerHeight-r.top:0;const R=document.documentElement.style;R.setProperty('--zt',Math.round(a)+'px');R.setProperty('--zb',Math.round(b)+'px');if(window.ushZD)window.ushZD.max=Math.round((innerHeight-a-b)*.64)}
const texte=(a,b)=>{$('.zh-t').innerHTML=a||b?`<b>${esc(a)}</b>${b?`<span>${esc(b)}</span>`:''}`:''};
const boutons=(h,l)=>{const c=$('.zh-c');c.className='zh-c'+(l?' l':'');c.innerHTML=h;c.scrollLeft=0};
const QS=()=>[['z','oui',T('Ma journée','My day','Mi día')],['q','repas',T('Je mange quoi ?','What do I eat?','¿Qué como?')],['ask',T('Organise ma semaine.','Organise my week.','Organiza mi semana.'),T('Organise ma semaine','Organise my week','Organiza mi semana')],['q','semaine',T('Mes séances','My workouts','Mis sesiones')],['q','eau',T('J’ai bu 2 verres','I drank 2 glasses','Bebí 2 vasos')],['q','progres',T('Mes progrès','My progress','Mi progreso')],['ask',T('Fais-moi un tableau de ma journée, avec ma séance, mes repas et mon eau.','Make me a table of my day, with my workout, meals and water.','Hazme una tabla de mi día, con mi sesión, mis comidas y mi agua.'),T('Fais-moi un tableau','Make me a table','Hazme una tabla')],['q','coeur',T('Motive-moi','Motivate me','Motívame')],['q','souffle',T('Je suis sous pression','I’m stressed','Estoy bajo presión')],['ask',T('Montre-moi un squat.','Show me a squat.','Enséñame una sentadilla.'),T('Montre-moi un squat','Show me a squat','Enséñame una sentadilla')]];
function dismoi(a){fin();V.classList.remove('jour','fiche','rpe','dic');etat='dismoi';texte(a||T('Dis-moi.','Tell me.','Dime.'),T('Parle-moi, ou touche une idée.','Talk to me, or tap an idea.','Háblame, o toca una idea.'));
 boutons(QS().map(q=>`<button type="button" data-${q[0]}="${esc(q[1])}">${q[2]}</button>`).join(''),1)}
/* demande qui a besoin de son cerveau : la conversation s'ouvre et la question part toute seule */
function demande(t){if(sansVoix()&&(!ebo()||ebo().classList.contains('zd')))return envoie(t);const B=conv();if(B){parle();fin();V.classList.remove('jour','fiche');const y=ebo().querySelector('.eb-you');if(y)y.textContent=t;try{B.conv.sendUserMessage(t)}catch(_){}return}taire();stop();fin();window._zAsk=t;setTimeout(()=>{if(!document.getElementById('ebO'))window._zAsk=''},9000);$('.zh-m').click()}
/* ---- Ta journée : trois cartes au plus, vraies données, la plus urgente d'abord ---- */
let CARTES=[],FI=null;
const mn=h=>{const m=/^(\d{1,2})[:h](\d{2})?/.exec(String(h||''));return m?+m[1]*60+(+m[2]||0):null},hh=h=>{const m=mn(h);if(m==null)return'';const a=Math.floor(m/60),b=m%60;return window.USH_LANG==='fr'||!window.USH_LANG?a+' h'+(b?' '+String(b).padStart(2,'0'):''):a+':'+String(b).padStart(2,'0')};
const ICO={rdv:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',due:'<path d="M17 7a6.500 6.500 0 1 0 0 10M4 10.500h9M4 13.500h8"/>'};
function repas(mi){const x=E(),P=x.PLANS[x.S.p.plan],m=P.m[mi],M=x.buildMeal(x.TODAY,mi,m,x.adjusted(x.TODAY));let R=null;try{R=x.recipe(M,m)}catch(_){}return{m,M,R}}
function liste(){const x=E(),S=x.S,L=[],n=new Date(),now=n.getHours()*60+n.getMinutes(),D=window.ushDay(x.TODAY);
 D.meals.forEach(m=>{const t=mn(m.h);if(!m.dish&&!m.k)return;L.push({k:'repas',mi:m.mi,t,fait:m.eaten,titre:m.dish||m.n,sous:m.n+', '+hh(m.h)+(m.k?' · '+m.k+' kcal':''),vieux:now-t>240})});
 if(D.sess&&!D.sess.rest&&!D.sess.none){const f=!!x.didMain(x.TODAY);L.push({k:'sport',t:mn(D.sess.h),fait:f,titre:D.sess.t,sous:D.sess.min+' min, '+hh(D.sess.h),s:D.sess.s})}
 try{(window.ushAgendaToday?window.ushAgendaToday():[]).forEach(a=>{const f=!!(window.ushAgIsDone&&window.ushAgIsDone(a.id,x.TODAY)),t=mn(a.time);L.push({k:'rdv',id:a.id,t:t==null?540:t,fait:f,titre:a.t,sous:a.time?T('Aujourd’hui, ','Today, ','Hoy, ')+hh(a.time):T('Aujourd’hui','Today','Hoy'),vieux:t!=null&&now-t>120})})}catch(_){}
 try{(window.ushQGDues?window.ushQGDues(2):[]).forEach(d=>L.push({k:'due',id:d.id,t:now+30+d.dans*600,fait:false,titre:d.label,sous:d.dans===0?T('À payer aujourd’hui','Due today','Vence hoy'):d.dans===1?T('À payer demain','Due tomorrow','Vence mañana'):T('À payer dans 2 jours','Due in 2 days','Vence en 2 días')}))}catch(_){}
 return L}
const reste=()=>{try{return liste().filter(c=>!c.fait&&!c.vieux).sort((a,b)=>a.t-b.t)}catch(_){return[]}};
const CK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#170626" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function photo(c){if(c.k==='repas'){try{const R=repas(c.mi).R;if(R&&R.img)return 'img/ex/plat_'+R.img+'.jpg'}catch(_){}}return c.k==='sport'?'img/bouger.jpg':''}
function peint(){$('.zh-l').innerHTML=CARTES.map((c,i)=>{const p=photo(c);return`<div class="zk${c.fait?' ok':''}" data-k="${i}" style="--i:${i}"><button type="button" class="o">${p?`<img src="${p}" alt="">`:`<span class="ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[c.k]||ICO.rdv}</svg></span>`}<span><b>${esc(c.titre)}</b><small>${esc(c.sous)}</small></span></button>${c.k==='due'?'<span class="go" aria-hidden="true">›</span>':`<button type="button" class="ck" aria-pressed="${!!c.fait}" aria-label="${esc(T('Valider ','Tick ','Marcar ')+c.titre)}">${CK}</button>`}</div>`}).join('')}
let PG=0;
function jour(dit,pg){PG=pg||0;taire();stop();fin();etat='jour';V.classList.remove('fiche','rpe','dic');V.classList.add('jour');const R=reste();if(PG*3>=R.length)PG=0;CARTES=R.slice(PG*3,PG*3+3);const n=CARTES.length,p=R.length-PG*3-n;
 texte(dit||(!n?T('Tout est fait pour aujourd’hui.','All done for today.','Todo hecho por hoy.'):n===1?T('Il te reste une chose.','One thing left.','Te queda una cosa.'):T('Voilà ta suite.','Here’s what’s next.','Esto es lo que sigue.')),!n?T('Bravo, profite.','Well done, enjoy.','Bien hecho, disfruta.'):p>0?T('Et encore '+p+' après.','And '+p+' more after that.','Y '+p+' más después.'):'');
 peint();boutons(p>0||PG?`<button type="button" data-z="suite">${p>0?T('Voir la suite','See the rest','Ver el resto'):T('Revenir au début','Back to the start','Volver al principio')}</button>`:'');pastille();if(!auto)later(900,ecoute)}
function coche(c){if(c.k==='due')return ouvreCarte(c);const x=E(),on=!c.fait;let g='';
 if(c.k==='repas'){if(on){try{g=Math.round(repas(c.mi).M.t.P)}catch(_){}window.ushEat(c.mi,'')}else window.ushCoachApply([{type:'decocher',cible:'repas',mi:c.mi}])}
 else if(c.k==='sport')window.ushCoachApply([on?{type:'session'}:{type:'decocher',cible:'seance'}]);
 else if(c.k==='rdv')window.ushAgDone(c.id,x.TODAY,on);
 try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}
 try{const B=conv();B&&B.conv.sendContextualUpdate('La personne vient de '+(on?'cocher':'décocher')+' elle-même à l’écran : '+c.titre+'. Déjà enregistré, ne le refais pas.')}catch(_){}
 c.fait=c.k==='sport'?!!x.didMain(x.TODAY):on;if(!V.classList.contains('jour'))jour();peint();pastille();
 texte(!on?T('C’est décoché.','Unticked.','Desmarcado.'):c.k==='repas'&&g?T('C’est noté, '+g+'\u00a0g de protéines.','Noted, '+g+'\u00a0g of protein.','Anotado, '+g+'\u00a0g de proteínas.'):c.k==='sport'?T('Séance faite, bravo.','Workout done, well done.','Sesión hecha, bien.'):T('C’est noté.','Noted.','Anotado.'),'');stop();if(on)later(1900,()=>{if(etat==='jour'&&!V.classList.contains('fiche'))jour()})}
function ouvreCarte(c){if(c.k==='rdv'){window.ushAgenda&&window.ushAgenda();return}if(c.k==='due'){window.ushQG&&window.ushQG();return}fiche(c)}
function fiche(c){stop();FI=c;const F=$('.zh-f');let h='';
 if(c.k==='repas'){const{m,M,R}=repas(c.mi),t=M.t||{},liq=/^(amandeb|lait|cococ|cafe)$/;h=`<div class="im" style="background-image:url(${R&&R.img?'img/ex/plat_'+R.img+'.jpg':'img/bouger.jpg'})"></div><div class="co"><p class="e">${esc(c.sous.split(' · ')[0])}</p><h2>${esc(M.dish&&M.dish.n||c.titre)}</h2><div class="q"><span>${Math.round(t.k)} kcal</span><span>${Math.round(t.P)} g ${T('protéines','protein','proteínas')}</span><span>${Math.round(t.G)} g ${T('glucides','carbs','hidratos')}</span><span>${Math.round(t.L)} g ${T('lipides','fat','grasas')}</span></div><h3>${T('Il te faut','You need','Necesitas')}</h3><p class="ig">${M.its.map(x=>x.g+(liq.test(x.f.id)?' ml ':' g ')+esc(x.f.n.charAt(0).toLowerCase()+x.f.n.slice(1))).join(', ')}.</p>${R&&R.st&&R.st.length?`<h3>${T('La recette','The recipe','La receta')}${R.t?' · '+R.t+' min':''}</h3><ol>${R.st.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}</div><div class="ba"><button type="button" class="p" data-a="fait">${c.fait?T('Déjà mangé','Already eaten','Ya comido'):T('Je l’ai mangé','I ate it','Me lo comí')}</button>${M.dish?`<button type="button" data-a="autre">${T('Changer de plat','Another dish','Otro plato')}</button>`:''}</div>`}
 else h=`<div class="im" style="background-image:url(img/bouger.jpg)"></div><div class="co"><p class="e">${T('Ta séance du jour','Your workout today','Tu sesión de hoy')}</p><h2>${esc(c.titre)}</h2><div class="q"><span>${esc(c.sous)}</span></div><p class="ig">${esc(c.s||'')}</p></div><div class="ba"><button type="button" class="p" data-a="go">${T('Commencer','Start','Empezar')}</button><button type="button" data-a="prog">${T('Voir le programme','See the plan','Ver el programa')}</button></div>`;
 F.innerHTML=h;V.classList.add('fiche');const co=F.querySelector('.co');if(co)co.scrollTop=0;try{window.ushI18n&&window.ushI18n(F)}catch(_){}}
function fermeFiche(){V.classList.remove('fiche');const c=FI;FI=null;if(V.classList.contains('jour')){const R=reste();CARTES=CARTES.map(x=>x.k==='repas'?Object.assign(x,(R.find(y=>y.k==='repas'&&y.mi===x.mi)||{})):x);peint()}else dismoi()}
function changePlat(c){const x=E(),M=repas(c.mi).M,k=M.key+'|D';x.S.swap[k]=(x.S.swap[k]||0)+1;x.save();try{x.renderDiet()}catch(_){}const n=window.ushDay(x.TODAY).meals.find(m=>m.mi===c.mi);if(n){c.titre=n.dish||n.n;c.sous=n.n+', '+hh(n.h)+(n.k?' · '+n.k+' kcal':'')}fiche(c)}
/* le chiffre sur la bulle */
function pastille(){const a=document.querySelector('nav.tabs a[data-echonav]');if(!a)return;let b=a.querySelector('.zh-bd');const n=on?Math.min(9,reste().length):0;if(!n){b&&b.remove();return}if(!b){b=document.createElement('em');b.className='zh-bd';b.style.fontStyle='normal';a.appendChild(b)}if(b.textContent!==String(n))b.textContent=n}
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
 else if(k==='semaine'){const r=D('semaine')||'',m=/, (\d+) séance\(s\) faite\(s\) sur (\d+)/.exec(r)||[0,0,0],f=+m[1],p=+m[2],au=/aujourd’hui (repos|séance faite|séance à faire)/.exec(r),A=au&&au[1];
  later(1900,()=>pose(T(f+(f>1?' séances faites':' séance faite')+' sur '+p+'.',f+' of '+p+' workouts done.',f+' de '+p+' sesiones hechas.'),A==='repos'?T('Aujourd’hui, c’est repos.','Today is a rest day.','Hoy toca descanso.'):A==='séance faite'?T('Celle d’aujourd’hui est faite.','Today’s is done.','La de hoy está hecha.'):T('Celle d’aujourd’hui t’attend.','Today’s is waiting for you.','La de hoy te espera.'),T('Voir ma séance','See my workout','Ver mi sesión'),'sport'))}
 else if(k==='repas'){const c=reste().find(c=>c.k==='repas')||liste().filter(c=>c.k==='repas').pop();if(!c)return dismoi(T('Pas de repas prévu.','No meal planned.','No hay comida prevista.'));fiche(c)}
 else if(k==='souffle'){D('souffle');pose(T('On ralentit ensemble.','Let’s slow down together.','Vamos más despacio, juntas.').replace('juntas',S.p.sexe==='H'?'los dos':'juntas'),T('Inspire quand le cercle grandit, souffle quand il se referme.','Breathe in as it grows, out as it shrinks.','Inspira cuando crece, suelta cuando se cierra.'))}
 else if(k==='coeur'){D('coeur');later(900,()=>{voix('r3');pose(T('Mets juste tes baskets.','Just put your trainers on.','Ponte solo las zapatillas.'),T('Cinq minutes. Après, c’est toi qui décides.','Five minutes. Then it’s up to you.','Cinco minutos. Después decides tú.'),T('Je fais 5 minutes','I’ll do 5 minutes','Hago 5 minutos'),'sport')})}}
/* ---- arrivée : les étoiles, puis son petit mot, puis la question une fois par demi-journée ---- */
function arrive(){if(!ici()||DI)return;stop();mesure();fin();V.classList.remove('jour','fiche');etat='arrive';texte('','');boutons('');let n=0;
 const go=()=>{if(!ici())return;if(bloque()){if(++n<2400)later(250,go);return}mesure();const now=Date.now(),premier=!V.dataset.vu;V.dataset.vu='1';
  later(premier?2700:250,()=>{if(DI||etat==='ecrit')return;if(!ici()||bloque()){return arrive()}let t='';
   if(Date.now()-dit0>20000){dit0=Date.now();try{const l=localStorage.getItem('ushhh.zLast');if(window._zL0===undefined)window._zL0=l?+l:0;const S=E().S,p=Object.assign({},S.p||{});if(p.prenomDit)p.prenom=p.prenomDit;window._zId='';const r=window.ushZGreet(p,window.USH_LANG==='en'?'en':window.USH_LANG==='es'?'es':'fr');t=window._zTxt||r||'';if(p.prenomDit)t=t.split(p.prenomDit).join(S.p.prenom)}catch(_){}}
   const id=String(window._zId||'');window._zId='';
   if(/^[jbl]/.test(id)){etat='question';texte(t,'');let fait=0;const q=()=>{if(fait||!ici()||document.getElementById('ebO'))return;fait=1;texte(t,T('Veux-tu savoir ce qu’il te reste à faire aujourd’hui ?','Want to know what’s left to do today?','¿Quieres saber qué te queda por hacer hoy?'));boutons(`<button type="button" class="p" data-z="oui">${T('Oui, montre-moi','Yes, show me','Sí, enséñame')}</button><button type="button" data-z="non">${T('Plus tard','Later','Más tarde')}</button>`);voix('question',()=>later(250,ecoute))};
    const a=window._zGA;if(a&&!a.paused&&!a.ended){a.onended=()=>{a.onended=null;later(200,q)};later(4500,q)}else later(1100,q)}
   else{dismoi(t);const a=window._zGA;if(a&&!a.paused&&!a.ended)a.addEventListener('ended',()=>later(250,ecoute),{once:true});else later(900,ecoute)}})};go()}
function change(){const z=ici();document.body.classList.toggle('zhOn',z);const c=document.querySelector('nav.tabs a[data-echonav]');if(c&&on){if(z)c.setAttribute('aria-current','page');else c.removeAttribute('aria-current')}
 if(z)arrive();else{stop();taire();if(V)fin();if(on)aide()}}
function aide(){try{if(!on||ebo()||localStorage.getItem('ushhh.zAide')||!V||!V.dataset.vu)return;const c=document.querySelector('nav.tabs a[data-echonav]');if(!c||!c.getBoundingClientRect().width)return;localStorage.setItem('ushhh.zAide','1');const d=document.createElement('div');d.className='zh-aide';d.textContent=T('Touche-moi, je t’écoute','Tap me, I’m listening','Tócame, te escucho');document.body.appendChild(d);setTimeout(()=>d.remove(),5200)}catch(_){}}
/* la bulle du milieu : Zaïra parle tout de suite, sans toucher le micro ; quand on raccroche, on est chez elle */
window.ushZhNav=n=>{if(!on)return false;const o=ebo(),mic=n.dataset.zmic;
 if(DI){finDicte(true);return true}
 if(o&&o.classList.contains('zd')){if(!ici())location.hash='zaira';setTimeout(()=>dicte(),ici()?0:450);return true}
 if(!o&&sansVoix()){if(!ici())location.hash='zaira';setTimeout(()=>dicte(),ici()?0:450);return true}
 if(o){const m=document.querySelector('#ebMn .mn-b');if(m){if(!ici())location.hash='zaira';m.click();return true}
  if(mic){ferme();return true}
  if(o.classList.contains('zi')&&ici()){if(o.classList.contains('zw')){parle();try{const S=E().S,r=window.ushZGreet(Object.assign({},S.p||{}),window.USH_LANG==='en'?'en':window.USH_LANG==='es'?'es':'fr',true);const c=o.querySelector('.eb-cap');if(c)c.textContent=window._zTxt||r||''}catch(_){}}else{fin();V.classList.remove('jour','fiche')}return true}return false}
 if(mic)return false;taire();stop();if(ici()){fin();V.classList.remove('jour','fiche')}else setTimeout(()=>{if(ebo()&&!ici())location.hash='zaira'},0);return false};
/* ---- sans sa voix (abonnement ou minutes finies) : on lui parle à l'oral, elle répond par écrit ici ---- */
const sansVoix=()=>{try{return (window.ushTier?window.ushTier():'plus')!=='none'&&(!(window.ushEbVoiceLeft&&window.ushEbVoiceLeft()>0)||Date.now()<(+localStorage.getItem('ushhh.zPl')||0))}catch(_){return false}};
let DI=null,rI=0;
function dicte(){if(DI||!ici())return;taire();stop();fin();clearInterval(rI);V.classList.remove('jour','fiche','rpe');V.classList.add('dic');etat='dicte';texte(T('Je t’écoute.','I’m listening.','Te escucho.'),T('Parle, puis touche le micro ou arrête-toi.','Speak, then tap the mic or just stop.','Habla y toca el micro, o para de hablar.'));boutons('');cls($('.zh-m'),'ec',true);
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return enregistre();
 const d=DI={t:'',k:0,fini:0};try{const r=d.r=new SR();r.lang=({es:'es-ES',en:'en-US'})[window.USH_LANG]||'fr-FR';r.interimResults=true;r.continuous=true;
  const arme=ms=>{clearTimeout(d.k);d.k=setTimeout(()=>{if(DI===d)finDicte(true)},ms)};arme(9000);
  r.onresult=e=>{if(DI!==d)return;let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;d.t=t.trim();if(d.t){texte(d.t,'');arme(1900)}};
  r.onerror=e=>{if(DI!==d)return;if(/not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error)){DI=null;clearTimeout(d.k);enregistre()}else if(e.error!=='no-speech')d.err=1};
  r.onend=()=>{if(DI===d)finDicte(true)};r.start();try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}catch(_){DI=null;enregistre()}}
function finDicte(envoi){const d=DI;if(!d)return;DI=null;clearTimeout(d.k);try{d.r&&d.r.stop()}catch(_){}if(d.b){d.b.click();return}cls($('.zh-m'),'ec',false);V.classList.remove('dic');if(envoi&&d.t)envoie(d.t);else if(ici())dismoi()}
/* pas de dictée sur ce téléphone : un vocal, mis en texte par ushhh. */
function enregistre(){if(!window.ushMicGo){cls($('.zh-m'),'ec',false);V.classList.remove('dic');window.ushEchoBilan('txt');return}
 const b=document.createElement('button'),z=document.createElement('textarea'),l={className:'',textContent:''};z.hidden=true;document.body.appendChild(z);const d=DI={t:'',k:0,b};
 const net=()=>{clearInterval(iv);z.remove();cls($('.zh-m'),'ec',false);V.classList.remove('dic');if(DI===d)DI=null};let vu=0,t0=Date.now();
 const iv=setInterval(()=>{const r=b.classList.contains('rec');if(r){vu=1;t0=Date.now()}else if(/écris|Writing|Escribo/.test(l.textContent)){t0=Date.now();texte(l.textContent,'')}else if(Date.now()-t0>(vu?2500:7000)){net();if(etat==='dicte'&&ici())dismoi()}},200);
 b.onclick=()=>window.ushMicGo(b,z,()=>{const t=z.value.trim();net();if(t)envoie(t);else dismoi()},l);b.click()}
function envoie(t){etat='ecrit';V.classList.remove('dic');V.classList.add('rpe');texte('« '+t+' »',T('Zaïra te répond…','Zaïra is answering…','Zaïra te responde…'));boutons('');let o=ebo(),n0=0;
 if(!o){window._zAsk=t;window.ushEchoBilan('txt');o=ebo();if(!o){window._zAsk='';V.classList.remove('rpe');return dismoi()}o._zh=1;o.classList.add('zd');o.dataset.zici=1;document.body.style.overflow=''}
 else{n0=o.querySelectorAll('.eb-thr .eb-m').length;const i=o.querySelector('.eb-in input');i.value=t;try{o.querySelector('.eb-in').requestSubmit()}catch(_){o.querySelector('.eb-snd').click()}}
 clearInterval(rI);let last='',k=0;rI=setInterval(()=>{const o=ebo();if(!o||!o.classList.contains('zd')||etat!=='ecrit'){clearInterval(rI);return}if(document.body.style.overflow==='hidden')document.body.style.overflow='';
  const L=[...o.querySelectorAll('.eb-thr .eb-m')].slice(n0);let i=-1;L.forEach((m,x)=>{if(m.classList.contains('me'))i=x});const A=(i<0?[]:L.slice(i+1)).filter(m=>m.classList.contains('ai')&&!m.classList.contains('eb-typ')).map(m=>m.textContent.trim()).filter(Boolean),a=A.join('\n');
  if(a&&a!==last){last=a;if(!V.classList.contains('jour')){texte(a,'');$('.zh-t').scrollTop=0;boutons(`<button type="button" class="p" data-z="reponds">${T('Lui répondre','Answer her','Responderle')}</button><button type="button" data-z="fil">${T('Voir tout','See it all','Ver todo')}</button>`)}}
  else if(!a&&++k===120)texte(T('Je n’arrive pas à te répondre pour le moment.','I can’t answer right now.','Ahora mismo no puedo responderte.'),T('Réessaie dans un instant.','Try again in a moment.','Inténtalo en un momento.'))},250)}
/* ---- la conversation posée sur cet écran ---- */
const ebo=()=>document.getElementById('ebO'),conv=()=>{const B=window.__ebGet&&window.__ebGet();return ebo()&&B&&B.conv&&!B.off?B:null};
const pose2=o=>!!(o&&o.classList.contains('zi')&&!o.classList.contains('hv')&&!o.classList.contains('txt'));
/* vrai = la conversation cache l'infini d'ici (visage, écrit, autre page) : il se met en pause */
window.ushZhVoile=()=>{const o=ebo();return !!o&&!o.classList.contains('zd')&&!pose2(o)&&!o.classList.contains('mini')};
const cls=(e,c,v)=>{if(e&&e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)};
let wT=0,wI=0,auto=0;
function accorde(){const o=ebo();if(!V)return;const z=pose2(o)&&ici()&&!o.classList.contains('mini')&&!o.classList.contains('zlaway'),w=z&&o.classList.contains('zw'),J=V.classList.contains('jour');
 cls(V,'conv',z&&!w);const m=$('.zh-m');cls(m,'ec',z||!!DI);const L=z?T('Arrêter la conversation','End the conversation','Terminar la conversación'):T('Parler à Zaïra','Talk to Zaïra','Hablar con Zaïra');if(m.getAttribute('aria-label')!==L)m.setAttribute('aria-label',L);
 if(!o)return;cls(o,'zj',J);cls(o,'zf',V.classList.contains('fiche'));
 if(z){const a=$('.zh').getBoundingClientRect(),l=J&&$('.zh-l').getBoundingClientRect();const p=Math.round(J?(CARTES.length?l.bottom-a.top+8:a.height*.4):a.height*(V.classList.contains('dz')||$('.eb-dz')?.55:.47))+'px';if(o.style.getPropertyValue('--zc')!==p)o.style.setProperty('--zc',p);if(document.body.style.overflow==='hidden')document.body.style.overflow=''}}
function prend(o){if(!on||o._zh||!o.querySelector('.eb-mnb'))return;o._zh=1;if(ici())o.dataset.zici=1;if(!localStorage.getItem('ushhh.echoIntro'))return;o.classList.add('zi');if(window._zMuet)o.classList.add('zw');
 const b=document.createElement('button');b.type='button';b.className='zi-ec';b.setAttribute('aria-label',T('Écrire à Zaïra','Write to Zaïra','Escribir a Zaïra'));b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/></svg>';b.onclick=()=>{const c=o.querySelector('.eb-cl');c&&c.click()};o.appendChild(b);accorde()}
/* elle écoute toute seule : l'accueil reste affiché tant que personne n'a parlé */
function parle(){clearTimeout(wT);clearInterval(wI);wT=wI=0;window._zMuet=0;const o=ebo();if(o&&o.classList.contains('zw')){o.classList.remove('zw');stop();accorde()}}
function ferme(){clearTimeout(wT);clearInterval(wI);wT=wI=0;window._zMuet=0;const o=ebo();if(!o)return;const w=o.classList.contains('zw');if(w)o._zq=1;const x=o.querySelector('.eb-x');x&&x.click()}
function ecoute(){try{if(auto||!ici()||document.hidden||ebo()||bloque()||localStorage.getItem('ushhh.zMicOk')!=='1'||!localStorage.getItem('ushhh.echoTour'))return;if(!(window.ushPlus&&window.ushPlus()&&window.ushEbVoiceLeft&&window.ushEbVoiceLeft()>0)||Date.now()<(+localStorage.getItem('ushhh.zPl')||0))return;
 auto=1;window._zMuet=1;window._zL0=undefined;$('.zh-m').click();const o=ebo();if(!o){window._zMuet=0;return}
 wI=setInterval(()=>{const o=ebo();if(!o){clearInterval(wI);return}const B=conv(),y=o.querySelector('.eb-you');if((y&&y.textContent.trim())||(B&&B.mode==='speaking')||o.classList.contains('txt'))parle()},200);
 wT=setTimeout(ferme,40000)}catch(_){window._zMuet=0}}
/* à la connexion : elle sait où elle est et ce qu'elle peut montrer sur place */
window.ushZhCo=(B,o)=>{if(!on)return;if(!o.classList.contains('txt'))try{localStorage.setItem('ushhh.zMicOk','1')}catch(_){}const muet=!!window._zMuet,quest=etat==='question';
 if(muet){clearTimeout(wT);wT=setTimeout(ferme,25000);const k=setInterval(()=>{if(!ebo()||!o.classList.contains('zw'))return clearInterval(k);try{const C=conv();C&&C.conv.sendUserActivity&&C.conv.sendUserActivity()}catch(_){}},2500)}
 setTimeout(()=>{try{const C=conv();if(!C)return;const R=reste();C.conv.sendContextualUpdate('TON ÉCRAN D’ACCUEIL. Tu es sur ton propre écran, celui qui s’ouvre avec l’app. Tout se passe ici, avec toi : tu réponds, tu dessines et tu agis sur place. N’emmène la personne vers une page que si elle demande clairement à l’ouvrir. '
  +'MA JOURNÉE : pour « ma journée », « qu’est-ce qu’il me reste », « je fais quoi aujourd’hui », appelle agir avec [{"type":"ouvrir","ecran":"aujourdhui"}] : ses prochaines choses s’affichent sous ton infini et elle peut les cocher, tu ne quittes pas l’écran. Dis en une phrase la plus urgente. Il lui reste : '+(R.length?R.map(c=>c.titre+' ('+c.sous+')').join(' ; '):'rien, tout est fait')+'. Pour la page Moi elle-même : [{"type":"ouvrir","ecran":"moi"}]. '
  +'TON VISAGE : ton infini suffit d’habitude. Montre ton visage seulement pour un vrai discours de motivation ou quand elle demande à te voir : [{"type":"visage","mode":"on"}] juste avant de parler, puis [{"type":"visage","mode":"off"}] quand vous passez à autre chose. '
  +(muet?(quest?'Tu viens de lui demander à voix haute : « Veux-tu savoir ce qu’il te reste à faire aujourd’hui ? ». Si elle dit oui, affiche sa journée tout de suite. Si elle dit non ou plus tard, n’insiste pas. ':'Tu viens de la saluer. ')+'Attends qu’elle parle la première, ne redis pas bonjour.':''))}catch(_){}},550)};
window.ushZhAct=a=>{if(!on)return'';const t=a.type,e=String(a.ecran||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(t==='visage'){const o=ebo();if(!o)return'visage indisponible';const v=!/^(off|non|infini|0|false)/i.test(String(a.mode||'on')),b=o.querySelector('.eb-vw:not(.eb-mnb)');if(o.classList.contains('txt')||!b||b.style.display==='none')return'visage indisponible ici';if(o.classList.contains('hv')!==v){fin();b.click()}return v?'ok : ton visage est affiché':'ok : ton infini est de retour'}
 if((t==='ouvrir'||t==='aller')&&ebo()&&ici()&&/^(aujourdhui|aujourd.hui|journee|ma ?_?journee)$/.test(e)){const o=ebo();if(o.classList.contains('txt')&&!o.classList.contains('zd'))return'';if(o.classList.contains('hv')){const b=o.querySelector('.eb-vw:not(.eb-mnb)');b&&b.click()}parle();jour();accorde();return'ok : ses '+CARTES.length+' prochaines choses sont affichées sous ton infini'}
 if((t==='ouvrir'||t==='aller')&&e==='moi')a.ecran='aujourdhui';return''};
window.ushZhOn=()=>on;
function active(){if(on)return;on=true;try{localStorage.setItem('ushhh.zh','1')}catch(_){}const x=E();monte();if(!x.VIEWS.includes('zaira'))x.VIEWS.push('zaira');
 const h=location.hash,H=window._ushHS||[];window.ushHome&&window.ushHome('#zaira');
 if(x.S&&x.S.bdone&&H.length<2&&(!h||h==='#'||h==='#today'||h==='#aujourdhui'||h==='#zaira')){if(h!=='#zaira')history.replaceState(null,'','#zaira');x.route()}
 addEventListener('hashchange',()=>setTimeout(change,0));addEventListener('resize',()=>ici()&&mesure());setInterval(()=>{if(ici())mesure()},1500);change();pastille();setInterval(pastille,4000);
 /* retour d'une conversation : on la retrouve, sans nouveau bonjour */
 let eb=null;const suit=()=>{const o=ebo();if(o&&o!==eb){eb=o;prend(o);if(!o.classList.contains('zw')){stop();if(V)fin()}new MutationObserver(accorde).observe(o,{attributes:true,attributeFilter:['class']});accorde()}else if(!o&&eb){const q=eb._zq;eb=null;window._zMuet=0;accorde();if(ici()){window._zL0=undefined;dit0=Date.now();if(!q&&!V.classList.contains('jour')&&!V.classList.contains('fiche'))dismoi()}}else if(o&&pose2(o)){accorde();const B=window.__ebGet&&window.__ebGet();if(o.classList.contains('on'))o._zon=1;o._zoff=B&&B.off&&o._zon&&!o.classList.contains('on')?(o._zoff||0)+1:0;if(o._zoff>2){o._zoff=-99;o._zq=o._zq||o.classList.contains('zw');const x=o.querySelector('.eb-x');x&&x.click()}}};new MutationObserver(suit).observe(document.body,{childList:true});new MutationObserver(accorde).observe(V,{attributes:true,attributeFilter:['class']});setInterval(suit,400);
 addEventListener('hashchange',()=>{const o=ebo();if(o&&pose2(o)&&location.hash!=='#zaira'&&!o.classList.contains('mini')&&!o.classList.contains('zlaway')&&o.dataset.zici){if(o.classList.contains('zw'))ferme();else if(conv()&&window.ushEbMini)window.ushEbMini((location.hash||'').slice(1));else ferme()}if(o&&ici())o.dataset.zici=1});
 window.ushDzFin=()=>{if(ici()&&etat==='rep'&&(!ebo()||ebo().classList.contains('zw')))dismoi()}}
function voit(n){let ok=false;try{ok=!!(window.__dzE&&window.ushDzOn&&window.ushDzOn()&&E().S.bdone)}catch(_){}if(ok)return active();if(n<60)setTimeout(()=>voit(n+1),n<8?120:500);else try{localStorage.removeItem('ushhh.zh')}catch(_){}}
voit(0);
})();
