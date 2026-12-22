import { levels, locate, stop } from './levels.js'

// The lift is a local, door-to-door transfer, only available while standing
// beside a real landing. Level numbers are intentionally inert in free flight.
export function lifts(markets, audio) {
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
    return a.ground && !a.rope ? locate(markets, a.p) : null
  }
  function request(a, tier) {
    const here = landing(a)
    if (trip || !here?.lift || !levels[tier] || here.m.tier === tier) return
    trip = { dest: stop(here.m, tier), age: 0, moved: false }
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
      a.v.set(0, 0, 0)
      a.hit = a.land = a.fire = a.blade = 0
      a.wall = null
      keys.yaw = yaw + 0.142
      keys.pitch = -0.095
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
    const tier = here?.m.tier
    if (last === tier) return
    last = tier
    title.textContent = here
      ? levels[tier].name.toUpperCase() + '  /  ' + levels[tier].y + ' M'
      : 'NEW MERIDIAN'
    panel.querySelectorAll('span').forEach((label, i) => label.classList.toggle('current', i === tier))
  }
  return { request, travel, reset, update }
}
