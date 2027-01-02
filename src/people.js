import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'

// The Blender meshes carry linear color plus roughness, metalness and an
// emissive strength or dye region per vertex. All surfaces share one draw.
// Mercenaries also carry a `burn` value of their own, which eats them away at the end.
function wardrobe(dye, variant, mortal = false) {
  const skin = [0xffffff, 0xe0bca2, 0x96654c, 0xe8c2bc, 0xc89176, 0x926258]
  const hair = [0xffffff, 0x907b84, 0x86838d, 0xffc3bb, 0xf3b1ce, 0x67465a]
  const material = new T.MeshStandardMaterial({ vertexColors: true })
  const burn = (material.userData.burn = { value: 0 })
  if (mortal) material.defines = { ...material.defines, MORTAL: '' }
  material.onBeforeCompile = (shader) => {
    shader.uniforms.dye = { value: new T.Color(dye) }
    shader.uniforms.complexion = { value: new T.Color(skin[variant % skin.length]) }
    shader.uniforms.hair = { value: new T.Color(hair[variant % hair.length]) }
    if (mortal) shader.uniforms.burn = burn
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec3 _finish;\nuniform vec3 dye,complexion,hair;\nvarying vec3 fabric, finish;'
      )
      .replace(
        '#include <color_vertex>',
        `
        #include <color_vertex>
        fabric = position;
        finish = vec3(_finish.xy, max(0., _finish.z));
        if (_finish.z < -.5) {
          vColor.rgb *= _finish.z < -2.5 ? hair : (_finish.z < -1.5 ? complexion : dye);
        }
      `
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 fabric, finish;
        #ifdef MORTAL
          uniform float burn;
          float speck(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}
          float ash(vec3 p){
            vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
            vec2 e=vec2(0.,1.);
            return mix(
              mix(mix(speck(i),speck(i+e.yxx),f.x),mix(speck(i+e.xyx),speck(i+e.yyx),f.x),f.y),
              mix(mix(speck(i+e.xxy),speck(i+e.yxy),f.x),mix(speck(i+e.xyy),speck(i+e.yyy),f.x),f.y),f.z);
          }
        #endif`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
        // Evaluate the weave in bind space so it follows the cloth as limbs bend.
        vec2 pattern = vec2(fabric.x + fabric.z * .58, fabric.y);
        vec2 yarn = pattern * 1470.;
        float weave = sin(yarn.x + yarn.y * .21) * sin(yarn.y);
        float fade = 1.0 - smoothstep(.55, 3.0, length(fwidth(yarn)));
        float nap = weave * fade * smoothstep(.42, .84, finish.x);
        // A wider twill and contrasting nylon ripstop grid remain visible from
        // a few meters out. Filter them out as they fall below pixel size.
        vec2 warp = pattern * vec2(140., 172.);
        vec2 freq = fwidth(warp);
        vec2 tape = 1.0 - smoothstep(vec2(.015), vec2(.06) + freq, abs(fract(warp) - .5));
        float grid = max(tape.x, tape.y) * (1.0 - smoothstep(.16, .55, max(freq.x, freq.y)));
        float textile = smoothstep(.72, .83, finish.x) +
            (1.0 - smoothstep(.005, .01, abs(finish.x - .56))) * (1.0 - smoothstep(.10,.16, finish.y));
        float cloth = textile * (.44 * nap + .13 * grid);
        float scuff = sin(dot(fabric,vec3(313.,124.,190.))) * sin(dot(fabric,vec3(246.,367.,301.)));
        float variation = .048 * finish.y * scuff * (1.-smoothstep(.001,.008,length(fwidth(fabric))));
        diffuseColor.rgb *= 1.0 + cloth + variation;
        float roughnessFactor = clamp(finish.x + .09 * nap, .08, 1.);
      `
      )
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = finish.y;')
      .replace(
        '#include <emissivemap_fragment>',
        `totalEmissiveRadiance += diffuseColor.rgb * finish.z;
        #ifdef MORTAL
          if(burn>0.){
            float left=.62*ash(fabric*9.)+.26*ash(fabric*27.)+.12*ash(fabric*71.)-burn*1.12+.06;
            if(left<0.)discard;
            // The edge glows red like the dust he is turning into.
            float rim=1.-smoothstep(.0,.075,left);
            diffuseColor.rgb*=1.-.85*smoothstep(0.,.3,burn)*(1.-rim);
            totalEmissiveRadiance+=vec3(5.,.42,.2)*rim*rim;
          }
        #endif`
      )
  }
  return material
}

