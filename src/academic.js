import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,pitchY as Y,storey as fh,mat} from './core.js'
import {label,common,canvas,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {palm,shrub,planter,bloom,lamp,hedge,tree} from './garden.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'
import {roundSign,anniv,couplet} from './identity.js'
import {returnStair,bridgeRail,overpass} from './routes.js'
import {yardZ,teachingF2 as F2,teachingF3 as F3} from './core.js'
export const classroomCenter=[-74,.078,-88.5]
export const wingX=-78.5
// The red cores are hollow. Both end landings open into the same continuous balcony.
const pitchEnd=23.43
const signC='#f0d395'
function coreFacades(s,gate,isQin,height){
 const cx=s*pitchEnd
 const depth=gate?11.84:8.92,mid=gate?1.45:0
 const low=mid-depth/2,high=mid+depth/2
 const width=7.05
 const h=height+(gate?1.343:.08)
 const wall=gate?brick:white
 // Outer side of each stairwell
 at(s*27.005,0,mid,s*H,()=>{
 solid(0,h/2,0,depth,h,.261,brick)
 for(let j=1;j<6;j++){
 box(0,j*fh,0,depth+.112,.488,.344,white)
 if(gate)box(0,j*fh-.133,.195,depth+.286,.092,.178,white)
 }
 if(gate){
 for(let i=0;i<6;i++){
 let y=fh*i
 panel(s*3.55,y+1.929,.185,4.34,3.24,'BlueGlass','#b3c7cd')
 for(let j=0;j<9;j++){
 box(s*3.55,y+.428+j*.36,.241,4.365,.135,.217,'#33424b')
 box(s*3.55,y+.489+j*.36,.348,4.36,.035,.025,'#536667')
 }
 }
 canopy(1.79*s,h+.022,.172,7.75,1.52,13)
 }else if(isQin){
 panel(.31,h-1.801,.144,7.621,1.63,'Glass')
 for(let j=0;j<15;j++)box(.31+(j-7)*.512,h-1.803,.211,.048,1.69,.102,white)
 for(let j=0;j<3;j++)box(.31,h-2.55+j*.47,.24,7.647,.046,.068,steel)
 canopy(.31,h-.879,.14,8.646,1.357,13)
 box(-1.38,h+.943,-4.268,4.82,3.718,4.581,brick)
 }
 label(gate?-s*2.33:0,gate?7.689:11.73,.228,gate?1.58:1.36,gate?5.7:4.386,isQin?'恪勤楼':'弘毅楼',signC,null,{raised:true,ratio:.89})
 })
 // Gable facing the courtyard on the gate side. The field end opens into its gallery.
 if(gate){
 solid(cx,h/2,high-.087,width,h,.215,brick)
 for(let j=1;j<6;j++)box(cx,j*fh,high-.084,width+.118,.472,.314,white)
 roundPane(cx,height-1.731,high+.06,2.114,'#b8d7df',true)
 canopy(cx,height-1.686,high+.12,7.31,1.382,14)
 box(cx,h+.014,mid,width+.36,.15,depth+.36,white)
 for(let j=0;j<6;j++){
 let y=j*fh
 box(cx,y+.649,high-.227,width,1.244,.095,'#d6c7b2')
 box(cx,y+2.431,high-.226,width,2.255,.097,'#f4f0e7')
 at(cx,y,high-.296,PI,()=>notice(0,2.06,0,3.22,1.49))
 }
 }
 // Back of stair. Slim windows and external service bays.
 at(cx,0,low,PI,()=>{
 solid(0,h/2,0,width,h,.232,wall)
 for(let j=0;j<6;j++){
 const y=j*fh
 box(0,y,.081,width+.028,.456,.187,white)
 windowAt(0,y+1.873,.14,gate?3.539:4.613,1.696,5,1,1)
 if(!gate&&isQin&&j>0)ac(s*2.824,y+1.181,.173)
 if(!gate&&!isQin)windowAt(s*2.961,y+1.853,.128,.741,1.171,2)
 }
 })
 at(cx,.07,2.15,0,()=>returnStair(0,5))
 for(let j=0;j<6;j++){
 let y=j*fh
 for(let k of [-1,1]){
 solid(cx+k*2.998,y+1.948,-.955,.879,3.791,6.649,white)
 box(cx+k*2.97,y+.622,2.428,.91,1.17,.082,'#d4c8b9')
 }
 box(cx,y+3.449,2.21,5.85,.514,.383,white)
 label(cx,y+3.404,2.417,1.774,.361,(isQin?'恪勤楼  ':'弘毅楼  ')+(j+1)+'F','#752b29','#e6ddcf',{font:common,weight:600,ratio:.75})
 if(j<5){
 at(cx-2.386,y+.084,-1.604,H,()=>label(0,2.513,0,1.245,.266,'靠右慢行','#862432','#f1e7ce',{font:common}))
 at(cx+2.386,y+.084,-1.604,-H,()=>label(0,2.513,0,1.245,.266,'靠右慢行','#862432','#f1e7ce',{font:common}))
 }
 }
}
function galleryMaterials(){
 mat('廊顶格栅','#ffffff',canvas(192,192,(g,w,h)=>{
 for(let i=0;i<8;i++){
 const y=24*i
 fill(g,'#453e37',0,y,w,24)
 fill(g,'#938671',0,y+5,w,18)
 fill(g,'#e0d8c7',0,y+9,w,13)
 fill(g,'#f1ebdb',0,y+9,w,3)
 }
 seedNoise(g,w,h,6)
 }),[1.151,.674],{side:T.DoubleSide})
 special('内廊 · 窗纱',768,384,(g,w,h)=>{
 fill(g,'#5a6b70',0,0,w,h)
 for(let i=0;i<8;i++){
 let x=94*i
 fill(g,'#435151',x,10,84,355)
 fill(g,'#7c8b82',x+4,13,71,212)
 fill(g,'#243432',x+6,224,67,119)
 for(let k=0;k<4;k++)fill(g,'#707060',x+rr(10,56),rr(250,292),21,rr(14,40))
 }
 for(let j of [0,1,2]){
 let width=[128,97,147][j],x=[0,350,621][j]
 for(let i=0;i<width;i+=2){
 let c=Math.round(42+16*sin(i*.35)+10*cos(i*.15))
 fill(g,'rgb('+c+','+(c+17)+','+(c+28)+')',x+i,0,2,h)
 }
 }
 for(let i=0;i<2;i++)fill(g,'#ffface',145+310*i,49,124,6)
 fill(g,'#dae6e411',0,0,w,h)
 seedNoise(g,w,h,6)
 },{gloss:true,shininess:53})
 for(let i=0;i<4;i++)special('廊柱题签'+i,192,302,(g,w,h)=>{
 fill(g,'#68212a',0,0,w,h)
 fill(g,'#fcf3d9',6,24,w-12,h-31)
 fill(g,'#aa7a58',87,34,2,248)
 print(g,['诚','毅','勤','敏'][i],136,87,47,'#6e2429',1)
 print(g,['诚以立身','毅以致远','勤以修业','敏以求新'][i],51,153,38,'#412d25',13,undefined,600,true)
 })
}
function bayWindows(cen,y,i,j){
 const w=8.976
 solid(cen,y+1.925,0,w,3.699,8.796,white,null,[.855,.829,.962,.983])
 at(cen,y,-4.413,PI,()=>windowAt(0,1.943,0,6.99,2.045,8,1,1))
 box(cen,y+.571,4.422,w,1.047,.061,'Ceramic','#ffead4')
 box(cen,y+.108,4.476,w,.112,.061,'#948a7b')
 windowAt(cen-.03,y+2.091,4.458,5.101,2.138,6,.919,1,0)
 panel(cen-.03,y+2.091,4.505,5.078,2.104,(i+j)%4===0?'NightGlass':'内廊 · 窗纱')
 for(let s of [-1,1]){
 door(cen+3.483*s,y+.071,4.468,1.177,2.46,'#e9e6d9')
 panel(cen+3.483*s,y+2.895,4.507,1.19,.571,'内廊 · 窗纱')
 box(cen+3.483*s,y+2.422,4.592,.64,.138,.022,'#8e3030')
 }
 box(cen,y+3.319,4.472,w,.124,.164,'#d5d2c6')
 if(!j||i%2)box(cen+2.723,y+2.237,4.49,.245,.134,.041,'#3d3432')
}
function wing(zPos,yaw,isQin){
 at(wingX,0,zPos,yaw,()=>{
 const height=fh*6,west=isQin?-1:1
 for(let s of [-1,1])coreFacades(s,s===west,isQin,height)
 for(let j=0;j<=6;j++){
 const y=j*fh
 if(j===0||j===6)slab(0,y+.07,1.5,54.3,12.11,.221,white)
 else{
 slab(0,y+.07,1.5,41.9,12.11,.221,white)
 for(let s of [-1,1]){
 slab(s*pitchEnd,y+.07,4.851,4.961,5.406,.221,white)
 slab(s*pitchEnd,y+.07,-4.166,4.961,.774,.221,white)
 slab(s*26.53,y+.07,1.496,1.25,12.11,.221,white)
 }
 }
 if(j===6)break
 tile(0,y+.078,5.736,53.846,2.932,'Ceramic','#caa98d')
 box(0,y+3.593,5.836,53.89,.067,3.08,'廊顶格栅',null,.92,32)
 box(0,y+fh-.213,7.225,54.02,.364,.394,white)
 box(0,y+fh-.114,-4.55,54.173,.267,.351,white)
 for(let i=0;i<4;i++){
 let cen=(i-1.5)*9
 const passage=i===(isQin?3:0)&&j===0
 const room=isQin&&i===2&&j===0||!isQin&&i===2&&j===1
 if(!passage&&!room)bayWindows(cen,y,i,j)
 if(passage){
 tile(cen,y+.084,.98,8.936,11.29,'Granite')
 for(let s of [-1,1])solid(cen+s*4.453,y+1.935,0,.105,3.709,8.819,white)
 box(cen,y+3.525,4.461,8.957,.367,.184,'#eee9dd')
 for(let a of [-2.29,1.62])post(cen,y+3.483,a,.266,.081,'Daylight',12)
 }
 }
 for(let s of [-1,1]){
 // Two red reliefs on the white outer wall
 const x=9.01*s
 box(x,y+1.912,-4.663,2.051,3.809,.803,brick)
 box(x,y+.014,-4.682,2.109,.423,.819,white)
 at(x,y,-5.084,PI,()=>vent(0,2.29,0,1.69,.89))
 for(let k of [-1,1])at(x+1.036*k,y,-4.708,k*H,()=>vent(0,2.296,0,.471,.934))
 const slot=s*18.966,open=!isQin&&s===west&&j<=2
 if(!open){
 solid(slot,y+1.942,0,1.902,3.684,8.731,white)
 at(slot,y,-4.39,PI,()=>windowAt(0,1.963,0,1.136,1.839,2))
 at(slot,y,4.39,0,()=>{notice(0,1.843,0,1.204,.982)})
 }else tile(slot,y+.082,0,1.899,8.851,'Ceramic','#d4a98a')
 }

 for(let i=-4;i<=4;i++){
 let x=i*4.5
 solid(x,y+fh/2,7.021,.353,fh,.461,white,null,[.82,.84,.941,.979])
 box(x,y+3.536,5.84,.573,.118,3.043,white)
 post(x+.291,y+.041,7.163,.061,3.79,'#dcd9cc',8)
 if(i%2===0){
 solid(x,y+fh/2,4.388,.416,fh,.371,white,null,.811)
 for(let k of [-1,1])at(x+k*.184,y,6.896,k*H,()=>panel(0,2.192,0,.317,.51,'廊柱题签'+(abs(i+4+j+(isQin?0:1))%4)))
 panel(x,y+2.026,7.265,.322,.496,'廊柱题签'+(abs(i+4+j+(isQin?0:1))%4))
 }
 if(i<4){
 post(x+2.25,y+3.473,5.785,.19,.067,'Daylight',12)
 if(j){
 solid(x+2.25,y+.469,7.331,4.5,.866,.231,white)
 box(x+2.25,y+.439,7.605,3.834,1.066,.6,white)
 box(x+2.25,y+.972,7.608,3.861,.052,.616,'#d5d3c5')
 railing(x+2.25,y+.871,7.691,4.51,.421,2.36,3,.96,true)
 }
 }
 if(j&&i>-4&&i<4){
 box(x,y+.597,7.568,.709,.479,.706,white)
 box(x,y+.738,7.648,.631,.132,.512,'Hedge')
 if((j+i)%3===0)bloom(x,y+.828,7.735,.613,.511)
 else {
 sphere(x,y+.888,7.735,.419,.201,.321,'Hedge',6,4,null,.79,.19)
 for(let k=0;k<4;k++)at(x+rr(-.21,.21),y+rr(.641,.92),7.997,rr(-.77,.81),()=>panel(0,0,.02,rr(.51,.843),rr(.553,.993),'Leaves','#bbc9af'))
 }
 }
 }
 // Beyond the stair treads the first three floors open into the gate-side gallery.
 if(j>2){
 solid(west*19.016,y+.423,7.146,2.292,.835,.244,white)
 railing(west*19.004,y+.811,7.176,2.35,.43,1.335,3,1,true)
 }
 for(let s of [-1,1]){
 post(23.371*s,y+3.448,5.345,.222,.078,'Daylight',14)
 solid(s*18.152,y+1.85,4.215,.133,3.693,.417,white)
 }
 }
 roof(0,height+.058,1.494,55.41,13.794,1.94)
 })
}
function endGallery(includeEvents=true){
 at(-51.68,0,yardZ,H,()=>{
 // Twin brick stair towers
 for(let s of [-1,1]){
 at(s*7.016,0,-4.98,PI,()=>{
 redTower(0,0,0,6.123,23.95,5.89,fh,{stripe:.523})
 notice(0,1.718,3.032,3.887,1.419)
 box(s*2.784,11.84,3.036,.092,23.44,.106,'#cec9b8')
 if(includeEvents)section("百廿 · 楹联",()=>{
 box(s*.28,13.93,2.98,2.045,19.87,.069,'#672026')
 panel(s*.28,13.93,3.021,2.009,19.82,couplet(s))
 for(let k of [-1,1])box(s*.28,13.93+9.914*k,3.041,2.121,.047,.075,steel)
 })
 })
 for(let f=0;f<6;f++)at(s*3.967,f*fh,-4.51,-s*H,()=>vent(0,2.37,0,1.53,.59))
 }
 for(let j=0;j<=6;j++){
 let y=j*fh+.07
 slab(0,y,0,25.31,3.98,.259,white)
 tile(0,y+.006,0,24.91,3.72,'Ceramic','#c3987c')
 if(j>0){
 box(0,y-.312,1.86,25.27,.326,.35,white)
 box(0,y-.261,-1.9,11.47,.243,.29,white)
 }
 if(j!==6){
 if(j>=2)at(0,y,-1.835,0,()=>bridgeRail(8.05))
 if(j===1)for(let side of [-1,1]){
 at(side*3.389,y,-1.836,0,()=>bridgeRail(1.41))
 if(side===-1)at(-7.77,y,1.87,0,()=>bridgeRail(9.64))
 else at(5.739,y,1.87,0,()=>bridgeRail(5.665))
 }
 if(j>=2)at(0,y,1.873,0,()=>bridgeRail(25.27))
 if(j<2)for(let s of [-1,1]){
 let px=s*3.227
 for(let k of [-.665,.665]){
 post(px+k,y,-1.789,.041,3.666,steel,7)
 for(let h of [1.219,1.331,3.237])box(px,y+h,-1.803,1.33,.04,.041,steel)
 }
 for(let k=-5;k<=5;k++)box(px+k*.109,y+2.234,-1.781,.021,1.923,.024,'#899387')
 block(px,y+1.608,-1.799,1.351,3.257,.064)
 }
 for(let side of [-1,1])if(j<6){
 at(side*10.931,y,1.541,PI,()=>label(0,2.184,.141,.441,.428,(j+1)+'F','#fbeedb','#733135',{font:common}))
 }

 
 for(let s of [-1,1]){
 for(let i of [4.224,11.342]){
 solid(s*i,y+fh/2,1.668,.473,fh,.481,white)
 if(i<6)solid(s*i,y+fh/2,-1.645,.443,fh,.455,white)
 }
 if(j>=2)for(let z of [-1.61,1.67])solid(1.82*s,y+fh/2,z,.411,fh,.4,white)
 }
 for(let dx of [-7,0,7])post(dx,y+3.421,0,.231,.071,'Daylight',12)
 }
 }
 if(includeEvents)section("百廿 · 楹联",()=>at(0,15.51,-2.225,PI,()=>panel(0,0,0,3.901,2.9,anniv())))
 for(let s of [-1,1]){
 box(s*1.91,15.976,-1.92,.416,16.03,.418,white)
 box(s*1.91,23.65,-3.994,.483,.47,4.28,white)
 }
 canopy(0,23.544,-7.55,9.449,10.32,8)
 for(let j=0;j<4;j++){
 let x=(j-1.5)*3.3
 box(x,24.36,-2.19,.54,.27,.37,'#524f4c')
 at(x,24.37,-2.391,PI,()=>panel(0,0,0,.44,.19,'Daylight'))
 }
 box(0,23.544,-7.43,9.41,.264,.28,white)
 })
 // Walkable multi-flight connection from classroom courtyard to the track
 at(-64.12,0,yardZ,H,()=>{
 function flight(y,z,d,h,n){
 stairs(0,y,z,4.71,d,h,n,'Granite',false)
 for(let s of [1,-1]){
 let x=s*2.362
 for(let [a,b] of [[.01,.95],[-.88,.03]]){
 let A=[x,y+a,z],B=[x,y+h+a,z+d],C=[x,y+h+b,z+d],D=[x,y+b,z]
 quad(A,B,C,D,'Porcelain')
 quad([x+s*.17,y+a,z],[x+s*.17,y+b,z],[x+s*.17,y+h+b,z+d],[x+s*.17,y+h+a,z+d],'Porcelain')
 }
 for(let t of [.96,1.22,1.44])rod([x,y+t,z],[x,y+h+t,z+d],t===.96?.109:.042,t===.96?white:steel,t===.96?5:8)
 for(let i=0;i<=n;i++){
 let p=i/n
 post(x,y+h*p+.86,z+d*p,.024,.588,steel,7)
 if(i<n)post(x,y+h*(p+.5/n)+.86,z+d*(p+.5/n),.017,.588,steel,6)
 if(i<n)block(x,y+h*p+.46,z+d*p,.223,1.15,d/n+.04)
 }
 box(x,y+.27,z,.186,1.32,.28,white)
 }
 }
 function landing(y,z,d){
 slab(0,y,z+d/2,5.037,d,.45,white)
 tile(0,y+.008,z+d/2,4.738,d,'Granite')
 for(let s of [-1,1]){
 solid(s*2.432,y+.45,z+d/2,.223,.9,d,white)
 at(s*2.432,y+.91,z+d/2,H,()=>railing(0,0,0,d,.52,1.46,3,1,true))
 }
 }
 flight(.07,0,3.94,fh/2,12)
 landing(.07+fh/2,3.94,2.56)
 flight(.07+fh/2,6.5,3.954,fh/2,12)
 // The lower walkway meets the two-storey canteen. The higher route continues to track level.
 const rise=Y-fh-F2
 landing(F2,14.43,3.332)
 flight(F2,17.762,3.944,rise,11)
 landing(Y-fh,21.706,6.536)
 for(let v of [5,16.52,19.22,23.24,26.241])for(let s of [-1,1]){
 let h=v<10?1.6:v<21?F2-.429:Y-fh-.438
 post(s*2.247,0,v,.205,h,white,12);block(s*2.247,h*.5,v,.41,h,.41)
 }
 slab(0,.07,22.66,6.03,16.51,.224,'Ceramic','#bca28d')
 for(let s of [-1,1])at(s*2.92,.07,18.746,H,()=>bridgeRail(8.58,0,.72,'#cae5da'))
 for(let i of [-1,1])at(1.51*i,0,15.071,PI,()=>{
 label(0,3.111,0,2.52,.479,'学生食堂','#862e23','#f6eed4',{font:common,weight:700,ratio:.8})
 })
 })
}

function courtLamp(){
 const black='#383d3b'
 post(0,0,0,.068,3.349,black,10,.043)
 post(0,0,0,.129,.227,black,10,.082)
 block(0,1.6,0,.109,3.2,.113)
 post(0,3.32,0,.044,.36,black,8)
 post(0,3.651,0,.392,.053,black,14,.366)
 post(0,3.693,0,.368,.081,black,14,.042)
 post(0,3.528,0,.12,.118,'Lit',12,.274)
 for(let i=0;i<3;i++){
 const a=i*tau/3
 rod([0,3.184,0],[cos(a)*.263,3.646,sin(a)*.263],.015,black,5)
 }
}
function courtyardExhibit(){
 for(let idx=0;idx<4;idx++){
 const matName=special('百廿纪念展板'+idx,1280,452,(g,w,h)=>{
 fill(g,'#f8f0e7',0,0,w,h)
 fill(g,'#93222d',0,0,w,69)
 fill(g,'#ae2133',0,h-13,w,13)
 print(g,'福建省厦门第一中学',149,36,21,'#fff4d9',3,common,600)
 print(g,['百廿弦歌 · 校园记忆','诚 毅 勤 敏 · 课余时光','回望文园路 · 校园风光','为发展而教育 · 体育风采'][idx],761,34,32,'#fff9e5',3)
 for(let i=0;i<4;i++){
 const x=18+i*315
 fill(g,'#e3d5c8',x,82,301,345)
 fill(g,'#fbf6f2',x+3,85,295,338)
 fill(g,'#b24f4b',x+21,97,134,15)
 const col=['#b3cbcf','#dcd0b5','#c9d4dc','#b3c6d9'][(i+idx)%4]
 for(let p of [0,1]){
 const xx=x+15+p*137
 fill(g,col,xx,126,134,162)
 fill(g,'#82917a',xx,242,134,46)
 for(let k=0;k<2;k++){
 let y=141+((i*6+p+idx*7)*19+k*32)%53
 fill(g,k?'#fff5ec':'#a75b46',xx+8+k*21,y,99,75)
 for(let l=0;l<4;l++)for(let r=0;r<6;r++)fill(g,'#525d64',xx+11+k*21+16*r,y+5+16*l,12,10)
 }
 for(let j=0;j<7;j++)ellipse(g,'#506c50',xx+rr(14,121),249,rr(7,13),rr(12,22))
 }
 for(let l=0;l<7;l++)line(g,'#756766',2,x+16,315+14*l,x+rr(182,282),315+14*l)
 }
 })
 at(-88.66+14.141*(idx%2),.06,yardZ+(idx<2?1:-1)*3.31,idx<2?PI:0,()=>{
 solid(0,1.213,0,6.256,2.19,.122,'#89242a')
 panel(0,1.21,.071,6.199,2.148,matName)
 at(0,1.21,-.071,PI,()=>panel(0,0,0,6.199,2.148,matName))
 for(let s of [-1,1]){
 box(s*2.71,.055,0,.156,.105,.914,'#6a2e35')
 box(s*2.71,.282,0,.109,.52,.167,'#812331')
 }
 })
 }
}
function courtyard(includeEvents=true){
 if(includeEvents)section('百廿 · 中庭展览',courtyardExhibit)
 tile(-78.5,.012,yardZ,57,32,'Granite')
 for(let k=0;k<5;k++){
 tile(-78,.021,yardZ-11+k*5.5,53,.11,'#a59e94')
 }
 for(let j=0;j<7;j++){
 tile(-105.5+9*j,.021,yardZ,.108,22.42,'#a59e94')
 }
 westBridge()
 // Chalk game left by the classes on the granite paving
 let drawing=special('中庭 · 粉笔跳格',1024,720,(g,w,h)=>{
 g.textAlign='center';g.textBaseline='middle'
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
 let x=61+148*i,y=50+154*j,c=['#d4ece7','#9dd4eb','#eee5a8','#e48b96','#a0d4a0'][(i+3*j)%5]
 g.strokeStyle=c;g.lineWidth=5;g.strokeRect(x,y,146,151)
 g.font='66px Georgia';g.fillStyle=c;g.fillText(i*4+j+1,x+77,y+79)
 for(let k=0;k<81;k++){
 g.fillStyle=c+'4c';g.fillRect(x+rr(2,140),y+rr(2,152),rr(1,10),rr(1,4))
 }
 }
 },{transparent:true,opacity:.58,cast:false,depthWrite:false})
 tile(-86.62,.028,yardZ+.22,7.51,4.69,drawing)
 for(let s of [-1,1]){
 let z=yardZ+s*6.787
 for(let x of [-93,-80.4,-69.2]){
 let pos=x+(s===-1?0:.57)
 planter(pos,z,5.71,2.61,.06)
 hedge(pos,.57,z,5.26,2.12,.46)
 shrub(pos-1.78,.55,z,1.11,1.482)
 if(x===-80.4||x===-93&&s<0)tree(pos+1,.61,z,x===-93?3.674:4.47,3.341,2)
 else shrub(pos+1,.65,z,1.27,1.721)
 for(let k of [-1,1]){
 const px=pos+k*1.757
 solid(px,.43,z-s*1.612,2.204,.148,.554,'Granite')
 for(let leg of [-1,1])box(px+.882*leg,.2,z-s*1.63,.146,.412,.465,'Granite')
 }
 }
 for(let x of [-94.9,-84.11,-72.57,-63.83]){
 at(x,.018,yardZ+s*5.254,-s*H,courtLamp)
 }
 }
 for(let s of [-1,1]){
 let z=yardZ+s*4.89
 planter(-61.86,z,4.52,1.84,.04)
 shrub(-61.713,.63,z,1.1,1.58)
 }
 if(includeEvents)section("国庆 · 中庭旗阵",()=>{
 // Strings of small flags, each panel bends along its centre.
 for(let i=0;i<15;i++){
 let x=-97.115+i*2.715,offset=rr(-2.5,2.5),base=rr(17.5,21.2)
 function p(t){return [x+offset*t,base-2.5*4*t*(1-t),yardZ-9.85+19.7*t]}
 for(let j=0;j<9;j++)rod(p(j/9),p((j+1)/9),.011,'#574c46',4)
 for(let j=0;j<32;j++){
 let t=(j+.1)/32;if(rng()<.025)continue
 let a=p(t),b=p(t+.016),s=rr(.09,.22),u=[a[0]+s,a[1]-.233,a[2]+.06],v=[b[0]+s,b[1]-.245,b[2]+.07]
 let col=choose(['#c32024','#d53023','#bb1b24','#f0362d'])
 quad(a,b,v,u,col);quad(b,a,u,v,col)
 }
 }
 })
}
function tubes(x,y,z,w,h=.47){
 for(let j of [.14,h])rod([x-w/2,y+j,z],[x+w/2,y+j,z],j===h?.048:.031,steel,9)
 let n=Math.ceil(w/1.84)
 for(let j=0;j<=n;j++)post(x+w*(j/n-.5),y,z,.032,h,steel,7)
 block(x,y+h*.5,z,w,h,.098)
}
function westBridge(){
 at(-100.85,0,yardZ,-H,()=>{
 const w=20.35,d=8.75
 slab(0,.088,0,w,d,.117,'Granite')
 for(let j=1;j<=2;j++){
 let y=fh*j+.088
 slab(0,y,0,w,d,.354,white)
 tile(0,y+.009,0,w,8.4,'Ceramic','#c59574')
 for(let s of [-1,1]){
 let z=s*(d/2-.119)
 solid(0,y+.388,z,w,.807,.231,white)
 box(0,y-.229,z,w,.166,.236,white)
 
 tubes(0,y+.808,z,w)
 if(s===-1)bloom(0,y+.854,z-.169,w-.122,.558)
 }
 for(let i=0;i<=5;i++){
 let x=w*(i/5-.5)
 for(let z of [-3.932,4.079]){
 solid(x,y-fh/2,z,.448,fh,.462,white)
 if(j===2&&z>0)box(x,y-.362,z+.03,.454,1.34,.481,white)
 }
 if(i<5)post(x+2.07,y-.442,0,.207,.089,'Daylight',12)
 }
 }
 label(.04,4.171,4.451,13.331,.978,'为发展而教育','#f5c45f',null,{raised:true,ratio:.98})
 label(-5.1,8.019,4.447,4.326,.951,'人文','#edc46b',null,{raised:true,ratio:.98})
 label(5.1,8.019,4.447,4.326,.951,'创新','#edc46b',null,{raised:true,ratio:.98})
 roundSign(0,8.014,4.456,.991)
 })
 for(let s of [-1,1]){
 let z=yardZ+8.294*s
 planter(-108.47,z,2.841,2.61,.025,.32)
 hedge(-108.47,.36,z,2.59,2.49,.71)
 palm(-108.47,.36,z,s<0?14.89:12.48,s<0?3.74:3.282)
 for(let i=0;i<2;i++)at(-108.89,.023,yardZ+s*(5.49+i*6.315),-H,()=>{
 box(0,1.19,-.11,3.868,2.37,.161,'#882130')
 notice(.082,1.324,.018,3.724,1.399)
 for(let f of [-1,1])box(2.033*f,1.21,.072,.129,2.41,.199,white)
 box(0,2.393,.066,4.188,.145,.221,white)
 block(0,1.17,-.07,4.05,2.38,.33)
 })
 }
}


export function academics(includeEvents=true){
 galleryMaterials()
 section('05 恪勤楼 · 北教学楼',()=>wing(-88.5,0,true))
 section('06 弘毅楼 · 南教学楼',()=>wing(-54.5,PI,false))
 section('07 教学中庭 · 花廊',()=>courtyard(includeEvents))
 section('08 东连廊 · 食堂与操场',()=>endGallery(includeEvents))
}
