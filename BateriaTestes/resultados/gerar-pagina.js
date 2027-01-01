// Gera ../../resultados.html a partir das tabelas .md desta pasta. Uso: node gerar-pagina.js
const fs=require('fs');const le=f=>fs.readFileSync(f,'utf8').replace(/\r/g,'');
const limpa=s=>s.replace(/\*\*|`/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').trim();
// devolve as linhas da 1ª tabela depois do título que começa com t
function tabela(txt,t){const i=txt.indexOf('\n'+t);if(i<0)throw Error('título não achado: '+t);const L=txt.slice(i+1).split('\n').slice(1);const a=L.findIndex(l=>l.startsWith('|'));const b=[];for(let k=a;k<L.length&&L[k].startsWith('|');k++)b.push(L[k].split('|').slice(1,-1).map(limpa));return b.slice(2)}
const num=s=>{const m=s.replace(/\./g,'').match(/\d+(?:,\d+)?/g);if(!m)throw Error('sem número: '+s);const n=m.map(x=>+x.replace(',','.'));return n.reduce((a,b)=>a+b)/n.length};
const R=le('README.md'),P=le('placas-alugadas/COMPARACAO-DAS-PLACAS.md'),M=le('placas-alugadas/COMPARACAO-MUSE-GLIMMER.md'),N=le('placas-alugadas/COMPARACAO-NANO-Q4.md'),B=le('placas-alugadas/COMPARACAO-BASALT-DUAS-PLACAS.md');
const rank=tabela(R,'## Ranking de inteligência').map(c=>({pos:+c[0],modelo:c[1],onde:c[2],dif:c[3],prog:c[4],com:c[5]}));
// Nome completo de cada máquina: processador, placa e RAM
const MAQ={'Notebook RTX 3060 6 GB':['Ryzen 7 6800H, RTX 3060 Laptop 6 GB, 32 GB de RAM',6],'Notebook Ryzen 3700U, sem placa dedicada':['Ryzen 7 3700U, sem placa dedicada, 18 GB de RAM',0],'RTX 2070 8 GB, i3 e 16 GB':['i3-8100, RTX 2070 8 GB, 16 GB de RAM',8],'RTX 2070 8 GB, i7 e 32 GB':['i7-9700K, RTX 2070 8 GB, 32 GB de RAM',8],'RTX 2070 8 GB, VM Linux':['i7-11700K, RTX 2070 8 GB, 32 GB de RAM',8],'RX 6600 8 GB':['Ryzen 5 PRO 4650G, RX 6600 8 GB, 32 GB de RAM',8],'Tesla T4 15 GB':['2 vCPU, Tesla T4 15 GB, 12,7 GB de RAM',16],'NVIDIA L4 24 GB':0,'NVIDIA A100 80 GB':0,'RTX 5090 32 GB':0,'RTX PRO 6000 96 GB':0};
const faixa=s=>{const v=[...s.matchAll(/(\d+)(?: a (\d+))?(?: e (\d+))? GB(?! de RAM)/g)].flatMap(m=>{const a=+m[1],b=+(m[2]||m[3]||m[1]);return m[2]?[6,8,10,12,16,24].filter(x=>x>=a&&x<=b):[a,b]});return [...new Set(v.map(x=>x===15?16:x===10?12:x>24?32:x))]};
const escolha=tabela(R,'## Melhor escolha por máquina').map(c=>{const m=MAQ[c[1]];return{grupo:c[0],maq:m?m[0]:c[1].replace(/^([^:]+): (.*)$/,'$2 ($1)'),vram:m?[m[1]]:faixa(c[1]),uso:c[2],alt:c[3],ev:c[4]}});
const V=[];const ad=(placa,modelo,motor,texto,grupo,obs='')=>V.push({placa,modelo:modelo.replace(/^Mistral 5 Nano,/,'Mistral 5 Nano 95B,').replace('gpt-oss-20b','gpt-oss 20B').replace(/^Nemotron 30B/,'Nemotron 3.5 Lightning 30B'),motor,texto:texto.replace(/ ?tok\/s/g,''),v:num(texto.split('(')[0]),grupo,obs});
// Próprias e Colab. A frase usada precisa existir no README, senão o gerador para.
const prova=(t)=>{if(!limpa(R).includes(t))throw Error('não está no README: '+t)};
const own=(placa,l)=>l.forEach(([mo,mt,tx,pr,ob])=>{prova(pr);ad(placa,mo,mt,tx,'bateria',ob)});
const vm='i7-11700K, RTX 2070 8 GB, 32 GB de RAM';
for(const c of tabela(R,'## Ranking de velocidade')){ad(vm,c[1],'',c[2],'bateria',/Bonsai/.test(c[1])?'resposta curta, com rascunho; 48,8 sem rascunho':'');if(/DeepSeek|Hy4/.test(c[3]||''))ad('RTX 3090 24 GB',c[3],'Strata',c[4],'comuns','com 96 GB de RAM livres')}
own('Ryzen 7 6800H, RTX 3060 Laptop 6 GB, 32 GB de RAM',[['Tiel Coder 35B','PolyStrata','56 a 58','Longa 22/22 a 56–58 tok/s'],['Qwen4 35B','llama.cpp','32 a 36','Qwen4 21/22 a 32–36']]);
own('i7-9700K, RTX 2070 8 GB, 32 GB de RAM',[['Tiel Coder 35B','PolyStrata','77','Tiel e Ornith 22/24 a 77 e 73'],['Qwen4 35B','PolyStrata','74','longa 24/24 a 74 tok/s'],['Ornith 1.5 35B','PolyStrata','73','Tiel e Ornith 22/24 a 77 e 73'],['Ternary Bonsai PTQ1_0','PrismML','48','9/10 nos testes novos, 48 tok/s','resposta curta; cerca de 41 nos testes difíceis']]);
own('i3-8100, RTX 2070 8 GB, 16 GB de RAM',[['Inkling 2 Mini','PolyStrata','37','Inkling 23/24 a 37'],['Qwen4 35B','llama.cpp','25 a 29','Longa 24/24 a 25–29 tok/s']]);
own('Ryzen 5 PRO 4650G, RX 6600 8 GB, 32 GB de RAM',[['Tiel Coder 35B','PolyStrata','42 a 57','Tiel 23/24 a 42–57'],['Qwen4 35B','PolyStrata','31 a 43','Longa 24/24 a 31–43 tok/s']]);
own('Ryzen 7 3700U, sem placa dedicada, 18 GB de RAM',[['LFM2.5 24B','llama.cpp','11,2','LFM2.5 14/16 a 11,2'],['Gemma 4 E4B','llama.cpp','6','Gemma 15/16 a ~6 tok/s']]);
own('2 vCPU, Tesla T4 15 GB, 12,7 GB de RAM',[['Gemma 4 E4B','llama.cpp','49,5','Gemma 48/52 a 49,5'],['Ternary Bonsai PTQ1_0','PrismML','38,2','50/52 a 38,2 tok/s']]);
own('NVIDIA L4 24 GB',[['Nemotron 3.5 Lightning 30B','','73,8','50/52 a 73,8 tok/s'],['Gemma 4 31B','','13,3','Gemma 51/52 a 13,3']]);
own('NVIDIA A100 80 GB',[['Mistral 5 Nano 95B, 4 bits','','92,3','52/52 a 92,3 tok/s']]);
// Alugadas, perguntas comuns
for(const c of tabela(P,'## Velocidade em perguntas comuns')){const pl=c[0]==='RTX 2070 8 GB'?'RTX 2070 8 GB (alugada)':c[0];[['Tiel Coder 35B','PolyStrata'],['Ornith 1.5 35B','PolyStrata'],['Qwen4 35B','PolyStrata'],['Gemma 4 E4B','llama.cpp']].forEach(([m,e],i)=>{if(/\d/.test(c[i+1]))ad(pl,m,e,c[i+1],'comuns')});const x=c[5].match(/^(.*) (\d+)$/);if(x)ad(pl,x[1],'llama.cpp',x[2],'comuns')}
const basalt={};for(const c of tabela(P,'## Basalt')){const pl=c[0].replace(/ \([a-c]\)$/,'');const v=c[2].split('/')[0].trim();if(!basalt[pl]||num(v)>num(basalt[pl]))basalt[pl]=v}
for(const c of tabela(B,'## Um modelo por vez')){const u=c[0].match(/^1× (RTX 50\d0(?: Ti)?)(, placa inteira)?$/);if(u){const pl=u[1]+(u[1]==='RTX 5090'?' 32 GB':' 16 GB');if(/\d/.test(c[2])&&!basalt[pl])basalt[pl]=c[2];if(u[1]==='RTX 5090')ad(pl,'Mistral 5 Nano 95B, 2 bits','PolyStrata',c[3].split(' (')[0],'comuns')}const d=c[0].match(/^2× (.*)$/);if(d){const pl='2× '+d[1]+' 16 GB',u1='o modelo usa só uma das placas';ad(pl,'Qwen4 35B','PolyStrata',c[1],'comuns',u1);if(/\d/.test(c[2]))ad(pl,'Qwen4 35B','Basalt',c[2],'comuns',u1);ad(pl,'Mistral 5 Nano 95B, 2 bits','PolyStrata',c[3],'comuns',u1)}}
for(const pl in basalt)ad(pl,'Qwen4 35B','Basalt',basalt[pl],'comuns','arquivo próprio do Basalt');
for(const c of tabela(M,'## O que usar em cada placa'))ad(c[0],'Muse Glimmer 30B, '+c[1],c[2],c[4],'comuns',c[3]==='não'?'':'com rascunho');
for(const c of tabela(N,'## Resultado com o motor escolhido'))ad(c[0],'Mistral 5 Nano 95B, 4 bits','PolyStrata',c[1],'comuns','com 64 GB de RAM');
const J=o=>JSON.stringify(o).replace(/</g,'\\u003c');
let h=le('pagina-modelo.html');for(const [k,o] of [['RANK',rank],['ESC',escolha],['VEL',V]]){const a=`/*${k}*/[]`;if(h.split(a).length!==2)throw Error(a);h=h.replace(a,()=>J(o))}
fs.writeFileSync('../../resultados.html',h);
console.log('ranking',rank.length,'máquinas',escolha.length,'velocidades',V.length,'placas',new Set(V.map(v=>v.placa)).size);
if(process.argv[2]){for(const e of escolha)console.log(e.vram.join(','),'|',e.maq);for(const v of V)console.log([v.placa,v.modelo,v.motor,v.texto,v.v,v.obs].join(' | '))}
