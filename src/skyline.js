import { lightGLSL } from './mood.js'

// HDR colour throughout. District coordinates are in metres.
const common = `
${lightGLSL}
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
vec3 clouds(vec3 d){
  vec2 uv=vec2(atan(d.x,-d.z)*.159155+.5745+sin(time*.012)*.001,.5+asin(clamp(d.y,-1.,1.))*.31831-.066);
  vec3 hdr=texture2D(panorama,uv).rgb;
  vec3 sky=min(hdr,vec3(6.,4.9,3.4))*vec3(.205,.186,.215)*mix(1.,.42,smoothstep(.04,.77,d.y));
  float t=pow(max(0.,dot(d,SUN)),14.);
  sky+=t*vec3(.42,.062,.012);
  // After dark the same clouds are lit from below by the city.
  float body=dot(hdr,vec3(.12,.2,.1));
  vec3 dark=vec3(.004,.007,.019)+body*mix(vec3(.105,.030,.082),vec3(.012,.026,.055),smoothstep(-.02,.42,d.y));
  dark+=vec3(.020,.075,.085)*exp(-abs(d.y)*7.)*(.5+.5*sin(atan(d.x,-d.z)*3.+1.));
  float bolt=flash*smoothstep(.2,1.6,body)*(.35+.65*smoothstep(-.6,.6,dot(d,normalize(vec3(-.7,.3,-.6)))));
  return mix(sky,dark,night)+bolt*vec3(.75,.9,1.35);
}
// A thin orbital ring and its lift cable stand in for the moon.
vec3 orbital(vec3 d){
  vec3 axis=normalize(vec3(.42,.80,.36));
  float lift=dot(d,axis)-.115;
  float w=fwidth(lift)*.75;
  float ring=1.-smoothstep(.0034,.0034+w,abs(lift));
  float rail=1.-smoothstep(.0007,.0007+w,abs(lift-.0062));
  float a=atan(dot(d,normalize(cross(axis,vec3(0.,0.,1.)))),dot(d,cross(axis,normalize(cross(axis,vec3(0.,0.,1.))))));
  float bays=step(.18,fract(a*62.))*(.55+.45*hash(vec2(floor(a*62.),3.)));
  float lights=step(.86,fract(a*248.))*step(.3,hash(vec2(floor(a*248.),7.)));
  vec3 c=ring*(vec3(.20,.17,.19)*bays*mix(1.,.34,night)+vec3(1.6,1.15,.7)*lights*mix(.4,1.5,night));
  c+=rail*vec3(.12,.42,.62)*mix(.5,1.3,night);
  return c*smoothstep(.06,.3,d.y);
}
`
export const skyFrag = `
varying vec3 vD;
${common}
void main(){
  vec3 d=normalize(vD);
  float glow=length(d-SUN),day=1.-night;
  vec3 sky=clouds(d);
  sky+=day*vec3(1.,.42,.13)*(9.*(1.-smoothstep(.028,.0305,glow))+1.5*exp(-glow*15.));
  sky+=day*vec3(.62,.13,.045)*exp(-abs(d.y-SUN.y)*46.-glow*3.);
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*530.;
  sky+=step(.9985,hash(floor(stars)))*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.2,.6,d.y)*(.3+1.1*night);
  sky+=orbital(d);
  gl_FragColor=vec4(mix(haze(d,100.),sky,smoothstep(-.08,.13,d.y)),1.);
}`
export const vWorld = `
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying vec4 vClip;
varying float vU;
attribute vec4 data;
attribute float run;
void main(){
 vU=run;
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`
export const facade = `
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying float vU;
uniform sampler2D concrete,concreteNormal,stores,plate,plateNormal;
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
  float sun=kind<0.?max(0.,dot(vN,SUN))*.55:sunlit(vP,vN);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz;
    vec3 albedo=texture2D(concrete,p/6.).rgb;
    vec2 normal=texture2D(concreteNormal,p/6.).rg-.5;
    float away=smoothstep(45.,170.,dist);
    float rain=mix(noise(p*.63)*.69+noise(p*2.)*.31+normal.x*.5,.56,away);
    float seam=max(grid(p.x/3.,.0046),grid(p.y/6.,.0025));
    vec4 worn=mix(texture2D(plate,p*.11),vec4(.46,.6,.12,1.),away*.8);
    vec3 stoneTone=mix(vec3(.060,.076,.098),vec3(.082,.072,.064),seed)*(.55+.9*worn.r);
    vec3 deck=stoneTone*(.18+albedo*1.34)*(1.-.81*seam)*mix(1.,.5,night);
    deck+=albedo*(.32+.5*worn.r)*sunColor()*sun*.42*(1.-.7*seam);
    c=deck+clouds(reflect(dir,normalize(vN+vec3(normal.x,0.,normal.y)*.49)))*(.055+.36*smoothstep(.48,.68,rain))*pow(max(0.,1.-abs(dir.y)),1.5);
    vec2 lot=abs(mod(p,52.)-26.);
    float edge=max(lot.x,lot.y);
    float rim=grid((edge-13.)/34.,.005);
    float hazard=grid((p.x+p.y)*.9,.19)*grid((edge-12.67)/33.,.006);
    c+=vec3(.36,.23,.061)*(rim+hazard);
    c+=vec3(.07,.097,.133)*grid(p.x/3.-.01,.0019);
    if(kind>1.) c=deck+vec3(.22,.25,.26)*(grid(p.x/6.35,.005)+grid(p.y/6.35,.005));
    if(vN.y<0.)c*=.092;
  }else{
    vec3 tangent=normalize(vec3(vN.z,0.,-vN.x));
    // Metres along the wall. Curved walls count one bay per facet.
    float u=vU;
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
    float lit=smoothstep(.52-.075*night,.73-.075*night,suite*.49+bay*.18+floorLit*.33);
    vec3 lamp=mix(vec3(1.,.51,.25),vec3(.34,.78,1.),step(.49,suite));
    lamp=mix(lamp,vec3(1.,.797,.605),.39*floorLit);
    if(suite>.91)lamp=vec3(.94,.243,.12);
    vec3 room=lamp*(.17+.38*bay);
    float streak=noise(vec2(u*.514,y*.085));
    // Paint and rust run down from the slab edges. The far field uses the mean.
    vec4 worn=dist<210.?texture2D(plate,vec2(u,y)*.17):vec4(.46,.6,.12,1.);
    vec2 dent=dist<120.?texture2D(plateNormal,vec2(u,y)*.17).rg-.5:vec2(0.);
    float drip=noise(vec2(u*3.1,y*.16+seed*31.))*noise(vec2(u*.8,seed*9.));
    vec3 metal=mix(vec3(.005,.009,.017),vec3(.049,.06,.08),seed)*(.45+streak*.75);
    vec3 mirrored=vec3(.027,.059,.11)*(.33+loft);
    if(kind>=0. && dist<170.){
      vec3 r=reflect(dir,normalize(vN+tangent*(.017*bay-.008)));
      mirrored=skyline(vP,r,tangent,seed);
      room=interior(f,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),tile,lamp)*(.54+.78*bay);
    }
    float fresnel=pow(max(0.,1.-abs(dot(vN,dir))),3.);
    metal*=.55+1.05*worn.r;
    metal=mix(metal,vec3(.075,.032,.014)*(.4+worn.r),worn.b*.55*smoothstep(.1,.5,drip));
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
      float catchLight=pow(max(0.,dot(reflect(dir,vN),SUN)),21.);
      base+=sunColor()*.27*catchLight*(.2+.8*sunSoft(vP+vN*.4))*(.39+.61*bay);
    }
    // Sun on the frame, spandrels and glass. The pane keeps a softer, dimmer wash.
    vec3 warm=sunColor()*sun;
    vec3 cladding=metal*mix(1.,.45,night);
    cladding+=(metal*2.4+vec3(.030,.027,.025)*worn.r)*warm*(1.+dent.x*1.6);
    c=mix(cladding,base*mix(1.,.5,night)+warm*vec3(.030,.034,.037),glass);
    c*=1.-.45*drip*(1.-glass);
    float blinds=mix(1.,.32,grid(uv.y*19.,.22)*step(.69,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.023*lit;
    c*=1.-frame*.76;
    c+=vec3(.079,.13,.17)*grid(uv.x-.022,.005)*(.21+loft);
    c+=vec3(.075,.101,.138)*grid(uv.y-.041,.01);
    if(style==3. || style==0.){
      float concreteStrip=grid(uv.x/4.,.052);
      vec3 stone=texture2D(concrete,vec2(u,y)*.162).rgb;
      c=mix(c,stone*(vec3(.092,.112,.140)*(.32+loft)*mix(1.,.5,night)+warm*.42)*(1.-.5*drip),concreteStrip);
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
    if(kind>2.5)c=mix(accent,vec3(max(accent.r,max(accent.g,accent.b))),.16)*(1.1+.5*night);
    else if(kind>1.)c=metal*(.5+grid(u*.33,.02))+.8*accent*(1.-smoothstep(.046,.115,abs(top-y-.46)));
    if(kind<0.)c=metal*.25+lamp*glass*lit*.39+accent*grid(uv.y/10.,.0023)*.49;
    c*=.79+.17*vN.z+.076*vN.x;
    c+=mix(vec3(.004,.021,.041),vec3(.030,.013,.038),night)*exp(-y/12.);
    // Contact shade at the pavement and below the parapet.
    c*=.62+.38*smoothstep(0.,2.6,y);
  }
  float fog=fogAt(dist*(kind<0.?1.16:1.));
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
  vec2 bump=(texture2D(asphaltNormal,p/5.).rg-.5)*(1.-.7*smoothstep(35.,150.,length(cameraPosition-vP)));
  float grit=aggregate.g;
  float wet=noise(p*.45)*.54+noise(p*2.3)*.12+grit*.3;
  // Puddle edges soften into an even sheen before they get smaller than a pixel.
  float away=smoothstep(35.,150.,length(cameraPosition-vP));
  float pool=mix(smoothstep(.34,.563,wet),.4,away);
  float arrow=grid(along/5.,.236)*grid((side-3.4)/13.,.0048);
  vec3 c=vec3(.066,.086,.126)*aggregate;
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  float paint=.51+grit*.69;
  // The canal. Quays keep their stone, and the bridges stay road.
  float water=step(abs(p.y-104.),4.8)*step(9.4,abs(mod(p.x+26.,52.)-26.))*step(abs(p.x),338.);
  if(other>8.4&&water<.5){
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
  float ripple=0.;
  if(water>.5){
    // Two crossing wave trains, chopped by rain. Neon stretches along the slope.
    vec2 q=p*vec2(.62,1.05);
    vec2 slope=vec2(noise(q+time*vec2(.35,.12))-noise(q+vec2(.21,0.)+time*vec2(.35,.12)),noise(q*1.7-time*.3)-noise(q*1.7+vec2(0.,.2)-time*.3));
    slope+=.4*(vec2(noise(p*6.+time*1.7),noise(p*6.3-time*1.9))-.5);
    ripple=slope.x+slope.y;
    c=mix(vec3(.006,.020,.026),vec3(.012,.052,.050),.5+ripple)*(1.-.5*night);
    mirror=texture2D(puddle,clamp(vec2(screen.x,1.-screen.y)+slope*vec2(.10,.22),.005,.995)).rgb*1.35;
    float bank=4.8-abs(p.y-104.);
    c+=vec3(.05,.42,.52)*exp(-bank*2.4)*.55+vec3(.5,.62,.66)*smoothstep(.22,.0,bank-.12*ripple)*.35;
    pool=1.25;
  }
  float fresnel=pow(max(0.,1.-abs(dir.y)),3.);
  c*=mix(1.,.5,night);
  float sun=sunSoft(vP+SUN*.2)*SUN.y;
  c+=(aggregate*.36+.02)*sunColor()*sun*(1.-.45*pool);
  float glare=pow(max(0.,dot(reflect(dir,normalize(vec3(bump.x*.9,1.,bump.y*.9))),SUN)),46.);
  c+=sunColor()*glare*sun*(.35+2.6*pool);
  c+=mirror*(.12+.72*fresnel)*(.21+.75*pool)*reflected;
  c+=vec3(.011,.092,.213)*exp(-abs(side-7.)*.61)*wet;
  c+=vec3(.194,.007,.033)*exp(-abs(side-7.)*.83)*noise(p*.23);
  // Lamp pools at the two lit corners of each crossing.
  vec2 cell=mod(p+26.,52.)-26.;
  float pools=exp(-dot(cell-vec2(6.0,-8.2),cell-vec2(6.0,-8.2))*.034)+exp(-dot(cell-vec2(-6.0,8.2),cell-vec2(-6.0,8.2))*.034);
  c+=vec3(.42,.45,.44)*pools*(.25+aggregate.g)*(1.-water)*mix(.55,1.1,night);
  gl_FragColor=vec4(mix(c,haze(dir,0.),fogAt(length(cameraPosition-vP))),1.);
}`
