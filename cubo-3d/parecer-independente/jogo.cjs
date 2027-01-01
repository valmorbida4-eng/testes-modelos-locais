const {list,launch,ref,sol,moves}=require('./teste.cjs'),fs=require('fs'),path=require('path'),url=require('url')
;(async()=>{const b=await launch()
for(let {id,file} of list){if(!fs.existsSync(id+'.json')||fs.existsSync('j'+id+'.json')&&!require('./j'+id+'.json').issue)continue
let row=require('./'+id+'.json');if(row.pass!==21||!row.draw)continue
let p=await b.newPage({offline:true,viewport:{width:1100,height:760}}),r={id},timer=setTimeout(()=>p.close().catch(()=>{}),45000)
try{
await p.addInitScript(()=>{
let frames=new Map(),i=0,t=performance.now()
window.requestAnimationFrame=fn=>{frames.set(++i,fn);return i};window.cancelAnimationFrame=id=>frames.delete(id)
performance.now=()=>t
window.step=(n=1,dt=100)=>{for(let k=0;k<n;k++){t+=dt;let a=frames;frames=new Map();a.forEach(fn=>fn(t))}}
for(let C of [WebGLRenderingContext,WebGL2RenderingContext])for(let k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','clear']){let old=C.prototype[k];if(old)C.prototype[k]=function(...a){if(!window.skip)return old.apply(this,a)}}
})
await p.goto(url.pathToFileURL(path.resolve('..',file)).href);await p.evaluate(()=>step(2,16))
if(!fs.existsSync(id+'.jpg'))await p.screenshot({path:id+'.jpg',timeout:12000})
if(!fs.existsSync(id+'m.jpg')){await p.setViewportSize({width:390,height:844});await p.waitForTimeout(100);r.overflow=await p.evaluate(()=>{step(2);return document.documentElement.scrollWidth>innerWidth});await p.screenshot({path:id+'m.jpg',timeout:12000});await p.setViewportSize({width:1100,height:760});await p.waitForTimeout(100)}
await p.evaluate(()=>{window.skip=true;step(8)})
for(let k of ['r','u','Shift+r','f'])await p.keyboard.press(k)
Object.assign(r,await p.evaluate(({sol,seq,prev,singles})=>{
let c=window.cubo,st=()=>c.estado(),text=()=>document.body.innerText.slice(0,900),click=re=>{let e=[...document.querySelectorAll('button,[role=button]')].find(e=>re.test([e.innerText,e.title,e.getAttribute('aria-label'),e.id].join(' ')));if(!e)return false;e.click();return true}
let a={};step(32);a.queue=st()===seq;a.undo=click(/desfazer|undo/i)&&(step(12),st()===prev);a.redo=click(/refazer|redo/i)&&(step(12),st()===seq);a.solve=click(/resolver|solve\b/i)&&(step(35),st()===sol);c.reiniciar();step(15)
let scramble=click(/embaralhar|scramble/i),last=sol,log=[]
for(let i=0;i<400;i++){step(1,35);let s=st();if(last!==s){log.push(s);last=s}}
a.scramble=scramble&&last!==sol;a.changes=log.length;a.log=log;a.before=text();return a
},{sol,seq:ref("R U R' F"),prev:ref("R U R'"),singles:moves.map(m=>ref(m))}))
await p.keyboard.press('l');Object.assign(r,await p.evaluate(sol=>{step(15);let after=document.body.innerText.slice(0,850),e=[...document.querySelectorAll('button,[role=button]')].find(e=>/resolver|solve\b/i.test([e.innerText,e.title,e.getAttribute('aria-label'),e.id].join(' ')));e?.click();step(150);return {after,back:cubo.estado()===sol,storage:Object.keys(localStorage)}},sol))
let s=sol;r.turns=r.log.map(v=>{let m=moves.find(m=>[...refMap[m]].map(i=>s[i]).join('')===v);s=v;return m||'?'});delete r.log
}catch(e){r.issue=e.message.slice(0,120)}
clearTimeout(timer);await p.close().catch(()=>{});fs.writeFileSync('j'+id+'.json',JSON.stringify(r));console.log(id,r.queue,r.undo,r.redo,r.solve,r.changes,r.back,r.issue||'')}
await b.close()})()
const refMap=Object.fromEntries(moves.map(m=>[m,ref(m,Array.from({length:54},(_,i)=>String.fromCharCode(65+i)).join('')).split('').map(c=>c.charCodeAt(0)-65)]))

