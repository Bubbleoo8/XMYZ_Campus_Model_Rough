import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise} from './surfaces.js'
import {bloom} from './garden.js'

export const white='Porcelain',brick='Brick',gray='#cccac3',steel='Alu',ink='#3e5556'
export function railing(x,y,z,width,h=1.08,gap=1.8,n=3,shade=1,hit=false){
 let m='Alu'
 let k=Math.ceil(width/gap)
 for(let i=0;i<=k;i++)box(x+width*(i/k-.5),y+h*.5,z,.044,h,.054,m,null,shade,15)
 for(let j=0;j<n;j++)box(x,y+h*(1-j*.23),z,width,j?.023:.052,j?.028:.062,m,null,shade,51)
 if(hit)block(x,y+h*.5,z,width,h,.06)
}
export function windowAt(x,y,z,w,h,n=4,amt=1,q=1,night=.31){
 let u=.054,t=night>0&&rng()<night?'NightGlass':'Glass'
 let c=choose(['#cdcfc4','#bec7c9','#f3f5ee','#e8eddf','#b7c6bd','#f6f1e9','#fffef8'])
 panel(x,y,z+.015,w+.15,h+.13,'#4d5654',null,amt)
 panel(x,y,z+.021,w,h,t,c,amt)
 if(q>0){
 for(let j=0;j<=n;j++){
 let px=x-w*.5+j*w/n
 if(j===0||j===n||q>1)box(px,y,z+.051,u,h+.05,.074,'#f2f0e9',null,amt,31)
 else panel(px,y,z+.076,u,h,'#f3f1ed',null,amt)
 }
 for(let k of [-.5,.23,.5])box(x,y+k*h,z+.053,w+.08,.052,.069,'#f8f7f1',null,amt,49)
 box(x,y-h*.5-.065,z+.097,w+.3,.093,.26,'#dad9d2',null,amt,49)
 }
 if(q>1){
 box(x,y+h*.5+.07,z+.082,w+.21,.138,.204,'#e2dfd8',null,amt,49)
 panel(x,y,z+.095,w,h,'WindowShadow')
 }
}
export function vent(x,y,z,w=.92,h=.48){
 panel(x,y,z+.014,w+.083,h+.083,'#eaece3')
 panel(x,y,z+.021,w,h,'#39464b')
 for(let j=1;j<6;j++)panel(x,y-h/2+h*j/6,z+.036,w,.027,'#a9afaf')
}
export function ac(x,y,z,detail=1){
 let fan=special('风扇格栅',192,160,(g,w,h)=>{
 fill(g,'#d6d5cf',0,0,w,h)
 ellipse(g,'#464d50',72,80,62,62)
 for(let i=1;i<=12;i++){
 g.strokeStyle='#bcc1b8';g.lineWidth=1.24;g.beginPath();g.arc(72,80,i*5,0,tau);g.stroke()
 }
 for(let i=0;i<20;i++){
 let a=i*PI/10;line(g,'#808887',1.45,72,80,72+cos(a)*62,80+sin(a)*62)
 }
 ellipse(g,'#e9e7dd',72,80,11,11)
 fill(g,'#2676b5',138,15,41,11)
 for(let j=0;j<5;j++)line(g,'#94918b',1,145,78+j*4,177,78+j*4)
 })
 box(x,y,z+.245,.96,.69,.482,'#e1e1d7')
 panel(x,y,z+.489,.93,.662,fan)
 if(detail){
 for(let a of [-.35,.35])box(x+a,y-.369,z+.22,.039,.054,.55,'#666966')
 rod([x+.47,y-.25,z+.15],[x+.65,y-.25,z+.08],.032,'#909087',5)
 }
}
export function door(x,y,z,w=1.24,h=2.52,color='#dadbd4',m=white,open=false){
 if(!open){
 box(x,y+h/2,z+.015,w,h,.068,color)
 panel(x,y+h*.66,z+.053,w*.53,h*.34,'Glass',null,.91)
 box(x,y+.54,z+.059,w*.79,.82,.018,'#efede2')
 box(x+w*.37,y+1.02,z+.1,.091,.14,.061,steel)
 }
 for(let k of [-1,1])box(x+w*.503*k,y+h/2,z+.024,.093,h+.09,.13,m)
 box(x,y+h+.037,z+.027,w+.172,.093,.136,m)
}
export function roundPane(x,y,z,r,shade='#c1d3d0',crossbar=false){
 disc(x,y,z+.043,r+.13,'#622e24',64)
 disc(x,y,z+.062,r,'#6b979f',64,shade)
 loop(x,y,z+.081,r+.062,.143,'#efeee7',56)
 for(let k of [-1,1]){
 let offset=r*.325,hl=2*r*Math.sqrt(1-.325*.325)
 box(x+offset*k,y,z+.092,.068,hl,.078,white)
 box(x,y+offset*k,z+.097,hl,.068,.082,white)
 }
 if(crossbar){
 box(x,y,z+.45,r*2+.94,.21,.92,'#edeae1')
 for(let i=-5;i<=5;i++)box(x+i*r/4,y-.137,z+.69,.14,.202,1.4,'#dfdcd3')
 }
}
export function redTower(x,y,z,w,h,d,fh=3.85,prop={}){
 let {vents=false,stripe=.48,sign='',pane=false,ledges=false,roof=true}=prop
 solid(x,y+h/2,z,w,h,d,brick,null,[.71,.75,.99,1])
 for(let i=fh;i<h-.75;i+=fh){
 box(x,y+i+.01,z,w+.075,stripe,d+.085,white)
 if(ledges)box(x,y+i+.05,z,w+.32,.158,d+.32,white)
 if(vents)vent(x,y+i+1.65,z+d/2,min(w*.4,1.8),.49)
 }
 if(roof)box(x,y+h+.018,z,w+.196,.172,d+.19,white)
 if(sign)label(x,y+h*.48,z+d/2+.094,1.24,5.82,sign,'#d1ad69',null,{raised:true,ratio:.91})
 if(pane)roundPane(x,y+h-2.38,z+d/2+.05,min(w*.38,2.24),'#cbdfed',true)
}
export function roof(x,y,z,w,d,rise=2.13,col='#f6f6ef'){
 at(x,y,z,0,()=>{
 let a=w/2,b=d/2,c=a-b*.85
 box(0,.026,0,w+.2,.232,d+.32,white)
 for(let side of [0,PI])at(0,0,0,side,()=>{
 // Long tiled slope with continuous courses
 let v=hypot(b,rise)/5
 quad([-a,.16,b],[a,.16,b],[c,rise,0],[-c,rise,0],'Roof',col,1,[w/5,v])
 quad([a,.16,b],[a,.16,-b],[c,rise,0],null,'Roof',col,1,[d/5,v])
 for(let j of [-1,1])rod([j*a,.17,b],[j*c,rise,0],.103,'#6a5a4f',6)
 })
 rod([-c,rise,0],[c,rise,0],.147,'#6a5a4f',9,true)
 })
}
const hypot=Math.hypot
export function canopy(x,y,z,w,d,n=12,m=white){
 box(x,y,z+d-.08,w,.21,.25,m)
 for(let i=0;i<=n;i++)box(x+w*(i/n-.5),y,z+d*.5,.145,.22,d+.25,m)
}
export function banner(x,y,z,w,h,txt){
 box(x,y,z,w,.998*h,.058,'#bc0a24')
 label(x,y,z+.049,w*.905,h*.905,txt,'#ffe54d','#c00421',{font:'"KaiTi","STKaiti",serif',weight:700,ratio:.85,v:true})
 for(let k of [-1,1]){
 box(x,y+h/2*k,z,w+.24,.087,.10,steel)
 box(x,y+(h*.5-.132)*k,z+.034,w*.96,.052,.019,'#eeba4b')
 }
}
export function longWall(w,d,fh,floors,cols,config={}){
 const {outside=true,halls=false,wall=white,windowWidth=.74,start=0,detail=1,special=null}=config
 let gap=w/cols
 for(let j=start;j<floors;j++){
 let y=j*fh
 for(let i=0;i<cols;i++){
 let x=-w/2+(i+.5)*gap
 if(special&&special(x,y,j,i))continue
 windowAt(x,y+fh*.513,d/2,gap*windowWidth,fh*.505,Math.round(gap*.86),halls?.71:1,detail)
 }
 }
}
export function noticeMat(){
 return special('校务栏',512,212,(g,w,h)=>{
 fill(g,'#ebeae3',0,0,w,h);fill(g,'#87232a',0,0,w,41);print(g,'校园公告栏',w/2,22,24,'#ffebc9',6,common)
 for(let i=0;i<6;i++){
 fill(g,'#fffef7',10+i*84,54,74,143);fill(g,i%2?'#b43e31':'#567990',20+i*84,65,55,9)
 for(let j=0;j<15;j++)line(g,'#7b7e8d',1.1,17+i*84,82+j*7,rr(60,76)+i*84,82+j*7)
 }
 })
}
export function notice(x,y,z,w=2.9,h=1.24){
 let n=noticeMat()
 box(x,y,z,w+.124,h+.12,.11,steel)
 panel(x,y,z+.06,w,h,n)
 box(x,y+h/2+.12,z+.12,w+.24,.074,.51,white)
}
export function skywalk(x,y,z,w,d,floors=2,fh=3.85,flowers=true,n=4){
 for(let i=0;i<=floors;i++){
 let h=y+i*fh
 slab(x,h,z,w,d,.31,white)
 if(i===0)continue
 for(let s of [1,-1]){
 let zz=z+s*(d/2-.074)
 solid(x,h+.37,zz,w,.716,.152,white)
 railing(x,h+.69,zz,w,.42,2,2,1,true)
 if(flowers&&i<=2)bloom(x,h+.762,zz+s*.17,w,.42)
 }
 for(let j=0;j<=n;j++)for(let k of [-1,1]){
 let yy=h-fh/2
 solid(x+w*(j/n-.5),yy,z+k*(d/2-.39),.52,fh,.52,white)
 }
 }
}

