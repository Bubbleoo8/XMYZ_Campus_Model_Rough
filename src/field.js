import {T,PI,H,tau,rr,rng,choose,cos,sin,abs,floor,hypot,section,at,box,solid,slab,block,post,rod,sphere,quad,tile,panel,ringGround,stripe,shadeAt,stairs,pitchY as Y,mat} from './core.js'
import {canvas,print,label,common,fill,line,ellipse,special} from './surfaces.js'
import {tree,hedge,shrub,planter} from './garden.js'

const chalk='#faf7e8',r=37.76,s=40.42,lane=1.22
const edge=r+8*lane
function surfaceArc(x,z,r1,r2,a1,a2,ht,m,c,parts=80){
 for(let i=0;i<parts;i++){
 let A=a1+(a2-a1)*i/parts,B=a1+(a2-a1)*(i+1)/parts,P=(a,r)=>[x+r*cos(a),Y+ht,z+r*sin(a)]
 quad(P(A,r1),P(B,r1),P(B,r2),P(A,r2),m,c,1,[r2*(B-A)/3,(r2-r1)/3])
 }
}
function runTrack(){
 let maroon='#f7e0db'
 for(let f of [-1,1]){
 let a=f===1?0:PI
 tile(f*(r+lane*4),Y+.018,0,lane*8,2*s,'Track',maroon)
 surfaceArc(0,s*f,r,edge,a,a+PI,.018,'Track',maroon,152)
 tile(f*(r-.68),Y+.015,0,1.36,2*s,'Rubber','#067bc5')
 surfaceArc(0,s*f,r-1.36,r,a,a+PI,.015,'Rubber','#087bc5',142)
 for(let i=0;i<=8;i++){
 let R=r+i*lane
 tile(f*R,Y+.037,0,i===0?.084:.051,s*2+.005,chalk)
 ringGround(0,Y+.037,f*s,R,i===0?.085:.051,chalk,a,a+PI,164)
 }
 }
 // Extended sprint lanes in front of the grandstand.
 tile(r+4*lane,Y+.045,-s-13.6,lane*8,27.22,'Track',maroon)
 tile(r+4*lane,Y+.045,s+6,lane*8,12.04,'Track',maroon)
 for(let k=0;k<=8;k++){
 tile(r+k*lane,Y+.058,-s-13.6,.055,27.3,chalk)
 tile(r+k*lane,Y+.058,s+6,.052,12.04,chalk)
 }
 for(let i=0;i<8;i++){
 for(let z of [-61.5,38.5,40.45]){
 tile(r+lane*(i+.5),Y+.06,z,lane,.085,chalk)
 }
 for(let j=-58;j<34;j+=10){
 tile(r+lane*(i+.5),Y+.057,j,lane*.21,.042,i%2?'#4097c9':'#f7c539')
 }
 let digit=special('道次 '+(i+1),128,192,(g,w,h)=>{g.font='bold 157px Arial';g.textAlign='center';g.fillStyle='#fff9f4';g.fillText(String(i+1),64,154)},{alphaTest:.45,cast:false})
 for(let z of [-62.8,39.46])tile(r+(i+.5)*lane,Y+.067,z,.84,1.51,digit)
 for(let side of [-1,1]){
 let a=(side===1?0:PI)+(i*lane*PI)/(r+i*lane)
 let p=(R,t)=>[R*cos(t),Y+.051,side*s+R*sin(t)]
 stripe(p(r+i*lane,a),p(r+(i+1)*lane,a),.058,chalk)
 }
 }
}
function soccer(){
 // 105 x 68 m. Origin at midfield. White lines occupy their real width.
 let h=Y+.069,yt=Y+.084,L=52.5,W=34
 for(let i=0;i<22;i++){
 let l=105/22,z=-L+(i+.5)*l
 let w=36.25
 if(abs(z)>s)w=36.25-.053*(abs(z)-s)
 tile(0,h,z,w*2,l+.002,'Turf',i%2?'#b3c1b5':'#e6e3c8')
 }
 let mark=(x,z,w,d)=>tile(x,yt,z,w,d,chalk)
 for(let f of [-1,1]){
 mark(f*W,0,.115,105.1);mark(0,f*L,68,.115)
 for(let [wide,dep] of [[40.32,16.5],[18.32,5.5]]){
 for(let t of [-1,1])mark(t*wide/2,f*(L-dep*.5),.115,dep)
 mark(0,f*(L-dep),wide+.1,.115)
 }
 for(let k of [-1,1]){
 let lo=f===1?(k===1?PI:1.5*PI):(k===1?.5*PI:0)
 ringGround(W*k,yt,L*f,1,.115,chalk,lo,lo+H,22)
 }
 ringGround(0,yt,f*41.5,.112,.222,chalk,0,tau,24)
 const theta=Math.acos(5.5/9.15)
 ringGround(0,yt,f*41.5,9.15,.115,chalk,-f*H-theta,-f*H+theta,60)
 }
 mark(0,0,68,.115)
 ringGround(0,yt,0,9.15,.11,chalk,0,tau,120)
 ringGround(0,yt,0,.105,.208,chalk,0,tau,30)
 for(let f of [-1,1]){
 section('运动 · 球门',()=>goal(0,h,f*L,f===-1?0:PI,7.32,2.44,true))
 section('运动 · 球门',()=>{for(let j of [-1,1])goal(f*33.98,h,(j<0?-27:44),-f*H,4.25,2.08,false)})
 }
}
function goal(x,y,z,angle,w,h,big=false){
 at(x,y,z,angle,()=>{
 let m='#fcfaf1',f=w*.5,d=big?2.1:1.48,r=big?.057:.045
 for(let k of [-1,1]){
 let a=f*k
 post(a,0,0,r,h,m,12);block(a,h/2,0,r*2,h,r*2)
 rod([a,.035,0],[a,.035,-d],.042,m)
 rod([a,h,0],[a,h,-.57],.043,m)
 rod([a,.035,-d],[a,h,-.57],.039,m)
 rod([a,h-.43,0],[a,h,-.41],.026,m)
 for(let i=0;i<9;i++){
 let t=i/9;rod([a,.04,-t*d],[a,h,-t*.57],.0057,m,3)
 }
 for(let i=1;i<16;i++){
 let t=i/16;rod([a,h*t,0],[a,h*t,-d+(d-.57)*t],.0056,m,3)
 }
 }
 rod([-f,h,0],[f,h,0],r,m,14,true)
 rod([-f,.035,-d],[f,.035,-d],.04,m,8,true)
 rod([-f,h,-.57],[f,h,-.57],.022,m)
 let count=Math.round(w/.156)
 for(let i=0;i<=count;i++){
 let x=-f+i/count*w,sag=sin(PI*i/count)
 let mid=[x+rr(-.045,.045),h*.45,-.57-(d-.57)*.55-.16*sag]
 rod([x,h,-.01],[x,h-.057*sag,-.57],.0054,m,3)
 rod([x,h-.057*sag,-.57],mid,.0054,m,3)
 rod(mid,[x,.04,-d],.0054,m,3)
 }
 for(let i=1;i<17;i++){
 let t=i/17,level=h*t,depth=-d+(d-.57)*t,middle=depth-.155*sin(PI*t)
 rod([-f,level,depth],[0,level-.066,middle],.0052,m,3)
 rod([0,level-.066,middle],[f,level,depth],.0052,m,3)
 }
 })
}
function hoop(x,z,a){
 at(x,Y+.035,z,a,()=>{
 let m='#7fb7a8'
 post(0,0,0,.119,3.66,m,9)
 block(0,1.5,0,.31,3,.31)
 for(let x of [-.56,.56]){
 rod([0,2.9,0],[x,3.57,1.84],.049,m,6)
 rod([0,3.61,0],[x,3.61,1.79],.046,m,6)
 rod([0,3.61,1.14],[x,3.98,1.87],.042,m,6)
 }
 box(0,3.49,1.87,1.8,1.05,.037,'Clear')
 for(let [w,h,y] of [[1.82,1.07,3.49],[.58,.437,3.29]]){
 for(let s of [-1,1]){
 box(0,y+s*h/2,1.895,w,.047,.045,chalk)
 box(s*w/2,y,1.895,.047,h,.045,chalk)
 }
 }
 for(let i=0;i<18;i++){
 let b=i*tau/18,c=(i+1)*tau/18
 rod([.23*cos(b),3.05,2.19+.23*sin(b)],[.23*cos(c),3.05,2.19+.23*sin(c)],.018,'#ce4b24',5)
 if(i%2===0)rod([.23*cos(b),3.05,2.19+.23*sin(b)],[.14*cos(c),2.65,2.19+.14*sin(c)],.007,chalk,3)
 }
 box(0,3.05,1.99,.13,.062,.19,'#c84120')
 })
}
function courts(){
 let mesh=special('球场围网',128,128,(g,w,h)=>{
 for(let i=-10;i<=10;i++)for(let s of [-1,1])line(g,'#154d3e',1.5,0,i*16,w,i*16+s*h)
 },{alphaTest:.32,cast:false})
 materialsFix(mesh)
 for(let [xx,zz,scale] of [[0,64,1],[0,78,.7]]){
 let w=28*scale,d=12.7*scale,y=Y+.032
 tile(xx,Y+.024,zz,w+1.4,d+1.3,'Rubber','#c35c4b')
 tile(xx,Y+.027,zz,w,d,'Rubber','#38877b')
 tile(xx,y,zz,.058,d,chalk);ringGround(xx,y,zz,1.8,.06,chalk,0,tau,38)
 for(let s of [-1,1]){
 tile(xx+s*w/2,y,zz,.055,d,chalk)
 tile(xx,y,zz+s*d/2,w,.055,chalk)
 tile(xx+s*(w/2-2.9),y,zz,5.72,4.85,'Rubber','#bc6057')
 tile(xx+s*(w/2-5.8),y+.015,zz,.058,4.9,chalk)
 ringGround(xx+s*(w/2-5.8),y+.015,zz,1.8,.053,chalk,0,tau,36)
 for(let t of [-1,1])tile(xx+s*(w/2-2.9),y+.015,zz+t*2.46,5.8,.053,chalk)
 hoop(xx+s*(w/2+.72),zz,-s*H)
 }
 }
 for(let x of [-25,-18,18,25])hoop(x,58.7,0)
 for(let j=-4;j<=4;j++)post(4*j,Y,55.9,.074,5.68,'#235840')
 for(let v of [.1,2.86,5.66])box(0,Y+v,55.9,32,.083,.1,'#245343')
 panel(0,Y+2.9,55.89,32,5.56,mesh,null,1,[40,7])
 block(0,Y+2.85,55.9,32,5.68,.08)
 section('运动 · 跳高垫',()=>{
 // Foam high jump mat on the library side
 solid(-8,Y+.48,-60,6,.92,3.9,'Rubber','#2455af')
 box(-8,Y+.95,-60,6.05,.125,3.96,'#507dcb')
 for(let i=-10;i<=-6;i+=2)box(i,Y+.98,-60,.035,.082,3.94,'#233e78')
 for(let x of [-11.5,-4.55])post(x,Y,-58.2,.035,2.8,chalk,7)
 for(let k of [-1,1])tile(0,Y+.021,-68+k*2,37,.05,chalk)
 })
}
function materialsFix(n){let t=materials[n].map;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}
import {materials, setSeed} from './core.js'
import {paintMural} from './fieldMural.js'
function muralTexture(){
 return special('百廿长卷',2048,128,(g,w,h)=>{
 fill(g,'#bb1423',0,0,w,h);let cream='#f3cf90',teal='#296567'
 for(let i=0;i<26;i++){
 let x=i*84,y=97+sin(i*4.1)*16
 g.fillStyle=i%2?'#c75039':teal
 g.beginPath();g.moveTo(x-82,127);g.lineTo(x,y-28);g.lineTo(x+83,125);g.fill()
 }
 for(let i=0;i<180;i++)ellipse(g,i%2?'#f4e8ce':'#e5bc7d',rr(0,w),rr(113,136),rr(9,37),rr(6,20))
 for(let i=0;i<13;i++){
 let x=i*173
 if(i===3||i===9)continue
 if(i%2===0){
 fill(g,'#fcebd1',x-66,49,132,54);fill(g,teal,x-55,52,110,43)
 for(let j=0;j<10;j++)fill(g,cream,x-53+j*11,56,6,34)
 fill(g,cream,x-71,42,142,8)
 g.fillStyle='#894c39';g.beginPath();g.moveTo(x-80,41);g.lineTo(x-40,18);g.lineTo(x+40,18);g.lineTo(x+80,41);g.fill()
 }else{
 for(let j=0;j<3;j++){
 let y=26+21*j,b=28+j*11
 fill(g,cream,x-b*.74,y,b*1.48,19);fill(g,teal,x-b*.7,y+5,b*1.4,10)
 for(let k=0;k<=6;k++)fill(g,'#fce9ce',x-b*.7+k*b*.23,y,3,18)
 line(g,cream,6,x-b,y-5,x+b,y-5)
 }
 }
 }
 print(g,'百廿 · 传承',519,48,31,'#ffe183',1)
 print(g,'百廿 · 启航',1554,48,31,'#ffe183',1)
 },{cast:false})
}
function fence(includeEvents=true){
 const art=paintMural(),fest=includeEvents?muralTexture():null
 if(includeEvents)materials[fest].map.wrapS=T.RepeatWrapping
 materials[art].map.wrapS=T.RepeatWrapping
 // North bend with two genuine openings, toward the twin classroom blocks and Sicheng.
 for(let i=0;i<68;i++){
 let a=PI*i/68,b=PI*(i+1)/68
 let p=(t,h)=>[-48.56*cos(t),Y+h,-s-48.56*sin(t)]
 let [x,_,z]=p((a+b)*.5,0)
 if((x<0&&abs(z+71.5)<4.7)||abs(x+13.72)<4.07||x>24)continue
 let A=p(a,0),B=p(b,0)
 const uv=[1/10,1,1-((i+1)%10)/10,0]
 quad(B,A,p(a,1.04),p(b,1.04),art,null,1,uv)
 if(includeEvents)section('百廿 · 跑道长卷',()=>{
  const q=(t,h)=>[-48.522*cos(t),Y+h,-s-48.522*sin(t)]
  quad(q(b,0),q(a,0),q(a,1.046),q(b,1.046),fest,null,1,uv)
 })
 post(A[0],Y,A[2],.075,1.427,'#d1cec0',6)
 if(i%2===0)box(A[0],Y+1.286,A[2],.188,.394,.191,'Granite')
 for(let v of [1.15,1.338])rod(p(a,v),p(b,v),.034,'Alu',7)
 at(x,Y,z,H-(a+b)/2,()=>block(0,.605,0,2.35,1.221,.12))
 }
 for(let i=0;i<5;i++){
 let x=-48.53,z=-s+5.025+i*10.05
 at(x,Y,z,H,()=>{panel(0,.54,0,10.05,1.08,art)
 if(includeEvents)section('百廿 · 跑道长卷',()=>panel(0,.54,.045,10.05,1.08,fest))
 for(let j=-2;j<=1;j++)box(2.5125*j,.71,0,.17,1.44,.18,'Granite')
 for(let k of [1.17,1.36])box(0,k,0,10.073,.045,.042,'Alu')
 block(0,.634,0,10.064,1.29,.141)
 })
 }
}
export function field(includeEvents=true){
 section('01 田径场 · 八道环形跑道',()=>{
 slab(0,Y,26.501,99.76,133.842,.529,'Rubber','#458e76')
 runTrack();fence(includeEvents)
 })
 section('02 绿茵场',soccer)
 section('03 端线球场',courts)
}
