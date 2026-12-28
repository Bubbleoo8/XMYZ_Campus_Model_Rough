import {EYE} from './navigation.js'
import {routes} from './trails.js'
import {clamp} from './core.js'

// Paths are sampled on the very same traversable surfaces as manual walking.
export const walks=[
 ['fromClass','从教室去操场','roomQ','恪勤一楼 · 中庭 · 经典台阶 · 连廊 · 小台阶',[
 [-71.481,3.928,-88.503],[-77.326,-88.51],[-77.453,-85.388],[-77.452,-82.67],[-76.094,-81.082],[-76.094,-73.156],[-74.06,-71.5],[-22,-71.5]]],
 ['arrival','走进教学中庭','motto','文园路 · 棕榈大道 · 双层连廊','文园路到中庭'],
 ['courtPitch','登上经典台阶','steps','中庭一楼 · 二楼 · 操场','中庭主阶到操场'],
 ['back','放学回中庭','east','从操场下小台阶，再回到楼下','操场回中庭'],
 ['qinWalk','穿过两栋教学楼','hall','恪勤楼梯 · 三楼连廊 · 弘毅外廊','恪勤二楼到弘毅三楼'],
 ['eastStair','恪勤楼的另一头','stair','从一楼沿操场端的楼梯上二楼','恪勤东梯到操场'],
 ['hongRoom','走进弘毅教室','roomH','从二楼长廊进入教室','弘毅二层教室'],
 ['toVines','沿藤廊去图书馆','trellis','弘毅二楼 · 校门端楼梯 · 露天上廊','弘毅楼西梯到藤廊'],
 ['vineDown','走下层连廊','side','下层遮蔽通道 · 弘毅二楼','藤廊下层'],
 ['reading','从架空层到读书角','read','思诚楼梯 · 二楼读书角','思诚架空层到读书角'],
 ['goToSC','回思诚楼上课','sicheng','操场 · 思诚二楼 · 蓝窗帘教室','操场去思诚二楼'],
 ['lunch','下课去吃饭','dining','思诚一楼 · 连廊 · 食堂二楼','思诚一楼到食堂'],
 ['lunch2','经过台阶下方','shade','恪勤与弘毅的一楼连廊 · 学生食堂','一层连廊到食堂'],
 ['snack','从榕树下进小卖部','arcade','石桌 · 架空层 · 小卖部 · 食堂一楼','小卖部与食堂一楼'],
 ['smallRoad','穿过厚德与思诚','blue','小门 · 厚德楼 · 蓝色车道 · 思诚楼 · 架空层','小门到架空层'],
 ['libraryWalk','走上图书馆花阶','library','主轴 · 石狮 · 花阶 · 图书馆平台','捷中石阶'],
 ['volleyWalk','去排球场','volley','图书馆门前 · 同层平台 · 采光顶球场','图书馆到排球场'],
 ['field','走过绿茵场','gym','从跑道沿着中线走向体育馆','田径场中线']
].map(([id,title,place,note,key])=>({id,title,place,note,points:typeof key==='string'?routes[key]:key}))
export function trace(world,points){
 const [[x,y,z],...targets]=points
 const p=world.nearest(x,z,y,.28)
 if(!p||p.cost>.3)throw new Error('无法找到路线起点')
 let pts=[[p.x,p.y+EYE,p.z,0]],length=0
 for(let [ax,az] of targets){
 const dx=ax-p.x,dz=az-p.z,l=Math.hypot(dx,dz),n=Math.ceil(l/.045)
 for(let i=1;i<=n;i++){
 if(!world.move(p,dx/n,dz/n)||Math.hypot(p.x-(ax-dx*(1-i/n)),p.z-(az-dz*(1-i/n)))>.12)
 throw new Error('路线无法通过 '+p.x.toFixed(2)+', '+p.z.toFixed(2))
 length+=l/n;pts.push([p.x,p.y+EYE,p.z,length])
 }
 }
 function at(s){
 s=clamp(s,0,length)
 let i=0,j=pts.length-1
 while(j-i>1){let k=(i+j)>>1;if(pts[k][3]>s)j=k;else i=k}
 let a=pts[i],b=pts[j],u=(s-a[3])/Math.max(.000001,b[3]-a[3])
 return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]
 }
 function view(s){
 const eye=at(s),a=at(s-.73),b=at(s+1.43)
 // Suppress stair jitter without cutting corners through the railings.
 let y=0
 for(let k=-6;k<=6;k++)y+=at(s+k*.054)[1]*(7-Math.abs(k))
 eye[1]=y/49
 const dir=Math.atan2(b[0]-a[0],b[2]-a[2])
 const grade=(at(s+1.855)[1]-at(s-.21)[1])/2.065
 const pitch=clamp(.475*grade-.041,-.332,.225)
 return {eye,yaw:dir,pitch,target:[eye[0]+9*Math.sin(dir),eye[1]+9*Math.tan(pitch),eye[2]+9*Math.cos(dir)]}
 }
 return {length,at,view}
}
