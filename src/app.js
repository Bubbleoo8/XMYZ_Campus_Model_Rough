import {createCampus} from './model.js'
import {lighting,camera,renderer,resize,init,time,setTime,setQuality,render} from './light.js'
import {byId,places} from './places.js'
import {walks,trace} from './walks.js'
import {shot,runtime} from './film.js'
import {setLayout,layout,eventNames} from './layout.js'
import {clamp} from './core.js'
import {Motion} from './motion.js'
import {floorPose,floorOf} from './floors.js'
import {mountIcons,icon} from './icons.js'
import {el,coarse,stamp,showTime,menu,openPanel,closePanel,comparison,markHere,displayLocation} from './panels.js'

const canvas=el('world'),pop=el('popover'),panel=el('panel'),comp=el('comparison')
let motion,quality=coarse?1:2,place=byId.court,changed=true,player=null,elapsed=0,last=0
let messageTimer,hidden=false,anim=0,stopped=false
const speeds=[.5,1,1.5,2]
function flash(message){
 const toast=el('toast')
 toast.textContent=message;toast.classList.add('live')
 clearTimeout(messageTimer);messageTimer=setTimeout(()=>toast.classList.remove('live'),2350)
}
function allow(){
 motion.active=!player&&panel.hidden&&!comp.classList.contains('big')
 if(!motion.active)motion.clear()
}
function hideComp(){
 comp.hidden=true;comp.classList.remove('big');allow()
}
function dismiss(){
 closePanel();pop.hidden=true;allow()
}
function setUI(visible){
 hidden=!visible;el('hud').hidden=hidden
 el('showui').hidden=visible
 if(hidden){dismiss();hideComp()}
}
function refresh(){
 displayLocation(place,motion.mode)
 showTime(time,layout)
 markHere(motion)
 changed=true
}
function resolution(){
 const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1)
 const size=(coarse?[.68,1.18,2.28]:[1.25,2.2,4.7])[quality]
 const r=Math.min(devicePixelRatio,Math.sqrt(1e6*size/(w*h)),coarse?2:1.65,8192/w,8192/h)
 setQuality(quality);resize(w,h,r);changed=true
}
function environment(light,event){
 if(time===light&&layout===event)return
 setLayout(event);setTime(light);showTime(light,event);changed=true
}
function goto(p,reset=false){
 if(!p)return
 if(player)endTour()
 dismiss();hideComp()
 motion.clear();place=p
 if(!reset)environment(p.light,p.layout)
 motion.pose(p)
 el('location').classList.remove('moved')
 refresh()
}
function useMode(kind){
 if(player)endTour(true)
 if(motion.mode===kind)return
 if(!motion.modeTo(kind)){flash('此处无法落地，请移动到开阔处再试');return}
 displayLocation(place,kind)
 if(coarse)flash({fly:'右侧箭头升降，左侧摇杆移动',walk:'拖动摇杆行走，滑动画面环顾',orbit:'单指旋转，双指缩放平移'}[kind])
}
function beginTour(name){
 const film=name==='film',walk=walks.find(w=>w.id===name)
 if(!film&&!walk)return
 if(player)endTour()
 dismiss();hideComp()
 const prev={light:time,layout,pose:motion.snapshot(),place}
 motion.clear()
 let path=null
 if(!film){
  environment(time,0)
  try{path=trace(motion.nav,walk.points)}
  catch(e){
   environment(prev.light,prev.layout);flash('暂时不能走这条路线');console.warn(e);return
  }
 }
 player={prev,film,walk,path,paused:false,speed:1,pos:0,dur:film?runtime:path.length/1.64}
 allow()
 el('hud').classList.add('playing')
 el('player').hidden=false
 playerIcons();playFrame()
}
function playerIcons(){
 const b=el('player').querySelector('.primary')
 b.innerHTML=icon(player.paused?'play':'pause')
 b.setAttribute('aria-label',player.paused?'继续':'暂停')
 el('speed').textContent=speeds[player.speed]+'×'
}
function playFrame(){
 const {pos,dur,film,path,walk}=player
 let p
 if(film){
  p=shot(pos)
  if(player.cut!==p.index){
   player.cut=p.index;el('playtitle').textContent=p.title
   environment(p.light,p.layout)
  }
  el('curtain').style.opacity=player.paused?0:1-clamp(p.fade)
 }else{
  p={...path.view(path.length*pos/dur),fov:66,width:90,mode:'walk'}
  if(!player.named){el('playtitle').textContent=walk.title;player.named=true}
 }
 motion.pose(p,false)
 let value=Math.floor(pos/dur*10000)
 el('seek').value=value
 el('seek').style.setProperty('--progress',value/100+'%')
 let txt=stamp(pos)+' / '+stamp(dur)
 if(el('elapsed').textContent!==txt)el('elapsed').textContent=txt
 changed=true
}
function endTour(take=false){
 if(!player)return
 const {prev,walk,film,pos}=player
 player=null;el('hud').classList.remove('playing')
 el('player').hidden=true;el('curtain').style.opacity='0'
 if(take){
  place=film?byId[shot(pos).id]:byId[walk.place]
  motion.mode='fly'
  if(!film)motion.modeTo('walk')
  else if(motion.eye[1]<30){
   let [x,y,z]=motion.eye
   const found=motion.nav.nearest(x,z,y-1.63,1.25)
   if(found&&found.cost<1.8)motion.modeTo('walk')
  }
  el('location').classList.add('moved')
 }else{
  environment(prev.light,prev.layout);motion.restore(prev.pose);place=prev.place
 }
 motion.clear();allow();refresh();setUI(true)
}
function flipPause(){
 if(!player)return
 if(player.pos>=player.dur)player.pos=0
 player.paused=!player.paused
 playerIcons();playFrame()
}
function changeEvent(index){
 environment(time,index)
 if(motion.mode==='walk'&&motion.nav.hit(motion.ground.x,motion.ground.z,motion.ground.y)){
  if(!motion.modeTo('fly')||!motion.modeTo('walk'))goto(byId.court,true)
  displayLocation(place,motion.mode)
 }
 flash('校园布置 · '+eventNames[index])
}
async function savePhoto(){
 try{
  motion.camera();render(player?.pos||elapsed)
  const b=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!b)throw new Error('empty frame')
  const a=document.createElement('a')
  a.download='厦门一中 · '+place.title+' · '+lighting[time].name+'.png'
  a.href=URL.createObjectURL(b);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  flash('已拍照 · '+canvas.width+' × '+canvas.height)
 }catch{flash('浏览器未能保存画面')}
}
async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{flash('此浏览器暂不支持全屏')}
}
function esc(){
 if(!panel.hidden||!pop.hidden){dismiss();return}
 if(!comp.hidden){hideComp();return}
 if(hidden){setUI(true);return}
 if(player){endTour();return}
}
function act(action){
 if(!action)return
 if(action==='esc'){esc();return}
 if(action==='options'||action==='state'){
  hideComp();menu(action,quality,layout,!!player);return
 }
 pop.hidden=true
 if(action==='close'){dismiss();return}
 if(action==='pause'){flipPause();return}
 if(action==='stop'||action==='take'){endTour(action==='take');return}
 if(action==='speed'&&player){player.speed=(player.speed+1)%speeds.length;playerIcons();return}
 if(action==='hide'||action==='show'){setUI(hidden);return}
 if(action==='full'){fullscreen();return}
 if(action==='photo'){savePhoto();return}
 if(action==='enlarge'){comp.classList.toggle('big');allow();return}
 if(action==='compare'){
  if(comp.hidden&&el('location').classList.contains('moved'))goto(place,true)
  comparison(place)
  if(comp.hidden)hideComp()
  return
 }
 if(['places','map','help','tours','floors'].includes(action)){
  if(!panel.hidden&&panel.classList.contains(action)){dismiss();return}
  if(player&&!player.paused)flipPause()
  hideComp();setUI(true);openPanel(action,place,motion);allow();return
 }
 if(action==='home')goto(byId.court)
 if(action==='reset')goto(place,true)
 if(action==='next'||action==='prev')goto(places[(Math.max(0,places.indexOf(place))+(action==='prev'?-1:1)+places.length)%places.length])
}
const keys={KeyP:'places',KeyM:'map',KeyL:'floors',KeyT:'tours',KeyR:'reset',KeyH:'hide',KeyF:'full',KeyK:'photo',Slash:'help',Escape:'esc',BracketLeft:'prev',BracketRight:'next',Space:'pause'}
function bind(){
 document.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-do]')
  if(!b){if(!pop.contains(e.target))pop.hidden=true;return}
  const d=b.dataset
  if(d.do){act(d.do);return}
  pop.hidden=true
  if(d.place)goto(byId[d.place])
  if(d.floor)goto(floorPose(d.floor,time,layout))
  if(d.mode)useMode(d.mode)
  if(d.tour)beginTour(d.tour)
  if(d.light)environment(+d.light,layout)
  if(d.event)changeEvent(+d.event)
  if(d.quality){quality=+d.quality;resolution();flash(['流畅','均衡','精细'][quality]+'画质')}
 })
 el('seek').oninput=e=>{if(!player)return;player.pos=player.dur*e.currentTarget.value/10000;playFrame()}
 document.addEventListener('keydown',e=>{
  if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return
  const code=e.code,action=keys[code]
  if(code==='Escape'){e.preventDefault();if(!e.repeat)esc();return}
  if(e.target.type==='search')return
  if(code==='Tab'&&!panel.hidden){
   let list=panel.querySelectorAll('button,input,a')
   let first=list[0],last=list[list.length-1]
   if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
   if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
   return
  }
  if(!panel.hidden&&!['places','map','tours','help','floors'].includes(action))return
  if(e.target.type==='range'&&code.startsWith('Arrow'))return
  if(action){
   if(action==='pause'&&!player)return
   e.preventDefault();if(!e.repeat)act(action);return
  }
  if(['Digit1','Digit2','Digit3'].includes(code)){
   useMode(['walk','fly','orbit'][Number(e.key)-1]||['walk','fly','orbit'][+code.slice(-1)-1]);return
  }
  if(player&&/^(Key[WASDQE]|Arrow)/.test(code))endTour(true)
  if(motion.key(code,true))e.preventDefault()
 })
 window.addEventListener('keyup',e=>motion.key(e.code,false))
 window.addEventListener('resize',resolution)
 document.addEventListener('visibilitychange',()=>{
  last=performance.now();motion.clear()
  if(document.hidden&&player&&!player.paused)flipPause()
  changed=true
 })
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stopped=true;flash('显卡上下文中断，正在等待恢复')})
 canvas.addEventListener('webglcontextrestored',()=>location.reload())
}
function tick(now){
 if(stopped)return
 const dt=clamp((now-last)/1000,0,.09)
 last=now;elapsed+=dt
 if(player){
  if(!player.paused){
   player.pos=Math.min(player.dur,player.pos+dt*speeds[player.speed])
   if(player.pos>=player.dur){player.paused=true;playerIcons();setUI(true)}
   playFrame()
  }
 }else motion.update(dt)
 if(changed){
  motion.camera()
  render(player?.pos||elapsed);markHere(motion);changed=false
  if(!player){
   const level=floorOf(motion)
   el('floors').hidden=!level&&place.category!=='中庭'
   const info=level?level+'F · 楼层':'楼层'
   if(el('floorLbl').textContent!==info)el('floorLbl').textContent=info
  }
 }
 anim=requestAnimationFrame(tick)
}
const frame=()=>new Promise(r=>requestAnimationFrame(r))
async function start(){
 mountIcons()
 const crest=document.querySelector('.crest')
 await crest.decode()
 window.standardCrest=crest
 const cover=window.__media.thumbs?.court
 document.querySelector('.cover').style.backgroundImage=cover?'url("'+cover+'")':'none'
 await frame();await frame()
 init(canvas)
 el('loading').textContent='正在搭建教学楼与连廊'
 await frame()
 createCampus()
 motion=new Motion(canvas,()=>{
  changed=true
  if(!el('location').classList.contains('moved'))el('location').classList.add('moved')
 },()=>{pop.hidden=true})
 setTime(0)
 const p=byId[location.hash.slice(1)]||byId.court
 goto(p);resolution()
 el('loading').textContent='正在绘制光影'
 await frame()
 bind()
 motion.camera();render()
 await frame()
 el('start').classList.add('ready')
 setTimeout(()=>el('start').remove(),680)
 last=performance.now()
 window.ready=true
 tick(last)
}
start().catch(error=>{
 console.error(error)
 if(el('loading')){
  el('loading').textContent='未能启动三维画面。请用开启硬件加速、支持 WebGL 2 的桌面版 Edge 或 Chrome 打开。'
  document.querySelector('.bar').hidden=true
 }
})

