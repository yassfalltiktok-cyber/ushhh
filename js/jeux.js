/* ushhh. jeux de la carte membre : Attrape l'infini, Serpent de lumière, Défi du jour (v506) */
(function(){
const TAU=Math.PI*2,L=()=>((document.documentElement.lang||'fr').slice(0,2)),T=(f,e,s)=>{const l=L();return l==='en'?e:l==='es'?s:f};
const lsG=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(_){return d}},lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(_){}};
let O=null,RAF=0,CLEAN=[];
function css(){if(document.getElementById('jxCss'))return;const s=document.createElement('style');s.id='jxCss';s.textContent=`
#jxO{position:fixed;inset:0;z-index:2147483000;color:#fff;font-family:inherit;display:flex;flex-direction:column;overflow:hidden;overscroll-behavior:none;touch-action:none;padding:calc(env(safe-area-inset-top,0px) + 10px) 16px calc(env(safe-area-inset-bottom,0px) + 14px);background:radial-gradient(120% 60% at 50% 0%,#3a0f5c 0%,#0b0418 60%,#05020c 100%)}
#jxO.cy{background:radial-gradient(120% 60% at 50% 0%,#0b3a4a 0%,#07121c 55%,#03070c 100%)}
#jxO .jh{display:flex;align-items:center;gap:12px;min-height:44px;flex:0 0 auto}#jxO .jh button{width:38px;height:38px;border-radius:50%;border:0;background:#ffffff14;color:#fff;font-size:18px;display:grid;place-items:center;cursor:pointer}
#jxO .jh b{font-family:var(--serif,Georgia),serif;font-size:21px;font-weight:600}#jxO .jh b i{color:#c084fc;font-weight:400}#jxO.cy .jh b i{color:#67e8f9}
#jxO .jb{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
#jxO .js{display:flex;justify-content:space-between;align-items:flex-end;margin-top:6px}#jxO .jsc{all:unset;display:inline-block;font:800 30px/1 ui-monospace,Menlo,monospace;text-shadow:0 0 14px #c084fc}#jxO .js small{display:block;font-size:11px;letter-spacing:.12em;color:#d8b4fe}#jxO.cy .js small{color:#a5f3fc}#jxO.cy .jsc{color:#cffafe;text-shadow:0 0 14px #22d3ee}
#jxO .jt{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#f0abfc var(--p,100%),#ffffff14 0)}#jxO .jt span{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#0b0418;font-weight:800}
#jxO canvas.jc{display:block;width:100%;flex:1 1 auto;min-height:0;margin-top:10px;border-radius:22px;touch-action:none}
#jxO canvas.jc.fr{border:1px solid #c084fc44;box-shadow:0 0 40px -10px #a855f7 inset,0 0 30px -12px #a855f7}
#jxO .jf{display:flex;justify-content:space-between;margin-top:10px;padding:12px 14px;border-radius:18px;background:#ffffff0a;border:1px solid #c084fc33;font-size:12.5px;color:#d8b4fe}#jxO .jf b{color:#fff}
#jxO .jhint{text-align:center;font-size:12px;color:#ffffff90;margin-top:8px}
#jxO .jend{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;background:rgba(5,2,12,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-radius:22px}
#jxO .jend h2{margin:0;font-size:15px;letter-spacing:.16em;color:#d8b4fe;font-weight:600}#jxO .jend .big{font:900 64px/1 system-ui;text-shadow:0 0 26px #c084fc}#jxO .jend p{margin:0;color:#ffffffb0;font-size:14px}
#jxO .jbtn{min-height:52px;padding:0 26px;border:0;border-radius:999px;font-weight:800;font-size:16px;color:#fff;background:linear-gradient(135deg,#7c3aed,#c084fc);box-shadow:0 12px 30px -10px #a855f7;cursor:pointer}
#jxO.cy .jbtn{background:linear-gradient(135deg,#0891b2,#67e8f9);color:#04202a;box-shadow:0 12px 30px -10px #22d3ee}
#jxO .jbtn.g{background:#ffffff12;color:#fff;box-shadow:none;border:1px solid #ffffff22}
#jxO .jnew{color:#f0abfc;font-weight:800;letter-spacing:.1em;font-size:12px}
#jxO .dh{margin-top:12px;padding:18px;border-radius:24px;background:linear-gradient(160deg,#0e4a5ccc,#071a26ee);border:1px solid #22d3ee55;box-shadow:0 20px 50px -20px #22d3ee88;position:relative;overflow:hidden}
#jxO .dh small{color:#a5f3fc;font-size:11px;letter-spacing:.16em}#jxO .dh h2{margin:6px 0 4px;font-size:28px}#jxO .dh p{margin:0;color:#ffffffb0;font-size:13px;max-width:62%}#jxO .dh canvas{position:absolute;right:6px;top:6px;width:120px;height:120px}
#jxO .dl{font-size:10.5px;letter-spacing:.16em;color:#a5f3fc;margin:16px 2px 8px}
#jxO .dv{display:flex;gap:8px}#jxO .dv button{flex:1;padding:10px 6px;border-radius:14px;background:#ffffff08;border:1px solid #ffffff18;color:#fff;font-size:12.5px;cursor:pointer}#jxO .dv button b{display:block;font-size:17px;margin-bottom:2px}#jxO .dv button.on{background:#22d3ee22;border-color:#67e8f9;box-shadow:0 0 18px -4px #22d3ee}
#jxO .dw{display:flex;justify-content:space-between;padding:12px 14px;border-radius:18px;background:#ffffff08;border:1px solid #22d3ee2a}#jxO .dw div{text-align:center;font-size:10.5px;color:#ffffff90}#jxO .dw i{display:block;width:26px;height:26px;margin:0 auto 5px;border-radius:50%;border:1.5px solid #ffffff30}#jxO .dw i.ok{border:0;background:radial-gradient(circle at 35% 30%,#fff,#67e8f9 45%,#0891b2);box-shadow:0 0 12px #22d3ee}#jxO .dw i.td{border-color:#67e8f9;box-shadow:0 0 0 3px #22d3ee33}
#jxO .dgo{margin-top:auto;display:flex;flex-direction:column;gap:8px}#jxO .dgo .jbtn{width:100%}#jxO .dgo p{margin:0;text-align:center;font-size:12px;color:#ffffff80}
#jxO .dlab{text-align:center;font-size:15px;font-weight:700;color:#cffafe;letter-spacing:.06em;text-shadow:0 0 12px #22d3ee;min-height:20px}
#jxO .dz{margin-top:10px;display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:18px;background:#ffffff0a;border:1px solid #c084fc44}#jxO .dz i{font-style:normal;font-size:20px;color:#d8b4fe;text-shadow:0 0 10px #a855f7}#jxO .dz p{margin:0;font-size:13px;color:#ede9fe;min-height:34px;display:flex;align-items:center}
#jxO .dct{display:flex;gap:10px;margin-top:12px}#jxO .dct .jbtn{flex:1;padding:0 10px}
#jxO .drw{display:flex;gap:8px;width:100%}#jxO .drw div{flex:1;text-align:center;padding:12px 6px;border-radius:16px;background:#ffffff08;border:1px solid #22d3ee44}#jxO .drw b{display:block;font-size:19px}#jxO .drw small{font-size:10.5px;color:#a5f3fc}
#jxO .jsnd{position:absolute;top:-50px;right:0;width:38px;height:38px;border-radius:50%;border:0;background:#ffffff14;font-size:16px;cursor:pointer;z-index:2}
#jxO .dcd{position:absolute;inset:0;display:grid;place-items:center;font:900 120px/1 system-ui;color:#cffafe;text-shadow:0 0 40px #22d3ee;pointer-events:none}
`;document.head.appendChild(s)}
function close(){cancelAnimationFrame(RAF);RAF=0;try{VX&&VX.stop()}catch(_){}CLEAN.forEach(f=>{try{f()}catch(_){}});CLEAN=[];if(O){O.remove();O=null}document.documentElement.style.overflow='';document.body.style.overflow='';try{window.ushCardRefresh&&window.ushCardRefresh()}catch(_){}}
function shell(title,cy){css();close();O=document.createElement('div');O.id='jxO';O.setAttribute('data-noi18n','');if(cy)O.classList.add('cy');O.innerHTML='<div class="jh"><button type="button" aria-label="'+T('Fermer','Close','Cerrar')+'">✕</button><b>'+title+'</b></div><div class="jb"></div>';document.body.appendChild(O);O.querySelector('.jh button').onclick=close;document.documentElement.style.overflow='hidden';document.body.style.overflow='hidden';return O.querySelector('.jb')}
function fit(cv){const D=Math.min(3,window.devicePixelRatio||1),r=cv.getBoundingClientRect();cv.width=Math.max(1,Math.round(r.width*D));cv.height=Math.max(1,Math.round(r.height*D));const x=cv.getContext('2d');x.setTransform(D,0,0,D,0,0);return{x,w:r.width,h:r.height}}
const lem=(u)=>{const d=1+Math.sin(u)**2;return[Math.cos(u)/d,Math.sin(u)*Math.cos(u)/d]};
function infSprite(size,c1,c2){const D=2,c=document.createElement('canvas');c.width=size*D*1.4;c.height=size*D*.9;const x=c.getContext('2d');x.scale(D,D);const cx=size*.7,cy=size*.45,s=size*.58;const g=x.createLinearGradient(cx-s,0,cx+s,0);g.addColorStop(0,c1);g.addColorStop(1,c2);x.strokeStyle=g;x.lineCap='round';
 for(const[w,a]of[[size*.22,.18],[size*.13,.35],[size*.075,1]]){x.globalAlpha=a;x.lineWidth=w;x.beginPath();for(let i=0;i<=80;i++){const[p,q]=lem(i/80*TAU);i?x.lineTo(cx+p*s,cy+q*s):x.moveTo(cx+p*s,cy+q*s)}x.stroke()}return c}
