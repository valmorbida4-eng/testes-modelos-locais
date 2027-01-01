// Arrasta com mouse real adesivos das 6 cores na posicao da frente. Uso: node avalia-arraste-cores.js arquivo.html
// U2 traz azul e laranja para a linha de cima de F e R; x2-equivalente por "R2 L2" traz amarelo a U nas colunas laterais.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');const arq=path.resolve(process.argv[2]);const S=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const pf=fs.mkdtempSync(path.join(os.tmpdir(),'cuboc-')),porta=9300+Math.floor(Math.random()*600);
const ch=cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port='+porta,'--user-data-dir='+pf,'--no-first-run','--window-size=1280,800','about:blank'],{stdio:'ignore'});const o={arquivo:path.basename(arq)};
try{let t;for(let i=0;i<40&&!t;i++){await S(250);try{t=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(x=>x.type=='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){P[m.id](m);delete P[m.id]}};
const c=(m,p={})=>new Promise(r=>{P[++id]=r;ws.send(JSON.stringify({id,method:m,params:p}))}),js=async x=>(await c('Runtime.evaluate',{expression:x,returnByValue:true})).result.result.value;
const mouse=(type,x,y,b)=>c('Input.dispatchMouseEvent',{type,x,y,button:type=='mouseMoved'&&!b?'none':'left',buttons:b?1:0,clickCount:1});
await c('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});await c('Page.enable');
const casos=[['verde','',534,343,60,16],['azul','U2',534,343,60,16],['vermelho','',725,367,50,-24],['laranja','U2',725,367,50,-24],['branco','',474,247,70,14],['amarelo','R2 L2',474,247,70,14]];
for(const [cor,mov,x,y,dx,dy] of casos){await c('Page.navigate',{url:'file:///'+arq.replace(/\\/g,'/')});await S(900);await js(`cubo.reiniciar();cubo.aplicar(${JSON.stringify(mov)})`);await S(300);const a=await js('cubo.estado()');
await mouse('mouseMoved',x,y);await mouse('mousePressed',x,y,1);for(let i=1;i<=6;i++){await mouse('mouseMoved',x+dx*i/6,y+dy*i/6,1);await S(20)}await mouse('mouseReleased',x+dx,y+dy);await S(700);o[cor]=(await js('cubo.estado()'))!==a?'gira':'NAO GIRA'}
ws.close()}catch(e){o.falha=String(e)}console.log(JSON.stringify(o));ch.kill();setTimeout(()=>{try{fs.rmSync(pf,{recursive:true,force:true})}catch{}process.exit()},600)})();
