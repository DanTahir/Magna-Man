import { mood, lightGLSL } from './mood.js'
import * as T from 'three'
import { opening, clearance } from './skyways.js'

// What a walkway is paved with. 0 and 1 are the floor and ceiling of a passage.
const paving = { garden: 3, timber: 4, rail: 5, park: 6, road: 7 }

// Local +X is the right wall when facing towards the negative end of the arcade.
// Keep metre coordinates on each strip so path lighting lines up across bridges.
export function passageSurfaces(scene, city, assets) {
  const positions = [],
    coords = [],
    data = [],
    axes = [],
    indices = []
  function panel({ x, z, y, dx, dz, tier, length, id = 0 }, width, kind) {
    const first = coords.length / 2
    const ceiling = kind === 1
    const h = y + (ceiling ? clearance - 0.025 : 0.015)
    const spacing = length / Math.max(1, Math.round(length / 5))
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const side = u * width * 0.5,
        along = v * length * 0.5
      positions.push(x + dz * side + dx * along, h, z - dx * side + dz * along)
      coords.push(side, along)
      data.push(width * 0.5, length * 0.5, tier, kind)
      axes.push(dx, dz, spacing, kind === 2 ? length / Math.ceil(length / 3.1) : (id * 3) % 6)
    }
    for (const i of ceiling ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) indices.push(first + i)
  }
  for (const p of city.passages) {
    panel(p, opening, 0)
    panel(p, opening, 1)
  }
  // A walkway is one long strip that takes every bend and climb of its deck.
  function strip(r) {
    const first = coords.length / 2,
      kind = paving[r.kind] ?? 2,
      half = r.length / 2
    const bay = r.length / Math.max(1, Math.round(r.length / 5)),
      post = r.length / Math.ceil(r.length / 3.1)
    for (const p of r.list) {
      const reach = r.reach(p.s)
      for (const s of [-1, 1]) {
        positions.push(p.x + p.tz * s * reach, p.y + 0.015, p.z - p.tx * s * reach)
        coords.push(s * reach, p.s - half)
        data.push(reach, half, r.tier, kind)
        axes.push(p.tx, p.tz, bay, post)
      }
    }
    for (let i = 0; i < r.list.length - 1; i++) {
      const a = first + i * 2
      indices.push(a, a + 2, a + 3, a, a + 3, a + 1)
    }
  }
  for (const r of [...city.ribbons, ...city.viaducts, ...city.roads]) strip(r)
  if (!indices.length) return () => {}
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(coords, 2))
  geo.setAttribute('region', new T.Float32BufferAttribute(data, 4))
  geo.setAttribute('axes', new T.Float32BufferAttribute(axes, 4))
  geo.setIndex(indices)
  const time = { value: 0 }
  const mat = new T.ShaderMaterial({
    uniforms: {
      ...mood,
      time,
      grain: { value: assets.concrete },
      stoneNormal: { value: assets.concreteNormal },
      street: { value: assets.stores },
      circuit: { value: assets.circuit },
      canopy: { value: assets.canopy },
    },
    vertexShader: `
     attribute vec4 region,axes;
     varying vec4 dims,frame;
     varying vec3 world;
     varying vec2 local;
     void main(){
       world=position;local=uv;dims=region;frame=axes;
       gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
     }`,
    fragmentShader: surface,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.name = 'Arcade surfaces'
  scene.add(mesh)
  return (t) => {
    time.value = t
  }
}

const surface = `
${lightGLSL}
varying vec4 dims,frame;
varying vec3 world;
varying vec2 local;
uniform sampler2D grain,stoneNormal,street,circuit,canopy;
uniform float time;

// Antialiased distance fields. Distance and feather are in metres.
float mask(float d,float feather){
 return 1.-smoothstep(-feather,feather,d);
}
float stripe(float d,float width,float feather){
 return mask(abs(d)-width,feather)*min(1.,width/feather);
}
float repeatAt(float d,float size){
 return mod(d+size*.5,size)-size*.5;
}
float cell(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float mottle(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(cell(i),cell(i+vec2(1,0)),f.x),mix(cell(i+vec2(0,1)),cell(i+1.),f.x),f.y);
}
float bevel(vec2 p,vec2 halfSize,float cut){
 vec2 b=abs(p)-halfSize;
 return max(max(b.x,b.y),.7071*(b.x+b.y+cut));
}

// One cassette per pair of structural ribs. The floor traces the same emitters
// with a larger filter footprint, keeping the reflected lights under the fixtures.
vec2 cassette(vec2 p){
 return vec2(abs(p.x),mod(p.y+dims.y,frame.z)-frame.z*.5);
}
vec3 fixtures(vec2 p,float aa,vec3 tint,vec3 lamp){
 float diffuser=bevel(p-vec2(1.42,0.),vec2(.34,frame.z*.326),.23);
 float lip=bevel(p-vec2(1.42,0.),vec2(.63,frame.z*.388),.36);
 float bar=bevel(p-vec2(3.68,0.),vec2(.078,frame.z*.385),.08);
 float split=1.-stripe(p.y,.052,aa);
 vec3 core=lamp*(mask(diffuser,aa)*split*min(1.,.36/aa)+.078*exp(-abs(diffuser)*3.));
 return core+tint*(stripe(lip,.027,aa)*1.66+mask(bar,aa)*2.32*min(1.,.12/aa));
}

vec3 ceiling(vec2 p,float aa,vec3 tint,vec3 lamp){
 float d=bevel(p-vec2(1.42,0.),vec2(.67,frame.z*.395),.36);
 float rim=bevel(p-vec2(1.42,0.),vec2(.412,frame.z*.338),.25);
 float end=frame.z*.5-abs(p.y);
 vec3 metal=dims.z<.5?vec3(.159,.076,.046):dims.z<1.5?vec3(.052,.091,.17):vec3(.151,.137,.096);
 float crossLight=exp(-abs(p.x-1.42)*.93)+.55*exp(-abs(p.x-3.7)*1.44);
 vec3 col=metal*(.45+crossLight)*(.43+.88*texture2D(grain,local*.33).r);
 // Rolled edges, shadow gaps, two slotted return vents and a service spine.
 col*=1.-.83*max(mask(d,aa),stripe(p.x-3.68,.21,aa));
 col+=metal*(1.7*stripe(d-.07,.035,aa)+1.9*stripe(rim,.04,aa));
 float vent=bevel(p-vec2(2.8,0.),vec2(.29,frame.z*.388),.124);
 col*=1.-mask(vent,aa)*(.37+.58*stripe(repeatAt(p.y,.17),.048,aa));
 col+=metal*stripe(vent,.018,aa);
 float slit=min(abs(p.x-.32),abs(p.x-4.32));
 col*=1.-.84*stripe(slit,.049,aa);
 col+=metal*stripe(slit-.064,.02,aa);
 col+=tint*(.5*exp(-abs(p.x-3.68)*4.)+.23*exp(-p.x*3.));
 col*=smoothstep(.03,.66,end)*(.43+.57*smoothstep(.12,1.6,6.-p.x));
 float rib=stripe(repeatAt(p.y,.076),.004,aa)*.098;
 return col+fixtures(p,aa,tint,lamp)*(1.-rib);

}

// Ray projected onto the first shop facade. The source rectangles and order
// match the window atlases. A coarse mip models the spread on polished stone.
vec3 windows(float depth,float side,float h,float lod,vec3 tint){
 float bay=(depth+dims.y-.5)*3./(2.*dims.y-1.);
 // Interpolation can nudge an integral seed across an atlas row boundary.
 float id=mod(floor(frame.w+.5)+floor(bay)+2.*step(0.,side),6.);
 vec2 uv=vec2(.5+side*(fract(bay)-.5),(h-.185)/3.1);
 float border=min(uv.x,1.-uv.x);
 float glass=smoothstep(.032,.078,border)*smoothstep(.13,.44,h)*(1.-smoothstep(3.,3.39,h));
 uv=clamp(uv*vec2(.957,.89)+vec2(.0215,.055),.03,.97);
 vec2 cell=(uv+vec2(mod(id,2.),2.-floor(id*.5)))/vec2(2.,3.);
 vec3 shop=vec3(0.);
 if(dims.z<.5)shop=textureLod(street,vec2(uv.x,(3.-mod(id,4.)+uv.y)*.25),lod).rgb;
 else if(dims.z<1.5)shop=textureLod(circuit,cell,lod).rgb;
 else shop=textureLod(canopy,cell,lod).rgb;
 float led=min(abs(h-5.36),abs(h-7.86));
 return shop*glass*1.47+tint*(.4*exp(-abs(h-3.8)*3.4)+1.45*exp(-abs(h-.14)*15.)+.59*exp(-led*8.));
}

vec3 reflection(vec2 ray,float rise,float aa,vec3 tint,vec3 lamp){
 float side=ray.x<0.?-1.:1.;
 float toWall=max(.001,dims.x-.14-side*local.x)/max(abs(ray.x),.001);
 float toRoof=8.96/rise;
 float toEnd=(dims.y-sign(ray.y)*local.y)/max(abs(ray.y),.001);
 bool bridge=dims.w>1.5;
 vec3 sky=vec3(.074,.144,.234)+vec3(.24,.081,.049)*smoothstep(.64,1.,dot(ray,vec2(frame.x,-frame.y)));
 if(bridge){
   float h=toWall*rise;
   float post=repeatAt(local.y+dims.y+ray.y*toWall,frame.w);
   float uprights=exp(-abs(post)*7.)*(1.-smoothstep(.85,.99,h));
   return sky*(.77-uprights*.67)+tint*(.83*exp(-abs(h-.86)*11.)+.19*exp(-h*.84));
 }
 float hit=min(toRoof,toWall);
 float opening=smoothstep(-1.6,2.,hit-toEnd);
 vec3 daylight=sky*(.18+.45*smoothstep(.3,4.,toEnd*rise));
 if(opening>=1.)return daylight;
 vec3 reflected=vec3(0.);
 if(toRoof<toWall){
   vec2 p=cassette(local+ray*toRoof);
   reflected=fixtures(p,.115+aa+toRoof*.018,tint,lamp);
 }else{
   float at=local.y+ray.y*toWall;
   reflected=windows(at,side,toWall*rise,clamp(3.02+toWall*.15,3.,5.9),tint);
 }
 return mix(reflected,daylight,opening);
}

// Decks with a character of their own: garden paths, timber, the transit
// guideway, the park on top of the three towers and the raised roads.
vec3 openDeck(vec3 dir,float aa,vec3 tint){
 float x=abs(local.x),wall=dims.x-x,s=local.y+dims.y;
 vec3 g=texture2D(grain,local*.23).rgb;
 vec3 albedo,light=vec3(0.);
 float gloss=.22;
 if(dims.w<3.5){
   // Long pavers, with grass coming up through the gaps beside the beds.
   float row=floor(local.x/.46),shift=s+fract(sin(row*91.7)*43.7)*2.6;
   float slab=floor(shift/2.6),tone=cell(vec2(row,slab));
   float joint=max(stripe(repeatAt(local.x,.46),.011,aa),stripe(repeatAt(shift,2.6),.011,aa));
   albedo=mix(vec3(.36,.33,.29),vec3(.20,.205,.215),tone)*(.45+.95*g)*(1.-.75*joint);
   float wild=step(wall,2.)*step(.52,cell(vec2(row,slab+9.)));
   float blade=mottle(local*vec2(5.3,4.1))*.6+mottle(local*17.)*.4;
   albedo=mix(albedo,mix(vec3(.045,.085,.022),vec3(.18,.215,.06),blade),wild);
   gloss*=1.-wild;
   light+=vec3(2.6,1.35,.5)*(stripe(wall-.93,.018,aa)+.07*exp(-abs(wall-.93)*2.3))*step(2.25,dims.x);
 }else if(dims.w<4.5){
   float plank=floor(s/.2),tone=cell(vec2(plank,3.));
   float joint=stripe(repeatAt(s,.2),.009,aa);
   float fibre=texture2D(grain,vec2(local.x*.62+tone*7.,s*.09)).r;
   albedo=mix(vec3(.30,.165,.085),vec3(.20,.125,.085),tone)*(.45+.85*fibre)*(1.-.8*joint);
   light+=vec3(2.6,1.35,.5)*.10*exp(-wall*2.6);
 }else if(dims.w<5.5){
   // Coils either side of a slot. A pulse runs down the line ahead of each train.
   float tie=stripe(repeatAt(s,1.1),.2,aa);
   albedo=vec3(.17,.175,.185)*(.4+g.r)*(1.-.5*tie);
   albedo=mix(albedo,vec3(.045,.05,.065),stripe(x-1.68,.2,aa));
   vec3 hue=dims.z<.5?vec3(1.6,.10,.28):vec3(.10,1.05,1.55);
   float pulse=pow(max(0.,cos(s*.055-time*1.43)),30.);
   light+=hue*(.35+4.*pulse)*stripe(x-1.68,.05,aa)*step(.45,fract(s/2.2));
   light+=hue*.10*exp(-wall*1.7);
 }else if(dims.w>6.5){
   // Tarmac with the same paint as the streets below, and studs that light the way.
   float wear=mottle(local*vec2(1.9,.31));
   albedo=vec3(.19,.215,.265)*(.25+.9*g)*(.8+.3*wear);
   albedo*=1.-.34*(stripe(x-1.02,.3,.3)+stripe(x-2.68,.3,.3));
   float chalk=.6+.5*g.g;
   albedo=mix(albedo,vec3(.85,.50,.11)*chalk,stripe(x-.145,.05,aa));
   albedo=mix(albedo,vec3(.62,.68,.70)*chalk,stripe(x-2.98,.055,aa));
   // Arrows in each lane, pointing the way its cars go.
   float ahead=repeatAt(6.-s*sign(local.x),26.),lane=abs(x-1.85);
   float mark=max(stripe(ahead+.9,.9,aa)*stripe(lane,.07,aa),step(0.,ahead)*mask(ahead*.42+lane-.42,aa));
   albedo=mix(albedo,vec3(.62,.68,.70)*chalk,mark*.9);
   vec2 stud=vec2(x-3.06,repeatAt(s,5.2));
   light+=vec3(.5,1.5,1.9)*mask(length(stud)-.075,aa)*min(1.,.1/aa);
   light+=(dims.z<.5?vec3(1.5,.5,.12):dims.z<1.5?vec3(.10,1.05,1.55):vec3(.14,1.5,.8))*.07*exp(-wall*1.9);
   gloss=.3+.25*wear;
 }else{
   // Lawns, a wandering path, and a pool along the edge that faces the bay.
   float bend=2.7*sin(s*.071)+1.1*sin(s*.17+1.);
   float path=abs(local.x-bend)-1.3;
   float turf=mottle(local*1.7)*.5+mottle(local*7.)*.3+mottle(local*23.)*.2;
   vec3 lawn=mix(vec3(.040,.085,.022),vec3(.150,.205,.055),turf)*(.86+.28*step(0.,sin(s*1.9)));
   float bloom=step(.74,mottle(local*.8+30.))*step(.58,mottle(local*9.));
   lawn=mix(lawn,mix(vec3(.46,.07,.17),vec3(.52,.36,.08),step(.5,mottle(local*.3))),bloom);
   albedo=mix(vec3(.38,.33,.27)*(.5+.85*g),lawn,smoothstep(-aa,aa,path));
   light+=vec3(1.9,1.2,.6)*stripe(path-.09,.03,aa)*step(.72,fract(s/2.4));
   vec2 b=vec2(abs(local.y)-18.,abs(dims.x-local.x-2.35)-1.75);
   float pool=max(b.x,b.y);
   if(pool<1.1){
     float board=stripe(repeatAt(local.x,.17),.01,aa);
     albedo=vec3(.27,.165,.10)*(.5+.8*g.r)*(1.-.7*board);
     gloss=.3;
   }
   if(pool<0.){
     vec2 q=local*1.35;
     float a=mottle(q+vec2(time*.31,time*.12)),b2=mottle(q*1.9-vec2(time*.23,-time*.19));
     float web=pow(1.-abs(a-b2),9.);
     albedo=vec3(.02,.16,.19);
     light+=vec3(.02,.30,.34)*(.35+.75*web)*mix(.7,1.35,night);
     gloss=1.;
   }
   light+=vec3(.15,1.1,1.3)*stripe(pool-.05,.03,aa);
 }
 vec3 sky=mix(vec3(.25,.31,.43),vec3(.050,.058,.105),night);
 vec3 warm=sunColor()*sunSoft(world+SUN*.3);
 vec3 col=albedo*(sky*(.55+.45*smoothstep(0.,.9,wall))+warm*SUN.y*1.15)+light;
 // Wet sheen towards the horizon.
 float glance=pow(1.-clamp(-dir.y,0.,1.),4.);
 col+=(sky*.55+haze(reflect(dir,vec3(0.,1.,0.)),120.)*.8)*gloss*(.08+.9*glance);
 col+=warm*gloss*.35*pow(max(0.,dot(reflect(dir,normalize(vec3(g.r-.5,3.2,g.g-.5))),SUN)),38.);
 return col;
}

// Directional sunlight from the same azimuth as the main city key light.
float bridgeShadow(float wall,float aa){
 float sunX=max(.24,abs(dot(vec2(.66,.46),frame.xy)));
 float sunZ=dot(vec2(.46,-.66),frame.xy);
 float u=dims.x-.14-local.x;
 float v=local.y+dims.y;
 float fraction=clamp(u*.67/sunX,0.,1.);
 float post=abs(repeatAt(v+fraction*sunZ/.67,frame.w));
 float penumbra=aa+.026+.13*fraction;
 float shadow=mask(post-.063,penumbra)*mask(u-sunX/.67,penumbra)*mask(-u,aa);
 shadow+=.73*stripe(u-.89*sunX/.67,.067,penumbra);
 float foot=length(vec2(wall-.14,repeatAt(v,frame.w)));
 return (1.-.41*shadow)*(1.-.79*exp(-foot*3.7))*(1.-.58*exp(-wall*2.2));
}

vec3 floorFinish(vec2 ray,float rise,float aa,vec3 tint,vec3 lamp){
 float end=dims.y-abs(local.y), x=abs(local.x), wall=dims.x-x;
 vec2 p=cassette(local);
 bool bridge=dims.w>1.5;
 vec2 uv=local*vec2(.225,.183);
 vec3 grainColor=texture2D(grain,uv).rgb;
 vec2 bump=texture2D(stoneNormal,uv).rg-.5;
 vec3 base=dims.z<.5?vec3(.112,.082,.074):dims.z<1.5?vec3(.066,.097,.157):vec3(.156,.146,.129);
 float seam=frame.z*.5-abs(p.y);
 float foot=length(vec2(wall,seam));
 float shadow=(1.-.87*exp(-foot*1.59))*(1.-.62*exp(-wall*3.6));
 if(bridge)shadow=bridgeShadow(wall,aa);
 else shadow*=.51+.48*smoothstep(.05,.98,seam);
 float beam=1.-smoothstep(.11,1.62,length(vec2(x-1.46,p.y*.52)));
 vec3 lit=bridge?vec3(.67,.87,1.25):vec3(.51,.55,.73)+lamp*(.085+.24*beam);
 vec3 col=base*grainColor*lit;
 if(!bridge)col+=vec3(.084,.145,.24)*exp(-end*.42);
 // Narrow decks bring the two light rails closer together.
 float lane=min(2.48,dims.x-.78);
 col+=tint*(.159*exp(-wall*.94)+.075*exp(-abs(x-lane)*1.48));
 vec2 tile=vec2(repeatAt(local.x,1.24),repeatAt(local.y+dims.y,frame.z/3.));
 float d=min(abs(tile.x),abs(tile.y));
 float grout=stripe(d,.009,aa);
 float bevelEdge=stripe(d-.018,.005,aa);
 float tileNoise=fract(dot(floor(vec2(local.x/1.24,(local.y+dims.y)*3./frame.z)),vec2(.719,.481)));
 col*=.87+.25*tileNoise;
 float sheen=.13+.24*pow(1.-rise,2.);
 vec2 reflectedDir=ray+bump*(.091+tileNoise*.048);
 vec3 image=reflection(reflectedDir,clamp(rise+bump.y*.086,.045,1.),aa,tint,lamp);
 col+=image*sheen*(.46+.84*grainColor.g);
 col=(col*(1.-grout*.93)+bevelEdge*vec3(.082,.103,.14))*shadow;
 // Inset light rail. Neighbouring lanes send pulses in opposite directions.
 float edge=clamp(.55*fwidth(local.x),.001,.19);
 float guide=x-lane;
 float channel=stripe(guide,.151,edge);
 float rail=stripe(abs(guide)-.109,.02,edge);
 float tip=x-lane+.52;
 // Passages count metres in the world so that pulses carry on past each door.
 float progress=sign(local.x)*(bridge?local.y:dot(world.xz,frame.xy));
 float turn=repeatAt(progress-.55*abs(tip),5.);
 float chevron=mask(abs(tip)-.185,aa)*max(stripe(turn,.041,aa),stripe(turn-.18,.041,aa));
 float pulse=pow(max(0.,cos(progress*.837+time*2.6)),8.);
 col=mix(col,vec3(.013,.024,.036),channel*.88);
 col+=rail*vec3(.19,.156,.112)*shadow;
 col+=tint*(stripe(guide,.044,edge)*(1.17+pulse*1.88)+chevron*(.39+1.1*pulse));
 float threshold=abs(end-.42);
 col+=vec3(.175,.189,.185)*stripe(threshold,.024,aa)*smoothstep(2.67,2.86,x);
 if(bridge)col+=(grainColor*.34+.03)*(1.-grout)*sunColor()*sunSoft(world+SUN*.3)*SUN.y;
 return col;
}

void main(){
 vec3 eye=world-cameraPosition;
 float dist=length(eye);
 vec3 dir=eye/max(.001,dist);
 vec2 ray=vec2(dot(dir.xz,vec2(frame.y,-frame.x)),dot(dir.xz,frame.xy));
 float aa=clamp(.49*max(fwidth(local.x),fwidth(local.y)),.001,.29);
 vec3 tint=dims.z<.5?vec3(1.,.248,.041):dims.z<1.5?vec3(.032,.57,1.):vec3(.108,1.,.578);
 vec3 lamp=dims.z<.5?vec3(2.95,1.51,.71):dims.z<1.5?vec3(1.2,2.29,3.14):vec3(2.17,2.37,1.89);
 vec3 col;
 if(dims.w>.5 && dims.w<1.5)col=ceiling(cassette(local),aa,tint,lamp);
 else if(dims.w>2.5)col=openDeck(dir,aa,tint);
 else col=floorFinish(ray,clamp(-dir.y,.0,1.),aa,tint,lamp);
 col*=mix(1.,.8,night);
 gl_FragColor=vec4(mix(col,haze(dir,world.y),fogAt(dist)),1.);
}`
