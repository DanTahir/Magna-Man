import * as T from 'three'

// Roughness and surface pattern. Sculta supplies albedo, emission and metalness.
const finishes = {
  lacquer: [0.237, 1],
  blood: [0.29, 1],
  graphite: [0.32, 1],
  chrome: [0.17, 0],
  steel: [0.26, 1],
  carbon: [0.44, 2],
  weave: [0.59, 2],
  knit: [0.81, 2],
  textile: [0.63, 2],
  coat: [0.54, 2],
  denimBlue: [0.78, 2],
  leather: [0.52, 1],
  rubber: [0.7, 1],
  gasket: [0.72, 0],
  paint: [0.185, 3],
  smoke: [0.086, 4],
  visor: [0.14, 4],
  glass: [0.16, 4],
  skin: [0.6, 1],
  satin: [0.36, 1],
  hair: [0.56, 2],
}
export function attributes(geo, m) {
  const n = geo.attributes.position.count,
    c = new Float32Array(3 * n),
    e = new Float32Array(3 * n),
    f = new Float32Array(4 * n)
  const [rough, pattern] = finishes[m.name] || [0.4, 0]
  const tint = ['paint', 'coat'].includes(m.name) ? 1 : m.name === 'skin' ? 2 : m.name === 'hair' ? 3 : 0
  for (let i = 0; i < n; i++) {
    m.color.toArray(c, 3 * i)
    m.emissive.toArray(e, 3 * i)
    f.set([rough, m.metalness, pattern, tint], i * 4)
  }
  geo.setAttribute('color', new T.BufferAttribute(c, 3))
  geo.setAttribute('glow', new T.BufferAttribute(e, 3))
  geo.setAttribute('finish', new T.BufferAttribute(f, 4))
}
export function surface(name, color) {
  const skins = [0xc28362, 0x874a35, 0xeab898, 0x76432e, 0xb06c4b, 0xdb9d79]
  const hair = [0x161520, 0x3c2121, 0x1f1210, 0x46282c, 0x341927]
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.18 })
  m.onBeforeCompile = (shader) => {
    shader.uniforms.trim = { value: new T.Color(color) }
    shader.uniforms.skin = { value: new T.Color(skins[color % skins.length]) }
    shader.uniforms.hair = { value: new T.Color(hair[color % hair.length]) }
    shader.vertexShader =
      `
      attribute vec4 finish;
      attribute vec3 glow;
      uniform vec3 trim,skin,hair;
      varying vec3 vGlow,vLocal,vSurface;
      ` +
      shader.vertexShader.replace(
        '#include <color_vertex>',
        `
        #include <color_vertex>
        vGlow=glow;
        vLocal=position;
        vSurface=finish.xyz;
        if(finish.w>.5)vColor.rgb=finish.w>2.5?hair:(finish.w>1.5?skin:trim);
      `
      )
    shader.fragmentShader =
      `
      varying vec3 vGlow,vLocal,vSurface;
      float fleck(vec3 p){
        p=fract(p*vec3(.1031,.1173,.0973));
        p+=dot(p,p.yzx+31.32);
        return fract((p.x+p.y)*p.z);
      }
      ` +
      shader.fragmentShader
        .replace(
          '#include <roughnessmap_fragment>',
          `
          #include <roughnessmap_fragment>
          float fade=1.-smoothstep(.001,.006,length(fwidth(vLocal)));
          float grit=(fleck(floor(vLocal*920.))-.5)*fade;
          roughnessFactor=vSurface.x;
          float grain=0.;
          if(vSurface.z>1.5&&vSurface.z<2.5){
            vec2 weave=vec2(vLocal.x+vLocal.z,vLocal.y+vLocal.z*.45)*1350.;
            float t=sin(weave.x+weave.y)*cos(weave.y-weave.x);
            grain=fade*t;
            diffuseColor.rgb*=.91+grain*.26+grit*.3;
            roughnessFactor+=grain*.105;
          }else if(vSurface.z>.5&&vSurface.z<3.5){
            roughnessFactor+=grit*.095;
            diffuseColor.rgb*=1.+grit*.16;
          }
        `
        )
        .replace(
          '#include <metalnessmap_fragment>',
          '#include <metalnessmap_fragment>\nmetalnessFactor=vSurface.y;'
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
          #include <normal_fragment_maps>
          normal=normalize(normal+vec3(grain*.041+grit*.019,grain*.02,0.));
        `
        )
        .replace(
          '#include <emissivemap_fragment>',
          `
          #include <emissivemap_fragment>
          totalEmissiveRadiance+=vGlow*4.;
        `
        )
  }
  return m
}

// Hand-authored HDR study of the surrounding skyline. The moving highlights
// are specular reflections on the actual surface normals, including each wheel.
export function lightProbe(renderer) {
  const width = 512,
    height = 256,
    pixels = new Float32Array(width * height * 4)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const u = x / width,
        v = y / height
      const h = 0.43 + 0.31 * Math.sin(Math.floor(u * 36) * 171.334) ** 2
      const c = v > h ? [0.9, 1.06, 1.48] : [0.027, 0.044, 0.087]
      if (v < 0.47) c.splice(0, 3, 0.034, 0.029, 0.05)
      if (v < h && v > 0.44 && (x * 7 + y * 19) % 31 < 7) c.splice(0, 3, 0.36, 0.29, 0.26)
      if (Math.abs(v - 0.68) < 0.029 && u > 0.13 && u < 0.46) c.splice(0, 3, 4.3, 7, 10)
      if (Math.abs(u - 0.41) < 0.014 && v > 0.36 && v < 0.71) c.splice(0, 3, 9, 0.67, 0.32)
      if (Math.abs(u - 0.72) < 0.017 && v > 0.43 && v < 0.81) c.splice(0, 3, 2.8, 5.1, 8)
      if (Math.abs(v - 0.78) < 0.048 && u > 0.59 && u < 0.89) c.splice(0, 3, 9.4, 8.5, 8.1)
      if (Math.abs(v - 0.47) < 0.013 && u > 0.82) c.splice(0, 3, 7, 0.023, 0.24)
      pixels.set([...c, 1], (y * width + x) * 4)
    }
  const src = new T.DataTexture(pixels, width, height, T.RGBAFormat, T.FloatType)
  src.mapping = T.EquirectangularReflectionMapping
  src.needsUpdate = true
  const filter = new T.PMREMGenerator(renderer)
  const rt = filter.fromEquirectangular(src)
  filter.dispose()
  src.dispose()
  return rt.texture
}
