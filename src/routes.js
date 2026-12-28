import {PI,H,cos,sin,at,box,solid,slab,block,post,rod,quad,tile,stairs,storey as F} from './core.js'
import {white,steel,railing,windowAt} from './parts.js'

// Coordinates of a flight are local. The open end faces +Z, each full storey returns to its origin.
export function returnStair(base,count,step=F,wall='Porcelain',rail=true){
 for(let level=0;level<count;level++){
 const y=base+step*level,h=step/2
 at(-1.224,y,0,PI,()=>stairs(0,0,0,2.307,3.71,h,12,'Granite',true))
 at(1.224,y+h,-3.71,0,()=>stairs(0,0,0,2.307,3.71,h,12,'Granite',true))
 slab(0,y+h,-4.811,4.963,2.207,.216,'Ceramic','#c59176')
 for(let i of [-1,1]){
 rod([.113*i,y+h+.986,-3.71],[.113*i,y+h+i*h+.986,0],.043,steel)
 for(let j=0;j<12;j++)post(.113*i,y+h+i*h*j/12,-3.71+3.71*j/12,.018,1.054,steel,5)
 }
 if(rail&&level===count-1)railing(-1.226,y+step,-.043,2.33,1.051,.64,4,1,level===count-1)
 post(0,y+3.471,-4.875,.211,.072,'Daylight',14)
 }
 const ht=count*step
 for(let sign of [-1,1]){
 solid(sign*2.51,base+ht/2,-2.958,.168,ht,5.929,wall)
 box(sign*2.421,base+ht*.5,-2.934,.014,ht,5.85,'#e5ddd0')
 }
 solid(0,base+ht/2,-6.006,5.18,ht,.186,wall)
 for(let level=0;level<count;level++)windowAt(0,base+2.618+level*step,-5.89,4.145,1.842,7,1,2)
}
// Walkable grade. Each thin slice contributes to collision, the visible surface is a continuous plane.
export function ramp(z1,z2,y1,y2,w,mat='Granite',tint=null){
 const l=z2-z1,n=Math.ceil(l/.175)
 quad([-w/2,y1,z1],[-w/2,y2,z2],[w/2,y2,z2],[w/2,y1,z1],mat,tint)
 for(let s of [-1,1]){
 const x=s*w*.5
 const pts=[[x,-.115,z1],[x,-.115,z2],[x,y2,z2],[x,y1,z1]]
 quad(...(s>0?pts.reverse():pts),'Granite')
 }
 for(let k=0;k<n;k++){
 const t=(k+.5)/n,y=y1+t*(y2-y1)
 block(0,y-.095,z1+t*l,w,.19,l/n+.003,true)
 }
}
export function bridgeRail(w,y=0,height=.806,material=white){
 solid(0,y+.5*height,0,w,height,.189,material)
 box(0,y+height,.015,w+.012,.048,.236,'#e0ded6')
 railing(0,y+height,0,w,.41,1.79,2,1,true)
}
export function overpass(x,z1,z2,y,w,mat=white,rails=true){
 let d=z2-z1,mid=(z1+z2)*.5
 slab(x,y,mid,w,d,.269,mat)
 tile(x,y+.006,mid,w-.27,d,'Ceramic','#d0ae91')
 if(rails)for(let s of [-1,1])at(x+s*(w-.21)*.5,y,mid,H,()=>bridgeRail(d,0,.736,mat))
}

