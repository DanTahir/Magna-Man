import * as T from 'three'
import { poseHero } from './actors.js'

const V = T.Vector3
const key = 'magna-man-ghosts'
export const RATE = 20
// Position in 5 cm steps, then what the body was doing. A minute of flight is
// about 20 kB of text.
const UNIT = 20,
  WIDTH = 4
const poses = { air: 0, ground: 1, left: 2, right: 3, dive: 4, wall: 5 }
const posture = (a, keys) => (a.rope ? (a.hand < 0 ? 2 : 3) : a.ground ? 1 : a.wall ? 5 : keys?.dive ? 4 : 0)

// Collects one run as it happens.
export function recorder() {
  const data = []
  return {
    data,
    add(time, a, keys) {
      // A long frame fills its gap, so the sample number always gives the time.
      while (data.length / WIDTH <= time * RATE)
        data.push(
          Math.round(a.p.x * UNIT),
          Math.round(a.p.y * UNIT),
          Math.round(a.p.z * UNIT),
          posture(a, keys)
        )
    },
  }
}

// Reads a stored run. Anything damaged or from another route is ignored.
export function playback(run) {
  if (!run || !Array.isArray(run.data) || run.data.length < WIDTH * 2 || !(run.time > 0)) return null
  if (!run.data.every(Number.isFinite)) return null
  const { data } = run,
    last = Math.floor(data.length / WIDTH) - 1
  const at = (i, out) => {
    const k = Math.max(0, Math.min(last, i)) * WIDTH
    return out.set(data[k] / UNIT, data[k + 1] / UNIT, data[k + 2] / UNIT)
  }
  const p = new V(),
    q = new V()
  let seek = 0
  return {
    time: run.time,
    pose: (time) => data[Math.min(last, Math.max(0, Math.floor(time * RATE))) * WIDTH + 3],
    sample(time, out) {
      const s = Math.max(0, time * RATE),
        i = Math.floor(s)
      return at(i, out).lerp(at(i + 1, q), Math.min(1, s - i))
    },
    // Seconds behind the ghost, negative when ahead: when was it where you are now?
    gap(time, here) {
      let best = Infinity,
        found = seek
      // Look a little way ahead only, so a route that crosses itself can't jump.
      for (let i = seek; i <= Math.min(last, seek + RATE * 3); i++) {
        const d = at(i, p).distanceToSquared(here)
        if (d < best) {
          best = d
          found = i
        }
      }
      seek = found
      return time - seek / RATE
    },
  }
}

// Ghosts live apart from the save, so a full store can never cost any progress.
export function ghosts() {
  let data = {}
  try {
    data = JSON.parse(localStorage.getItem(key)) ?? {}
  } catch {
    // No ghosts yet.
  }
  return {
    get: (name) => (data[name] ? playback(data[name]) : null),
    put(name, run) {
      data[name] = run
      try {
        localStorage.setItem(key, JSON.stringify(data))
      } catch {
        // The ghost still flies until the page closes.
      }
    },
  }
}

// Your best run as a see-through figure. It has no collision, and it fades out
// before it can get between you and the next gate.
export function phantom(scene, actor) {
  const body = actor()
  const material = new T.ShaderMaterial({
    uniforms: { fade: { value: 0 }, time: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `#include <common>
      #include <skinning_pars_vertex>
      varying vec3 n,eye;varying float y;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 p=modelViewMatrix*vec4(transformed,1.);
        y=(modelMatrix*vec4(transformed,1.)).y;
        n=normalMatrix*objectNormal;eye=-p.xyz;
        gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform float fade,time;varying vec3 n,eye;varying float y;
      void main(){
        float l=length(n);
        float facing=l>.0001?abs(dot(n/l,normalize(eye+vec3(0.,0.,.0001)))):1.;
        float edge=pow(clamp(1.-facing,0.,1.),2.2);
        float scan=.72+.28*sin(y*46.-time*7.);
        gl_FragColor=vec4(vec3(.16,1.25,.78)*(edge*1.5+.13)*scan*fade,1.);}`,
  })
  body.traverse((o) => {
    if (!o.isMesh) return
    o.material = material
    o.castShadow = o.receiveShadow = false
  })
  body.visible = false
  scene.add(body)
  const a = {
    p: new V(),
    v: new V(0, 0, -1),
    hand: 1,
    ground: false,
    wall: null,
    rope: null,
    blade: 0,
    land: 0,
    fire: 0,
    dash: 0,
    flip: 0,
  }
  const line = { point: new V(), age: 1 },
    wall = new V(0, 0, 1),
    next = new V()
  return {
    body,
    hide() {
      body.visible = false
      material.uniforms.fade.value = 0
    },
    show(run, time, camera, dt) {
      run.sample(time, a.p)
      run.sample(time + 1 / RATE, next)
      a.v.copy(next).sub(a.p).multiplyScalar(RATE)
      const pose = run.pose(time)
      a.ground = pose === poses.ground
      a.wall = pose === poses.wall ? wall : null
      a.wallRun = a.v.y > Math.hypot(a.v.x, a.v.z) ? 'up' : 'side'
      a.hand = pose === poses.left ? -1 : 1
      a.rope = pose === poses.left || pose === poses.right ? line : null
      if (a.rope)
        line.point
          .copy(a.p)
          .addScaledVector(a.v, 0.5)
          .add(new V(a.hand * 5, 16, 0))
      poseHero(
        body,
        a,
        { yaw: Math.atan2(a.v.x, -a.v.z), pitch: 0, dive: pose === poses.dive },
        time,
        dt || 1e-4
      )
      const near = T.MathUtils.smoothstep(camera.position.distanceTo(a.p), 3.5, 9)
      const over = T.MathUtils.smoothstep(time, run.time, run.time + 0.6)
      material.uniforms.fade.value = near * (1 - over)
      material.uniforms.time.value = time
      body.visible = material.uniforms.fade.value > 0.01
    },
  }
}
