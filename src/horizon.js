import {T,PI,H,tau,cos,sin,abs,rr,rng,setSeed,choose,floor,min,max,hypot,clamp,at,box,post,rod,sphere,quad,tile,panel,section,pitchY as Y,mat,materials} from './core.js'
import {canvas,fill,line,ellipse,clouds,seedNoise} from './surfaces.js'
import {tree,hedge} from './garden.js'
const power=Math.pow
function facade(g,w,h){
 // A repeating set of apartment bays and balcony grilles for the background only.
 fill(g,'#e8e7e0',0,0,w,h)
 let nx=6,ny=6,step=w/nx,f=h/ny
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
 let x=i*step,y=j*f
 fill(g,'#32323f20',x,y,step,6)
 let wide=i%3===1,bay=wide?step*.852:step*.658
 let u=x+(step-bay)/2,v=y+14
 fill(g,'#443f3c84',u-3,v-3,bay+6,f*.556+7)
 fill(g,'#fbf8ed',u,v,bay,f*.54+1)
 let n=wide?6:4
 for(let k=0;k<n;k++){
 let col=choose(['#4c535c','#57554e','#5f6667','#6d7778','#353c48','#3f4347','#374456','#76828c'])
 fill(g,col,u+2+k*bay/n,v+2,bay/n-2,f*.54-3)
 if(rng()<.4)fill(g,'#f5ecd976',u+3+k*bay/n,v+3,bay/n*.66,f*.54-6)
 }
 line(g,'#f0eee9',2,u,v+20,u+bay,v+20)
 fill(g,'#504c4935',u,v,bay,7)
 fill(g,'#45424043',u-4,v+f*.54+4,bay+12,5)
 fill(g,'#f7f4f0',u-7,v+f*.54,bay+12,4)
 if(wide){
 fill(g,'#57586565',u-6,v+f*.373,bay+12,.22*f)
 for(let k=0;k<19;k++)line(g,'#eaeae5',2,u+k*bay/18,v+f*.37,u+k*bay/18,v+f*.61)
 line(g,'#fdfaf3',3,u-4,v+.37*f,u+bay+4,v+.37*f)
 }
 if(rng()>.34){
 let ax=x+step-33,ay=y+f*.56
 fill(g,'#21253156',ax+4,ay+3,32,24)
 fill(g,'#e2dfd7',ax,ay,31,23)
 ellipse(g,'#4c5155',ax+11,ay+11.5,9.3,9.3)
 for(let i=0;i<6;i++)line(g,'#c1c4c2',1,ax+2,ay+4+i*3,ax+21,ay+4+i*3)
 }
 }
 clouds(g,w,h,.023);seedNoise(g,w,h,7)
}
function canopy(g,w,h){
 fill(g,'#253922',0,0,w,h)
 for(let i=0;i<3175;i++){
 let x=rng()*w,y=rng()*h,r=rr(3.4,16.4),k=rr(.59,1.24)
 ellipse(g,'#081c1163',x+r*.4,y+r*.35,r,r*.82)
 ellipse(g,'rgb('+[69*k,94*k,45*k].join(',')+')',x,y,r,r*.78)
 for(let l=0;l<19;l++)ellipse(g,choose(['#2c412170','#9eb26466','#a5ae7469','#31463365']),x+rr(-r,r*.46),y+rr(-r*.79,r*.58),rr(1,4),rr(1,3))
 }
 clouds(g,w,h,.069);seedNoise(g,w,h,21,8)
}
function terrainMats(){
 mat('街区','#ffffff',canvas(768,576,facade),[24,18.9],{cast:false})
 mat('山林','#ffffff',canvas(512,512,canopy),[84,84],{cast:false,side:T.DoubleSide})
 mat('远景','#ffffff',null,null,{cast:false,side:T.DoubleSide})
 mat('山石','#ffffff',canvas(256,256,(g,w,h)=>{fill(g,'#a69b88',0,0,w,h);clouds(g,w,h,.19);seedNoise(g,w,h,35,4)}),[8,8],{cast:false})
 for(let name of ['远景','山石','街区','山林'])materials[name].userData.localLight=false
}
function tower(x,y,z,yaw,bays,n,style,col,depth=14.18){
 at(x,y,z,yaw,()=>{
 let d=depth,w=bays*4,h=n*3.15,c=col||choose(['#d3cabb','#dcd5cd','#eedcc8','#afbdc5','#dadbd4','#c5cacb']),m='远景'
 box(0,h/2,0,w,h,d,'街区',c,[.66,.69,.98,1])
 box(0,h+.082,0,w+.59,.33,d+.68,m,c)
 let sx=rr(-.21,.21)*w
 box(sx,h+1.245,-.83,min(w*.63,8),2.644,7.57,m,c)
 box(sx,h+2.608,-.83,min(w*.63,8)+.246,.264,7.82,m,'#cbc9c6')
 for(let f of [-1,1])at(0,0,0,f===1?0:PI,()=>{
 let z=d/2
 if(style===0)return
 if(style===1){
 for(let i=0;i<=n;i+=2)box(0,i*3.15+.32,z+.052,w+.13,.38,.36,m,'#d2d4cc')
 for(let k of [-1,1])box(k*(w/2-.763),h/2,z+.144,1.086,h,.52,m,'#dcd8cf')
 }else if(style===2){
 let a=w/2-1.48
 for(let j of [-1,1]){
 box(j*a,h/2,z+.13,2.897,h,.381,m,c)
 box(j*a,h+.302,z,3.315,1.14,1.06,m,'#824a3d')
 }
 for(let i=0;i<=n;i++)box(0,i*3.15,z+.18,w-2.18,.166,.41,m,'#e5dfdc')
 }else{
 for(let s of [-1,1]){
 box(s*(w*.25),h/2,z,1.17,h,.648,m,c)
 for(let i=0;i<n;i++){
 box(s*(w*.323),i*3.15+.165,z+.08,w*.32,.24,.572,m,'#eeebe1')
 box(s*(w*.323),i*3.15+.858,z+.379,w*.32,.175,.088,m,c)
 }
 }
 box(0,h/2,z+.053,2.538,h,.453,m,'#a49b94')
 }
 for(let i=0;i<n;i+=3){
 if(rng()<.4)box(w*.257,i*3.15+1.587,z+.37,.626,1.044,.54,m,'#cecfca')
 }
 })
 if(style===2){
 box(0,h+.353,0,w+.64,.86,d+.61,m,'#854b40')
 for(let k of [-1,1])at(0,0,0,k===1?0:PI,()=>{
 let a=w/2+.41,b=d/2+.42,c=a*.63
 quad([-a,h+.78,b],[a,h+.78,b],[c,h+2.7,0],[-c,h+2.7,0],'Roof','#b88076',1,[w/6,1.42])
 quad([a,h+.78,b],[a,h+.78,-b],[c,h+2.7,0],null,'Roof','#bb7974',1,[d/6,1.5])
 })
 }
 if(n>11)for(let i=0;i<=5;i++){
 let x=w*(i/5-.5)
 box(x,h+.682,d*.48,.172,1.389,.166,m,c)
 if(i<5)box(x+w/10,h+1.332,d*.48,w/5,.165,.152,m,c)
 }
 if(n>8)for(let k=-2;k<=2;k++){
 box(k*1.83,h+.59,d*.35,1.312,.776,1.094,m,'#6c7073')
 }
 })
}
function suburbs(){
 // The outer city is an impression of the skyline, not mapped individual addresses.
 const back='#f0eee8'
 for(let [x,z,a,b,f,t,c] of [
 [-102,-168,.11,5,16,3,'#adafb0'],[-71,-187,.05,5,15,3,'#a7b0b7'],
 [29,-171,-.13,8,10,1,back],[59,-144,-.25,5,12,3,back],[79,-137,-.3,5,12,3,'#e2deda'],
 [116,-118,-.76,6,14,3],[164,-92,-1.25,5,17,1],[184,-99,-1.29,5,16,3],
 [175,-3,-1.56,6,13,1,'#ded6c5'],[208,4,-1.66,7,12,3,'#e6d6bf'],
 [-239,-73,1.66,6,10,3],[-244,-44,1.66,7,8,3],[-238,12,1.7,8,10,1],
 [-257,43,1.7,8,12,1],[-249,91,1.31,8,9,2],
 [-216,123,2.49,8,8,2],[-177,131,3,7,9,2],[-122,115,3.22,6,8,1],
 [-86,115,3.17,8,9,3],[-47,126,3.19,7,8,2],[-12,136,3.06,6,8,2],
 [22,143,3.01,7,8,2],[59,133,2.94,6,6,2],[96,137,2.86,6,6,2],[121,109,2.61,6,8,1],
 [-159,-144,.06,7,7,3],[-205,-138,.02,8,11,1],[-235,-161,.09,6,13,1]
 ])tower(x,z>100?4:-.22,z,a,b,f,t,c)
 for(let j=0;j<2;j++)for(let i=0;i<16;i++){
 let x=-317+i*38,z=-218-j*64
 tower(x,-.15,z+rr(-7,7),rr(-.29,.27),choose([4,5,6,7,8]),floor(rr(7,18)),j===0?1:0)
 }
 for(let j=0;j<14;j++)tower(-308+rr(-8,8),0,-171+32*j,1.53,6,floor(rr(6,16)),1)
 for(let j=0;j<11;j++)tower(-254+40*j,rr(3,12),171+rr(-7,18),PI+rr(-.24,.24),floor(rr(5,9)),floor(rr(5,9)),0)
 for(let j=0;j<8;j++)tower(254+rr(-13,17),0,-204+j*38,-1.6,7,floor(rr(5,14)),0)
}
function relief(a,t){
 let bump=(m,r)=>Math.exp(-(((a-m)/r)**2))
 let ht=39+sin(a*3.7)*6+sin(a*11.68)*3+sin(a*23.43)*1.57
 ht+=bump(.581,.154)*28.1+bump(.416,.38)*7+bump(-.162,.349)*30+bump(-.871,.255)*22+bump(1.12,.236)*15+bump(1.85,.227)*29
 ht+=sin(a*16+t*.37)*3.25+cos(a*5.58-t*.46)*2.8
 ht+=2.66*sin(37*a+1.2*t)+1.49*sin(80*a-.75*t)
 let r=319+24*sin(a*2.34)+sin(a*6.47)*15
 let radius=r+t*10.2+102*clamp((-a-.115)*2)+45*clamp((a-1.48)*2)
 let y=ht*clamp(1-(t/14)**2)+rr(-2,2.84)
 return [sin(a)*radius,y,cos(a)*radius]
}
function mast(x,y,z,h){
 at(x,y,z,.37,()=>{
 const m='远景',c='#808687'
 let dh=h/6
 for(let s of [-1,1])for(let i of [-1,1]){
 let p=(j,k=s)=>[k*(2.83-j*.407),j*dh,i*(2.43-j*.323)]
 rod(p(0),p(6),.117,m,4,false,.069,c)
 for(let j=0;j<6;j++){
 rod(p(j),p(j+1,-s),.046,m,3,false,.045,c)
 rod(p(j),p(j,-s),.058,m,3,false,.041,c)
 }
 }
 for(let k of [.71,.87])for(let s of [-1,1]){
 let a=[0,h*k-1.678,0],b=[s*5,h*k,0]
 rod(a,b,.092,m,4,false,.062,c)
 rod([0,h*k,0],b,.085,m,4,false,.063,c)
 }
 })
}
function mountains(){
 const N=233,F=27
 let prev=[]
 for(let j=0;j<=F;j++){
 let row=[]
 for(let i=0;i<=N;i++){
 let angle=-1.497+4.35*i/N
 let p=relief(angle,j-14);row.push(p)
 if(j>0&&i>0){
 let a=prev[i-1],b=prev[i],c=p,d=row[i-1]
 let u=i*.127,v=j*.119
 quad(a,b,c,d,'山林',choose(['#d6d9c5','#e6ebcd','#e9ebd9','#c4cdcf']),rr(.81,1.19),[.127,.119,u,v])
 if(j<18&&j>2){
 for(let f=0;f<2;f++){
 let t=rng(),s=rng()
 let pt=a.map((v,k)=>((1-s)*(a[k]*(1-t)+b[k]*t)+s*(d[k]*(1-t)+c[k]*t)))
 let [x,y,z]=pt,r=rr(4.27,11.83),lx=cos(angle)*r/2,lz=-sin(angle)*r/2
 if(y>13){
 quad([x-lx,y-1.49,z-lz],[x+lx,y-1.49,z+lz],[x+lx,y+r*.94,z+lz],[x-lx,y+r*.94,z-lz],'TreesFar',choose(['#e1e1da','#96b198','#d5d098','#a1a883']),rr(.36,.95))
 }
 }
 }
 }
 }
 prev=row
 }
 for(let i=0;i<30;i++){
 let a=rr(.453,.678),k=rr(-7.15,-.93)
 let [x,y,z]=relief(a,k),r=rr(3.23,9.2)
 sphere(x,y+2,z,r,r*.83,r*.61,'山石',7,4,choose(['#d7b59b','#e3cbb1','#ae8c7b']),rr(.54,1.04),.18)
 }
 for(let a of [-.187,-.006,.23,1.31,1.82,1.989]){
 let [x,y,z]=relief(a,0);mast(x,y-3,z,rr(17,25))
 }
}
function fringe(){
 // Vegetated surroundings. Tree detail falls away beyond the campus.
 for(let i=0;i<32;i++)tree(-259+i*12,0,-202+rr(-3,3),rr(7,13),rr(6,11),0)
 for(let i=0;i<38;i++){
 let z=rr(96.2,105)
 tree(-224+i*8.7,z>99?4.5:1,z,rr(12,21),rr(10,16),0)
 }
 for(let i=0;i<49;i++)tree(-252+i*8.5,rr(1,5),rr(144,158),rr(12,20),rr(12,20),0)
 for(let i=0;i<28;i++)tree(rr(109,117),1,-134+9.62*i,rr(10,17),rr(9.1,16.43),0)
 for(let i=0;i<29;i++)tree(-225+rr(-3,3),0,-129+i*8,rr(9,16),rr(8,16),0)
}
export function surroundings(){
 setSeed(10242)
 terrainMats()
 section('远景 · 地貌',()=>{
 tile(-60,-.359,0,2240,2240,'远景','#7c8d72')
 box(-67,2.166,142,390,4.682,84,'远景','#677852')
 mountains()
 })
 section('远景 · 街区',suburbs)
 section('远景 · 林带',fringe)
 section('远景 · 街景与坡地',neighbourhood)
}

