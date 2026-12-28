import {T,PI,H,tau,sin,cos,abs,rr,rng,setSeed,choose,at,box,solid,slab,block,post,rod,sphere,quad,tile,panel,section,addMesh,pitchY as Y,stairs,mat,materials} from './core.js'
import {canvas,line,ellipse,fill,print,common,seedNoise,special,label} from './surfaces.js'
import {badge,anniv} from './identity.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

function seatRow(){
 const parts=[]
 function plank(x,y,z,w,h,d,r=0){
 let g=new T.BoxGeometry(w,h,d)
 g.rotateX(r);g.translate(x,y,z)
 parts.push(g)
 }
 plank(0,.452,0,.444,.048,.413)
 plank(0,.765,.184,.442,.319,.039,.102)
 for(let s of [-1,1]){
 plank(s*.187,.319,.033,.026,.761,.028,.485)
 plank(s*.187,.225,-.018,.026,.541,.029,-.635)
 }
 const geo=mergeGeometries(parts),material=new T.MeshLambertMaterial({color:0xeceeea})
 material.name='校庆折椅 · 象牙白'
 const inst=new T.InstancedMesh(geo,material,16*23*20)
 let k=0,temp=new T.Matrix4()
 for(let x of [-23.174,-7.832,7.832,23.174]){
 for(let z of [-34.14,-11.32,11.32,34.14]){
 block(x,Y+.562,z,13.48,1.05,18.68)
 tile(x,Y+.086,z,13.956,19.04,'Rubber','#bec1b6')
 for(let row=0;row<20;row++)for(let col=0;col<23;col++){
 let z1=z+(row-9.5)*.921+rr(-.021,.021),x1=x+(col-11)*.585+rr(-.017,.017)
 temp.makeRotationY(rr(-.043,.043));temp.setPosition(x1,Y+.094,z1)
 inst.setMatrixAt(k++,temp)
 }
 }
 box(x,Y+.396,-44.14,13.783,.681,.154,'#ac1022')
 }
 inst.castShadow=true;inst.receiveShadow=true;inst.name='折椅方阵 · 位置示意'
 inst.computeBoundingSphere();addMesh(inst)
}
function screens(){
 let tex=canvas(2048,768,(g,w,h)=>{
 let G=g.createLinearGradient(0,0,w,h)
 G.addColorStop(0,'#791327');G.addColorStop(.43,'#c52527');G.addColorStop(.65,'#c93122');G.addColorStop(1,'#911625')
 fill(g,G,0,0,w,h)
 for(let i=0;i<64;i++){
 let u=i/64
 g.beginPath();g.moveTo(-4,h*(.429+.326*u))
 g.bezierCurveTo(w*.214,h*(.934+.324*u),w*.5,h*(.726+.311*u),w,h*(.33+.621*u))
 g.lineWidth=2;g.strokeStyle=i%3===0?'#f4bc6771':'#fddf852c';g.stroke()
 }
 for(let i=0;i<540;i++)ellipse(g,'#f5cc792c',rr(0,w),rr(0,h),rr(.56,2.21),rr(1,2))
 g.drawImage(materials[badge()].map.image,930,41,168,168)
 g.shadowColor='#58040888';g.shadowOffsetY=7;g.shadowBlur=5
 print(g,'福建省厦门第一中学',w/2,280,65,'#ffeeb3',13)
 print(g,'百 廿 弦 歌',w/2,442,137,'#ffdf96',2,undefined,600)
 print(g,'1906  —  2026',w/2,599,59,'#ffdd97',-14,'Georgia',600)
 seedNoise(g,w,h,4)
 })
 mat('校庆主屏 · 设计示意','#ffffff',tex,null,{emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.66})
 special('校庆 · 侧翼',256,768,(g,w,h)=>{
 let grad=g.createLinearGradient(0,0,w*.45,h)
 grad.addColorStop(0,'#ffc36d');grad.addColorStop(.31,'#ec5e3c');grad.addColorStop(.77,'#be1829');grad.addColorStop(1,'#831825')
 fill(g,grad,0,0,w,h)
 for(let i=0;i<14;i++)line(g,'#ffdf934c',2,i*21,745,111+i*25,528)
 })
}
function grid(x,z,w,h,depth,y=0){
 let m='#29262a',n=Math.ceil(w/1.992),v=Math.ceil(h/1.99)
 for(let i=0;i<=n;i++){
 let a=x+(i/n-.5)*w
 for(let k=0;k<=1;k++)box(a,y+h*.5,z-k*depth,.073,h,.074,m)
 for(let j=0;j<=v;j++){
 let b=y+j*h/v
 if(i<n){
 let r=a+w/n
 if(j<v){
 let u=(i+j)%2
 rod([a,b,-depth+z],[r,b+h/v,z-depth],.024,m,4)
 if(u===0)rod([r,b,z-depth],[a,b+h/v,z-depth],.021,m,4)
 }
 }
 box(a,b,z-depth*.5,.048,.047,depth,m)
 if(i%3===0&&j<v)rod([a,b,z-depth],[a,b+h/v,z],.028,m,4)
 }
 }
 for(let i=0;i<=v;i++)for(let s of [0,1])box(x,y+i*h/v,z-depth*s,w,.061,.069,m)
}
function stage(){
 screens()
 at(0,Y,-61.84,0,()=>{
 slab(0,1.277,0,49.576,10.991,1.23,'#822033')
 tile(0,1.284,0,49.423,10.872,'Rubber','#d5483b')
 slab(0,1.275,6.225,21.074,1.73,1.231,'#941829')
 tile(0,1.284,6.225,21.053,1.721,'Rubber','#d4453b')
 solid(0,6.52,-2.29,26.32,10.205,.467,'#15161a')
 panel(0,6.535,-2.037,26.073,9.782,'校庆主屏 · 设计示意')
 grid(0,-2.665,26.31,10.98,2.63,1.257)
 for(let i=-8;i<=8;i++){
 let x=1.58*i
 box(x,12.387,-2.628,.556,.347,.411,'#2d2c2e')
 panel(x,12.392,-2.413,.443,.255,'Lit')
 }
 for(let s of [-1,1]){
 for(let i=0;i<3;i++)at(s*(15.343+i*3.772),1.274,-1.743+i*1.454,-s*.39,()=>{
 let h=12.653-i*1.252,w=4.103
 solid(0,h/2,0,w,h,.396,'#171617')
 panel(0,h/2,.206,w-.047,h-.05,'校庆 · 侧翼')
 if(i===0)label(0,h/2,.234,1.738,8.126,s>0?'薪火赓续':'弦歌不辍','#fff1bf',null,{ratio:.932,lit:true})
 grid(0,-.24,w,h,2.87)
 if(i===2)at(2.111*s,0,-1.622,H*s,()=>panel(0,h/2,0,3.259,h,'校庆 · 侧翼'))
 })
 at(s*14.9,.012,7.999,PI,()=>stairs(0,0,0,5.42,2.51,1.276,8,'Marble',false))
 for(let i=0;i<5;i++)box(s*(5.3+1.41*i),1.58,4.223,1.071,.618,.665,'#272730')
 grid(s*23.63,4.13,1.966,13.401,1.521,.018)
 for(let i=0;i<8;i++){
 let y=12.659-i*.52
 box(23.53*s,y,4.469,1.339,.498,.824,'#15151b')
 panel(23.53*s,y,4.896,1.218,.406,'#242229')
 }
 }
 })
 for(let s of [-1,1]){
 at(34.181*s,Y+.025,4.028,-s*H,()=>{
 box(0,.729,0,6.73,1.458,3.571,'#24232b')
 grid(0,0,7.332,6.179,2.134,1.425)
 box(0,4.495,.112,7.314,5.601,.175,'#262529')
 panel(0,4.431,.245,7.238,5.321,'#6a1c27')
 panel(0,4.394,.261,4.82,3.667,anniv())
 block(0,2.6,0,7.291,5.3,3.59)
 })
 }
}
function entrance(){
 at(-115,3.85,-86.42,PI,()=>{
 let w=21.574
 for(let x of [-10.826,10.826])post(x,.038,0,.079,6.883,'Alu',7)
 box(0,5.923,0,w,1.828,.086,'#c32923')
 label(2.315,5.866,.053,15.203,1.109,'福建省厦门第一中学高质量发展大会','#fff8e0','#c32923',{font:common,weight:600,ratio:.859})
 panel(-6.533,5.934,.071,2.262,1.668,anniv())
 label(-9.094,5.928,.047,2.78,.711,'双甲弦歌','#ffd574')
 })
}
export function celebration(){
 setSeed(120)
 section('百廿 · 操场舞台与桁架',stage)
 section('百廿 · 场地折椅',seatRow)
 section('百廿 · 大道横幅',entrance)
}
