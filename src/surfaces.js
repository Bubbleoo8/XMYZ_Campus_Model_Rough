import {T,PI,rr,rng,tau,choose,mat,at,box,tile,panel,materials,texSizes,clamp,setSeed} from './core.js'
export function canvas(w,h,paint){
 let a=document.createElement('canvas');a.width=w;a.height=h
 let g=a.getContext('2d',{willReadFrequently:true})
 paint(g,w,h)
 return new T.CanvasTexture(a)
}
export function seedNoise(g,w,h,amount=10,rgb=1){
 let img=g.getImageData(0,0,w,h),d=img.data
 for(let i=0;i<d.length;i+=4){
 let k=(rng()+rng()+rng()-1.5)*amount
 d[i]+=k+rr(-rgb,rgb);d[i+1]+=k;d[i+2]+=k+rr(-rgb,rgb)
 }
 g.putImageData(img,0,0)
}
export function clouds(g,w,h,alpha=.1,s=4,end=64){
 const tmp=document.createElement('canvas'),tg=tmp.getContext('2d')
 for(let k=s;k<=end;k*=2){
 tmp.width=tmp.height=k+2
 let im=tg.createImageData(k+2,k+2),Ar=im.data,l=Array.from({length:k*k},()=>Math.floor(rr(0,255)))
 for(let x=0;x<k+2;x++)for(let y=0;y<k+2;y++){
 let i=(x+y*(k+2))*4
 Ar[i]=Ar[i+1]=Ar[i+2]=l[(x%k)+(y%k)*k];Ar[i+3]=255
 }
 tg.putImageData(im,0,0);g.globalAlpha=alpha
 g.drawImage(tmp,1,1,k,k,0,0,w,h)
 }
 g.globalAlpha=1
}
export function fill(g,color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
export function line(g,c,w,x1,y1,x2,y2){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
export function ellipse(g,col,x,y,w,h,a=0){
 g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fill()
}
function masonry(g,w,h,nx,ny,mode){
 let red=mode==='red',granite=mode==='stone',bw=w/nx,bh=h/ny
 fill(g,red?'#c19a88':granite?'#989993':'#b4a98d',0,0,w,h)
 let gap=red?.78:1.45
 for(let j=0;j<ny;j++){
 for(let i=-1;i<nx;i++){
 let k=Math.round(rr(-1,1)*(red?10:granite?6:4)),x=(i+(j%2)*(mode==='floor'?0:.5))*bw,y=j*bh
 let color=red?[168+k,72+k,56+k]:granite?[205+k,204+k,197+k]:[239+k,227+k,205+k]
 fill(g,'rgb('+color.join(',')+')',x+gap*.55,y+gap*.65,bw-gap,bh-gap)
 fill(g,red?'#64352868':'#ffffff88',x+gap,y+gap,bw-gap,red?.95:1.5)
 fill(g,red?'#ffe4c849':'#3f433450',x+gap,y+bh-gap,bw-gap,red?.75:1)
 }
 }
 clouds(g,w,h,red?.023:.018)
 seedNoise(g,w,h,red?12:granite?17:3,red?4:1)
 if(red)for(let j=0;j<800;j++)fill(g,'#44251c0d',rr(0,w),rr(0,h),rr(.4,2.4),rr(1,30))
}
function turf(g,w,h,natural){
 fill(g,natural?'#649346':'#93b94c',0,0,w,h)
 clouds(g,w,h,.046)
 for(let i=0;i<105000;i++){
 let x=rng()*w,y=rng()*h
 line(g,choose(natural?['#51632599','#9ab95aa9','#264422aa','#49652d90']:['#5d752677','#374c1989','#deeb8299','#f8e48f55','#5159318f']),rr(.45,1.9),x,y,x+rr(-2,2),y+rr(-4,.2))
 }
 seedNoise(g,w,h,natural?24:35,5)
}
function plaster(g,w,h){
 fill(g,'#f7f6f1',0,0,w,h)
 clouds(g,w,h,.015,4,128);seedNoise(g,w,h,7)
 for(let i=0;i<150;i++)fill(g,'rgba(74,69,41,.02)',rr(0,w),rr(0,h),rr(.3,3),rr(5,140))
}
function tiles(g,w,h){
 fill(g,'#352d2b',0,0,w,h)
 for(let j=0;j<16;j++)for(let i=0;i<32;i++){
 let x=i*w/32,y=j*h/16
 let grad=g.createLinearGradient(x,y,x+w/32,y)
 grad.addColorStop(0,'#534940');grad.addColorStop(.25,'#897970');grad.addColorStop(.41,'#6e625a');grad.addColorStop(.67,'#352f2a');grad.addColorStop(1,'#4c443e')
 fill(g,grad,x,y,w/32,h/16-1.4)
 fill(g,'#241f1f8d',x,y,w/32,2.5)
 }
 clouds(g,w,h,.025);seedNoise(g,w,h,11)
}
function wallGlass(g,w,h){
 let G=g.createLinearGradient(0,0,0,h)
 G.addColorStop(0,'#63808c');G.addColorStop(.46,'#3e5965');G.addColorStop(.7,'#49646b');G.addColorStop(1,'#25363b')
 fill(g,G,0,0,w,h)
 for(let i=0;i<w;i+=w/8){
 let a=rr(.01,.17)
 fill(g,'rgba(15,22,21,'+a+')',i,0,w/8,h)
 if(rng()>.5){
 let n=rr(.15,.8)*w/8
 for(let x=0;x<n;x+=3)fill(g,'rgba(208,214,195,'+rr(.12,.38)+')',i+x,0,3,h)
 }
 fill(g,'#e3f9ff8c',i,0,1.7,h)
 }
 for(let j=0;j<45;j++){
 let ht=rr(.1,.68)*h
 fill(g,'rgba(8,17,24,.09)',rr(0,w),h-ht,rr(3,60),ht)
 }
 for(let i=0;i<18;i++)fill(g,'#1e303140',0,i*(h/18),w,1.1)
 seedNoise(g,w,h,3)
}
function wood(g,w,h){
 fill(g,'#90452e',0,0,w,h)
 for(let i=0;i<530;i++){
 let k=rr(-30,30),y=rng()*h
 g.strokeStyle='rgba('+(140+k)+','+(60+k)+','+(30+k)+',.43)';g.lineWidth=rr(1,3)
 g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.33,y+rr(-6,5),w*.66,y+rr(-6,5),w,y);g.stroke()
 }
 clouds(g,w,h,.02);seedNoise(g,w,h,5)
}
function stem(g,w,h){
 fill(g,'#81705c',0,0,w,h)
 for(let i=0;i<520;i++)line(g,choose(['#46352165','#b39e7f77','#60513d66']),rr(.5,3.4),i,0,i+rr(-8,8),h)
 clouds(g,w,h,.05);seedNoise(g,w,h,21)
}
function hedge(g,w,h){
 fill(g,'#203716',0,0,w,h)
 for(let i=0;i<38700;i++){
 let x=rng()*w,y=rng()*h,k=rr(.6,1.25)
 ellipse(g,'rgb('+[63*k,94*k,32*k].join(',')+')',x,y,rr(2,6),rr(4,10),rng()*PI)
 }
 clouds(g,w,h,.03);seedNoise(g,w,h,11)
}
function ao(g,w,h){
 let grad=g.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5)
 grad.addColorStop(0,'rgba(19,18,14,.85)');grad.addColorStop(.44,'rgba(28,23,22,.59)');grad.addColorStop(.78,'rgba(28,20,14,.15)');grad.addColorStop(1,'rgba(10,10,15,0)')
 fill(g,grad,0,0,w,h)
}
function glazed(g,w,h){
 let G=g.createLinearGradient(0,0,0,h)
 G.addColorStop(0,'#336277');G.addColorStop(.37,'#457e83');G.addColorStop(.45,'#3d8791');G.addColorStop(.84,'#83ada1');G.addColorStop(1,'#15423d')
 fill(g,G,0,0,w,h)
 for(let i=0;i<12;i++){
 fill(g,'rgba(1,27,29,'+rr(.04,.2)+')',i*w/12,0,w/12,h)
 for(let j=0;j<4;j++)fill(g,'rgba(18,38,36,'+rr(.05,.2)+')',i*w/12,j*h/4,w/12,h/4)
 }
 seedNoise(g,w,h,2)
}
function freckle(base,amt){return (g,w,h)=>{fill(g,base,0,0,w,h);clouds(g,w,h,.03);seedNoise(g,w,h,amt,amt*.12)}}
export function surfaces(){
 setSeed(7727)
 mat('Paint','#ffffff');mat('Enamel','#ffffff',null,null,{gloss:true,shininess:35,specular:0x373839})
 mat('Iron','#ffffff',null,null,{pbr:true,roughness:.47,metalness:.32})
 mat('Alu','#d2d3ce',null,null,{gloss:true,specular:0x9f9f99,shininess:60})
 mat('Porcelain','#faf9f3',canvas(512,512,plaster),[3,3])
 mat('Brick','#ffffff',canvas(1024,1024,(g,w,h)=>masonry(g,w,h,16,56,'red')),[3.92,3.92])
 mat('Granite','#ffffff',canvas(1024,1024,(g,w,h)=>masonry(g,w,h,6,12,'stone')),[5.4,5.4])
 mat('Ceramic','#ffffff',canvas(512,512,(g,w,h)=>masonry(g,w,h,8,8,'floor')),[4,4],{gloss:true,shininess:20,specular:0x191817})
 mat('Marble','#ffffff',canvas(512,512,freckle('#743d39',14)),[2.5,2.5],{gloss:true,shininess:90,specular:0x404040})
 mat('Asphalt','#ffffff',canvas(512,512,freckle('#585759',25)),[3.4,3.4])
 mat('Roof','#ffffff',canvas(512,512,tiles),[5,5])
 mat('Sand','#ffffff',canvas(512,512,freckle('#e2c496',32)),[3,3])
 mat('Track','#ffffff',canvas(512,512,freckle('#b25041',23)),[3,3])
 mat('Rubber','#ffffff',canvas(512,512,freckle('#f9f9f9',24)),[3,3])
 mat('Turf','#ffffff',canvas(512,512,(g,w,h)=>turf(g,w,h,false)),[1.9,1.9])
 mat('Grass','#ffffff',canvas(512,512,(g,w,h)=>turf(g,w,h,true)),[2.2,2.2])
 mat('Wood','#ffffff',canvas(512,256,wood),[1.1,.46],{gloss:true,specular:0x27211e,shininess:38})
 mat('Bark','#ffffff',canvas(512,512,stem),[1,2.6])
 mat('Hedge','#ffffff',canvas(512,512,hedge),[1.6,1.6])
 mat('Glass','#ffffff',canvas(512,192,wallGlass),null,{gloss:true,shininess:65,specular:0x434645,cast:false})
 mat('BlueGlass','#ffffff',canvas(512,512,glazed),null,{gloss:true,shininess:90,specular:0x678388,cast:false})
 mat('Clear','#96b0a3',null,null,{pbr:true,metalness:.12,roughness:.17,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,cast:false})
 mat('NightGlass','#ffffff',canvas(512,192,wallGlass),null,{gloss:true,shininess:25,cast:false,emissive:0xffebb8,emissiveIntensity:0})
 mat('Lit','#fffcda',null,null,{emissive:0xffedc0,emissiveIntensity:.38,cast:false})
 mat('Daylight','#fffffd',null,null,{emissive:0xeafaff,emissiveIntensity:.3,cast:false})
 mat('Contact','#ffffff',canvas(128,128,ao),null,{cast:false,transparent:true,depthWrite:false,opacity:.72,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 mat('WindowShadow','#ffffff',canvas(128,128,(g,w,h)=>{
 let edge=g.createLinearGradient(0,0,0,h);edge.addColorStop(0,'#201a18b0');edge.addColorStop(.18,'#301f1145');edge.addColorStop(.8,'#301f1100');edge.addColorStop(1,'#301f1133');fill(g,edge,0,0,w,h)
 }),null,{transparent:true,depthWrite:false,cast:false})
}
const Kai='"STXingkai","华文行楷","KaiTi","楷体",serif'
export const common='"Microsoft Yahei","PingFang SC",sans-serif'
export function print(g,text,x,y,size,col,letter=0,face=Kai,weight=400,vertical=false){
 g.font=weight+' '+size+'px '+face;g.fillStyle=col
 g.textAlign='center';g.textBaseline='middle'
 let list=Array.from(text)
 for(let i=0;i<list.length;i++){
 let j=(i-(list.length-1)*.5)*(size+letter)
 g.fillText(list[i],x+(vertical?0:j),y+(vertical?j:0))
 }
}
export function label(x,y,z,w,h,txt,color='#eec578',bg=null,opt={}){
 let {v=h>w,font=Kai,weight=400,ratio=.84,raised=false,lit=false}=opt
 let key='铭牌 '+txt+color+(bg||'')+(v?'v':'h')+(lit?'L':'')
 if(!materials[key]){
 const k=Math.min(1600/Math.max(w,h),172/Math.min(w,h)),W=Math.max(32,Math.round(w*k)),HH=Math.max(32,Math.round(h*k))
 const tex=canvas(W,HH,(g,w,h)=>{
 if(bg)fill(g,bg,0,0,w,h)
 let len=Array.from(txt).length,ss=v?h/len:w/len,sz=Math.min((v?w:h)*ratio,ss*.98)
 if(raised){
 g.shadowBlur=sz*.036;g.shadowColor='#30190688';g.shadowOffsetX=sz*.018;g.shadowOffsetY=sz*.05
 print(g,txt,w*.5+sz*.018,h*.5+sz*.022,sz,'#59371d',ss-sz,font,weight,v)
 g.shadowColor='transparent'
 }
 print(g,txt,w*.5,h*.5,sz,color,ss-sz,font,weight,v)
 })
 mat(key,'#ffffff',tex,null,{alphaTest:bg?0:.34,side:T.DoubleSide,cast:!bg&&raised,emissive:lit?0xffffff:0,emissiveMap:lit?tex:null,emissiveIntensity:lit?.56:0})
 }
 panel(x,y,z,w,h,key)
}
export function special(name,w,h,paint,opt={}){
 if(!materials[name]) mat(name,'#ffffff',canvas(w,h,paint),null,{side:T.DoubleSide,...opt})
 return name
}

