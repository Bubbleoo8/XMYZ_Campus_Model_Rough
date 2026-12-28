import {T,PI,H,tau,sin,cos,at,mat,box,slab,solid,block,rr,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,section,libraryY as Y} from './core.js'
import {canvas,special,line,fill,ellipse,seedNoise,clouds,label,print,common} from './surfaces.js'
import {roundSign,badge} from './identity.js'
import {steel,white} from './parts.js'
const jade='青铜 · 斑驳铜绿',pink='#bc3934'
function aged(g,w,h){
 fill(g,'#629a91',0,0,w,h)
 clouds(g,w,h,.076,2,128)
 for(let j=0;j<513;j++){
 let x=rr(0,w),y=rr(0,h)
 line(g,j%3?'#7dddd116':'#123e371d',rr(.6,4.7),x,y,x+rr(-2,2),y+rr(9,156))
 }
 seedNoise(g,w,h,23,5)
}
function mark(g,w,h){
 fill(g,'#471d24',0,0,w,h)
 g.strokeStyle='#c7453c';g.lineWidth=26;g.lineJoin='round';g.lineCap='round'
 g.strokeRect(20,20,w-40,h-40)
 function path(...p){
 g.beginPath()
 for(let a of p)g.lineTo(...a)
 g.stroke()
 }
 path([108,103],[404,103],[404,211],[108,211])
 path([81,156],[438,156]);path([75,267],[437,267])
 path([256,63],[256,267])
 g.strokeRect(118,319,277,119)
 path([119,375],[394,375])
 seedNoise(g,w,h,17)
}
function stamp(){
 mat(jade,'#bffdf9',canvas(512,512,aged),[1.31,1.31],{gloss:true,specular:0x6a857d,shininess:30})
 let glyph=special('书 · 朱文印',512,512,mark)
 let side=special('书的变体',768,738,(g,w,h)=>{
 let ink='#b7e4db'
 for(let [x,y,t] of [[151,173,'書'],[604,122,'书'],[114,562,'书'],[653,568,'書']]){
 g.shadowColor='#123832';g.shadowOffsetY=9;g.shadowBlur=6
 print(g,t,x,y,182,ink,0,'KaiTi',500)
 }
 g.strokeStyle=ink;g.lineWidth=15;g.beginPath();g.arc(383,371,151,0,tau);g.stroke()
 print(g,'書',383,381,248,ink,0,'SimSun',500)
 for(let [x,y] of [[151,173],[653,568]])g.strokeRect(x-99,y-121,198,204)
 },{alphaTest:.31,cast:false})
 solid(0,.231,0,1.715,.434,1.981,jade)
 shadeAt(0,.022,0,3.93,3.97)
 for(let a of [0,H,PI,-H])at(0,0,0,a,()=>{
 let w=sin(a)**2>0.4?1.962:1.716,d=w<1.8?1.965:1.713
 let n=w<1.8?6:7
 for(let i=0;i<n;i++)for(let j=0;j<2;j++){
 let x=(i-(n-1)/2)*w/n
 box(x,.124+j*.224,d*.494,w/n-.016,.205,.089,jade,null,rr(.69,1.12))
 }
 })
 for(let [y,w,d,h] of [[.473,1.778,2.046,.098],[.557,1.706,1.995,.069],[.616,1.469,1.553,.1]])box(0,y,.043,w,h,d,jade)
 tile(0,.673,.122,1.392,1.379,glyph)
 box(0,.867,-.576,1.38,.464,.588,jade)
 let u=[1,0,0],v=[0,.826,-.564],n=[0,.564,.826]
 const pt=(x,y,z)=>[x,.681+v[1]*y+n[1]*z,-.598+v[2]*y+n[2]*z]
 let w=.732,h=1.307,d=1.542
 quad(pt(-w,0,d),pt(w,0,d),pt(w,h,d),pt(-w,h,d),jade)
 quad(pt(-w,h,d),pt(w,h,d),pt(w,h,0),pt(-w,h,0),jade)
 quad(pt(w,0,0),pt(-w,0,0),pt(-w,h,0),pt(w,h,0),jade)
 quad(pt(-w,0,0),pt(w,0,0),pt(w,0,d),pt(-w,0,d),jade)
 for(let s of [-1,1]){
 let x=w*s
 quad(pt(x,0,s>0?d:0),pt(x,0,s>0?0:d),pt(x,h,s>0?0:d),pt(x,h,s>0?d:0),jade)
 quad(pt(x*1.004,.05,d-.08),pt(x*1.004,.05,.08),pt(x*1.004,h-.05,.08),pt(x*1.004,h-.05,d-.08),side)
 }
 quad(pt(-.691,.005,d+.006),pt(.691,.005,d+.006),pt(.691,h-.021,d+.006),pt(-.691,h-.021,d+.006),side)
 quad(pt(-.707,-.007,.029),pt(.707,-.007,.029),pt(.707,-.007,d-.03),pt(-.707,-.007,d-.03),glyph)
}
function board(){
 const back=special('自勉 · 薄荷绿',256,768,(g,w,h)=>{
 let grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,'#faf5f7');grad.addColorStop(.5,'#e4e9ed');grad.addColorStop(1,'#91c6bd')
 fill(g,grad,0,0,w,h);clouds(g,w,h,.016);seedNoise(g,w,h,4)
 })
 const words=special('做最好的自己',768,384,(g,w,h)=>{
 g.font='italic bold 87px Georgia';g.textBaseline='middle';g.textAlign='center'
 g.lineWidth=4;g.strokeStyle='#f6f7db';g.fillStyle='#8fa364'
 for(let [t,x,y] of [['Be the best',318,106],['you can be',449,218]]){
 g.strokeText(t,x,y);g.fillText(t,x,y)
 }
 print(g,'做最好的自己',393,318,41,'#fffdfa',17,common,700)
 },{alphaTest:.52})
 for(let f of [-1,1]){
 let x=f*.663
 box(x,1.139,0,.147,2.278,.064,'#cad9d4')
 panel(x,1.138,.038,.147,2.276,back)
 rod([x,.017,-.67],[x,1.25,-.052],.014,steel,6)
 box(x,.024,-.3,.07,.049,.74,steel)
 }
 box(0,.197,0,1.363,.394,.06,'#9fc8c0')
 box(0,2.14,.006,1.357,.278,.06,'#efecef')
 panel(0,.2,.042,1.419,.4,back,null,1,[1,.19])
 panel(0,.409,.054,1.397,.706,words)
 roundSign(0,2.056,.064,.411)
 block(0,1.131,0,1.463,2.262,.075)
}
export function seal(includeEvents=true){
 section('24 图书馆前 · 书印与铜绿',()=>{
 at(-99.839,Y+.01,-9.311,PI+.217,stamp)
 })
 if(includeEvents)section('百廿 · 留影框',()=>at(-101.98,Y+.025,-9.835,PI+.154,board))
}
