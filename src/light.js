import {T,PI,H,tau,cos,sin,clamp,sceneModel,materials,rr,rng,section} from './core.js'
import {canvas,clouds,fill,ellipse,seedNoise} from './surfaces.js'
import {FinishPass} from './post.js'
import {optics,prepareReflection} from './optics.js'
let pass=null, quality=2
export function setQuality(q){quality=q}
export const world=new T.Scene(), camera=new T.PerspectiveCamera(50,1,.09,1700)
export const hemi=new T.HemisphereLight(0xf4f9ff,0xc5c1b9,1.57)
export const sun=new T.DirectionalLight(0xfff0d6,2.36)
export let renderer,skydome,time=0,mode=1
let sx=0,sz=0,sy=0,shadowWidth=0
export const lighting=[
 {name:'晴日',sun:[-86,109,59],color:0xfff3df,power:3.36,ambient:1.73,up:0xe0efff,dn:0xdfc9bb,haze:0xcedeef,near:108,far:1160,zen:0x2375cd,edge:0xb3d2f5,cloud:.565,lit:0},
 {name:'夕照',sun:[-140,54,47],color:0xffcb8e,power:3.05,ambient:1.17,up:0xc2dcff,dn:0xf9c598,haze:0xffdcc1,near:81,far:803,zen:0x5575aa,edge:0xffd2a0,cloud:.56,lit:.18},
 {name:'晚自习',sun:[47,100,-140],color:0x9aaaff,power:.21,ambient:.29,up:0x8daded,dn:0x886669,haze:0x373e5e,near:47,far:510,zen:0x081433,edge:0x686383,cloud:.39,lit:1},
 {name:'雨后',sun:[-42,145,63],color:0xf2f6ff,power:.61,ambient:2.31,up:0xdce7f9,dn:0xb5b4ac,haze:0xc7d4e2,near:63,far:484,zen:0x8a9aaa,edge:0xd9e1ec,cloud:.93,lit:.11}
]
export function init(view){
 renderer=new T.WebGLRenderer({canvas:view,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false})
 renderer.outputColorSpace=T.SRGBColorSpace
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 world.add(hemi,sun,sun.target,sceneModel)
 sun.castShadow=true
 sun.shadow.mapSize.set(4096,4096)
 sun.shadow.normalBias=.026
 sun.shadow.bias=-.00013
 sun.shadow.radius=2
 Object.assign(sun.shadow.camera,{near:2,far:810})
 let tex=canvas(1024,1024,(g,w,h)=>{fill(g,'#999999',0,0,w,h);clouds(g,w,h,.56,4,16);clouds(g,w,h,.239,32,64);clouds(g,w,h,.11,128,256);clouds(g,w,h,.039,512,512)})
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 skydome=new T.Mesh(new T.SphereGeometry(1230,48,24),new T.ShaderMaterial({
 side:T.BackSide,fog:false,depthWrite:false,
 uniforms:{sunDir:{value:new T.Vector3()},zenith:{value:new T.Color()},horizon:{value:new T.Color()},mixCloud:{value:.5},solar:{value:new T.Color()},cloudMap:{value:tex},t:{value:0}},
 vertexShader:`varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 dir;
 uniform vec3 horizon,zenith,sunDir,solar;
 uniform float mixCloud,t;
 uniform sampler2D cloudMap;
 void main(){
 vec3 ray=normalize(dir);
 float h=max(.0,ray.y),s=max(.0,dot(ray,normalize(sunDir)));
 float blend=1.-exp(-3.2*h); vec3 color=mix(horizon,zenith,pow(blend,.88));
 vec2 uv=ray.xz/(h+.045)*vec2(.147,.272)+.00008*t;
 float a=texture2D(cloudMap,uv).r*.6+texture2D(cloudMap,uv*2.05+.08).r*.27+texture2D(cloudMap,uv*4.15-.33).r*.13;
 float cloud=smoothstep(.507,.675,a)*mixCloud*smoothstep(.01,.158,h);
 color=mix(color,horizon*1.2,cloud);
 color+=solar*(.33*pow(s,7.)+.4*pow(s,70.)+.6*pow(s,300.)+smoothstep(.99990,.99997,s)*1.4);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`
 }))
 skydome.frustumCulled=false;skydome.renderOrder=-999
 world.add(skydome);world.fog=new T.Fog(0xd5e3f1,65,615)
}
export function resize(w,h,r=1){renderer.setPixelRatio(r);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
export function setTime(j,force=false){
 time=j
 const l=lighting[time]
 sun.color.set(l.color);sun.intensity=l.power
 hemi.color.set(l.up);hemi.groundColor.set(l.dn);hemi.intensity=l.ambient
 world.fog.color.set(l.haze);world.fog.near=l.near;world.fog.far=l.far
 let u=skydome.material.uniforms
 u.sunDir.value.fromArray(l.sun).normalize();u.zenith.value.set(l.zen);u.horizon.value.set(l.edge)
 u.mixCloud.value=l.cloud;u.solar.value.set(l.color).multiplyScalar(time===2?.14:time===3?.06:1)
 if(materials.NightGlass)materials.NightGlass.emissiveIntensity=l.lit*.77
 if(materials.Lit)materials.Lit.emissiveIntensity=.38+l.lit*1.2
 if(materials.Daylight)materials.Daylight.emissiveIntensity=.24+l.lit*.96
 shadowWidth=0
}
export function shadow(x,y,z,w){
 if(Math.abs(x-sx)<w*.10&&Math.abs(z-sz)<w*.10&&Math.abs(y-sy)<6&&w===shadowWidth)return
 sx=x;sy=y;sz=z;shadowWidth=w
 sun.position.fromArray(lighting[time].sun).normalize().multiplyScalar(370).add(new T.Vector3(x,y,z))
 sun.target.position.set(x,y,z)
 let l=w*.5
 Object.assign(sun.shadow.camera,{left:-l,right:l,top:l,bottom:-l})
 sun.shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
}
export function render(t=0){
 const alt=Math.max(0,camera.position.y-23)
 let near=Math.max(.105,Math.min(23,alt*.119))
 if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}
 world.fog.near=lighting[time].near+alt*1.64
 world.fog.far=lighting[time].far+alt*1.48
 skydome.position.copy(camera.position)
 skydome.material.uniforms.t.value=t
 if(!pass){
 optics(world,quality===0?512:1152)
 pass=new FinishPass(renderer)
 }
 prepareReflection(camera,time,quality)
 if(quality>0)pass.paint(world,camera,time,quality)
 else renderer.render(world,camera)
}

