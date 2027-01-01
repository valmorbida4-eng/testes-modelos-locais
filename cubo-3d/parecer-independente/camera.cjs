const {list,launch,ref,sol,moves}=require('./teste.cjs'),fs=require('fs'),path=require('path'),url=require('url')
;(async()=>{const b=await launch()
for(let {id,file} of list){if(![0,5,6,8,9,11,13,15,17,19,28,29,36,51,52,91,93,102,159].includes(id))continue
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
const pattern="F2 B2 R2 L2 U2 D2"
await p.evaluate(s=>{window.cubo.aplicar(s);step(3)},pattern)
let rect=await p.locator('canvas').first().boundingBox()
await p.mouse.move(rect.x+30,rect.y+rect.height*.5);await p.mouse.down();await p.mouse.move(rect.x+165,rect.y+rect.height*.5,{steps:12});await p.evaluate(()=>{window.skip=true;step(35)});await p.mouse.up()
await p.evaluate(()=>{step(50);window.skip=false;step(2)})
await p.screenshot({path:'cam'+id+'.jpg'})

let xy=JSON.parse(fs.readFileSync('pontos.json'))[id]
if(xy){
let [x,y]=xy.map(n=>Math.round(n*1100/235))
r.pre=await p.evaluate(()=>window.cubo.estado())===ref(pattern)
await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+86,y+8,{steps:6});await p.mouse.up()
let val=await p.evaluate(()=>{step(10);return window.cubo.estado()})
r.move=moves.find(m=>ref(pattern+' '+m)===val)||'-'
}
}catch(e){r.issue=e.message.slice(0,120)}
clearTimeout(timer);await p.close().catch(()=>{});fs.writeFileSync('c'+id+'.json',JSON.stringify(r));console.log(id,r.queue,r.undo,r.redo,r.solve,r.changes,r.back,r.issue||'')}
await b.close()})()
const refMap=Object.fromEntries(moves.map(m=>[m,ref(m,Array.from({length:54},(_,i)=>String.fromCharCode(65+i)).join('')).split('').map(c=>c.charCodeAt(0)-65)]))

