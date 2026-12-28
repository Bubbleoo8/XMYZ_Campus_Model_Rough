import {T, PI,H,tau,sin,cos,rr,rng,choose,floor,abs,setSeed,at,box,solid,post,rod,sphere,block,tile,panel,quad,mat,shadeAt,unit,cross,plus,sub,materials,section,ringGround} from './core.js'
import {canvas,fill,line,ellipse,seedNoise,clouds,special} from './surfaces.js'

function leaves(g,w,h,rose=false,cluster=false){
 let size=cluster?300:400
 if(!rose){
 for(let i=0;i<9;i++){
 let xx=rr(25,w-25),yy=rr(36,h*.59)
 line(g,'#645b3995',rr(2,6),w*.5,h*.86,xx,yy)
 }
 }
 // Cloudlets and leaflets overlap to form an open, broken outline.
 for(let k=0;k<(cluster?81:67);k++){
 let a=rng()*tau,r=Math.sqrt(rng()),x=w*.5+cos(a)*w*.341*r,y=h*.52+sin(a)*h*.345*r
 let light=rr(.52,1.12)*(1.15-(y/h)*.35),rad=rr(.039,.125)*w
 for(let j=0;j<(rose?58:84);j++){
 let b=rng()*tau,s=Math.sqrt(rng()),X=x+cos(b)*s*rad,Y=y+sin(b)*s*rad*.85,l=light*rr(.68,1.32)*(.83+j*.0038)
 let col=rose&&(j>33||k%7===0)?[255,48,101]:[107,135,71]
 let u=cluster?rr(1.1,4.2):rr(2.1,6.17),v=u*rr(1,2.18)
 ellipse(g,'rgb('+col.map(x=>Math.round(x*l)).join(',')+')',X,Y,u,v,b+rr(-.7,.7))
 if(!cluster&&j%3===0)line(g,'#ebf38070',1,X,Y,X-sin(b)*v*.7,Y+cos(b)*v*.7)
 }
 }
}
export function foliageMaterials(){
 let opt={side:T.DoubleSide,alphaTest:.43,alphaToCoverage:false,emissive:0x0a1303,emissiveIntensity:.17}
 mat('Leaves','#ffffff',canvas(512,512,leaves),null,opt)
 mat('TreesFar','#ffffff',canvas(384,384,(g,w,h)=>leaves(g,w,h,false,true)),null,{...opt,cast:false})
 mat('Flowers','#ffffff',canvas(256,256,(g,w,h)=>leaves(g,w,h,true)),null,opt)
 mat('Palm','#ffffff',canvas(512,512,(g,w,h)=>{
 for(let side of [-1,1]){
 for(let i=0;i<87;i++){
 let y=h*(.98-i/90),len=w*(.07+.40*Math.sin((.055+i/93)*PI)**.56)*rr(.78,1.04)
 let x=w*.5,ex=x+len*side,t=rr(.6,1.32),col='rgb('+[75*t,117*t,39*t].join(',')+')'
 g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+len*.62*side,y-rr(4,35),ex,y-rr(35,96));g.quadraticCurveTo(x+len*.53*side,y-rr(0,16),x,y+rr(7,14));g.fillStyle=col;g.fill()
 }
 }
 line(g,'#879046',8,w/2,h,w/2,0)
 }),null,opt)
}
const up=[0,1,0],camcol=['#e8efb5','#96bbb2','#b5cc83','#d3e8ad','#b7cb8d','#d7eaaf']
export function spray(x,y,z,w,h,angle,tilt,m,col,level,norm=null){
 let ax=[cos(angle)*w/2,0,-sin(angle)*w/2],ay=[-sin(angle)*sin(tilt)*h/2,cos(tilt)*h/2,-cos(angle)*sin(tilt)*h/2]
 let ctr=[x,y,z],a=plus(ctr,ax,-1),b=plus(ctr,ax),N=norm||unit([sin(angle)*.5,.8,cos(angle)*.5])
 let normal=(f,k)=>unit(plus(plus(N,unit(ax),f),unit(ay),k))
 quad(plus(a,ay,-1),plus(b,ay,-1),plus(b,ay),plus(a,ay),m,col,[level*.65,level*.74,level,level],null,[normal(-.58,-.32),normal(.58,-.35),normal(.55,.31),normal(-.58,.35)])
}
function leafy(x,y,z,w,h,col,high=true){
 let n=high?16:6
 let m=high?'Leaves':'TreesFar'
 for(let i=0;i<n;i++){
 let a=i*2.395,b=rr(-.75,1.25),dx=sin(a)*cos(b),dz=cos(a)*cos(b),dy=sin(b)
 let s=rr(.222,.337)
 spray(x+dx*w*s,y+dy*h*s,z+dz*w*s,w*rr(.581,.883),h*rr(.595,1.093),a,b+.14,m,col,rr(.67,1.14)*(.8+.25*dy),unit([dx,.54+dy*.64,dz]))
 }
}
export function tree(x,y,z,height=10,width=height*.88,detail=1,highFork=false){
 let col=choose(camcol),R=width*.5,h=height*rr(.91,1.04),r=h*(highFork?.014:.021)
 if(detail>0){block(x,y+h*.18,z,r*2,h*.36,r*2);shadeAt(x,y,z,width*1.42,width*1.3)}
 let p0=[x,y-.13,z],p1=[x+rr(-.2,.2),y+h*.28,z+rr(-.18,.18)],p2=[x+rr(-.6,.6),y+h*.72,z+rr(-.46,.46)]
 rod(p0,p1,r*1.28,'Bark',detail?8:5,false,r)
 if(detail&&height>6.1){
 let cut=plus(p0,sub(p1,p0),Math.min(.91,1.36/(h*.28+.13)))
 rod(p0,cut,r*1.292,'Porcelain',8,false,r*1.224,'#d8d4c7')
 }
 rod(p1,p2,r,'Bark',6,false,r*.32)
 if(detail){
 for(let j=0;j<6;j++){
 let a=tau*j/6
 rod([x+cos(a)*r*2.5,y,z+sin(a)*r*2.5],[x+cos(a)*r*.45,y+.68,z+sin(a)*r*.45],r*.61,'Bark',5,false,r*.43)
 }
 }
 let n=detail>1?8:detail?5:3
 for(let i=0;i<n;i++){
 let a=i*2.393+rr(-.26,.26),s=rr(.36,.73)*R,high=i/(n-1)
 let ctr=[x+sin(a)*s,y+h*((highFork?.596:.49)+high*(highFork?.24:.3)),z+cos(a)*s]
 let trunk=plus(p1,sub(p2,p1),high*.61)
 let joint=[x+sin(a)*s*.58,y+h*(.405+high*.27),z+cos(a)*s*.58]
 if(detail){rod(trunk,joint,r*.68,'Bark',6,false,r*.43);rod(joint,ctr,r*.45,'Bark',5,false,r*.14)
 for(let j of [-1,1]){
 let end=[ctr[0]+j*cos(a)*s*.43,ctr[1]+rr(0,.36),ctr[2]-j*sin(a)*s*.43]
 rod(joint,end,r*.24,'Bark',4,false,r*.042)
 }
 }
 leafy(...ctr,R*rr(1.05,1.44),h*rr(.35,.52)*(highFork?.75:1),col,detail>1)
 }
 leafy(x,y+h*.82,z,R*1.53,h*.46,col,detail>0)
}
export function hedge(x,y,z,w,d,h=.85,flowers=false){
 let m=flowers?'Flowers':'Leaves'
 box(x,y+h*.43,z,w,h*.87,d,'Hedge',null,[.45,.48,.93,1])
 let n=Math.ceil(w/.72),s=w/n
 for(let i=0;i<n;i++){
 let a=x-w/2+s*(i+.5)
 spray(a,y+h*.8,z+.37*d,1.24*s+.32,h*.78,rr(-.5,.5),rr(.2,1.12),m,'#ffffff',1)
 spray(a,y+h*.84,z-.31*d,1.34*s+.32,h*.92,PI+rr(-.4,.4),rr(.05,.9),m,'#f8efde',1)
 spray(a,y+h*.86,z,1.6*s+.4,d*1.76,0,H-.1,m,'#eff4e7',rr(.77,1.04))
 }
}
export function bloom(x,y,z,w,depth=.46){
 box(x,y,z,w,.26,depth,'Hedge')
 for(let i=-w/2+.15;i<w/2+.15;i+=.39){
 for(let s of [-1,1]){
 let a=x+i+rr(-.1,.1),h=rr(.4,.8)
 spray(a,y-.08,z+s*depth*.48,.94,h,s>0?0:PI,rr(.05,.66),'Flowers','#ffffff',rr(.72,1.2))
 spray(a,y+.14,z,.93,.98,s>0?0:PI,rr(.9,1.5),'Flowers','#fffff4',1.1)
 if(rng()<.33)spray(a,y-.29,z+s*depth*.55,.29,rr(.52,.84),s>0?0:PI,.3,'Flowers','#ffffff',.9)
 }
 }
}
export function palm(x,y,z,h=12,rad=3.8){
 let r=.2+h*.006,top=y+h,ex=x+rr(-.5,.5),ez=z+rr(-.4,.4)
 block(x,y+2,z,r*2,4,r*2)
 shadeAt(x,y,z,5,5)
 rod([x,y,z],[ex,top,ez],r*1.2,'Bark',10,true,r*.8,'#d4c5ad')
 for(let i=0;i<Math.ceil(h/.35);i++){
 let t=.34*i/h
 post(x+(ex-x)*t,y+t*h,z+(ez-z)*t,r*(1.26-.39*t),.075,'Bark',8,r*(1.22-.39*t),'#a69282',.84,false)
 }
 post(ex,top-1.15,ez,r*1.38,1.45,'Bark',10,r*1.65,'#938058')
 for(let j=0;j<24;j++){
 let a=j*2.386,dx=sin(a),dz=cos(a),l=rr(.76,1.12)*rad,t=(j%6)/5,stretch=.54+t*.46
 let m=choose(['#e7eece','#f7ee90','#bec589','#85ae75','#ffffff'])
 let last,prev
 for(let i=0;i<=6;i++){
 let s=i/6,R=l*stretch*s,el=l*((1.21-1.16*t)*s-.83*s*s),base=[ex+dx*R,top+el,ez+dz*R],half=l*.155
 let p=plus(base,[dz,0,-dx],-half),q=plus(base,[dz,0,-dx],half)
 if(i){
 quad(last[0],last[1],q,p,'Palm',m,.74+.38*t,[1,1/6,0,(i-1)/6])
 if(i<4&&j%2===0)rod(prev,base,.034,'#8a9455',4,false,.017)
 }
 last=[p,q];prev=base
 }
 }
}
export function shrub(x,y,z,r=.92,h=.86){
 post(x,y,z,.068,h*.88,'Bark',6)
 let c=choose(camcol)
 sphere(x,y+h*.78,z,r*.9,h*.45,r*.86,'Hedge',8,5,c,.82,.065)
 leafy(x,y+h*.8,z,r*2.23,h*1.14,c)
}
export function pot(x,y,z,s=1){
 block(x,y+.4*s,z,1.39*s,.9*s,1.39*s)
 shadeAt(x,y,z,3*s,3*s)
 for(let [a,b,h,k] of [[.59,.65,.14,0],[.56,.69,.36,.14],[.69,.74,.15,.50],[.77,.77,.08,.65],[.71,.68,.086,.73]])post(x,y+k*s,z,a*s,h*s,'Granite',20,b*s)
 post(x,y+.808*s,z,.61*s,.02,'#403128',20)
 for(let i=0;i<7;i++){
 let a=i*2.4
 rod([x+s*.3*cos(a),y+.82*s,z+s*.33*sin(a)],[x-.12*s+cos(a)*.12*s,y+2.15*s,z+s*.12*sin(a)],.092*s,'Bark',6,false,.041*s)
 }
 rod([x-.1*s,y+2*s,z],[x+.1*s,y+3.4*s,z],s*.145,'Bark',9,false,s*.046)
 for(let [i,j] of [[0,0],[1,.42],[-1,-.29],[.22,.22],[-.06,-.12]].entries()){
 let xx=x+j[0]*.44*s,yy=y+(1.72+.44*i)*s,zz=z+j[1]*s,r=(1.16-.14*i)*s
 shrub(xx,yy-.47*s,zz,r,.73*s)
 }
}
export function planter(x,z,w,d,y=0,ht=.52){
 solid(x,y+ht*.5,z,w,ht,d,'Granite','#ded7be')
 box(x,y+ht-.018,z,w+.11,.09,d+.11,'Granite')
 tile(x,y+ht+.03,z,w-.23,d-.23,'#503823')
}
export function lamp(x,y,z,a=0){
 at(x,y,z,a,()=>{
 let m='#21292e'
 post(0,0,0,.094,.36,m,8,.067)
 post(0,.26,0,.056,3.85,m,8,.047)
 box(.36,3.81,0,.83,.071,.063,m)
 rod([0,4,0],[.77,3.79,0],.019,m)
 post(.663,3.5,0,.022,.34,m,8)
 post(.663,3.33,0,.23,.19,m,6,.054)
 post(.663,2.98,0,.115,.35,'Lit',6,.206)
 for(let j=0;j<6;j++){
 let b=j*tau/6;rod([.663+.12*cos(b),2.98,.12*sin(b)],[.663+.2*cos(b),3.33,.2*sin(b)],.013,m,5)
 }
 post(.663,2.93,0,.077,.082,m,6,.131)
 block(0,1.9,0,.14,3.8,.14)
 })
}

