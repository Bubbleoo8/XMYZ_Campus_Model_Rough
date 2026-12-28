import {T} from './core.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'

// One planar reflection per frame. It follows the local slab, never projecting a
// second-floor reflection on the pavement below it. The noise lives in metres.
const shader={
 ...Reflector.ReflectorShader,
 vertexShader:`
 uniform mat4 textureMatrix;
 varying vec4 coord;
 varying vec3 worldPos;
 void main(){
  worldPos=(modelMatrix*vec4(position,1.)).xyz;
  coord=textureMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 uniform sampler2D tDiffuse;
 varying vec4 coord;
 varying vec3 worldPos;
 float hash(vec2 v){
  vec3 p=fract(v.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 float noise(vec2 v){
  vec2 i=floor(v),a=fract(v);a=a*a*(3.-2.*a);
  return mix(mix(hash(i),hash(i+vec2(1,0)),a.x),mix(hash(i+vec2(0,1)),hash(i+1.),a.x),a.y);
 }
 void main(){
  vec2 v=worldPos.xz;
  bool track=worldPos.y>9.;
  bool low=worldPos.y<1.;
  float q=length(vec2(v.x,max(0.,abs(v.y)-40.42)));
  if(track && (q>48.21||q<35.74))discard;
  float edge=(track?1.-smoothstep(47.55,48.21,q):1.);
  float d=length(worldPos-cameraPosition);
  float wet=noise(v*.69)*.52+noise(v*2.925)*.28+noise(v*6.65)*.132+noise(v*25.5)*.068;
  float puddle=smoothstep(.432,.625,wet);
  float fresnel=pow(1.-clamp(abs(cameraPosition.y-worldPos.y)/d,.0,1.),3.);
  float k=(.076+.328*puddle)*(.61+.985*fresnel)*edge;
  k*=1.-smoothstep(28.,68.,d);
  vec2 rough=vec2(noise(v*vec2(27.,68.)),noise(v*vec2(59.,47.)))-.5;
  vec2 st=coord.xy/coord.w+rough*(.003+.008*(1.-puddle));
  vec2 b=vec2(.0014,.0025)*(1.-puddle*.7);
  vec3 L=texture2D(tDiffuse,st).rgb*.48;
  L+=.13*(texture2D(tDiffuse,st+b).rgb+texture2D(tDiffuse,st-b).rgb+texture2D(tDiffuse,st+vec2(b.x,-b.y)).rgb+texture2D(tDiffuse,st+vec2(-b.x,b.y)).rgb);
  L=clamp(L,vec3(0.),vec3(.97));
  gl_FragColor=vec4(L*(low?.73:.95),clamp(k*(low?1.25:.89),0.,.53));
  #include <colorspace_fragment>
 }`
}
let puddles
export function dampLayer(scene,res){
 if(puddles)return
 puddles=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:res,textureHeight:Math.round(res*.68),multisample:0,clipBias:.000002,shader})
 puddles.rotation.x=-Math.PI/2
 puddles.material.transparent=true
 puddles.material.depthWrite=false
 puddles.renderOrder=15
 puddles.visible=false
 scene.add(puddles)
}
export function wetGround(p,enabled){
 puddles.visible=enabled&&p.y<45
 if(!puddles.visible)return
 if(p.z<-65&&p.z>-114&&p.x> -49&&p.x<39&&p.y<9.40){
  puddles.scale.set(46,14.91,1)
  puddles.position.set(-25,.067,-92.623)
 }else if(p.z<-29&&p.z>-109&&p.x< -49.8&&p.x> -134){
  puddles.scale.set(38.5,21.2,1)
  puddles.position.set(-77.462,3.887,-71.50)
 }else if(p.y>9.50&&p.x>-77&&p.x<84&&Math.abs(p.z)<115){
  puddles.scale.set(98.8,181.12,1)
  puddles.position.set(0,9.471,0)
 }else puddles.visible=false
}