// Context only. These low blocks use a separate material for efficient culling and are 
// deliberately omitted in the editable campus export.
function neighbourhood(){
 const blocks=['#d8cbb2','#fbf8e9','#e3d8c7','#d0c1ba','#f0e4d1','#e8cebd','#dfd6c9']
 function quarter(cx,y,cz,angle,n,space,deep,storeys,green=true){
 at(cx,y,cz,angle,()=>{
 for(let k=0;k<n;k++){
 let x=(k-(n-1)*.5)*space,c=choose(blocks),w=space*rr(.66,.938),d=deep*rr(.74,.97),h=(storeys+floor(rr(-2,2.45)))*3.05
 let z=rr(-1.63,1.82)
 if(k%7===4&&n>6){
 for(let s of [-.27,.27])tree(x+s*space,0,z,rr(10,18),rr(8.88,14.171),0)
 continue
 }
 at(x,0,z,rr(-.065,.065),()=>{
 box(0,h*.5-.507,0,w,h+1.014,d,'街区',c)
 box(0,h-.052,0,w+.535,.334,d+.525,'远景','#b9ada1')
 box(0,h+.114,0,w-.236,.251,d-.255,'远景',choose(['#b6aaa0','#93877a','#978e85','#bbbbb8']))
 for(let a of [-1,1]){
 box(0,h+.34,a*d*.5,w+.243,.582,.257,'远景',c)
 box(w*.5*a,h+.34,0,.257,.582,d,'远景',c)
 }
 let px=rr(-.217,.193)*w,pz=rr(-.164,.127)*d
 box(px,h+1.339,pz,4.734,2.487,4.133,'远景',c)
 box(px,h+2.651,pz,5.144,.187,4.623,'远景','#ada293')
 for(let j=0;j<(k&3);j++)post(.42*w-1.947*j,h+.259,-d*.31,.706,1.447,'远景',8,.698,'#9a9a99')
 if(k%3===1){
 for(let i=1;i<h/3;i++)box(0,3.05*i-.313,.5*d,w-.38,.262,1.157,'远景',c)
 }
 })
 if(green)for(let a of [-1,1])tree(x+rr(-6,6),0,a*(deep*.5+1.74),rr(7.23,14.886),rr(5.8,12.068),0)
 }
 })
 }
 // Layers of old and new residential blocks straddle the slope.
 quarter(-77,2.7,103.53,-.186,6,18.65,13.221,6)
 quarter(-130,1.72,80.746,.074,4,19.676,16.8,6)
 quarter(-177,1.21,72.39,.426,3,16.645,17.681,7)
 quarter(-167.66,2,47.382,.175,4,17.318,13.91,5)
 quarter(47.445,1.34,112.58,.106,5,17.157,13.513,6)
 quarter(-205.04,3.79,1.41,-1.431,7,16.536,14.154,6)
 quarter(144.581,0,15.941,1.679,9,21.946,15.273,7)
 quarter(173.21,1.667,58.797,1.844,4,17.015,13.742,5)
 quarter(27,1.877,-132.627,.112,3,16.315,11.552,8)
 // A frontage across Wenyuan Road.
 at(-115,0,-127.46,.55,()=>{
 quarter(0,3.868,-24.583,0,10,21.84,16.026,5)
 })
 for(let [x,z,y,w,d] of [[-186.284,-29.977,3.865,40.014,64.861],[-122.499,77.3,2.476,125.925,32.227],[65,-86,.115,72,83],[77.672,65,.276,58,56],[28,-132,2.242,26,11]]){

 box(x,y-2.521,z,w,5.006,d,'远景','#657550')
 }
 for(let i=0;i<30;i++){
 let z=-108.3+i*6.308
 let x=108.027-abs(z+10)*.47
 for(let k of [0,1])tree(x+rr(3.317,9.755)+11.735*k,0,z+rr(-3.5,2.6),rr(10.6,18.43),rr(9.352,14.548),0)
 }
 for(let i=0;i<29;i++){
 let x=-210+5.324*i
 tree(x,1.883,71.873+rr(-1.517,4.42),rr(9,18),rr(10.42,15.175),0)
 }
 for(let k=0;k<31;k++)tree(-198.192+rr(2.18,12.752),3.845,-66.9+k*4.174,rr(9,16),rr(7.726,13.934),0)
 for(let i=0;i<17;i++){
 let x=-104+i*4.013
 let z=-142.516-.583*(x+80)
 tree(x,3.681,z,rr(9.922,13.685),rr(7.643,10.67),0)
 }
}
