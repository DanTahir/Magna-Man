// Open the page with #bench to time full frames on this machine's graphics
// card. Each frame waits for the GPU, so a throttled tab can't skew the result.
const views = [
  ['Rooftop dusk', -9.7, 39, 10.5, 0, -0.08, 0],
  ['Avenue, high', 0, 88, 60, 0, -0.16, 0],
  ['Koi Court, night', 112, 24, -150, 0.5, 0.02, 1],
  ['Lantern Row, night', 8, 1, 34, 0, 0.02, 1],
  ['Skyline', -60, 150, 120, 0.6, -0.12, 0.4],
]
export async function bench({ renderer, step, play, mood, size }) {
  const gl = renderer.getContext(),
    pixel = new Uint8Array(4),
    info = gl.getExtension('WEBGL_debug_renderer_info')
  const board = document.createElement('pre')
  board.id = 'bench'
  board.style.cssText =
    'position:fixed;inset:auto auto 0 0;margin:0;z-index:99;padding:14px 18px;background:#05070fee;color:#dff;font:14px/1.5 monospace;white-space:pre-wrap'
  document.body.append(board)
  const lines = [info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown adapter']
  const say = (text) => (board.textContent = [...lines, text].join('\n'))
  const breathe = () => new Promise((r) => setTimeout(r, 30))
  let now = performance.now()
  const draw = () => {
    step((now += 16.67))
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
  }
  for (const [w, h] of [
    [1920, 1080],
    [2560, 1440],
  ]) {
    size(w, h)
    for (const [name, x, y, z, yaw, pitch, night] of views) {
      say('Timing ' + name + ' at ' + w + ' × ' + h)
      await breathe()
      const a = play.player
      const hold = () => {
        a.p.set(x, y, z)
        a.v.set(0, 0, 0)
        a.hp = 100
        Object.assign(play.keys, { yaw, pitch })
        mood.night.value = night
      }
      for (let i = 0; i < 12; i++) {
        hold()
        draw()
      }
      const times = []
      for (let i = 0; i < 48; i++) {
        hold()
        const t = performance.now()
        draw()
        times.push(performance.now() - t)
      }
      times.sort((p, q) => p - q)
      const mid = times[24],
        slow = times[45]
      lines.push(
        `${w}×${h}  ${name.padEnd(20)} ${mid.toFixed(1)} ms  (95% under ${slow.toFixed(1)})  ≈ ${Math.round(1000 / mid)} fps`
      )
    }
  }
  say('Done.')
}
