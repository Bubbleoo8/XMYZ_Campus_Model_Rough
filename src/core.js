// All positions and texture periods use metres. +Y up, +X across the pitch, +Z toward the courts.
import * as T from 'three'
export {T}
export const PI=Math.PI, H=PI/2, tau=2*PI, {sin,cos,sqrt,hypot,min,max,floor,abs}=Math
export const storey=3.85, pitchY=9.42, libX=-115, libraryY=12.6, libraryZ=-2.2
export const yardZ=-71.5, gateZ=-98.6, teachingF2=storey+.07, teachingF3=storey*2+.07
export const studentZ=-103.45, westRamp=15.62
let seed=225783
export const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const rr=(a,b)=>a+(b-a)*rng(), choose=a=>a[Math.floor(rng()*a.length)], setSeed=i=>{seed=i}
export const clamp=(x,l=0,h=1)=>min(h,max(l,x))
export const sceneModel=new T.Group()
sceneModel.name='厦门一中 · 文园路'
export const materials={}, texSizes={}, collision=[], floors=[], props=[], aoblocks=[]
const colors=new Map()
function rgb(c){
 if(Array.isArray(c))return c
 if(!colors.has(c))colors.set(c,new T.Color(c).toArray())
 return colors.get(c)
}
export function mat(name,c='#ffffff',map=null,period=null,opt={}){
 let {pbr=false,solid=true,cast=true,ao=true,gloss=false,...args}=opt
 let m=new (pbr?T.MeshStandardMaterial:(gloss?T.MeshPhongMaterial:T.MeshLambertMaterial))({name,color:c,vertexColors:true,...args})
 if(map){m.map=map; map.name=name; map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 if(period)map.wrapS=map.wrapT=T.RepeatWrapping}
 materials[name]=m;texSizes[name]=period
 m.userData={cast,solid,ao}
 return name
}
let x0=0,y0=0,z0=0,ang=0,C=1,S=0
export const pos=(x,y,z)=>[x0+x*C+z*S,y0+y,z0-x*S+z*C]
export const basis=()=>[x0,y0,z0,ang]
export function at(x,y,z,a,fn){
 let old=[x0,y0,z0,ang,C,S]
 ;[x0,y0,z0]=pos(x,y,z);ang+=a;C=cos(ang);S=sin(ang)
 fn()
 ;[x0,y0,z0,ang,C,S]=old
}
export function block(x,y,z,w,h,d,walk=false,ao=false){
 let p=pos(x,y,z), b=[p[0],p[1]-h*.5,p[2],w*.5,p[1]+h*.5,d*.5,C,S]
 b.group=sector;b.walk=walk
 collision.push(b)
 if(ao)aoblocks.push(b)
 if(walk)floors.push(b)
}
let sector=sceneModel,containers=new Map(),cache=new Map()
export const regions=containers
export function section(name,fn){
 let old=sector
 if(!containers.has(name)){
 let group=new T.Group();group.name=name;sceneModel.add(group);containers.set(name,group);cache.set(group,new Map())
 }
 sector=containers.get(name)
 fn()
 sector=old
}
export function addMesh(mesh){sector.add(mesh);return mesh}
export function resetSector(){sector=sceneModel}
const white=[1,1,1]
class Batch{
 constructor(name){this.name=name;this.n=0;this.f=0;this.capacity=0;this.grow(384)}
 grow(size){
 let increase=(arr,n,C=Float32Array)=>{let b=new C(size*n);if(arr)b.set(arr);return b}
 this.capacity=size
 this.p=increase(this.p,3);this.norm=increase(this.norm,3)
 this.uv=increase(this.uv,2);this.col=increase(this.col,3,Uint8Array)
 this.idx=increase(this.idx,4,Uint32Array)
 }
 pt(x,y,z,nx,ny,nz,u,v,c,shade){
 let i=this.n++,j=i*3
 this.p[j]=x0+x*C+z*S;this.p[j+1]=y0+y;this.p[j+2]=z0-x*S+z*C
 this.norm[j]=nx*C+nz*S;this.norm[j+1]=ny;this.norm[j+2]=-nx*S+nz*C
 this.uv[i*2]=u; this.uv[i*2+1]=v
 let mul=shade*255
 this.col[j]=min(255,Math.round(c[0]*mul));this.col[j+1]=min(255,Math.round(c[1]*mul));this.col[j+2]=min(255,Math.round(c[2]*mul))
 }
 face(A,B,D,E,c,U,V,light,offU=0,offV=0,smooth=null){
 const i=this.n
 if(i+4>=this.capacity)this.grow(this.capacity*2)
 let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2]
 let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=sqrt(nx*nx+ny*ny+nz*nz)||1
 nx/=l;ny/=l;nz/=l
 let shade=Array.isArray(light)?light:[light,light,light,light]
 const vtx=(P,k,u,v)=>{let n=smooth?.[k];this.pt(P[0],P[1],P[2],n?n[0]:nx,n?n[1]:ny,n?n[2]:nz,offU+u,offV+v,c,shade[k])}
 vtx(A,0,0,0);vtx(B,1,U,0);vtx(D,2,U,V)
 this.idx[this.f++]=i;this.idx[this.f++]=i+1;this.idx[this.f++]=i+2
 if(E){vtx(E,3,0,V);this.idx[this.f++]=i;this.idx[this.f++]=i+2;this.idx[this.f++]=i+3}
 }
 mesh(){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(this.p.slice(0,this.n*3),3))
 g.setAttribute('normal',new T.BufferAttribute(this.norm.slice(0,this.n*3),3))
 g.setAttribute('color',new T.BufferAttribute(this.col.slice(0,this.n*3),3,true))
 g.setAttribute('uv',new T.BufferAttribute(this.uv.slice(0,this.n*2),2))
 g.setIndex(new T.BufferAttribute(this.n<65535?new Uint16Array(this.idx.subarray(0,this.f)):this.idx.slice(0,this.f),1))
 g.computeBoundingBox();g.computeBoundingSphere()
 const m=materials[this.name],mesh=new T.Mesh(g,m);mesh.name=this.name
 mesh.castShadow=m.userData.cast;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false
 return mesh
 }
}
function fetchBatch(n){
 let map=cache.get(sector)
 if(!map)throw new Error('Assign mesh to a section: '+n)
 if(!map.has(n))map.set(n,new Batch(n))
 return map.get(n)
}
function data(m,c){
 if(typeof m==='number'||m[0]==='#')return [fetchBatch('Paint'),rgb(m),null]
 if(!materials[m])throw new Error('Material missing: '+m)
 return [fetchBatch(m),c?rgb(c):white,texSizes[m]]
}
export function finish(){
 for(let [group,map] of cache){for(let b of map.values()){if(b.n)group.add(b.mesh())}map.clear()}
 cache.clear();sceneModel.updateMatrixWorld(true)
 return sceneModel
}
// bits: front,back,right,left,top,bottom
export function box(x,y,z,w,h,d,m,c=null,level=1,mask=63){
 let [b,col,t]=data(m,c),l=x-w*.5,r=x+w*.5,a=y-h*.5,u=y+h*.5,n=z-d*.5,f=z+d*.5
 let A=[l,a,f],B=[r,a,f],D=[r,u,f],E=[l,u,f],G=[l,a,n],J=[r,a,n],K=[r,u,n],L=[l,u,n]
 let W=t?w/t[0]:1,V=t?h/t[1]:1,Z=t?d/t[0]:1,Y=t?d/t[1]:1,ou=t?l/t[0]:0,ov=t?a/t[1]:0,oz=t?n/t[0]:0
 let lv=typeof level==='number'?level:level[1]
 if(mask&1)b.face(A,B,D,E,col,W,V,level,ou,ov)
 if(mask&2)b.face(J,G,L,K,col,W,V,level,-ou-W,ov)
 if(mask&4)b.face(B,J,K,D,col,Z,V,level,-oz-Z,ov)
 if(mask&8)b.face(G,A,E,L,col,Z,V,level,oz,ov)
 if(mask&16)b.face(E,D,K,L,col,W,Y,lv,ou,t?-f/t[1]:0)
 if(mask&32)b.face(G,J,B,A,col,W,Y,lv*.88,ou,t?n/t[1]:0)
}
export function solid(x,y,z,w,h,d,m,c=null,level=1,walk=false){
 box(x,y,z,w,h,d,m,c,level);block(x,y,z,w,h,d,walk,(h>=2.5&&w>3&&d>2))
}
export function slab(x,top,z,w,d,h,m,c=null,level=1){
 solid(x,top-h/2,z,w,h,d,m,c,level,true)
}
export function quad(A,B,D,E,m,c=null,shade=1,uv=null,smooth=null){
 let [b,col,t]=data(m,c)
 let dist=(P,Q)=>hypot(P[0]-Q[0],P[1]-Q[1],P[2]-Q[2])
 let U=uv?uv[0]:(t?dist(B,A)/t[0]:1),V=uv?uv[1]:(t?dist(E||D,A)/t[1]:1)
 b.face(A,B,D,E,col,U,V,shade,uv?.[2]||0,uv?.[3]||0,smooth)
}
export function panel(x,y,z,w,h,m,c=null,shade=1,uv){
 let a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2
 quad([a,l,z],[b,l,z],[b,t,z],[a,t,z],m,c,shade,uv)
}
export function tile(x,y,z,w,d,m,c=null,shade=1,uv){
 let l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2
 quad([l,y,b],[r,y,b],[r,y,a],[l,y,a],m,c,shade,uv)
}
export const plus=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k,p[2]+q[2]*k]
export const sub=(p,q)=>plus(p,q,-1)
export const unit=p=>{let l=hypot(...p)||1;return p.map(x=>x/l)}
export const cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
export function rod(A,B,r,m,n=7,cap=false,r2=r,c=null,shade=1){
 const vec=sub(B,A),h=hypot(...vec);if(h<.000001)return
 const dir=unit(vec),s=unit(cross(dir,abs(dir[1])<.96?[0,1,0]:[1,0,0])),v=cross(dir,s)
 let [batch,col,t]=data(m,c), norm=s,P=plus(A,s,r),Q=plus(B,s,r2)
 for(let i=1;i<=n;i++){
 let a=i*tau/n,co=cos(a),si=sin(a),nn=[s[0]*co+v[0]*si,s[1]*co+v[1]*si,s[2]*co+v[2]*si]
 let p=plus(A,nn,r),q=plus(B,nn,r2)
 batch.face(P,p,q,Q,col,t?tau*r/(n*t[0]):1/n,t?h/t[1]:1,shade,t?tau*r*(i-1)/(n*t[0]):(i-1)/n,0,[norm,nn,nn,norm])
 if(cap){batch.face(A,p,P,null,col,1,1,shade);batch.face(B,Q,q,null,col,1,1,shade)}
 norm=nn;P=p;Q=q
 }
}
export function post(x,y,z,r,h,m,n=10,r2=r,c=null,shade=1,cap=true){
 rod([x,y,z],[x,y+h,z],r,m,n,cap,r2,c,shade)
}
export function sphere(x,y,z,w,h,d,m,n=8,steps=5,c=null,lv=1,irregularity=0){
 let [batch,col,t]=data(m,c),last=[]
 for(let j=0;j<=steps;j++){
 let b=PI*(j/steps-.5), row=[]
 for(let i=0;i<=n;i++){
 let a=tau*i/n, N=[sin(a)*cos(b),sin(b),cos(a)*cos(b)],k=irregularity&&j>0&&j<steps?1+rr(-irregularity,irregularity):1
 if(i==n)row.push(row[0])
 else row.push([[x+N[0]*w*k,y+N[1]*h*k,z+N[2]*d*k],unit([N[0]/w,N[1]/h,N[2]/d])])
 if(i>0&&j>0){
 let corners=[last[i-1],last[i],row[i],row[i-1]],sh=lv*(.70+.30*j/steps)
 batch.face(corners[0][0],corners[1][0],corners[2][0],corners[3][0],col,1/n,1/steps,sh,(i-1)/n,(j-1)/steps,corners.map(p=>p[1]))
 }
 }
 last=row
 }
}
export function disc(x,y,z,r,m,n=44,c=null){
 for(let i=0;i<n;i++){
 let a=tau*i/n,b=tau*(i+1)/n
 quad([x,y,z],[x+r*cos(a),y+r*sin(a),z],[x+r*cos(b),y+r*sin(b),z],null,m,c)
 }
}
export function loop(x,y,z,r,t,m,n=40){
 for(let i=0;i<n;i++){
 let a=tau*i/n,b=tau*(i+1)/n
 let pt=(a,k)=>[x+k*cos(a),y+k*sin(a),z]
 quad(pt(a,r-t),pt(a,r),pt(b,r),pt(b,r-t),m)
 }
}
export function stripe(A,B,w,m,c=null){
 let dir=unit(sub(B,A)),s=[dir[2]*w*.5,0,-dir[0]*w*.5]
 quad(plus(A,s,-1),plus(B,s,-1),plus(B,s),plus(A,s),m,c)
}
export function ringGround(cx,y,cz,r,w,m,lo=0,hi=tau,n=96,col=null){
 for(let i=0;i<n;i++){
 let a=lo+(hi-lo)*i/n,b=lo+(hi-lo)*(i+1)/n,pt=(a,k)=>[cx+k*cos(a),y,cz+k*sin(a)]
 quad(pt(a,r-w/2),pt(b,r-w/2),pt(b,r+w/2),pt(a,r+w/2),m,col)
 }
}
export function shadeAt(x,y,z,w,d,opacity=1){
 tile(x,y+.016,z,w,d,'Contact',null,opacity)
}
export function stairs(x,y,z,w,length,h,steps,m='Granite',hand=true){
 // up +Z
 const dz=length/steps,dy=h/steps
 for(let i=0;i<steps;i++){
 let yp=y+(i+1)*dy,zz=z+(i+.5)*dz
 slab(x,yp,zz,w,dz+.001,dy+.16,m,null,.94)
 box(x,yp-.024,zz-dz*.5-.012,w+.014,.046,.041,'#d7d6cb',null,.93,31)
 }
 if(hand)for(let sign of [-1,1]){
 let xx=x+sign*(w/2-.09)
 for(let k of [.66,1.03])rod([xx,y+k,z],[xx,y+h+k,z+length],.038,'Alu',8)
 let n=Math.ceil(length/2)
 for(let i=0;i<=n;i++)post(xx,y+i/n*h,z+length*i/n,.045,1.045,'Alu',8)
 for(let i=0;i<steps;i++)block(xx,y+(i+.5)*dy+.46,z+(i+.5)*dz,.15,.92,dz)
 }
}

