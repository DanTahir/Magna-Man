// HDR colour throughout. District coordinates are in metres.
const common = `
uniform sampler2D panorama;
uniform float time;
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
  float aa=clamp(fwidth(t)*.6,.00001,.38);
  return (1.-smoothstep(width-aa,width+aa,abs(fract(t+.5)-.5)))*min(1.,width*2./aa);
}
vec3 haze(vec3 dir,float y){
  float key=pow(max(0.,dot(dir,normalize(vec3(.15,.17,-1.)))),8.);
  float loft=smoothstep(0.,126.,y);
  vec3 c=mix(vec3(.026,.084,.147),vec3(.10,.155,.265),loft);
  c+=vec3(.62,.15,.072)*key*(.2+.8*loft);
  return c;
}
vec3 clouds(vec3 d){
  vec2 uv=vec2(atan(d.x,-d.z)*.159155+.577+sin(time*.012)*.001,.5+asin(clamp(d.y,-1.,1.))*.31831-.045);
  vec3 hdr=texture2D(panorama,uv).rgb;
  vec3 sky=min(hdr,vec3(6.,4.9,3.4))*vec3(.164,.183,.24)*mix(1.,.35,smoothstep(.04,.77,d.y));
  float t=pow(max(0.,dot(d,normalize(vec3(.143,.185,-1.)))),16.);
  sky+=t*vec3(.42,.036,.018);
  return sky;
}
`
export const skyFrag = `
varying vec3 vD;
${common}
void main(){
  vec3 d=normalize(vD);
  float glow=length(d-normalize(vec3(.143,.185,-1.)));
  vec3 sky=clouds(d);
  sky+=vec3(1.,.47,.18)*(7.*(1.-smoothstep(.028,.03,glow))+2.6*exp(-glow*20.));
  sky+=vec3(.76,.19,.075)*exp(-abs(d.y-.183)*58.-glow*3.3);
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*530.;
  sky+=step(.9987,hash(floor(stars)))*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.28,.63,d.y)*.39;
  gl_FragColor=vec4(mix(haze(d,100.),sky,smoothstep(-.1,.15,d.y)),1.);
}`
export const vWorld = `
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying vec4 vClip;
attribute vec4 data;
void main(){
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`
export const facade = `
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
uniform sampler2D concrete,concreteNormal,stores;
${common}
// Trace a recessed room behind each window. Horizontal rays share the same
// furniture layout across a suite while the ceiling lights have their own depth.
vec3 interior(vec2 f,vec3 ray,vec2 tile,vec3 lamp){
  vec2 move=ray.xy/max(.035,ray.z)*vec2(1.35,.94);
  vec2 cover=mix(f,1.-f,step(vec2(0.),move))/max(abs(move),vec2(.0001));
  float stop=min(1.,min(cover.x,cover.y));
  vec2 hit=clamp(f+move*stop,0.,1.);
  float ceiling=step(.999,hit.y);
  float back=step(.999,stop);
  float horizontal=mix(stop,hit.x,back);
  float blind=hash(tile+17.);
  float cabinet=step(.52,hash(floor(vec2(horizontal*6.,0.))+tile))*step(hit.y,.58);
  float light=step(.81,fract(stop*2.1+.3))*step(.08,hit.x)*step(hit.x,.92);
  vec3 wall=lamp*(.18+.19*back)*(.21+hit.y)*(.75+.32*blind);
  wall*=1.-.66*cabinet;
  wall+=lamp*.41*step(.91,hit.y);
  wall=mix(wall,lamp*(.056+light*1.69),ceiling);
  wall*=smoothstep(.0,.33,hit.y);
  float drape=step(.82,blind)*smoothstep(.51,.54,hit.x);
  wall=mix(wall,lamp*(.14+.11*sin(hit.x*65.)),drape);
  return wall;
}
// Parallax reflections on curtain wall glass. Dome above the silhouette,
// other apartment facades below the horizon break.
vec3 skyline(vec3 p,vec3 r,vec3 tangent,float seed) {
  float nearDist=21./max(abs(dot(r,vN)),.19);
  float u=dot(p+r*nearDist,tangent);
  float y=p.y+r.y*nearDist;
  float lot=hash(vec2(floor(u/34.),floor(seed*63.)));
  float top=30.+lot*92.;
  float coverage=smoothstep(top-1.4,top+1.4,y);
  vec2 g=vec2(u/2.32,y/3.6);
  vec3 city=vec3(.021,.047,.082)*(.42+.69*lot);
  city+=vec3(.24,.152,.09)*step(.72,hash(floor(g)+seed))*(1.-grid(g.x,.09))*(1.-grid(g.y,.165));
  city+=vec3(.015,.17,.28)*grid(u/26.,.008);
  city+=vec3(.17,.007,.026)*grid(y/13.,.014);
  return mix(city,clouds(r),coverage);
}
void main(){
  float dist=length(cameraPosition-vP);
  vec3 dir=normalize(vP-cameraPosition);
  float seed=vData.x,top=vData.y,kind=vData.z,style=vData.w,y=vP.y;
  vec3 c;
  vec3 accent=style<.5?vec3(2.95,.023,.092):style<1.5?vec3(2.,.56,.093):style<2.5?vec3(.04,1.07,1.95):style<3.5?vec3(1.6,1.48,1.):vec3(.09,.71,1.72);
  float loft=smoothstep(0.,84.,y);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz;
    vec3 albedo=texture2D(concrete,p/6.).rgb;
    vec2 normal=texture2D(concreteNormal,p/6.).rg-.5;
    float rain=noise(p*.63)*.69+noise(p*2.)*.31+normal.x*.5;
    float seam=max(grid(p.x/3.,.0046),grid(p.y/6.,.0025));
    vec3 deck=vec3(.056,.083,.122)*(.18+albedo*1.34)*(1.-.81*seam);
    c=deck+clouds(reflect(dir,normalize(vN+vec3(normal.x,0.,normal.y)*.49)))*(.055+.36*smoothstep(.48,.68,rain))*pow(1.-abs(dir.y),1.5);
    vec2 lot=abs(mod(p,52.)-26.);
    float edge=max(lot.x,lot.y);
    float rim=grid((edge-13.)/34.,.005);
    float hazard=grid((p.x+p.y)*.9,.19)*grid((edge-12.67)/33.,.006);
    c+=vec3(.36,.23,.061)*(rim+hazard);
    c+=vec3(.07,.097,.133)*grid(p.x/3.-.01,.0019);
    if(kind>1.) c=deck+vec3(.22,.25,.26)*(grid(p.x/6.35,.005)+grid(p.y/6.35,.005));
    if(vN.y<0.)c*=.092;
  }else{
    vec3 tangent=vec3(vN.z,0.,-vN.x);
    float u=dot(tangent,vP);
    float h=style==0.?3.8:style==1.?3.42:style==2.?3.6:style==3.?3.15:4.;
    float w=style==1.?1.62:style==3.?2.8:2.21;
    vec2 uv=vec2(u/w,(y-top)/h);
    vec2 f=fract(uv),tile=floor(uv);
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed*153.));
    float suite=hash(vec2(floor(uv.x/3.),tile.y)+seed*11.);
    float transom=style==0.?.31:style==3.?.36:.161;
    float frame=max(grid(uv.x,.017),grid(uv.y,.015));
    float glass=(1.-frame)*smoothstep(transom,transom+.018,f.y);
    float lit=smoothstep(.52,.73,suite*.49+bay*.18+floorLit*.33);
    vec3 lamp=mix(vec3(1.,.51,.25),vec3(.34,.78,1.),step(.49,suite));
    lamp=mix(lamp,vec3(1.,.797,.605),.39*floorLit);
    if(suite>.91)lamp=vec3(.94,.243,.12);
    vec3 room=lamp*(.17+.38*bay);
    float streak=noise(vec2(u*.514,y*.085));
    vec3 metal=mix(vec3(.005,.009,.017),vec3(.049,.06,.08),seed)*(.45+streak*.75);
    vec3 mirrored=vec3(.027,.059,.11)*(.33+loft);
    if(kind>=0. && dist<170.){
      vec3 r=reflect(dir,normalize(vN+tangent*(.017*bay-.008)));
      mirrored=skyline(vP,r,tangent,seed);
      room=interior(f,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),tile,lamp)*(.54+.78*bay);
    }
    float fresnel=pow(1.-abs(dot(vN,dir)),3.);
    vec3 base=vec3(.005,.014,.024)+mirrored*(.28+.44*fresnel)*(.39+loft*.63)*(.86+streak*.23);
    // Coloured architectural glass, bronze brise-soleil and pale stone
    // spandrels give adjacent towers different readings at street distance.
    if(kind==0.){
      vec3 dye=style==0.?vec3(.69,1.25,1.27):style==1.?vec3(1.69,1.04,.68):
               style==2.?vec3(.86,1.02,1.45):style==3.?vec3(1.32,1.1,1.05):vec3(1.08,.72,1.46);
      base*=mix(vec3(1.),dye,.62+.31*seed);
      if(style==3.||style==0.){
        float tile=texture2D(concrete,vec2(u,y)*.132).r;
        vec3 ceramic=style==3.?vec3(.33,.276,.205):vec3(.072,.162,.173);
        metal=mix(metal,tile*ceramic*(.39+.92*loft),.79);
        metal*=.62+.38*smoothstep(.01,.17,f.y);
      }
      if(style==1.) {
        float slot=grid(uv.x,.044);
        metal*=vec3(2.1,1.1,.83);
        base+=vec3(.19,.094,.061)*slot*(.15+loft);
      }
      // A broad moving reflection crosses the upper glass in broken bands.
      float catchLight=pow(max(0.,dot(reflect(dir,vN),normalize(vec3(.15,.19,-1.)))),21.);
      base+=vec3(.91,.33,.092)*catchLight*loft*(.39+.61*bay);
    }
    c=mix(metal,base,glass);
    float blinds=mix(1.,.32,grid(uv.y*19.,.22)*step(.69,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.023*lit;
    c*=1.-frame*.76;
    c+=vec3(.079,.13,.17)*grid(uv.x-.022,.005)*(.21+loft);
    c+=vec3(.075,.101,.138)*grid(uv.y-.041,.01);
    if(style==3. || style==0.){
      float concreteStrip=grid(uv.x/4.,.052);
      vec3 stone=texture2D(concrete,vec2(u,y)*.162).rgb;
      c=mix(c,stone*vec3(.092,.124,.167)*(.32+loft),concreteStrip);
    }
    if(style==4.) c+=accent*grid((u+seed*72.)/17.,.005)*.64;
    if(style==1.||style==3.)c+=accent*grid(uv.y/8.,.003)*.65;
    if(y<5.84 && kind==0.){
      // Store displays are recessed behind the moving glass highlights and mullions.
      float shop=floor(fract(seed*14.+dot(vN.xz,vec2(.37,.61)))*4.);
      vec2 slope=vec2(dot(dir,tangent),dir.y)/max(.15,-dot(dir,vN));
      vec2 roomUv=vec2(u/15.5,y/4.72)+clamp(slope,-2.,2.)*vec2(.062,.135);
      roomUv=vec2(1.-abs(mod(roomUv.x,2.)-1.),clamp(roomUv.y,.03,.96));
      vec3 inside=texture2D(stores,vec2(roomUv.x,(3.-shop+roomUv.y)*.25)).rgb;
      float topShade=1.-.67*smoothstep(3.85,4.8,y);
      c=inside*topShade*(1.3-fresnel*.82)+accent*.007+mirrored*(.26+fresnel*.74);
      c+=vec3(.006,.012,.021);
      c*=1.-.88*max(grid(u/2.25,.021),grid((y-.21)/3.77,.018));
      c+=vec3(.042,.069,.107)*grid((u-.06)/2.25,.006);
      if(y>4.72||y<.16)c=metal*.3;
    }
    if(kind>1.)c=metal*(.5+grid(u*.33,.02))+.8*accent*(1.-smoothstep(.046,.115,abs(top-y-.46)));
    if(kind<0.)c=metal*.25+lamp*glass*lit*.39+accent*grid(uv.y/10.,.0023)*.49;
    c*=.79+.17*vN.z+.076*vN.x;
    c+=vec3(.001,.027,.057)*exp(-y/12.);
  }
  float fog=1.-exp(-pow(dist*(kind<0.?.0059:.0051),1.61));
  gl_FragColor=vec4(mix(c,haze(dir,y),fog),1.);
}`
export const road = `
varying vec3 vP;
varying vec4 vClip;
uniform sampler2D puddle,asphalt,asphaltNormal,concrete,concreteNormal;
uniform float reflected;
${common}
void main(){
  vec2 p=vP.xz;
  vec2 uv=abs(mod(p+26.,52.)-26.);
  float side=min(uv.x,uv.y),other=max(uv.x,uv.y);
  float along=uv.x<uv.y?p.y:p.x;
  vec3 aggregate=texture2D(asphalt,p/5.).rgb;
  vec2 bump=texture2D(asphaltNormal,p/5.).rg-.5;
  float grit=aggregate.g;
  float wet=noise(p*.45)*.54+noise(p*2.3)*.12+grit*.3;
  float pool=smoothstep(.34,.563,wet);
  float arrow=grid(along/5.,.236)*grid((side-3.4)/13.,.0048);
  vec3 c=vec3(.066,.086,.126)*aggregate;
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  float paint=.51+grit*.69;
  if(other>8.4){
    c+=vec3(.41,.234,.048)*grid((side-.145)/8.,.006)*paint;
    c+=vec3(.235,.274,.28)*(arrow+grid((side-6.59)/11.,.007))*paint;
  }
  if(other>5.65&&other<7.47&&side<6.45)c+=vec3(.292,.326,.369)*grid(side*1.4,.225)*paint;
  if(side>6.9){
    float crack=max(grid(side/1.3,.005),grid(along/2.,.004));
    c=texture2D(concrete,p/3.).rgb*vec3(.068,.086,.117)*(1.-crack*.88);
    bump=texture2D(concreteNormal,p/3.).rg-.5;
    if(side<7.09)c=vec3(.165,.19,.21)*paint;
    c+=vec3(.29,.104,.032)*grid((side-7.48)*.14,.01)*grid(along*4.,.35);
    pool*=.69;
  }
  vec2 screen=vClip.xy/vClip.w*.5+.5;
  vec2 smear=bump*(.103-.091*pool)+.008*(noise(p*6.)-.5);
  vec2 at=vec2(screen.x,1.-screen.y)+smear;
  vec3 mirror=texture2D(puddle,clamp(at,.005,.995)).rgb;
  vec3 dir=normalize(vP-cameraPosition);
  float fresnel=pow(1.-abs(dir.y),3.);
  c+=mirror*(.12+.72*fresnel)*(.21+.75*pool)*reflected;
  c+=vec3(.011,.092,.213)*exp(-abs(side-7.)*.61)*wet;
  c+=vec3(.194,.007,.033)*exp(-abs(side-7.)*.83)*noise(p*.23);
  c+=vec3(.072,.118,.14)*pow(max(0.,cos(along*.24166)),8.)*exp(-abs(side-5.)*.39);
  gl_FragColor=vec4(mix(c,haze(dir,0.),1.-exp(-.0039*length(cameraPosition-vP))),1.);
}`
