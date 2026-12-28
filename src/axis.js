import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,pitchY as Y,storey as fh,libX as X,mat,materials} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {palm,shrub,planter,bloom,lamp,hedge,tree,pot} from './garden.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'
function admin(){
 at(-147.35,0,-63.66,PI+.54,()=>{
 const width=43.5,h=40.6,d=22.82
 solid(0,h/2,0,width,h,d,white)
 for(let a of [0,PI])at(0,0,0,a,()=>{
 longWall(width,d,4.06,10,7,{start:a===0?4:0,windowWidth:.73})
 for(let j=0;j<10;j++)box(0,j*4.06,d/2,width+.22,.34,.444,white)
 for(let s of [-1,1])box(s*16.95,h/2,d/2,3.04,h,.54,brick)
 })
 for(let s of [-1,1])at(s*width/2,0,0,s*H,()=>{
 longWall(d,0,4.06,10,4,{windowWidth:.61})
 for(let j=0;j<=10;j++)box(0,4.06*j,.068,d+.16,.236,.302,white)
 })
 box(0,h+.01,0,width+.98,.41,d+.9,'#c3c6c1')
 for(let s of [1,-1])box(s*18.3,h+1.17,2,6.17,2.64,9.18,brick)
 canopy(0,h+.68,d*.5,width+.67,1.64,35)
 redTower(-19.43,0,9.58,7.36,h+3.5,8.73,4.06,{stripe:.008})
 box(-19.48,22.38,13.99,7.42,43.94,.31,brick)
 panel(-14.76,21.7,14.14,2.37,43.4,'BlueGlass')
 for(let x of [-16.01,-13.54])box(x,21.88,14.15,.146,43.99,.32,white)
 for(let y=0;y<43.9;y+=2.001)box(-14.75,y,14.19,2.56,.071,.078,steel)
 label(-19.856,7.58,14.22,1.34,6.44,'景行楼','#e3bd6e',null,{raised:true})
 at(-23.12,0,10.03,-H,()=>label(0,8.671,.121,1.42,6.58,'景行楼','#d7aa58',null,{raised:true}))
 box(2.63,7.57,11.61,30.77,15.16,.295,'#7d8384')
 panel(2.42,8.076,11.779,30.76,13.16,'BlueGlass')
 for(let j=0;j<10;j++){
 let y=3.4+j*1.19
 box(1.758,y,12.43,31.84,.29,2.08,'#aaaeb0')
 box(-15.38,y,13.617,3.612,.275,2.12,'#a6afb6')
 box(1.77,y-.182,13.49,32,.083,.084,'#4b4e50')
 }
 for(let j=-3;j<=3;j++)box(j*4.268+1.96,7.17,11.948,.31,14.4,.27,white)
 box(6,1.62,12,27,3.24,1.68,'#7b7976')
 for(let j=-2;j<=2;j++)panel(5+j*3.39,1.63,12.88,3.24,3.11,'Glass')
 })
}
function rixin(){
 at(-159.3,0,.74,0,()=>{
 const w=21.14,d=39.02,h=3.33*15
 solid(0,h*.5,0,w,h,d,white)
 for(let s of [-1,1]){
 at(s*w/2,0,0,s*H,()=>{
 for(let j=0;j<15;j++){
 let y=j*3.33
 box(0,y+.21,.12,d+.29,.289,.49,white)
 for(let i=0;i<9;i++){
 let x=4.27*(i-4)
 windowAt(x,y+1.837,.045,2.682,1.68,4,.91,1,.24)
 if(i%2===1)ac(x+1.655,y+.93,.04,0)
 if(i%3===2||i===0){
 for(let k=0;k<8;k++)panel(x,y+1.032+.22*k,.236,2.86,.029,'#a9aca2')
 }
 if(i===4||i===3||i===6)box(x-1.782,y+1.694,.275,.247,3.343,.711,white)
 }
 }
 })
 at(0,0,s*d/2,s===1?0:PI,()=>{
 box(0,h*.5,.1,w+.417,h,.39,white)
 for(let j=0;j<15;j++){
 let y=3.33*j
 windowAt(-5,y+1.54,.31,2.4,1.625,3,1,1,.19)
 panel(7.12,y+1.631,.362,4.46,2.829,'Glass','#625c56')
 box(7.09,y+.443,.57,4.43,.843,.542,white)
 railing(7.11,y+.77,.79,4.4,.421,1.64,3)
 }
 box(2.5,h/2,.33,5.71,h,.49,white)
 if(s===-1){
 box(2.53,h/2,.678,5.79,h,.33,brick)
 label(2.5,13.88,.868,1.12,5.16,'日新楼','#e8bf72',null,{raised:true})
 }
 })
 }
 box(0,h,0,21.87,.447,39.71,'#e5e5df')
 for(let z of [-16.45,16.24]){
 box(1.92,h+1.163,z,6.39,2.552,5.6,white)
 for(let x of [3.88,8.986])for(let t of [-1,1])box(x,h+1.84,z+t*2.65,.265,3.83,.28,white)
 for(let t of [-1,1])box(6.44,h+3.72,z+t*2.62,5.53,.274,.32,white)
 }
 })
}
function arts(){
 // Shallow concave gallery of the arts hall.
 let cx=-85.85,cz=-37.28,rad=48.5,a0=-.25,a1=.285,count=7
 for(let i=0;i<count;i++){
 let a=a0+(a1-a0)*(i+.5)/count,x=cx-rad*cos(a),z=cz+rad*sin(a)
 at(x,0,z,H+a,()=>{
 solid(0,6.25,-4.76,4.57,12.5,9.53,white)
 for(let j=0;j<3;j++){
 let y=j*4.15
 windowAt(0,y+2.03,0,3.41,2.01,4,.8,1)
 box(0,y+4.022,1.17,4.1,.338,2.638,white)
 box(-1.887,y+2.062,2.242,.367,4.21,.365,white)
 if(j>0){
 box(0,y+.39,2.27,3.91,.79,.304,white)
 railing(0,y+.79,2.268,3.91,.381,1.71,3)
 }
 }
 canopy(0,12.534,1.76,4.04,1.39,5)
 })
 }
 at(-132.87,0,-48.612,1.47,()=>{
 post(0,0,0,3.297,16.82,'#eac8a7',28)
 block(0,8.4,0,5.84,16.8,5.84)
 label(.14,7.017,3.35,1.32,8.372,'养德艺术馆','#987041',null,{raised:true,ratio:.94})
 box(-4.47,6.287,0,3.2,12.57,4.77,'#647676')
 panel(-4.557,6.31,2.431,3.33,12.656,'BlueGlass')
 for(let i=1;i<=6;i++)box(-4.554,i*2.11,2.454,3.44,.062,.085,steel)
 box(-6.294,7.433,0,.26,14.943,5.445,'#eee2d6')
 })
 solid(-148.03,5.89,-34.26,11.2,11.8,22.42,white)
 for(let z of [-46.7,-38.2,-30.3,-21.2]){
 let x=-128.657
 planter(x,z,4.156,3.946,.026)
 shrub(x,.567,z,1.53,1.7)
 }
}
function laneBridge(){
 at(-149.427,0,-13.213,H,()=>{
 for(let i=0;i<2;i++){
 let y=12.6-i*3.85
 slab(0,y,5.62,4.203,11.17,.343,white)
 for(let s of [-1,1]){
 box(1.966*s,y+.348,5.62,.394,.733,11.172,white)
 at(s*1.97,y+.719,5.62,H,()=>railing(0,0,0,11,.456,1.824,2,1,true))
 at(s*2.096,y+.735,5.62,H,()=>bloom(0,0,0,11.2,.413))
 }
 }
 for(let z of [.41,5.381,10.831]){
 for(let s of [-1,1])post(s*1.768,0,z,.212,12.51,white)
 }
 for(let k=0;k<9;k++){
 let z=k*1.358
 for(let i=0;i<12;i++){
 let p=a=>[2*cos(a),13.715+2.333*sin(a),z]
 rod(p(PI*i/12),p(PI*(i+1)/12),.107,'#9eaca8',5)
 }
 }
 for(let i=0;i<=12;i++){
 let a=PI*i/12
 box(2*cos(a),13.715+2.333*sin(a),5.462,.079,.093,10.918,'#b7bcb5')
 }
 })
 for(let i=0;i<5;i++)palm(-164.778+4.451*i,.047,-22.847,rr(6.821,10.832),rr(2.54,3.296))
}
function avenue(includeEvents=true){
 tile(X,.022,-72.584,21.882,52.76,'Granite','#e6e0d6')
 for(let s of [-1,1]){
 for(let j=0;j<6;j++){
 let x=X+s*(s===1?9.395:8.89),z=-94.228+j*8.306
 if(j===3||s===1&&j===2)continue
 if(s===1&&j>0&&j<5)continue
 planter(x,z,2.927,5.46,.037,.341)
 hedge(x,.378,z,2.716,5.117,.579)
 palm(x,.384,z,rr(10.26,14.183),rr(2.937,3.81))
 lamp(x-1.947*s,.038,z+2.231,s===1?PI:0)
 }
 for(let j of [3.548,6.615,7.231]){
 tile(X+j*s,.041,-73.626,j===7.231?.491:.208,49.656,j===3.548?'#b78681':'#ae9590')
 }
 for(let k=0;k<8;k++)tile(X+s*5.273,.043,-96.917+k*6.744,.822,.164,'#897a66')
 }
 for(let i=0;i<=8;i++){
 let z=-97.762+i*6.121
 tile(X,.04,z,15.128,.327,'Granite','#c49287')
 }
 for(let z of [-91.644,-82.83,-58.373])noticePlaza(z)
 for(let s of [-1,1]){
 let x=X+9.142*s
 solid(x,1.773,-98.65,1.296,3.495,1.543,'Marble')
 box(x,3.585,-98.65,1.472,.17,1.633,'Granite')
 box(x,1.846,-99.434,.322,3.271,.13,'#edd1ad')
 post(x,3.674,-98.65,.374,.157,'Granite',12)
 sphere(x,4.216,-98.65,.531,.531,.531,'Granite',14,9)
 for(let i=0;i<19;i++){
 let a=x-s*(.652+i*.197),z=-98.676
 for(let j of [-1,1]){
 rod([a,.679+j*.361,z],[a-s*.198,.679-j*.361,z],.031,steel)
 rod([a,1.366+j*.361,z],[a-s*.198,1.366-j*.361,z],.024,steel)
 }
 box(a,1.075,z,.033,1.967,.049,'#3f4848')
 box(a,2.007,z,.146,.063,.144,steel)
 }
 pot(x-1.346*s,.057,-97.441,.864)
 for(let k=0;k<3;k++){
 let xx=X+(3.23+k*1.248)*s
 post(xx,.037,-98.746,.086,.967,steel,9)
 post(xx,.776,-98.746,.092,.108,'#db9b43')
 }
 }
 // The gate and the southern side of Jingxing share a short return.
 at(-134.263,0,-95.258,.388+PI,()=>{
 solid(0,1.342,0,18.94,2.658,1.316,'Marble')
 box(0,2.729,0,19.16,.162,1.488,'Granite','#907467')
 label(0,1.684,.699,16.254,1.36,'福建省厦门第一中学','#ffe6ae',null,{raised:true,ratio:.94})
 label(0,.604,.712,13.933,.389,'XIAMEN NO.1 HIGH SCHOOL  ·  FUJIAN','#e9c68c',null,{font:'Georgia',ratio:.86})
 planter(0,1.33,18.82,1.34,.027,.264)
 hedge(0,.328,1.28,18.519,1.153,.531,true)
 })
 for(let k=0;k<6;k++)at(-99.71+k*4.581,0,-99.308-k*2.954,.569,()=>{
 box(0,.4,0,5.567,.816,1.056,'Marble')
 for(let i=0;i<21;i++)box(-2.624+i*.263,1.51,0,.042,1.861,.045,'#44474a')
 for(let h of [1.1,2.25])box(0,h,0,5.589,.064,.067,'#44474a')
 box(2.659,1.489,0,.393,2.976,.576,'Marble')
 })
 if(includeEvents)section('国庆 · 大道横幅',()=>at(X,0,-63.621,PI,()=>{
 let w=17.226
 for(let k of [-1,1])post(k*w/2,0,0,.081,6.32,steel)
 box(0,5.211,0,w,1.59,.069,'#b51422')
 label(0,5.18,.054,w-.85,1.242,'热烈庆祝中华人民共和国成立77周年','#ffdf5b','#be1021',{font:common,ratio:.821,weight:700})
 }))
}
function noticePlaza(z){
 at(-121.827,.081,z,H,()=>{
 for(let x of [-1.12,1.12])post(x,0,0,.043,1.58,steel,8)
 notice(0,1.518,0,2.745,1.116)
 block(0,1.041,0,2.876,2.128,.213)
 })
}
export function axis(includeEvents=true){
 section('15 景行楼 · 主入口西侧',admin)
 section('16 养德艺术馆 · 弧廊',arts)
 section('17 日新楼 · 西侧高楼',()=>{rixin();laneBridge()})
 section('18 文园路入口与棕榈大道',()=>avenue(includeEvents))
}
