import {T,regions} from './core.js'
import {createCampusLite} from './model-lite.js'
import {init,resize,camera,shadow,setTime,setQuality,render} from './light.js'

const canvas=document.querySelector('#world')
const crest=document.querySelector('#standardCrest')
const start=document.querySelector('#start')
const hint=document.querySelector('#hint')
const flightButton=document.querySelector('#flight')
const flightControls=document.querySelector('#flightControls')
const initial={eye:[-60,125,-302],target:[-60,6,-35],fov:51}
let target=new T.Vector3(...initial.target)
let radius=0,overviewRadius=0,theta=0,phi=0
const flight={active:false,yaw:0,pitch:0,fov:51,keys:new Set(),joyX:0,joyY:0,lift:0}
let flightFrame=0,flightTime=0
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
function loadPose(){
 const v=new T.Vector3(...initial.eye).sub(target)
 radius=v.length();overviewRadius=radius;theta=Math.atan2(v.x,v.z);phi=Math.acos(clamp(v.y/radius,-1,1))
}
function overviewFov(){
 const base=initial.fov+clamp(1.24-camera.aspect,0,.93)*26
 if(camera.aspect>=1)return base
 const horizontal=2*Math.atan(180/overviewRadius)
 const vertical=2*Math.atan(Math.tan(horizontal*.5)/camera.aspect)*180/Math.PI
 return Math.min(119,Math.max(base,vertical))
}
function applyPose(){
 if(flight.active){applyFlightPose();return}
 camera.position.set(target.x+radius*Math.sin(phi)*Math.sin(theta),target.y+radius*Math.cos(phi),target.z+radius*Math.sin(phi)*Math.cos(theta))
 camera.fov=overviewFov()
 camera.updateProjectionMatrix();camera.lookAt(target)
 shadow(target.x,target.y,target.z,322);render(0)
}
function reset(){
 flight.active=false;flight.keys.clear();flight.joyX=flight.joyY=flight.lift=0
 flightControls.hidden=true;flightButton.textContent='自由飞行';flightButton.setAttribute('aria-pressed','false')
 hint.textContent='拖动旋转 · 滚轮或双指缩放 · 按 R 重置'
 target.set(...initial.target);loadPose();applyPose()
}
function flightDirection(){return new T.Vector3(Math.sin(flight.yaw)*Math.cos(flight.pitch),Math.sin(flight.pitch),Math.cos(flight.yaw)*Math.cos(flight.pitch))}
function applyFlightPose(){
 camera.fov=flight.fov;camera.updateProjectionMatrix()
 camera.lookAt(camera.position.clone().add(flightDirection()))
 shadow(camera.position.x,camera.position.y,camera.position.z,250);render(0)
}
function hasMovement(){return flight.keys.size>0||Math.abs(flight.joyX)>.04||Math.abs(flight.joyY)>.04||flight.lift!==0}
function moveFrame(now){
 flightFrame=0
 if(!flight.active||!hasMovement()){flightTime=0;return}
 const dt=flightTime?Math.min(.05,(now-flightTime)/1000):0;flightTime=now
 const keys=flight.keys,has=(...codes)=>codes.some(code=>keys.has(code))
 const forward=(has('w','arrowup')?1:0)-(has('s','arrowdown')?1:0)-flight.joyY
 const side=(has('d','arrowright')?1:0)-(has('a','arrowleft')?1:0)+flight.joyX
 const vertical=(has('e',' ') ? 1:0)-(has('q')?1:0)+flight.lift
 const direction=flightDirection(),right=new T.Vector3(Math.cos(flight.yaw),0,-Math.sin(flight.yaw))
 const movement=direction.multiplyScalar(forward).addScaledVector(right,side).add(new T.Vector3(0,vertical,0))
 if(movement.lengthSq()>1)movement.normalize()
 const speed=has('shift')?72:30
 camera.position.addScaledVector(movement,speed*dt)
 camera.position.x=clamp(camera.position.x,-300,210);camera.position.y=clamp(camera.position.y,2,280);camera.position.z=clamp(camera.position.z,-250,190)
 applyFlightPose();flightFrame=requestAnimationFrame(moveFrame)
}
function startMoveLoop(){if(flight.active&&!flightFrame){flightTime=performance.now();flightFrame=requestAnimationFrame(moveFrame)}}
function toggleFlight(){
 if(flight.active){reset();return}
 camera.updateMatrixWorld();const direction=camera.getWorldDirection(new T.Vector3())
 flight.active=true;flight.yaw=Math.atan2(direction.x,direction.z);flight.pitch=Math.asin(clamp(direction.y,-1,1));flight.fov=camera.fov
 flightButton.textContent='返回鸟瞰';flightButton.setAttribute('aria-pressed','true');flightControls.hidden=false
 hint.textContent=window.innerWidth<700?'摇杆移动 · 右侧升降 · 拖动转向':'拖动转向 · WASD 移动 · Q/E 升降 · Shift 加速'
 applyFlightPose()
}
function frame(){
 const ratio=Math.min(window.devicePixelRatio||1,1.45)
 resize(window.innerWidth,window.innerHeight,ratio);applyPose()
}
function pan(dx,dy){
 camera.updateMatrixWorld()
 const right=new T.Vector3(1,0,0).applyQuaternion(camera.quaternion)
 const up=new T.Vector3(0,1,0).applyQuaternion(camera.quaternion)
 const scale=radius*.00135
 target.addScaledVector(right,-dx*scale).addScaledVector(up,dy*scale)
}
const points=new Map()
let lastCenter=null,lastSpan=0,lastSingle=null,lastPan=false
function pointerDown(event){
 canvas.setPointerCapture(event.pointerId)
 points.set(event.pointerId,{x:event.clientX,y:event.clientY})
 lastSingle={x:event.clientX,y:event.clientY};lastPan=event.button===2||event.shiftKey
 const all=[...points.values()]
 if(all.length>1){lastCenter=center(all);lastSpan=span(all)}
}
function center(all){return{x:all.reduce((a,p)=>a+p.x,0)/all.length,y:all.reduce((a,p)=>a+p.y,0)/all.length}}
function span(all){
 if(all.length<2)return 0
 let d=0,n=0
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){d+=Math.hypot(all[i].x-all[j].x,all[i].y-all[j].y);n++}
 return d/n
}
function pointerMove(event){
 if(!points.has(event.pointerId))return
 const old=points.get(event.pointerId),dx=event.clientX-old.x,dy=event.clientY-old.y
 points.set(event.pointerId,{x:event.clientX,y:event.clientY})
 const all=[...points.values()]
 if(flight.active){
  if(all.length===1){flight.yaw-=dx*.0042;flight.pitch=clamp(flight.pitch-dy*.0042,-1.48,1.48)}
  else{
   const d=span(all)
   if(lastSpan>0&&d>0)flight.fov=clamp(flight.fov*lastSpan/d,28,88)
   lastSpan=d
  }
  applyFlightPose();lastCenter=all.length>1?center(all):null
  return
 }
 if(all.length===1){
  if(lastPan)pan(dx,dy)
  else{theta-=dx*.0052;phi=clamp(phi+dy*.0047,.26,1.48)}
 }else{
  const c=center(all),d=span(all)
  if(lastCenter)pan(c.x-lastCenter.x,c.y-lastCenter.y)
  if(lastSpan>0&&d>0)radius=clamp(radius*lastSpan/d,110,720)
  lastCenter=c;lastSpan=d
 }
 lastSingle={x:event.clientX,y:event.clientY};applyPose()
}
function pointerUp(event){
 points.delete(event.pointerId)
 const all=[...points.values()]
 lastSingle=all[0]||null
 lastCenter=all.length>1?center(all):null;lastSpan=all.length>1?span(all):0
}
function zoom(delta){
 if(flight.active)flight.fov=clamp(flight.fov*Math.exp(delta*.001),28,88)
 else radius=clamp(radius*Math.exp(delta*.001),110,720)
 applyPose()
}
function updateJoystick(event){
 const area=document.querySelector('#stickArea'),knob=document.querySelector('#stickKnob'),rect=area.getBoundingClientRect()
 const max=(rect.width-knob.offsetWidth)*.5,cx=rect.left+rect.width*.5,cy=rect.top+rect.height*.5
 const dx=clamp(event.clientX-cx,-max,max),dy=clamp(event.clientY-cy,-max,max)
 flight.joyX=dx/max;flight.joyY=dy/max;knob.style.transform=`translate(${dx}px,${dy}px)`
}
function clearJoystick(){flight.joyX=flight.joyY=0;document.querySelector('#stickKnob').style.transform=''}
async function boot(){
 try{
  await crest.decode();window.standardCrest=crest
  createCampusLite()
  window.__liteRegionNames=[...regions.keys()]
  init(canvas);setTime(0,true);setQuality(0)
  loadPose();frame()
  window.__litePose=()=>({mode:flight.active?'flight':'orbit',eye:camera.position.toArray(),target:target.toArray(),fov:camera.fov,aspect:camera.aspect})
  window.addEventListener('resize',frame,{passive:true})
  canvas.addEventListener('pointerdown',pointerDown)
  canvas.addEventListener('pointermove',pointerMove)
  canvas.addEventListener('pointerup',pointerUp)
  canvas.addEventListener('pointercancel',pointerUp)
  canvas.addEventListener('contextmenu',event=>event.preventDefault())
  canvas.addEventListener('wheel',event=>{event.preventDefault();zoom(event.deltaY)},{passive:false})
  document.querySelector('#reset').addEventListener('click',reset)
  flightButton.addEventListener('click',toggleFlight)
  const stickArea=document.querySelector('#stickArea')
  stickArea.addEventListener('pointerdown',event=>{event.preventDefault();stickArea.setPointerCapture(event.pointerId);updateJoystick(event);startMoveLoop()})
  stickArea.addEventListener('pointermove',event=>{if(stickArea.hasPointerCapture(event.pointerId)){updateJoystick(event);startMoveLoop()}})
  for(const name of ['pointerup','pointercancel','lostpointercapture'])stickArea.addEventListener(name,clearJoystick)
  for(const [id,value] of [['#liftUp',1],['#liftDown',-1]]){
   const button=document.querySelector(id)
   button.addEventListener('pointerdown',event=>{event.preventDefault();button.setPointerCapture(event.pointerId);flight.lift=value;startMoveLoop()})
   for(const name of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(name,()=>{flight.lift=0})
  }
  document.querySelector('#full').addEventListener('click',async()=>{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen?.()
  })
  document.addEventListener('keydown',event=>{
   const key=event.key.toLowerCase()
   if(key==='r'){reset();return}
   if(key==='f'){toggleFlight();return}
   if(flight.active&&['w','a','s','d','q','e',' ','shift','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){
    event.preventDefault();flight.keys.add(key);startMoveLoop()
   }
  })
  document.addEventListener('keyup',event=>flight.keys.delete(event.key.toLowerCase()))
  window.addEventListener('blur',()=>{flight.keys.clear();clearJoystick();flight.lift=0})
  window.__liteState=()=>({mode:flight.active?'flight':'orbit',eye:camera.position.toArray(),target:target.toArray()})
  start.hidden=true;window.ready=true
 }catch(error){
  document.querySelector('#loadingText').textContent='加载失败，请刷新页面重试'
  console.error(error)
 }
}
boot()
