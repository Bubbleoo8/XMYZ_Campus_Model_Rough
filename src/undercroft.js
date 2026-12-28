import {PI,H,tau,sin,cos,abs,rr,setSeed,rng,choose,at,box,solid,slab,block,post,rod,sphere,quad,tile,panel,stairs,section,pitchY as Y,storey as F,teachingF2 as F2,teachingF3 as F3} from './core.js'
import {white,steel,windowAt,door,railing,notice,ac} from './parts.js'
import {ramp,overpass,bridgeRail} from './routes.js'
import {label,common,canvas,print,special,fill,line} from './surfaces.js'
import {tree,lamp,shrub,planter,palm,hedge} from './garden.js'
import {screenTrees} from './fieldMural.js'
import {arcade,services} from './arcade.js'
const start=-40.42,mint='#b9dcd3',column='#c8e3dc'
function edge(a,r,y){return [-r*cos(a),y,start-r*sin(a)]}
function facing(a,r,y,fn){
 let p=edge(a,r,y)
 at(...p,-H-a,fn)
}
// Thin strips carry only the walkable collision. Curved skin remains smooth with continuous texture.
function cap(y,r,d,maxX,paint,shade,until=PI){
 const m=125
 for(let j=0;j<m;j++){
 let a=j/m*H,b=(j+1)/m*H
 let p=edge(a,r,y),q=edge(b,r,y)
 let xr=z=>Math.min(maxX,Math.sqrt(Math.max(0,r*r-(start-z)**2))+(z>start-28?Math.min(50,maxX)-Math.sqrt(Math.max(0,r*r-(start-z)**2)):0))
 if(maxX>44)xr=z=>z>start-29?maxX:Math.min(maxX,19.8+Math.sqrt(Math.max(0,r*r-(start-z)**2))*.69)
 let x1=xr(p[2]),x2=xr(q[2])
 quad(p,[x1,y,p[2]],[x2,y,q[2]],q,paint,shade,1,[(x1-p[0])/3,(p[2]-q[2])/3,p[0]/3,-p[2]/3])
 quad([p[0],y-d,p[2]],[q[0],y-d,q[2]],[x2,y-d,q[2]],[x1,y-d,p[2]],white)
 quad([p[0],y-d,p[2]],p,q,[q[0],y-d,q[2]],mint)
 quad([x2,y-d,q[2]],[x2,y,q[2]],[x1,y,p[2]],[x1,y-d,p[2]],mint)
 }
 for(let j=0;j<230;j++){
 let z=start-(j+.5)*r/230,x=-Math.sqrt(r*r-(start-z)**2)
 let b=z>start-29?maxX:maxX>44?Math.min(maxX,19.8-x*.69):Math.min(maxX,-x)
 block((x+b)*.5,y-d/2,z,b-x,d,r/230+.003,true)
 }
 box(9.75,y-d*.5,start-r,19.87,d,.051,mint)
}
function deck(){
 cap(Y,49.884,.529,49.88,'Rubber','#458e76')
 // Outer edge beams and exposed ribs in the ceiling
 for(let i=0;i<60;i++){
 let a=i/60*.681*PI,b=(i+1)/60*.681*PI
 let p=edge(a,49.48,Y),q=edge(b,49.48,Y)
 quad(p,[p[0],Y-.866,p[2]],[q[0],Y-.866,q[2]],q,white)
 for(let h of [-.81,-.05])rod(edge(a,49.844,Y+h),edge(b,49.844,Y+h),.102,h<-.2?mint:white,6)
 }
 for(let i=0;i<24;i++){
 let a=(i+.42)*PI/24
 if(a>2.15)break
 if(abs(a-.684)<.102||abs(a-1.285)<.091)continue
 const [x,_,z]=edge(a,48.785,Y)
 post(x,.011,z,.414,Y-.258,column,14,.412)
 block(x,Y*.5,z,.781,Y,.781)
 post(x,Y-1.091,z,.55,.59,white,12)
 facing(a,46.657,0,()=>box(0,Y-.723,0,.451,.586,5.811,white))
 }
 // Western perimeter behind the classrooms, and secondary access court at the base of the canopy.
 solid(0,4.44,20.141,99.56,8.914,121.127,'#d2cfc2')
 solid(22.15,4.44,-56.522,55.13,8.913,32.252,'Granite')
 for(let j=0;j<13;j++){
 let z=-37.534+5.472*j
 at(-49.803,0,z,-H,()=>{
 for(let f=0;f<2;f++){
 windowAt(0,1.962+f*4.543,.009,4.69,1.994,6,.877,1)
 solid(-2.68,1.942+f*4.543,.159,.369,3.89,.435,white)
 }
 box(0,3.981,.068,5.471,.288,.362,white)
 })
 }
 for(let i=0;i<28;i++){
 let angle=(i+.5)*PI/28
 if(angle<2.08)continue
 let p=edge(angle,47.332,Y)
 if(p[0]>26)break
 tree(p[0],Y,p[2],rr(4.73,6.48),rr(4.41,6.184),1)
 }
 for(let i of [-1,1])at(-43.731,0,-71.5+i*7.103,H,()=>{
 planter(0,0,2.87,4.388,.043,.36)
 hedge(0,.43,0,2.78,4.15,.513)
 tree(.17,.418,-.865,14.51,5.132,1)
 })
}
function foodWindow(w,f,open=false,back=false){
 const h=f===0?3.89:Y-F2-.53
 let height=h-.17
 for(let s of [-1,1])solid(s*(w*.5-.081),height/2,0,.173,height,.16,'#798984')
 solid(0,height-.264,0,w,.528,.178,white)
 solid(0,height-.66,0,w,.324,.121,'#77958d')
 if(!open){
 solid(0,.368,0,w,.736,.162,mint)
 box(0,1.895,0,w,2.389,.033,'Clear')
 block(0,1.809,0,w,2.273,.053)
 for(let i=-2;i<=2;i++)box(i*w/5,1.856,0,.072,2.364,.082,'#637572')
 box(0,2.403,0,w,.069,.12,'#646e6c')
 box(0,.783,0,w,.083,.19,steel)
 }else{
 for(let side of [-1,1]){
 let x=side*(w/2-.269)
 solid(x,1.557,0,.422,3.041,.123,'#5c8880')
 at(x-side*.171,.02,-.044,side*1.26,()=>{
 box(-side*.593,1.363,0,1.19,2.726,.034,'Clear')
 for(let a of [0,1.205])box(-side*a,1.367,0,.067,2.73,.065,steel)
 for(let a of [.14,1.159,2.657])box(-side*.596,a,0,1.22,.095,.067,steel)
 })
 }
 label(0,height-.414,.118,w-.28,.444,'学生食堂','#fff3d1','#3b615d',{weight:600,font:common,ratio:.84,lit:true})
 }
}
function dining(){
 cap(F2,45.63,.245,22.2,'Ceramic','#e0d5c4')
 tile(-10,.028,-54.891,55,28.86,'Ceramic','#e7ddd3')
 tile(-8.533,.034,-76.06,34.2,28.0,'Ceramic','#e5d9c8')
 tile(-19.947,.026,-68.94,40.076,34.649,'Granite')
 tile(-35.942,.031,-68.231,22.036,21.041,'Granite')
 for(let f=0;f<2;f++){
 let y=f?F2:0
 for(let j=0;j<18;j++){
 const bounds=i=>i===6?.722:i===7?.865:i*PI/24
 const a=(bounds(j)+bounds(j+1))*.5,w=2*43.537*Math.tan((bounds(j+1)-bounds(j))*.5)+.038
 facing(a,43.537,y,()=>{
 if(f===0&&j===8)services()
 else foodWindow(w,f,j===6||j===9||j===3&&f===0)
 if(j%2===0)post(0,3.33,.953,.229,.079,'Daylight',12)
 })
 }
 // Simplified dining bay. The seating and servery are interpretive.
 for(let j=0;j<4;j++){
 let x=-33.684+j*6.075
 at(x,y,-42.079,PI,()=>{
 solid(0,1.923,0,6.023,3.831,.535,white)
 box(0,1.68,.293,5.67,1.444,.071,'#445455')
 solid(0,.497,.63,5.943,.972,1.26,'#7e9089')
 box(0,1.034,.729,5.963,.119,1.373,steel)
 for(let k of [-1.95,0,1.95]){
 box(k,1.101,.92,1.381,.075,.506,'#b2b6b1')
 box(k+.944,1.685,.648,.069,1.11,.074,steel)
 }
 label(0,2.853,.361,5.551,.68,['主食','家常菜','风味小吃','汤面'][j],'#fff8de',['#825744','#456b64','#be7540','#536c69'][j],{font:common,ratio:.783,lit:true})
 })
 }
 for(let x of [-34,-29,-24,-19,-14,-9]){
 for(let z=-47;z>=-79;z-=4.27){
 if(!f&&z<-74&&x<-15&&x>-25)continue
 if(Math.hypot(x,z-start)>40.184||x>=-9&&z>-73.985||abs(z+71.5)<2.82||abs(x+14)<1.42)continue
 at(x,y+.047,z,0,()=>{
 box(0,.748,0,2.563,.078,.813,'#eddbba')
 for(let s of [-1,1]){
 box(0,.425,s*.772,2.518,.071,.391,'#54888c')
 for(let k of [-1,1]){
 box(k*1.059,.377,s*.285,.072,.73,.066,steel)
 box(k*1.059,.207,s*.768,.06,.401,.066,steel)
 }
 }
 block(0,.4,0,2.526,.789,1.931)
 box(0,3.52,0,1.563,.093,.278,'Daylight')
 })
 }
 }
 for(let x of [-37,-27,-17,-7])for(let z of [-47,-57,-66,-76]){
 if(Math.hypot(x,z-start)>42.9)continue
 solid(x,y+1.935,z,.58,3.92,.58,white)
 box(x,y+.711,z,.612,1.422,.611,mint)
 }
 solid(-5.57,y+1.921,-56.71,.327,3.929,32.146,white)
 solid(2.595,y+1.92,-75.471,12.34,3.93,5.631,white)
 }
 // Rounded edge balcony at canteen level, behind light turquoise columns.
 for(let i=0;i<27;i++){
 let a=(i+.5)*PI/44
 if(Math.abs(a-1.254)<.104||abs(a-.748)<.109)continue
 facing(a,45.498,F2,()=>bridgeRail(3.279,0,.726,mint))
 }
 for(let i=0;i<13;i++){
 let a=(i+.5)*PI/22
 if(abs(a-.785)<.074||abs(a-1.251)<.072)continue
 let [x,_,z]=i===7?[-21.798,Y,-78.623]:edge(a,45.141,Y)
 post(x,0,z,.278,Y-.453,mint,14)
 block(x,3.927,z,.537,7.86,.536)
 }
 for(let i=0;i<9;i++){
 let a=.171+i*.191
 if(Math.abs(a-.8)<.173||Math.abs(a-1.272)<.27)continue
 let [x,_,z]=edge(a,46.776,0)
 facing(a,46.693,0,()=>{
 planter(0,0,4.297,1.396,.011,.229)
 hedge(0,.262,0,4.146,1.267,.743)
 })
 }
}
function toSicheng(){
 const x=-13.81,w=4.234
 // Upper passage joins the second teaching level. The covered walkway below joins the first.
 overpass(x,-100.863,-83.234,F2,w,mint)
 overpass(x,-100.864,-96.43,F3,w,mint)
 let n=11
 let d=3.217
 at(x,0,-96.43,0,()=>{
 stairs(0,F3,0,w,d,Y-F3,n,'Granite',false)
 for(let s of [-1,1]){
 let xx=s*(w/2-.128)
 for(let i=0;i<10;i++){
 let q=(i+.5)/10
 solid(xx,F3+(Y-F3)*q+.182,q*d,.231,1.119,d/10+.003,mint)
 }
 for(let a of [.823,1.106])rod([xx,F3+a,0],[xx,Y+a,d],.042,steel,9)
 }
 })
 overpass(x,-93.217,-84.971,Y,w,mint)
 for(let z of [-99.84,-94.822,-89.24])for(let s of [-1,1]){
 let xx=x+s*1.904
 post(xx,0,z,.243,z<-96?F3:Y-.25,mint,12)
 block(xx,3.904,z,.474,7.803,.474)
 }
 for(let i=0;i<3;i++)post(x,F3-.49,-99.1+i*4.772,.172,.078,'Lit',10)
 for(let k of [-1,1]){
 if(k<0)continue
 let x1=x+k*7.42,z=-92.33
 planter(x1,z,5.62,3.65,.039,.449)
 hedge(x1,.498,z,5.36,3.321,.743)
 for(let a of [-1,1])tree(x1+a*1.231,.544,z,rr(12.16,15.64),rr(5.46,6.38),2)
 }
}
export function undercroft(){
 setSeed(779213)
 section('27 北弯道 · 架空层',()=>{deck();screenTrees()})
 section('28 操场下 · 学生食堂',dining)
 section('29 思诚楼 · 食堂和操场双层连廊',toSicheng)
 arcade()
}
