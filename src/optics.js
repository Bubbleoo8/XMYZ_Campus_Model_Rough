import {T,materials,sceneModel} from './core.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {layout} from './layout.js'
import {dampLayer,wetGround} from './rain.js'

// Static geometry, analytical pools of bounced light. Coordinates use the same world axes as the meshes.
const clock={value:0}, party={value:0}, rain={value:0}
const direct=`
 uniform float evening;
 uniform float party;
 uniform float damp;
 varying vec3 campusPos;
 float lampFalloff(vec3 a, float r2){
 return r2/(r2+dot(a,a));
 }
 float lane(vec2 v) { return dot(v,v); }
 float wrap(float x,float v){return mod(x+v*.5,v)-v*.5;}
 void campus(inout vec3 light,vec3 diff, vec3 n){
 vec3 p=campusPos;
 float x=p.x,y=p.y,z=p.z;
 float dx=x+78.5,dy=mod(y+.01,3.85),dz=abs(z+71.5);
 float sun=1.-smoothstep(.93,1.87,evening),nt=1.-sun;
 bool court=abs(dx)<36.5 && dz<21.7 && y<26.92;
 bool hall=x>-55. && x<43. && z > -115. && z < -99.3 && y<23.;
 bool qin=(abs(x+74.)<4.5&&abs(z+88.5)<4.41&&y<7.622&&y>3.84);
 bool hong=(abs(x+83.)<4.5&&abs(z+54.5)<4.41&&y<11.50&&y>7.77);
 if(x> -44.1&&x< -34.8&&z> -114.54&&z< -106.06&&y>7.73&&y<11.55){
 float m=abs(x+39.5), windowZ=abs(z+110.3);
 float w=lampFalloff(vec3(wrap(z+110.12,2.47),y-10.87,wrap(x+39.56,2.65)),4.);
 light+=diff*(sun*vec3(.264,.235,.193)*(.85+.083*windowZ)+nt*(vec3(.68,.76,.92)+.52*w));
 }else if (qin||hong){
 // Light entering the north band of classroom windows. The glazing bars project into the room.
 float m=max(0.,qin?z+92.898:-z-50.102);
 float localX=qin?x+74.:-x-83.;
 vec2 u=vec2(localX-m*.435,y-(qin?3.85:7.70)+.307*m);
 float windowK=(1.-smoothstep(3.59,3.72,abs(u.x)))*smoothstep(.962,1.065,u.y)*(1.-smoothstep(3.08,3.23,u.y));
 float a=.028+m*.012;
 windowK*=.38+.62*smoothstep(.026,.026+a,abs(wrap(u.x,.92)));
 windowK*=.5+.5*smoothstep(.026,.026+a,abs(u.y-2.643));
 float litBy=max(0.,dot(n,vec3(-.41*(qin?1.:-1.),.3,-.87*(qin?1.:-1.))));
 float sunny=(.82+.57*evening)*sun*(1.-.73*damp)*(qin?1.:.82);
 float bounce=max(0.,.91-m*.125)*(.6+.4*max(0.,qin?-n.z:n.z));
 light*=.68+.27*smoothstep(.1,3.3,abs(m-4.398));
 light+=diff*sunny*(windowK*litBy*vec3(2.08,1.56,.83)+bounce*vec3(.58,.56,.47)+vec3(.082,.075,.064));
 if(nt>.0){
 float lightD=lampFalloff(vec3(wrap(localX,2.4),y-(qin?7.09:10.94),wrap(m-4.398,2.83)),3.8);
 light+=diff*(vec3(.79,.84,.88)+.51*lightD)*nt;
 }
 }else if(court||hall){
 float dist=hall?(-z-100.56):(dz-9.74);
 float depth=smoothstep(-.6,4.1,dist);
 float shadow=.98-depth*(.21+.41*smoothstep(2.22,3.71,dy));
 light*=mix(1.,shadow,sun);
 if(nt>.0){
 vec3 warm=vec3(1.,.77,.47),cool=vec3(.69,.85,1.);
 float lights=mix(.369,.815,step(.47,fract(.324*floor((x+119.)/9.)+.759*floor(y/3.85))));
 float k=lampFalloff(vec3(wrap(x+74.,9.)*.62,(dy-3.12)*.65,dist-1.54),5.2);
 float brightness=lights*mix(1.,.36,step(14.,y))*(.75+depth*.24);
 if(dist>-.05)light+=diff*(k*mix(warm,cool,.44)+mix(cool,warm,step(-71.5,z))*.64)*nt*brightness;
 if(!hall && dz<10.){
 float distX=min(min(abs(x+105.),abs(x+90.)),min(abs(x+73.),abs(x+61.)));
 light+=nt*diff*(warm*.63*lampFalloff(vec3(distX,y-6.97,dz-4.24),3.8)+cool*.146*exp(-.36*y));
 }
 }
 }
 if(x>-55. && x<-34.8 && z<-100.7 && z>-114.5 && y<11.55){
 float f=.63+.37*smoothstep(-114.,-102.,z);
 light*=f;light+=diff*(nt*.655+.235*sun*f)*vec3(.99,.845,.68);
 }
 if(nt>.001){
 if(abs(x+115.)<30. && z<52.){
 float rx=abs(x+115.),k=lampFalloff(vec3(rx-8.41,y-7.34,wrap(z+57.7,15.62)),4.4);
 light+=diff*nt*(k*vec3(.92,.718,.37)+.077*vec3(.85,.94,1.)+vec3(.47,.43,.31)*lampFalloff(p-vec3(-115,9.85,-78),63.));
 }
 if(z> -27. && z<.1 && abs(x+115.)<34.) {
 light+=nt*diff*(vec3(.43,.66,.81)*lampFalloff(p-vec3(-115,27.05,-10),226.)+vec3(.8,.62,.26)*lampFalloff(vec3(wrap(x+115.,3.86),y-26.79,z+5.7),5.));
 }
 if(x>-54. && x<85. && z>-91. && z<96.){
 vec3 l=vec3(.806,.88,1.);
 float u=lampFalloff(vec3(abs(x)-41.,(y-17.)*.64,abs(z)-24.),425.);
 light+=nt*diff*l*(u*.698+.113);
 }
 if(x>-60. && x<-28. && dz<7.8)light+=diff*nt*vec3(.32,.49,.58)*lampFalloff(p-vec3(-43,11.85,-71.5),42.);
 }
 // Mild colour bleeding from stonework at slab level
 if (y<9.32&&x> -45.&&x< -4.95&&z< -40.41&&z> -92.42){
 float depth=43.46-length(vec2(x,z+40.42));
 float ceilHeight=y<3.86?3.47:7.44;
 float tube=lampFalloff(vec3(wrap(x+34.,5.),y-ceilHeight,wrap(z+47.,4.27)),5.2);
 light*=1.-.24*smoothstep(0.,8.,depth)*sun;
 light+=diff*((vec3(.57,.72,.81)*tube+vec3(.176,.214,.241))*nt+sun*vec3(.07,.061,.031)*tube)*smoothstep(-1.,7.,depth);
 }
 if(x> -37.&&x< -9.&&z> -99.&&z< -70.&&y<4.){
  float ambient=smoothstep(-98.,-83.,z);
  light*=.95-.232*ambient;
  float shop=lampFalloff(p-vec3(-18.83,3.02,-77.85),7.);
  light+=diff*shop*(sun*.74+nt*1.09)*vec3(1.,.856,.614);
 }
 if(damp>0. && n.y>.42 && ((y<.27)||(abs(y-3.85)<.133)||(abs(y-9.42)<.14))){
  float w=sin(p.x*2.12+cos(p.z*3.2))*sin(p.z*3.86+p.x*1.18);
  light*=.745+.045*w;
 }
 float base=min(abs(y),abs(y-9.42)+step(x,-53.)*12.);
 light*=.885+.115*smoothstep(.0,1.64,base);
 }
`
function setupMaterial(m){
 const alu=m.name==='Alu',glass=m.name==='Glass'||m.name==='BlueGlass'||m.name==='NightGlass'||m.name==='Atrium glass'
 const polished=alu||glass||m.name==='Enamel'||m.name==='Marble'||m.name==='釉面砖'
 m.onBeforeCompile=(shader)=>{
 shader.uniforms.evening=clock
 shader.uniforms.party=party
 shader.uniforms.damp=rain
 shader.vertexShader='varying vec3 campusPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 campusPos=(modelMatrix*vec4(transformed,1.)).xyz;
 `)
 shader.fragmentShader=direct+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 campus(outgoingLight,diffuseColor.rgb,wn);
 `+(polished?`
 vec3 dir=normalize(campusPos-cameraPosition);
 vec3 r=reflect(dir,wn);
 float fresnel=pow(1.-abs(dot(dir,wn)),3.);
 vec3 env=mix(vec3(.185,.159,.133),vec3(.65,.82,.97),smoothstep(-.1,.29,r.y));
 env*=mix(1.,.16,smoothstep(1.0,2.0,evening));
 `+(alu?`
 float y=r.y;
 env*=.58+.44*smoothstep(-.2,-.02,y)+.47*smoothstep(.4,.48,y)+.47*smoothstep(.78,.81,y)-.48*smoothstep(.16,.21,y)+.35*pow(abs(y),12.);
 env+=vec3(.9,.755,.48)*pow(max(0.,dot(r,normalize(vec3(-.6,1.,.54)))),30.);
 outgoingLight=outgoingLight*.37+env*.73;
 `:glass?`
 outgoingLight+=env*vec3(.47,.744,.79)*(.16+fresnel*.58)*smoothstep(-.4,.43,r.y);
 `:`
 outgoingLight+=env*(.046+fresnel*.346)*smoothstep(-.1,.57,r.y);
 `):'')+'\n#include <opaque_fragment>')
 }
 m.customProgramCacheKey=()=>'light_'+[+polished,+alu,+glass].join('_')
}
function leafMaterial(m){
 m.onBeforeCompile=shader=>{
 shader.uniforms.evening=clock
 shader.fragmentShader='uniform float evening;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #ifdef USE_MAP
 vec4 leaf=texture2D(map,vMapUv);
 float rim=smoothstep(.03,.77,leaf.a);
 vec3 body=leaf.rgb/max(.33,pow(leaf.a,.89));
 diffuseColor*=vec4(body*(1.+.24*(1.-rim)),leaf.a);
 #endif
 `).replace('#include <opaque_fragment>',`
 vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
 float top=.5+.5*nWorld.y;
 float day=1.-smoothstep(1.,1.99,evening);
 outgoingLight+=diffuseColor.rgb*(.028+(.213+.044*top)*day);
 outgoingLight*=vec3(1.024,1.025,1.041);
 #include <opaque_fragment>
 `)
 }
 m.customProgramCacheKey=()=>'campusLeaves'
}
let mirror
export function optics(world,res=1024){
 for(let m of Object.values(materials)){
 if(['Flowers','Leaves','Palm','TreesFar'].includes(m.name)){leafMaterial(m);continue}
 if(['Contact','WindowShadow','Clear','Hedge','山林','街区'].includes(m.name))continue
 if(m.userData?.localLight===false)continue
 setupMaterial(m)
 }
 const shader={...Reflector.ReflectorShader,
 fragmentShader:`
 uniform vec3 color; uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
 vec3 lit=texture2DProj(tDiffuse,vUv).rgb;
 vec3 window=lit*color+color*vec3(.022,.067,.064);
 gl_FragColor=vec4(window,1.);
 #include <colorspace_fragment>
 }`}
 mirror=new Reflector(new T.PlaneGeometry(34.39,29.36),{color:0xa8e4e2,textureWidth:res,textureHeight:Math.round(res*.74),multisample:0,clipBias:.00004,shader})
 mirror.position.set(-115,31.384,-2.227);mirror.rotation.y=Math.PI
 mirror.renderOrder=2;world.add(mirror);dampLayer(world,res)
}
export function prepareReflection(camera,j,quality){
 clock.value=j===3?0:j;party.value=layout;rain.value=Number(j===3)
 const p=camera.position
 wetGround(p,quality>0&&j===3)
 mirror.visible=j!==3&&quality>0&&p.z< -2.24&&p.z> -117&&Math.abs(p.x+115)<79&&p.y<68
 if(mirror.visible)mirror.material.uniforms.color.value.set(j===2?0x9cc8d3:j===1?0xa6d6dd:0xa8e4e2).multiplyScalar(j===2?.54:1.16)
}

