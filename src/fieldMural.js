import {PI,H,rr,sin,cos,rng,choose,section,post,rod,at,block,panel,quad,box,storey as F,pitchY as y} from './core.js'
import {fill,line,ellipse,seedNoise,special} from './surfaces.js'
import {tree,hedge,planter} from './garden.js'

// Repainted wave-and-campus motif on the low wall. This is an interpretation
// based on its distant silhouettes, independent of the anniversary banners.
export function paintMural(){
 return special('跑道 · 蓝色校园彩绘',2048,128,(g,w,h)=>{
  fill(g,'#e5deca',0,0,w,h)
  for(let i=0;i<7;i++){
   const x=126+i*293,roof=rr(26,68)
   let base=i%3===1?'#c29153':'#517794'
   g.save();g.translate(x,roof)
   if(i%3===0){
    fill(g,base,-75,5,132,73)
    for(let j=0;j<14;j++)fill(g,'#f6efd9',-72+j*9,14,5,51)
    fill(g,'#6d5052',-84,-1,151,12)
    fill(g,'#945240',-81,11,19,61)
    fill(g,'#985343',42,11,19,61)
   }else if(i%3===1){
    fill(g,base,-23,0,46,73)
    ellipse(g,'#e5e2d6',0,19,12,12)
    for(let side of [-1,1]){
     const a=side<0?-83:23
     for(let j=0;j<4;j++){
      fill(g,base,a,14+13*j,60,10)
      fill(g,'#fff9dc',a+4,15+13*j,52,6)
     }
    }
   }else{
    for(let j=0;j<4;j++){
     const a=j*21+21
     fill(g,'#416981',-a,14*j,2*a,10)
     fill(g,'#dd9162',-a-6,14*j,2*a+12,4)
    }
   }
   g.restore()
  }
  for(let j=0;j<4;j++){
   g.fillStyle=['#96b7c5','#76aec8','#3788ae','#284978'][j];g.beginPath();g.moveTo(-5,h)
   for(let x=-5;x<w+6;x+=4)g.lineTo(x,77+12*j+sin(x*.024+j*.73)*12+sin(x*.012+j*1.19)*16+rr(-4,4))
   g.lineTo(w+5,h);g.closePath();g.fill()
  }
  for(let i=0;i<260;i++)ellipse(g,choose(['#9dcfd4','#e0ece5','#f1ae42','#74b2c5']),rr(0,w),rr(87,127),rr(.7,7.2),rr(.6,2.1),rr(-.91,.91))
  seedNoise(g,w,h,16)
 },{cast:false})
}
export function screenTrees(){
 // Planted on the terrace below the track, so the crown is visible from the turf.
 for(const [x,z,base,h,w] of [
 [-50.52,-46.37,3.87,10.64,6.21],[-49.52,-53.89,0,14.15,7.25],[-48.48,-58.72,0,14.84,8.94],
 [-46.092,-63.24,.025,15.30,8.84],[-44.77,-65.07,.03,13.41,6.62],
 [-42.811,-79.34,.014,14.83,8.285],[-37.99,-83.27,.01,16.024,8.79],[-34.6,-83.766,.016,14.689,7.81]]){
  planter(x,z,1.83,1.94,base,.287)
  hedge(x,base+.31,z,1.71,1.85,.541)
  tree(x,base+.312,z,h,w,2)
 }
}

