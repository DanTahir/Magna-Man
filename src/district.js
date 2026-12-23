import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'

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
  const [kits, panorama, ad, stores, circuit, canopy, concrete, concreteNormal, asphalt, asphaltNormal] =
    await Promise.all([
      Promise.all(
        ['meridian', 'landmarks', 'market', 'arcades'].map((name) =>
          new GLTFLoader().loadAsync(base + 'models/' + name + '.glb')
        )
      ),
      new HDRLoader().loadAsync(base + 'textures/industrial_sunset_02_puresky_2k.hdr'),
      load('campaigns.png'),
      load('shops.png'),
      load('circuit.png'),
      load('canopy.png'),
      load('concrete_wall_007_diff_1k.jpg'),
      load('concrete_wall_007_nor_gl_1k.jpg'),
      load('asphalt_02_diff_1k.jpg'),
      load('asphalt_02_nor_gl_1k.jpg'),
    ])
  panorama.wrapS = T.RepeatWrapping
  for (const atlas of [ad, stores, circuit, canopy]) atlas.colorSpace = T.SRGBColorSpace
  const kit = {}
  for (const { scene } of kits) {
    scene.updateMatrixWorld()
    for (const part of scene.children) kit[part.name] = bake(part)
  }
  return { kit, panorama, ad, stores, circuit, canopy, concrete, concreteNormal, asphalt, asphaltNormal }
}

// Fitted to the exterior of each building. Each module has a conservative
// sphere including its highest antenna or longest beam.
export function assemblage(scene, kit) {
  const batches = new Map()
  const blocks = {}
  const transform = new T.Object3D()
  const shade = new T.ShaderMaterial({
    vertexColors: true,
    vertexShader: `
      varying vec3 tint,world,normalW;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        world=(m*vec4(position,1.)).xyz;
        normalW=normalize(mat3(m)*normal);
        tint=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 tint,world,normalW;
      void main(){
        vec3 n=normalize(normalW),v=world-cameraPosition;
        if(dot(v,v)<1.69)discard;
        vec3 ray=normalize(v);
        vec3 r=reflect(ray,n);
        float light=max(0.,dot(n,normalize(vec3(.46,.67,-.66))));
        float height=smoothstep(0.,85.,world.y);
        float rim=pow(1.-abs(dot(n,ray)),4.);
        vec3 col=tint*(vec3(.25,.36,.53)*(.52+.32*n.y+height*.53)+vec3(.99,.49,.23)*light*(.21+height*.79));
        col+=vec3(.025,.046,.091)*(.34+height)*(.21+smoothstep(.15,.4,r.y))*(.35+rim);
        col+=vec3(1.,.37,.11)*pow(max(0.,dot(r,normalize(vec3(.16,.19,-1.)))),36.)*.34;
        if(max(max(tint.r,tint.g),tint.b)>1.) col=tint;
        float d=length(v);
        float fog=1.-exp(-.000032*d*d);
        vec3 haze=mix(vec3(.026,.078,.129),vec3(.108,.155,.22),height);
        haze+=vec3(.44,.113,.057)*height*pow(max(0.,dot(ray,normalize(vec3(.15,.19,-1.)))),9.);
        gl_FragColor=vec4(mix(col,haze,fog),1.);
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
    const radius = kit[name]
      ? batch.geometry.boundingSphere.radius * Math.max(w, h, d)
      : 0.51 * Math.hypot(w, h, d)
    const center = batch.geometry.boundingSphere.center.clone().applyMatrix4(matrix)
    const limit =
      ({
        Solar: 320,
        Spinnaker: 320,
        Vortex: 330,
        Meridian: 320,
        Sakura: 108,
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
        Sill: 100,
      }[name] || 148) + radius
    batch.list.push({
      mobile: name === 'Rail' || name === 'Skiff',
      matrix,
      sphere: new T.Sphere(center, radius),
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
    return (camera) => {
      frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
      for (const { list, mesh } of batches.values()) {
        let i = 0
        for (const { matrix, sphere, limit, mobile } of list) {
          if (mobile) sphere.center.setFromMatrixPosition(matrix)
          if (sphere.center.distanceToSquared(camera.position) > limit || !frustum.intersectsSphere(sphere))
            continue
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
  return { place, blocks, build }
}
