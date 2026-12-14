import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { solid } from './motion.js'
import { shops } from './shops.js'

const noise = `
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
     mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}`
const skyFrag = `
varying vec3 vD;
uniform float time;
uniform float sunX;
${noise}
void main(){
  vec3 d=normalize(vD);
  float y=d.y;
  vec3 sun=normalize(vec3(sunX,.119,-1.));
  float r=length(sun-d);
  vec3 sky=mix(vec3(.98,.235,.375),vec3(.31,.149,.46),smoothstep(-.06,.21,y));
  sky=mix(sky,vec3(.045,.049,.186),smoothstep(.09,.53,y));
  sky=mix(sky,vec3(.01,.015,.047),smoothstep(.45,.9,y));
  sky*=.60+.4*exp(-r*1.7);
  sky+=vec3(.60,.18,.01)*exp(-r*4.);
  vec2 p=(d.xz/(max(.04,y+.16)))*vec2(2.,4.);
  p.x+=time*.007;
  float c=noise(p*2.)*.6+noise(p*6.)*.23+noise(p*19.)*.12;
  sky+=vec3(.32,.073,.135)*smoothstep(.41,.74,c)*smoothstep(.58,.05,y);
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*390.;
  float star=hash(floor(stars));
  sky+=step(.996,star)*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.05,.34,y)*.72;
  float disc=1.-smoothstep(.207,.2085,r);
  float cut=1.-smoothstep(.007,.009,abs(mod(y+.001,.030)-.015));
  disc*=mix(1.,cut,smoothstep(.113,-.042,y));
  vec3 solar=mix(vec3(1.,.19,.28),vec3(1.,.92,.63),smoothstep(-.035,.335,y));
  sky=mix(sky,solar,disc*.98);
  sky+=vec3(1.,.34,.16)*.16*exp(-abs(r-.207)*40.);
  sky=mix(sky,vec3(.14,.093,.26),smoothstep(-.015,-.21,y));
  gl_FragColor=vec4(sky,1.);
}`
const vWorld = `
varying vec3 vP;
varying vec3 vN;
flat varying vec3 vData;
attribute vec3 data;
void main(){
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`
const facade = `
varying vec3 vP;
varying vec3 vN;
flat varying vec3 vData;
${noise}
void main(){
  float dist=length(cameraPosition-vP);
  float seed=vData.x, top=vData.y, kind=vData.z;
  float y=vP.y;
  vec3 c;
  vec3 accent=mix(vec3(.02,.8,1.),vec3(1.,.065,.33),step(.53,seed));
  if(seed>.85)accent=vec3(1.,.44,.14);
  if(abs(vN.y)>.8){
    vec2 uv=fract(vP.xz/3.);
    float tile=step(.017,min(uv.x,uv.y));
    c=vec3(.062,.064,.118)+vec3(.065,.07,.1)*tile;
    c+=vec3(.06,.02,.027)*noise(vP.xz*.31);
    if(kind>1.)c+=accent*.21;
    if(vN.y<0.)c*=.38;
  }else{
    float u=abs(vN.x)>.5?vP.z:vP.x;
    float w=mix(1.14,2.48,fract(seed*15.));
    float h=mix(2.35,3.64,seed);
    vec2 uv=vec2(u/w,(top-y)/h);
    vec2 tile=floor(uv), f=fract(uv);
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed));
    float panel=step(.055,f.x)*step(.24,f.y)*step(f.y,.945)*step(f.x,.97);
    float band=step(.9,fract(uv.x/5.));
    if(seed<.32)panel*=1.-band;
    vec3 glass=mix(vec3(.039,.052,.119),vec3(.093,.15,.249),seed);
    glass+=vec3(.118,.023,.12)*smoothstep(0.,96.,y)*(.45+vN.z*.37);
    glass+=vec3(.15,.035,.045)*noise(vec2(u*.11,y*.012))*max(0.,-vN.x);
    c=glass*(.44+.56*panel)*(.79+.21*bay);
    vec3 lightColor=mix(vec3(.12,.57,.98),vec3(.75,.9,1.),bay);
    if(seed>.55)lightColor=mix(vec3(.97,.24,.31),vec3(1.,.78,.50),bay);
    if(seed>.80)lightColor=mix(vec3(.49,.19,.97),vec3(.97,.55,.83),bay);
    float lit=step(.82,bay*.78+floorLit*.42);
    c+=lightColor*lit*panel*(.26+.49*bay)*(.74+.26*step(f.y,.54));
    c+=lightColor*lit*.069;
    float blind=abs(fract(f.y*9.)-.5);
    c*=1.-.18*(1.-smoothstep(16.,46.,dist))*step(.416,blind)*panel;
    c+=vec3(.07,.098,.14)*(1.-smoothstep(.003,.019,abs(f.x-.045)));
    c+=vec3(.054,.057,.092)*(1.-smoothstep(.005,.025,abs(f.y-.21)));
    float stripe=abs(fract(uv.y/8.)-.03);
    if(seed>.32&&seed<.55)c+=accent*(1.-smoothstep(.001,.009,stripe))*.92;
    float vert=abs(fract((u+seed*33.)/16.)-.5);
    if(seed>.68)c+=accent*(1.-smoothstep(.002,.011,vert))*.92;
    if(y<6.) {
      float window=step(.1,f.x)*step(.27,y)*step(y,4.6);
      vec2 display=vec2(u*3.,y*2.);
      float stock=hash(floor(display)+seed*11.);
      float shelf=step(.18,fract(display.y))*step(.18,fract(display.x))*step(y,2.6);
      float inside=.19+.12*sin(1.08*u)+stock*.24*shelf;
      vec3 shop=accent*inside+vec3(.045,.046,.074);
      shop+=vec3(.45,.51,.57)*step(abs(y-3.83),.055);
      shop+=accent*.5*step(abs(y-1.13),.038);
      shop+=.06*step(.68,fract((u+y*.36)/4.));
      c=mix(vec3(.06,.07,.137),shop,window);
      c+=accent*(1.-smoothstep(.08,.18,abs(y-4.75)));
    }
    if(kind>1.) c=vec3(.085,.09,.15)+accent*step(abs(top-y-.45),.12);
    if(kind<0.) c=glass*.7+lightColor*lit*panel*.36;
    c+=accent*(1.-smoothstep(.06,.29,abs(top-y-.76)))*.9;
    c+=accent*.25*exp(-abs(top-y-.76)*2.);
    c*=.88+.12*vN.z;
  }
  float fog=1.-exp(-dist*(kind<0.?.0041:.0054));
  vec3 dir=normalize(vP-cameraPosition);
  float sunset=pow(max(0.,dot(dir,normalize(vec3(.28,.2,-1.)))),8.);
  vec3 haze=mix(vec3(.165,.13,.33),vec3(.63,.244,.435),sunset*smoothstep(25.,136.,y));
  haze+=vec3(.09,.07,.16)*smoothstep(25.,0.,y);
  c=mix(c,haze,fog);
  gl_FragColor=vec4(c,1.);
}`
const road = `
varying vec3 vP;
${noise}
void main(){
  vec2 uv=abs(mod(vP.xz+26.,52.)-26.);
  float side=min(uv.x,uv.y), other=max(uv.x,uv.y);
  vec3 c=vec3(.083,.09,.147)+noise(vP.xz*3.)*.028;
  float along=uv.x<uv.y?vP.z:vP.x;
  c+=vec3(.041,.056,.13)*smoothstep(.1,.68,noise(vec2(along*.18,side*.068)));
  if(other>7.8){
    c+=vec3(.98,.38,.14)*step(abs(side-.14),.042);
    c+=vec3(.5,.57,.7)*step(abs(side-3.35),.052)*step(.55,fract(along/5.));
    c+=vec3(.32,.44,.49)*step(abs(side-6.6),.09);
  }
  if(other>5.8&&other<7.5&&side<6.45)c+=vec3(.37,.42,.50)*step(.43,fract(side*1.4));
  if(side>6.9){
    c=vec3(.182,.191,.271)*(.73+.27*step(.03,min(fract(side*.63),fract(along*.63))));
    if(side<7.03)c=vec3(.48,.61,.76);
  }
  c+=vec3(.08,.12,.22)*exp(-abs(side-7.)*.42)*(.54+noise(vP.xz*.24));
  c+=vec3(.34,.024,.09)*exp(-abs(side-7.)*.6)*noise(vP.xz*.29);
  gl_FragColor=vec4(mix(c,vec3(.239,.18,.42),1.-exp(-.006*length(cameraPosition-vP))),1.);
}`