function endScreen(host,score,key,extra,again){const rec=lsG(key,0),nw=score>rec;if(nw)lsS(key,score);const e=document.createElement('div');e.className='jend';e.innerHTML='<h2>'+T('PARTIE TERMINÉE','GAME OVER','FIN DE LA PARTIDA')+'</h2><div class="big">'+score+'</div>'+(nw&&score>0?'<span class="jnew">'+T('NOUVEAU RECORD','NEW RECORD','NUEVO RÉCORD')+'</span>':'<p>'+T('Ton record','Your record','Tu récord')+' · '+Math.max(rec,score)+'</p>')+(extra||'')+'<div style="display:flex;gap:10px;margin-top:8px"><button type="button" class="jbtn g" data-x="c">'+T('Fermer','Close','Cerrar')+'</button><button type="button" class="jbtn" data-x="r">'+T('Rejouer','Play again','Otra vez')+'</button></div>';host.appendChild(e);e.querySelector('[data-x=c]').onclick=close;e.querySelector('[data-x=r]').onclick=again}

/* ---------- Attrape l'infini ---------- */
function gameInf(){const b=shell(T('Attrape l’<i>infini</i>','Catch the <i>infinity</i>','Atrapa el <i>infinito</i>'));
 b.innerHTML='<div class="js"><div><small>SCORE</small><span class="jsc">0</span></div><div class="jt"><span>30</span></div></div><canvas class="jc"></canvas><div class="jhint">'+T('Glisse ton doigt sur les infinis pour les attraper · enchaîne pour les combos','Swipe across the infinities to catch them · chain them for combos','Desliza el dedo sobre los infinitos para atraparlos · encadénalos para los combos')+'</div><div class="jf"><span>'+T('Ton record','Your record','Tu récord')+' <b>'+lsG('ushhh.jx.inf',0)+'</b></span><span>30 s</span></div>';
 const cv=b.querySelector('canvas'),scE=b.querySelector('.jsc'),tE=b.querySelector('.jt'),tS=tE.querySelector('span');let F=fit(cv);
 const COL=[['#c084fc','#f0abfc'],['#67e8f9','#c084fc'],['#f0abfc','#ffffff'],['#c4b5fd','#67e8f9']],SP=COL.map(c=>infSprite(60,c[0],c[1]));
 let items=[],trail=[],bursts=[],score=0,combo=0,lastC=0,t0=0,spawn=0,over=false,txt=null,pdown=false,dur=30;
 const onDown=e=>{pdown=true;add(e)},onMove=e=>{if(pdown)add(e)},onUp=()=>{pdown=false};
 function add(e){const r=cv.getBoundingClientRect();trail.push({x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()})}
 cv.addEventListener('pointerdown',onDown);cv.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);CLEAN.push(()=>window.removeEventListener('pointerup',onUp));
 function frame(now){RAF=requestAnimationFrame(frame);if(!t0)t0=now;const t=(now-t0)/1000,left=Math.max(0,dur-t);const{x,w,h}=F;x.clearRect(0,0,w,h);
  tS.textContent=Math.ceil(left);tE.style.setProperty('--p',(left/dur*100)+'%');
  if(!over&&now>spawn){const k=1+t/dur*1.6;spawn=now+Math.max(260,700/k)*(0.6+Math.random()*.8);const s=.6+Math.random()*.7;items.push({x:30+Math.random()*(w-60),y:-30,v:(70+Math.random()*60)*k,s,c:Math.floor(Math.random()*4),r:Math.random()*.6-.3,ok:false})}
  x.globalCompositeOperation='lighter';
  for(const it of items){it.y+=it.v/60;const sw=42*it.s,sh=27*it.s;x.save();x.translate(it.x,it.y);x.rotate(it.r);x.drawImage(SP[it.c],-sw,-sh,sw*2,sh*2);x.restore()}
  trail=trail.filter(p=>now-p.t<220);
  if(!over&&trail.length){const p=trail[trail.length-1];for(const it of items){if(it.ok)continue;if(Math.hypot(it.x-p.x,it.y-p.y)<38*it.s+10){it.ok=true;combo=now-lastC<900?combo+1:1;lastC=now;score+=10*combo;scE.textContent=score;vib(12);bursts.push({x:it.x,y:it.y,t:now,c:COL[it.c][1]});if(combo>=3)txt={s:'COMBO ×'+combo,t:now}}}}
  items=items.filter(it=>{if(it.ok)return false;if(it.y>h+40){combo=0;return false}return true});
  if(trail.length>1){x.lineCap='round';for(let i=1;i<trail.length;i++){const a=1-(now-trail[i].t)/220;x.strokeStyle=`rgba(240,171,252,${a})`;x.lineWidth=6*a+1;x.beginPath();x.moveTo(trail[i-1].x,trail[i-1].y);x.lineTo(trail[i].x,trail[i].y);x.stroke()}}
  bursts=bursts.filter(bu=>{const k=(now-bu.t)/450;if(k>1)return false;const r=10+k*46;const g=x.createRadialGradient(bu.x,bu.y,0,bu.x,bu.y,r);g.addColorStop(0,`rgba(255,255,255,${1-k})`);g.addColorStop(.35,`rgba(240,171,252,${.6*(1-k)})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(bu.x,bu.y,r,0,TAU);x.fill();return true});
  x.globalCompositeOperation='source-over';
  if(txt&&now-txt.t<800){const k=(now-txt.t)/800;x.globalAlpha=1-k;x.font='900 40px system-ui';x.textAlign='center';const g=x.createLinearGradient(w/2-120,0,w/2+120,0);g.addColorStop(0,'#67e8f9');g.addColorStop(.5,'#f0abfc');g.addColorStop(1,'#c084fc');x.fillStyle=g;x.shadowColor='#c084fc';x.shadowBlur=16;x.fillText(txt.s,w/2,h*.28-k*20);x.shadowBlur=0;x.globalAlpha=1}
  if(!over&&left<=0){over=true;items=[];setTimeout(()=>endScreen(b.querySelector('canvas').parentNode,score,'ushhh.jx.inf','',gameInf),250)}}
 RAF=requestAnimationFrame(frame);const rs=()=>{F=fit(cv)};window.addEventListener('resize',rs);CLEAN.push(()=>window.removeEventListener('resize',rs))}

/* ---------- Serpent de lumière ---------- */
function gameSnake(){const b=shell(T('Serpent de <i>lumière</i>','Light <i>snake</i>','Serpiente de <i>luz</i>'));
 b.innerHTML='<div class="js"><div><small>ORBES</small><span class="jsc">0</span></div><div style="text-align:right"><small>RECORD</small><span class="jsc" style="font-size:22px">'+lsG('ushhh.jx.snk',0)+'</span></div></div><canvas class="jc fr"></canvas><div class="jhint">'+T('Glisse ton doigt pour tourner · avale les orbes · ne te touche pas','Swipe to turn · eat the orbs · don’t hit yourself','Desliza para girar · trágate los orbes · no te toques')+'</div>';
 const cv=b.querySelector('canvas'),scE=b.querySelector('.jsc');let F=fit(cv);const COLS=15;let cs,rows,ox,oy;
 function dims(){cs=F.w/COLS;rows=Math.max(10,Math.floor(F.h/cs));ox=0;oy=(F.h-rows*cs)/2}dims();
 let sn,dir,nd,orb,score,step,acc,last,started=false,over=false,bursts=[],qd=[];
 function reset(){const cy=Math.floor(rows/2);sn=[[5,cy],[4,cy],[3,cy],[2,cy]];dir=[1,0];qd=[];score=0;scE.textContent=0;step=160;acc=0;last=0;over=false;started=false;bursts=[];place()}
 function place(){let p;do{p=[Math.floor(Math.random()*COLS),Math.floor(Math.random()*rows)]}while(sn.some(s=>s[0]===p[0]&&s[1]===p[1]));orb={p,c:['103,232,249','240,171,252','196,181,253'][Math.floor(Math.random()*3)],t:performance.now()}}
 reset();
 function turn(d){const ld=qd.length?qd[qd.length-1]:dir;if(d[0]===-ld[0]&&d[1]===-ld[1])return;if(d[0]===ld[0]&&d[1]===ld[1])return;if(qd.length<3)qd.push(d);started=true}
 let sx=null,sy=0;cv.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;if(!started)started=true});cv.addEventListener('pointermove',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)<18&&Math.abs(dy)<18)return;turn(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);sx=e.clientX;sy=e.clientY});cv.addEventListener('pointerup',()=>{sx=null});
 const kd=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();turn(m)}};window.addEventListener('keydown',kd);CLEAN.push(()=>window.removeEventListener('keydown',kd));
 function tick(){if(qd.length)dir=qd.shift();const h=sn[0],n=[(h[0]+dir[0]+COLS)%COLS,(h[1]+dir[1]+rows)%rows];if(sn.slice(0,-1).some(s=>s[0]===n[0]&&s[1]===n[1])){over=true;vib([40,60,40]);setTimeout(()=>endScreen(cv.parentNode,score,'ushhh.jx.snk','',gameSnake),500);return}sn.unshift(n);if(n[0]===orb.p[0]&&n[1]===orb.p[1]){score++;scE.textContent=score;vib(15);bursts.push({x:ox+(n[0]+.5)*cs,y:oy+(n[1]+.5)*cs,t:performance.now(),c:orb.c});step=Math.max(70,step-4);place()}else sn.pop()}
 function frame(now){RAF=requestAnimationFrame(frame);const{x,w,h}=F;if(!last)last=now;const dt=now-last;last=now;if(started&&!over){acc+=dt;while(acc>=step&&!over){acc-=step;tick()}}
  x.clearRect(0,0,w,h);x.strokeStyle='rgba(192,132,252,.07)';x.lineWidth=1;for(let i=0;i<=COLS;i++){x.beginPath();x.moveTo(ox+i*cs,oy);x.lineTo(ox+i*cs,oy+rows*cs);x.stroke()}for(let j=0;j<=rows;j++){x.beginPath();x.moveTo(ox,oy+j*cs);x.lineTo(ox+COLS*cs,oy+j*cs);x.stroke()}
  x.globalCompositeOperation='lighter';
  const pu=1+.15*Math.sin(now/200),op=[ox+(orb.p[0]+.5)*cs,oy+(orb.p[1]+.5)*cs],og=x.createRadialGradient(op[0],op[1],0,op[0],op[1],cs*1.1*pu);og.addColorStop(0,'#fff');og.addColorStop(.25,`rgba(${orb.c},1)`);og.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=og;x.beginPath();x.arc(op[0],op[1],cs*1.1*pu,0,TAU);x.fill();
  const P=sn.map(s=>[ox+(s[0]+.5)*cs,oy+(s[1]+.5)*cs]);x.lineCap='round';x.lineJoin='round';
  for(const[wd,a]of[[cs*.95,.12],[cs*.6,.25],[cs*.3,1]]){x.lineWidth=wd;for(let i=1;i<P.length;i++){if(Math.abs(P[i][0]-P[i-1][0])>cs*1.5||Math.abs(P[i][1]-P[i-1][1])>cs*1.5)continue;const k=1-i/P.length;x.strokeStyle=`rgba(${k>.6?'255,255,255':k>.25?'240,171,252':'168,85,247'},${a*(.35+.65*k)})`;x.beginPath();x.moveTo(P[i-1][0],P[i-1][1]);x.lineTo(P[i][0],P[i][1]);x.stroke()}}
  const hg=x.createRadialGradient(P[0][0],P[0][1],0,P[0][0],P[0][1],cs*1.2);hg.addColorStop(0,'#fff');hg.addColorStop(.35,'#f0abfc');hg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=hg;x.beginPath();x.arc(P[0][0],P[0][1],cs*1.2,0,TAU);x.fill();
  bursts=bursts.filter(bu=>{const k=(now-bu.t)/500;if(k>1)return false;for(let i=0;i<12;i++){const a=i/12*TAU,r=k*cs*2.4;x.fillStyle=`rgba(${bu.c},${1-k})`;x.beginPath();x.arc(bu.x+Math.cos(a)*r,bu.y+Math.sin(a)*r,2,0,TAU);x.fill()}return true});
  x.globalCompositeOperation='source-over';
  if(!started&&!over){x.fillStyle='rgba(255,255,255,.85)';x.font='700 16px system-ui';x.textAlign='center';x.fillText(T('Glisse pour commencer','Swipe to start','Desliza para empezar'),w/2,h*.78)}}
 RAF=requestAnimationFrame(frame);const rs=()=>{F=fit(cv);dims()};window.addEventListener('resize',rs);CLEAN.push(()=>window.removeEventListener('resize',rs))}

/* ---------- Défi du jour : bonhomme en pluie d'étoiles ---------- */
const VX={a:null,q:[],on:()=>lsG('ushhh.defiSon',1)!==0,prime(){try{if(!VX.a){VX.a=new Audio();VX.a.setAttribute('playsinline','');VX.a.onended=()=>VX.next()}const a=VX.a;a.muted=true;a.src='audio/defi/'+(L()==='en'?'en':L()==='es'?'es':'fr')+'_00.mp3';const p=a.play();const un=()=>{try{a.pause();a.currentTime=0}catch(_){}a.muted=false};p&&p.then?p.then(un).catch(un):un()}catch(_){}},
 say(i,now){if(!VX.on())return;const l=L()==='en'?'en':L()==='es'?'es':'fr',u='audio/defi/'+l+'_'+String(i).padStart(2,'0')+'.mp3';if(now){VX.q=[]}if(VX.a&&!VX.a.paused&&!VX.a.ended&&VX.busy){if(VX.q.length<2)VX.q.push(u);return}VX.play(u)},
 play(u){try{if(!VX.a){VX.a=new Audio();VX.a.setAttribute('playsinline','');VX.a.onended=()=>VX.next()}VX.busy=1;VX.a.src=u;const p=VX.a.play();p&&p.catch&&p.catch(()=>{VX.busy=0})}catch(_){}},
 next(){VX.busy=0;const u=VX.q.shift();if(u)VX.play(u)},stop(){VX.q=[];VX.busy=0;try{VX.a&&VX.a.pause()}catch(_){}}};

const EX=[
 {k:'squat',n:['Squats','Squats','Sentadillas'],tempo:2.2,ph:[['DESCENDS…','DOWN…','BAJA…'],['REMONTE…','UP…','SUBE…']],
  tips:[['Pieds écartés largeur d’épaules, pointes légèrement ouvertes.','Feet shoulder-width apart, toes slightly out.','Pies al ancho de hombros, puntas un poco abiertas.'],['On descend comme pour s’asseoir sur une chaise.','We go down as if sitting on a chair.','Bajamos como para sentarnos en una silla.'],['Pense à garder les genoux au-dessus des pieds.','Remember to keep your knees above your feet.','Piensa en mantener las rodillas sobre los pies.'],['Pense à garder le dos droit, la poitrine ouverte.','Remember: back straight, chest open.','Piensa en la espalda recta, el pecho abierto.'],['On pousse dans les talons pour remonter.','We push through the heels to come up.','Empujamos con los talones para subir.']],
  ox:.5,oy:.9,sc:1.9,
  bones:[['hl','t',0],['a','k',0],['k','h',0],['a','k',1],['k','h',1],['h','s',0],['s','e',0],['e','w',0],['s','e',1],['e','w',1]],
  A:{hl:[-6,0],a:[0,-4],t:[24,0],k:[1,-50],h:[0,-98],s:[2,-156],hd:[4,-179],e:[24,-154],w:[48,-154]},
  B:{hl:[-6,0],a:[0,-4],t:[24,0],k:[17,-46],h:[-31,-50],s:[10,-92],hd:[24,-111],e:[32,-92],w:[56,-94]}},
 {k:'fente',n:['Fentes','Lunges','Zancadas'],tempo:2.4,ph:[['DESCENDS…','DOWN…','BAJA…'],['REMONTE…','UP…','SUBE…']],
  tips:[['Un grand pas en avant, le buste bien droit.','A big step forward, chest upright.','Un paso largo adelante, el torso recto.'],['Pense à garder le genou avant au-dessus de la cheville.','Remember: front knee above the ankle.','Piensa en la rodilla delantera sobre el tobillo.'],['Le genou arrière descend vers le sol, sans le toucher.','The back knee lowers toward the floor, without touching.','La rodilla trasera baja hacia el suelo, sin tocarlo.'],['Alterne la jambe à chaque fois.','Switch legs each time.','Alterna la pierna cada vez.'],['On pousse dans le talon avant pour remonter.','We push through the front heel to come up.','Empujamos con el talón delantero para subir.']],
  ox:.5,oy:.9,sc:1.8,
  bones:[['hl1','t1',0],['a1','k1',0],['k1','h',0],['h','k2',1],['k2','a2',1],['a2','t2',1],['h','s',0],['s','e',0],['e','w',0]],
  A:{hl1:[-6,0],t1:[24,0],a1:[0,-4],k1:[1,-50],h:[0,-98],k2:[-1,-50],a2:[-2,-4],t2:[20,0],s:[2,-156],hd:[4,-179],e:[4,-128],w:[6,-100]},
  B:{hl1:[40,0],t1:[70,0],a1:[46,-4],k1:[46,-48],h:[0,-50],k2:[-34,-12],a2:[-76,-18],t2:[-86,0],s:[0,-108],hd:[2,-131],e:[2,-80],w:[4,-52]}},
 {k:'pont',n:['Pont fessier','Glute bridge','Puente de glúteo'],tempo:2.4,ph:[['MONTE LE BASSIN…','HIPS UP…','SUBE LA CADERA…'],['REDESCENDS…','LOWER…','BAJA…']],
  tips:[['Sur le dos, genoux pliés, pieds à plat.','Lie on your back, knees bent, feet flat.','Boca arriba, rodillas dobladas, pies planos.'],['On serre les fessiers et on monte le bassin.','We squeeze the glutes and lift the hips.','Apretamos los glúteos y subimos la cadera.'],['Épaules, bassin et genoux forment une ligne.','Shoulders, hips and knees in one line.','Hombros, cadera y rodillas en línea.'],['On tient une seconde en haut.','We hold one second at the top.','Aguantamos un segundo arriba.'],['On redescend doucement, sans se poser.','We lower slowly, without resting.','Bajamos despacio, sin apoyarnos.']],
  ox:.56,oy:.78,sc:1.9,
  bones:[['hl','t',0],['a','k',0],['k','h',0],['a','k',1],['k','h',1],['h','s',0],['s','e',0],['e','w',0]],
  A:{hl:[34,0],t:[58,0],a:[34,-4],k:[0,-40],h:[-40,-8],s:[-96,-8],hd:[-118,-14],e:[-70,-4],w:[-44,-4]},
  B:{hl:[34,0],t:[58,0],a:[34,-4],k:[4,-48],h:[-44,-40],s:[-96,-10],hd:[-118,-15],e:[-70,-4],w:[-44,-4]}}];
const exToday=()=>{const d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return EX[n%EX.length]};
const li=a=>a[L()==='en'?1:L()==='es'?2:0];
function figure(cv,ex,opt){opt=opt||{};let F=fit(cv);const pts=[],N=opt.n||820,dust=[...Array(opt.dust===0?0:110)].map(()=>({x:Math.random(),y:Math.random(),v:.2+Math.random()*.6,s:Math.random()*1.4}));
 for(let i=0;i<N;i++){const head=Math.random()<.12,b=ex.bones[Math.floor(Math.random()*ex.bones.length)];pts.push({head,b,f:Math.random(),ox:(Math.random()-.5)*7,oy:(Math.random()-.5)*7,ang:Math.random()*TAU,rad:Math.random()**.5*11,sx:Math.random(),sy:-.1-Math.random(),dl:Math.random()*.9,tw:Math.random()*7,c:Math.random()})}
 const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
 const st={ph:0,t0:performance.now(),arr:opt.instant?0:2.4,glow:true};
 st.resize=()=>{F=fit(cv)};
 st.draw=(now)=>{const{x,w,h}=F,t=(now-st.t0)/1000,S=Math.min(ex.sc,(Math.min(w,h*1.1))/210),OX=w*ex.ox,OY=h*ex.oy,J={};for(const k in ex.A)J[k]=[lerp(ex.A[k][0],ex.B[k][0],st.ph),lerp(ex.A[k][1],ex.B[k][1],st.ph)];
  x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';for(const d of dust){d.y+=d.v/h;if(d.y>1){d.y=-.02;d.x=Math.random()}x.fillStyle='rgba(165,243,252,.35)';x.fillRect(d.x*w,d.y*h,d.s,d.s*3)}
  const g=x.createRadialGradient(OX,OY+6,0,OX,OY+6,w*.32);g.addColorStop(0,'rgba(34,211,238,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(OX,OY+6,w*.32,14,0,0,TAU);x.fill();
  for(const p of pts){let tx,ty;if(p.head){tx=J.hd[0]*S+OX+Math.cos(p.ang)*p.rad;ty=J.hd[1]*S+OY+Math.sin(p.ang)*p.rad}else{const a=J[p.b[0]],bb=J[p.b[1]],d=p.b[2];tx=lerp(a[0],bb[0],p.f)*S+OX+p.ox-d*9;ty=lerp(a[1],bb[1],p.f)*S+OY+p.oy-d*3}
   const dp=p.head?0:p.b[2],k=st.arr?Math.min(1,Math.max(0,(t-p.dl)/(st.arr-p.dl-.2))):1;let X,Y,al;
   if(k<1){const e=ease(k);X=lerp(p.sx*w,tx,e);Y=lerp(p.sy*h,ty,e);al=.25+.75*e;if(k<.95){x.strokeStyle=`rgba(103,232,249,${.25*e})`;x.lineWidth=1;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y-14*(1-e));x.stroke()}}
   else{X=tx+Math.sin(t*2+p.tw)*.8;Y=ty+Math.cos(t*1.7+p.tw)*.8;al=.55+.45*Math.sin(t*3+p.tw)}
   p.X=X;p.Y=Y;x.fillStyle=`rgba(${p.c<.55?'103,232,249':p.c<.85?'207,250,254':'240,171,252'},${al*(dp?.55:1)})`;x.beginPath();x.arc(X,Y,dp?1:1.5,0,TAU);x.fill()}
  if(st.glow&&t>st.arr){for(const j of Object.keys(J)){if(!/^(k|k1|h|s)$/.test(j))continue;const jx=J[j][0]*S+OX,jy=J[j][1]*S+OY,gg=x.createRadialGradient(jx,jy,0,jx,jy,16);gg.addColorStop(0,'rgba(255,255,255,.7)');gg.addColorStop(1,'rgba(34,211,238,0)');x.fillStyle=gg;x.beginPath();x.arc(jx,jy,16,0,TAU);x.fill()}}
  x.globalCompositeOperation='source-over'};
 st.pts=pts;st.F=()=>F;return st}
function morphEnd(fg,cv,lab,cb){const{x,w,h}=fg.F(),P=fg.pts,N=P.length,C=w/2,CY=h*.46,sc=Math.min(w*.34,h*.3),T0=performance.now();
 const oc=document.createElement('canvas'),ow=Math.round(w),oh=Math.round(h);oc.width=ow;oc.height=oh;const o=oc.getContext('2d');let fs=Math.min(96,w/4.2);o.font='900 '+fs+'px system-ui,-apple-system,sans-serif';o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff';const word=T('BRAVO','WELL DONE','¡BRAVO!');while(o.measureText(word).width>w*.9&&fs>30){fs-=4;o.font='900 '+fs+'px system-ui,-apple-system,sans-serif'}o.fillText(word,ow/2,CY);
 const d=o.getImageData(0,0,ow,oh).data,TX=[];for(let yy=0;yy<oh;yy+=3)for(let xx=0;xx<ow;xx+=3)if(d[(yy*ow+xx)*4+3]>140)TX.push([xx,yy]);
 P.forEach((p,i)=>{p.u=i/N*TAU+Math.random()*.02;p.j1=(Math.random()-.5)*.05;p.j2=(Math.random()-.5)*.05;p.z=Math.sin(p.u)*.28;const t=TX[Math.floor(Math.random()*TX.length)]||[C,CY];p.tx=t[0]+(Math.random()-.5)*1.5;p.ty=t[1]+(Math.random()-.5)*1.5;p.x0=p.X==null?C:p.X;p.y0=p.Y==null?CY:p.Y});
 const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2,lerp=(a,b,t)=>a+(b-a)*t;lab.textContent='';vib([20,40,20]);
 (function loop(now){const t=(now-T0)/1000;if(t>5.4){cb();return}RAF=requestAnimationFrame(loop);x.clearRect(0,0,w,h);
  const sw=Math.sin(t*.8)*.5,cs=Math.cos(sw),ss=Math.sin(sw),cu=(t*1.6)%TAU;
  const k1=ease(Math.min(1,t/1.1)),k2=ease(Math.min(1,Math.max(0,(t-2.4)/1.1)));
  const gl=x.createRadialGradient(C,CY,0,C,CY,sc*1.8);gl.addColorStop(0,`rgba(168,85,247,${.35*k1*(1-k2)})`);gl.addColorStop(.6,`rgba(34,211,238,${.18*k2})`);gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';
  for(const p of P){const dd=1+Math.sin(p.u)**2,ix=Math.cos(p.u)/dd+p.j1,iy=Math.sin(p.u)*Math.cos(p.u)/dd+p.j2;const X3=ix*cs-p.z*ss,Z=ix*ss+p.z*cs,Y3=iy*Math.cos(.38)-Z*Math.sin(.38),Z2=iy*Math.sin(.38)+Z*Math.cos(.38),dz=(Z2+1)/2,du=Math.abs(((p.u-cu+Math.PI*3)%TAU)-Math.PI),cb2=Math.max(0,1-du/.5);
   const ixp=C+X3*sc,iyp=CY+Y3*sc;let X=lerp(lerp(p.x0,ixp,k1),p.tx,k2),Y=lerp(lerp(p.y0,iyp,k1),p.ty,k2);if(k2>=1){X+=Math.sin(t*3+p.u*9)*.5;Y+=Math.cos(t*2.6+p.u*7)*.5}
   const a=k2<1?((.35+dz*.65)+cb2*.8*(1-k2)):(.6+.4*Math.sin(t*4+p.u*13)),col=k2>.5?(p.c<.5?'207,250,254':p.c<.8?'103,232,249':'240,171,252'):(p.c<.5?'233,213,255':'168,85,247');
   x.fillStyle=`rgba(${col},${Math.min(1,a)})`;x.beginPath();x.arc(X,Y,k2>.5?1.3:(.7+dz*1.2+cb2*(1-k2)),0,TAU);x.fill()}
  if(k2>=1){for(let i=0;i<14;i++){const a=i/14*TAU+t*.6,r=sc*1.15+Math.sin(t*3+i)*6;x.fillStyle=`rgba(207,250,254,${.5+.5*Math.sin(t*5+i)})`;x.beginPath();x.arc(C+Math.cos(a)*r*1.2,CY+Math.sin(a)*r*.55,1.6,0,TAU);x.fill()}}
  x.globalCompositeOperation='source-over'})(T0)}
function weekDots(done){const d=new Date(),wd=(d.getDay()+6)%7,mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-wd),lab=T('LMMJVSD','MTWTFSS','LMXJVSD');let h='';for(let i=0;i<7;i++){const x=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i),k=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');h+='<div><i class="'+(done[k]?'ok':i===wd?'td':'')+'"></i>'+lab[i]+'</div>'}return h}
function streak(done){let n=0;const d=new Date();for(let i=0;i<400;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-i),k=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');if(done[k])n++;else if(i>0)break}return n}
function gameDefi(){const ex=exToday(),D=lsG('ushhh.defi',{lvl:1,done:{}}),LV=[10,20,35];const b=shell(T('Le défi <i>du jour</i>','Today’s <i>challenge</i>','El reto <i>del día</i>'),true);
 const date=new Date().toLocaleDateString(L()==='en'?'en-GB':L()==='es'?'es-ES':'fr-FR',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();const st=streak(D.done);
 b.innerHTML='<div class="dh"><small>'+date+'</small><h2>'+li(ex.n)+'</h2><p>'+T('Un nouveau défi chaque jour. Suis le bonhomme, on le fait ensemble.','A new challenge every day. The figure shows you the move, follow its rhythm.','Un reto nuevo cada día. La figura te enseña el movimiento, sigue su ritmo.')+'</p><canvas></canvas></div>'
  +'<div class="dl">'+T('TON NIVEAU','YOUR LEVEL','TU NIVEL')+'</div><div class="dv">'+LV.map((n,i)=>'<button type="button" data-l="'+i+'" class="'+(i===D.lvl?'on':'')+'"><b>'+n+'</b>'+[T('Doux','Easy','Suave'),T('Normal','Normal','Normal'),T('Intense','Intense','Intenso')][i]+'</button>').join('')+'</div>'
  +'<div class="dl">'+T('TA SÉRIE','YOUR STREAK','TU RACHA')+' · '+st+' '+T(st>1?'JOURS':'JOUR',st>1?'DAYS':'DAY',st>1?'DÍAS':'DÍA')+'</div><div class="dw">'+weekDots(D.done)+'</div>'
  +'<div class="dgo"><p>'+(D.done[today()]?T('Déjà fait aujourd’hui. Tu peux le refaire pour le plaisir.','Already done today. You can do it again for fun.','Ya hecho hoy. Puedes repetirlo por gusto.'):T('Ta carte brille en cyan jusqu’à minuit quand tu le réussis.','Your card glows cyan until midnight when you complete it.','Tu tarjeta brilla en cian hasta medianoche cuando lo consigues.'))+'</p><button type="button" class="jbtn">'+T('Lancer','Start','Empezar')+'</button></div>';
 const pc=b.querySelector('.dh canvas'),pv=figure(pc,ex,{instant:true,n:420,dust:0});let t0=performance.now();
 (function loop(now){RAF=requestAnimationFrame(loop);pv.ph=.5-.5*Math.cos((now-t0)/1000/ex.tempo*TAU);pv.glow=false;pv.draw(now)})(t0);
 b.querySelectorAll('.dv button').forEach(x=>x.onclick=()=>{D.lvl=+x.dataset.l;lsS('ushhh.defi',D);b.querySelectorAll('.dv button').forEach(y=>y.classList.toggle('on',y===x))});
 b.querySelector('.dgo .jbtn').onclick=()=>{VX.prime();cancelAnimationFrame(RAF);runDefi(b,ex,LV[D.lvl||0])}}
function runDefi(b,ex,goal){b.innerHTML='<button type="button" class="jsnd" aria-label="Son">'+(VX.on()?'🔊':'🔇')+'</button><div class="js" style="justify-content:center"><div style="text-align:center"><span class="jsc" data-c style="font-size:46px">0</span><span style="color:#a5f3fc;font-size:18px"> / '+goal+'</span><small style="margin-top:4px">'+li(ex.n).toUpperCase()+'</small></div></div><div style="position:relative;flex:1 1 auto;min-height:0;display:flex"><canvas class="jc" style="margin-top:4px"></canvas><div class="dcd"></div></div><div class="dlab"></div><div class="dz"><i>∞</i><p>'+li(ex.tips[0])+'</p></div><div class="jhint" style="margin-top:12px">'+T('Suis le bonhomme : le défi se termine tout seul à ','Follow the figure: the challenge ends by itself at ','Sigue la figura: el reto termina solo a las ')+goal+'</div>';
 const sb2=b.querySelector('.jsnd');sb2.onclick=()=>{const v=VX.on()?0:1;lsS('ushhh.defiSon',v);sb2.textContent=v?'🔊':'🔇';if(!v)VX.stop()};const cv=b.querySelector('canvas'),cd=b.querySelector('.dcd'),cE=b.querySelector('[data-c]'),lab=b.querySelector('.dlab'),zp=b.querySelector('.dz p');
 const fg=figure(cv,ex);const rs=()=>fg.resize();window.addEventListener('resize',rs);CLEAN.push(()=>window.removeEventListener('resize',rs));
 let start=0,count=0,lastHalf=-1,done=false,cdn=4,tip=0;const C0=performance.now(),vb=1+5*Math.max(0,EX.indexOf(ex));
 function frame(now){RAF=requestAnimationFrame(frame);const tt=(now-C0)/1000;
  if(!start){const n=3-Math.floor(tt-fg.arr);if(tt>fg.arr){cd.textContent=n>0?n:'';if(n!==cdn){cdn=n;vib(20)}}if(tt>=fg.arr+3){start=now;cd.textContent='';VX.say(0,1);VX.say(vb)}fg.draw(now);return}
  const c=(now-start)/1000/ex.tempo;fg.ph=.5-.5*Math.cos(c*TAU);const half=Math.floor(c*2);if(half!==lastHalf){lastHalf=half;vib(25);lab.textContent=li(ex.ph[half%2])}
  const reps=Math.floor(c);if(reps>count){count=reps;cE.textContent=count;const nt=Math.min(ex.tips.length-1,1+Math.floor(count/Math.max(1,goal/4)));if(goal-count<=3&&goal-count>0){zp.textContent=T('On en fait encore '+(goal-count)+', ensemble.','Just '+(goal-count)+' more, together.','Vamos con '+(goal-count)+' más.');VX.say(16+(3-(goal-count)),1)}else if(nt!==tip){tip=nt;zp.textContent=li(ex.tips[tip]);VX.say(vb+tip)}if(count>=goal&&!done){done=true;fg.ph=0;fg.draw(now);cancelAnimationFrame(RAF);b.querySelector('.dz').style.visibility='hidden';b.querySelector('.jhint').style.visibility='hidden';VX.say(19,1);morphEnd(fg,cv,lab,()=>success(b,ex,goal));return}}
  fg.draw(now)}
 RAF=requestAnimationFrame(frame)}
function success(b,ex,goal){const count=goal,D=lsG('ushhh.defi',{lvl:1,done:{}}),ok=true;D.total=(D.total||0)+1;if(ok){D.done[today()]=1;lsS('ushhh.defi',D);lsS('ushhh.defiGlow',today())}const st=streak(D.done);
 b.innerHTML='<div style="position:relative;height:38%;min-height:180px"><canvas class="jc" style="height:100%;margin:0"></canvas></div><div style="text-align:center"><h2 style="margin:6px 0 0;font-size:26px">'+T('Défi réussi','Challenge complete','Reto conseguido')+'</h2><p style="margin:6px 12px 0;color:#ffffffb0;font-size:13.5px">'+count+' '+li(ex.n).toLowerCase()+'. '+T('Ta carte brille en cyan jusqu’à minuit.','Your card glows cyan until midnight.','Tu tarjeta brilla en cian hasta medianoche.')+'</p></div>'
  +'<div class="drw" style="margin-top:18px"><div><b>'+count+'</b><small>'+T('répétitions','reps','repeticiones')+'</small></div><div><b>'+D.total+'</b><small>'+T('défis réussis','challenges done','retos logrados')+'</small></div><div><b>'+st+' '+T('j','d','d')+'</b><small>'+T('de série','streak','de racha')+'</small></div></div>'
  +'<div class="dgo" style="margin-top:auto"><button type="button" class="jbtn" data-s>'+T('Partager mon défi','Share my challenge','Compartir mi reto')+'</button><button type="button" class="jbtn g" data-c>'+T('Fermer','Close','Cerrar')+'</button></div>';
 b.querySelector('[data-c]').onclick=close;const sb=b.querySelector('[data-s]');if(!ok||!navigator.share)sb.style.display='none';else sb.onclick=()=>{navigator.share({text:T('Défi du jour réussi sur ushhh. : ','Today’s challenge done on ushhh.: ','Reto del día conseguido en ushhh.: ')+count+' '+li(ex.n).toLowerCase()+' ∞',url:'https://ushhh.com'}).catch(()=>{})};
 if(ok)vib([30,50,30,50,80]);
 const cv=b.querySelector('canvas');let F=fit(cv);const P=[...Array(900)].map(()=>{const u=Math.random()*TAU,[p,q]=lem(u);return{u,p:p+(Math.random()-.5)*.05,q:q+(Math.random()-.5)*.05,z:Math.sin(u)*.28,c:Math.random(),tw:Math.random()*7}}),star=[...Array(160)].map(()=>({a:Math.random()*TAU,r:.35+Math.random()*.6,s:Math.random()*1.8,c:Math.random()}));const T0=performance.now();
 (function loop(now){RAF=requestAnimationFrame(loop);const{x,w,h}=F,t=(now-T0)/1000,C=w/2,CY=h/2,sc=Math.min(w*.3,h*.55),sw=Math.sin(t*.5)*.42,cs=Math.cos(sw),ss=Math.sin(sw),cu=(t*1.2)%TAU;x.clearRect(0,0,w,h);const g=x.createRadialGradient(C,CY,0,C,CY,sc*1.8);g.addColorStop(0,'rgba(34,211,238,.32)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';
  for(const s of star){x.fillStyle=`rgba(${s.c<.5?'103,232,249':'240,171,252'},${.3+.4*Math.sin(t*2+s.a*5)})`;x.beginPath();x.arc(C+Math.cos(s.a+t*.05)*s.r*w*.5,CY+Math.sin(s.a+t*.05)*s.r*h*.5,s.s,0,TAU);x.fill()}
  const e=Math.min(1,t/1.2);for(const p of P){let X=p.p*cs-p.z*ss,Z=p.p*ss+p.z*cs;const Y=p.q*Math.cos(.38)-Z*Math.sin(.38),Z2=p.q*Math.sin(.38)+Z*Math.cos(.38),dz=(Z2+1)/2,du=Math.abs(((p.u-cu+Math.PI*3)%TAU)-Math.PI),cb=Math.max(0,1-du/.5),al=((.3+dz*.7)*(.7+.3*Math.sin(t*3+p.tw))+cb*.8)*e;x.fillStyle=`rgba(${p.c<.5?'207,250,254':'34,211,238'},${Math.min(1,al)})`;x.beginPath();x.arc(C+X*sc*(.6+.4*e),CY+Y*sc*(.6+.4*e),(.6+dz*1.2+cb)*Math.max(.6,sc/70),0,TAU);x.fill()}
  x.globalCompositeOperation='source-over'})(T0)}

window.ushJeux={open(k){try{k==='inf'?gameInf():k==='snk'?gameSnake():gameDefi()}catch(e){try{window.ushErr&&window.ushErr('jeux',String(e&&e.message||e))}catch(_){}close()}},close};
})();
