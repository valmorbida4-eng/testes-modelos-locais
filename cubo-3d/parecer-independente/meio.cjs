function mid(m){
let a=[...sol],groups=m[0]==='E'?[[21,22,23],[12,13,14],[48,49,50],[39,40,41]]:[[19,22,25],[1,4,7],[52,49,46],[28,31,34]]
if(m==="E'"||m==="M")groups.reverse()
groups.forEach((g,i)=>g.forEach((x,j)=>a[groups[(i+1)%4][j]]=sol[x]));return a.join('')
}
const fs=require('fs'),{list,launch,ref,sol,moves}=require('./teste.cjs'),path=require('path'),url=require('url')
let pts={}
function set(ids,...xy){for(let id of ids)pts[id]=xy}
set([0],99,63,18,18);set([1,2,4],290-235,78,25,26);set([3],47,66,21,25);set([5],96,68,19,20);set([6],99,55,16,18);set([7,8,10],51,61,22,26);set([9],56,65,18,22);set([11],100,57,15,17);set([12],79,55,33,36);set([13],98,62,16,18);set([14],82,64,26,29);set([15],88,60,22,24);set([16],80,64,26,30);set([17],94,54,20,22);set([18],86,64,24,26);set([19],93,64,18,20);set([20],83,70,26,30);set([25],93,70,19,22);set([27],87,70,22,24);set([28],49,66,26,30);set([29],102,58,15,17);set([31],94,56,19,21);set([36,37],100,65,15,17);set([38,39],82,65,19,28);set([48,49],85,56,22,26);set([50],82,66,23,28);set([51,52,53],98,62,15,18);set([55],96,54,21,22);set([58,59],88,67,24,26);set([60,61],85,66,22,24);set([66,67,68,71],55,74,20,22);set([72,73,74,88,89,90],95,68,19,21)
set([91],95,68,19,21);set([93],87,65,22,24);set([102],55,74,20,22);set([125],86,58,32,38);set([153,154,155,156],69,65,11,12);set([159],88,60,20,24)
;(async()=>{let b=await launch()
for(let [id,[x,y,w,h]] of Object.entries(pts)){
if(![0,5,6,8,9,11,13,15,17,19,28,29,36,51,52,91].includes(+id))continue
let p=await b.newPage({offline:true,viewport:{width:1100,height:760}}),out=[]
try{await p.addInitScript(()=>{let t=performance.now(),q=[];performance.now=()=>t;window.requestAnimationFrame=f=>q.push(f);window.step=(n=1)=>{while(n--){t+=45;let a=q;q=[];a.forEach(f=>f(t))}}
for(let C of [WebGLRenderingContext,WebGL2RenderingContext])for(let k of ['drawElements','drawArrays','clear'])C.prototype[k]=()=>{}})
await p.goto(url.pathToFileURL(path.resolve('..',list[id].file)).href)
await p.evaluate(()=>step(12))
for(let [a,c,dx,dy,m] of [[x,y+h,1,.3,"E"],[x,y+h,0,-1,"M'"]]){
let X=Math.round(a*1100/235),Y=Math.round(c*1100/235)
await p.mouse.move(X,Y);await p.mouse.down();await p.mouse.move(X+dx*89,Y+dy*89,{steps:5});await p.mouse.up()
let v=await p.evaluate(()=>{step(20);let s=window.cubo.estado();window.cubo.reiniciar();step(10);return s})
out.push([m,['E',"E'",'M',"M'"].find(z=>mid(z)===v)||(v===sol?'-':'?')])}
}catch(e){console.log(e.message.slice(0,80))}
await p.close();fs.writeFileSync('mid'+id+'.json',JSON.stringify(out));console.log(id,out.map(([a,b])=>a===b?'+':b).join(' '))}
await b.close()})()
