// All world materials produce linear light. film.js handles display conversion.
const noise = `
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float grid(float t,float width){
  float aa=clamp(fwidth(t)*.55,.00001,.2);
  return 1.-smoothstep(width-aa,width+aa,abs(fract(t+.5)-.5));
}
vec3 fogLight(vec3 dir,float y){
  float key=pow(max(0.,dot(dir,normalize(vec3(.18,.19,-1.)))),7.);
  float loft=smoothstep(8.,145.,y);
  vec3 c=mix(vec3(.048,.125,.225),vec3(.105,.157,.265),loft);
  c+=vec3(.66,.206,.109)*key*loft;
  return c;
}`
export const skyFrag = `
varying vec3 vD;
uniform float time;
uniform float sunX;
${noise}
float clouds(vec2 p){
  mat2 m=mat2(1.66,-1.09,1.09,1.66);
  float f=0.,a=.61;
  for(int i=0;i<6;i++){
    f+=a*noise(p);
    p=m*p+vec2(3.6,7.1);a*=.51;
  }
  return f;
}
void main(){
  vec3 d=normalize(vD);
  vec3 sun=normalize(vec3(sunX,.237,-1.));
  float r=length(d-sun), y=max(0.,d.y);
  float glow=exp(-r*2.7);
  vec3 warm=vec3(1.25,.42,.169);
  vec3 sky=mix(vec3(.275,.341,.46),vec3(.012,.047,.123),smoothstep(.04,.46,y));
  sky=mix(sky,vec3(.002,.006,.021),smoothstep(.39,.93,y));
  sky+=warm*glow*1.13;
  vec2 plane=d.xz/max(.09,y+.08);
  vec2 p=plane*vec2(2.03,2.6)+vec2(time*.006,0.);
  float vapor=clouds(p);
  float mask=smoothstep(.41,.815,vapor)*smoothstep(.015,.18,y);
  vec3 shade=mix(vec3(.046,.074,.131),vec3(.13,.095,.163),glow);
  shade+=warm*pow(glow,1.5)*max(.0,1.14-vapor);
  shade+=vec3(.13,.146,.196)*(1.-smoothstep(.21,.48,y));
  sky=mix(sky,shade,mask*.95);
  sky+=vec3(.93,.47,.32)*glow*mask*(1.-mask)*1.95;
  float cover=1.-smoothstep(.68,.88,vapor);
  sky+=vec3(1.,.617,.357)*cover*(4.9*(1.-smoothstep(.066,.068,r))+1.8*exp(-r*15.));
  sky+=vec3(.94,.66,.46)*exp(-abs(d.y-.21)*26.)*glow*.16;
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*360.;
  sky+=step(.998,hash(floor(stars)))*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.22,.65,y)*.75;
  gl_FragColor=vec4(mix(fogLight(d,0.),sky,smoothstep(-.24,.14,d.y)),1.);
}`
export const vWorld = `
varying vec3 vP;
flat varying vec3 vN,vData;
varying vec4 vClip;
attribute vec3 data;
void main(){
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`
export const facade = `
varying vec3 vP;
flat varying vec3 vN,vData;
${noise}
// Window recesses project onto the back wall, ceiling, or side of a virtual room.
vec3 interior(vec2 f,vec3 ray,vec2 tile,vec3 lamp,float seed){
  vec2 move=ray.xy/max(.08,ray.z)*vec2(1.27,.75);
  vec2 cover=mix(f,1.-f,step(vec2(0),move))/max(abs(move),vec2(.0001));
  float stop=min(1.,min(cover.x,cover.y));
  vec2 hit=f+move*stop;
  float ceiling=step(.998,hit.y);
  float back=step(.999,stop);
  vec3 walls=mix(vec3(.032,.045,.057),lamp*.43,back);
  float shelf=step(.63,hash(floor(hit*vec2(7.,1.))+tile));
  float rooms=step(.19,hit.y)*step(hit.y,.63)*back;
  walls*=1.-rooms*shelf*.65;
  walls+=lamp*ceiling*(.15+1.81*step(.82,fract(stop*2.8)));
  walls+=lamp*step(stop,.03)*.047;
  walls+=lamp*.68*step(.812,hit.y)*back;
  walls*=.47+.53*smoothstep(.05,.45,hit.y);
  return walls;
}
void main(){
  float dist=length(cameraPosition-vP);
  vec3 dir=normalize(vP-cameraPosition);
  float seed=vData.x, top=vData.y, kind=vData.z, y=vP.y;
  vec3 c;
  vec3 accent=seed<.44?vec3(.026,1.19,2.19):seed<.74?vec3(2.35,.037,.178):
    seed<.88?vec3(.64,.16,2.35):vec3(1.84,.391,.057);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz;
    float grit=hash(floor(p*107.));
    float rain=noise(p*.64)*.66+noise(p*3.68)*.29+grit*.05;
    float seam=clamp(grid(p.x/3.,.0046)+grid(p.y/6.,.0025),0.,1.);
    vec3 deck=vec3(.031,.045,.063)*(1.-.64*seam)*(.78+.43*grit);
    c=deck+vec3(.052,.071,.112)*smoothstep(.41,.59,rain)*pow(1.-abs(dir.y),2.);
    c+=vec3(.072,.15,.28)*grid(p.x/13.,.004)*grid(p.y/6.,.36);
    c+=vec3(.18,.117,.027)*grid((p.x+p.y)*.76,.16)*grid(p.y/26.,.0053);
    if(kind==1.)c*=.58+.31*grid(p.y*4.,.24);
    if(kind>1.)c+=accent*.027;
    if(vN.y<0.)c*=.15;
  }else{
    vec3 tangent=vec3(vN.z,0.,-vN.x);
    float u=dot(tangent,vP);
    float h=3.16+.84*fract(seed*7.);
    float w=1.29+1.33*fract(seed*31.);
    vec2 uv=vec2(u/w,(y-top)/h);
    vec2 f=fract(uv),tile=floor(uv);
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed*153.));
    float suite=hash(vec2(floor(uv.x/3.),tile.y)+seed*11.);
    float transom=seed<.26?.12:seed<.72?.27:.087;
    float glass=(1.-grid(uv.x,.017))*smoothstep(transom-.015,transom+.015,f.y)*(1.-grid(uv.y,.018));
    vec3 mirror=reflect(dir,vN);
    float sunset=pow(max(0.,dot(mirror,normalize(vec3(.21,.22,-1.)))),12.);
    float reflected=hash(vec2(floor((mirror.x+mirror.z)*39.),seed));
    float high=smoothstep(.012,.48,mirror.y+(.05-reflected*.41));
    float streak=noise(vec2(u*.345,y*.042));
    vec3 metal=mix(vec3(.006,.01,.019),vec3(.053,.064,.097),seed)*(.62+streak*.48);
    vec3 sky=mix(vec3(.013,.055,.137),vec3(.62,.264,.164),sunset);
    vec3 base=metal*.46+sky*(.08+high*.82)*(.64+streak*.3);
    base+=vec3(.009,.013,.022)*bay;
    c=mix(metal*.72,base,glass);
    float lit=smoothstep(.46,.72,suite*.38+bay*.18+floorLit*.44);
    vec3 lamp=bay>.55?vec3(1.,.583,.244):vec3(.295,.704,.99);
    if(suite<.53)lamp=mix(lamp,vec3(.95,.799,.65),.53);
    if(seed>.74)lamp=mix(lamp,vec3(.97,.328,.211),.4);
    vec3 room=lamp*(.26+.49*bay);
    if(kind>=0.&&dist<126.){
      room=interior(f,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),tile,lamp,seed);
      room*=.5+.64*bay;
    }
    float blinds=mix(1.,.43,grid(f.y*16.,.25)*step(.74,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.026*lit;
    c+=vec3(.052,.076,.112)*grid(uv.x-.023,.004)*(.36+high);
    c*=1.-.58*grid(uv.y-.04,.044);
    c+=vec3(.065,.087,.117)*grid(uv.y-.055,.0076);
    if(seed<.32)c=mix(c,metal*.42,grid(uv.x/6.,.055));
    if(seed>.62) c+=accent*grid((u+seed*72.)/17.,.005)*.64;
    if(seed>.29&&seed<.54)c+=accent*grid(uv.y/8.,.003)*.7;
    if(y<5.84){
      vec2 shopUV=vec2(u/3.36,y/4.82);
      vec2 pf=fract(shopUV);
      vec3 sub=interior(pf,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),floor(shopUV),accent,seed);
      c=(sub+accent*.058+sky*.17)*smoothstep(.1,.9,y);
      c+=accent*.27*step(.63,hash(floor(vec2(u*4.,y*2.))))*step(y,2.6);
      c*=1.-.93*grid(shopUV.x,.02);
      c+=accent*grid(shopUV.y,.009);
      if(y>4.91)c=metal*.3;
    }
    if(kind>1.)c=metal*(.5+grid(u*.33,.02))+.8*accent*(1.-smoothstep(.046,.115,abs(top-y-.46)));
    if(kind==1.)c=vec3(.038,.051,.074)*(.21+.78*grid(y*6.,.21));
    if(kind<0.)c=(base+lamp*glass*lit*.36)*.7;
    if(kind==0.)c+=accent*(1.-smoothstep(.048,.148,abs(top-y-.6)))*.92;
    c*=.79+.17*vN.z+.076*vN.x;
    c+=vec3(.015,.058,.163)*exp(-y/16.);
  }
  float haze=1.-exp(-dist*(kind<0.?.0043:.0039));
  gl_FragColor=vec4(mix(c,fogLight(dir,y),haze*haze*.94),1.);
}`
export const road = `
varying vec3 vP;
varying vec4 vClip;
uniform sampler2D puddle;
uniform float reflected;
${noise}
void main(){
  vec2 p=vP.xz;
  vec2 uv=abs(mod(p+26.,52.)-26.);
  float side=min(uv.x,uv.y),other=max(uv.x,uv.y);
  float along=uv.x<uv.y?p.y:p.x;
  float fine=hash(floor(116.*p));
  float grit=noise(p*19.)*.48+fine*.52;
  float wet=noise(p*.43)*.67+noise(p*2.33)*.25+grit*.08;
  float broken=smoothstep(.25,.63,wet);
  float arrow=grid(along/5.,.26)*grid((side-3.4)/13.,.0036);
  vec3 c=vec3(.015,.024,.04)*(.48+grit);
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  if(other>7.7){
    c+=vec3(.41,.234,.048)*grid((side-.145)/8.,.005);
    c+=vec3(.31,.34,.37)*(arrow+grid((side-6.59)/11.,.007));
  }
  if(other>5.65&&other<7.47&&side<6.45)c+=vec3(.342,.37,.416)*grid(side*1.4,.235);
  if(side>6.9){
    float crack=max(grid(side/1.3,.005),grid(along/2.,.004));
    c=vec3(.045,.051,.069)*(1.-crack*.88)*(.57+grit);
    if(side<7.09)c=vec3(.19,.21,.23);
    c+=vec3(.29,.104,.032)*grid((side-7.48)*.14,.01)*grid(along*4.,.35);
  }
  vec2 screen=vClip.xy/vClip.w*.5+.5;
  vec2 smear=(vec2(grit,noise(p*4.))-.5)*(.074-.069*broken);
  vec2 at=vec2(screen.x,1.-screen.y)+smear;
  vec3 mirror=texture2D(puddle,at).rgb;
  vec3 dir=normalize(vP-cameraPosition);
  float fresnel=pow(1.-abs(dir.y),3.);
  c+=mirror*(.11+.65*fresnel)*(.21+.75*broken)*reflected;
  c+=vec3(.013,.071,.176)*exp(-abs(side-7.)*.58)*wet;
  c+=vec3(.151,.011,.052)*exp(-abs(side-7.)*.76)*noise(p*.23);
  c+=vec3(.092,.118,.14)*pow(max(0.,cos(along*.24166)),8.)*exp(-abs(side-5.)*.39);
  gl_FragColor=vec4(mix(c,fogLight(dir,0.),1.-exp(-.0045*length(cameraPosition-vP))),1.);
}`
