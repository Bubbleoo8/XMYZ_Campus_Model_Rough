import {T} from './core.js'

const vertexShader=`
 varying vec2 tex;
 void main(){tex=uv; gl_Position=vec4(position.xy,0.,1.);}
`
const depth=`
 varying vec2 tex;
 uniform sampler2D zMap;
 uniform vec2 dx;
 uniform vec2 proj;
 uniform float zNear,zFar;
 float viewZ(vec2 uv){
 float z=textureLod(zMap,uv,0.).x;
 return zNear*zFar/((zNear-zFar)*z+zFar);
 }
 vec3 viewPos(vec2 uv){
 float z=viewZ(uv);
 return vec3((uv*2.-1.)*proj,-1.)*z;
 }
`
const aoShader=depth+`
 float noise(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
 }
 void main(){
 vec3 p=viewPos(tex);
 float z=-p.z;
 if(z>=360.){gl_FragColor=vec4(1.);return;}
 vec3 a=viewPos(tex+vec2(dx.x,0.))-p, b=p-viewPos(tex-vec2(dx.x,0.));
 vec3 c=viewPos(tex+vec2(0.,dx.y))-p, d=p-viewPos(tex-vec2(0.,dx.y));
 vec3 n=cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d);
 n*=inversesqrt(max(1e-18,dot(n,n)));
 float hash=noise(gl_FragCoord.xy);
 float angle=hash*6.2831853;
 vec2 dir=vec2(cos(angle),sin(angle));
 mat2 stepR=mat2(-.7373689,.6754903,-.6754903,-.7373689);
 float occ=0.;
 float size=clamp(.30+z*.071, .34,4.23);
 float radius=min(.147, size/(z*2.*proj.y));
 vec2 inc=radius*vec2(proj.y/proj.x,1.);
 for(int k=0;k<18;k++){
 float t=(float(k)+hash+.47)/18.5;
 vec2 u=tex+inc*dir*(.04+t*t*.96);
 vec3 r=viewPos(u)-p;
 float r2=dot(r,r);
 float attenuation=max(0.,1.-r2/(size*size*1.21));
 float v=max(0.,(dot(r,n)-(.0015+.00019*z))*inversesqrt(.000001+r2)-.048);
 occ+=attenuation*attenuation*v;
 dir=stepR*dir;
 }
 float ao=exp(-occ*.188*(1.-smoothstep(124.,363.,z)));
 gl_FragColor=vec4(ao,ao,ao,1.);
 }
`
const colorShader=depth+`
 uniform sampler2D baseMap,aoMap;
 uniform vec2 aoPixel;
 uniform float night;
 uniform float aoStrength;
 vec3 image(vec2 uv){return textureLod(baseMap,uv,0.).rgb;}
 void main(){
 float z=viewZ(tex);
 vec3 base=image(tex);
 vec3 brush=vec3(0.);
 float occ=0.;
 float den=0.;
 if(z<360. && aoStrength>0.){
 for(int i=-1;i<=1;i++){
 for(int j=-1;j<=1;j++){
 vec2 c=tex+vec2(float(i),float(j))*aoPixel;
 float delta=abs(z-viewZ(c))/(.012*z+.012);
 float w=1./(1.+delta*delta);
 occ+=w*textureLod(aoMap,c,0.).r;den+=w;
 }
 }
 } else {den=1.;occ=1.;}
 float occlusion=mix(1.,clamp(occ/den,.37,1.),aoStrength);
 vec3 col=base*(occlusion*vec3(1.01,1.,.986)+vec3(-.01,0.,.014));
 // A gentle local unsharp mask at highlights, followed by a filmic shoulder.
 vec3 soft=(image(tex+vec2(dx.x,0.))+image(tex-vec2(dx.x,0.))+image(tex+vec2(0.,dx.y))+image(tex-vec2(0.,dx.y)))*.25;
 col+=clamp((base-soft)*.14,vec3(-.026),vec3(.04));
 if(night>.0){
 vec3 bloom=vec3(0.);
 for(int i=0;i<12;i++){
 float a=float(i)*2.3999632;
 vec2 c=tex+vec2(cos(a),sin(a))*dx*(2.+float(i)*1.25);
 bloom+=max(vec3(0.),image(c)-.65);
 }
 col+=bloom*.057*night;
 }
 col=max(col,vec3(0.));
 float l=dot(col,vec3(.26,.61,.13));
 col=mix(vec3(l),col,1.073-.06*night);
 col=pow(max(vec3(0.),col),vec3(1.06-.071*night))*(1.18+.11*night);
 vec3 over=max(col-.755,vec3(.0));
 col=min(col,vec3(.755))+.245*(1.-exp(-over/.285));
 vec2 v=(tex-.5)*1.46;
 col*=1.-.099*dot(v,v);
 col+=vec3(.003,.003,.0048);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`
export class FinishPass {
 constructor(renderer){
 this.renderer=renderer
 const ok=renderer.extensions.has('EXT_color_buffer_float')
 this.main=new T.WebGLRenderTarget(1,1,{type:ok?T.HalfFloatType:T.UnsignedByteType,samples:4})
 this.main.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 this.ao=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 this.uniforms={
 zMap:{value:this.main.depthTexture},baseMap:{value:this.main.texture},aoMap:{value:this.ao.texture},
 dx:{value:new T.Vector2()},aoPixel:{value:new T.Vector2()},proj:{value:new T.Vector2()},
 zNear:{value:0},zFar:{value:1},night:{value:0},aoStrength:{value:1}
 }
 const panel=shader=>new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:this.uniforms,vertexShader,fragmentShader:shader}))
 this.occPanel=panel(aoShader)
 this.paintPanel=panel(colorShader)
 this.ortho=new T.OrthographicCamera(-1,1,1,-1,.1,5);this.ortho.position.z=1
 this.res=new T.Vector2()
 }
 paint(scene,camera,j,quality){
 const gl=this.renderer,core=this.main,u=this.uniforms
 gl.getDrawingBufferSize(this.res)
 let w=this.res.x,h=this.res.y
 const samples=quality===2?4:0
 if(core.samples!==samples){core.dispose();core.samples=samples}
 core.setSize(w,h)
 let factor=quality===2?.66:.48,sw=Math.max(2,Math.floor(w*factor)),sh=Math.max(2,Math.floor(h*factor))
 this.ao.setSize(sw,sh)
 u.dx.value.set(1/w,1/h);u.aoPixel.value.set(1/sw,1/sh)
 u.proj.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
 u.zNear.value=camera.near;u.zFar.value=camera.far;u.night.value=j===2?1:j===1?.26:0;u.aoStrength.value=1
 gl.setRenderTarget(core);gl.render(scene,camera)
 gl.setRenderTarget(this.ao);gl.render(this.occPanel,this.ortho)
 gl.setRenderTarget(null);gl.render(this.paintPanel,this.ortho)
 }
}
