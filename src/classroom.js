import {T,PI,H,tau,cos,sin,abs,rr,rng,choose,floor,min,max,at,box,solid,slab,block,post,rod,sphere,shadeAt,quad,tile,panel,disc,loop,stairs,section,pitchY as Y,storey as fh,libX as X,mat,materials,plus} from './core.js'
import {label,common,special,fill,line,ellipse,print,seedNoise,clouds,canvas} from './surfaces.js'
import {white,brick,gray,steel,ink,railing,windowAt,vent,ac,door,roundPane,redTower,roof,canopy,banner,longWall,notice,skywalk} from './parts.js'
import {lockerMaterials,backWall} from './lockers.js'
import {roundSign} from './identity.js'
import {classroomCenter} from './academic.js'
const blue='#6d9dcb',navy='#3971a6',ivory='#eee7d8',rim='#7d8583',foot='#353637',paper='#f7f2e1'
function rounded(x,y,z,w,h,d,r,m,c,n=4){
 let ps=[]
 for(let i=0;i<4;i++){
 let a=(i===0||i===3)?1:-1,b=i<2?1:-1
 for(let j=0;j<=n;j++){
 let t=i*H+j*H/n
 ps.push([x+a*(w/2-r)+r*cos(t),y,z+b*(d/2-r)+r*sin(t)])
 }
 }
 let center=[x,y+h/2,z],p=[0,h*.5,0]
 for(let i=0;i<ps.length;i++){
 let u=ps[i],v=ps[(i+1)%ps.length]
 quad(center,plus(v,p),plus(u,p),null,m,c)
 quad(plus(v,p,-1),plus(u,p,-1),plus(u,p),plus(v,p),m,c,.88)
 }
 quad([x-w/2+r,y-h*.5,z-d/2+r],[x+w/2-r,y-h*.5,z-d/2+r],[x+w/2-r,y-h*.5,z+d/2-r],[x-w/2+r,y-h*.5,z+d/2-r],m,c,.74)
}
function workbook(x,y,z,a,open=false){
 at(x,y,z,a,()=>{
 const c=choose(['#5085a8','#edba84','#5a936f','#a494ab','#d35544'])
 if(open){
 box(0,.013,0,.367,.02,.258,paper)
 tile(.09,.025,.003,.173,.241,'试卷')
 tile(-.09,.025,.003,.174,.237,'试卷')
 box(0,.024,0,.002,.003,.24,'#ad9e8a')
 }else{
 box(0,.012,0,.182,.024,.256,paper)
 box(0,.026,0,.187,.002,.26,c)
 box(-.094,.013,0,.004,.026,.26,c)
 tile(.005,.028,-.03,.137,.142,'试卷')
 }
 })
}
function bottle(x,y,z,s=1){
 post(x,y,z,.031*s,.187*s,'Clear',12)
 for(let i=0;i<=6;i++)post(x,y+.02*s+i*.024*s,z,.032*s,.005*s,'Clear',12)
 post(x,y+.18*s,z,.031*s,.023*s,'Clear',12,.015*s)
 post(x,y+.201*s,z,.017*s,.022*s,'#d7cecf',10)
 post(x,y+.081*s,z,.032*s,.041*s,'#1d5d43',12)
 panel(x,y+.103*s,z+.032*s,.027*s,.012*s,paper)
}
function desk(x,z,i,j){
 let h=.766,tint=choose(['#79a4cf','#769dc1','#83a7ca','#7d9ec5'])
 at(x,0,z,rr(-.017,.017),()=>{
 block(0,.39,.081,.665,.779,.584)
 shadeAt(0,.001,.13,.972,1.045)
 rounded(0,h-.02,0,.663,.047,.455,.042,'Enamel',tint,3)
 box(0,h-.058,-.007,.621,.065,.383,'Enamel',navy,null||.97,47)
 box(0,h-.124,-.021,.559,.126,.333,navy)
 panel(0,h-.125,.151,.459,.095,'#243541')
 for(let k=0;k<3;k++)box(rr(-.047,.03),h-.162+k*.018,.115,.287,.016,.126,k===0?'#d8b078':paper)
 rod([-.23,h+.009,-.16],[.035,h+.009,-.16],.005,'#5083b3',6)
 if(i%3===1)rod([-.125,h+.018,-.148],[.042,h+.018,-.148],.005,'#3d5260',5)
 for(let s of [-1,1]){
 let xx=s*.222
 rod([xx,.051,-.222],[xx,.051,.216],.026,ivory,7)
 for(let t of [-1,1])box(xx,.038,t*.207,.072,.068,.093,foot)
 post(xx,.052,.012,.028,.62,ivory,7)
 post(xx,.413,.012,.03,.032,foot,7)
 rod([xx,.591,-.138],[xx,.591,.173],.019,ivory,6)
 box(xx,.354,-.017,.023,.042,.329,ivory)
 }
 for(let k=0;k<6;k++){
 let xx=(k-2.5)*.08
 rod([xx,.358,-.171],[xx,.358,.114],.005,steel,4)
 rod([xx,.36,-.171],[xx,.491,-.171],.005,steel,4)
 }
 for(let p of [-.174,.12])rod([-.222,.366,p],[.222,.366,p],.009,steel,4)
 rod([-.226,.49,-.173],[.225,.49,-.173],.008,steel,5)
 if(rng()<.56)workbook(rr(-.121,.085),h+.004,rr(-.04,.045),rr(-.14,.13),rng()<.58)
 if(rng()<.12)bottle(.243,h+.006,-.115)
 // Matching blue shell chair with slotted back and white tubular base
 at(rr(-.019,.015),0,rr(.405,.54),rr(-.059,.059),()=>{
 if(j===5)block(0,.41,.033,.389,.813,.397)
 let b=choose(['#5793c4','#609bc4','#689ec3','#6798bd'])
 rounded(0,.425,0,.415,.044,.372,.052,'Enamel',b,3)
 for(let s of [-1,1]){
 let xx=s*.143
 rod([xx,.039,-.165],[xx,.039,.168],.021,ivory,6)
 for(let t of [-1,1])box(xx,.033,t*.16,.068,.055,.073,foot)
 post(xx,.05,-.013,.023,.36,ivory,6)
 post(xx,.26,-.013,.025,.026,foot,6)
 rod([xx,.39,-.119],[xx,.39,.159],.02,ivory,6)
 rod([xx,.392,.16],[xx,.806,.224],.016,ivory,6)
 }
 rod([-.142,.149,-.013],[.142,.149,-.013],.015,ivory,6)
 for(let k=-2;k<=2;k++)box(k*.061,.45,-.009,.007,.004,.222,navy)
 for(let k=0;k<6;k++){
 let yy=.588+k*.038,zz=.191+k*.006
 box(0,yy,zz,.407,.03,.031,'Enamel',b,.94,51)
 }
 for(let s of [-1,1]){box(.18*s,.686,.204,.051,.224,.05,'Enamel',b)}
 rod([-.174,.808,.22],[.174,.808,.22],.023,'Enamel',7,true,.023,b)
 })
 })
}
function deskMaterials(){
 special('试卷',256,348,(g,w,h)=>{
 fill(g,'#f9f7ee',0,0,w,h)
 print(g,'高中阶段练习',w/2,28,15,'#343f45',2,common,700)
 for(let i=0;i<26;i++){
 let y=48+i*11
 line(g,'#767471',.65,18,y,rr(122,232),y)
 for(let j=0;j<27;j++)fill(g,'#696661',rr(17,230),y-3,rr(.5,3),2.4)
 }
 })
 mat('釉面砖','#ffffff',canvas(256,256,(g,w,h)=>{
 fill(g,'#e4d7c2',0,0,w,h)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)fill(g,'#f7ebda',i*64+.78,j*64+.78,62.71,62.71)
 seedNoise(g,w,h,3)
 }),[1.27,.89],{gloss:true,shininess:32,specular:0x161615})
 special('小黑板',512,358,(g,w,h)=>{
 fill(g,'#193b31',0,0,w,h);clouds(g,w,h,.042)
 const schedule=['一   二   三   四   五','语文  数学  英语  物理  语文','英语  历史  数学  数学  化学','物理  英语  地理  语文  数学','体育  语文  物理  英语  体育','数学  化学  语文  生物  英语','生物  音乐  化学  体育  班会']
 schedule.forEach((s,i)=>print(g,s,256,31+i*48,21,'#d1d2b3',4))
 seedNoise(g,w,h,8)
 })
 for(let k=0;k<4;k++)special('板面'+k,1024,384,(g,w,h)=>{
 fill(g,'#174239',0,0,w,h);clouds(g,w,h,.042)
 for(let j=0;j<118;j++){
 let x=rng()*w,y=rng()*h
 line(g,'#e4e8cb0b',rr(1,14),x,y,x+rr(-4,16),y+rr(20,260))
 }
 if(k===1){
 let row=['上午   9:00 ～ 11:30     语文','下午   2:00 ～  5:00     数学','上午   8:00 ～ 10:15     物理 / 历史','下午   3:00 ～  5:00     外语','上午   8:30 ～  9:45     化学','        11:00 ～ 12:15     地理','下午   2:30 ～  3:45     生物']
 row.forEach((t,i)=>print(g,t,395,73+i*36,20,'#e5e5cd',-.75))
 for(let i=0;i<5;i++){
 let x=682+i*64
 print(g,String(33-i),x,87,24,'#d5d6be')
 line(g,'#e2e6cb',2,x,112,x,229)
 for(let t of [-1,1])line(g,'#e2e6cb',2,x,116,x+t*7,129)
 print(g,String(40-i),x,253,24,'#f6efd3')
 }
 }
 seedNoise(g,w,h,10)
 })
 special('时钟',256,256,(g,w,h)=>{
 ellipse(g,'#dad9ce',128,128,128,128);ellipse(g,'#fffef0',128,128,119,119)
 for(let j=0;j<60;j++){
 let a=j*PI/30
 line(g,'#2a2421',1.56,128+103*sin(a),128-103*cos(a),128+112*sin(a),128-112*cos(a))
 if(j%5===0){
 g.font='22px Georgia';g.fillStyle='#372a24';g.textAlign='center';g.textBaseline='middle'
 g.fillText(String(j===0?12:j/5),128+87*sin(a),128-87*cos(a))
 }
 }
 line(g,'#282927',5,128,128,99,79);line(g,'#282927',3,128,128,107,42)
 line(g,'#943028',2,128,128,173,187)
 ellipse(g,'#372b21',128,128,5,5)
 },{alphaTest:.5})
 special('五星红旗',600,400,(g,w,h)=>{
 fill(g,'#df1323',0,0,w,h)
 function star(cx,cy,r,a){
 g.fillStyle='#ffde26';g.beginPath()
 for(let i=0;i<10;i++){
 let l=i%2?r*.381966:r
 g.lineTo(cx+l*cos(a+i*PI/5),cy+l*sin(a+i*PI/5))
 }
 g.closePath();g.fill()
 }
 star(100,100,60,-PI/2)
 for(let [x,y] of [[200,40],[240,80],[240,140],[200,180]])star(x,y,20,Math.atan2(100-y,100-x))
 })
}
function board(){
 const z=-4.247
 box(0,1.947,z,5.67,1.998,.142,'#242725')
 for(let i=0;i<=2;i++)box(2.782*(i-1),1.956,z+.104,.038,1.98,.081,steel)
 for(let k=0;k<3;k++)box(0,.999+.958*k,z+.087,5.624,.03,.051,steel)
 for(let j=0;j<4;j++)panel((j%2?1:-1)*1.394,1.478+.955*floor(j/2),z+.088,2.736,.92,'板面'+j)
 box(0,.936,z+.132,5.74,.053,.16,'#b5b4ac')
 for(let i=0;i<7;i++)rod([-1.77+i*.24,.978,-4.072],[-1.702+i*.24,.978,-4.072],.008,choose(['#efdcb0','#fffefa','#ffc5c5']),6)
 box(-1.78,.987,-4.113,.135,.033,.061,'#403e37')
 panel(-1.883,1.51,z+.121,.448,.291,'试卷')
 for(let k of [-1,1])box(-1.123+k*.046,1.678,z+.121,.054,.084,.037,'#373231')
 disc(0,1.978,z+.167,.193,'#5e5349',48)
 panel(0,1.978,z+.174,.391,.391,'时钟')
 panel(0,3.287,z,.924,.616,'五星红旗')
 box(3.531,1.95,-4.282,1.136,.866,.096,'#4d4941')
 panel(3.531,1.95,-4.228,1.089,.819,'小黑板')
 panel(3.825,2.649,-4.197,.304,.304,'时钟')
 for(let x of [3.15,3.51])panel(x,1.365,-4.262,.201,.271,'试卷')
 for(let x of [-3.53,3.48]){
 box(x,2.87,-4.219,.315,.387,.181,'#dbd8cf')
 for(let i=-4;i<=4;i++)box(x,2.83+i*.021,-4.121,.22,.012,.013,'#817f76')
 }
 post(4.12,.009,-4.13,.065,3.62,'#8f423b',9)
 for(let k=0;k<4;k++)post(4.12,.06+k*.97,-4.13,.075,.03,'#bcb4a8',8)
 // Cabinet and podium
 solid(3.49,.53,-4.011,1.036,1.06,.515,'Wood','#d8ce9c')
 for(let s of [-1,1]){
 box(3.49+s*.257,.53,-3.748,.498,.963,.024,'#b2793d')
 post(3.49+s*.057,.57,-3.707,.012,.117,steel,6)
 }
 slab(-.024,.108,-3.473,5.92,1.671,.108,'Wood')
 solid(-.13,.552,-3.278,1.757,.9,.712,'Wood')
 box(-.13,1.036,-3.276,1.917,.079,.806,'Wood')
 for(let x of [-.995,-.408,.155,.741])box(x,.893,-2.906,.044,.208,.033,steel)
 for(let y of [.782,.987])box(-.131,y,-2.9,1.794,.035,.039,steel)
 for(let x of [-.99,.735])box(x,.472,-2.91,.034,.74,.031,steel)
 disc(-.132,.888,-2.868,.093,'#f2ebdd',36)
 loop(-.132,.888,-2.865,.085,.005,'#862735',32)
 roundSign(-.132,.889,-2.857,.176)
 for(let x of [-.985,-.409,.152,.723])box(x,.882,-2.882,.04,.23,.023,'#f0ece0')
 for(let y of [.772,.994])box(-.129,y,-2.886,1.762,.036,.033,'#eeeae0')
 for(let s of [-1,1])box(-.25+s*.157,1.128,-2.985,.018,.123,.153,'#ebddbd')
 box(-.25,1.128,-2.906,.333,.123,.013,'#f3eade')
 for(let k=0;k<4;k++)rod([-.278+.035*k,1.12,-2.942],[-.346+.065*k,1.233+k*.011,-2.952],.009,k%2?'#942828':'#2a4562',7)
 box(-.52,1.133,-2.998,.114,.132,.12,'#5889bc')
 label(-.518,1.145,-2.936,.085,.052,'粉笔','#f1efdf')
 box(-.12,1.102,-3.314,.573,.049,.335,'#393a3b')
 box(.447,1.101,-3.354,.254,.056,.13,'#b9c6ac')
 post(-.824,1.09,-3.17,.041,.188,'#892c31',10)
 post(-.824,1.277,-3.17,.044,.032,steel,10)
 for(let i=0;i<4;i++)box(-.518,1.085+i*.026,-3.438,.231,.023,.177,paper)
}

