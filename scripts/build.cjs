// Build standalone browser/CommonJS bundle from the same modules; no dependencies.
const fs = require('node:fs'); const path = require('node:path');
const root = path.resolve(__dirname,'..');
const files = fs.readdirSync(path.join(root,'src')).filter(f=>f.endsWith('.cjs'));
const modules = files.map(f=>`${JSON.stringify('./'+f)}: function(module,exports,require){\n${fs.readFileSync(path.join(root,'src',f),'utf8')}\n}`).join(',\n');
const bundle = `/* FinanceRatios 2.0.0 | (c) 2015 Bernard Avenatti | MIT */\n(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FinanceRatios=root.fR=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){const modules={${modules}};const cache={};function require(id){if(!cache[id]){const m=cache[id]={exports:{}};modules[id](m,m.exports,require);}return cache[id].exports;}return require('./index.cjs');});\n`;
// Conservative line compaction, not identifier mangling. Source has no multiline strings.
const compact = bundle.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//')).join('\n').replace(/\/\*[\s\S]*?\*\//g, (m,i)=>i===0?m:'');
for(const dir of ['','dist']){fs.mkdirSync(path.join(root,dir),{recursive:true});fs.writeFileSync(path.join(root,dir,'FinanceRatios.js'),bundle);fs.writeFileSync(path.join(root,dir,'FinanceRatios.min.js'),compact+'\n');}
