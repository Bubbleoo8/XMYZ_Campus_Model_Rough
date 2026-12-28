import {T,PI,rr,rng,choose,cos,sin,at,box,solid,block,panel,tile,rod,post,mat} from './core.js'
import {canvas,fill,line,ellipse,common,print,seedNoise,clouds,special} from './surfaces.js'
import {steel,notice} from './parts.js'

// Reference dimensions from a former pupil. The 20 columns share one continuous top.
export const locker={rows:3,columns:20,width:7.094,depth:.405,height:1.35}
function maple(g,w,h){
 const tone=g.createLinearGradient(0,0,w,0)
 for(let i=0;i<=24;i++){
  let k=rr(.9,1.03)
  tone.addColorStop(i/24,'rgb('+[233,175,115].map(x=>Math.round(x*k)).join(',')+')')
 }
 fill(g,tone,0,0,w,h)
 for(let i=0;i<1150;i++){
  let x=rr(0,w),y=rr(-120,h),dy=rr(20,283),dx=rr(-2.95,3.51)
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+dx*.73,y+dy*.37,x+dx*1.3,y+dy*.64,x+dx*.9,y+dy)
  g.lineWidth=rr(.24,2.33);g.strokeStyle=i%3?'#60391722':'#ffeebd39';g.stroke()
 }
 seedNoise(g,w,h,6)
}
function chalkboard(g,w,h){
 fill(g,'#244844',0,0,w,h)
 clouds(g,w,h,.075,6,62)
 for(let j=0;j<940;j++)ellipse(g,j%3?'#e4f1dc03':'#071a1b05',rr(0,w),rr(0,h),rr(34,135),rr(5,26),rr(-1.3,1.29))
 const bright='#f4eedeb0',edge='#edf3cb7a'
 for(let k=0;k<3;k++){
  const x=[43,702,1500][k]
  print(g,['本周安排','黑板报','值日表'][k],x+[167,323,214][k],57,34,bright,5)
  line(g,edge,2,x,91,x+[368,628,454][k],91)
 }
 for(let j=0;j<6;j++){
  let y=126+j*45
  print(g,'一二三四五六'[j],72,y,21,bright)
  line(g,'#f8ecd62d',1,36,y+24,406,y+24)
  line(g,edge,1,1503,y-20,1957,y-20)
 }
 for(let j=0;j<=5;j++)line(g,edge,1,1503+j*90.8,106,1503+j*90.8,332)
 // A small chalk sketch of the campus, leaving space for the class to fill in.
 for(let i=0;i<2;i++){
  let color=i?'#f5bd8688':bright
  for(let s of [-1,1]){
   const x=1020+s*184
   g.lineWidth=i?2:3;g.strokeStyle=color
   g.strokeRect(x-25+i,149+i,51,194)
   g.strokeRect(1020+s*273-61+i,191+i,124,152)
   for(let j=0;j<5;j++)line(g,color,2,x-27,187+33*j,x+26,187+33*j)
   for(let j=1;j<7;j++)for(let l=0;l<4;l++)g.strokeRect(1020+s*273-72+j*18+i,205+l*34+i,12,23)
  }
 }
 for(let i=-4;i<=4;i++)line(g,'#92cfd79d',3,1020+27*i,183,1020+27*i,291)
 for(let y=181;y<296;y+=19)line(g,'#afe0eb9c',2,896,y,1142,y)
 for(let xx of [884,984,1053,1154])line(g,bright,5,xx,178,xx,325)
 for(let j=0;j<=8;j++)line(g,'#f9dfad91',2,902-j*5,317+j*6,1139+j*5,317+j*6)
 for(let y of [134,148,168])line(g,bright,3,838,y,1201,y)
 for(let j=0;j<120;j++)ellipse(g,'#cfe4a788',choose([690,1339])+rr(-95,97),rr(266,355),rr(1,16),rr(2,8),rr(0,PI))
 seedNoise(g,w,h,14)
}
export function lockerMaterials(){
 mat('教室 · 木纹柜门','#ffffff',canvas(512,512,maple),[.839,.674],{gloss:true,shininess:27,specular:0x15110c})
 special('教室 · 后墙黑板',2048,432,chalkboard)
 special('教室 · 柜号',1024,384,(g,w,h)=>{
  fill(g,'#fff5d7',0,0,w,h)
  for(let k=0;k<60;k++){
   let x=k%10*102.4,y=Math.floor(k/10)*64
   fill(g,'#a27742',x+5,y+5,92,54);fill(g,'#fff4de',x+7,y+7,88,50)
   print(g,String(k+1).padStart(2,'0'),x+51,y+33,39,'#493624',-3,'Georgia',600)
  }
 })
}
export function backWall(){
 const {width:w,depth:d,height:h,rows,columns}=locker
 const base=.068,top=.032,stepY=(h-base-top)/rows,stepX=w/columns
 solid(0,h*.5,d*.5,w,h,d-.026,'#714225')
 box(0,.046,d/2,w-.04,.077,d-.023,'Wood','#99764c')
 box(0,h-top*.5,d*.5,w+.047,top,d+.031,'教室 · 木纹柜门')
 for(let i=0;i<columns;i++){
  let x=(i-9.5)*stepX
  for(let j=0;j<rows;j++){
   const y=base+stepY*(j+.5),k=i+columns*(rows-1-j)
   const tone=['#fceeeb','#fffff9','#fdece4','#f4ebee'][(i*3+j+Math.floor(i/4))%4]
   box(x,y,d-.001,stepX-.009,stepY-.009,.024,'教室 · 木纹柜门',tone)
   const sx=x-.12,sy=y+.115
   box(sx,sy,d+.014,.054,.08,.012,'#695647')
   box(sx,sy,d+.022,.048,.075,.012,steel)
   rod([sx,sy+.011,d+.021],[sx,sy+.011,d+.036],.015,'#4f453c',10,true)
   box(sx,sy-.015,d+.031,.005,.029,.006,'#5b5349')
   panel(x+.064,y+.117,d+.012,.089,.052,'教室 · 柜号',null,1,[.1,1/6,(k%10)/10,1-(Math.floor(k/10)+1)/6])
   for(let a of [-1,1])box(x+stepX*.49,y+a*.123,d+.008,.01,.074,.019,'#bb905f')
  }
 }
 for(let x of [-3.269,-2.906,2.832,3.331]){
  for(let k=0;k<4;k++){
   at(x+.012*k,h+.024*k,.22,rr(-.067,.07),()=>{
    box(0,.011,0,.249,.023,.302,'#f4e8cd')
    box(0,.024,0,.251,.002,.308,choose(['#c58444','#667e85','#936c59','#507874']))
   })
  }
 }
 box(0,2.311,0,5.668,1.355,.074,'#cdc6b3')
 box(0,2.311,.038,5.579,1.273,.043,'#33483d')
 panel(0,2.311,.062,5.537,1.226,'教室 · 后墙黑板')
 box(0,1.645,.056,5.669,.042,.114,steel)
 box(-1.861,1.683,.079,.17,.053,.063,'#826e5b')
 for(let j=0;j<4;j++)box(1.926+j*.105,1.679,.081,.074,.015,.021,choose(['#fff8db','#ecbcac','#b4d6fc']))
 notice(-3.53,2.265,.046,1.07,.654)
 panel(3.437,2.302,.044,.623,.778,'试卷')
}

