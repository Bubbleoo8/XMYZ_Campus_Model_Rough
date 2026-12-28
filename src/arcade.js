import {T,PI,H,tau,cos,sin,rng,rr,choose,setSeed,at,box,solid,slab,block,post,rod,quad,tile,panel,stairs,section,mat,shadeAt} from './core.js'
import {white,steel,notice,windowAt} from './parts.js'
import {tree,lamp,hedge,planter,spray} from './garden.js'
import {label,canvas,fill,line,common,seedNoise,special,print} from './surfaces.js'
import {ramp} from './routes.js'

const green='#a5d6ce',mint='#b4dbd4'
function flyers(){
 return special('架空层 · 绿色公告栏',768,328,(g,w,h)=>{
  fill(g,'#edebd7',0,0,w,h)
  fill(g,'#346850',0,0,w,42)
  print(g,'食品安全公示栏',w*.5,21,24,'#fff6dd',12,common)
  for(let i=0;i<5;i++){
   const x=8+151*i
   fill(g,i===0?'#bcdcd0':'#dee5dc',x,52,146,250)
   fill(g,'#668674',x+12,66,118,8)
   for(let j=0;j<20;j++)line(g,'#798c83',2,x+10,86+9*j,x+rr(105,134),86+9*j)
   if(i%2===0){
    fill(g,'#f4efcf',x+28,113,86,103)
    for(let k=0;k<9;k++)line(g,'#ab8977',2,x+34,121+10*k,x+rr(94,105),121+10*k)
   }
  }
  fill(g,'#326648',0,310,w,18)
 })
}
function benchRow(){
 for(let j=0;j<5;j++){
  let x=(j-2)*.491
  box(x,.45,0,.452,.052,.418,'#b1c2bc')
  box(x,.707,-.2,.447,.397,.073,'#becfc8')
  for(let s of [-1,1]){
   let f=x+s*.118
   rod([f,.382,-.124],[f,.711,-.189],.016,steel,7)
   rod([f,.411,-.195],[f,.411,.203],.018,steel,7)
  }
 }
 for(let k of [-1,1]){
  rod([-1.177,.373,k*.15],[1.177,.373,k*.15],.022,steel,8)
  box(k*.866,.206,0,.084,.346,.117,steel)
  box(k*.866,.055,0,.068,.072,.566,steel)
 }
 block(0,.469,0,2.445,.915,.418)
}
function display(){
 let colors=['#b93a2c','#faaa2f','#2c8b67','#faf0d7','#87b69a','#4f86ae','#c13341']
 solid(0,1.096,-.2,3.48,2.209,.106,'#675c4d')
 for(let row=0;row<5;row++){
  const y=.26+row*.391
  solid(0,y,.019,3.47,.042,.53,'#efe6cc')
  for(let j=0;j<23;j++){
   let x=(j-11)*.146,base=y+.028,height=rr(.188,.333)
   box(x,base+height*.5,.133,.126,height,.175,choose(colors))
   box(x,base+height*.54,.224,.106,.077,.011,'#f4e3c3')
  }
 }
}
export function services(){
 // The centre of this curved bay faces the trees below Sicheng.
 const h=.377
 slab(0,h,.915,5.77,2.844,.298,'Ceramic','#cba980')
 box(0,.16,2.316,5.76,.328,.115,'Granite','#908373')
 at(.471,0,2.94,PI,()=>stairs(0,.019,0,3.703,.659,h-.019,2,'Granite',false))
 solid(-1.089,1.848,0,3.58,3.69,.223,mint)
 solid(2.591,1.828,0,.56,3.65,.213,mint)
 box(0,3.522,0,5.83,.716,.44,mint)
 box(0,3.19,.191,5.595,.672,.178,'#951f24')
 label(0,3.198,.287,5.031,.465,'厦门一中  校园超市','#eec568',null,{font:common,weight:700,raised:true,ratio:.91})
 box(-1.021,1.808,.159,3.191,1.453,.118,'#547f72')
 panel(-1.021,1.805,.224,3.106,1.313,flyers())
 for(let j=0;j<4;j++){
  let x=-2.215+j*.788
  box(x,2.628,.148,.771,.339,.053,['#f6ceb7','#bfddc9','#f3decc','#bd433e'][j])
  box(x,2.666,.185,.603,.049,.02,j===3?'#f3d5b0':'#ac6747')
  box(x,2.566,.185,.397,.033,.02,j===3?'#f2e1bc':'#9b7a65')
 }
 label(1.54,2.645,.185,1.568,.309,'欢迎光临','#fff7d2','#bc3537',{font:common,ratio:.7})
 for(let k of [-1,1]){
  const x=1.517+k*.774
  box(x,1.499,0,.071,2.479,.135,steel)
  at(x,.384,.036,k*1.263,()=>{
   box(-k*.389,1.064,0,.759,2.11,.051,'Clear')
   for(let a of [.046,1.01,2.097])box(-k*.378,a,0,.771,.075,.063,'#b7b5a3')
   box(-k*.738,1.048,0,.052,2.11,.071,steel)
  })
 }
 at(-1.073,h,.569,0,benchRow)
 // A shallow shop interior, with distinct shelves behind the entrance.
 slab(.008,h,-1.933,5.697,3.912,.388,'Ceramic','#f7e2b5')
 solid(-1.021,1.999,-3.89,3.74,3.95,.109,'#f6e6c9')
 solid(2.655,1.999,-3.89,.49,3.95,.109,'#f6e6c9')
 solid(1.622,3.317,-3.89,1.609,1.12,.143,white)
 label(1.623,3.015,-3.791,1.486,.368,'食堂一楼','#fff4dd','#676c53',{font:common,ratio:.79})
 at(1.61,0,-4.654,0,()=>stairs(0,.019,0,1.566,.77,h-.019,2,'Granite',false))
 for(let k of [-1,1])solid(k*2.815,1.891,-1.939,.099,3.782,3.872,'#e5e2ca')
 for(let z of [-1,-2.97])box(.53,3.429,z,3.76,.122,.211,'Daylight')
 at(-1.039,h,-3.534,0,display)
 at(-2.544,h,-1.932,H,display)
 solid(-.276,h+.49,-1.49,.754,.981,2.147,'#ae4129')
 box(-.276,h+1,-1.49,.848,.053,2.223,white)
 box(-.222,h+1.188,-.734,.375,.353,.275,'#263133')
 // Ramp, handrails and planting strip run parallel to the facade.
 at(2.68,0,1.496,H,()=>{
  const len=6.92,w=1.77
  ramp(0,len,h,.045,w,'Granite','#bbb4a3')
  for(let s of [-1,1]){
   const x=s*(w/2-.01)
   let y=t=>h-(h-.045)*t
   for(let i=0;i<24;i++){
    const t=(i+.5)/24
    solid(x,(y(t)+.615)*.5,t*len,.151,y(t)+.615,len/24+.011,green)
   }
   for(let d of [.615,.79,.977])rod([x,h+d,0],[x,.045+d,len],d===.977?.046:.033,steel,10)
   for(let j=0;j<=5;j++)post(x,y(j/5)+.56,j*len/5,.032,.423,steel,8)
  }
  planter(-1.226,3.46,.634,6.89,.032,.232)
  at(-1.238,.266,3.46,H,()=>hedge(0,0,0,6.78,.605,.52))
 })
}
function arcStool(a){
 const dark='#8f897d'
 for(let j=0;j<6;j++){
  const b=a-.457+j*.183
  at(1.057*cos(b),0,1.057*sin(b),-b,()=>{
   box(0,.443,0,.396,.129,.214,'Granite','#94918a')
   if(j===1||j===4)box(0,.211,0,.332,.406,.171,'Granite',dark)
  })
 }
 block(1.064*cos(a),.253,1.064*sin(a),.57,.499,.795)
}
function stone(){
 post(0,.044,0,.272,.162,'Granite',16,.223,'#89847c')
 post(0,.165,0,.216,.529,'Granite',16,.182,'#79796f')
 post(0,.673,0,.344,.059,'Granite',28,.468,'#716e64')
 post(0,.721,0,.611,.112,'Granite',40,.619,'#aaa59e')
 block(0,.421,0,1.079,.811,1.088)
 for(let j=0;j<4;j++)arcStool(j*H+.18)
 shadeAt(0,.064,0,3.489,3.486)
}
function ficus(x,z,s){
 tile(x,.061,z,1.588,1.602,'#51483e')
 for(let k of [-1,1]){
  box(x+.76*k,.075,z,.064,.061,1.609,'Granite')
  box(x,.075,z+.764*k,1.521,.06,.065,'Granite')
 }
 // Low forks, cord-like aerial roots, and the painted base of a mature tree.
 tree(x,.075,z,12.51*s,8.384*s,2,true)
 for(let j=0;j<5;j++){
  const a=tau*j/5+rr(-.245,.351)
  const base=[x+cos(a)*.081,rr(.878,2.163),z+sin(a)*.086]
  let previous=base,thick=rr(.124,.169)
  const length=rr(2.08,3.11),rise=rr(3.568,4.572)
  for(let k=1;k<=8;k++){
   const t=k/8,b=a+sin(t*7.358)*.117+t*.31,d=length*t*(.88-.15*cos(t*7.18))
   const q=[x+d*cos(b),base[1]+rise*t+.189*sin(t*8.457),z+sin(b)*d]
   const r=thick*(1.-.68*t)
   rod(previous,q,r+.019,'Bark',9,true,r,'#a79586')
   if(k>=4){
    let side=Math.sign(sin(k+j))
    const end=[q[0]-sin(b)*side*.76,q[1]+rr(.41,1.138),q[2]+cos(b)*side*.81]
    rod(q,end,r*.407,'Bark',6,false,.014,'#8f7970')
    if(end[1]>4.23){
     for(let u=0;u<4;u++)spray(end[0]+rr(-.33,.35),end[1]+rr(-.235,.26),end[2]+rr(-.34,.26),rr(.41,1.68),rr(.23,1.036),rng()*tau,rr(-1.431,1.192),'Leaves','#aab98d',rr(.645,.971))
     if(k>5)for(let m=0;m<2;m++){
      let p=[q[0]+rr(-.039,.043),q[1],q[2]+rr(-.024,.019)]
      rod(p,[p[0]+rr(-.04,.073),p[1]-rr(.44,1.673),p[2]+rr(-.073,.093)],.008,'Bark',4)
     }
    }
   }
   previous=q
  }
 }
}
export function arcade(){
 setSeed(44636)
 section('32 架空层 · 榕荫与石桌',()=>{
  tile(-22,.045,-92.553,15.405,11.326,'Granite','#c4aa97')
  for(let j=-1;j<=1;j++)tile(-20.873+6.33*j,.051,-92.553,.971,11.325,'Granite','#79736c')
  for(let z of [-95.451,-91.064,-87.176])tile(-22,.052,z,15.405,.878,'Granite','#706a64')
  tile(-22,.054,-85.937,14.842,3.176,'Asphalt','#b1a199')
  ficus(-18.088,-92.216,1.08)
  ficus(-23.352,-92.431,1.023)
  at(-20.173,0,-93.863,-.22,stone)
  lamp(-18.381,.043,-89.822,.04)
  at(-21.942,.055,-92.827,0,()=>{
   tile(0,.003,0,.735,.849,'#d6ad52')
   tile(0,.007,0,.704,.81,'#81796b')
   post(0,0,0,.102,.609,'#b43729',12)
   post(0,.589,0,.135,.067,'#a83223',12)
   rod([-.218,.487,0],[.218,.487,0],.072,'#b63624',10,true)
  })
 })
}
