import {clamp,PI,cos,sin} from './core.js'
import {WalkWorld,EYE} from './navigation.js'
import {camera,shadow} from './light.js'

const radius=(x,z)=>Math.hypot(x,z)
const navKeys=['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']
export class Motion {
 constructor(canvas,mark,unfold){
  this.nav=new WalkWorld()
  this.mark=mark
  this.keys=new Set()
  this.contacts=new Map()
  this.vel=[0,0,0]
  this.joy=[0,0]
  this.lift=0
  this.active=true
  this.mode='walk'
  this.yaw=this.pitch=0
  this.ground={x:0,y:0,z:0}
  this.eye=[0,EYE,0]
  this.aim=[0,0,0]
  this.fov=55
  this.distance=120
  this.width=105
  this.bind(canvas,unfold)
 }
 clear(){
  this.keys.clear();this.contacts.clear()
  this.joy=[0,0];this.lift=0;this.vel=[0,0,0]
  document.querySelector('#stick').style.transform=''
 }
 key(code,pressed){
  if(!navKeys.includes(code))return false
  if(pressed&&this.active)this.keys.add(code)
  else this.keys.delete(code)
  return true
 }
 snapshot(){
  const {eye,aim,width,mode,yaw,pitch,ground,distance,fov}=this
  return {eye:[...eye],aim:[...aim],width,mode,yaw,pitch,ground:{...ground},distance,fov}
 }
 restore(state){this.clear();Object.assign(this,state)}
 pose({eye,target,fov,width,mode,shadowCenter},walk=true){
  this.eye=[...eye];this.aim=[...(shadowCenter||target)]
  this.fov=fov;this.width=width;this.mode=mode
  let [x,y,z]=target.map((a,i)=>a-eye[i])
  this.distance=Math.hypot(x,y,z)
  this.yaw=Math.atan2(x,z)
  this.pitch=Math.atan2(y,radius(x,z))
  if(walk&&mode==='walk'){
   let g=this.nav.nearest(eye[0],eye[2],eye[1]-EYE,1.65)
   if(g){this.ground=g;this.eye=[g.x,g.y+EYE,g.z]}
   else this.mode='fly'
  }
 }
 modeTo(kind){
  if(kind===this.mode)return true
  this.clear()
  let [x,y,z]=this.eye
  if(kind==='walk'){
   if(this.mode==='orbit'||y>40||x< -205||x>109||z< -182||z>106){
    let [a,b,c]=this.aim
    if(this.mode==='fly'&&this.pitch<-.165){
     let t=(y-7)/-Math.tan(this.pitch);a=x+sin(this.yaw)*t;c=z+cos(this.yaw)*t;b=7
    }
    if(a< -184||a>80||c< -166||c>80){a=-75;b=4;c=-71.5}
    x=a;y=clamp(b,1,16.5)+EYE;z=c
   }
   const g=this.nav.nearest(x,z,y-EYE,11)
   if(!g)return false
   this.ground=g
   this.eye=[g.x,g.y+EYE,g.z]
   this.fov=62;this.pitch=clamp(this.pitch,-.25,.28)
  }
  if(kind==='orbit'){
   this.distance=186;this.aim=[-58,6.5,-47];this.fov=51;this.pitch=-.663
   this.orbit()
  }
  this.mode=kind;this.changed()
  return true
 }
 orbit(){
  const [a,b,c]=this.aim
  let d=this.distance
  this.pitch=clamp(this.pitch,-1.56,-Math.asin(clamp((39-b)/d,.083,.91)))
  this.eye=[a-sin(this.yaw)*d*cos(this.pitch),b-sin(this.pitch)*d,c-cos(this.yaw)*d*cos(this.pitch)]
 }
 pan(right,fwd){
  const {aim:a,yaw:y}=this
  a[0]=clamp(a[0]-cos(y)*right+sin(y)*fwd,-172,73)
  a[2]=clamp(a[2]+sin(y)*right+cos(y)*fwd,-169,79)
  this.orbit()
 }
 zoom(factor){
  if(this.mode==='orbit'){
   this.distance=clamp(this.distance*factor,43,366)
   this.orbit()
  }else this.fov=clamp(this.fov*factor,25,95)
  this.changed()
 }
 changed(){
  if(this.mode!=='orbit'){
   const [x,y,z]=this.eye,t=clamp(16+y*.31,14,68)
   this.aim=[x+sin(this.yaw)*cos(this.pitch)*t,y+sin(this.pitch)*t,z+cos(this.yaw)*cos(this.pitch)*t]
  }
  this.width=this.mode==='orbit'?Math.min(380,Math.ceil(this.distance/20)*32+28):this.mode==='walk'?99:clamp(Math.ceil(this.eye[1]/10)*32+65,101,400)
  this.mark()
 }
 bind(canvas,unfold){
  const pts=this.contacts
  const pinch=()=>{
   let [p,q]=pts.values()
   return Math.max(9,radius(p.x-q.x,p.y-q.y))
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  canvas.addEventListener('pointerdown',e=>{
   unfold()
   if(!this.active)return
   canvas.setPointerCapture(e.pointerId)
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY})
  })
  const end=e=>pts.delete(e.pointerId)
  for(let ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,end)
  canvas.addEventListener('pointermove',e=>{
   const p=pts.get(e.pointerId)
   if(!this.active||!p)return
   const multi=pts.size===2
   const dist=multi?pinch():0
   let dx=e.clientX-p.x,dy=e.clientY-p.y
   p.x=e.clientX;p.y=e.clientY
   if(multi){
    this.zoom(dist/pinch())
    if(this.mode==='orbit')this.pan(-dx*this.distance*.5/innerHeight,dy*this.distance*.5/innerHeight)
    return
   }
   if(this.mode==='orbit'&&(e.buttons===2||e.shiftKey)){
    this.pan(-dx*this.distance/innerHeight,dy*this.distance/innerHeight)
   }else{
    const s=(e.pointerType==='touch'?.0051:.0036)*this.fov/58
    this.yaw-=dx*s
    this.pitch=clamp(this.pitch-dy*s,-1.559,1.559)
    if(this.mode==='orbit')this.orbit()
   }
   this.changed()
  })
  canvas.addEventListener('wheel',e=>{
   e.preventDefault()
   if(!this.active)return
   this.zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?.034:.0013),-.36,.36)))
  },{passive:false})
  let pad=document.querySelector('#pad'),stick=document.querySelector('#stick')
  const movePad=e=>{
   if(!this.active||!pad.hasPointerCapture(e.pointerId))return
   let b=pad.getBoundingClientRect(),x=e.clientX-b.x-b.width*.5,y=e.clientY-b.y-b.height*.5,r=b.width*.32
   let len=Math.max(radius(x,y),r)
   this.joy=[x/len,-y/len]
   stick.style.transform='translate('+x/len*r+'px,'+y/len*r+'px)'
  }
  pad.onpointerdown=e=>{if(!this.active)return;pad.setPointerCapture(e.pointerId);movePad(e)}
  pad.onpointermove=movePad
  pad.onlostpointercapture=()=>{this.joy=[0,0];stick.style.transform=''}
  for(let b of document.querySelectorAll('#lift button')){
   b.onpointerdown=e=>{if(!this.active)return;b.setPointerCapture(e.pointerId);this.lift=b.dataset.do==='rise'?1:-1}
   b.onlostpointercapture=()=>this.lift=0
  }
  window.addEventListener('blur',()=>this.clear())
 }
 update(dt){
  if(!this.active)return
  let on=(...codes)=>Number(codes.some(c=>this.keys.has(c)))
  let r=on('KeyD','ArrowRight')-on('KeyA','ArrowLeft')+this.joy[0]
  let f=on('KeyW','ArrowUp')-on('KeyS','ArrowDown')+this.joy[1]
  let lift=on('KeyE')-on('KeyQ')+this.lift
  let run=on('ShiftLeft','ShiftRight'),s=Math.max(1,radius(f,r)),velocity=this.vel
  const gain=1-Math.exp(-dt*19)
  const input=[r/s,f/s,lift]
  for(let i=0;i<3;i++){
   velocity[i]+=gain*(input[i]-velocity[i])
   if(Math.abs(velocity[i])<.002)velocity[i]=0
  }
  const [vx,vz,vy]=velocity,y=this.yaw,p=this.pitch
  if(!vx&&!vy&&!vz&&(this.mode!=='walk'||Math.abs(this.eye[1]-this.ground.y-EYE)<.001))return
  if(this.mode==='orbit'){
   const v=dt*this.distance*(run?.76:.315)
   this.pan(vx*v,vz*v)
   if(vy)this.zoom(Math.exp(vy*dt))
   this.changed()
   return
  }
  let fly=this.mode==='fly'
  let travel=(fly?(run?30:8.7):(run?4.9:2.18))*dt
  let front=fly?cos(p)*vz:vz
  let dx=(front*sin(y)-vx*cos(y))*travel,dz=(front*cos(y)+vx*sin(y))*travel
  const eye=this.eye,g=this.ground
  if(fly){
   eye[0]=clamp(eye[0]+dx,-313,201)
   eye[1]=clamp(eye[1]+(sin(p)*vz+vy)*travel,.45,275)
   eye[2]=clamp(eye[2]+dz,-309,203)
  }else{
   if(dx||dz)this.nav.move(g,dx,dz)
   eye[0]=g.x;eye[2]=g.z
   eye[1]+=(g.y+EYE-eye[1])*(1-Math.exp(-17*dt))
  }
  this.changed()
 }
 camera(){
  camera.position.fromArray(this.eye)
  camera.rotation.set(this.pitch,PI+this.yaw,0,'YXZ')
  // At narrow aspect ratios keep the subject in view without an extreme wide-angle.
  const fov=Math.min(96,this.fov+clamp(1.24-camera.aspect,0,.93)*26)
  if(fov!==camera.fov){camera.fov=fov;camera.updateProjectionMatrix()}
  shadow(...this.aim,this.width)
 }
}

