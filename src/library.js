import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,libraryY as Y,storey as fh,libX as X,mat,materials} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {palm,shrub,planter,bloom,lamp,hedge,tree,pot} from './garden.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'
function lion(x,y,z,s){
 at(x,y,z,0,()=>{
 const stone='Granite',c='#999791'
 solid(0,.41,0,1.45,.82,1.61,stone,c)
 for(let yy of [.12,.23,.64,.84])box(0,yy,0,1.57,.093,1.71,stone,c)
 let lump=(x,y,z,w,h,d,color=c)=>sphere(x,y,z,w,h,d,stone,10,7,color)
 lump(0,1.41,.13,.521,.69,.61)
 lump(0,1.917,.03,.513,.636,.45)
 for(let i of [-1,1]){
 lump(.415*i,1.21,.34,.285,.353,.403)
 lump(.25*i,1.27,-.36,.155,.423,.188)
 lump(.26*i,1,-.502,.199,.118,.222)
 for(let j=-1;j<=1;j++)lump(.27*i+j*.085,.962,-.66,.047,.078,.074)
 }
 lump(.357*s,1.157,-.574,.22,.218,.226,'#b5b3ad')
 lump(0,2.075,-.164,.512,.44,.484,'#b1aea4')
 lump(0,1.973,-.493,.29,.182,.256,'#b3b1ab')
 lump(0,1.975,-.669,.123,.077,.082,'#7a786e')
 for(let s of [-1,1]){
 lump(.211*s,2.15,-.58,.119,.094,.066,'#77756e')
 lump(.21*s,2.186,-.61,.141,.051,.065)
 }
 for(let j=0;j<19;j++){
 let a=tau*j/19
 lump(cos(a)*.5,2.056+sin(a)*.478,-.181,.136,.128,.144,'#939085')
 }
 })
}
function libraryStairs(){
 // 56 risers in four runs. The stone plinth continues under the terrace.
 solid(X+7.9,Y/2-.23,78.4,71.86,Y-.48,24.97,white)
 solid(X-6.94,Y/2-.238,58.32,39.89,Y-.48,15.391,white)
 solid(X+32.46,Y/2-.238,58.32,19.65,Y-.48,15.391,white)
 slab(X+8.06,Y,70.978,71.9,41.034,.549,'Granite')
 for(let i of [-1,1]){
 let x=X+17.49+i*3.68
 for(let z of [51,57.51,63.78])solid(x,6.024,z,.568,12.06,.569,white)
 }
 slab(X+17.76,Y-fh,58.22,9.862,15.51,.391,'Ceramic','#c5997c')
 at(X+17.682,Y-fh,65.723,PI,()=>{
 windowAt(0,1.82,0,7.765,2.47,8)
 label(0,3.091,.115,3.42,.455,'捷中图书馆','#c6ac5d','#f5efdf')
 })
 at(X,0,16.31,0,()=>{
 for(let i=0;i<6;i++){
 let rise=i*2.1,z=i*5.7
 if(i!==0)box(0,rise*.5,z+2.84,19.93,rise-.014,5.71,'Granite')
 stairs(0,rise,z,17.17,4.27,2.1,14,'Granite',false)
 slab(0,rise+2.1,z+4.98,19.83,1.47,.31,'Granite')
 for(let s of [-1,1]){
 let x=s*8.82
 for(let k=0;k<14;k++){
 let y=rise+2.1*(k+1)/14
 box(x,y*.5+.29,z+4.27*(k+.5)/14,.646,y+.58,.314,'Marble')
 box(x+s*.68,y*.5+.37,z+4.27*(k+.5)/14,.81,y+.74,.314,'Granite')
 }
 for(let offset of [0,.64]){
 let xx=x+s*offset
 rod([xx,rise+.63,z],[xx,rise+2.73,z+4.27],.149,'Granite',6)
 rod([xx,rise+2.73,z+4.27],[xx,rise+2.73,z+5.7],.145,'Granite',6)
 rod([xx,rise+1.07,z],[xx,rise+3.17,z+4.27],.045,steel,8)
 rod([xx,rise+3.17,z+4.27],[xx,rise+3.17,z+5.7],.045,steel,8)
 for(let j=0;j<=4;j++)post(xx,rise+.58+j*.525,z+j*1.0675,.043,.51,steel,7)
 }
 block(x,rise+.66,z+2.135,.81,3.37,4.33)
 solid(x,rise+1.267,z+4.95,1.153,2.535,1.45,'#a59483')
 pot(s*9.361,rise+2.1,z+4.93,.53)
 }
 }
 lion(-9.34,.019,-1.04,-1);lion(9.34,.019,-1.04,1)
 })
 for(let i=0;i<3;i++){
 let x=X-12.56-i*5.345,d=23-i*2.73,z=50.52-d*.5
 for(let k=1;k<=3;k++){
 let y=Y/3*k
 slab(x,y,z,5.37,d,.341,white)
 for(let f of [-1,1])for(let j=0;j<=4;j++)solid(x+2.382*f,y-2.22,z-d/2+.28+j*(d-.56)/4,.469,4.281,.47,white)
 let zz=z-d/2
 solid(x,y+.336,zz,5.38,.69,.28,white)
 railing(x,y+.665,zz,5.33,.452,1.76,2,.947,true)
 bloom(x,y+.736,zz-.26,5.314)
 if(i===0)at(x+2.53,y,z,H,()=>{
 solid(0,.343,0,d,.711,.267,white)
 railing(0,.673,0,d,.453,1.83,2,.91,true)
 bloom(0,.724,.179,d,.482)
 })
 }
 }
}
function facadeArch(){
 // Curved inner edge of the full-height curtain wall frame
 const width=8.74,outer=11.72,level=25.28,ceiling=28.67
 mat('Atrium glass','#c3edf0',materials.BlueGlass.map,null,{gloss:true,shininess:75,specular:0x477682,cast:false})
 let glazing='Atrium glass',z=1.418
 const curve=x=>level-1.59*(x/width)**2
 panel(0,14.931,.015,34.4,29.42,glazing)
 for(let i=-12;i<=12;i++)box(i*1.418,14.965,.077,.063,29.72,.078,steel)
 for(let j=0;j<16;j++)box(0,.21+1.962*j,.089,34.14,.067,.073,steel)
 for(let i=-7;i<=7;i++){
 for(let j=0;j<12;j++)if(abs(i)<6)box(i*1.419,2.177+1.963*j,.149,.135,.118,.148,'#5a6564')
 }
 for(let f of [-1,1]){
 let center=f*(width+outer)/2
 solid(center,ceiling/2,.645,outer-width,ceiling,1.578,'#c4cfd8')
 box(center,ceiling/2,z+.034,.026,ceiling,.026,'#818c91')
 for(let i=1;i<16;i++)box(center,i*1.8,z+.034,outer-width,.024,.032,'#808b8f')
 box(f*width,12,.752,.082,24.05,1.454,'#859097')
 }
 for(let i=0;i<36;i++){
 let x1=-width+2*width*i/36,x2=x1+2*width/36,Y1=curve(x1),Y2=curve(x2)
 quad([x1,Y1,z],[x2,Y2,z],[x2,ceiling,z],[x1,ceiling,z],'#c4cfd8')
 quad([x1,Y1,0],[x2,Y2,0],[x2,Y2,z],[x1,Y1,z],'#a4adb4')
 if(i%3===0)panel(x1,(Y1+ceiling)/2,z+.02,.023,ceiling-Y1,'#808a90')
 }
 for(let j=0;j<2;j++)panel(0,25.78+j*1.39,z+.02,17.51,.023,'#81898c')
 box(0,28.71,.723,23.72,.161,1.64,'#c8cfd1')
 for(let f of [-1,1]){
 let x=f*2.924
 post(x,.01,.53,.374,25.12,'#c3c7c7',24)
 for(let i=1;i<=11;i++)post(x,i*2.153,.53,.377,.026,'#8d9491',24)
 }
 box(0,8.811,1.128,17.98,2.575,2.644,white)
 box(0,7.521,.849,17.93,.133,2.02,'#d1d0ca')
 label(0,8.763,2.485,14.36,2.017,'捷中图书馆','#dfbb62',null,{raised:true,ratio:.902})
 for(let k=-2;k<=2;k++){
 let x=k*3.852
 rod([x,10.171,2.34],[x,10.53,3.871],.025,steel,7)
 box(x,10.508,3.87,.29,.113,.31,'#676a62')
 box(x,10.454,3.827,.238,.079,.241,'Lit')
 }
 for(let j of [-1,0,1]){
 let x=j*5.763
 // Vestibule shadow and individual glass leaves
 panel(x,1.76,.167,5.645,3.13,glazing,'#90aba4')
 panel(x,1.73,.186,1.48,3.01,'#182522')
 for(let k of [-2,-1,0,1,2]){
 box(x+k*1.382,1.693,.211,.055,3.05,.093,steel)
 if(k!==0)rod([x+k*.76,1.035,.316],[x+k*.76,1.98,.316],.027,'#d0b78d',7)
 }
 at(x-.68,.199,.232,-1.09,()=>{
 box(.688,1.477,0,1.376,2.945,.04,'Clear')
 for(let j of [0,1.353])box(j,1.483,0,.052,2.966,.057,'#474f4c')
 for(let j of [0,2.95])box(.688,j,0,1.37,.052,.052,steel)
 rod([1.25,.9,.12],[1.25,1.92,.12],.03,'#c4aa7c')
 })
 }
}
function mainLibrary(){
 at(X,Y,62.8,PI,()=>{
 // Central block and two returned wings
 solid(0,15.09,-12.12,38,30.14,24.16,'#e6e7e4')
 facadeArch()
 slab(0,.23,1.428,36.44,3.31,.23,'Marble')
 for(let i=0;i<3;i++)slab(0,.225-.074*i,3.218+i*.355,36.64,.37,.191,'Marble')
 for(let k=-10;k<=10;k++)box(k*1.811,.233,1.593,.012,.012,2.935,'#bd9690')
 for(let s of [-1,1]){
 pot(s*13.19,.243,1.93,1.325)
 redTower(s*18.02,0,-5.213,3.91,32.38,13.54,4.27,{stripe:.495,roof:true})
 box(s*17.51,16.25,1.657,2.36,32.53,.55,brick)
 box(s*15.71,16.27,1.03,.823,32.57,1.162,white)
 box(s*17.676,16.23,1.969,.066,32.48,.075,'#bd7238')
 for(let j=0;j<7;j++){
 let y=j*4.256
 box(s*18.01,y,1.565,3.92,.068,.081,'#b8b8ad')
 for(let i=0;i<4;i++)box(s*16.105,y+.82+i*.929,1.328,.43,.17,.86,white)
 }
 let cx=27.73*s
 solid(cx,14.78,-11.945,16.11,29.56,20.702,white)
 at(cx,0,-1.57,0,()=>longWall(15.84,0,4.189,7,3,{windowWidth:.865}))
 at(cx,0,-22.315,PI,()=>longWall(15.9,0,4.189,7,3,{windowWidth:.93}))
 at(s*35.852,0,-12.11,s*H,()=>{
 longWall(19.96,0,4.178,7,3,{windowWidth:.78})
 for(let i=0;i<6;i++)box(0,i*4.18,.058,20.61,.285,.36,white)
 })
 canopy(cx,29.76,-1.69,16.37,1.47,16)
 planter(cx,2.77,13.78,3.61,0,.51)
 hedge(cx,.55,2.77,13.54,3.35,1.05)
 tree(cx,.62,3.17,7.24,5.28,2)
 }
 at(0,0,-24.23,PI,()=>longWall(36.91,0,4.24,7,6,{windowWidth:.84}))
 canopy(0,30.47,-.09,37.87,1.31,37)
 box(0,30.41,-11.94,39.5,.321,24.88,'#d1d2cb')
 for(let s of [-1,1]){
 box(s*18.42,31.66,-11.86,5.49,3.03,10.51,brick)
 box(s*18.42,33.26,-11.86,5.65,.222,10.77,white)
 box(s*27.48,29.61,-12.18,17.06,.27,20.87,'#d1d1c9')
 }
 for(let k=-16;k<=16;k+=2){
 box(k,30.09,.36,.223,.759,1.928,white)
 }
 for(let j=-3;j<=3;j++)box(j*2.48,30.84,-15.83,1.86,.668,3.62,'#919b9a')
 })
}
export function library(){
 at(0,0,-65,0,()=>{
 section('13 捷中图书馆 · 玻璃中庭及双翼',mainLibrary)
 section('14 图书馆台阶 · 石狮及花架',()=>{libraryStairs();stairBeds()})
 })
 section('26 弘毅楼至捷中 · 双层藤廊',vineBridge)
}