function curtain(x,side,wide,drop=1.55){
 const top=3.305,h=top-.83,n=21
 // Pleats converge at a fabric tie, then fall freely.
 function pt(j,k){
 let t=j/n,v=k/8,pinch=Math.exp(-((v-.72)**2)/.019)
 return [x+side*(wide*t*(1-pinch*.84)-.055*pinch),top-h*v+.024*sin(j*1.7)*v,.159+.031*sin(j*1.66)+pinch*.042+.028*cos(k*.66)]
 }
 for(let j=0;j<n;j++)for(let k=0;k<8;k++){
 const A=pt(j,k),B=pt(j+1,k),C=pt(j+1,k+1),D=pt(j,k+1)
 quad(A,B,C,D,'窗帘',null,.85+.13*sin(j*1.61))
 }
 box(x+side*.02,top-.724*h,.21,.141,.052,.122,'#aa9c58')
}
function classWall(s,roomName='高x x班'){
 at(s*4.397,0,0,-s*H,()=>{
 let span=s>0?5.25:7.36,w=span/2,n=s>0?6:8
 const base='#d9d4c9'
 solid(0,.477,0,span,.946,.168,'釉面砖')
 solid(0,3.384,0,8.98,.48,.178,white)
 solid(0,1.94,0,span,2.126,.059,'Clear')
 box(0,.946,0,span+.12,.065,.299,'#b6a799')
 for(let j=0;j<=n;j++){
 let x=-w+j*span/n
 box(x,2.041,0,.065,2.213,.143,base)
 if(j%2===1){
 box(x-.046,1.81,.048,.033,1.677,.038,steel)
 box(x+.037,1.506,.077,.044,.122,.049,'#737066')
 }
 }
 for(let y of [.982,2.56,3.129])box(0,y,.011,span,.053,.152,base)
 if(s<0){
 for(let k of [-1,1]){
 solid(k*(w+(4.49-w)/2),1.567,0,4.49-w,3.16,.18,white)
 box(k*(w+(4.49-w)/2),.516,.096,4.49-w,1.026,.018,'釉面砖')
 }
 box(-3.91,2.512,.122,.795,1.117,.056,'#898e90')
 box(-3.91,2.512,.156,.735,1.049,.021,'#a6a8a6')
 label(-3.864,1.61,.164,.751,.228,'今天也要加油哦','#ffd85c','#396794',{font:common,weight:700,ratio:.86})
 }else{
 for(let k of [-1,1]){
 let x=3.459*k
 for(let [c,d] of [[2.753,.262],[4.269,.441]]){
 solid(c*k,1.588,0,d,3.173,.191,white)
 box(c*k,.524,.101,d,1.044,.024,'釉面砖')
 }
 door(x,.009,.041,1.169,2.399,ivory,'Alu',true)
 panel(x,2.799,.014,1.14,.724,'Clear')
 for(let j of [-1,1])box(x+.588*j,2.796,.016,.055,.715,.155,base)
 label(x,2.529,.086,.76,.163,roomName,'#b01b1c','#f8f3e2',{font:common,weight:700,ratio:.95})
 at(x,0,-.11,PI,()=>label(0,2.532,0,.808,.188,roomName,'#b01b1c','#f8f3e2',{font:common,weight:700,ratio:.96}))
 // Hinged door in the open position
 at(x+k*.518,0,.098,-k*1.57,()=>{
 let c=-k*.537
 solid(c,1.191,0,1.076,2.363,.056,'#eee8d5')
 for(let a of [0,PI])at(c,0,0,a,()=>{
 box(0,1.61,.036,.458,.758,.024,'#c8bca0')
 panel(0,1.61,.054,.403,.704,'Glass')
 for(let j of [-1,1])for(let [h,l] of [[.554,.799],[2.148,.186]]){
 box(j*.217,h,.041,.349,l,.017,'#cac2a8')
 box(j*.217,h,.057,.307,l-.04,.013,ivory)
 }
 box(-k*.438,1.037,.087,.072,.161,.067,steel)
 box(-k*.388,1.046,.116,.149,.025,.036,steel)
 })
 })
 }
 }
 box(0,3.33,.17,span+.31,.057,.108,'#b5ad98')
 for(let k of [-1,1])curtain(k*(w-.061),-k,s<0?.628:.443)
 if(s===-1)curtain(.096,1,.53)
 box(0,.052,.113,span,.09,.044,'#8b8172')
 })
}
function ceiling(){
 for(let z of [-3.62,-1.285,1.22,3.617]){
 for(let i of [-1,0,1]){
 if(i===0&&z<-3)continue
 let x=2.834*i
 for(let k of [-1,1])post(x+k*.526,3.323,z,.009,.278,ivory,5)
 box(x,3.311,z,1.463,.092,.324,'#bebdb5')
 box(x,3.253,z,1.412,.034,.302,'Daylight')
 for(let k=-8;k<=8;k++)box(x+k*.08,3.226,z,.012,.028,.313,steel)
 }
 }
 for(let z of [-2.37,.003,2.37])for(let x of [-1.47,1.47]){
 post(x,2.98,z,.021,.595,ivory,8)
 post(x,3.453,z,.119,.163,ivory,12,.146)
 post(x,2.944,z,.147,.152,ivory,16,.125)
 post(x,2.91,z,.089,.052,'#baaf94',12,.133)
 for(let k=0;k<3;k++)at(x,2.957,z,k*tau/3+z*.14,()=>{
 box(.384,0,0,.568,.035,.125,'#ebe6d8')
 box(.425,-.022,.05,.437,.014,.016,'#d6d1c2')
 })
 }
 for(let x of [-3.728,3.687]){
 rod([x,3.468,-4.382],[x,3.468,4.41],.036,'#bcbab0',8)
 for(let k=-1;k<=1;k++)box(x,3.531,k*3.06,.121,.152,.073,ivory)
 }
}
function shell(roomName='高x x班'){
 mat('窗帘','#c7c89a',null,null,{side:T.DoubleSide})
 slab(0,.006,0,8.84,8.97,.025,'Ceramic','#f7f6f1')
 for(let k of [-1,1]){
 solid(0,1.817,k*4.414,8.72,3.644,.151,white)
 box(0,.518,k*4.326,8.73,1.041,.036,'釉面砖')
 box(0,.05,k*4.31,8.8,.093,.041,'#ada493')
 classWall(k,roomName)
 }
 at(0,0,4.28,PI,backWall)
}
export function classroom(){
 section('19 恪勤楼 · 示范教室',()=>at(...classroomCenter,-H,()=>{
 deskMaterials();lockerMaterials();shell();ceiling();board()
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){
 let x=[-3.206,-2.5,-1.538,-.838,.818,1.529,2.51,3.217][i]
 let z=-2.078+.892*j+rr(-.014,.014)
 desk(x,z,i,j)
 }
 bottle(1.705,.778,-2.032,1.31)
 workbook(.937,.777,-1.207,-.067,true)
 box(-.968,.799,-1.076,.19,.055,.12,'#739f72')
 for(let k=0;k<3;k++)box(-.97,.841,-1.09+k*.009,.095,.061,.019,paper)
 }))
 section('19B 弘毅楼 · 二层教室',()=>at(-83,fh+.078,-54.5,H,()=>{
 shell();ceiling();board()
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){
 let x=[-3.181,-2.45,-1.482,-.761,.762,1.493,2.45,3.171][i]
 desk(x,-2.027+.895*j+rr(-.012,.01),i,j)
 }
 workbook(-.781,.773,-1.104,-.136,true)
 bottle(2.558,.783,.714,.995)
 }))
}

// The self-study classroom keeps the shared rear lockers and blackboard.
export function studyRoom(){
 at(0,0,4.28,PI,backWall)
 board()
 ceiling()
 for(let i=0;i<8;i++)for(let j=0;j<5;j++){
 const x=[-3.156,-2.445,-1.413,-.702,.702,1.413,2.445,3.156][i]
 desk(x,-1.983+.952*j+rr(-.015,.015),i,j)
 }
}
