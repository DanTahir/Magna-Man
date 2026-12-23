import { broadcastGLSL } from './broadcast.js'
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
varying vec2 vUv;
attribute vec4 data;
attribute float run;
void main(){
 vU=run;vUv=uv;
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`
// The ground knows its distance from the two nearest streets.
export const vGround = `
varying vec3 vP;
varying vec4 vClip,vStreet;
flat varying vec2 vKinds;
varying float vEdge;
attribute vec4 street;
attribute vec2 kinds;
attribute float edge;
void main(){
 vP=position;vStreet=street;vKinds=kinds;vEdge=edge;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`
export const facade = `
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying float vU;
varying vec2 vUv;
uniform sampler2D concrete,concreteNormal,stores,plate,plateNormal;
${common}
${broadcastGLSL}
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
float line(float d,float width){
  float aa=fwidth(d)*.6+.0001;
  return (1.-smoothstep(width-aa,width+aa,abs(d)))*min(1.,width*2./aa);
}
// What people do with a flat roof. q is metres from its middle and room is the
// distance from there to the nearest parapet.
vec3 meadow(vec2 q,float seed,vec3 bright){
  float leaf=noise(q*2.9+seed*40.)*.6+noise(q*9.)*.4;
  vec3 c=mix(vec3(.016,.046,.022),vec3(.090,.125,.034),leaf)*(.5+1.7*bright);
  c=mix(c,vec3(.150,.066,.040)*(.4+1.3*bright),smoothstep(.56,.72,noise(q*.42+seed*17.))*.8);
  return mix(c,vec3(.26,.075,.14)*(.4+bright),step(.76,noise(q*3.3+seed*90.))*step(.5,leaf));
}
vec3 rooftop(vec3 c,vec2 q,float rim,float room,float seed,float busy,float sun,float near){
  float use=floor(fract(seed*23.71)*8.);
  // Whatever stands in the middle of a roof leaves only its edges to plant.
  if(busy>.5)use=use<3.?0.:use<5.?4.:6.;
  float inner=step(2.4,rim);
  vec3 bright=vec3(1.)*(.30+.9*sun)*mix(1.,.45,night);
  if(use==6.&&room>3.){
    // Wild planting with a path that wanders through it
    float path=abs(q.y-1.9*sin(q.x*.31+seed*20.)-.8*sin(q.x*.83));
    path=min(path,abs(q.x-2.4*sin(q.y*.27+seed*11.)));
    vec3 stones=c*1.35*(1.-.6*grid(q.x*.9,.03))*(1.-.6*grid(q.y*.9,.03));
    c=mix(c,mix(stones,meadow(q,seed,bright),smoothstep(.75,.9,path)),step(1.5,rim));
    c+=vec3(1.3,.72,.28)*line(path-1.15,.05)*step(.8,fract((q.x+q.y)*.31))*inner;
  }else if(use==7.&&room>4.){
    // Rooflights over a hall below
    vec2 cell=fract(q/vec2(4.4,3.2)+.5)-.5;
    vec2 b=abs(cell)*vec2(4.4,3.2)-vec2(1.65,1.05);
    float pane=max(b.x,b.y);
    float lit_=.35+.65*step(.3,hash(floor(q/vec2(4.4,3.2)+.5)+seed*31.));
    vec3 light=mix(vec3(1.5,.86,.42),vec3(.35,1.1,1.35),step(.6,fract(seed*13.)))*(.35+.5*night)*lit_;
    light*=1.-.75*max(grid(cell.x*4.,.05),grid(cell.y*3.,.05));
    c=mix(c,light+vec3(.05,.06,.08)*bright,step(pane,0.)*inner);
    c=mix(c,vec3(.26,.27,.27)*bright,line(pane-.12,.1)*inner);
  }else
  if(use==1.&&room>8.){
    // Landing pad
    float r=length(q);
    float pad=1.-smoothstep(6.6,6.7,r);
    c=mix(c,c*.55+vec3(.012,.018,.024),pad);
    float mark=max(line(r-6.,.17),max(step(abs(abs(q.x)-1.25),.24)*step(abs(q.y),2.1),step(abs(q.y),.24)*step(abs(q.x),1.25)));
    c=mix(c,vec3(.52,.44,.22)*bright,mark*.85);
    float lamps=line(r-6.75,.1)*step(.72,fract(atan(q.y,q.x)*2.546));
    c+=vec3(.25,1.6,1.1)*lamps;
  }else if(use==2.&&room>7.){
    // Lap pool, lit from below, on a timber deck
    vec2 b=abs(q-vec2(0.,1.4))-vec2(6.2,2.6);
    float pool=max(b.x,b.y);
    float board=1.-.5*grid(q.x*3.1,.07);
    vec3 wood=vec3(.155,.082,.044)*board*(.35+1.1*bright);
    c=mix(c,wood,step(pool,2.6)*inner);
    vec2 w=q*.9+vec2(time*.21,-time*.16);
    float ripple=noise(w*2.1)+.5*noise(w*4.7+time*.4);
    vec3 water=vec3(.02,.27,.33)*(.55+.6*ripple)*(.45+.8*night)+vec3(.05,.10,.11)*bright;
    water+=vec3(.16,.7,.75)*pow(abs(ripple-.72),.5)*.10;
    c=mix(c,water,step(pool,0.));
    c=mix(c,vec3(.3,.32,.33)*bright,line(pool-.14,.13));
  }else if(use==3.&&room>5.){
    // Allotments and paths
    vec2 bed=abs(fract(q/vec2(4.6,3.1)+.5)-.5)*vec2(4.6,3.1);
    float path=max(step(1.86,bed.x),step(1.15,bed.y));
    float row=.72+.28*sin(q.y*9.);
    c=mix(c,mix(meadow(q+floor(q/vec2(4.6,3.1)+.5)*7.,seed,bright)*row,c*1.25,path),inner);
  }else if(use==4.&&room>5.){
    // Solar arrays in rows
    vec2 cell=fract(vec2(q.x/1.7,q.y/2.7)+.5);
    float glass=step(.05,cell.x)*step(cell.x,.95)*step(.14,cell.y)*step(cell.y,.80);
    vec3 dark=vec3(.006,.016,.040)*(1.+.8*grid(q.x*3.53,.09)+.8*grid(q.y*2.6,.09));
    c=mix(c*.8,dark+vec3(.10,.13,.19)*bright*pow(cell.y,3.)*.4,glass*inner);
  }else if(use==5.&&room>8.){
    // A court for somebody's five-a-side
    vec2 b=abs(q)-vec2(8.2,5.);
    float field=max(b.x,b.y);
    vec3 paint=mix(vec3(.025,.066,.115),vec3(.15,.035,.040),step(length(q-vec2(sign(q.x)*8.2,0.)),3.6));
    c=mix(c,paint*(.5+1.3*bright),step(field,0.));
    float mark=max(line(field,.07),max(line(q.x,.06)*step(field,0.),line(length(q)-1.7,.06)));
    c=mix(c,vec3(.6)*bright,mark*.8);
  }
  return c;
}
// Up on the Halo: a running track, planting, and a pool that never ends.
vec3 haloRoof(vec3 c,vec2 p,float seed,float sun){
  float r=length(p),a=atan(p.y,p.x);
  vec3 bright=vec3(1.)*(.30+.9*sun)*mix(1.,.45,night);
  vec2 q=vec2(a*36.,r);
  if(r<33.2){
    c=vec3(.150,.040,.026)*(.45+1.2*bright)*(.8+.4*noise(p*3.));
    c=mix(c,vec3(.5)*bright,max(line(r-32.1,.05),line(r-33.,.05)));
  }else if(r<35.1){
    c=meadow(p,seed,bright);
  }else if(r<38.7){
    float ripple=noise(q*1.9+vec2(time*.3,-time*.2))+.5*noise(q*4.3+time*.4);
    c=vec3(.02,.30,.36)*(.55+.6*ripple)*(.5+.8*night)+vec3(.05,.10,.11)*bright;
    c+=vec3(.16,.7,.75)*pow(abs(ripple-.72),.5)*.12;
    c=mix(c,vec3(.02,.09,.13),line(mod(r-35.1,1.2)-.6,.05)*.7);
    c=mix(c,vec3(.34)*bright,max(line(r-35.2,.14),line(r-38.6,.14)));
  }else c=vec3(.170,.088,.046)*(1.-.5*grid(a*180.,.07))*(.4+1.1*bright);
  // Bridges for getting across the water, and light along both rims.
  float bridge=step(abs(fract(a*1.2732+.5)-.5)*28.6,1.1);
  if(r>35.1&&r<38.7)c=mix(c,vec3(.24,.25,.25)*bright,bridge);
  return c+vec3(.30,1.25,1.5)*(line(r-31.25,.06)+line(r-40.15,.06));
}
float floorHeight(float s){return s<.5?3.8:s<1.5?3.42:s<2.5?3.6:s<3.5?3.15:s<4.5?4.:s<5.5?4.2:s<6.5?3.5:s<7.5?5.2:s<8.5?3.3:s<9.5?3.4:s<10.5?3.6:3.3;}
float bayWidth(float s){return s==1.?1.62:s==3.?2.8:s==5.?2.4:s==6.?3.1:s>9.5?2.4:s>8.5?2.6:s>6.5?1.3:2.21;}
void main(){
  float dist=length(cameraPosition-vP);
  vec3 dir=normalize(vP-cameraPosition);
  float taken=floor(vData.x*.1);
  float seed=vData.x-10.*taken,top=vData.y,kind=vData.z,style=vData.w,y=vP.y;
  vec3 c;
  vec3 accent=style<.5?vec3(2.95,.023,.092):style<1.5?vec3(2.,.56,.093):style<2.5?vec3(.04,1.07,1.95):style<3.5?vec3(1.6,1.48,1.):style<4.5?vec3(.09,.71,1.72):style<5.5?vec3(.16,1.45,1.55):style<6.5?vec3(2.3,.95,.34):style<7.5?vec3(1.7,.14,1.25):style<8.5?vec3(2.35,.52,.09):style<9.5?vec3(.22,1.7,1.0):style<10.5?vec3(2.2,1.2,.42):vec3(2.3,.62,.16);
  float loft=smoothstep(0.,84.,y);
  float sun=kind<0.?max(0.,dot(vN,SUN))*.55:sunlit(vP,vN);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz,q=vUv;
    float room=style;
    vec3 albedo=texture2D(concrete,p/6.).rgb;
    vec2 normal=texture2D(concreteNormal,p/6.).rg-.5;
    float away=smoothstep(45.,170.,dist);
    float rain=mix(noise(p*.63)*.69+noise(p*2.)*.31+normal.x*.5,.56,away);
    float seam=max(grid(q.x/3.,.0046),grid(q.y/6.,.0025));
    vec4 worn=mix(texture2D(plate,p*.11),vec4(.46,.6,.12,1.),away*.8);
    vec3 stoneTone=mix(vec3(.060,.076,.098),vec3(.082,.072,.064),seed)*(.55+.9*worn.r);
    vec3 deck=stoneTone*(.18+albedo*1.34)*(1.-.81*seam)*mix(1.,.5,night);
    deck+=albedo*(.32+.5*worn.r)*sunColor()*sun*.42*(1.-.7*seam);
    c=deck+clouds(reflect(dir,normalize(vN+vec3(normal.x,0.,normal.y)*.49)))*(.055+.36*smoothstep(.48,.68,rain))*pow(max(0.,1.-abs(dir.y)),1.5);
    if(taken>1.5&&vN.y>0.)c=haloRoof(c,p+208.,seed,sun)+clouds(reflect(dir,vN))*.05;
    else if(kind==0.&&vN.y>0.){
      c=rooftop(c,q,vU,room,seed,taken,sun,1.-away);
      if(room>4.){
        float rim=line(vU-1.3,.08);
        float hazard=grid((q.x+q.y)*.9,.19)*line(vU-1.62,.1);
        c+=vec3(.36,.23,.061)*(rim+hazard)*step(fract(seed*61.),.62);
      }
      c+=vec3(.07,.097,.133)*grid(q.x/3.-.01,.0019);
    }
    if(kind>1.)c=deck+vec3(.22,.25,.26)*(grid(q.x/6.35,.005)+grid(q.y/6.35,.005))*.6;
    if(vN.y<0.){
      // Soffits are dark metal with a run of light tracing the edge above.
      c*=.092;
      if(kind==0.&&room>3.){
        float strip=line(vU-1.4,.07)+.6*line(vU-min(room*.62,6.),.05);
        c+=mix(vec3(1.5,.82,.36),vec3(.25,1.1,1.6),step(.5,fract(seed*7.)))*(strip+.045*exp(-abs(vU-1.4)*.9));
      }
    }
  }else{
    vec3 tangent=normalize(vec3(vN.z,0.,-vN.x));
    // Metres along the wall. Curved walls count one bay per facet.
    float u=vU;
    float h=floorHeight(style),w=bayWidth(style);
    vec2 uv=vec2(u/w,(y-top)/h);
    vec2 f=fract(uv),tile=floor(uv);
    // Honeycomb: every room is a cell with six walls.
    vec2 toward=vec2(0.,1.);
    float wallTo=1.;
    if(style==10.){
      const vec2 k=vec2(1.7320508,1.);
      vec2 s=vec2(u,y-top)/3.6;
      vec2 a=mod(s,k)-k*.5,b=mod(s-k*.5,k)-k*.5;
      toward=dot(a,a)<dot(b,b)?a:b;
      tile=floor((s-toward)*vec2(1.1547,2.)+.5);
      vec2 e=abs(toward);
      wallTo=.5-max(e.y,dot(e,vec2(.8660254,.5)));
      f=toward+.5;
    }
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed*153.));
    float suite=hash(vec2(floor(uv.x/3.),tile.y)+seed*11.);
    float transom=style==0.?.31:style==3.?.36:style==6.?.43:style==7.?.10:.161;
    float frame=max(grid(uv.x,style==6.?.006:.017),grid(uv.y,.015));
    // One storey in a dozen is all plant and louvres.
    float service=kind==0.&&y>9.&&style<8.5?step(.925,hash(vec2(tile.y*.731,seed*71.3))):0.;
    float glass=(1.-frame)*smoothstep(transom,transom+.018,f.y);
    if(style>8.5&&kind==0.){
      float soft=clamp(fwidth(uv.x)*.7,.004,.2);
      vec2 hole=style<9.5?abs(f-vec2(.5,.56))-vec2(.30,.33):abs(f-vec2(.5,.50))-vec2(.27,.26);
      glass=1.-smoothstep(-soft,soft,max(hole.x,hole.y));
      if(style<9.5)glass*=step(.24,bay);
      if(style==10.)glass=smoothstep(.075,.075+soft,wallTo);
      frame=0.;
    }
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
               style==2.?vec3(.86,1.02,1.45):style==3.?vec3(1.32,1.1,1.05):style==4.?vec3(1.08,.72,1.46):
               style==5.?vec3(.62,1.12,1.52):style==6.?vec3(1.02,1.18,1.22):style==7.?vec3(.82,.70,1.25):vec3(1.36,.92,.70);
      base*=mix(vec3(1.),dye,.62+.31*seed);
      if(style==3.||style==0.){
        float tile=texture2D(concrete,vec2(u,y)*.132).r;
        vec3 ceramic=style==3.?vec3(.33,.276,.205):vec3(.072,.162,.173);
        metal=mix(metal,tile*ceramic*(.39+.92*loft),.79);
        metal*=.62+.38*smoothstep(.01,.17,f.y);
      }
      if(style==6.){
        // Pale glazed bands wrap the whole floor.
        float cast_=texture2D(concrete,vec2(u,y)*.11).r;
        metal=vec3(.300,.312,.318)*(.45+.75*cast_)*(.34+.80*loft);
        metal*=.55+.45*smoothstep(.0,.13,f.y);
      }
      if(style==8.){
        // Deep fins close over the glass as the wall turns away.
        float turn=abs(dot(dir,tangent))/max(.12,abs(dot(dir,vN)));
        float fin=grid(uv.x,.10+.30*min(1.,turn*.42));
        glass*=1.-fin;
        metal=mix(metal,vec3(.150,.066,.032)*(.35+.95*worn.r)*(.5+.8*loft),.85);
        metal*=.62+.55*smoothstep(.1,.5,abs(f.x-.5));
      }
      if(style==9.){
        // A living wall: foliage rolls over everything that isn't a window.
        float leaf=noise(vec2(u,y)*1.35+seed*30.)*.6+noise(vec2(u,y)*5.2)*.4;
        float shade=.45+.75*smoothstep(.25,.75,noise(vec2(u*.55,y*.42)+seed*9.));
        metal=mix(vec3(.010,.034,.015),vec3(.075,.150,.034),leaf)*shade;
        metal=mix(metal,vec3(.21,.055,.10),step(.80,noise(vec2(u,y)*2.6+seed*70.))*step(.5,leaf));
        metal=mix(metal,vec3(.20,.21,.21)*(.4+.5*loft),max(grid(uv.y,.030),grid(uv.x/4.,.012)));
        metal*=.62+.8*loft;
      }
      if(style==10.){
        float tilt=dot(normalize(toward+.0001),vec2(-.35,.75));
        metal=vec3(.265,.225,.170)*(.42+.62*worn.r)*(.40+.65*loft)*(.72+.62*tilt*(1.-smoothstep(.0,.075,wallTo)));
        metal+=accent*.16*(1.-smoothstep(.0,.012,abs(wallTo-.062)))*step(.62,bay);
      }
      if(style==11.){
        // Brick, with stone lintels and a proud course at each floor.
        vec2 course=vec2(u/.46+.5*floor(y/.16),y/.16);
        float mortar=max(grid(course.x,.035),grid(course.y,.07))*(1.-smoothstep(25.,70.,dist));
        float tone=hash(floor(course)+seed*5.)*(1.-smoothstep(30.,90.,dist))+.5*smoothstep(30.,90.,dist);
        vec3 clay=mix(vec3(.150,.046,.030),vec3(.235,.112,.066),fract(seed*5.3)*.6+.4*tone);
        metal=mix(clay*(.55+.7*worn.r),vec3(.16,.14,.12),mortar*.6)*(.45+.75*loft);
        float lintel=step(abs(f.x-.5),.33)*step(abs(f.y-.80),.035)+step(abs(f.x-.5),.31)*step(abs(f.y-.215),.022);
        metal=mix(metal,vec3(.25,.225,.19)*(.4+.6*loft),min(1.,lintel+line(f.y-.985,.02)));
        // Something was painted here, long ago.
        float ghost=step(.80,hash(vec2(floor(u/11.),floor(y/15.))+seed*3.))*smoothstep(.35,.62,noise(vec2(u,y)*.9))*step(.35,glass<.5?1.:0.);
        metal=mix(metal,metal+vec3(.10,.085,.06)*(.3+loft),ghost*step(.5,fract(y*.33+floor(u*.21)*.5)));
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
    lit*=1.-service;
    c*=1.-.45*drip*(1.-glass);
    float blinds=mix(1.,.32,grid(uv.y*19.,.22)*step(.69,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.023*lit;
    c*=1.-frame*.76;
    if(style<8.5){
      c+=vec3(.079,.13,.17)*grid(uv.x-.022,.005)*(.21+loft);
      c+=vec3(.075,.101,.138)*grid(uv.y-.041,.01);
    }
    if(style==3. || style==0.){
      float concreteStrip=grid(uv.x/4.,.052);
      vec3 stone=texture2D(concrete,vec2(u,y)*.162).rgb;
      c=mix(c,stone*(vec3(.092,.112,.140)*(.32+loft)*mix(1.,.5,night)+warm*.42)*(1.-.5*drip),concreteStrip);
    }
    if(service>.5){
      float slat=grid(y*3.3,.24);
      c=metal*(.32+.9*slat)+vec3(.55,.19,.045)*(1.-slat)*.11*(.6+.4*sin(floor(uv.x/6.)*9.+seed*40.));
    }
    if(style==5.){
      // The frame is a diagonal net that carries four storeys at a time.
      vec2 net=vec2(uv.x+uv.y,uv.x-uv.y)*.25;
      float web=max(grid(net.x,.034),grid(net.y,.034));
      c=mix(c,vec3(.20,.225,.25)*(.30+.55*loft)*mix(1.,.5,night)+warm*.33,web);
      c+=accent*max(grid(net.x,.0045),grid(net.y,.0045))*.55;
    }
    if(style==7.&&kind==0.&&y>5.84){
      // A curtain of diodes over the windows. Slab edges break it into storeys.
      vec2 q=vec2(u,y);
      c=c*.30+broadcast(q,seed)*diodes(q,2.6)*mix(.95,1.35,night)*(1.-.75*grid(uv.y,.03));
    }
    if(style==4.) c+=accent*grid((u+seed*72.)/17.,.005)*.64;
    if(style==1.||style==3.)c+=accent*grid(uv.y/8.,.003)*.65;
    if(y<5.84 && kind==0.){
      // Store displays are recessed behind the moving glass highlights and mullions.
      float shop=floor(vUv.x+.5);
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
  gl_FragColor=vec4(mix(c,haze(dir,max(y,horizon(dist))),fog),1.);
}`
export const road = `
varying vec3 vP;
varying vec4 vClip,vStreet;
flat varying vec2 vKinds;
varying float vEdge;
uniform sampler2D puddle,asphalt,asphaltNormal,concrete,concreteNormal;
uniform float reflected;
${common}
float line(float d,float width){
  float aa=fwidth(d)*.6+.0001;
  return (1.-smoothstep(width-aa,width+aa,abs(d)))*min(1.,width*2./aa);
}
void main(){
  vec2 p=vP.xz;
  // Signed metres from the middle of the nearest street each way.
  vec2 uv=abs(vStreet.xy);
  bool first=uv.x<uv.y;
  float side=min(uv.x,uv.y),other=max(uv.x,uv.y);
  float along=first?vStreet.z:vStreet.w;
  float kind=first?vKinds.x:vKinds.y,crossing=first?vKinds.y:vKinds.x;
  float dist=length(cameraPosition-vP);
  float away=smoothstep(35.,150.,dist);
  vec3 aggregate=texture2D(asphalt,p/5.).rgb;
  vec2 bump=(texture2D(asphaltNormal,p/5.).rg-.5)*(1.-.7*away);
  float grit=aggregate.g;
  float wet=noise(p*.45)*.54+noise(p*2.3)*.12+grit*.3;
  // Puddle edges soften into an even sheen before they get smaller than a pixel.
  float pool=mix(smoothstep(.34,.563,wet),.4,away);
  float paint=.51+grit*.69;
  vec3 c=vec3(.066,.086,.126)*aggregate;
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  // The canal and the bay. Quays keep their stone, and the bridges stay road.
  float shore=max(abs(p.x),abs(p.y));
  float bay=step(324.,vEdge);
  float water=max(bay,step(1.5,vKinds.y)*step(uv.y,4.8)*step(9.4,uv.x)*step(vEdge,324.));
  float land=step(446.,shore)*bay;
  vec2 round_=p+208.;
  float r=length(round_);
  float circus=step(r,45.1);
  float glow=0.;
  bool onRoad=side<6.9&&(kind<.5||(crossing<.5&&other<6.9));
  if(circus>.5&&side>6.9)onRoad=false;
  if(onRoad){
    float arrow=grid(along/5.,.236)*grid((side-3.4)/13.,.0048);
    if(other>8.4){
      c+=vec3(.41,.234,.048)*line(side-.145,.05)*paint;
      c+=vec3(.235,.274,.28)*(arrow+line(side-6.59,.075))*paint;
    }
    if(other>5.65&&other<7.47&&side<6.45)c+=vec3(.292,.326,.369)*grid(side*1.4,.225)*paint;
  }else if(circus>.5){
    // The round square: rings of stone set around a compass, with lit joints.
    float a=atan(round_.y,round_.x);
    float ringId=floor(r/3.1);
    float count=max(6.,floor(ringId*6.2832*3.1/3.6));
    float cut=a*count/6.2832+ringId*.5;
    float tone=hash(vec2(floor(cut),ringId+3.));
    float joint=max(line(mod(r,3.1)-.02,.022),grid(cut,.022/max(.4,r)*count/6.2832));
    c=texture2D(concrete,p/3.4).rgb*mix(vec3(.135,.118,.108),vec3(.088,.098,.118),tone)*(1.-joint*.8);
    bump=texture2D(concreteNormal,p/3.4).rg-.5;
    float star=grid(a*8./6.2832+.0,.030)*step(12.,r)*step(r,24.);
    c=mix(c,vec3(.23,.145,.062)*(.5+paint),star*.8);
    glow=line(r-11.,.07)+line(r-24.8,.07)+line(r-43.2,.09)+.7*grid(a*36./6.2832,.0035)*step(24.8,r)*step(r,43.2);
    pool*=.8;
  }else if(kind>.5&&kind<1.5&&side<8.2){
    // Streets for walking: warm pavers, a thread of water and rows of tree pits.
    vec2 q=vec2(first?vStreet.x:vStreet.y,along);
    vec2 slab=vec2(q.x/1.25,q.y/.62+floor(q.x/1.25)*.5);
    float tone=hash(floor(slab));
    float joint=max(grid(slab.x,.014),grid(slab.y,.024));
    c=texture2D(concrete,p/2.6).rgb*mix(vec3(.150,.112,.090),vec3(.105,.104,.112),tone)*(1.-joint*.75*(1.-away));
    bump=texture2D(concreteNormal,p/2.6).rg-.5;
    c=mix(c,vec3(.19,.118,.050)*(.4+paint),max(line(side-3.3,.09),line(side-6.9,.07)));
    float rill=1.-smoothstep(.42,.46,side);
    float flow=noise(vec2(q.x*5.,q.y*1.4-time*1.9));
    c=mix(c,vec3(.010,.060,.072)*(.6+flow),rill);
    glow=line(side-.47,.045)*1.2;
    pool=mix(pool*.75,1.1,rill);
    vec2 pit=vec2(side-5.15,(fract(q.y/8.6667)-.5)*8.6667);
    float grate=max(abs(pit.x),abs(pit.y))-.78;
    c=mix(c,vec3(.018,.020,.022)*(1.+2.*grid(length(pit)*4.,.2)),1.-smoothstep(-.03,.03,grate));
  }else{
    // Pavements, then the yards and lanes inside each block.
    float yard=step(9.6,side);
    vec2 q=p/mix(3.,2.1,yard);
    float crack=yard>.5?max(grid(p.x/1.05,.012),grid(p.y/1.05,.012)):max(grid(side/1.3,.005),grid(along/2.,.004));
    c=texture2D(concrete,q).rgb*mix(vec3(.068,.086,.117),vec3(.070,.066,.078),yard)*(1.-crack*.88);
    bump=texture2D(concreteNormal,q).rg-.5;
    if(side<7.09)c=vec3(.165,.19,.21)*paint;
    c+=vec3(.29,.104,.032)*line(side-7.48,.06)*grid(along*4.,.35);
    pool*=.69+.3*yard;
    // The last street has a boardwalk on its open side.
    if(vEdge>319.4){
      float board=grid(vEdge/.31,.09);
      c=texture2D(concrete,p/2.).rgb*vec3(.128,.084,.056)*(1.-.7*board*(1.-away));
      pool*=.6;
    }
  }
  vec2 screen=vClip.xy/vClip.w*.5+.5;
  vec2 smear=bump*(.103-.091*pool)+.008*(noise(p*6.)-.5);
  vec2 at=vec2(screen.x,1.-screen.y)+smear;
  vec3 mirror=texture2D(puddle,clamp(at,.005,.995)).rgb;
  vec3 dir=normalize(vP-cameraPosition);
  float fresnel=pow(max(0.,1.-abs(dir.y)),3.);
  float open=0.;
  if(water>.5){
    // Two crossing wave trains, chopped by rain. Neon stretches along the slope.
    float calm=1.-smoothstep(60.,260.,dist);
    vec2 q=p*vec2(.62,1.05)*mix(1.,.45,bay);
    vec2 slope=vec2(noise(q+time*vec2(.35,.12))-noise(q+vec2(.21,0.)+time*vec2(.35,.12)),noise(q*1.7-time*.3)-noise(q*1.7+vec2(0.,.2)-time*.3));
    slope+=.4*(vec2(noise(p*6.+time*1.7),noise(p*6.3-time*1.9))-.5)*calm;
    slope*=.35+.65*calm;
    float ripple=slope.x+slope.y;
    c=mix(vec3(.006,.020,.026),vec3(.012,.052,.050),.5+ripple)*(1.-.5*night);
    c=mix(c,mix(vec3(.004,.030,.044),vec3(.012,.090,.098),smoothstep(.25,.75,noise(p*.021+time*.01)+ripple*.5))*(1.-.6*night),bay);
    mirror=texture2D(puddle,clamp(vec2(screen.x,1.-screen.y)+slope*vec2(.10,.22),.005,.995)).rgb*1.35;
    // From high up the mirror is switched off, so the bay reflects the sky itself.
    vec3 up=normalize(vec3(slope.x*.8,1.,slope.y*.8));
    vec3 back=reflect(dir,up);
    back.y=abs(back.y);
    mirror=mix(clouds(back)*.8,mirror,reflected);
    open=1.-reflected;
    float glitter=pow(max(0.,dot(back,SUN)),mix(90.,190.,bay));
    float spark=noise(p*1.9+time*.8);
    c+=sunColor()*glitter*mix(.5+1.6*spark,3.4*smoothstep(.52,.86,spark)+.22,bay)*(1.-night*.8);
    float bank=bay>.5?(vEdge-324.):4.8-uv.y;
    c+=vec3(.05,.42,.52)*exp(-bank*mix(2.4,.5,bay))*mix(.55,.34,bay)+vec3(.5,.62,.66)*smoothstep(.22,.0,bank-.12*ripple)*.35;
    pool=1.25;
  }
  if(land>.5){
    float blocks=noise(p*.06);
    c=vec3(.012,.016,.024)+vec3(.30,.16,.07)*step(.975,hash(floor(p*.34)))*(.4+blocks);
    pool=.12;
  }
  c*=mix(1.,.5,night);
  float sun=sunSoft(vP+SUN*.2)*SUN.y;
  c+=(aggregate*.36+.02)*sunColor()*sun*(1.-.45*pool)*(1.-.9*water);
  float glare=pow(max(0.,dot(reflect(dir,normalize(vec3(bump.x*.9,1.,bump.y*.9))),SUN)),46.);
  c+=sunColor()*glare*sun*(.35+2.6*pool)*(1.-water);
  c+=mirror*(.12+.72*fresnel)*(.21+.75*pool)*max(reflected,open)*(1.-land);
  float bright=1.-water;
  c+=vec3(.05,.62,.74)*glow*(.55+.5*night)*bright;
  c+=vec3(.011,.092,.213)*exp(-abs(side-7.)*.61)*wet*bright;
  c+=vec3(.194,.007,.033)*exp(-abs(side-7.)*.83)*noise(p*.23)*bright;
  // Light from shopfronts and lanterns settles in the lanes between buildings.
  c+=mix(vec3(.20,.075,.028),vec3(.028,.095,.13),noise(p*.05))*smoothstep(10.,15.,side)*(.35+.75*pool)*(.35+.65*night)*bright;
  // Lamp pools at the two lit corners of each crossing.
  vec2 cell=vStreet.xy;
  float pools=exp(-dot(cell-vec2(6.0,-8.2),cell-vec2(6.0,-8.2))*.034)+exp(-dot(cell-vec2(-6.0,8.2),cell-vec2(-6.0,8.2))*.034);
  c+=vec3(.42,.45,.44)*pools*(.25+aggregate.g)*bright*mix(.55,1.1,night)*step(vEdge,300.);
  gl_FragColor=vec4(mix(c,haze(dir,horizon(dist)),fogAt(dist*mix(1.,.8,bay))),1.);
}`