function signs(scene, towers, random) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const c = canvas.getContext('2d')
  const words = ['ION', 'NOVA', 'KAI', 'AXIS', 'ZEN', 'LUX', 'ARC', 'NEO']
  for (let i = 0; i < 8; i++) {
    const x = 128 * i,
      col = ['#fd265e', '#16ddf6', '#ff7442', '#995cff'][i % 4]
    c.fillStyle = col
    c.fillRect(x, 0, 128, 1024)
    c.fillStyle = '#10112b'
    c.fillRect(x + 5, 7, 118, 1010)
    c.fillStyle = col
    c.textAlign = 'center'
    c.fillRect(x + 16, 30, 96, 106)
    c.fillStyle = '#12152a'
    c.font = 'bold 63px Arial'
    c.fillText('0' + (i + 1), x + 64, 104)
    c.fillStyle = col
    c.font = '900 118px Arial'
    c.shadowColor = col
    c.shadowBlur = 13
    words[i].split('').forEach((a, j) => c.fillText(a, x + 64, 307 + j * 151, 110))
    c.shadowBlur = 0
    for (let j = 0; j < 6; j++) c.fillRect(x + 22, 865 + j * 17, 84, j % 2 ? 4 : 10)
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  const geos = []
  for (const b of towers) {
    if (random() > 0.6 || b.h < 25) continue
    const idx = Math.floor(random() * 8)
    const h = Math.min(26, b.h * 0.74),
      w = h / 5.6
    const g = new T.PlaneGeometry(w, h)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, (idx + 0.015 + uv.getX(i) * 0.97) / 8)
    const angle = random() > 0.54 ? 0 : Math.PI / 2,
      s = random() > 0.5 ? 1 : -1
    const x = angle ? b.x + s * (b.w / 2 + 0.13) : b.x - b.w * 0.28
    const z = angle ? b.z - b.d * 0.28 : b.z + s * (b.d / 2 + 0.13)
    g.rotateY(angle + (s < 0 ? Math.PI : 0)).translate(x, b.hi[1] - h * 0.62, z)
    geos.push(g)
  }
  scene.add(new T.Mesh(mergeGeometries(geos), new T.MeshBasicMaterial({ map: tex })))
}

