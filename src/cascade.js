import * as T from 'three'
import { spot } from './lots.js'
import { mood, lightGLSL } from './mood.js'

// Which walls of the Arcology carry water: +z and +x. Planters leave them room.
export const wet = (side) => side === 0 || side === 1

// Water steps down from garden to garden, a fall of fifteen metres at a time.
export function cascades(scene, city) {
  const hub = city.forms.find((f) => f.name === 'arcology')
  const tiers = [...new Set(hub.boxes.map((b) => b.lo[1]))].sort((a, b) => a - b)
  const reach = tiers.map(
    (y) => Math.max(...hub.plates.filter((p) => Math.abs(p.y0 - y) < 0.1).map((p) => p.w)) / 2
  )
  const position = [],
    flow = [],
    normal = [],
    index = []
  const half = 4.4,
    across = 8
  for (const side of [0, 1]) {
    const a = (side * Math.PI) / 2,
      sin = Math.round(Math.sin(a)),
      cos = Math.round(Math.cos(a))
    const [ox, oz] = spot(hub, 0, 0),
      [nx, nz] = spot(hub, sin, cos)
    let run = 0
    // One stretch of water through a list of [distance out, height] stops.
    const sheet = (stops, fall) => {
      const first = position.length / 3
      let along = 0
      for (const [k, [out, y]] of stops.entries()) {
        if (k) along += Math.hypot(out - stops[k - 1][0], y - stops[k - 1][1])
        for (let i = 0; i <= across; i++) {
          const t = (i / across - 0.5) * 2 * half
          const [x, z] = spot(hub, sin * out + cos * t, cos * out - sin * t)
          position.push(x, y, z)
          normal.push(fall ? nx - ox : 0, fall ? 0 : 1, fall ? nz - oz : 0)
          flow.push(t, run + along, fall ? 1 : 0, along)
        }
      }
      const row = across + 1
      for (let k = 0; k < stops.length - 1; k++)
        for (let i = 0; i < across; i++) {
          const p = first + k * row + i
          index.push(p, p + row, p + row + 1, p, p + row + 1, p + 1)
        }
      run += along
    }
    for (let t = tiers.length - 1; t >= 0; t--) {
      const top = tiers[t + 1] ?? hub.top,
        from = t === tiers.length - 1 ? reach[t] - 7 : reach[t + 1],
        lip = reach[t] + 0.36,
        drop = top - tiers[t]
      sheet(
        [
          [from + 0.1, top + 0.16],
          [lip - 0.5, top + 0.15],
          [lip, top + 0.08],
        ],
        0
      )
      // Water leaves the lip level and speeds up, so the sheet bows outwards.
      sheet(
        Array.from({ length: 9 }, (_, k) => {
          const s = (k / 8) ** 1.6
          return [lip + 1.55 * Math.sqrt(s), top + 0.08 - s * (drop - 0.06)]
        }),
        1
      )
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
  g.setAttribute('flow', new T.Float32BufferAttribute(flow, 4))
  g.setIndex(index)
  const time = { value: 0 }
  const mesh = new T.Mesh(
    g,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: { ...mood, time },
      vertexShader: `attribute vec4 flow;varying vec4 vFlow;varying vec3 vP,vN;
      void main(){vFlow=flow;vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec4 vFlow;varying vec3 vP,vN;uniform float time;
      ${lightGLSL}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
      void main(){
        float x=vFlow.x,fall=vFlow.z,down=vFlow.w;
        vec3 ray=vP-cameraPosition;float d=length(ray);ray/=d;
        float near=1.-smoothstep(60.,170.,d);
        // Threads stretch as they speed up, and tear into spray near the bottom.
        float s=vFlow.y*mix(1.,.30,fall)-time*mix(1.7,4.6,fall);
        float broad=noise(vec2(x*1.1+3.*fall,s*.34));
        float fine=noise(vec2(x*3.7,s*.62))*.6+noise(vec2(x*9.5,s*1.1))*.4*near+.2*(1.-near);
        float threads=broad*.45+fine*.55;
        float spray=smoothstep(6.,15.5,down)*fall;
        // The sheet is ragged at the sides and thins out on the way down.
        float ragged=abs(x)+1.5*noise(vec2(s*.23,x*.35+7.))*fall+.5*spray;
        float body=mix(smoothstep(4.,3.75,abs(x)),smoothstep(4.5,2.7,ragged),fall);
        float alpha=body*mix(.94,smoothstep(.16,.62,threads+.30*(1.-spray)),fall);
        float land=(1.-fall)*smoothstep(3.6,.4,down);
        float foam=smoothstep(.38,.86,threads+.26*spray+.22*smoothstep(1.2,0.,down)*fall+.5*land);
        float sun=sunlit(vP,normalize(vN+vec3(0.,.4,0.)));
        vec3 sky=haze(vec3(ray.x,abs(ray.y)*.4+.12,ray.z),vP.y);
        vec3 lit=vec3(.20,.26,.33)*mix(1.,.30,night)+sunColor()*sun*.30;
        // Clear water shows what is behind it, tinted by the sky.
        vec3 c=mix(vec3(.012,.042,.052),sky*.34,.35+.3*threads)+foam*lit*(.92+.35*fall);
        // Lamps in the pool shine up through each fall after dark.
        c+=vec3(.05,.46,.60)*(.025+.42*night)*exp(-(15.-down)*.16*fall)*(.35+.65*threads);
        // A stone lip along both sides of the channel.
        float lip=(1.-fall)*smoothstep(3.7,3.8,abs(x));
        c=mix(c,vec3(.17,.155,.14)*(.35+.9*sun)*lit*3.,lip);
        alpha=max(alpha,lip*smoothstep(4.4,4.3,abs(x)));
        if(alpha<.01)discard;
        gl_FragColor=vec4(mix(c,haze(ray,vP.y),fogAt(d)),alpha);
      }`,
    })
  )
  // Drawn after the facades it falls past, and before smoke and glass.
  mesh.renderOrder = 1
  scene.add(mesh)
  return (t) => (time.value = t)
}
