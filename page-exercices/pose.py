import re,sys
SRC,OUT=sys.argv[1],sys.argv[2];s=open(SRC,encoding='utf8').read()
def r(a,b,n=1):
    global s;assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
# vraie section
r('<section class="v" id="v-exos"><div class="wrap"><div id="xoRootOld"></div></div></section>','<section class="v" id="v-exos"><div class="wrap"><div id="xoRoot"></div><div id="xcC" hidden></div></div></section>')
i=s.index(" {const d2=document.createElement('details');d2.className='bxd bxall'");j=s.index("frag.push(d2);",i);k=s.index("\n",j);s=s[:i]+s[k+1:]
# routage
r("if(location.hash==='#exos'){history.replaceState(null,'','#sportex')}","if(location.hash==='#sportcours'){history.replaceState(null,'','#exos')}")
r("BX=location.hash==='#sportex'?2:location.hash==='#sportcours'?3:0;let v=","BX=location.hash==='#sportex'?2:0;let v=")
r("bilan:'aujourdhui',progres:'aujourdhui'}[v]||v;document","bilan:'aujourdhui',progres:'aujourdhui',exos:'sport'}[v]||v;document")
r("if(v==='exos')renderExos();if(v==='shop')","document.body.classList.toggle('xcp',v==='exos');if(v==='exos'){if(!window._xcKeepK){xcK=null;xoG=null;xoE=null}window._xcKeepK=0;renderSport();renderExos()}if(v==='shop')")
r("HB=['#sport','#sportex','#sportcours'];","HB=['#sport'];")
r("xoG='abs';xoE=null;location.hash='exos';setTimeout(()=>{renderExos();window.scrollTo(0,0)},60)","xoG='abs';xoE=null;if(location.hash==='#exos')renderExos();else{window._xcKeepK=1;location.hash='exos'}")
# bibliothèque
a=s.index(" R.innerHTML=`<h1>Exercices</h1><p class=\"mut\">Tous les mouvements");b=s.index("\n",a);s=s[:a]+" xcHome(R)}"+s[b:]
r("function renderExos(){const R=$('#xoRoot');if(!R)return;if(xoG==='abs'&&window.ushAb){xoE=null;window.ushAb.tab(R);return}","""function renderExos(){const R=$('#xoRoot');if(!R)return;xcPlace();const C=$('#xcC'),K=!xoG&&xcK&&XCO.find(c=>c[0]===xcK);C.hidden=!K;if(K){C.querySelectorAll('.xcb').forEach(b=>{b.hidden=b.dataset.xcb!==xcK});const d=K[4]?K[4]():'';R.innerHTML=`<div class="xcp2" data-noi18n>${xcTop('data-xc-bk="1"')}<div class="xchero"><img src="img/${K[1]}.jpg" alt=""><div><h1>${K[3]()}</h1><p>${d||xcSum(K)}</p></div></div></div>`;return}if(xoG==='abs'&&window.ushAb){xoG=null;xcHome(R);window.ushAb.tab(R);return}""")
s=s.replace('<button class="xoback" data-xo-back="1">‹ Retour</button>','<div style="padding-top:max(12px,env(safe-area-inset-top))"><button class="xoback xcbk" data-xo-back="1">‹ Retour</button></div>')
r("let xoG=null,xoE=null;","let xoG=null,xoE=null;\n"+open('/home/claude/v524/page.js').read())
# les gestes de Bouger valent aussi ici
r("$('#v-sport').addEventListener('click',e=>{const b=e.target.closest('[data-absv]')","const SPZ={addEventListener(t,f){['#v-sport','#v-exos'].forEach(q=>$(q).addEventListener(t,f))}};\nSPZ.addEventListener('click',e=>{const b=e.target.closest('[data-absv]')")
r("$('#v-sport').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;\n if(b.dataset.sd)","SPZ.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;\n if(b.dataset.sd)")
r("$('#v-sport').addEventListener('change',e=>{const t=e.target;if(t.id==='runOn')","SPZ.addEventListener('change',e=>{const t=e.target;if(t.id==='runOn')")
# corde : même style que les autres
r("""<div class="card" style="${on?'background:var(--pink);color:#fff':''}"><h3>${R.n}</h3>""","""<div class="card${on?' rec':''}"><h3>${R.n}</h3>""")
# carte de Bouger
r("if(k==='ex'){const a=document.querySelector('#v-sport .bseg a[data-bs=\"2\"]');if(a)a.click();else location.hash='sportex';return}","if(k==='ex'){location.hash='exos';return}")
# infos déplacées dans le petit i
r('<div class="card" style="margin-top:14px">\n <div style="display:none"><div class="days" id="sDays">','<div class="card" id="xcKeep" style="display:none">\n <div style="display:none"><div class="days" id="sDays">')
# détail de la séance
r('<div id="sStart"></div><h1 id="sTitle">Sport</h1>','<div class="sxtop"><button type="button" class="xoback xcbk" data-xc-out="1">‹ Retour</button><h1 id="sxH" data-noi18n></h1></div><div id="sStart"></div><h1 id="sTitle">Sport</h1>')
s=s.replace(" La séance conseillée pour aujourd’hui est en rose.","").replace(" La séance en rose est ton retour au calme conseillé aujourd’hui.","")
r("un(v,'.bxback,[data-xo-back],","un(v,'.bxback,[data-xo-back],[data-xc-bk],")
r("RT={aujourdhui:","RT={exos:'Exercices et cours (5 cours guidés et tous les exercices par muscle)',sportex:'détail de la séance du jour, exercice par exercice',aujourdhui:")
r("document.body.classList.toggle('bgx',on);","document.body.classList.toggle('bgx',on);{const x=$('#sxH');if(x)x.textContent=window.t3('Ma séance, exercice par exercice','My workout, exercise by exercise','Mi sesión, ejercicio a ejercicio')}")
# Évolution : retour à l'écran d'avant
k=s.rindex('</body>');s=s[:k]+'<style id="v524xc">'+open('/home/claude/v524/page.css').read()+'</style>'+s[k:]
open(OUT,'w',encoding='utf8').write(s)
