// Moving pictures for the media walls and the big screens, drawn in code. Needs a
// `time` uniform. `q` is metres along the wall and up it, so the same show fits
// a screen on a corner and a tower that is all screen.
export const broadcastGLSL = `
float bHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(bHash(i),bHash(i+vec2(1.,0.)),f.x),mix(bHash(i+vec2(0.,1.)),bHash(i+1.),f.x),f.y);
}
// Rolling neon surf, one crest behind the other.
vec3 showWaves(vec2 q){
  float y=mod(q.y,46.);
  vec3 c=mix(vec3(.10,.01,.16),vec3(.95,.13,.30),smoothstep(24.,46.,y))+vec3(.9,.42,.12)*smoothstep(38.,46.,y);
  for(int i=0;i<5;i++){
    float k=float(i);
    float crest=37.-k*8.4+2.9*sin(q.x*.19+time*(.34+.09*k)+k*2.1)+1.2*sin(q.x*.46-time*.62+k*3.3);
    float under=step(y,crest),deep=(crest-y);
    vec3 body=mix(vec3(.05,.22,.62),vec3(.01,.52,.60),k*.25)*exp(-deep*.13);
    body+=vec3(.10,.55,.85)*.35*step(.72,fract(deep*.42-.2*sin(q.x*.3+k)));
    c=mix(c,body,under);
    c+=vec3(.75,1.25,1.3)*exp(-abs(deep)*2.6);
  }
  return c;
}
// A slatted sun going down over a grid.
vec3 showSun(vec2 q){
  float y=mod(q.y,46.)-25.,x=mod(q.x+11.,22.)-11.;
  float r=length(vec2(x,y));
  vec3 c=mix(vec3(.03,.01,.13),vec3(.42,.03,.32),smoothstep(21.,-13.,y));
  c+=step(.988,bHash(floor(q*1.7)))*vec3(.9,.8,1.)*step(2.,y);
  float slat=step(.1+.55*smoothstep(3.,-9.,y),fract(y*.55-time*.35))+step(2.5,y);
  vec3 disc=mix(vec3(1.7,.10,.45),vec3(1.8,1.15,.25),smoothstep(-8.,8.,y));
  c=mix(c,disc,step(r,8.8)*min(1.,slat));
  c+=vec3(1.1,.18,.4)*exp(-max(0.,r-8.8)*.55)*.5;
  if(y<-12.5){
    float deep=-12.5-y;
    float rows=smoothstep(.80,1.,sin(24./(deep*.25+.5)-time*2.2)*.5+.5);
    float cols=smoothstep(.90,1.,cos(x*5.2/(1.+deep*.42))*.5+.5);
    c=vec3(.03,.01,.10)+vec3(.12,.85,1.25)*max(rows,cols)*(.35+.05*deep);
  }
  return c;
}
// Levels.
vec3 showBars(vec2 q){
  vec2 id=vec2(floor(q.x/1.6),floor(q.y/1.15));
  float y=fract(q.y/34.),row=floor(q.y/34.);
  float level=.12+.8*bNoise(vec2(id.x*.55+row*9.,time*1.5))*(.65+.35*bNoise(vec2(id.x*3.1,time*4.)));
  float block=step(.16,fract(q.x/1.6))*step(.24,fract(q.y/1.15));
  vec3 tone=mix(vec3(.05,.85,1.2),mix(vec3(.9,.15,1.2),vec3(1.7,.2,.35),smoothstep(.45,.85,y)),smoothstep(.1,.5,y));
  float on=step(y,level),peak=step(abs(y-level-.03),.018);
  return vec3(.012,.010,.045)+block*(tone*(.07+on*.95)+peak*vec3(1.2));
}
// Sonar rings round a drifting point.
vec3 showRings(vec2 q){
  vec2 p=vec2(mod(q.x+12.,24.)-12.,mod(q.y,46.)-23.)-vec2(4.*sin(time*.31),7.*cos(time*.23));
  float r=length(p),a=atan(p.y,p.x);
  float ring=smoothstep(.45,1.,sin(r*1.25-time*2.1))*(.35+.65*step(.18,fract(a*2.2+floor(r/5.)*.37+time*.05)));
  vec3 c=vec3(.02,.03,.08)+mix(vec3(1.7,.75,.12),vec3(.08,.9,1.1),smoothstep(3.,19.,r))*ring;
  return c+vec3(1.8,1.3,.7)*(1.-smoothstep(1.5,1.8,r));
}
// Columns of glyphs that nobody can quite read.
vec3 showGlyphs(vec2 q){
  vec2 cell=floor(q/vec2(1.9,2.1)),f=fract(q/vec2(1.9,2.1));
  float speed=.35+.9*bHash(vec2(cell.x,3.));
  float tick=floor(time*speed*1.3+bHash(cell)*5.);
  vec2 bit=floor((f-.14)/.72*vec2(5.,6.));
  float inside=step(.14,f.x)*step(f.x,.86)*step(.14,f.y)*step(f.y,.86);
  // Strokes run along rows and columns, so each cell reads as writing.
  float stroke=step(.56,bHash(vec2(bit.y,cell.x+tick)+cell.y*7.))*step(1.,mod(bit.y,2.)+.5)+step(.62,bHash(vec2(bit.x+9.,cell.y+tick)+cell.x*5.))*step(1.,mod(bit.x,2.)+.5);
  float fall=fract(cell.y*.031+time*speed*.16+bHash(vec2(cell.x,8.)));
  vec3 tone=mix(vec3(.02,.75,.55),vec3(.85,1.5,1.3),smoothstep(.86,1.,fall));
  return vec3(.003,.022,.026)+tone*min(1.,stroke)*inside*(.05+fall*fall*1.1);
}
vec3 show(vec2 q,float n){
  n=mod(n,5.);
  return n<.5?showWaves(q):n<1.5?showSun(q):n<2.5?showBars(q):n<3.5?showRings(q):showGlyphs(q);
}
vec3 broadcast(vec2 q,float seed){
  float beat=time/19.+seed*31.,n=floor(beat),f=fract(beat);
  // Blocks of the next programme arrive one by one at the end of each slot.
  float late=smoothstep(.93,1.,f);
  float next=step(bHash(floor(q/vec2(2.6,1.3))+n)+.001,late);
  return show(q,n+next);
}
// Diodes up close that melt into an even glow before they get too fine to draw.
float diodes(vec2 q,float pitch){
  float size=(fwidth(q.x)+fwidth(q.y))*pitch;
  float dot_=1.-smoothstep(.20,.40,length(fract(q*pitch)-.5));
  return mix(dot_*2.1,.72,smoothstep(.10,.34,size));
}
`