// Street simulation culls by camera range before walking the scene graph.
// Do the same for the hierarchy of bones that would otherwise update offscreen.
function updateVisibleRig(force) {
  if (this.visible) T.Object3D.prototype.updateMatrixWorld.call(this, force)
}

function gait(j, merc, t, pace) {
  const stride = Math.sin(t)
  const lift = Math.cos(t)
  const sway = Math.sin(t * 2)
  const cycle = Math.max(0, pace - 0.07)
  j.head.rotation.y = Math.sin(0.31 * t) * (merc ? 0.035 : 0.14)
  j.head.rotation.x = 0.034 * sway * pace + (merc ? j.aim.rotation.x * 0.65 : 0)
  j.body.rotation.y = -stride * pace * (merc ? 0.038 : 0.16)
  j.body.rotation.z = lift * pace * 0.055
  j.body.position.y = 0.97 - cycle * (0.051 + 0.04 * stride * stride)
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'L' : 'R'
    const leg = j['leg' + side]
    const shin = j['shin' + side]
    const forward = s * stride
    const bending = Math.max(0, lift * s)
    const lag = Math.max(0, -forward)
    leg.rotation.x = (0.17 + forward * 0.9 + bending * 0.37) * pace
    leg.rotation.z = s * (merc ? 0.11 : 0.023)
    shin.rotation.x = -(0.22 + bending * 1.16 + lag * 0.12) * pace
    j['ankle' + side].rotation.x = -leg.rotation.x - shin.rotation.x - lag * 0.86 * pace
    if (merc) continue
    j['arm' + side].rotation.set(-0.17 - forward * pace * 0.81, 0, s * (0.085 + pace * 0.06))
    j['fore' + side].rotation.x = 0.29 + pace * (0.33 - forward * 0.16)
  }
}

export async function loadPeople() {
  const { scene } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'models/people.glb')
  const rigs = {},
    materials = new Map()
  for (const root of scene.children) {
    const mesh = root.children.find((c) => c.isSkinnedMesh)
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 0.98, 0), 1.28)
    // Strip GLTFLoader's duplicate name suffixes to address every rig identically.
    for (const bone of mesh.skeleton.bones) bone.name = bone.name.replace(/_\d+$/, '')
    rigs[mesh.name] = { root, mesh }
  }
  function outfit(color, variant, mortal = false) {
    if (mortal) return wardrobe(color, variant, true)
    const id = color * 6 + variant
    if (!materials.has(id)) materials.set(id, wardrobe(color, variant))
    return materials.get(id)
  }
  return (name, color = 0xffffff) => {
    const merc = name === 'merc'

    // Both detail levels have identical joint order, rest poses and inverse bind
    // matrices. Sharing a single skeleton keeps the gait continuous at switches.
    const actor = clone(rigs[name].root)
    actor.updateMatrixWorld = updateVisibleRig
    const near = actor.children.find((o) => o.isSkinnedMesh)
    near.material = outfit(color, 0, merc)
    const far = new T.SkinnedMesh(rigs[name + 'Far'].mesh.geometry, near.material)
    far.bind(near.skeleton, near.bindMatrix)
    far.boundingSphere = near.boundingSphere
    const levels = new T.LOD()
    levels.addLevel(near, 0)
    levels.addLevel(far, merc ? 22 : 13, 0.13)
    actor.add(levels)
    const j = (actor.j = Object.fromEntries(near.skeleton.bones.map((b) => [b.name, b])))
    if (merc) {
      j.muzzle = new T.Object3D()
      j.muzzle.position.set(0.11, -0.012, -0.826)
      j.aim.add(j.muzzle)
      actor.userData.burn = (k) => (near.material.userData.burn.value = k)
    }
    actor.userData.walk = (time, pace) => gait(j, merc, time, pace)
    actor.userData.outfit = (coat, variant) => {
      near.material = far.material = outfit(coat, variant)
    }
    return actor
  }
}