function stairBeds(){
 function pinkPot(x,y,z,size=1){
 shadeAt(x,y,z,1.23*size,1.192*size)
 post(x,y,z,.273*size,.383*size,'#944c3b',9,.329*size)
 post(x,y+.344*size,z,.354*size,.071*size,'#a45743',10)
 post(x,y+.409*size,z,.307*size,.012,'#473025',10)
 post(x,y+.401*size,z,.042*size,.555*size,'Bark',6)
 for(let k=0;k<3;k++){
 let a=(k+1)*2.42,bx=x+sin(a)*size*.267,bz=z+cos(a)*size*.264,yy=y+(.8+.225*k)*size
 rod([x,y+.606*size,z],[bx,yy,bz],.024*size,'Bark',5,false,.007*size)
 at(bx,yy,bz,a,()=>{
 panel(0,0,0,1.058*size,.666*size,'Flowers',null,1.22)
 at(0,0,0,H,()=>panel(0,0,0,.956*size,.643*size,'Flowers',null,1.32))
 })
 }
 block(x,y+.337,z,.57,.662,.571)
 }
 for(let s of [-1,1]){
 for(let i=0;i<6;i++){
 let y=i*2.1,z=16.31+i*5.7
 for(let j=1;j<14;j+=5){
 let x=X+s*7.88,zz=z+(j+.5)*.305,ht=y+(j+1)*.15
 pinkPot(x,ht,zz,.71+i*.069)
 }
 // Blue-grey stone caps and polished twin handrails.
 for(let k=0;k<2;k++){
 let l=8.55+k*.7,r=l+.57
 function p(x,y0,z0){return [X+x*s,y+y0,z+z0]}
 quad(p(l,.709,0),p(l,2.809,4.27),p(r,2.809,4.27),p(r,.709,0),'Granite','#adb9be')
 rod(p(l+.22,1.242,0),p(l+.22,3.342,4.27),.046,steel,9)
 rod(p(l+.22,3.342,4.27),p(l+.22,3.342,5.7),.046,steel,9)
 for(let j=0;j<4;j++)post(X+s*(l+.22),y+.671+.524*j,z+1.059*j,.038,.594,steel,7)
 }
 }
 }
 // One side carries the vine trellis, the other a red return wall.
 at(X-15.773,Y,43.592,0,()=>{
 solid(0,5.48,-2.177,4.343,10.973,8.44,brick)
 box(0,11.025,-2.167,4.372,.119,8.44,'#d5bdae')
 at(2.181,0,-1.93,H,()=>windowAt(0,7.584,0,2.247,4.771,2,.856,2))
 planter(3.949,-.615,2.72,6.8,0,.617)
 hedge(3.934,.645,-.614,2.564,6.674,.826)
 tree(4.066,.621,-.819,8.34,5.517,2)
 for(let j=0;j<4;j++)canopy(-1.838,8.914-j*3.617,-5.896,4.324,2.81,7)
 })
 for(let s of [-1,1]){
 planter(X+(s>0?10.995:-12.051),52.782,3.2,3.15,Y,.52)
 shrub(X+(s>0?10.995:-12.078),Y+.548,52.821,1.169,2.561)
 tree(X+(s>0?21.518:-16.241),Y+.035,52.854,8.583,6.368,2)
 }
 at(X+28.134,Y,57.832,0,()=>{
 let w=18.89
 slab(0,4.95,0,w,3.921,.491,white)
 for(let j=-1;j<=1;j++)for(let k of [-1,1]){
 solid(j*8.94,2.29,k*1.615,.466,4.593,.518,white)
 box(j*8.94,4.24,0,.461,.536,3.769,white)
 }
 for(let s of [-1,1]){
 solid(0,5.319,s*1.852,w,.75,.218,white)
 railing(0,5.689,s*1.842,w,.399,2.48,2)
 bloom(0,5.757,s*2.037,w,.54)
 }
 })
 for(let s of [-1,1])at(X+(s===-1?-27.738:43.887),Y,70.89,H,()=>{
 for(let z of [-20.57,16.518])railing(z,0,0,s<0?9.53:5.72,1.132,2.387,3,1,true)
 })
}

