import {T,H,PI,tau,sin,cos,mat,rr,panel,disc,loop,materials} from './core.js'
import {special,line,fill,print,ellipse,common} from './surfaces.js'

// The anniversary artwork keeps a hand-drawn architectural motif.
function totem(g,c,base,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 for(let i of [-1,1]){
 g.save();g.scale(i,1)
 g.fillStyle=c;g.beginPath();g.moveTo(0,71);g.lineTo(0,60);g.lineTo(24,54);g.lineTo(75,63);g.lineTo(92,78);g.lineTo(29,70);g.closePath();g.fill()
 line(g,c,3,0,78,29,75);line(g,c,3,28,75,95,82)
 line(g,c,2,0,82,29,79);line(g,c,2,28,79,98,86)
 for(let j=0;j<3;j++){
 let w=16-j*2,h=27+(j===2?12:0),xx=j*21,yy=53-j*15
 fill(g,c,xx,yy-h,w*2,h)
 fill(g,c,xx-3,yy-h,2*w+6,3)
 for(let k=0;k<3;k++)fill(g,base,xx+4+k*(2*w-5)/3,yy-h+6,(2*w-7)/4,h-11)
 }
 fill(g,c,0,-18,20,49)
 fill(g,c,0,-23,24,4);fill(g,c,0,-28,16,6)
 for(let j=0;j<3;j++)line(g,base,2,0,26-j*4,18,26-j*4)
 fill(g,base,2,-13,11,21);fill(g,c,6,-10,3,17)
 g.restore()
 }
 g.restore()
}
export function badge(){
 return special('校徽 · 标准版',512,512,(g,w,h)=>{
 if(!window.standardCrest)throw new Error('标准校徽图片尚未加载')
 g.drawImage(window.standardCrest,0,0,w,h)
 },{alphaTest:.44,cast:false})
}
export function roundSign(x,y,z,d=1.1){
 disc(x,y-.011,z,d*.522,'#5a3330',52)
 panel(x,y,z+.021,d,d,badge())
}
export function anniv(){
 return special('百廿校庆 · 纪念图案再绘',768,570,(g,w,h)=>{
 const gold='#f4d293',red='#772531'
 totem(g,gold,red,w/2,111,3.14)
 fill(g,red,53,355,662,124)
 fill(g,red,212,472,344,63)
 print(g,'福建省厦门第一中学',384,419,65,gold,5)
 print(g,'1906 — 2026',384,503,30,gold,-3,'Georgia',600)
 },{alphaTest:.3})
}
export function couplet(index){
 return special('校庆楹联 '+index,224,2048,(g,w,h)=>{
 let grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,'#a54946');grad.addColorStop(.6,'#963839');grad.addColorStop(1,'#792229')
 fill(g,grad,0,0,w,h)
 for(let n=0;n<120;n++)fill(g,'#e2b5900b',rr(0,w),0,rr(1,3),h)
 let c='#f1d292'
 for(let x of [10,w-10])line(g,'#671a22',2,x,0,x,h)
 totem(g,c,'#923339',112,33,.69)
 print(g,'福建省厦门第一中学',112,108,19,c,1)
 print(g,'1906 — 2026',112,131,12,c,-2,'Georgia',600)
 let a=index===1?['千秋教泽毓英才','诚立身','敏开新','风华蔚起耀鹭江']:['百世弦歌承玉屏','勤研道','毅致远','薪火赓续照闽海']
 let y=183
 for(let txt of a){
 let unit=86
 print(g,txt,112,y+unit*txt.length/2,81,c,unit-81,undefined,400,true)
 y+=unit*txt.length+38
 }
 },{cast:false})
}

