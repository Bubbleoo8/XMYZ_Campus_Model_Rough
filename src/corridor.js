import {studyRoom} from './classroom.js'
import {T,PI,H,tau,sin,cos,abs,rr,rng,setSeed,choose,at,box,solid,slab,post,rod,sphere,block,tile,panel,stairs,section,storey as fh,mat} from './core.js'
import {common,canvas,special,label,fill,line,ellipse,seedNoise,print} from './surfaces.js'
import {door,white,steel,railing,windowAt,notice,canopy} from './parts.js'
import {shrub,planter,palm,bloom} from './garden.js'

const ceramic='釉面砖',ceiling='铝格栅',cream='#deddd2',size=3.85
function awning(){
 mat(ceiling,'#edeae1',canvas(256,256,(g,w,h)=>{
 let ramp=g.createLinearGradient(0,0,32,0)
 for(let k=0;k<8;k++){
 let x=k*32
 fill(g,'#433a30',x,0,32,h);fill(g,'#a59a85',x+6,0,8,h)
 fill(g,'#ded8c8',x+13,0,17,h);fill(g,'#efe9de',x+18,0,4,h)
 }
 seedNoise(g,w,h,6)
 }),[.8,1.8],{side:T.DoubleSide})
 special('二楼 · 方位牌',748,154,(g,w,h)=>{
 fill(g,'#dfd9cb',0,0,w,h)
 fill(g,'#493929',0,126,w,28);fill(g,'#75212c',658,0,90,126)
 g.textAlign='center';g.fillStyle='#fff1d5';g.font='bold 65px Georgia';g.fillText('2',686,86)
 g.font='23px Georgia';g.fillText('/F',725,88)
 for(let [x,name,en] of [[149,'行敏楼','Xingmin Building'],[389,'电梯','Elevator']]){
 print(g,name,x,54,49,'#2a1f1b',5,common,700)
 g.font='21px Arial';g.fillText(en,x,103)
 }
 g.strokeStyle='#2a1f1b';g.lineWidth=4
 g.strokeRect(456,29,44,60)
 for(let x of [469,487]){ellipse(g,'#342e2b',x,47,4,4);fill(g,'#342e2b',x-4,52,8,22)}
 for(let t of [-1,1])line(g,'#2a1f1b',6,620,68,594,68+24*t)
 line(g,'#2a1f1b',6,561,68,620,68)
 })
 special('教学楼 · 名言',256,376,(g,w,h)=>{
 fill(g,'#dfccb0',0,0,w,h);fill(g,'#7a3122',13,10,230,354);fill(g,'#e2caa4',16,13,224,348)
 for(let [i,t] of ['学而不思则罔','思而不学则殆'].entries())print(g,t,173-i*82,167,32,'#461e19',8,undefined,500,true)
 print(g,'论语',77,317,15,'#602927',1,common)
 seedNoise(g,w,h,8)
 })
 special('门窗 · 书山',424,704,(g,w,h)=>{
 for(let i=0;i<3;i++){
 let x=64+i*141
 print(g,['书山有路','勤为径','学海无涯'][i],x,296,66,i===1?'#d59939':'#675741',21,undefined,400,true)
 }
 for(let k=0;k<4;k++){
 fill(g,k===3?'#cc8544':'#735645',102+k*11,502+k*31,202-k*6,22)
 fill(g,'#ffffeb',107+k*11,508+k*31,196-k*6,10)
 }
 },{alphaTest:.25})
}
function chromeRail(w){
 for(let k of [.119,.37])rod([-w/2,k,0],[w/2,k,0],k>.25?.05:.037,steel,10)
 let n=Math.ceil(w/1.67)
 for(let i=0;i<=n;i++)post(-w/2+i*w/n,0,0,.036,.369,steel,8)
 block(0,.18,0,w,.379,.079)
}
function classBay(){
 // One open bay with dark blue curtains, storage and a decorated rear board.
 const blue='#243850'
 function glazing(x,z,width){
 let n=8
 box(x,2.044,z,width,2.112,.033,'Clear')
 for(let j=0;j<=n;j++)box(x+(j/n-.5)*width,2.026,z,.076,2.256,.095,cream)
 for(let y of [1,2.576,3.121])box(x,y,z,width+.04,.069,.139,cream)
 for(let k of [-1,0,1]){
 let a=x+k*width*.39
 for(let j=-4;j<=4;j++){
 let x1=a+.069*j
 let z1=z-.171+.066*(j%2)
 rod([x1,1.029,z1],[x1-.034*j,1.929,z1-.03],.059,blue,6,false,.043)
 rod([x1-.034*j,1.929,z1-.03],[x1,3.146,z1],.046,blue,6,false,.078)
 }
 }
 }
 solid(4.588,1.764,-10.903,9.114,3.532,.26,white)
 solid(8.997,1.776,-6.743,.239,3.541,8.349,white)
 solid(.044,1.776,-6.743,.188,3.541,8.349,white)
 solid(5.516,.524,-2.685,6.94,1.041,.156,ceramic)
 solid(4.538,3.314,-2.686,9.079,.348,.166,white)
 solid(1.904,1.72,-2.663,.323,3.493,.201,white)
 solid(.219,1.715,-2.682,.423,3.42,.233,white)
 block(5.527,2.037,-2.68,6.96,2.108,.139)
 glazing(5.521,-2.682,6.938)
 for(let x of [3.898,6.86])panel(x,1.788,-2.588,.766,1.368,'门窗 · 书山')
 door(1.071,.008,-2.635,1.239,2.393,cream,white,true)
 panel(1.073,2.799,-2.692,1.21,.676,'Clear')
 at(.464,0,-2.739,H-.084,()=>{
 box(.616,1.212,0,1.23,2.406,.047,cream)
 box(.611,1.617,.032,.561,.964,.021,'#8c9b97')
 box(.62,.521,.043,.912,.739,.028,white)
 box(1.024,1.053,.077,.046,.109,.088,'Alu')
 })
 slab(4.56,0,-6.656,9.129,8.123,.181,'Ceramic','#ddd1c4')
 solid(.471,.633,-6.937,.578,1.241,6.246,'Wood')
 for(let i=0;i<15;i++)for(let k=0;k<3;k++){
 let z=-9.939+i*.42,y=.224+.401*k
 box(.769,y,z,.044,.394,.409,'#b97c5d')
 post(.81,y+.084,z-.121,.026,.043,steel,7)
 }
 at(.148,0,-6.766,H,()=>{
 box(0,2.135,0,6.351,1.474,.042,'Wood')
 panel(0,2.135,.033,6.28,1.405,'#355140')
 label(0,2.413,.061,3.863,.448,'青春正当时','#f9d498')
 for(let x of [-2.41,1.778,2.336])panel(x,1.99,.061,.498,.569,'试卷')
 })
 panel(4.349,1.994,-10.74,6.59,2.074,'NightGlass','#b6d0ce')
 for(let j=0;j<7;j++)box(1.06+j*1.095,2.013,-10.691,.073,2.09,.134,cream)
 at(4.505,.007,-6.746,-H,studyRoom)

 for(let j=0;j<3;j++){
 let x=1.643+j*2.722
 for(let k=-7;k<=7;k++){
 let xx=x+k*.066
 let bend=-k*.056
 let mat='#273c54'
 rod([xx,.987,-10.527],[xx+bend,1.537,-10.46],.047,mat,5,false,.037)
 rod([xx+bend,1.535,-10.46],[xx,3.139,-10.527],.042,mat,5,false,.063)
 }
 }
 label(1.159,3.291,-2.564,1.147,.275,'自习教室','#f6e6ca','#823235',{font:common,ratio:.82})
}

