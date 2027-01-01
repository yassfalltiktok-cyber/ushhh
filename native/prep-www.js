// Copie l'app web (dossier parent) dans www/ et ajoute la couche native.
const fs=require('fs'),path=require('path');
const SRC=path.resolve(process.env.USHHH_SRC||path.join(__dirname,'..')),OUT=path.join(__dirname,'www');
const SKIP=new Set(['native','.github','.git','_proj','test_dbg.html','preview.html','index_es_preview.html','README.md','CNAME','sw.js','node_modules','complements-yas-sauvegarde.txt','hey_zaira.json','oww-emb.onnx','oww-mel.onnx','hey-zaira.html']);
const skipRe=/^(index_es_v\d+\.html|ref-perso-.*)$/;
fs.rmSync(OUT,{recursive:true,force:true});
function cp(a,b){for(const n of fs.readdirSync(a)){if(a===SRC&&(SKIP.has(n)||skipRe.test(n)))continue;if(n.startsWith('.'))continue;const s=path.join(a,n),d=path.join(b,n);if(fs.statSync(s).isDirectory()){fs.mkdirSync(d,{recursive:true});cp(s,d)}else fs.copyFileSync(s,d)}}
fs.mkdirSync(OUT,{recursive:true});cp(SRC,OUT);
fs.copyFileSync(path.join(__dirname,'native.js'),path.join(OUT,'native.js'));
const ix=path.join(OUT,'index.html');let h=fs.readFileSync(ix,'utf8');
if(!h.includes('native.js'))h=h.replace(/<head>/i,'<head><script src="native.js"></script>');
fs.writeFileSync(ix,h);console.log('www prête');
