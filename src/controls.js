import { clamp } from './motion.js'

// Settings persist between visits. Every reader tolerates blocked storage.
export function preferences() {
  const data = {
    look: 1,
    invert: false,
    fov: 60,
    shake: 1,
    assist: true,
    music: 0.7,
    effects: 0.9,
    rumble: true,
    fullscreen: true,
    // Follows the system setting until the player decides otherwise.
    calm: !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  }
  try {
    Object.assign(data, JSON.parse(localStorage.getItem('magna-man-settings')))
  } catch {
    // Defaults are fine.
  }
  return data
}
export function settingsPanel(settings, changed) {
  const box = document.createElement('div')
  box.id = 'settings'
  const range = (key, label, min, max, step, show) => {
    const row = document.createElement('label')
    row.innerHTML = '<span></span><output></output><input type="range">'
    const [name, value, input] = row.children
    name.textContent = label
    Object.assign(input, { min, max, step, value: settings[key] })
    const sync = () => (value.textContent = show(settings[key]))
    input.oninput = () => {
      settings[key] = Number(input.value)
      sync()
      save()
    }
    sync()
    box.append(row)
  }
  const check = (key, label) => {
    const row = document.createElement('label')
    row.innerHTML = '<span></span><input type="checkbox">'
    row.firstChild.textContent = label
    row.lastChild.checked = settings[key]
    row.lastChild.onchange = () => {
      settings[key] = row.lastChild.checked
      save()
    }
    box.append(row)
  }
  function save() {
    try {
      localStorage.setItem('magna-man-settings', JSON.stringify(settings))
    } catch {
      // Still applies to this session.
    }
    changed()
  }
  const percent = (v) => Math.round(v * 100) + '%'
  range('look', 'Look speed', 0.3, 2.5, 0.05, percent)
  range('fov', 'Field of view', 50, 80, 1, (v) => v + '°')
  range('music', 'Music', 0, 1, 0.05, percent)
  range('effects', 'Sound effects', 0, 1, 0.05, percent)
  range('shake', 'Camera shake and roll', 0, 1, 0.1, percent)
  check('invert', 'Invert vertical look')
  check('assist', 'Camera follows the swing')
  check('rumble', 'Gamepad vibration')
  check('fullscreen', 'Full screen (protects Ctrl+W)')
  check('calm', 'Less flashing and motion')
  return box
}

// Standard-mapping pads feed the same key state as the keyboard and mouse.
export function gamepad(play, pressed, settings, act) {
  const held = new Set()
  let used = false,
    current = null
  function poll(dt, state) {
    const pad = navigator.getGamepads?.()?.find?.((p) => p?.connected && p.mapping === 'standard')
    current = pad
    if (!pad) return
    const down = (i) => (pad.buttons[i]?.value ?? 0) > 0.35
    const hit = (i) => {
      const now = down(i),
        fresh = now && !held.has(i)
      if (now) held.add(i)
      else held.delete(i)
      return fresh
    }
    const stick = (i) => {
      const x = pad.axes[i] ?? 0,
        y = pad.axes[i + 1] ?? 0,
        n = Math.hypot(x, y)
      if (n < 0.16) return [0, 0]
      const k = Math.min(1, (n - 0.16) / 0.8) / n
      return [x * k, y * k]
    }
    const start = hit(9),
      again = hit(8),
      south = hit(0),
      east = hit(1)
    if (state !== 'play') {
      if (south || start) act('confirm')
      else if (east) act('back')
      return
    }
    if (start) return act('pause')
    if (again) act('again')
    const k = play.keys
    const [mx, my] = stick(0),
      [lx, ly] = stick(2)
    used ||= !!(mx || my || lx || ly)
    if (!used) return
    if (mx || my) {
      k.x = mx
      k.z = -my
    } else if (!pressed.size) k.x = k.z = 0
    if (lx || ly) {
      // Fine control near the centre, quick turns at the rim.
      k.yaw += lx * Math.abs(lx) * 3.5 * settings.look * dt
      k.pitch = clamp(
        k.pitch - ly * Math.abs(ly) * 2.5 * settings.look * dt * (settings.invert ? -1 : 1),
        -1.37,
        1.28
      )
      k.moved = true
    }
    const edge = (i, key) => {
      const now = down(i)
      if (now !== held.has('h' + i)) {
        if (now) held.add('h' + i)
        else held.delete('h' + i)
        k[key] = now
      }
    }
    edge(7, 'swing')
    edge(5, 'fire')
    edge(2, 'blade')
    edge(6, 'shield')
    edge(10, 'dive')
    if (south) k.jump = true
    if (east) k.dash = true
    if (hit(3)) act('hook')
    if (hit(4)) k.slam = true
    for (const [i, floor] of [
      [13, 0],
      [14, 1],
      [12, 2],
    ])
      if (hit(i)) play.selectFloor(floor)
  }
  // Only a pad that is being played on shakes, never one lying on the desk.
  poll.rumble = (strong, weak, ms) => {
    if (!used || !settings.rumble) return
    current?.vibrationActuator
      ?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak })
      ?.catch?.(() => {})
  }
  return poll
}
