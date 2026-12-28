import {T,PI,H,tau,sin,cos,abs,rr,rng,setSeed,choose,at,box,solid,slab,block,post,rod,quad,tile,panel,stairs,section,pitchY as Y,mat} from './core.js'
import {special,canvas,common,fill,line,seedNoise} from './surfaces.js'
import {tree,shrub,hedge,bloom,planter,lamp,palm,pot} from './garden.js'
import {white,steel,railing} from './parts.js'

// Translucent light strips are interleaved with opaque folded metal roofing.
function meshes(){
 const wire=canvas(128,128,(g,w,h)=>{
 for(let i=0;i<=6;i++)for(let sign of [-1,1]){
 line(g,'#2e3934',2.2,0,sign*i*h/6,w,sign*i*h/6+sign*h)
 line(g,'#2e3934',2.2,0,sign*i*h/6,w,sign*i*h/6-sign*h)
 }
 })
 mat('边网','#ced1cb',wire,[.57,.57],{transparent:true,depthWrite:false,opacity:.49,forceSinglePass:true,side:T.DoubleSide,cast:false})
 mat('编织网','#ffffff',canvas(128,128,(g,w,h)=>{
 for(let i=0;i<8;i++){
 line(g,'#1b2924',1.891,0,8+i*16,128,8+i*16)
 line(g,'#1b2924',1.891,8+i*16,0,8+i*16,128)
 }
 }),[.308,.309],{transparent:true,depthWrite:false,opacity:.88,forceSinglePass:true,side:T.DoubleSide,cast:false})
 mat('球场顶棚','#ffffff',canvas(256,256,(g,w,h)=>{
 fill(g,'#d7d8d7',0,0,w,h)
 for(let i=0;i<12;i++){
 fill(g,'#727272',0,i*h/12,w,3.27)
 fill(g,'#ededec',0,i*h/12+3.276,w,1.9)
 }
 seedNoise(g,w,h,4)
 }),[3.111,2.24],{side:T.DoubleSide})
 mat('天窗','#b7e3fb',null,null,{transparent:true,opacity:.5,depthWrite:false,cast:false,side:T.DoubleSide,emissive:0x89a7c1,emissiveIntensity:.46})
}
import {storey, libraryY} from './core.js'
const top=storey+libraryY
function fence(w){
 for(let j of [0,1.11,4.56])rod([-w/2,j,0],[w/2,j,0],.034,steel,6)
 let n=Math.ceil(w/2.91)
 for(let i=0;i<=n;i++)post((i/n-.5)*w,0,0,.039,4.581,steel,6)
 panel(0,2.28,0,w,4.56,'边网')
 block(0,1.111,0,w,2.226,.056)
}
// The covered multi-use courts retain the portable low nets visible in the photo.
function court(){
 const ink='#f5f5eb',green='#103c30'
 tile(0,.018,0,10.976,23.78,'Rubber','#737986')
 for(let s of [-1,1]){
 for(const xx of [4.116,5.487])tile(s*xx,.037,0,.051,23.825,ink)
 tile(0,.035,s*11.89,11.024,.061,ink)
 tile(0,.039,s*6.397,8.271,.052,ink)
 tile(0,.038,s*11.812,.052,.154,ink)
 tile(s*3.041,.043,0,.043,13.36,ink)
 tile(0,.044,s*6.68,6.136,.043,ink)
 }
 tile(0,.042,0,.054,12.779,ink)
 at(0,.019,0,0,()=>net(12.73))
}
function net(w){
 const green='#104137',bord='#f2f0e5'
 for(let s of [-1,1]){
 const x=w*s*.5
 post(x,0,0,.043,1.137,green,9)
 box(x,.031,0,.081,.059,.89,green)
 for(let a of [-.36,.36])rod([x,.061,a],[x,.625,0],.022,green,6)
 }
 for(let j=0;j<16;j++){
 const a=w*(j/16-.5),b=a+w/16,h=x=>.954+.122*(2*x/w)**2
 quad([a,.061,0],[b,.061,0],[b,h(b),0],[a,h(a),0],'编织网')
 rod([a,h(a),0],[b,h(b),0],.032,bord,6)
 rod([a,.061,0],[b,.061,0],.019,green,5)
 }
 block(0,.542,0,w+.07,1.084,.132)
}
function canopy(){
 let height=x=>9.564-abs(x)*.157,h=height(9.56),m='#464b4b'
 for(let k of [-1,1]){
 for(let i=0;i<8;i++){
 let l=i*1.212*k,r=l+1.212*k,a=height(l),b=height(r)
 quad([l,a,-30.257],[r,b,-30.257],[r,b,30.257],[l,a,30.257],(i===1||i===5)?'天窗':'球场顶棚',null,1,[1.231/2.24,60.514/3.111])
 box(l,a-.123,0,.138,.226,60.5,m)
 }
 box(k*9.585,h-.42,0,.587,.951,60.62,white)
 box(k*9.25,h-.867,0,1.21,.183,60.59,white)
 box(k*8.512,h-.587,0,.162,.232,60.21,m)
 if(k>0)at(k*8.939,.025,0,H,fence.bind(null,59.866))
 else {
 at(k*8.939,.025,3.86,H,()=>fence(52.14))
 at(k*8.939,.025,-27.93,H,()=>fence(4.03))
 }
 }
 for(let j=-5;j<=5;j++){
 let z=5.981*j
 for(let s of [-1,1]){
 let x=s*8.091,y=height(x)
 post(x,.004,z,.298,y-.461,white,14,.295)
 post(x,y-.645,z,.285,.539,m,12)
 block(x,3.716,z,.571,7.432,.571)
 rod([x,y-.252,z],[0,9.421,z],.098,m,5)
 rod([x,y-.82,z],[0,8.433,z],.103,m,5)
 for(let i=0;i<7;i++){
 let l=i*1.141*s,r=l+1.141*s
 rod([l,height(l)-.202,z],[r,height(r)-.904,z],.039,m,4)
 rod([r,height(r)-.904,z],[r,height(r)-.195,z],.049,m,5)
 }
 if(abs(j)%2===1)box(x*.51,7.795,z,1.287,.082,.221,'Daylight')
 }
 }
 for(let s of [-1,1])at(0,.021,29.85*s,0,()=>{
 if(s===1)fence(17.83)
 else{
 at(2.25,0,0,0,()=>fence(13.4))
 at(-8.329,0,0,0,()=>fence(1.22))
 }
 })
}
function terrace(){
 // South edge of the library platform. Access to the covered courts is on the same level.
 slab(-72.057,top,7.194,6.22,25.891,.425,'Granite')
 solid(-72.051,(top-.419)*.5,7.085,5.965,top-.433,25.851,'挡土石')
 slab(-59.744,top,-6.321,19.86,6.479,.41,'Granite')
 solid(-59.765,(top-.417)*.5,-6.315,19.824,top-.433,6.443,'挡土石')
 railing(-60.07,top,-9.478,19.312,1.139,2.219,3,1,true)
 for(let x of [-63.526,-54.682])pot(x,top,-8.154,.769)
 at(-50.015,top,-6.281,H,()=>railing(0,0,0,6.653,1.13,2.17,3,1,true))
 at(-71.158,top,13.939,H,()=>railing(0,0,0,12.242,1.18,2,3,1,true))
 // Park with stepped retaining walls and sports courts on the higher side.
 for(let j=0;j<3;j++){
 let x=-79.1-17.965*j,h=top-.04+1.125*j
 slab(x,h,41.15,17.97,41.64,.47,'Grass')
 solid(x,(h-.468)/2,41.15,17.93,h-.466,41.61,'挡土石')
 for(let k=0;k<4;k++)for(let s of [-1,1])tree(x+s*rr(3.5,6.83),h,27.29+k*9.5,rr(9.01,16.08),rr(8.84,14.5),1)
 }
 for(let k=0;k<7;k++){
 let z=5.7+8.215*k
 at(-68.319,top,z,H,()=>{
 for(let s of [-1,1])box(s*1.293,.194,0,.164,.362,.431,'Granite')
 box(0,.414,0,3.11,.096,.62,'Granite')
 })
 if(k%2)pot(-67.932,top,z-3.285,.745)
 at(-51.983,top,z-.918,H,()=>{
 for(let s of [-1,0,1])solid(s*1.29,.202,0,.166,.385,.431,'Granite')
 solid(0,.426,0,3.19,.102,.517,'Granite')
 })
 tree(-49.498,Y,z+.211,rr(7.48,10.211),rr(4.782,6.612),1)
 }
}
export function coveredCourt(){
 setSeed(883)
 meshes()
 section('22 排球场 · 采光顶与钢桁架',()=>{
 const x=-59.753,z=27.13
 solid(x,(top-.54)*.5,z,19.47,top-.54,60.488,'挡土石')
 slab(x,top,z,19.654,60.537,.555,'Rubber','#567462')
 at(x,top,z,0,()=>{
 canopy()
 at(0,0,-14.683,0,court)
 at(0,0,14.683,0,court)
 for (let s of [-1,1])at(-2.991,.038,s*6.56,H,()=>net(6.042))
 })
 })
 section('23 运动区 · 林荫高台',terrace)
}
