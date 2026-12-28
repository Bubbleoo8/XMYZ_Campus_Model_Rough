import {PI,H,tau,rr,cos,sin,abs,floor,section,at,box,solid,slab,block,post,rod,sphere,quad,tile,panel,stairs,pitchY as Y} from './core.js'
import {label,common} from './surfaces.js'
const white='Porcelain',seat=['#1971a5','#3475a9','#3b80af','#3d79a0']
function stands(x,y,z,w,n,lower){
 let step=lower?.225:.31,dep=lower?.68:.78
 let num=floor(w/.525)
 for(let i=0;i<n;i++){
 let top=y+(i+1)*step,zz=z-i*dep
 box(x,top-(i+1)*step/2,zz,w,(i+1)*step,dep+.012,'#dca33e')
 box(x,top-.026,zz+dep/2,w,.048,.025,'#f1cc7b')
 block(x,top-(i+1)*step/2,zz,w,(i+1)*step,dep,true)
 for(let j=0;j<num;j++){
 let xx=x-w/2+(j+.5)*w/num,zp=zz-.04
 let c=seat[(i*13+j)%4]
 box(xx,top+.042,zp,.465,.066,.406,c)
 box(xx,top+.115,zp-.197,.462,.15,.052,c)
 }
 }
}
function upperWindows(){
 for(let i=-5;i<=5;i++){
 let x=6.21*i,w=i===-5||i===5?5.62:5.84
 panel(x,10.26,-3.93,w,1.6,'Glass','#d5d7cf')
 for(let j=-5;j<=5;j++)box(x+j*w/10,10.26,-3.86,.064,1.63,.105,white)
 for(let t of [-.83,-.21,.83])box(x,10.26+t,-3.85,w+.14,.065,.111,white)
 box(x,9.38,-3.8,w+.12,.12,.21,'#b8b9b2')
 }
}
function sideCore(s){
 let x=40.5*s
 solid(x,10.15,-6.534,11.7,19.85,11.72,'Brick','#f5f0ea')
 // Sloping top edge of the two end walls
 let points=[[s*31.6,17.72,-4],[s*37.45,20.33,.33],[s*46.56,20.33,.33]]
 for(let k=0;k<2;k++){
 let A=points[k],B=points[k+1],t=[[A[0],0,A[2]],[B[0],0,B[2]],B,A]
 if(s<0)t=[t[1],t[0],t[3],t[2]]
 quad(...t,'Brick',null,[.82,.8,1,1])
 for(let yp of [5.81,13.34]){
 let p=[[A[0],yp,A[2]+.024],[B[0],yp,B[2]+.024],[B[0],yp+.677,B[2]+.024],[A[0],yp+.677,A[2]+.024]]
 if(s<0)p=[p[1],p[0],p[3],p[2]]
 quad(...p,white)
 }
 rod(A,B,.132,'#ede8dd',6)
 for(let j=0;j<5;j++){
 let q=(j+.5)/5,x=A[0]+q*(B[0]-A[0]),y=A[1]+q*(B[1]-A[1]),z=A[2]+q*(B[2]-A[2])
 post(x,y,z,.034,.38,'Alu')
 box(x,y+.43,z,.66,.29,.166,'#434850')
 panel(x,y+.42,z+.09,.51,.17,'#c5d0d5')
 }
 }
 for(let y of [5.81,13.34]){
 box(39.63*s,y+.34,-6.091,13.91,.676,12.78,white)
 }
 box(46.47*s,10.15,-6.04,.225,20.33,12.78,'Brick')
 box(46.5*s,20.38,-6.061,.41,.163,12.876,white)
 for(let i=0;i<3;i++){
 let zp=-2.61-4.01*i
 at(s*46.60,0,zp,s*H,()=>{
 for(let y of [2.12,8.67,15.75]){
 panel(0,y,0,2.43,1.4,'Glass')
 for(let j=-2;j<=2;j++)box(j*.623,y,.04,.062,1.47,.075,white)
 box(0,y-.72,.07,2.63,.09,.18,white)
 }
 })
 }
 if(s<0)label(-42.5,13.46,.445,1.84,6.84,'体育馆','#e4b86a',null,{raised:true,ratio:.93})
}
function stage(){
 solid(0,.72,-.93,22.3,1.44,5.52,'#e1dfdc')
 for(let j=-11;j<=11;j++)box(j*.99,.7,1.836,.021,1.32,.023,'#8a8684')
 box(0,1.45,-.92,22.5,.109,5.66,'#8e5640')
 box(0,.056,1.84,22.7,.115,.26,'#804c38')
 panel(0,3.17,-3.59,22.62,3.5,'#615c60')
 for(let x=-10;x<=10;x++)box(x,3.28,-3.55,.019,3.55,.068,'#4d4949')
 for(let s of [-1,1]){
 at(s*12.05,0,1.69,PI,()=>stairs(0,0,0,1.72,3.17,1.49,9,'Granite',true))
 box(s*17.55,.69,-1.96,8.97,1.33,3.8,'Brick')
 box(s*17.55,1.45,-1.96,9.04,.127,3.96,white)
 for(let k=0;k<3;k++)box(s*17.55,1.58+.32*k,0,9,.057,.066,'Alu')
 for(let i=0;i<=6;i++)box(s*(13.14+i*1.47),1.91,0,.064,.91,.069,'Alu')
 // Stair toward upper gallery
 let xx=18*s
 at(xx,1.52,-.2,PI,()=>stairs(0,0,0,6.61,7.72,3.98,24,'Granite',true))
 }
 // White apron, indicator marquee and control booth
 box(0,5.42,-3.07,82.9,.48,8.15,white)
 box(0,5.05,-2.8,79.6,.49,7.21,'#e9e8de')
 box(0,5.11,.94,23.6,1.47,.33,'#716c6c')
 for(let s of [-1,1]){
 let xx=s*8.52
 box(xx,5.18,1.17,6.57,.76,.13,'#bebfc1')
 for(let k=-2;k<=2;k++)box(xx+k*1.29,5.19,1.24,.028,.774,.025,'#888684')
 }
 box(0,4.99,1.31,10.93,1.19,.09,'#423d3e')
 label(0,4.985,1.366,10.59,.97,'厦门一中第36届体育节暨第68届田径运动会','#ffe15d','#b81413',{font:common,ratio:.74,weight:700,lit:true})
}
export function gym(){
 section('04 体育馆 · 主席台及双层看台',()=>{
 at(50.86,Y,-10.24,-H,()=>{
 slab(0,0,-5.78,94.2,13.76,.6,'Track')
 box(0,-Y/2,-5.813,93.94,Y-.28,13.94,'#c4bcb0')
 solid(0,7.18,-11.12,72.61,14.36,4.512,'#e7e5df')
 box(0,11.75,-6.87,66.6,5.18,5.82,white)
 box(0,9.16,-6.7,66.7,.4,5.63,white)
 box(0,2.68,-7.7,72.5,5.36,7.68,'#c6c4c0')
 for(let k=-5;k<=5;k++){
 let x=k*6.31
 if(abs(k)>1){
 panel(x,3.48,-3.819,5.88,1.61,'NightGlass')
 for(let v=-4;v<=4;v++)box(x+v*.74,3.48,-3.74,.066,1.64,.082,white)
 for(let v of [-.82,.12,.82])box(x,3.48+v,-3.74,5.97,.068,.12,white)
 }
 }
 stage()
 for(let side of [-1,1]){
 sideCore(side)
 stands(26.53*side,0,-.21,8.42,5,true)
 for(let x of [32.1,34.6]){
 panel(side*x,1.44,-3.788,2.21,2.88,'Glass','#83858a')
 for(let i of [-1,0,1])box(side*x+1.107*i,1.444,-3.698,.079,2.89,.099,white)
 box(side*x,2.29,-3.69,2.29,.076,.104,white)
 }
 }
 for(let i=-3;i<=3;i++)stands(i*10.7,5.64,-.48,9.44,5,false)
 for(let i=-5;i<=5;i++){
 box(i*6.67,11.1,-8.64,.56,10.5,.5,'#dfddd7')
 panel(i*6.67,7.81,-9.45,5.9,2.94,'Glass','#a7a7a7')
 }
 for(let k of [5.94,6.39])box(0,k,.488,78.6,.061,.067,'Alu')
 for(let i=-26;i<=26;i++)box(i*1.49,6.036,.481,.055,.74,.056,'Alu')
 // Metal canopy with a corrugated fascia
 box(0,8.88,-4.46,81,.36,12.43,'#c2c6c0')
 box(0,8.93,1.77,81,.57,.176,'#d0d0c7')
 for(let i=-202;i<=202;i++)box(i*.2,8.91,1.864,.024,.476,.029,'#898983')
 for(let i=-19;i<=19;i++)box(i*2.06,8.54,-4.16,.12,.38,11.48,'#9f9f96')
 upperWindows()
 // Hip roof turns toward the apex of the triangular plot behind the stands.
 const e=14.33,peak=17.697,apex=[0,e,-51.179],knee=34.651,depth=12.38
 const contour=[[-knee,e,-3.762],[knee,e,-3.762],[knee,e,-depth],[46.406,e,-depth],apex,[-46.406,e,-depth],[-knee,e,-depth]]
 const centre=[0,peak,-19.17],rib='#d2ceca'
 // Radial seams and ridge caps on the silver metal roof.
 for(let i=0;i<contour.length;i++){
 let a=contour[i],b=contour[(i+1)%contour.length]
 quad(a,b,centre,null,'#bdb8b4')
 rod(a,b,.129,rib,7)
 rod(a,centre,.099,rib,6)
 let len=Math.hypot(a[0]-b[0],a[2]-b[2]),n=Math.ceil(len/.61)
 for(let j=1;j<n;j++){
 let p=a.map((v,k)=>v+(b[k]-v)*j/n)
 p[1]+=.038
 rod(p,[0,peak+.021,-19.17],.027,'#d7d3cc',4)
 }
 }
 for(let s of [1,-1]){
 let p=[46.406*s,e,-depth],k=apex,A=[p[0],-Y,p[2]],B=[0,-Y,k[2]]
 let points=[A,B,k,p]
 if(s<0)points=[B,A,p,k]
 quad(...points,white)
 let len=Math.hypot(p[0],p[2]-k[2])
 at(p[0]/2,-Y,(p[2]+k[2])*.5,Math.atan2(s*(p[2]-k[2]),-1*Math.abs(p[0])),()=>{
 for(let f=0;f<6;f++){
 let y=(Y+e)/6*f
 for(let j=0;j<11;j++){
 let x=len*(j-5)/11
 panel(x,y+1.934,.026,4.125,1.57,'Glass')
 for(let i=-3;i<=3;i++)box(x+i*.676,y+1.922,.047,.046,1.636,.085,white)
 }
 box(0,y+.038,.032,len,.216,.194,white)
 }
 })
 // Close the backs of the two brick cores.
 box(s*40.49,13.691,-12.411,11.83,13.257,.178,'Brick')
 box(s*40.48,20.22,-6.19,11.92,.385,12.826,'#e2e2df')
 for(let j of [6.149,13.679])box(s*40.48,j,-12.503,11.88,.607,.136,white)
 }
 for(let k=0;k<41;k++){
 let width=92.812*(1-k/41)
 block(0,(e-Y)*.5,-12.36-(k+.5)*38.8/41,width,e+Y,.97)
 }
 box(0,e,-3.759,67.25,.27,.31,white)
 for(let i=-3;i<=3;i++)post(i*7.5,peak-.48-abs(i*.698),-17.98,.398,.711,'Alu',10)
 
 })
 })
}
