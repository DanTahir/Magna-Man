import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import { mood, lightGLSL } from './mood.js'

// Flatten each architectural assembly once. Vertex colours keep chrome, glazing
// and lit panels distinct with one draw call per module, regardless of lot count.
function bake(part) {
  const pieces = []
  part.traverse((o) => {
    if (!o.isMesh) return
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld)
    const m = o.material
    const paint = m.color.clone()
    if (m.emissiveIntensity > 0) paint.add(m.emissive.clone().multiplyScalar(m.emissiveIntensity))
    const colors = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) paint.toArray(colors, i)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    pieces.push(g)
  })
  return mergeGeometries(pieces)
}
export async function district() {
  const loader = new T.TextureLoader()
  const base = import.meta.env.BASE_URL
  const load = async (file) => {
    const tex = await loader.loadAsync(base + 'textures/' + file)
    tex.anisotropy = 4
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    return tex
  }
  const [
    kits,
    panorama,
    ad,
    stores,
    circuit,
    canopy,
    concrete,
    concreteNormal,
    asphalt,
    asphaltNormal,
    plate,
    plateNormal,
  ] = await Promise.all([
    Promise.all(
      ['meridian', 'landmarks', 'market', 'arcades', 'metropolis', 'skylife'].map((name) =>
        new GLTFLoader().loadAsync(base + 'models/' + name + '.glb')
      )
    ),
    new HDRLoader().loadAsync(base + 'textures/industrial_sunset_02_puresky_2k.hdr'),
    load('campaigns.webp'),
    load('shops.webp'),
    load('circuit.webp'),
    load('canopy.webp'),
    load('concrete_wall_007_diff_1k.jpg'),
    load('concrete_wall_007_nor_gl_1k.jpg'),
    load('asphalt_02_diff_1k.jpg'),
    load('asphalt_02_nor_gl_1k.jpg'),
    load('plate_wear_1k.jpg'),
    load('plate_nor_gl_1k.jpg'),
  ])
  panorama.wrapS = T.RepeatWrapping
  for (const atlas of [ad, stores, circuit, canopy]) atlas.colorSpace = T.SRGBColorSpace
  const kit = {},
    skylife = kits.at(-1).scene
  for (const { scene } of kits) {
    scene.updateMatrixWorld()
    for (const part of scene.children) kit[part.name] = bake(part)
  }
  return {
    kit,
    skylife,
    panorama,
    ad,
    stores,
    circuit,
    canopy,
    concrete,
    concreteNormal,
    asphalt,
    asphaltNormal,
    plate,
    plateNormal,
  }
}

// Planting swaps to a lighter version in the distance. Those carry on to the
// far side of the district, so gardens never pop out of a view.
const light = { Sakura: 'SakuraFar', Ginkgo: 'GinkgoFar', Elm: 'ElmFar', Bower: 'BowerFar' }
const swap = 62
const reach = {
  Solar: 320,
  Spinnaker: 320,
  Vortex: 330,
  Meridian: 320,
  SakuraFar: 380,
  GinkgoFar: 380,
  ElmFar: 380,
  BowerFar: 420,
  Stand0: 64,
  Stand1: 64,
  Stand2: 64,
  Beacon: 265,
  Relay: 285,
  Orbit: 285,
  Vend: 47,
  Transit: 89,
  Cooler: 85,
  Terrace: 105,
  Lamp: 120,
  Hedge: 95,
  Pipes: 100,
  Dish: 130,
  Mast: 190,
  Tank: 160,
  Barge: 190,
  Sill: 100,
  Bench: 70,
  Bollard: 62,
  Cafe: 105,
  Meadow: 58,
  Bamboo: 95,
  Scooter: 55,
  Clutter: 60,
  Cable: 80,
  Wires: 95,
  Laundry0: 105,
  Laundry1: 105,
  Aircon: 58,
  Escape: 105,
  Greenhouse: 230,
  Hoarding: 260,
  TurbineMast: 300,
  TurbineRotor: 300,
  Crane: 420,
  Torii: 190,
  Ferry: 330,
  Orrery0: 300,
  Orrery1: 300,
  Orrery2: 300,
  OrreryCore: 240,
  OrreryBase: 240,
}
const roams = /^(Rail|Skiff|Ferry|TurbineRotor|Orrery\d|OrreryCore)$/

