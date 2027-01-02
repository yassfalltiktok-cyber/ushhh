/* v531 — ushhh. dessins de Zaïra : les étoiles de l'infini forment ce qu'elle dit.
   Un seul système : le moteur de l'infini (window.ushZD) lit la forme en cours ici.
   Repère des formes : 430 de large, centre 0,0. */
(function(){
const Z=window.ushZD=window.ushZD||{},TT=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
Object.assign(Z,{sh:null,t0:0,X:0,Y:0,C:'',K:1});
const put=(x,y,c,k)=>{Z.X=x;Z.Y=y;Z.C=c;Z.K=k};
const T=(f,e,s)=>{const L=window.USH_LANG;return L==='en'?e:L==='es'?s:f};
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nf=(n,d)=>{const s=(+n).toFixed(d==null?1:d).replace(/\.0+$/,'');return window.USH_LANG==='en'?s:s.replace('.',',')};
/* ---- formes reprises de la maquette validée ---- */
function courbe(pts){const n=pts.length-1,f=u=>{const q=cl(u)*n,i=Math.min(n-1,Math.floor(q)),a=q-i,e=a*a*(3-2*a);return pts[i]+(pts[i+1]-pts[i])*e};
 return(i,p,t,s)=>{const d=cl((s-.3)/1.9),a=p.u/TT,b=p.tw/7;
  if(p.h<.44){const m=a*d;put(-150+300*m+p.o0*40,f(m)+p.o1*50,'240,225,255',1)}
  else if(p.h<.84){const m=a*d,y=f(m);put(-150+300*m,y+b*b*(112-y),'140,70,255',.42*(1-b*.7))}
  else if(p.h<.92){const m=Math.floor(a*26)/26;put(-150+300*m+p.o0*70,112,'200,170,255',.7)}
  else{const R=(9+3*Math.sin(t*4))*(.5+.5*b);put(-150+300*d+Math.cos(a*TT)*R,f(d)+Math.sin(a*TT)*R,'255,250,255',1)}}}
function verres(n){const q=n<3?1:2.3/n,X=g=>(g-(n-1)/2)*164*q;
 return(i,p,t,s)=>{const g=i%n,cx=X(g),a=p.u/TT,b=p.tw/7,hw=y=>(50-15*(y+88)/176)*q,f=cl((s-.7-g*.75)/1.5);
  if(p.h<.4){const j=p.o0*34;
   if(a<.34){const y=-88+a/.34*176;put(cx-hw(y)+j,y,'225,205,255',1)}
   else if(a<.68){const y=-88+(a-.34)/.34*176;put(cx+hw(y)+j,y,'225,205,255',1)}
   else if(a<.86){const m=(a-.68)/.18*TT;put(cx+Math.cos(m)*50*q,-88+Math.sin(m)*9,'240,225,255',1)}
   else{const m=(a-.86)/.14*Math.PI;put(cx+Math.cos(m)*35*q,88+Math.sin(m)*7+j*.5,'200,170,255',1)}}
  else if(f>0&&f<1&&p.h<.48)put(cx+p.o0*90,-165+((a+t*1.6)%1)*(253-176*.8*f),'190,230,255',1);
  else{const top=88-138*f,y=88-a*138*f,sf=a>.9?Math.sin(t*4+b*9)*5*f+Math.sin(t*2.3+b*5)*3:0;put(cx+(b*2-1)*hw(y)*.9,Math.max(top-6,y)+sf,a>.9?'215,245,255':'95,185,255',f?.5+.45*a:.15)}}}
const YS=j=>62-165*Math.sin(Math.PI*j/6);
function semaine(D){return(i,p,t,s)=>{const a=p.u/TT,b=p.tw/7,j=i%7,d=D[j],on=cl((s-.3-j*.17)/.5);
 if(p.h<.1){const m=a*6;put(-168+56*m,YS(m)+p.o1*30,'150,110,255',.5)}
 else{const R=(d.auj?25+2*Math.sin(t*4):d.repos?13:24)*(.3+.7*on),rr=d.fait?Math.sqrt(b)*R:R*(.93+b*.1),m=a*TT+t*(d.auj?.8:.2);
  put(-168+56*j+Math.cos(m)*rr,YS(j)+Math.sin(m)*rr,d.auj?'255,250,255':d.fait?'190,130,255':'120,95,190',d.auj?1:d.fait?.9:.55)}}}
const coeur=(i,p,t)=>{const a=p.u+.2*Math.sin(2*p.u),b=Math.pow(p.tw/7,.42),q=t*1.25%1,m=6.6*(1+.13*Math.exp(-q*9)+.08*Math.exp(-Math.abs(q-.28)*16));
 put(16*Math.sin(a)**3*b*m,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*b*m,p.h<.3?'255,235,255':p.h<.7?'215,140,255':'150,80,255',.35+.65*b)};
/* ---- formes ajoutées ---- */
const etoile=(i,p,t,s)=>{const k=p.u/TT*10,n=Math.floor(k),f=k-n,P=m=>{const a=-Math.PI/2+m*Math.PI/5,q=m%2?66:140;return[Math.cos(a)*q,Math.sin(a)*q+8]},A=P(n),B=P(n+1),x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,w=p.h<.22?1+(p.tw/7)*.45*(.6+.4*Math.sin(t*2+p.tw)):1+p.o0*.9+.02*Math.sin(t*2);put(x*w,y*w,p.h<.22?'185,140,255':p.h<.6?'245,232,255':'205,160,255',p.h<.22?.5:1)};
/* le 8 de « Ton point » : il se remplit du bas vers le haut */
window.ushZHuit=v=>(i,p,t,s)=>{const q=v()*cl((s-.4)/1.6),u=p.u,x=Math.sin(2*u)*64,y=-Math.cos(u)*158,n=(158-y)/316,on=n<=q,w=p.h<.16?1+(p.tw/7)*.3:1;
 if(p.h<.07&&q>0){const b=p.tw/7,c=158-316*q;put(x*b,cl(y,c-3,158)+Math.sin(t*3+b*9)*2,'190,130,255',.3);return}
 const fx=Math.abs(n-q)<.025&&q>.02&&q<1?1.5:1;put(x*w+p.o0*60*fx,y+p.o1*52*fx,on?(p.h<.5?'248,236,255':'190,110,255'):'120,90,190',on?1:.34)};
const PH=10;const souffleK=s=>(1-Math.cos(((s-.8)/PH)*TT))/2;
const souffle=(i,p,t,s)=>{const k=s<.8?0:souffleK(s),R=(72+72*k)*(p.h<.72?1+p.o0*.8:.2+.75*Math.sqrt(p.tw/7)),a=p.u+t*.12;put(Math.cos(a)*R,Math.sin(a)*R,p.h<.72?'235,220,255':'150,90,255',p.h<.72?1:.28)};
function cadres(R){return(i,p,t,s)=>{const n=i%R.length,r=R[n],on=cl((s-.1-n*.45)/.5),l=(r.w+r.h)*2;let d=((p.u/TT+t*.012)%1)*l,x,y;
 if(d<r.w){x=d;y=0}else if(d<r.w+r.h){x=r.w;y=d-r.w}else if(d<2*r.w+r.h){x=2*r.w+r.h-d;y=r.h}else{x=0;y=l-d}
 const c=7,ex=x<c&&(y<1||y>r.h-1)?c-x:x>r.w-c&&(y<1||y>r.h-1)?r.w-c-x:0;
 put((r.x+x+ex+p.o0*50)*on+(1-on)*p.sx*60,(r.y+y+p.o1*50)*on+(1-on)*p.sy*60,p.h<.4?'240,228,255':'170,110,255',on?.75:.5)}}
/* un mot ou un chiffre écrit en étoiles */
function mot(t){const c=document.createElement('canvas');c.width=420;c.height=190;const x=c.getContext('2d');let f=150;x.textAlign='center';x.textBaseline='middle';do{x.font='700 '+f+'px Inter,system-ui,sans-serif';f-=4}while(x.measureText(t).width>352&&f>26);x.fillStyle='#fff';x.fillText(t,210,100);const D=x.getImageData(0,0,420,190).data,P=[];for(let y=0;y<190;y+=3)for(let X=0;X<420;X+=3)if(D[(y*420+X)*4+3]>120)P.push([X-210,y-100]);if(!P.length)return null;
 return(i,p,t)=>{const q=P[(i*7919)%P.length];if(p.h<.05){put(Math.cos(p.u)*190,Math.sin(p.u)*95,'150,90,255',.35);return}put(q[0]+p.o0*26+Math.sin(t*1.6+p.tw)*.8,q[1]+p.o1*26,p.h<.55?'248,236,255':'196,130,255',p.h<.8?.95:.6)}}
/* ---- affichage ---- */
let box=null,tmo=0,hv=false,tk=0,cur='';
const E=()=>window.__dzE();
const CALM=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(_){return false}};
const hote=()=>{const o=document.getElementById('ebO');return o&&!(window.ushZhVoile&&!window.ushZhVoile())?o:null};
const scr=()=>hote()||(location.hash==='#zaira'&&document.getElementById('v-zaira'))||null;
const kk=()=>Math.min(box.clientWidth,box.clientHeight,innerWidth*1.05,!hote()&&Z.max||9999)/430;
function fin(){clearTimeout(tmo);clearInterval(tk);Z.sh=null;cur='';if(box){box.remove();box=null}const V=document.getElementById('v-zaira');V&&V.classList.contains('dz')&&V.classList.remove('dz');const o=scr();if(o){o.classList.remove('dz');if(hv)o.classList.add('hv')}hv=false}
function ouvre(sh,html,ms,nom){const o=scr();if(!o)return false;const w=o.querySelector('.eb-orbw');if(!w)return false;fin();
 const t=o.querySelector('.eb-tab');if(t)t.remove();hv=o.classList.contains('hv');o.classList.remove('hv');o.classList.add('dz');
 box=document.createElement('div');box.className='eb-dz';box.setAttribute('role','img');box.innerHTML=html;w.appendChild(box);
 const c=()=>{if(box)box.style.setProperty('--k',kk())};c();requestAnimationFrame(c);
 const go=()=>{const s=sh.mk?sh.mk():sh;Z.t0=performance.now();Z.sh=CALM()&&nom!=='souffle'?(i,p)=>s(i,p,1,9):s};if(sh.mk)requestAnimationFrame(()=>requestAnimationFrame(go));else go();
 const b=box;setTimeout(()=>b.classList.add('on'),sh.mk?250:1100);cur=nom;tmo=setTimeout(()=>{fin();window.ushDzFin&&window.ushDzFin()},ms||45000);return true}
const lab=(x,y,t,c)=>`<span class="${c||''}" style="left:calc(50% + ${x}px*var(--k));top:calc(50% + ${y}px*var(--k))">${t}</span>`;
const arr=v=>{if(typeof v==='string'){try{v=JSON.parse(v)}catch(_){v=v.split(/[;\n]/)}}return Array.isArray(v)?v:v==null?[]:[v]};
const F={
 courbe(){const{S}=E();if(S.sample)return 'aucune pesée enregistrée : dis-le simplement et propose de noter son poids';const w=[...(S.w||[])].sort((a,b)=>a[0]<b[0]?-1:1).slice(-14);
  if(w.length<2)return 'pas de dessin : il faut au moins 2 pesées pour une courbe ('+w.length+' enregistrée). Dis-le simplement, sans inventer de chiffre';
  const v=w.map(r=>+r[1]),mn=Math.min(...v),mx=Math.max(...v),h=mx-mn||1,am=Math.min(1,(mx-mn)/1.2),P=v.map(x=>-10+((mx-x)/h-.5)*130*Math.max(.25,am)*(mx===mn?0:1)),a=v[0],z=v[v.length-1],yz=P[P.length-1];
  const d=new Date(w[0][0]+'T12:00:00').toLocaleDateString(T('fr-FR','en-GB','es-ES'),{day:'numeric',month:'short'});
  ouvre(courbe(P),lab(-138,P[0]-34,'<b>'+nf(a)+'</b>'+d,'g')+lab(132,yz-60,'<b>'+nf(z)+' kg</b>'+T('aujourd’hui','today','hoy'),'d'),0,'courbe');
  return 'ok : sa courbe de poids se dessine. Première pesée '+nf(a)+' kg ('+w[0][0]+'), dernière '+nf(z)+' kg ('+w[w.length-1][0]+'), écart '+nf(z-a)+' kg. Commente avec ces chiffres seulement, sans juger son corps.'},
 semaine(){const{TODAY,addD,sched7,didMain}=E(),t=new Date(TODAY+'T12:00:00'),i0=(t.getDay()+6)%7,mon=addD(TODAY,-i0),k7=sched7(),N=T('LMMJVSD','MTWTFSS','LMXJVSD');
  const D=k7.map((k,j)=>({repos:k==='repos',fait:k!=='repos'&&!!didMain(addD(mon,j)),auj:j===i0,n:k}));const f=D.filter(d=>d.fait).length,p=D.filter(d=>!d.repos).length;
  ouvre(semaine(D),D.map((d,j)=>lab(-168+56*j,YS(j)+(d.auj?48:43),'<b>'+N[j]+'</b>'+(d.fait?'✓':d.repos?T('repos','rest','descanso'):''),'j'+(d.auj?' auj':''))).join('')+lab(0,44,f+'<i>/'+p+'</i>','gros'),0,'semaine');
  return 'ok : sa semaine se dessine, '+f+' séance(s) faite(s) sur '+p+' prévues, aujourd’hui '+(D[i0].repos?'repos':D[i0].fait?'séance faite':'séance à faire')+'. Commente avec ces chiffres seulement.'},
 verres(a){const{S,TODAY,calc}=E(),n=Math.round(cl(+a.nombre||+a.verres||1,1,4)),ml=+S.water[TODAY]||0;let g=0;try{g=calc().water}catch(_){}
  ouvre(verres(n),[...Array(n)].map((_,i)=>lab((i-(n-1)/2)*164*(n<3?1:2.3/n),-124,'+ '+nf(.25,2)+' L')).join('')+lab(0,128,'<b>'+nf(ml/1000,2)+' L</b>'+(g?T('sur ','of ','de ')+nf(g)+' L':''),'tot'),0,'verres');return 'ok : '+n+' verre(s) se remplissent. Total du jour '+nf(ml/1000,2)+' L'+(g?' sur '+nf(g)+' L':'')},
 coeur(){ouvre(coeur,'',0,'coeur');return 'ok : un cœur bat à l’écran'},
 mot(a){const t=String(a.texte||a.titre||'').trim().slice(0,14);if(!t)return 'texte manquant';const s=mot(t);if(!s)return 'mot illisible';ouvre(s,'',a.ms||14000,'mot');return 'ok : « '+t+' » s’écrit en étoiles'},
 etoile(a){ouvre(etoile,lab(0,0,'<b>'+esc(String(a.titre||'').slice(0,26))+'</b>'+esc(String(a.texte||'').slice(0,40)),'mid et'),0,'etoile');return 'ok : une étoile fête sa réussite'},
 souffle(){ouvre(souffle,lab(0,0,'<b class="air">'+T('Inspire','Breathe in','Inspira')+'</b>','mid'),125000,'souffle');const t0=performance.now();tk=setInterval(()=>{const e=box&&box.querySelector('.air');if(!e)return;const s=(performance.now()-t0)/1000-.8,q=((s%PH)+PH)%PH<PH/2||s<0?T('Inspire','Breathe in','Inspira'):T('Souffle','Breathe out','Suelta');if(e.textContent!==q)e.textContent=q},100);return 'ok : un cercle respire à l’écran, 5 secondes pour inspirer, 5 pour souffler, pendant 2 minutes. Dis une phrase douce puis laisse-la respirer, sans compter à voix haute.'},
 etapes(a){const L=arr(a.lignes||a.etapes).slice(0,6).map(x=>typeof x==='object'&&x?x:{t:String(x).split('=')[0],v:String(x).split('=')[1]||''}).filter(x=>String(x.t||'').trim());if(!L.length)return 'erreur : donne lignes, ex. ["Cuire le riz=12 min","Ajouter les légumes"]';
  return cartes('<div class="dz-l">'+(a.titre?'<h4>'+esc(String(a.titre).slice(0,40))+'</h4>':'')+L.map((x,i)=>`<div class="dz-c" style="--i:${i}"><em>${i+1}</em><span>${esc(String(x.t).trim().slice(0,90))}</span><b>${esc(String(x.v||'').trim().slice(0,12))}</b></div>`).join('')+'</div>','etapes','les '+L.length+' étapes')},
 comparer(a){const C=arr(a.colonnes||a.choix).slice(0,3).filter(c=>c&&c.titre);if(C.length<2)return 'erreur : donne colonnes, ex. [{"titre":"Riz","lignes":["Énergie=130 kcal"]},{"titre":"Quinoa","lignes":["Énergie=120 kcal"]}]';
  return cartes('<div class="dz-d" style="--n:'+C.length+'">'+C.map((c,i)=>`<div class="dz-c" style="--i:${i}"><h4>${esc(String(c.titre).slice(0,24))}</h4>${arr(c.lignes).slice(0,4).map(l=>{const q=String(l).split('=');return`<p>${esc(q[0].trim().slice(0,26))}<b>${esc((q[1]||'').trim().slice(0,18))}</b></p>`}).join('')}</div>`).join('')+'</div>','comparer','les deux choix')}};
function cartes(html,nom,txt){const sh={mk(){const k=kk(),o=box.getBoundingClientRect(),cx=o.left+o.width/2,cy=o.top+o.height/2;return cadres([...box.querySelectorAll('.dz-c')].map(e=>{const r=e.getBoundingClientRect();return{x:(r.left-cx)/k,y:(r.top-cy)/k,w:r.width/k,h:r.height/k}}))}};ouvre(sh,html,90000,nom);return 'ok : '+txt+' s’affichent à l’écran. Ne relis pas tout, commente en une phrase.'}
const ALIAS={eau:'verres',verre:'verres',progres:'courbe','progrès':'courbe',poids:'courbe',respiration:'souffle',respirer:'souffle',motivation:'coeur','cœur':'coeur','étoile':'etoile','étapes':'etapes',recette:'etapes',comparaison:'comparer',curva:'courbe',curve:'courbe',semana:'semaine',week:'semaine',vasos:'verres',glasses:'verres',agua:'verres',water:'verres',corazon:'coeur','corazón':'coeur',heart:'coeur',estrella:'etoile',star:'etoile',respiracion:'souffle','respiración':'souffle',respira:'souffle',breath:'souffle',breathing:'souffle',etapas:'etapes',pasos:'etapes',steps:'etapes',comparar:'comparer',comparacion:'comparer','comparación':'comparer',compare:'comparer'};
/* elle traduit parfois les noms des champs : on les accepte */
const CH={titulo:'titre','título':'titre',title:'titre',texto:'texte',text:'texte',lineas:'lignes','líneas':'lignes',lines:'lignes',pasos:'lignes',etapas:'lignes',steps:'lignes',columnas:'colonnes',columns:'colonnes',opciones:'colonnes',nombre_verres:'nombre',numero:'nombre',number:'nombre'};
const norm=o=>{if(!o||typeof o!=='object'||Array.isArray(o))return o;const r={};for(const k in o){const c=CH[k.toLowerCase()]||k;if(r[c]==null)r[c]=o[k]}if(Array.isArray(r.colonnes))r.colonnes=r.colonnes.map(norm);return r};
window.ushDessin=function(a){try{a=norm(a);if(!scr())return 'pas d’écran';const f=String(a&&a.forme||'').toLowerCase().trim(),k=F[f]?f:ALIAS[f];if(/^(aucun|fin|stop)$/.test(f)){fin();return 'ok : dessin fermé'}if(!k)return 'forme inconnue. Formes : '+Object.keys(F).join(', ');return F[k](a)}catch(e){fin();return 'dessin impossible, continue sans'}};
window.ushDessin.recette=a=>{const L=arr(a.etapes).map(x=>{x=String(x).trim();const m=x.match(/\d+(?:\s*(?:à|-|a|to)\s*\d+)?\s*min/i);return{t:x.length>80?x.slice(0,x.lastIndexOf(' ',78))+'…':x,v:m?m[0].replace(/\s+/g,' '):''}}).filter(x=>x.t);return L.length?window.ushDessin({forme:'etapes',titre:a.titre||a.plat||'',lignes:L}):''};
window.ushDessin.fin=fin;window.ushDessin.cur=()=>cur;
window.ushDessin.user=m=>{if(cur&&(cur!=='souffle'||/arr[êe]te|stop|merci|mieux|fini|basta|para\b|gracias|mejor|thank|better|enough/i.test(String(m||''))))fin()};
/* réservé à la fondatrice : passer OUVERT à true ouvre le nouvel accueil et les dessins à tout le monde (seulement avec son oui) */
const OUVERT=false;
window.ushDzOn=()=>{try{return OUVERT||E().own||localStorage.getItem('ushhh.dz')==='1'}catch(_){return false}};
window.ushDzTxt='DESSINS. Actif : suis ta section « DESSINER CE QUE TU DIS » à chaque réponse.';
})();
