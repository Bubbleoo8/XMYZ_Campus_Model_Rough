import {storey,clamp} from './core.js'
import {EYE} from './navigation.js'
import {icon} from './icons.js'

const cn=['一','二','三','四','五','六']
export function floorOf(motion){
 const [x,y,z]=motion.eye
 if(motion.mode==='orbit'||x< -108||x> -48.3||z< -94||z> -48.5||y>28||y<3.83)return 0
 return clamp(1+Math.round((y-EYE-3.92)/storey),1,6)
}
// All landings use the same physical coordinates as the ascending and
// descending test paths, with the stair opening in front of the viewer.
export function floorPose(code,light=0,layout=0){
 const [wing,side,lvl]=code.split('-')
 const level=Number(lvl)
 if(!cn[level-1])return null
 const q=wing==='qin',west=side==='west',main=wing==='link'
 const dir=q?1:-1,y=3.92+storey*(level-1)+EYE
 const z=q?-82.883:-60.117
 const cx=west?-101.93:-55.07
 const x=cx-dir*1.224
 let title=(q?'恪勤楼':'弘毅楼')+' · '+cn[level-1]+'楼'
 let note=(west?'校门端':'操场端')+'楼梯口'
 let eye=[x,y,z],target=[x,y+.46,z-dir*9]
 if(main){
  if(level>3&&west)return null
  title=west?'校门端连廊':'操场端连廊'
  note=cn[level-1]+'楼 · 向中庭看'
  eye=[west?-96.88:-52.236,y+(west?.018:0),-71.5]
  target=[-76.58,y+(level===1?2.548:level===2?2.19:-storey*(level-2)*.64),-71.5]
 }else if(side==='hall'){
  note='沿外廊望向操场方向'
  eye=[-91.25,y,z]
  target=[-59,y,z]
 }
 return {id:'floor-'+code,title,note,category:'中庭',eye,target,fov:main?58:65,mode:'walk',light,layout,width:main?102:76}
}
export function floorLinks(level){
 let ids=[]
 for(let wing of ['hong','qin','link'])for(let side of ['east','west','hall']){
  if(wing==='link'&&(side==='hall'||side==='west'&&level>3))continue
  ids.push(wing+'-'+side+'-'+level)
 }
 return ids
}
export function drawFloors(panel,motion){
 let current=floorOf(motion)
 const action=panel.querySelector('.panelhead')
 const shell=document.createElement('div')
 shell.className='scroll selector'
 action.after(shell)
 function choose(level){
  function building(key,name){
   const hi=key==='hong'
   return '<div class="wing-strip '+key+'">'+
     '<button data-floor="'+key+'-east-'+level+'"><b>楼梯</b><small>操场端</small></button>'+
     '<button class="hallway" data-floor="'+key+'-hall-'+level+'"><b>'+name+'</b><small>'+cn[level-1]+'楼外廊</small></button>'+
     '<button data-floor="'+key+'-west-'+level+'"><b>楼梯</b><small>校门端</small></button></div>'
  }
  const top=building('hong','弘毅楼'),bottom=building('qin','恪勤楼')
  const info=[
   '从中庭中央的经典台阶上二楼。沿操场端的一楼连廊，可以走到食堂二楼。',
   '从经典台阶顶端跨过连廊，再上一段小台阶就到操场。弘毅楼还可通往捷中图书馆。',
   '两端都有连廊。弘毅楼校门端可接露天藤廊，沿花架走向捷中图书馆。'
  ][level-1]||'在模型里，两栋楼的高层从操场端连廊互通。两端的红砖楼梯间都可以下楼。'
  let recommend=level===1?['roomQ','恪勤教室']:level===2?['roomH','弘毅教室']:level===3?['trellis','露天藤廊']:null
  shell.innerHTML='<div class="levels">'+cn.map((a,i)=>'<button data-tab="'+(i+1)+'" class="'+(i===level-1?'active':'')+'">'+(i+1)+'F</button>').join('')+'</div>'+
   '<div class="ends"><span>← 操场</span><span>校门 →</span></div>'+
   '<div class="floordraw">'+top+
   '<div class="well"><button class="cross" data-floor="link-east-'+level+'">连廊</button><div class="grass"><span>中庭</span>'+(level===1||level===2?'<button data-place="steps">经典台阶 '+icon('expand')+'</button>':'')+'</div>'+
   (level<=3?'<button class="cross" data-floor="link-west-'+level+'">连廊</button>':'<div class="off"></div>')+'</div>'+bottom+'</div>'+
   '<p class="explain">'+info+'</p><div class="jump">'+(recommend?'<button data-place="'+recommend[0]+'">'+icon('pin')+recommend[1]+'</button>':'')+
   '<button data-do="map">'+icon('map')+'全校地图</button></div>'
  for(let b of shell.querySelectorAll('[data-tab]'))b.onclick=()=>choose(+b.dataset.tab)
 }
 choose(current||2)
}