function vineBridge(){
 const main=-97.115, start=-50.09,finish=-14.496, width=3.645
 const rise=(Y-(2*fh+.07))/3
 // Width, rail profile and alternating stair flights are estimated from the view along the top gallery.
 const runs=[[0,6.01,0],[6.01,9.35,1],[9.35,14.11,0],[14.11,17.45,1],[17.45,23.31,0],[23.31,26.65,1],[26.65,finish-start,0]]
 const iron='#374958',top=fh*2+.07
 function arch(y,z){
 for(let s of [-1,1]){
 let x=1.64*s
 solid(x,y,z,.369,5.63,.371,white)
 rod([x,y+2.34,z],[.076*s,y+3.767,z],.078,iron,5)
 for(let j=0;j<9;j++){
 let a=rr(-.14,.126),b=y+rr(.84,3.41)
 at(x+a,b,z+rr(-.142,.142),rr(-1.42,1.01),()=>{
 panel(0,.18,0,rr(.31,.678),rr(.63,1.111),'Leaves','#abc780')
 })
 }
 }
 box(0,y+2.66,z,width,.329,.422,white)
 for(let k=0;k<16;k++){
 let a=PI*k/16,b=a+PI/16
 rod([1.746*cos(a),y+2.806+.982*sin(a),z],[1.746*cos(b),y+2.806+.982*sin(b),z],.119,iron,6)
 }
 }
 at(main,0,start,0,()=>{
 let n=0,levels=[]
 for(let [a,b,up] of runs){
 let len=b-a, yy=top+rise*n
 levels.push([a,yy])
 for(let k=0;k<=1;k++){
 let h=yy-k*fh,y=h+up*rise
 if(up)stairs(0,h,a,width,len,rise,10,'Granite',false)
 else slab(0,h,(a+b)/2,width,len+.011,.309,'Granite')
 for(let s of [-1,1]){
 let x=s*(width/2-.119),t=x+s*.175
 const rect=(x1,d1,x2,d2,m)=>{
 let p=[[x1,h+d1,a],[x2,h+d2,a],[x2,y+d2,b],[x1,y+d1,b]]
 quad(...(s>0?p:p.reverse()),m)
 }
 rect(x,-.51,x,.598,white);rect(t,.598,t,-.51,white);rect(x,.598,t,.598,'Granite')
 for(let j of [.717,1.04])rod([x,h+j,a],[x,y+j,b],.046,steel,9)
 let count=Math.ceil(len/1.5)
 for(let j=0;j<=count;j++){
 let q=j/count,hi=h+(y-h)*q,zz=a+q*len
 post(x,hi+.59,zz,.04,.48,steel)
 if(j<count)block(x,hi+.54,zz+.5*len/count,.198,1.048,len/count+.009)
 }
 for(let q=0;q<len;q+=.773)at(t+.097*s,h+q/len*(y-h)+.44,a+q,s*H,()=>panel(0,0,0,1.36,rr(.72,1.196),'Leaves','#b6c69c'))
 if(!up&&k===1)for(let j=0;j<2;j++){
 let zz=a+.186+j*(len-.37)
 solid(x,h*.5,zz,.413,h,.43,white)
 solid(x,h+fh*.5,zz,.415,fh,.423,white)
 }
 }
 if(!up&&k===1)post(0,y+fh-.448,(a+b)/2,.129,.135,'Lit',9)
 }
 for(let k=-3;k<=3;k++){
 let x=k*.562,t=2.808+Math.sqrt(Math.max(0,1-(x/1.746)**2))*.982
 rod([x,yy+t,a],[x,yy+t+up*rise,b],.082,iron,5)
 if(Math.abs(k)===3||k===0)for(let i=0;i<7;i++){
 let q=rng()
 at(x,yy+t+up*rise*q-.037,a+q*len,k===0?0:H,()=>panel(0,0,0,rr(.83,1.91),rr(.498,1.16),'Leaves','#c7de9d'))
 }
 }
 n+=up
 }
 for(let [z,y] of levels)arch(y,z+.181)
 arch(Y,finish-start-.19)
 for(let k=0;k<3;k++)for(let s of [-1,1]){
 let x=1.682*s,z=2.6+10.93*k,y=top+rise*k
 post(x,y+.58,z,.142,.75,'Granite',4)
 box(x,y+1.203,z,.343,.319,.36,'Granite')
 disc(x,y+1.223,z+.19,.105,'#96a799',24)
 }
 })
 // Bracing, a shaded passage and a curved skylight against the main stairs.
 for(let k=0;k<6;k++)for(let s of [-1,1]){
 let x=X+s*8.634,y=(k+1)*2.1,z=-48.69+5.7*k+4.8
 solid(x,y/2,z,.472,y,.53,white)
 rod([x,Math.max(0,y-2.382),z-4.898],[x,y-.39,z-.701],.234,white,4)
 }
 for(let k=0;k<4;k++){
 let x=X+12.64,z=-36.1+5.316*k
 for(let j=-8;j<8;j++){
 let p=(i,d)=>[x+i*.246,1.72-.0089*i*i,z+d]
 quad(p(j,0),p(j,5.31),p(j+1,5.31),p(j+1,0),'Clear')
 rod(p(j,0),p(j+1,0),.039,steel,6)
 if(j%4===0)rod(p(j,0),p(j,5.31),.043,steel,5)
 }
 solid(x,.53,z+2.63,3.98,1.09,5.34,'#7e9694')
 }
 for(let s of [-1,1]){
 pot(X+10.86*s,.016,-50.281,1.03)
 shrub(X+8.737*s,2.104,-43.793,.928,2.18)
 shrub(X+8.737*s,6.353,-32.63,.847,1.94)
 for(let i=0;i<4;i++)bloom(X+s*8.107,.439+i*.126,-49.54+.34*i,1.12,.653)
 }
}
