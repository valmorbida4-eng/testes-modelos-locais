// Serve para qualquer cubo: arrasta os mesmos pontos com o cubo resolvido e no padrao xadrez (cores opostas nas arestas). 'so_resolvido' = ponto que so gira com o cubo resolvido.
// Uso: node avalia-arraste-xadrez.js arquivo.html
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');const arq=path.resolve(process.argv[2]);const S=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const pf=fs.mkdtempSync(path.join(os.tmpdir(),'cuboc-')),porta=9300+Math.floor(Math.random()*600);
const ch=cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port='+porta,'--user-data-dir='+pf,'--no-first-run','--window-size=1280,800','about:blank'],{stdio:'ignore'});const o={arquivo:path.basename(arq)};
try{let t;for(let i=0;i<40&&!t;i++){await S(250);try{t=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(x=>x.type=='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){P[m.id](m);delete P[m.id]}};
const c=(m,p={})=>new Promise(r=>{P[++id]=r;ws.send(JSON.stringify({id,method:m,params:p}))}),js=async x=>(await c('Runtime.evaluate',{expression:x,returnByValue:true})).result.result.value;
const mouse=(type,x,y,b)=>c('Input.dispatchMouseEvent',{type,x,y,button:type=='mouseMoved'&&!b?'none':'left',buttons:b?1:0,clickCount:1});
await c('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});await c('Page.enable');
const pts=[];for(let y=230;y<=590;y+=60)for(const x of [500,590,720,790])pts.push([x,y]);o.pontos=pts.length;o.gira_resolvido=0;o.gira_xadrez=0;o.so_resolvido=[];
for(const [x,y] of pts){const r=[];for(const mov of ["","U2 D2 R2 L2 F2 B2"]){await c("Page.navigate",{url:"file:///"+arq.replace(/\\/g,"/")});await S(450);await js("cubo.reiniciar();cubo.aplicar("+JSON.stringify(mov)+")");await S(120);const a=await js("cubo.estado()");
await mouse("mouseMoved",x,y);await mouse("mousePressed",x,y,1);for(let i=1;i<=5;i++){await mouse("mouseMoved",x+4*i/5,y+60*i/5,1);await S(15)}await mouse("mouseReleased",x+4,y+60);await S(480);r.push((await js("cubo.estado()"))!==a)}
if(r[0])o.gira_resolvido++;if(r[1])o.gira_xadrez++;if(r[0]&&!r[1])o.so_resolvido.push(x+","+y)}
ws.close()}catch(e){o.falha=String(e)}console.log(JSON.stringify(o));ch.kill();setTimeout(()=>{try{fs.rmSync(pf,{recursive:true,force:true})}catch{}process.exit()},600)})();
