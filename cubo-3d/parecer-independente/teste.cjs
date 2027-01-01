const fs=require('fs'),path=require('path'),home=require('os').homedir(),pw=require(home+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),url=require('url')
process.chdir(__dirname)
const f='URFDLB',sol=[...f].map(x=>x.repeat(9)).join(''),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]]
const grid=Array.from(sol,(c,i)=>{let x=i%3-1,y=1-Math.floor(i%9/3);return [[ [x,1,-y],[1,y,-x],[x,y,1],[x,-1,y],[-1,y,x],[-x,y,-1] ][f.indexOf(c)],norm[f.indexOf(c)]]})
const idx=new Map(grid.map((g,i)=>[String(g),i]))
function ref(seq,start=sol){let s=[...start];for(let m of seq.split(' ')){let n=norm[f.indexOf(m[0])],rot=v=>v.map((x,i)=>n[i]*dot(v,n)+v[(i+1)%3]*n[(i+2)%3]-v[(i+2)%3]*n[(i+1)%3]);for(let t=0;t<({"'":3,2:2}[m[1]]||1);t++){let a=s.slice();grid.forEach(([p,v],i)=>{if(dot(n,p)==1)s[idx.get(String([rot(p),rot(v)]))]=a[i]})}}return s.join('')}
if(ref('R')!='UUFUUFUUFRRRRRRRRRFFDFFDFFDDDBDDBDDBLLLLLLLLLUBBUBBUBB')throw Error()
const moves=[...f].flatMap(x=>[x,x+"'",x+'2']),tests=[...moves,"R U R' U2","R U R' U' ".repeat(6).trim(),Array.from({length:241},(_,i)=>moves[(i*7+Math.floor(i/5))%18]).join(' ')]
let files=['Models-Cloud','Models-Ferramentas','pc-remoto','rtx-2070-i7-11700k','avaliacao-1558'].flatMap(d=>fs.readdirSync('../'+d,{recursive:true}).map(x=>d+'/'+x.replaceAll('\\','/')).filter(x=>x.endsWith('.html')&&!/\/avaliacao\/|\/part-/.test(x))).concat(fs.readdirSync('..').filter(x=>/^cubo.*html$/.test(x))).sort()
let list=[],seen=new Map
for(let file of files){let src=fs.readFileSync('../'+file),hash=require('crypto').createHash('sha256').update(src).digest('hex');if(seen.has(hash)){seen.get(hash).copies.push(file);continue}
let r={id:list.length,file,copies:[],hash,size:src.length};list.push(r);seen.set(hash,r)}
fs.writeFileSync('lista.json',JSON.stringify(list,null,1))
async function launch(){return pw.chromium.launch({executablePath:home+'/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})}
module.exports={list,launch,ref,sol,moves}
if(require.main===module)(async()=>{let b=await launch(),q=list.filter(r=>!fs.existsSync(r.id+'.json'));console.log(list.length,q.length)
async function run(){while(q.length){let r=q.shift(),p=await b.newPage({offline:true,viewport:{width:1100,height:760}}),timer=setTimeout(()=>p.close().catch(()=>{}),18000);p.on('pageerror',e=>r.error??=e.message.slice(0,150));p.on('request',a=>{if(/^https?:/.test(a.url()))r.external=true})
try{
await p.addInitScript(()=>{let out=window.audit={draw:0,depth:false,shader:false};for(let C of [WebGLRenderingContext,WebGL2RenderingContext])for(let k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','linkProgram','enable']){let old=C.prototype[k];if(old)C.prototype[k]=function(...a){let v=old.apply(this,a);if(k.startsWith('draw'))out.draw++;if(k=='linkProgram'&&this.getProgramParameter(a[0],this.LINK_STATUS))out.shader=true;if(k=='enable'&&a[0]==this.DEPTH_TEST)out.depth=true;return v}}})
await p.goto(url.pathToFileURL(path.resolve('..',r.file)).href,{timeout:5500});await p.waitForTimeout(260)
Object.assign(r,await p.evaluate(({tests,sol})=>{let c=window.cubo,d={...audit,buttons:[...document.querySelectorAll('button')].map(x=>x.innerText||x.title),api:!!c,pass:0};try{d.init=c.estado()===sol&&c.resolvido()===true;for(let [s,v] of tests){c.reiniciar();c.aplicar(s);if(c.estado()===v&&c.resolvido()===(v===sol))d.pass++;else d.fail??=s.slice(0,40)}c.reiniciar();d.reset=c.estado()===sol&&c.resolvido()===true}catch(e){d.problem=e.message}return d},{tests:tests.map(s=>[s,ref(s)]),sol}))
if(r.draw){await p.screenshot({path:r.id+'.jpg',quality:83,timeout:4000})}
if(r.pass===21){for(let k of ['r','u','Shift+r','f'])await p.keyboard.press(k);await p.waitForTimeout(1650);r.queue=await p.evaluate(()=>cubo.estado())===ref("R U R' F");await p.evaluate(()=>window.cubo.reiniciar());await p.setViewportSize({width:390,height:844});await p.waitForTimeout(180);r.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);await p.screenshot({path:r.id+'m.jpg',timeout:3500})}
}catch(e){r.issue=e.message.slice(0,110)}clearTimeout(timer);await p.close().catch(()=>{});fs.writeFileSync(r.id+'.json',JSON.stringify(r));console.log(r.id,r.pass,r.draw,r.issue||'')}}
await Promise.all(Array.from({length:3},run));await b.close()})()

