import {icon} from './icons.js'
import {drawFloors} from './floors.js'
import {byId,mapMarks,mapPos,places} from './places.js'
import {walks} from './walks.js'
import {eventNames} from './layout.js'
import {lighting} from './light.js'
import {runtime} from './film.js'

export const el=id=>document.getElementById(id)
const media=window.__media
export const hasPhoto=p=>!!media.refs[p.ref]
const thumb=id=>media.thumbs?.[id]?'<img src="'+media.thumbs[id]+'" alt="" draggable="false">':'<div class="photo-placeholder" aria-hidden="true">'+icon('map')+'</div>'
const button=(act,name,i,more='')=>'<button data-do="'+act+'">'+icon(i)+name+'<small>'+more+'</small></button>'
const clockMarks=['sun','sunset','moon','rain']
export const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')
const close='<button class="close" data-do="close" aria-label="关闭">'+icon('x')+'</button>'
export const coarse=matchMedia('(pointer:coarse)').matches

export function showTime(now,event){
 el('clock').innerHTML=lighting.map(({name},i)=>'<button aria-label="'+name+'" title="'+name+'" class="'+(i===now?'active':'')+'" aria-pressed="'+(i===now)+'" data-light="'+i+'">'+icon(clockMarks[i])+'<span>'+name+'</span></button>').join('')
 el('eventName').textContent=eventNames[event]
 el('state').title='场景 · '+eventNames[event]
 el('state').setAttribute('aria-label',el('state').title)
}
export function menu(kind,quality,event,active){
 const pop=el('popover')
 if(!pop.hidden&&pop.dataset.kind===kind){pop.hidden=true;return}
 pop.hidden=false;pop.dataset.kind=kind
 const choices=(arr,key,state)=>arr.map(([name,note],j)=>'<button data-'+key+'="'+j+'" class="'+(j===state?'active':'')+'">'+(j===state?icon('check'):'<i style="width:18px"></i>')+name+'<small>'+note+'</small></button>').join('')
 if(kind==='state'){
  pop.innerHTML='<h3>校园布置</h3>'+choices([['日常','跑道和球门'],['百廿校庆','展板与会场'],['国庆','中庭旗阵']],'event',event)
 }else{
  pop.innerHTML='<h3>画质</h3>'+choices([['流畅','基础光影'],['均衡','环境光遮蔽'],['精细','抗锯齿与倒影']],'quality',quality)
   +'<hr>'+button('hide','隐藏界面','eye','H')+button('full',document.fullscreenElement?'退出全屏':'进入全屏','full','F')
   +button('help','操作与说明','help','?')
 }
}
export function displayLocation(p,mode){
 const n=places.indexOf(p)
 el('count').textContent=n===-1?p.id.slice(-1)+'F':String(n+1).padStart(2,'0')
 el('title').textContent=p.title
 el('note').textContent=p.note
 el('category').textContent=p.category
 el('compare').hidden=!hasPhoto(p)
 el('floors').hidden=p.category!=='中庭'
 for(let b of document.querySelectorAll('[data-mode]')){
  const chosen=mode===b.dataset.mode
  b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',chosen)
 }
 el('hud').classList.toggle('flying',mode==='fly')
 el('hud').classList.toggle('orbiting',mode==='orbit')
 const keys='<kbd>W A S D</kbd> 移动　<kbd>Shift</kbd> 加速'
 el('hint').innerHTML=mode==='orbit'?'拖动旋转　·　滚轮缩放　·　右键拖动平移':
  mode==='fly'?'拖动转向　'+keys+'　<kbd>Q E</kbd> 升降':'拖动环顾　'+keys
}

