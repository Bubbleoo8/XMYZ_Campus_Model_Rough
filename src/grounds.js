import {PI,H,cos,sin,abs,rr,choose,setSeed,at,box,solid,slab,block,post,rod,quad,tile,panel,stairs,section,pitchY as Y,mat} from './core.js'
import {label,canvas,ellipse,seedNoise,clouds,common,fill,line,special} from './surfaces.js'
import {shrub,bloom,palm,lamp,tree,planter,hedge} from './garden.js'
import {white,steel,railing,windowAt,door,canopy,notice,longWall} from './parts.js'

function stonework(g,w,h){
 fill(g,'#857d70',0,0,w,h)
 let pts=[]
 for(let j=0;j<10;j++){
 let row=[]
 for(let i=0;i<9;i++){
 let raw=[w/8*i+rr(-15,15)+(j%2)*14,h*j/9+rr(-16,16)]
 if(i===0||i===8)raw[0]=i*w/8
 if(j===0||j===9)raw[1]=j*h/9
 row.push(raw)
 if(j*i>0){
 let [a,b,c,d]=[pts[i-1],pts[i],raw,row[i-1]]
 let k=rr(.7,1.21)
 g.beginPath()
 for(let p of [a,b,c,d])g.lineTo(...p)
 g.closePath();g.fillStyle='rgb('+[191*k,185*k,163*k].join(',')+')';g.fill()
 g.lineWidth=3;g.strokeStyle='#81796f';g.stroke()
 line(g,'#fff7de7f',3,a[0]+1,a[1]+2,b[0]-1,b[1]+2)
 }
 }
 pts=row
 }
 clouds(g,w,h,.05,8,64);seedNoise(g,w,h,35,5)
}
function stadiumGround(){
 solid(.012,4.445,86.775,99.665,8.891,13.314,'挡土石')
 // Stone wall and training ladders below the roofed court.
 at(-49.64,Y,27.13,H,()=>{
 box(0,-.52,-.623,60.93,9.76,1.291,'挡土石')
 box(0,4.394,-.531,61.36,.263,1.498,'Granite','#ad9180')
 for(let i=0;i<10;i++){
 let x=(i-4.5)*5.54
 if(i<8){
 for(let j of [-1,1])post(x+j*.59,.029,.454,.052,3.003,'#265884',7)
 for(let k=0;k<9;k++)rod([x-.591,.32+k*.322,.45],[x+.591,.32+k*.322,.45],.026,'#20699b',6)
 for(let t of [1.04,2.773])rod([x-.592,t,.02],[x-.592,t,.46],.037,'#263e6a',6)
 }
 planter(x+2.689,.678,2.154,1.262,0,.38)
 if(i%2===0)tree(x+2.686,.388,.653,rr(5.7,7.866),rr(4.932,6.553),1)
 else shrub(x+2.683,.411,.64,.858,1.471)
 }
 })
 for(let z of [-36,-28,-21,-13,-6,62,69]){
 planter(-49.127,z,1.328,5.05,Y,.416)
 hedge(-49.127,Y+.419,z,1.166,4.782,.758)
 tree(-49.127,Y+.431,z,rr(5.054,8.462),5.413,1)
 }
 for(let z of [-38.98,-30.65,-18.188]){
 planter(-52.714,z,3.459,3.17,3.856,.521)
 tree(-52.714,4.425,z,11.223,5.393,2)
 lamp(-54.327,3.873,z,PI)
 }
 for(let s of [-1,1]){
 let z=s<0?-62.434:55.362
 let length=s<0?10.482:35.886
 slab(59.31,Y-.098,z,18.856,length,.416,'Granite')
 solid(59.09,4.003,z,18.56,7.86,length-.18,'挡土石')
 for(let i=0;i<(s<0?2:6);i++){
 let x=52.481+rr(-1.33,2.54),zp=z-length*.5+i*5.88+1.68
 tree(x,Y-.074,zp,rr(8.4,14.3),rr(9,11),1)
 }
 planter(51.022,z,1.75,length-.61,Y-.066,.231)
 at(51.022,Y+.143,z,H,()=>hedge(0,0,0,length-.88,1.71,.813,true))
 block(49.87,Y+.52,z,.23,1.25,length)
 }
 for(let j=0;j<=14;j++){
 let x=-46.3+j*6.654,z=91.34-abs(x)*.151
 if(abs(x)>27)z-=3.85
 planter(x,z,6.525,2.328,Y,.415)
 hedge(x,Y+.429,z,6.341,2.122,.76)
 tree(x,Y+.42,z,rr(8.72,13.45),rr(9.12,13.82),1)
 }
 railing(0,Y,93.763,99.86,1.216,2.542,3,1,true)
 for(let [x,z,d] of [[-49.87,-10.881,44.91],[-49.87,84.821,18.151],[68.52,-62.434,10.48],[68.52,55.36,35.886]])at(x,Y,z,H,()=>railing(0,0,0,d,1.089,2.62,3,1,true))
}
function pavedGround(){
 // A 3.85 m terrace carries the two teaching wings and the library forecourt.
 const street=3.85
 slab(-132.296,street,-34.1,156.643,131.674,4.012,'Granite','#dededb')
 slab(-129.35,street,-130.136,140.2,60.423,4.018,'Granite','#ccccc2')
 slab(-51.056,street,-28.007,5.882,41.428,4.013,'Granite','#d4d4ca')
 slab(-52.89,street,-71.662,2.47,48.56,4.101,'Granite')
 for(let z of [-96.181,-47.677,-40.977,-28.581]){
 let x=z<-95?-77.73:-67.147
 tile(x,street+.009,z,24.266,.269,'Granite','#c09784')
 }
 tile(-39.57,.002,-84.799,34.741,48.885,'Granite')
 tile(-9.349,.008,-95.44,94.034,19.833,'Granite')
 tile(-20.416,.003,-59.026,47.514,38.48,'Granite')
 // Retaining wall and opening for the return to the undercroft.
 for(let i=0;i<7;i++){
 let z=-92.271+i*6.475
 at(-51.669,0,z,H,()=>{
 box(0,1.882,0,6.446,3.768,.3,white)
 windowAt(0,1.923,.206,4.917,1.884,6,.877)
 box(-3.044,1.908,.171,.407,3.816,.554,white)
 })
 }
 for(let i=0;i<4;i++){
 let x=-85.75+7.937*i
 planter(x,-40.303,7.886,3.389,street+.012,.361)
 tree(x,street+.389,-40.31,rr(8.623,12.714),rr(6.728,9.67),1)
 hedge(x,street+.431,-40.317,7.812,3.194,.611)
 }
 for(let z of [-82.9,-69.67,-59.41,-46.692,-26.19,-18.3]){
 let x=-171.933
 planter(x,z,4.096,6.718,street,.361)
 tree(x,street+.417,z,rr(10.513,14.213),rr(7.09,9.24),1)
 hedge(x,street+.43,z,4.012,6.611,.816)
 }
 for(let i=0;i<8;i++){
 let x=-172.445+rr(-2.6,2.178),z=-77.661+i*12
 tree(x,street+.002,z,rr(10.767,15.297),rr(9.67,11.785),1)
 }
 for(let i=0;i<5;i++)tree(-186.521,street,25.119+i*11.786,14.133,10.217,0)
 for(let j of [-150,-137,-126,-113,-89,-76]){
 for(let z of [29.789,83.267])tree(j,0,z,rr(12.517,16.785),rr(9.461,12.17),1)
 }
 // Wenyuan Road runs obliquely to the gate. Only the near frontage is represented.
 at(-115,street+.092,-127.46,.55,()=>{
 slab(0,-.054,0,304,24.06,.439,'Granite','#d1c9b8')
 tile(0,.001,0,304,16.46,'Asphalt')
 for(let v of [-8.13,-.124,.144,8.13])tile(0,.008,v,304,.089,abs(v)<1?'#eab84d':'#e3e0d5')
 for(let i=0;i<44;i++)for(let k of [-1,1])tile(-147+i*6.78,.01,k*4.09,2.889,.08,'#dedfd7')
 for(let x of [1.5,103.7])for(let i=0;i<12;i++)tile(x,.021,-7.714+1.401*i,7.463,.51,'#e4e1d9')
 for(let x=-127;x<139;x+=15){
 let z=-9.648
 post(x,0,z,.106,7.047,steel,8,.077)
 rod([x,6.643,z],[x,7.329,z+2.483],.079,steel,7)
 box(x,7.27,z+2.816,.379,.163,.997,'#727574')
 box(x,7.161,z+2.804,.297,.083,.931,'Daylight')
 if(abs(x)<6||abs(x-103)<8)continue
 tree(x+2.565,-.02,z-.251,rr(7.376,10.392),rr(5.01,9.584),1)
 }
 })
 // Additional high-ground vegetation, behind the diamond tower.
 for(let j=0;j<8;j++){
 let x=22.94+j*4.534,z=-85.89+j*1.782
 tree(x,.021,z,rr(12.587,17.413),rr(8.155,11.21),1)
 }
}
export function groundwork(){
 setSeed(345611)
 mat('挡土石','#ffffff',canvas(512,512,stonework),[4.9,3.631])
 section('20 场地下层 · 挡墙与树阵',stadiumGround)
 section('21 校道 · 连廊与绿化',pavedGround)
}
