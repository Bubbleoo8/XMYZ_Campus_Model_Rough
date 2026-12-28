import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,pitchY as Y,storey as fh} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {palm,shrub,planter,bloom,lamp,hedge,tree} from './garden.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'

import {setSeed,stripe,ringGround} from './core.js'
import {ramp} from './routes.js'
const ground=2.23, grayBand='#959597',w=45,d=16.4,F=3.41,front=-130.8,baseX=-11.25
function houde(){
 at(baseX,ground,-139,0,()=>{
 // A through-passage in the eastern pair of bays carries the blue lane.
 solid(-3.75,1.7,0,37.5,3.415,d,brick)
 solid(0,6.5*F,0,w,11*F,d,white)
 for(let s of [-1,1])solid(18.75+3.619*s,1.706,0,.287,F,16.412,white)
 for(let z of [-6.31,0,6.31]){
 box(18.75,3.153,z,7.38,.529,.448,white)
 post(18.75,2.846,z,.222,.077,'Daylight',12)
 }
 for(let a of [0,PI])at(0,0,0,a,()=>{
 let z=8.216
 for(let j=0;j<12;j++){
 let y=j*F
 if(j)box(0,y+.081,z+.373,w+.31,.542,1,grayBand)
 for(let i=0;i<12;i++){
 let x=(i-5.5)*w/12
 if(!j){
 if((a===0&&i>=10)||(a!==0&&i<=1))continue
 if(i!==4&&i!==5){
 windowAt(x,y+1.615,z+.026,2.712,1.697,4,.934,2)
 vent(x,2.813,z+.041,3.317,.527)
 box(x,2.526,z+.444,3.387,.101,.906,'#86888c')
 }else{
 panel(x,1.483,z+.029,3.756,2.934,'Glass')
 door(x,.071,z+.071,1.817,2.511)
 }
 }else if(!a){
 panel(x,y+1.798,z+.034,3.594,2.953,'Glass','#c3c2c1')
 box(x,y+1.782,z+.123,.087,2.932,.116,white)
 box(x,y+.924,z+.127,3.59,.053,.094,steel)
 box(x+1.803,y+1.784,z+.392,.22,3.27,.788,white)
 box(x+1.366,y+1.748,z+.469,.75,3.178,.811,brick)
 let q=x-1.18
 box(q,y+1.733,z+.674,1.202,2.925,.119,'#656669')
 for(let k=0;k<15;k++)panel(q,y+.406+.19*k,z+.751,1.203,.049,'#d5d5ce')
 }else{
 windowAt(x+.344,y+1.741,z+.067,2.187,1.811,3,1,1)
 vent(x-1.288,y+1.739,z+.111,.772,2.493)
 }
 }
 }
 box(-3.733,2.92,z+.136,7.532,.877,.433,a===0?white:'#273454')
 label(-3.74,2.947,z+.382,a===0?3.193:6.81,.63,a===0?'厚德楼':'开元派出所厦门一中警务室',a===0?'#b38338':'#f0f5ef',null,{ratio:.793,raised:true,font:a===0?undefined:common})
 if(!a){
 box(-3.74,3.726,z+.957,14.88,.889,.053,'#bb2c29')
 label(-3.74,3.764,z+1.009,14.711,.714,'厚德载物  笃志力行     文明从心开始','#fae9ce','#b52e27',{ratio:.84})
 }
 })
 at(11.249,0,-8.449,PI,()=>{
 redTower(0,0,0,5.075,41.516,3.978,F,{stripe:.163})
 box(0,20.785,1.987,4.729,41.376,.17,brick)
 label(.214,11.083,2.134,1.16,4.374,'厚德楼','#f8d898',null,{raised:true,ratio:.91})
 for(let j=0;j<12;j++)box(-2.566,j*F+1.721,.917,.164,2.837,1.799,'#5c4e48')
 })
 for(let s of [-1,1])at(s*w/2,0,0,s*H,()=>{
 box(0,20.486,0,d+1.315,40.967,.267,white)
 box(0,20.48,.205,9.547,40.945,.303,brick)
 for(let j=0;j<12;j++)windowAt(.283,1.898+j*F,.409,5.419,1.973,6)
 })
 box(0,40.887,0,45.98,.544,18.406,white)
 box(0,41.203,0,44.829,.141,16.951,'#a3a3a0')
 for(let i of [-1,1])box(20.33*i,41.532,0,3.561,1.931,12.09,white)
 for(let z of [-8.532,8.532])box(0,41.406,z,w+.37,.654,.208,white)
 for(let q=0;q<6;q++)post(-6.42+q*2.775,41.266,-3.16,1.067,1.733,steel,14)
 })
}
function path(){
 const base=ground+.022
 let colors=['#243f77','#315784','#3289b5'], yellow='#f4ba42', offwhite='#f4f6e7'
 // One continuous centreline, with independent edge lengths at each turn.
 const P=[[-18,-154.883],[1,-154.883]]
 function turn(x,z,r,a,b){
 let n=29
 for(let i=1;i<=n;i++){let angle=a+(b-a)*i/n;P.push([x+r*cos(angle),z+r*sin(angle)])}
 }
 turn(1,-148.383,6.5,-H,0)
 P.push([7.5,-127.46])
 turn(1,-127.46,6.5,0,H)
 P.push([-43.5,-120.96])
 const V=P.map(([x,z],i)=>{
 let A=P[max(0,i-1)],B=P[min(i+1,P.length-1)],a=Math.atan2(B[1]-A[1],B[0]-A[0])
 let width=i<=30?.773:i<=31?.759:1
 return (t,h)=>[x-sin(a)*t*width,base+h,z+cos(a)*t*width]
 })
 function lineStrip(l,r,c,h){
 for(let i=1;i<V.length;i++){
 let a=V[i-1],b=V[i]
 quad(a(l,h),a(r,h),b(r,h),b(l,h),'Rubber',c)
 }
 }
 lineStrip(-4.085,4.085,colors[0],0)
 lineStrip(-2.976,2.968,colors[1],.004)
 for(let s of [-1,1]){
 lineStrip(s<0?-4.072:2.911,s<0?-2.911:4.072,colors[2],.007)
 let a=s*4.06
 lineStrip(a-.063,a+.063,yellow,.021)
 for(let k of [2.866,1.623])lineStrip(k*s-.044,k*s+.044,offwhite,.017)
 }
 for(let s of [-1,1]){
 tile(-18.52,base+.023,-120.96+s*1.083,29.774,.079,'#b4ceca')
 for(let x of [-33.407,-3.633])ringGround(x,base+.024,-120.96,1.083,.076,'#b4ceca',x<-20?H:-H,x<-20?PI+H:H,16)
 }
 for(let x of [-32,-17,-4])at(x,base+.032,-120.96,-H,()=>{
 tile(0,0,.018,.473,3.297,yellow)
 quad([-.73,0,1.31],[.73,0,1.31],[0,0,2.34],null,yellow)
 })
 // The outside arm toward Sicheng and a short bank at the top of the canopy.
 tile(14.41,base-.008,-121.165,20.978,9.577,'Rubber','#315784')
 for(let k of [-1,1])tile(17.94,base+.049,-121.293+3.562*k,12.469,.077,offwhite)
 at(16.841,0,-106.293,-.128,()=>{
 ramp(-11.393,11.852,ground+.012,.034,6.551,'Asphalt')
 for(let s of [-1,1]){
 stripe([3.034*s,ground+.033,-11.39],[3.034*s,.056,11.852],.115,yellow)
 for(let i=0;i<18;i++){
 let f=(i+.5)/18,y=ground*(1-f)+.052,z=-11.393+23.245*f
 solid(3.385*s,y+.081,z,.22,.284,1.299,'Granite')
 if(i===12||i===17)lamp(s*3.696,y,z)
 }
 }
 for(let j=0;j<12;j++)box(2.877-j*.522,.277,9.359,.512,.037,.377,j%2?'#dbaf43':'#3e3e3d')
 })
}
function laneGreen(){
 // Small court and the shaded east end of the blue pavement.
 for(let k=0;k<6;k++){
 let x=-31.55+5.751*k
 planter(x,-127.589,5.574,3.966,ground,.153)
 tile(x,ground+.203,-127.593,5.401,3.81,'Grass')
 for(let j=-1;j<=1;j++){
 let q=x+j*1.314
 if(k===3||k===2)continue
 shrub(q,ground+.217,-128.464,rr(.512,.877),rr(.591,1.228))
 }
 if(k%3===1){
 tree(x,ground+.196,-128.376,6.155,5.457,2)
 lamp(x+.46,ground+.218,-125.761,PI)
 }
 if(k!==2&&k!==3){
 for(let s of [-1,1])box(x+1.136*s,ground+.374,-125.826,.338,.413,.632,'Granite')
 box(x,ground+.606,-125.835,2.339,.117,.553,'Wood')
 }
 }
 for(let i=0;i<10;i++){
 let x=-34+i*4.782
 planter(x,-115.629,4.557,1.356,ground+.015,.158)
 hedge(x,ground+.206,-115.593,4.243,1.235,.484)
 if(i%2===0){
 tree(x,ground+.21,-115.67,6.713,4.86,1)
 for(let s of [-1,1])rod([x+s*.836,ground+.226,-115.535],[x,ground+2.077,-115.67],.042,'#564438',5)
 }
 }
 for(let i=0;i<6;i++){
 let x=27.012+i*3.526,z=-119.082+rr(-2.14,1.234),h=rr(2.651,5.11)
 sphere(x,ground+h*.31,z,rr(3.07,5.084),h,3.925,'Granite',7,4,'#cda886',.842,.188)
 tree(x,ground+h*.449,z+1.99,rr(7.845,12.793),rr(7.214,10.517),2)
 }
 for(let j=0;j<10;j++){
 let x=-32.1+rr(-1.576,1.651)+j*4.786
 if(x> -32&&x< -20)continue
 tree(x,ground+.051,-160.853+rr(-1.231,1.88),rr(10.932,14.932),rr(8.572,12.049),2)
 }
 for(let j=0;j<8;j++){
 let t=j*tau/8,x=-4.586+5*cos(t),z=-161.753+2.787*sin(t)
 shrub(x,ground+.23,z,rr(1.211,2.428),rr(1.142,2.529))
 }
}
function entry(){
 let floor=ground
 tile(-26.396,floor+.017,-157.857,22.839,20.939,'Asphalt')
 for(let k of [-1,1]){
 let x=-26.017+k*5.034
 solid(x,1.606+floor,-164.387,1.169,3.267,1.199,'Marble')
 post(x,3.232+floor,-164.386,.497,.186,'Granite')
 sphere(x,3.969+floor,-164.386,.564,.564,.564,'Granite')
 for(let i=0;i<8;i++){
 let x1=x-k*(.662+.197*i)
 box(x1,1.09+floor,-164.394,.032,1.843,.033,steel)
 for(let s of [-1,1])rod([x1,.922+s*.554+floor,-164.394],[x1-k*.224,.922-s*.554+floor,-164.394],.028,steel)
 }
 }
 at(-17.822,floor,-163.817,0,()=>{
 solid(0,1.551,0,4.172,3.123,3.567,brick)
 for(let j=0;j<4;j++)at(0,0,0,j*H,()=>windowAt(0,1.858,j%2?2.119:1.809,3.125,1.813,5))
 roof(0,3.092,0,5.056,4.534,1.229)
 })
 for(let j=0;j<8;j++)tile(-26.017+3.35*(j%2?1:-1),floor+.024,-163.541+j*1.132,.162,.72,'#f3c057')
}
export function smallGate(){
 setSeed(43154)
 section('12 厚德楼 · 双面格栅',houde)
 section('31 小门 · 蓝色校道',()=>{
 slab(-5.1,ground,-141.49,93.927,49.24,2.469,'Granite')
 slab(-10.124,ground,-114.141,46.46,5.62,2.436,'Granite')
 slab(34.216,ground,-112.74,23.26,8.244,2.449,'Grass')
 path();laneGreen();entry()
 })
}