function fillCards(p,words,category){
 const cards=el('cards')
 let matches=places.filter(o=>(!category||category===o.category)&&(o.title+o.category+o.note).includes(words))
 cards.innerHTML=matches.map(o=>'<button class="card '+(p.id===o.id?'active':'')+'" data-place="'+o.id+'">'+thumb(o.id)+'<b>'+o.title+'</b><small>'+o.note+'</small>'+(o.id===p.id?'<aside>当前位置</aside>':'')+'</button>').join('')||'<div class="empty">没有匹配的地点，试试楼名。</div>'
 cards.scrollTop=0
}
function viewPlaces(panel,p){
 const tags=['全部',...new Set(places.map(i=>i.category))]
 panel.insertAdjacentHTML('beforeend','<label class="search">'+icon('search')+'<input placeholder="搜索楼名、教室或连廊" type="search" autocomplete="off" aria-label="搜索地点" id="query"></label><div class="tabs">'+tags.map((name,i)=>'<button class="'+(i===0?'active':'')+'">'+name+'</button>').join('')+'</div><div class="scroll cards" id="cards"></div>')
 let txt=el('query'),category=''
 function search(){fillCards(p,txt.value.trim(),category)}
 for(let b of document.querySelectorAll('.tabs button'))b.onclick=()=>{
  document.querySelector('.tabs .active').classList.remove('active');b.classList.add('active')
  category=b.innerText==='全部'?'':b.innerText
  search()
 }
 txt.oninput=search
 txt.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();ev.stopPropagation();el('cards').querySelector('button')?.click()}}
 search()
 let current=el('cards').querySelector('.active')
 if(current)current.scrollIntoView({block:'nearest'})
}
function tourList(panel){
 panel.insertAdjacentHTML('beforeend','<div class="scroll stack"><button class="feature" data-tour="film">'+thumb('aerial')+'<span><b>文园路 75 号</b>全景短片　'+stamp(runtime)+'</span>'+icon('play')+'</button><p class="path-tip">沿着校园步行。途中可暂停，也可以随时接管方向。</p>'+walks.map(w=>'<button class="path" data-tour="'+w.id+'">'+thumb(w.place)+'<span><b>'+w.title+'</b><small>'+w.note+'</small></span>'+icon('right')+'</button>').join('')+'</div>')
}
export function markHere(motion){
 const [x,y,z]=motion.mode==='orbit'?motion.aim:motion.eye
 let [u,v]=mapPos(x,z)
 const s=Math.max(1,Math.hypot(u-.5,v-.5)/.407)
 for(let mark of document.querySelectorAll('.you')){
  let tile=mark.parentElement.classList.contains('tilemap')
  mark.style.left=(50+100*(u-.5)/(tile?s:1))+'%'
  mark.style.top=(50+100*(v-.5)/(tile?s:1))+'%'
  mark.style.setProperty('--turn',-motion.yaw+'rad')
 }
}
function mapPanel(panel,p,motion){
 let names={court:'中庭',library:'捷中图书馆',stadium:'操场',gate:'校门',trellis:'藤廊',pitch:'球场',side:'行健楼',read:'读书角',dining:'食堂'}
 const marks=mapMarks.map(([id,x,z])=>{
  let [u,v]=mapPos(x,z)
  // Keep adjacent labels separated on small screens.
  if(id==='trellis'){u+=.032;v+=.011}
  if(id==='side')u-=.009
  if(id==='court')u-=.012
  if(id==='qin')v+=.007
  if(id==='hong')v-=.005
  if(id==='read'){v+=.004;u-=.005}
  return '<button data-place="'+id+'" title="'+byId[id].title+'" style="left:'+(u*100)+'%;top:'+(v*100)+'%" class="'+(p.id===id?'active':'')+'">'+(names[id]||byId[id].title)+'</button>'
 }).join('')
 panel.insertAdjacentHTML('beforeend','<div class="atlas">'+el('mappeek').querySelector('.tilemap').innerHTML+marks+'</div><div class="mapinfo"><span>上南下北</span><button data-do="floors">恪勤 · 弘毅楼层 '+icon('floors')+'</button><button data-place="overview">鸟瞰 '+icon('expand')+'</button></div>')
 markHere(motion)
}
function helpPanel(panel){
 const rows=coarse?[
 ['转向','在场景上单指拖动，双指捏合缩放。'],
 ['前往','左侧摇杆控制步行。飞行时右侧箭头控制高度。'],
 ['鸟瞰','单指旋转，双指拖动移位。'],
 ['导览','点选路线自动行走，按接管从当前位置继续。'],
 ['隐藏界面','在设置里选择隐藏，轻按右上角眼睛图标恢复。']
 ]:[
 ['环顾','在画面上按住鼠标拖动，滚动滚轮调节远近。'],
 ['步行','W A S D 或方向键移动。按住 Shift 加速，朝楼梯走可以上下楼。'],
 ['飞行','按 2 自由飞行，E 上升，Q 下降。按 1 就近落地。'],
 ['鸟瞰','按 3 切换，左键旋转，右键拖动平移，滚轮拉近拉远。'],
 ['地点','P 选地点，M 看地图，L 选择恪勤或弘毅的楼层，[ 和 ] 依次切换，R 回到原位。'],
 ['导览','T 选路线，空格暂停。按接管或移动键从当前位置继续，Esc 退出。'],
 ['画面','K 保存当前画面，H 隐藏或显示界面，F 进入全屏，? 查看帮助。']
 ]
 panel.insertAdjacentHTML('beforeend','<div class="scroll"><dl class="guide">'+rows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl><div class="copy">本作品依据实景影像与公开资料，重建福建省厦门第一中学思明校区高中部。地点自带光照与布置，导览步行采用日常布置。地图取自模型，建筑尺寸、楼梯和室内陈设按影像估算，仅供漫游体验。<br><br>场地尺度参考 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors · ODbL 1.0</a>。<br>渲染引擎 · Three.js　离线运行</div></div>')
}
let previousFocus
export function openPanel(kind,p,motion){
 const title={tours:'校园导览',places:'校园地点',map:'校园地图',floors:'恪勤 · 弘毅楼层',help:'漫游指南'}[kind]
 const panel=el('panel')
 if(panel.hidden)previousFocus=document.activeElement
 panel.className='paper '+kind
 panel.innerHTML='<div class="panelhead"><h2>'+title+'</h2>'+close+'</div>'
 panel.hidden=el('tint').hidden=false
 el('hud').inert=true;el('world').inert=true
 if(kind==='places')viewPlaces(panel,p)
 if(kind==='tours')tourList(panel)
 if(kind==='map')mapPanel(panel,p,motion)
 if(kind==='help')helpPanel(panel)
 if(kind==='floors')drawFloors(panel,motion)
 panel.querySelector('.close').focus({preventScroll:true})
}
export function closePanel(){
 const panel=el('panel')
 if(panel.hidden)return
 panel.hidden=el('tint').hidden=true
 el('hud').inert=el('world').inert=false
 panel.replaceChildren()
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})
}
export function comparison(p){
 let pane=el('comparison')
 if(!pane.hidden||!hasPhoto(p)){pane.hidden=true;return}
 pane.hidden=false
 pane.classList.remove('big')
 pane.innerHTML='<img alt="'+p.title+'的实景照片" src="'+media.refs[p.ref]+'"><div class="actions"><span>'+p.title+' · 实景</span><button data-do="enlarge" aria-label="放大或缩小">'+icon('expand')+'</button><button data-do="compare" aria-label="收起对照">'+icon('x')+'</button></div>'
}

