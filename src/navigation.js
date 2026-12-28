import {T,collision,clamp} from './core.js'

// A floor and obstacle index, shared by keyboard, touch, and route checks.
// Each oriented rectangular footprint has its own vertical interval, allowing
// the pitch, dining hall, covered path and overhead walkways to overlap in plan.
const CELL=5.5,UP=.242,DOWN=.47,R=.155,HEAD=1.736
export const EYE=1.63
const binID=(i,j)=>i*2048+j
const empty=[]
export function nearBox(b,x,z,r=0){
 const dx=x-b[0],dz=z-b[2]
 const lx=Math.abs(dx*b[6]-dz*b[7])-b[3],lz=Math.abs(dx*b[7]+dz*b[6])-b[5]
 if(lx<=0&&lz<=0)return true
 if(lx>r||lz>r||!r)return false
 return Math.max(0,lx)**2+Math.max(0,lz)**2<r*r
}
export class WalkWorld{
 constructor(){
 this.grid=new Map()
 for(let b of collision){
 const [x,y,z,w,t,d,c,s]=b
 const dx=Math.abs(c)*w+Math.abs(s)*d+.6,dz=Math.abs(c)*d+Math.abs(s)*w+.6
 for(let i=Math.floor((x-dx)/CELL);i<=Math.floor((x+dx)/CELL);i++){
 for(let j=Math.floor((z-dz)/CELL);j<=Math.floor((z+dz)/CELL);j++){
 const id=binID(i,j)
 if(!this.grid.has(id))this.grid.set(id,[])
 this.grid.get(id).push(b)
 }
 }
 }
 }
 candidates(x,z){return this.grid.get(binID(Math.floor(x/CELL),Math.floor(z/CELL)))||empty}
 hit(x,z,y,r=R){
 for(let b of this.candidates(x,z)){
 if(b[1]>=y+HEAD||b[4]<=y+.047||!b.group.visible)continue
 // Allow a foot to hang over the lip of the next tread.
 if(b.walk&&b[4]<=y+UP+.125)continue
 if(nearBox(b,x,z,r))return b
 }
 return null
 }
 floor(x,z,up){
 let y=up>=-.015?.012:-Infinity
 for(let b of this.candidates(x,z)){
 if(b.walk&&b[4]<=up&&b[4]>y&&b.group.visible&&nearBox(b,x,z,.005))y=b[4]
 }
 return y
 }
 nearest(x,z,feet=0,radius=7,drop=false){
 const seek=(xx,zz)=>{
 let levels=[.012]
 for(let b of this.candidates(xx,zz)){
 if(b.walk&&b.group.visible&&nearBox(b,xx,zz,.002))levels.push(b[4])
 }
 let best=-Infinity,dist=Infinity
 for(let y of levels){
 if(drop&&y>feet+UP)continue
 if(Math.abs(y-feet)>dist||this.hit(xx,zz,y))continue
 best=y;dist=Math.abs(y-feet)
 }
 if(!Number.isFinite(best))return
 return {x:xx,z:zz,y:best,cost:Math.hypot(xx-x,zz-z)+dist*.92}
 }
 let best=seek(x,z)
 if(best&&(drop||best.cost<.32))return best
 for(let k=.18;k<=radius;k+=k<2?.186:.36){
 if(best&&best.cost<k)break
 let n=Math.ceil(5.7*k/.23)
 for(let i=0;i<n;i++){
 const a=2*Math.PI*i/n,p=seek(x+k*Math.cos(a),z+k*Math.sin(a))
 if(p&&p.cost<(best?.cost??Infinity))best=p
 }
 }
 return best
 }
 attempt(p,x,z){
 if(x< -205||x>109||z< -182||z>106)return false
 let h=this.floor(x,z,p.y+UP)
 if(h<p.y-DOWN||this.hit(x,z,h))return false
 p.x=x;p.z=z;p.y=h;return true
 }
 move(p,x,z){
 const steps=Math.max(1,Math.ceil(Math.hypot(x,z)/.058))
 let moved=false
 for(let i=0;i<steps;i++){
 let dx=x/steps,dz=z/steps
 let xx=p.x+dx,zz=p.z+dz
 if(this.attempt(p,xx,zz)){moved=true;continue}
 if(!dx||!dz)continue
 const slide=Math.abs(dx)>Math.abs(dz)?
 this.attempt(p,xx,p.z)||this.attempt(p,p.x,zz):
 this.attempt(p,p.x,zz)||this.attempt(p,xx,p.z)
 moved=moved||slide
 }
 return moved
 }
 debug(p,dx=0,dz=0){
 let x=p.x+dx,z=p.z+dz,h=this.floor(x,z,p.y+UP),hit=this.hit(x,z,h)
 return {from:[p.x,p.y,p.z].map(n=>+n.toFixed(3)),h,hit:hit?[hit.group.name,...hit.map(v=>+v.toFixed(3)),hit.walk]:'drop'}
 }
}