// Fitted to the exterior of each building. Each module has a conservative
// sphere including its highest antenna or longest beam.
export function assemblage(scene, { kit, panorama, plate, plateNormal }) {
  const batches = new Map()
  const blocks = {}
  const transform = new T.Object3D()
  const time = { value: 0 }
  const shade = new T.ShaderMaterial({
    vertexColors: true,
    uniforms: {
      ...mood,
      time,
      panorama: { value: panorama },
      plate: { value: plate },
      plateNormal: { value: plateNormal },
    },
    vertexShader: `
      varying vec3 tint,world,normalW,grainP;
      flat varying vec3 face;
      flat varying float seed;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        world=(m*vec4(position,1.)).xyz;
        // Normals need the inverse scale. Texture space stays in metres.
        vec3 size=max(vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz)),vec3(.0001));
        normalW=normalize(mat3(m)*(normal/(size*size)));
        grainP=position*size;
        face=abs(normal);
        seed=fract(dot(instanceMatrix[3].xyz,vec3(.137,.271,.119)));
        tint=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 tint,world,normalW,grainP;
      flat varying vec3 face;
      flat varying float seed;
      uniform sampler2D panorama,plate,plateNormal;
      uniform float time;
      ${lightGLSL}
      void main(){
        vec3 n=normalize(normalW),v=world-cameraPosition;
        if(dot(v,v)<1.69)discard;
        float d=length(v);
        vec3 ray=v/d;
        float height=smoothstep(0.,85.,world.y);
        float peak=max(max(tint.r,tint.g),tint.b);
        vec3 col;
        if(peak>1.){
          // A lit tube: white-hot core, slow breathing, the odd failing ballast.
          float beat=.93+.07*sin(time*1.7+seed*40.);
          float fail=step(.965,seed)*step(.4,fract(sin(floor(time*13.+seed*90.))*43.7));
          float core=pow(abs(dot(n,ray)),1.6);
          col=mix(tint,vec3(peak)*.82,.10+.22*core)*beat*(1.-.82*fail)*mix(.86,1.24,night);
        }else{
          vec2 uv=(face.x>face.y&&face.x>face.z?grainP.zy:face.y>face.z?grainP.xz:grainP.xy)+seed*7.;
          vec3 worn=texture2D(plate,uv*.19).rgb;
          float close=1.-smoothstep(28.,85.,d);
          vec2 dent=(texture2D(plateNormal,uv*.19).rg-.5)*close;
          vec3 side=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
          vec3 relief=normalize(n+side*dent.x*.85+cross(n,side)*dent.y*.85);
          vec3 paint=tint*(.50+1.12*worn.r);
          float chips=smoothstep(.30,.62,worn.b+.24*texture2D(plate,uv*.043).b);
          paint=mix(paint,vec3(.150,.066,.030)*(.35+worn.r),chips*.42);
          float rough=clamp(.30+.62*worn.g+.2*chips,.2,1.);
          float facing=max(0.,dot(relief,SUN));
          float lightAt=facing>0.?sunSoft(world+n*.3+SUN*.25):0.;
          vec3 sky=mix(vec3(.21,.29,.42),vec3(.050,.060,.115),night);
          vec3 street=mix(vec3(.17,.12,.13),vec3(.155,.060,.120),night)*(1.1-.8*height);
          vec3 ambient=mix(street,sky*(.58+.6*height),.5+.5*relief.y);
          col=paint*(ambient+sunColor()*facing*lightAt);
          vec3 r=reflect(ray,relief);
          vec2 at=vec2(atan(r.x,-r.z)*.159155+.5745,.5+asin(clamp(r.y,-1.,1.))*.31831-.066);
          vec3 gleam=min(textureLod(panorama,at,0.).rgb,vec3(5.))*vec3(.19,.175,.21)*mix(1.,.16,night)+flash*vec3(.2,.26,.4);
          float open=smoothstep(-.12,.35,r.y)*(.30+.70*height);
          float rim=pow(max(0.,1.-abs(dot(n,ray))),5.);
          col+=gleam*open*(1.-rough*.72)*(.16+.84*rim);
          float glint=pow(max(0.,dot(r,SUN)),mix(120.,14.,rough))*mix(2.2,.18,rough);
          col+=sunColor()*glint*lightAt;
          // Soot gathers near the ground and on undersides.
          col*=(.60+.40*smoothstep(0.,1.6,world.y))*(.78+.22*smoothstep(-1.,-.2,n.y));
        }
        gl_FragColor=vec4(mix(col,haze(ray,world.y),fogAt(d)),1.);
      }`,
  })
  function place(name, x, y, z, yaw = 0, w = 1, h = 1, d = 1, roll = 0) {
    if (!batches.has(name)) {
      const geometry = kit[name] || new T.BoxGeometry()
      if (!kit[name]) {
        const colors = new Float32Array(3 * geometry.attributes.position.count)
        const c = new T.Color(blocks[name]).multiplyScalar(
          ['cyan', 'hot', 'rose', 'ice', 'jade', 'gold'].includes(name) ? 3.2 : 1
        )
        for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i)
        geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
      }
      geometry.computeBoundingSphere()
      batches.set(name, { geometry, list: [] })
    }
    const batch = batches.get(name)
    transform.position.set(x, y, z)
    transform.rotation.set(0, yaw, roll, 'YXZ')
    transform.scale.set(w, h, d)
    transform.updateMatrix()
    const matrix = transform.matrix.clone()
    const size = Math.max(w, h, d),
      { center: middle, radius: bulk } = batch.geometry.boundingSphere
    const mobile = roams.test(name)
    let radius = kit[name] ? bulk * size : 0.51 * Math.hypot(w, h, d)
    // Something that turns keeps its sphere centred on the point it turns about.
    if (mobile) radius += middle.length() * size
    const center = middle.clone().applyMatrix4(matrix)
    const near = kit[light[name]],
      far = name.endsWith('Far')
    if (near) place(light[name], x, y, z, yaw, w, h, d, roll)
    if (near || far) center.set(x, y + 3 * h, z)
    const limit = near ? swap : (reach[name] ?? 148) * Math.max(1, size * Number(!!kit[name])) + radius
    batch.list.push({
      mobile,
      matrix,
      sphere: new T.Sphere(center, radius),
      from: far ? swap * swap : 0,
      limit: limit * limit,
    })
    return matrix
  }
  function build() {
    for (const batch of batches.values()) {
      const m = (batch.mesh = new T.InstancedMesh(batch.geometry, shade, batch.list.length))
      m.frustumCulled = false
      m.instanceMatrix.setUsage(T.DynamicDrawUsage)
      scene.add(m)
    }
    const frustum = new T.Frustum(),
      vp = new T.Matrix4()
    return (camera, t) => {
      time.value = t
      frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
      for (const { list, mesh } of batches.values()) {
        let i = 0
        for (const { matrix, sphere, from, limit, mobile } of list) {
          if (mobile) sphere.center.setFromMatrixPosition(matrix)
          const d = sphere.center.distanceToSquared(camera.position)
          if (d >= limit || d < from || !frustum.intersectsSphere(sphere)) continue
          mesh.setMatrixAt(i++, matrix)
        }
        mesh.count = i
        mesh.visible = i > 0
        if (i) {
          mesh.instanceMatrix.clearUpdateRanges()
          mesh.instanceMatrix.addUpdateRange(0, i * 16)
          mesh.instanceMatrix.needsUpdate = true
        }
      }
    }
  }
  // Fixed silhouettes for the one-off sun pass. Hairline trim is left out, and
  // the light version of a tree throws the same shade as the full one.
  const skip = /^(Vend|Cable|Wires|Lantern\d|Sakura|Ginkgo|Elm|Bower|cyan|rose|jade|gold|ice|hot)$/
  function casters() {
    const solids = []
    for (const [name, { geometry, list }] of batches) {
      if (skip.test(name) || roams.test(name)) continue
      const matrices = list.filter((o) => o.sphere.radius > 0.7).map((o) => o.matrix)
      if (matrices.length) solids.push({ geometry, matrices })
    }
    return solids
  }
  return { place, blocks, build, casters, material: shade }
}
