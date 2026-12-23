import * as T from 'three'
import { rng } from './city.js'

// A sheet of fine, wind-blown droplets follows the camera. The fall is
// animated in world space so a fast camera can overtake individual drops.
export function atmosphere(world, city) {
  const random = rng(221)
  const time = { value: 0 }
  const drops = new T.BufferGeometry()
  const coords = [],
    edge = []
  for (let i = 0; i < 6400; i++) {
    const x = random() * 35,
      y = random() * 35,
      z = random() * 35
    coords.push(x, y, z, x, y, z)
    edge.push(0, 1)
  }
  drops.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  drops.setAttribute('tip', new T.Float32BufferAttribute(edge, 1))
  // Mask rain against each pierced footprint in world space so droplets
  // stay visible beyond the far exit, even while the camera is sheltered.
  const towers = city.towers.filter((b) => b.passages)
  const roofs = towers.map((b) => new T.Vector4(b.x, b.z, b.w * 0.5, b.d * 0.5))
  const heights = towers.map((b) => b.hi[1])
  const rain = new T.LineSegments(
    drops,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { time, roofs: { value: roofs }, heights: { value: heights } },
      defines: { ROOFS: roofs.length },
      vertexShader: `
      uniform vec4 roofs[ROOFS];
      uniform float heights[ROOFS];
      attribute float tip;
      uniform float time;
      varying float light;
      void main(){
        vec3 wind=vec3(1.45,-12.-position.x*.115,.31);
        vec3 p=mod(position+time*wind-cameraPosition+17.5,35.)-17.5;
        light=(.11-.065*tip)*(1.-smoothstep(8.,17.,length(p)))*smoothstep(.6,2.2,length(p));
        vec3 world=cameraPosition+p+wind*.011*tip;
        for(int i=0;i<ROOFS;++i){
          vec2 edge=abs(world.xz-roofs[i].xy)-roofs[i].zw;
          if(world.y<heights[i])light*=smoothstep(-.4,.16,max(edge.x,edge.y));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
      fragmentShader: 'varying float light;void main(){gl_FragColor=vec4(.36,.54,.81,light);}',
    })
  )
  rain.frustumCulled = false
  // Plumes rise from paired condensers. Noise scrolls independently from
  // particle expansion so the vapour doesn't look like a row of billboards.
  const streams = []
  for (const b of city.towers) {
    if (
      b.hi[1] >= 60 ||
      b.podium ||
      (b.x === -26 && b.z === -26) ||
      (b.x === 130 && b.z === -78) ||
      random() < 0.37 ||
      city.towers.some((o) => o.x === b.x && o.z === b.z && o.y > b.y)
    )
      continue
    for (let k = 0; k < 7; k++) streams.push(b.x - 6.7, b.hi[1] + 1.8, b.z + 5, (k + random() * 0.6) / 7)
  }
  const geo = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1))
  geo.setAttribute('source', new T.InstancedBufferAttribute(new Float32Array(streams), 4))
  geo.instanceCount = streams.length / 4
  const steam = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      attribute vec4 source;
      uniform float time;
      varying vec2 q;
      varying float phase,alpha;
      void main(){
        float t=fract(source.w+time*.19);
        float d=distance(source.xyz,cameraPosition);
        vec3 p=source.xyz+vec3(t*t*5.+sin(time+t*3.)*t,t*7.,.2*cos(source.w*7.+time));
        vec4 mv=viewMatrix*vec4(p,1.);
        mv.xy+=(2.5+t*7.)*position.xy;
        q=uv*2.-1.;
        phase=source.w*17.+time*.31;
        alpha=.139*smoothstep(.0,.16,t)*(1.-smoothstep(.23,1.,t))*(1.-smoothstep(75.,137.,d))*smoothstep(1.,4.,d);
        gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: `
      varying vec2 q;
      varying float phase,alpha;
      float h(vec2 p){return fract(sin(dot(p,vec2(51.45,27.356)))*4381.347);}
      float noise(vec2 p){
        vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
      }
      void main(){
        float d=dot(q,q);
        if(d>1.||alpha<.001)discard;
        float density=.49*noise(q*4.+phase)+.33*noise(q*9.-phase)+.18*noise(q*23.);
        gl_FragColor=vec4(.33,.391,.52,alpha*(1.-smoothstep(.06,.99,d))*smoothstep(.17,.78,density));
      }`,
    })
  )
  steam.frustumCulled = false
  world.add(steam, rain)
  return (t, menu) => {
    time.value = t
    rain.visible = !menu
  }
}