import {returnStair,overpass,bridgeRail} from './routes.js'
import {studentZ as Z,teachingF2 as low,teachingF3 as high} from './core.js'
import {quad,disc,loop} from './core.js'
import {pot} from './garden.js'
function reading(){
 // Slatted benches, circular cut-outs in both end panels, rubber feet and desk plants.
 const tone='Wood',tint='#c29e82',dark='#9d6f5a'
 function end(z){
 for(let i=0;i<24;i++){
 let pt=(k,r,t)=>{
 let a=k*2*PI/24
 let q=t?.329/Math.max(abs(cos(a)),abs(sin(a))):r
 return [cos(a)*q,.338+sin(a)*q,z]
 }
 let a=pt(i,.143),b=pt(i+1,.143),c=pt(i+1,0,1),d=pt(i,0,1)
 quad(a,d,c,b,tone,tint)
 quad(b,c,d,a,tone,tint)
 let v=p=>[p[0],p[1],z-.035]
 quad(v(a),v(b),b,a,tone,dark)
 quad(v(a),v(d),v(c),v(b),tone,tint)
 }
 box(0,.702,z-.014,.66,.085,.047,tone,tint)
 for(let s of [-1,1])box(s*.319,.338,z-.018,.028,.664,.046,tone,tint)
 }
 for(let k of [-1,1]){
 at(k*1.055-.031,0,.08,0,()=>{
 solid(0,.757,0,.691,.056,1.824,tone,tint)
 for(let s of [-1,1]){
 at(0,0,.886*s,s===1?0:PI,()=>end(0))
 let x=s*.647
 for(let a of [-1,1]){
 box(x,.201,a*.819,.412,.411,.078,tone,tint)
 box(x,.04,a*.789,.418,.033,.114,dark)
 }
 for(let j=-2;j<=2;j++)box(x+j*.085,.413,0,.078,.053,1.811,tone,tint)
 block(x,.235,0,.418,.47,1.803)
 }
 label(0,.61,.899,.516,.119,k===1?'读书角':'书是人类进步的阶梯','#613424','#eee8d6',{ratio:k===1?.93:.8})
 for(let i=-1;i<=1;i++){
 let z=i*.486
 post(0,.785,z,.053,.112,'Porcelain',9,.088)
 post(0,.884,z,.082,.018,'#382919',10)
 for(let j=0;j<8;j++){
 let a=tau*j/8,d=rr(.042,.128),x=cos(a)*d,zz=z+sin(a)*d,h=.91+rr(.05,.17)
 rod([0,.893,z],[x,h,zz],.003,'#7d9952',4)
 sphere(x,h,zz,.052,.064,.059,'Hedge',6,4,choose(['#f1f8cc','#889c5a','#93d874']),1.12,.234)
 }
 }
 })
 }
 for(let x of [-1.045,1.045]){
 box(x,1.974,-1.471,.691,1.088,.058,tone,dark)
 for(let k of [-1,1]){
 box(x+k*.34,1.968,-1.422,.036,.997,.038,tone)
 box(x,1.968+.514*k,-1.42,.757,.049,.04,tone)
 }
 panel(x,1.978,-1.431,.612,.984,'教学楼 · 名言')
 }
}
function water(){
 let m='#323532'
 solid(0,.646,0,1.147,1.294,.386,m)
 box(0,.422,.211,1.106,.816,.041,steel)
 box(0,1.03,.209,1.02,.389,.043,steel)
 for(let x of [-.413,-.205,0,.205,.413]){
 box(x,1.195,.307,.043,.103,.141,'#373935')
 post(x,1.161,.373,.016,.071,steel)
 box(x,1.224,.39,.029,.026,.022,'#318eb9')
 }
 box(0,.81,.311,1.09,.063,.252,steel)
 label(0,1.349,.237,.424,.128,'饮用水','#203233','#e5e2d1',{ratio:.72})
}
function gallery(){
 at(-8.02,.07,1.284,0,()=>returnStair(0,5))
 for(let level=0;level<=6;level++){
 let y=fh*level+.07
 slab(1.784,y,-.023,14.873,5.567,.223,'Ceramic','#bd8d77')
 slab(-8.046,y,2.003,4.927,1.452,.259,'Ceramic','#c89679')
 if(!level||level===6)slab(-8.048,y,-1.825,5.037,6.263,.256,white)
 slab(-8.092,y,-7.926,5.176,6.314,.311,white)
 slab(-2.78,y,-6.855,5.561,8.284,.247,'Ceramic','#c99a78')
 if(level!==2)slab(4.558,y,-6.866,9.114,8.266,.256,white)
 if(level===6)break
 if(level===2)at(0,y,0,0,classBay)
 else {
 solid(4.526,y+1.837,-6.806,9.042,3.591,8.168,white)
 windowAt(4.631,y+2.122,-2.682,6.274,2.033,7,.96,2)
 door(1.088,y+.018,-2.632,1.245,2.411)
 }
 solid(-8.059,y+1.891,-7.973,5.229,3.674,6.073,white)
 solid(-5.474,y+1.929,-7.552,.177,3.86,6.74,white)
 solid(-2.763,y+1.803,-10.936,5.569,3.607,.223,white)
 box(-2.763,y+.588,-10.804,5.528,1.167,.056,ceramic)
 if(level===2||level===1){
 at(-2.817,y,-9.266,0,reading)
 at(-5.108,y,-7.285,H,water)
 for(let k of [-1,1]){
 box(-5.365,y+.586,-5.818+k*1.466,.032,1.181,3.001,ceramic)
 post(-2.666,y+3.397,-5.213+k*3.719,.231,.143,'Daylight',14)
 }
 tile(-2.675,y+3.541,-6.845,5.396,8.216,ceiling)
 }
 for(let [x,w] of [[4.596,8.97],[-7.871,5.649],...(level>=3?[[-2.64,4.899]]:[])]){
 if(level===0)continue
 solid(x,y+.429,2.667,w,.871,.196,ceramic)
 at(x,y+.866,2.663,0,()=>chromeRail(w))
 }
 for(let x of [-5.328,-.118,4.611,8.873]){
 solid(x,y+fh/2,2.35,.586,fh,.587,white)
 box(x,y+.581,2.35,.601,1.176,.602,ceramic)
 }
 for(let z of [-2.488,2.343])box(1.743,y+fh-.317,z,14.763,.287,.498,white)
 for(let x of [-4.288,.624,5.536]){
 post(x,y+3.368,0,.277,.095,'Daylight',17)
 }
 tile(1.84,y+3.472,-.017,14.796,5.493,ceiling,'#dad5cd',1,[18.435,3.052])
 at(-.083,y,-2.406,.009,()=>{
 box(0,1.798,0,.992,3.594,.54,white)
 box(0,.59,0,1.001,1.189,.554,ceramic)
 label(0,2.057,.282,.735,.313,level?'思诚楼':'社团活动室','#802834','#f2f2e7',{font:common,ratio:.66,weight:700})
 if(level)label(0,1.757,.288,.71,.186,level+'F   自习区','#384242','#f2f2e9',{font:common,ratio:.82})
 })
 if(level>0&&level<=2){
 overpass(-2.681,2.7,6.588,y,4.934,white)
 }
 at(-.661,y,-11.088,PI,()=>{
 for(let i=0;i<3;i++)windowAt(-5.928+i*6.136,2.051,.074,4.176,2.095,5,.934)
 })
 }
 at(-3.835,high,.032,H,()=>{
 for(let s of [-.81,.81])post(s,3.151,0,.011,.344,'Alu',5)
 box(0,3.034,0,1.937,.397,.054,'#493f39')
 panel(0,3.042,.039,1.902,.382,'二楼 · 方位牌')
 })
 for(let j of [1,2,3]){
 at(-5.313,.07+fh*j,-2.67,H,()=>{
 box(0,1.922,0,.861,1.264,.086,'Wood')
 panel(0,1.922,.058,.767,1.141,'教学楼 · 名言')
 })
 }
 solid(-10.588,11.576,-4.182,.138,23.111,13.603,white)
 at(-10.678,0,-6.024,-H,()=>{for(let f=1;f<6;f++)windowAt(0,f*fh+2,0,6.832,1.931,8)})
}
export function corridor(){
 setSeed(64653)
 awning()
 section('25 思诚楼 · 二层教室与读书角',()=>at(-44,0,Z,0,gallery))
}
