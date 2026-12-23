import * as T from 'three'

// One light for the whole city. Every hand-written material includes `lightGLSL`
// and shares these uniform objects, so the sun, haze and hour always agree.
export const SUN = new T.Vector3(0.17, 0.3, -1).normalize()
export const mood = {
  sunMap: { value: null },
  sunMatrix: { value: new T.Matrix4() },
  sunTexel: { value: new T.Vector2(1, 1) },
  night: { value: 0 },
  flash: { value: 0 },
}
const vec = (v) => `vec3(${v.toArray().map((n) => n.toFixed(6))})`

export const lightGLSL = `
uniform highp sampler2DShadow sunMap;
uniform mat4 sunMatrix;
uniform vec2 sunTexel;
uniform float night,flash;
const vec3 SUN=${vec(SUN)};
vec3 sunColor(){return mix(vec3(3.5,1.46,.52),vec3(.055,.095,.19),night);}
// Static city shadow. An explicit level keeps Direct3D from needing screen
// derivatives inside the light-shaft loop. Positions outside the district are in open light.
float sunShadow(vec3 p){
  vec3 q=(sunMatrix*vec4(p,1.)).xyz;
  if(any(lessThan(q,vec3(.002)))||any(greaterThan(q,vec3(.998))))return 1.;
  return textureLod(sunMap,q,0.);
}
float sunSoft(vec3 p){
  vec3 q=(sunMatrix*vec4(p,1.)).xyz;
  if(any(lessThan(q,vec3(.002)))||any(greaterThan(q,vec3(.998))))return 1.;
  vec2 t=sunTexel*1.15;
  return .25*(textureLod(sunMap,vec3(q.xy+vec2(-.95,-.36)*t,q.z),0.)+textureLod(sunMap,vec3(q.xy+vec2(.36,-.95)*t,q.z),0.)
    +textureLod(sunMap,vec3(q.xy+vec2(.95,.36)*t,q.z),0.)+textureLod(sunMap,vec3(q.xy+vec2(-.36,.95)*t,q.z),0.));
}
// Direct light on a surface, including its own facing.
float sunlit(vec3 p,vec3 n){
  float facing=dot(n,SUN);
  return facing<=0.?0.:facing*sunSoft(p+n*.32+SUN*.25);
}
vec3 haze(vec3 dir,float y){
  float key=pow(max(0.,dot(dir,SUN)),7.);
  float loft=smoothstep(0.,130.,y);
  vec3 dusk=mix(vec3(.028,.050,.082),vec3(.098,.104,.158),loft)+vec3(.40,.118,.040)*key*(.16+.84*loft);
  vec3 dark=mix(vec3(.047,.024,.058),vec3(.010,.017,.040),loft)+vec3(.012,.035,.052)*key;
  return mix(dusk,dark,night)+flash*vec3(.17,.21,.32)*(.3+.7*loft);
}
// Low ground far away has to fade into the foot of the sky, not into a dark band.
float horizon(float dist){return 100.*smoothstep(260.,900.,dist);}
float fogAt(float dist){return 1.-exp(-pow(dist*.0046,1.55));}
`

// Render every static structure once from the sun. At 0.2 m per texel over the
// whole district, light can fall through a gold ring onto the street below.
export function castSun(renderer, facades, casters, extent = 346, height = 262) {
  const camera = new T.OrthographicCamera()
  camera.position.copy(SUN).multiplyScalar(900)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const view = camera.matrixWorld.clone().invert()
  const box = new T.Box3()
  for (const x of [-extent, extent])
    for (const y of [0, height])
      for (const z of [-extent, extent]) box.expandByPoint(new T.Vector3(x, y, z).applyMatrix4(view))
  Object.assign(camera, {
    left: box.min.x,
    right: box.max.x,
    bottom: box.min.y,
    top: box.max.y,
    near: -box.max.z - 5,
    far: -box.min.z + 5,
  })
  camera.updateProjectionMatrix()
  const width = Math.min(4096, renderer.capabilities.maxTextureSize)
  const rows = Math.round((width * (camera.top - camera.bottom)) / (camera.right - camera.left))
  const depth = new T.DepthTexture(width, rows, T.UnsignedIntType)
  depth.compareFunction = T.LessEqualCompare
  depth.minFilter = depth.magFilter = T.LinearFilter
  const target = new T.WebGLRenderTarget(width, rows, { depthTexture: depth, type: T.UnsignedByteType })
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `
      #ifndef USE_INSTANCING
      attribute vec4 data;
      #endif
      void main(){
        #ifdef USE_INSTANCING
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
        #else
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        // The far skyline is scenery. It would leave the entire district in shade.
        if(data.z<0.)gl_Position=vec4(2.,2.,2.,1.);
        #endif
      }`,
    fragmentShader: 'void main(){gl_FragColor=vec4(1.);}',
  })
  const scene = new T.Scene()
  const plain = new T.Mesh(facades.geometry, material)
  plain.frustumCulled = false
  scene.add(plain)
  for (const { geometry, matrices } of casters) {
    const mesh = new T.InstancedMesh(geometry, material, matrices.length)
    mesh.frustumCulled = false
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
    scene.add(mesh)
  }
  renderer.setRenderTarget(target)
  renderer.clear()
  renderer.render(scene, camera)
  renderer.setRenderTarget(null)
  for (const o of scene.children) if (o.isInstancedMesh) o.dispose()
  material.dispose()
  mood.sunMap.value = depth
  mood.sunTexel.value.set(1 / width, 1 / rows)
  mood.sunMatrix.value
    .makeTranslation(0.5, 0.5, 0.5)
    .scale(new T.Vector3(0.5, 0.5, 0.5))
    .multiply(camera.projectionMatrix)
    .multiply(view)
}
