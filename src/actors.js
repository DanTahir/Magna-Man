import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { forward, clamp } from './motion.js'

const V=T.Vector3
const identity=new T.Quaternion()
const down=new V(0,-1,0)
const pivots={body:[0,1,0],head:[0,1.62,0],sword:[.29,.78,0]}
for(const s of [-1,1]){
  const l=s<0?'L':'R'
  pivots['arm'+l]=[s*.29,1.46,0]
  pivots['fore'+l]=[s*.29,1.15,0]
  pivots['leg'+l]=[s*.1,.95,0]
  pivots['shin'+l]=[s*.1,.52,0]
}

// Bake Sculta's shared primitives into a mesh per joint. Per-vertex glow preserves
// illuminated inlays without a draw call for each material on each character.
export async function loadModels(){
  const {scene}=await new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'models/cast.glb')
  const library={}
  scene.updateMatrixWorld()
  for(const model of scene.children){
    const bones=library[model.name]={}
    for(const joint of model.children){
      const parts=[]
      joint.traverse(o=>{
        if(!o.isMesh)return
        const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
        const m=o.material, n=g.attributes.position.count
        const c=new Float32Array(3*n), e=new Float32Array(3*n), tint=new Float32Array(n)
        for(let i=0;i<n;i++){
          m.color.toArray(c,i*3);m.emissive.toArray(e,i*3)
          tint[i]=['paint','coat'].includes(m.name)?1:0
        }
        g.setAttribute('color',new T.BufferAttribute(c,3))
        g.setAttribute('glow',new T.BufferAttribute(e,3))
        g.setAttribute('tint',new T.BufferAttribute(tint,1))
        parts.push(g)
      })
      const name=joint.name.split('_')[1]
      bones[name]=mergeGeometries(parts)
      const p=pivots[name]||[0,0,0]
      bones[name].translate(-p[0],-p[1],-p[2])
    }
  }
  const materials={}
  function material(name,color){
    const id=name+color
    if(materials[id])return materials[id]
    const m=new T.MeshStandardMaterial({vertexColors:true,roughness:name==='hero'?.4:.64,metalness:.23})
    m.onBeforeCompile=shader=>{
      shader.uniforms.trim={value:new T.Color(color)}
      shader.vertexShader='attribute float tint; attribute vec3 glow; varying vec3 vGlow; uniform vec3 trim;\n'+
        shader.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvGlow=glow; vColor.rgb=mix(vColor.rgb,trim,tint);')
      shader.fragmentShader='varying vec3 vGlow;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vGlow*1.65;')
    }
    return materials[id]=m
  }
  function actor(name,color=0xffffff){
    const group=new T.Group(), joints={}
    for(const [key,geo] of Object.entries(library[name])){
      const mesh=joints[key]=new T.Mesh(geo,material(name,color))
      mesh.position.fromArray(pivots[key]||[0,0,0])
      group.add(mesh)
    }
    if(name==='hero'){
      for(const side of ['L','R']){
        joints['arm'+side].attach(joints['fore'+side])
        joints['leg'+side].attach(joints['shin'+side])
      }
      joints.foreR.attach(joints.sword)
      joints.sword.visible=false
    }
    group.j=joints
    return group
  }
  return {actor,library,material}
}

export function poseTitle(hero,t){
  const j=hero.j
  hero.rotation.set(.025,Math.PI-.61,0)
  hero.position.y=.009*Math.sin(t*1.85)
  j.body.rotation.y=.05
  j.head.rotation.set(-.035,-.18+.025*Math.sin(t*.84),-.08)
  for(const s of [-1,1]){
    const l=s===1?'R':'L'
    j['arm'+l].rotation.set(s===1?-.24:.02,0,s*(.255+.016*Math.sin(t*1.85)))
    j['fore'+l].rotation.set(s===1?.53:.32,0,-s*.15)
    j['leg'+l].rotation.set(.24*s,0,.24*s)
    j['shin'+l].rotation.x=-.18
  }
}
export function poseHero(hero,a,keys,t,dt){
  const j=hero.j
  const speed=Math.hypot(a.v.x,a.v.z)
  const angle=(!a.fire&&!a.blade&&speed>2)?Math.atan2(a.v.x,-a.v.z):keys.yaw
  const running=a.ground||a.wall
  const stride=running?Math.sin(t*14)*clamp((a.wall?16:speed)/10,0,1):0
  hero.position.copy(a.p)
  hero.position.y-=.98-(running?.055*Math.abs(stride):0)+a.land*.15
  const face=a.wall?Math.atan2(-a.wall.x,a.wall.z):angle
  hero.rotation.y+=Math.atan2(Math.sin(-face-hero.rotation.y),Math.cos(-face-hero.rotation.y))*(1-Math.exp(-dt*17))
  const tilt=a.wall?-.19:a.ground?-.14*speed/14:a.rope?clamp(a.v.y/49,-.52,.51):keys.dive?-1.25:-.31
  hero.rotation.x=hero.rotation.z=0
  j.body.rotation.set(0,a.blade?Math.sin(9*a.blade)*.56:0,0)
  j.head.rotation.set(-tilt*.55+keys.pitch*.38,0,0)
  hero.rotateX(tilt)
  hero.updateMatrixWorld()
  const blend=1-Math.exp(-dt*21)
  for(const s of [-1,1]){
    const l=s===1?'R':'L', arm=j['arm'+l], fore=j['fore'+l]
    const attached=a.rope&&a.hand===s
    const aim=a.fire&&s===(a.rope?a.hand*-1:1)
    const attack=a.blade&&s===1
    const q=new T.Quaternion()
    if(attached||aim){
      const dst=attached?a.rope.point.clone().sub(arm.getWorldPosition(new V())).normalize():
        forward(keys.yaw).multiplyScalar(Math.cos(keys.pitch)).setY(Math.sin(keys.pitch))
      q.setFromUnitVectors(down,dst.applyQuaternion(hero.quaternion.clone().invert()))
    }else if(attack){
      q.setFromEuler(new T.Euler(1,-1.45+a.blade*8,.28,'YXZ'))
    }else{
      q.setFromEuler(new T.Euler(running?-.18-s*stride*.96:-.63+s*.22,0,
          s*(running?.18:a.rope?.65:1.26)))
    }
    arm.quaternion.slerp(q,attached||aim?1:blend)
    fore.quaternion.slerp(attached||aim?identity:new T.Quaternion().setFromAxisAngle(new V(1,0,0),
      attack?.31:running?.65+Math.abs(stride)*.48:.35),blend)
    const leg=j['leg'+l], shin=j['shin'+l]
    leg.rotation.z=s*(running?.11:.24)
    leg.rotation.x=T.MathUtils.lerp(leg.rotation.x,running?.21+s*stride*.96+a.land*.65:
      keys.dive?.05:s===a.hand?1.03:-.13,blend)
    shin.rotation.x=T.MathUtils.lerp(shin.rotation.x,running?-.19-Math.max(0,-stride*s)*.93-a.land*1.2:
      keys.dive?-.24:s===a.hand?-1.32:-.77,blend)
  }
  j.sword.visible=a.blade>0
  j.sword.scale.z=clamp(a.blade*16,.03,1)
}
export function wrist(hero,s){
  return hero.j[s===1?'foreR':'foreL'].localToWorld(new V(0,-.28,-.08))
}
export function walk(actor,t,pace){
  for(const s of [-1,1]){
    const side=s===1?'R':'L'
    actor.j['leg'+side].rotation.x=s*Math.sin(t)*pace
    const arm=actor.j['arm'+side]
    if(arm)arm.rotation.x=-s*Math.sin(t)*pace
  }
}