export function environment(scene, city, models) {
  scene.fog = new T.FogExp2(0x513b76, 0.005)
  scene.add(new T.HemisphereLight(0xd1daff, 0xff8095, 1.65))
  const sun = new T.DirectionalLight(0xffd0b6, 2.5)
  sun.position.set(3, 5, 4)
  scene.add(sun)
  const rim = new T.DirectionalLight(0x91cfff, 2.4)
  rim.position.set(-4, 2, -4)
  scene.add(rim)
  const uniforms = { time: { value: 0 }, sunX: { value: 0.28 } }
  const sky = new T.Mesh(
    new T.SphereGeometry(800, 48, 32),
    new T.ShaderMaterial({
      depthWrite: false,
      side: T.BackSide,
      uniforms,
      vertexShader:
        'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: skyFrag,
    })
  )
  sky.renderOrder = -1
  scene.add(sky)
  const rnd = rng(74),
    geos = []
  function block(x, y, z, w, h, d, type = 0, seed = rnd()) {
    const g = new T.BoxGeometry(w, h, d).translate(x, y, z)
    const data = []
    for (let i = 0; i < 24; i++) data.push(seed, y + h / 2, type)
    g.setAttribute('data', new T.Float32BufferAttribute(data, 3))
    geos.push(g)
  }
  const spires = []
  for (const b of city.towers) {
    const { x, y, z, w, h, d } = b,
      top = b.hi[1]
    block(x, y, z, w, h, d)
    if (city.towers.some((o) => o !== b && o.x === x && o.z === z && o.y > y)) continue
    if (rnd() > 0.65 && h > 45) {
      spires.push(new T.Matrix4().makeTranslation(x, top, z))
      city.boxes.push(solid(x, top + 2, z, 6, 4, 6, false), solid(x, top + 14.5, z, 1, 21, 1, false))
    }
    for (let i = 0; i < 3; i++) {
      const s = 2 + rnd() * 3
      const bx = x + (rnd() - 0.5) * w * 0.58,
        bz = z + (rnd() - 0.5) * d * 0.58
      if (x === 130 && z === -78) continue
      block(bx, top + s * 0.21, bz, s, s * 0.42, s * 0.75, 1, 0.19)
      city.boxes.push(solid(bx, top + s * 0.21, bz, s, s * 0.42, s * 0.75, false))
    }
  }
  const spire = new T.InstancedMesh(models.library.spire.crown, models.material('spire', 0), spires.length)
  spires.forEach((m, i) => spire.setMatrixAt(i, m))
  scene.add(spire)
  for (const b of city.decks) {
    block(b.x, b.y, b.z, b.w, b.h, b.d, 2)
    if (b.w > 400 || b.d > 400)
      for (let k = -5; k <= 5; k++) {
        block(
          b.x + (b.w > 400 ? k * 52 + 12 : 0),
          b.y / 2,
          b.z + (b.d > 400 ? k * 52 + 12 : 0),
          1.6,
          b.y,
          1.6,
          2,
          0.11
        )
      }
  }
  for (let i = -13; i <= 13; i++)
    for (let j = -13; j <= 13; j++) {
      if (Math.abs(i) <= 6 && Math.abs(j) <= 6) continue
      const h = 24 + rnd() ** 1.35 * 180
      block(i * 53, h / 2, j * 53, 22 + rnd() * 19, h, 19 + rnd() * 18, -1)
      if (rnd() < 0.4) block(i * 53, h + 10, j * 53, 6, 20, 6, -1)
    }
  scene.add(
    new T.Mesh(mergeGeometries(geos), new T.ShaderMaterial({ vertexShader: vWorld, fragmentShader: facade }))
  )
  scene.add(
    new T.Mesh(
      new T.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2),
      new T.ShaderMaterial({ vertexShader: vWorld, fragmentShader: road })
    )
  )
  signs(scene, city.towers, rnd)
  shops(scene, city.towers)
  const moving = []
  for (let i = 0; i < 6; i++) {
    const car = models.actor('rail')
    scene.add(car)
    moving.push(car)
  }
  return (camera, t, menu) => {
    sky.position.copy(camera.position)
    uniforms.time.value = t
    uniforms.sunX.value = menu ? camera.aspect * 0.16 : 0.28
    moving.forEach((car, i) => {
      const x = ((t * 26 + (i % 3) * 17.8 + (i < 3 ? 415 : 53)) % 644) - 322
      car.position.set(i < 3 ? -156 : x, i < 3 ? 14.7 : 18.7, i < 3 ? -x : -156)
      car.rotation.y = i < 3 ? 0 : -Math.PI / 2
    })
  }
}
