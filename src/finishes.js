import * as T from 'three'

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
