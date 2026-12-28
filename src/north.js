import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,pitchY as Y,storey as fh} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {palm,shrub,planter,bloom,lamp,hedge,tree} from './garden.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'

import {studentZ as Z, teachingF2 as S1, teachingF3 as S2,setSeed} from './core.js'
import {ramp,bridgeRail,overpass} from './routes.js'
import {smallGate} from './lane.js'
const tileMat='釉面砖',ceilMat='铝格栅'
function studentBay(w,club){
 let metal='#596661'
 solid(0,1.79,-6.895,w,3.45,7.85,white)
 box(0,1.778,-2.932,w-.29,3.3,.127,metal)
 box(0,3.163,-2.811,w,.307,.131,'#e4bd76')
 for(let j=0;j<4;j++){
 let x=(j-1.5)*(w-.46)*.25,width=(w-.57)*.25
 let inside=club&&j===1
 panel(x,1.49,-2.851,width,2.901,inside?'#253335':'Glass','#a5ae9a')
 if(!inside){
 for(let k=0;k<38;k++)panel(x,.197+.071*k,-2.832,width,.014,'#b8b8ae')
 box(x,1.985,-2.802,width,.055,.086,metal)
 }
 box(x+width/2,1.564,-2.816,.078,3.01,.105,metal)
 }
 box(0,3.442,-2.75,w,.234,.332,white)
 if(club){
 label(-.832,3.159,-2.713,3.05,.272,'厦门一中采墨文学社','#374d50','#e6e5cb',{weight:700,font:common,ratio:.79})
 label(-3.686,1.894,-2.633,.496,1.081,'采墨','#1e2a2e','#efe5cc',{ratio:.88})
 for(let x of [-3.72,3.72])for(let y=0;y<13;y++)box(x,.273+.244*y,-2.631,.389,.07,.15,'#65645b')
 solid(.832,1.346,-1.942,2.315,1.252,.086,'Alu')
 panel(.832,1.346,-1.896,2.224,1.161,'#254e44')
 label(.832,1.813,-1.881,1.351,.176,'签 名 处','#d4dfd2',null,{ratio:.89})
 for(let s of [-1,1]){
 let x=.832+s*1.107
 box(x,.563,-1.948,.034,1.036,.034,steel)
 box(x,.138,-1.949,.055,.073,.711,steel)
 for(let k of [-1,1])sphere(x,.076,-1.949+k*.313,.047,.047,.043,'#303230')
 }
 box(.83,.392,-1.945,2.246,.062,.052,steel)
 }
}
function sink(){
 solid(0,.412,0,1.436,.808,.61,tileMat)
 box(0,.794,0,1.473,.124,.654,steel)
 box(0,.862,0,1.394,.023,.578,'#4e5754')
 for(let x of [-.386,.386]){
 post(x,.832,.219,.022,.273,steel)
 rod([x,1.089,.218],[x,1.14,.04],.024,steel)
 post(x,1.083,.048,.024,.069,steel)
 }
 for(let z of [-.321,.318])box(0,.866,z,1.46,.083,.046,steel)
 for(let x of [-.699,.699])box(x,.881,0,.052,.086,.608,steel)
}
function corridorBay(w,n,j){
 // White enamel tiles below the sill, cream plaster above, aluminium louvres on the soffit.
 const f=j*fh+.07
 at(0,f,0,0,()=>{
 if(j===0){studentBay(w,n===1);return}
 solid(0,1.829,-6.847,w-.018,3.657,8.206,white)
 box(0,.584,-2.718,w-.047,1.148,.061,tileMat)
 windowAt(.242,2.093,-2.665,w-3.612,2.09,7,.847,j<3?2:1)
 for(let k of [-1,1]){
 let x=k*(w/2-.926)
 door(x,.043,-2.637,1.204,2.373)
 panel(x,2.821,-2.612,1.236,.552,'Glass')
 box(x+.699,1.643,-2.606,.18,.124,.035,'#362620')
 }
 at(0,0,-10.984,PI,()=>{
 windowAt(.117,1.946,.01,w-1.261,2.011,8,.979,1)
 if(n%2===1){
 box(w/2-.466,1.865,.308,1.632,3.782,.69,brick)
 vent(w/2-.461,2.289,.67,1.305,1.522)
 }
 })
 if(j===2||j===1){
 box(-2.522,1.341,-2.598,.741,1.578,.155,'#a53931')
 panel(-2.522,1.341,-2.514,.674,1.442,'校务栏')
 at(2.491,2.857,-2.346,-.35,()=>{
 post(0,-.267,-.227,.037,.486,steel)
 disc(0,0,0,.278,'#434641',24)
 for(let i=0;i<8;i++)loop(0,0,.043,.071+.031*i,.007,steel,20)
 for(let i=0;i<9;i++)rod([0,0,.06],[.287*cos(tau*i/9),.287*sin(tau*i/9),.054],.006,steel,4)
 disc(0,0,.077,.067,'#c1bdae',14)
 })
 }
 })
}
function railingBay(w,plant){
 solid(0,.436,0,w,.856,.219,tileMat)
 bridgeTop(w)
 if(plant){
 box(.036,.622,.284,w*.74,.715,.525,white)
 box(.036,.991,.286,w*.75,.047,.54,'#efece2')
 bloom(.749,1.019,.271,1.16,.599)
 }
}
function bridgeTop(w){
 for(let a of [.956,1.173])rod([-w/2,a,0],[w/2,a,0],a>1?.049:.029,steel,9)
 for(let k=0;k<=2;k++)post((k-1)*w*.441,.862,0,.021,.329,steel,6)
}
function openWing(len,n,curved=false){
 const w=len/n
 for(let i=0;i<n;i++){
 let x=(i+.5)*w
 const portal=curved&&i===0
 at(x,0,0,0,()=>{
 for(let f=0;f<=6;f++){
 let y=fh*f+.07
 if(portal&&f<2){
 for(let s of [-1,1])solid(s*(w*.5-.245),y+fh*.5,-4.041,.445,fh,13.443,white)
 continue
 }
 slab(0,y,-4.116,w+.013,13.781,.24,white)
 if(f===6)continue
 if(f)tile(0,y+.005,.017,w,5.386,'Ceramic','#c99b7e')
 tile(0,y+3.471,.037,w,5.371,ceilMat,'#e3d9cc',1,[w/.804,4.48])
 if(!portal&&f===0&&curved&&i===1){ /* covered alcove */ }
 else corridorBay(w,i,f)
 box(0,y+3.572,2.514,w+.012,.37,.427,white)
 box(0,y+3.571,-2.459,w+.012,.365,.469,white)
 box(0,y+3.572,-10.98,w+.012,.334,.373,white)
 for(let s of [-1,1]){
 let xx=w*.25*s
 if(f&&!(i===2&&!curved&&s<0&&f<=2))at(xx,y,2.658,0,()=>railingBay(w*.5,(i+f)%2===0||i===1&&!curved))
 if(i===2&&!curved&&s<0&&f<=2&&f){
 // Leave the full width of the bridge free.
 let shift=-13.81+34.78-x
 let a=shift-2.16+w*.5
 if(a>.02)at(-w/2+a/2,y,2.659,0,()=>railingBay(a,false))
 }
 let cx=xx-w*.25
 if(!(i===2&&!curved&&f<=2&&s<0)){
 solid(cx,y+fh*.5,2.331,.473,fh,.52,white)
 box(cx,y+.647,2.332,.49,1.266,.536,tileMat)
 }
 post(xx,y+3.413,-.11,.236,.088,'Daylight',14)
 }
 if(!curved&&i===0&&f===2){
 at(-1.057,y+.018,2.077,0,sink)
 for(let j of [-1,1])at(j*.487+2.012,y+.021,1.749,.098*j,()=>{
 box(0,.772,0,.734,.054,.53,'#68b0cf')
 box(0,.391,.36,.469,.061,.416,'#617d9a')
 for(let k of [-.291,.291])box(k,.371,0,.064,.773,.061,'#b2b1a8')
 block(0,.376,.036,.759,.768,.741)
 })
 }
 }
 })
 }
 roof(len/2,fh*6+.085,-4.136,len+1.06,14.61,1.633)
}
function sincerity(includeEvents=true){
 at(-34.78,0,Z,0,()=>openWing(45,5))
 at(10.216,0,Z,-.226,()=>{
 openWing(30.4,3,true)
 redTower(28.841,.04,-4.264,5.81,23.576,13.654,fh,{stripe:.434})
 // Projection of the glass lift shaft at the eastern end.
 let x=24.143
 solid(x,12.29,2.225,2.85,24.536,2.623,'#3b6567')
 for(let s of [0,H,-H])at(x,0,2.222,s,()=>{
 let z=s===0?1.332:1.451,w=s===0?2.868:2.667
 for(let f=0;f<=6;f++){
 let h=f===6?1.513:fh
 panel(0,f*fh+h/2,z,w,h,'BlueGlass','#8ab7b8')
 for(let yy of [0,h*.519])box(0,f*fh+yy,z+.048,w,.031,.047,'#728685')
 for(let k of [-1,1])box(k*w*.472,f*fh+h/2,z+.038,.057,h,.069,steel)
 }
 })
 for(let f of [0,1,2])post(5.2,7.431,-7.16+2.948*f,.243,.079,'Daylight',12)
 })
 roof(-44.584,23.202,Z-4.087,20.54,14.64,1.545)
 at(7.281,0,-96.876,PI/4,()=>{
 const ht=24.41
 solid(0,ht/2,0,6.41,ht,6.41,brick)
 for(let a of [0,-H,H,PI])at(0,0,0,a,()=>{
 for(let y of [3.95,7.82,11.66,15.56])box(0,y,3.224,6.497,.462,.11,white)
 if(a===0||a===-H){
 roundPane(.066,20.694,3.225,1.839,'#f2ede3')
 label(0,12.084,3.376,1.35,5.438,'思诚楼','#7d542f',null,{raised:true,ratio:.897})
 }
 if(a===0||a===H)for(let f=0;f<6;f++){
 let y=fh*f+1.936
 windowAt(2.587,y,3.312,.878,3.153,1,.995,2)
 }
 quad([-3.32,ht,3.32],[3.32,ht,3.32],[0,ht+1.782,0],null,'BlueGlass','#b4cdcf')
 for(let k=-2;k<=2;k++)rod([k*1.651,ht+.015,3.32],[0,ht+1.793,0],.039,steel,6)
 box(0,ht+.021,3.202,6.566,.149,.11,steel)
 })
 })
 if(includeEvents)section('百廿 · 思诚楼长联',()=>{
 banner(-8.321,13.616,Z+3.49,1.689,19.056,'大任在肩誓成强国伟岸之人')
 banner(-2.845,13.616,Z+3.49,1.689,19.056,'感恩由心长记亲师勿忘为怀')
 })
 // 1F and 2F wrap around the end of Keqin.
 for(let y of [S1,S2]){
 overpass(-46.681,-96.864,-84.079,y,4.933)
 slab(-47.744,y,-82.129,7.019,3.96,.293,white)
 tile(-47.76,y+.005,-82.128,6.957,3.936,'Ceramic','#be9578')
 at(-47.756,y,-80.235,0,()=>bridgeRail(7.066))
 at(-44.303,y,-82.094,H,()=>bridgeRail(4.056))
 }
 for(let s of [-1,1])for(let z of [-95.792,-89.178,-82.034])post(-46.681+s*2.118,0,z,.257,S2-.168,white)
 for(let i=0;i<4;i++){
 let z=-95+i*5.579,x=-40+i*1.134

 planter(x,z,4.572,3.671,.029,.432)
 hedge(x,.486,z,4.29,3.39,.621,true)
 tree(x,.48,z,rr(12.83,17.23),rr(8.165,10.65),2)
 }
}
function xingjian(){
 const w=34.3,d=17.19,n=7,step=3.55,h=n*step
 at(-71.26,fh,-24.285,0,()=>{
 solid(0,h/2,0,w,h,d,white)
 for(let side of [0,PI])at(0,0,0,side,()=>{
 for(let j=0;j<n;j++){
 let y=j*step
 for(let i=0;i<7;i++){
 let x=4.85*(i-3)
 if(i===1||i===5)box(x,y+1.77,8.62,5.021,step,.21,brick)
 windowAt(x-.352,y+1.879,8.759,2.539,1.702,4,.968,1)
 if(i!==1&&i!==5)ac(x+1.591,y+1.45,8.872)
 }
 box(0,y+.074,8.687,w+.12,.394,.36,white)
 }
 })
 for(let s of [-1,1])at(s*w*.5,0,0,s*H,()=>{
 box(0,h/2,.175,d,h,.38,brick)
 for(let f=0;f<n;f++){
 let y=f*step
 box(0,y+.016,.453,d+.39,.443,.249,white)
 for(let x of [-4.945,5.356]){
 box(x,y+1.74,.399,4.39,step,.17,white)
 windowAt(x,y+1.831,.498,1.433,2.19,3,.82,1)
 for(let k=-4;k<=4;k++)box(x,y+1.811+k*.216,.591,1.496,.045,.042,steel)
 ac(x+1.196,y+1.498,.562)
 }
 }
 label(-.098,15.89,.631,1.481,6.83,'行健楼','#f2cc80',null,{ratio:.944,raised:true})
 })
 box(0,h+.041,0,w+.912,.522,d+.984,white)
 for(let k of [-1,1]){
 box(0,h+.54,k*8.695,w+.19,.72,.241,white)
 box(16.993*k,h+.54,0,.284,.72,d,white)
 box(11.779*k,h+1.36,5.559,5.42,2.671,5.069,brick)
 for(let j=0;j<9;j++){
 let x=(j-4)*3.5
 at(x,h+.387,k>0?.627:-5.046,0,()=>{
 for(let x of [-1.368,1.368])for(let z of [-1.941,1.91])post(x,0,z,.047,z>0?.443:1.847,steel,4)
 for(let i=-2;i<=2;i++){
 let p=i*.642
 quad([p-.311,.32,2.258],[p+.313,.32,2.258],[p+.313,1.954,-2.264],[p-.311,1.954,-2.264],'BlueGlass','#788990')
 }
 for(let z of [-2.247,0,2.257])box(0,1.147-z*.359,z,3.235,.069,.065,steel)
 })
 }
 }
 })
}
function xingmin(){
 const h=fh*6
 at(-75.635,fh,-118.927,.591,()=>{
 const w=72.207,d=14.137
 solid(0,h*.5,0,w,h,d,white)
 for(let s of [0,PI])at(0,0,0,s,()=>{
 let z=d*.5
 for(let f=0;f<6;f++){
 let y=f*fh
 for(let k=0;k<11;k++){
 let x=w*(k-5)/11
 if(k===2||k===8)box(x,y+1.83,z+.026,6.37,fh,.166,brick)
 windowAt(x,y+2.022,z+.125,5.39,1.969,7,.989,1)
 if(k%3===0)ac(x+2.228,y+.665,z+.106)
 box(x-3.136,y+1.887,z+.118,.41,3.894,.434,white)
 }
 box(0,y+.16,z+.148,w,.274,.291,white)
 }
 })
 for(let side of [-1,1])at(w/2*side,0,0,H*side,()=>{
 redTower(-4.143,0,.093,6.134,h+1.486,2.743,fh,{stripe:.516})
 for(let f=0;f<6;f++)windowAt(1.976,1.89+f*fh,.062,4.661,1.936,5)
 if(side<0)label(-4.137,11.529,1.531,1.469,5.947,'行敏楼','#eed185',null,{ratio:.933,raised:true})
 })
 roof(0,h+.074,0,w+.959,d+1.734,1.741)
 })
 // The short return of the angled laboratory building faces the blue court.
 at(-39.549,fh,-139.061,0,()=>{
 solid(0,11.536,0,15.135,23.076,14.119,white)
 redTower(-5.818,0,4.39,4.063,23.995,6.747,fh,{stripe:.485})
 for(let f=0;f<6;f++){
 let y=f*fh
 windowAt(1.781,y+2.123,7.141,8.419,1.61,7)
 box(1.821,y+.195,7.645,11.51,.507,1.57,white)
 railing(1.79,y+.44,8.302,11.538,.625,1.82,3)
 ac(-2.25,y+2.05,7.353)
 }
 roof(.05,23.145,0,16.871,15.865,1.575)
 })
 at(-47.038,S1,-122.836,H,()=>skywalk(0,0,0,17.44,4.054,3,fh,false,3))
 for(let z=-130.932;z<-114.3;z+=2.035){
 for(let k of [-1,1])post(-47.036+1.87*k,S1+3*fh,z,.057,3.2,steel)
 rod([-48.991,S1+3*fh+3.222,z],[-45.056,S1+3*fh+3.222,z],.072,steel,6)
 }
 box(-47.036,S1+3*fh+3.231,-122.873,4.215,.075,17.257,'Clear')
}
export function northernBuildings(includeEvents=true){
 setSeed(170414)
 section('10 思诚楼 · 学生发展中心与圆窗角楼',()=>sincerity(includeEvents))
 section('11 行健楼 · 球场西侧',xingjian)
 section('30 行敏楼 · 实验楼',xingmin)
 smallGate()
}
