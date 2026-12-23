import { levels, locate, stop, entrance } from './levels.js'
import { promenade } from './skyways.js'

// The lift is a local, door-to-door transfer, only available while standing
// beside a real landing. Level numbers are intentionally inert in free flight.
export function lifts(city, audio) {
  const hud = document.getElementById('hud')
  const panel = document.createElement('div')
  panel.id = 'lift'
  panel.innerHTML =
    '<strong>EXPRESS LIFT</strong>' +
    levels
      .map(
        ({ name, tint }, i) =>
          '<span style="--tone:' + tint + '"><kbd>' + (i + 1) + '</kbd>' + name + '</span>'
      )
      .join('')
  const gate = document.createElement('span')
  gate.id = 'passageExit'
  gate.innerHTML = '<kbd>F</kbd>Passage entrance'
  panel.append(gate)
  const veil = document.createElement('div')
  veil.id = 'liftFade'
  hud.append(veil, panel)
  const title = document.querySelector('.objective small')
  document
    .getElementById('bindings')
    .insertAdjacentHTML('beforeend', '<div>Choose floor at an express lift<kbd>1 / 2 / 3</kbd></div>')
  let trip, last
  function reset() {
    panel.hidden = true
    veil.hidden = true
    last = trip = null
    title.textContent = 'NEW MERIDIAN'
  }
  reset()
  function landing(a) {
    return a.ground && !a.rope ? locate(city.markets, a.p) : null
  }
  function request(a, tier) {
    const here = landing(a)
    if (trip || !here?.lift || here.m.tier === tier) return
    const dest = tier === 'passage' ? entrance(here.m) : levels[tier] && stop(here.m, tier)
    if (!dest) return
    trip = { dest, age: 0, moved: false }
    audio.sound('click')
    veil.hidden = false
    veil.style.opacity = 0
  }
  function travel(a, keys, hero, dt) {
    if (!trip) return false
    trip.age += dt
    veil.style.opacity = String(Math.min(1, trip.age / 0.16, Math.max(0, (0.65 - trip.age) / 0.28)))
    if (trip.age > 0.24 && !trip.moved) {
      const { x, y, z, yaw } = trip.dest
      a.p.set(x, y, z)
      a.zip = a.rope = null
      a.v.set(0, 0, 0)
      a.hit = a.land = a.fire = a.blade = 0
      a.wall = null
      keys.yaw = yaw + (trip.dest.passage ? 0 : 0.142)
      keys.pitch = trip.dest.passage ? 0.08 : -0.095
      keys.jump = false
      hero.userData.heading = -keys.yaw
      trip.moved = true
      audio.sound('arrival')
    }
    if (trip.age > 0.65) {
      trip = null
      veil.hidden = true
    }
    return true
  }
  function update(a) {
    const here = landing(a)
    panel.hidden = !here?.lift
    gate.hidden = !here?.m.gate
    const path = here ? null : promenade(city, a.p)
    const tier = here?.m.tier ?? path?.tier
    const height = Math.round(here?.m.y ?? path?.y ?? 0) + ' M'
    const text =
      tier === undefined
        ? 'NEW MERIDIAN'
        : path?.own
          ? path.label + '  /  ' + height
          : levels[tier].name.toUpperCase() + '  /  ' + (path?.label ?? height)
    if (last === text) return
    last = text
    title.textContent = text
    panel.querySelectorAll('span').forEach((label, i) => label.classList.toggle('current', i === tier))
  }
  // True when F should open the passage instead of throwing a line.
  const gateHere = (a) => {
    const here = landing(a)
    return !!(trip || (here?.lift && here.m.gate))
  }
  return { request, travel, reset, update, gate: gateHere }
}
