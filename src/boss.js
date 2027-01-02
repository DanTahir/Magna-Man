import * as T from 'three'
import { ray, clamp } from './motion.js'
import { movers } from './movers.js'
import { stretch } from './effects.js'

const V = T.Vector3
const missiles = 10

// WARDEN: a gunship held up by four reactors. Dust wears a reactor down, and
// a tether strike tears at it by hand. With all four gone the cockpit is open.
export function warden(scene, model, boxes, fight, fx, sound, react) {
  const ship = model ? model() : new T.Group()
  scene.add(ship)
  ship.visible = false
  const part = (name) => ship.getObjectByName?.(name)
  const pods = [0, 1, 2, 3].map((i) => part('WardenPod' + i)),
    hearts = [0, 1, 2, 3].map((i) => part('WardenCore' + i)),
    turret = part('WardenTurret')
  const [hull] = movers(boxes, 1)
  const ray3 = new T.Mesh(
    new T.CylinderGeometry(1, 1, 1, 12, 1, true),
    new T.MeshBasicMaterial({
      color: new T.Color(6, 0.7, 0.4),
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  ray3.visible = false
  ray3.frustumCulled = false
  scene.add(ray3)
  const darts = Array.from({ length: missiles }, () => {
    const mesh = new T.Mesh(
      new T.ConeGeometry(0.16, 1.1, 8).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ color: new T.Color(4, 1.3, 0.5) })
    )
    mesh.visible = false
    scene.add(mesh)
    return { mesh, p: new V(), v: new V(), life: 0 }
  })
  let on = false,
    center = new V(),
    cores = [],
    mode,
    clock,
    next,
    age,
    dead,
    order,
    beamAt = new V(),
    v = new V(),
    total
  let trail = 0
  const DOWN = new V(0, -1, 0)
  const under = (p) => ray(boxes, p.clone().setY(p.y + 2), DOWN, 60, 0, hull)
  const below = (p) => under(p)?.point.y ?? 0
  // Flat ground to crack where it comes down, if there is any.
  const slab = (p, floor) => {
    const box = under(p)?.box
    if (p.y - floor > 9 || box?.velocity || box?.climb) return null
    return { radius: 11, box: box ?? { lo: [-1e4, 0, -1e4], hi: [1e4, 0, 1e4] } }
  }
  const world = (o, fallback) => (o ? o.getWorldPosition(new V()) : fallback.clone())

  function start(at) {
    center.copy(at)
    on = true
    age = clock = dead = order = 0
    next = 4
    mode = 'arrive'
    ship.visible = true
    ship.position.set(at.x + 20, at.y + 150, at.z - 90)
    ship.rotation.set(0, 0, 0, 'YXZ')
    v.set(0, -10, 0)
    for (const o of [...pods, ...hearts]) if (o) o.visible = true
    cores = hearts.map((o, i) =>
      fight.spawn('core', 0, 0, 0, {
        team: 9,
        i,
        hp: 16,
        hidden: true,
        follow: () => world(o, ship.position),
      })
    )
    total = 5
  }
  function stop() {
    on = false
    ship.visible = ray3.visible = false
    hull.move(0, -500, 0, 1, 1, 1)
    for (const d of darts) d.mesh.visible = !!(d.life = 0)
  }
  function launch(a) {
    let n = 0
    for (const d of darts) {
      if (d.life > 0 || n >= 6) continue
      const s = n % 2 ? 1 : -1
      d.p.copy(ship.localToWorld(new V(s * 2.6, 1.2, -2 + n * 0.8)))
      d.v.set(s * 9, 17 + n * 1.5, 0).applyQuaternion(ship.quaternion)
      d.life = 7
      d.lock = 0.55 + n * 0.12
      d.mesh.visible = true
      n++
    }
    sound('missile', ship.position)
  }
  function blast(d, a, harm = true) {
    d.life = 0
    d.mesh.visible = false
    fx.burst(d.p, 0xff9a45, 60, 12, 0.5)
    fx.impact?.blast(d.p, 1)
    sound('boom', d.p)
    const away = a.p.clone().sub(d.p)
    if (harm && away.length() < 3.6) fight.hurt(a, 12, away.normalize(), null)
  }

  function update(a, dt, t, threats) {
    if (!on) return null
    age += dt
    clock += dt
    // A reactor burst staggers the ship and takes that pod's lift with it.
    cores.forEach((c, i) => {
      if (c.hp > 0 || c.counted) return
      c.counted = true
      dead++
      if (hearts[i]) hearts[i].visible = false
      if (i < 4) {
        const at = world(pods[i], ship.position)
        fx.burst(at, 0xffb060, 160, 20, 1)
        if (fx.impact?.explode) fx.impact.explode(at, 2.5, below(at))
        else fx.impact?.blast(at, 2.4)
        sound('boom', ship.position)
        v.add(new V((i % 2 ? -1 : 1) * 9, -7, 0))
        mode = 'reel'
        clock = 0
        next = 2.6
        ray3.visible = false
        react('core', { left: 4 - dead })
        if (dead === 4)
          cores.push(
            fight.spawn('core', 0, 0, 0, {
              team: 9,
              i: 4,
              hp: 24,
              hidden: true,
              follow: () => ship.localToWorld(new V(0, 1.9, -5.6)),
            })
          )
      } else {
        mode = 'fall'
        clock = 0
        next = 0.25
        ray3.visible = false
        fx.impact?.explode?.(ship.localToWorld(new V(0, 1.9, -5.6)), 3)
        sound('burst', ship.position)
        react('bossdown', {})
      }
    })

    const phase = age * 0.3
    const goal = center
      .clone()
      .add(new V(Math.cos(phase) * 17, 27 + Math.sin(age * 0.43) * 7, Math.sin(phase) * 17))
    if (mode === 'reel') goal.y -= 9
    if (mode === 'fall') {
      v.y -= 9 * dt
      v.multiplyScalar(1 - 0.3 * dt)
      ship.rotation.z += dt * 0.7
      ship.rotation.x -= dt * 0.25
      // It burns all the way down, and something else goes up every half second.
      const torn = () =>
        ship.localToWorld(new V((Math.random() - 0.5) * 8, Math.random() * 2, (Math.random() - 0.5) * 9))
      if (Math.random() < 0.6) fx.burst(torn(), 0xff8a3a, 26, 9, 0.8)
      trail -= dt
      if (trail < 0) {
        trail = 0.05
        fx.impact?.blaze?.(torn(), 1, {
          size: 1.7,
          speed: 1,
          life: 1.5,
          heat: 1,
          cool: 2.4,
          alpha: 0.85,
          rise: 3,
        })
      }
      if (clock > next) {
        next = clock + 0.3 + Math.random() * 0.4
        const at = torn()
        fx.impact?.explode?.(at, 1.5 + Math.random())
        sound('burst', at)
      }
      if (ship.position.y < 4 || clock > 6) {
        const at = ship.position.clone(),
          floor = below(at)
        if (fx.impact?.havoc) fx.impact.havoc(at, floor, sound, slab(at, floor))
        else {
          fx.impact?.blast(at, 4)
          sound('boom', at)
        }
        for (let i = 0; i < 6; i++)
          fx.burst(
            at.clone().add(new V().randomDirection().multiplyScalar(4)),
            [0xffc070, 0xff5a30][i % 2],
            140,
            34,
            1.8
          )
        // The air itself shoves him, but a beaten boss never costs any health.
        const away = a.p.clone().sub(at),
          range = away.length()
        if (range < 34 && a.hp > 0) a.v.addScaledVector(away.normalize().setY(0.45), 15 * (1 - range / 34))
        stop()
        react('wreck', {})
        return null
      }
    } else {
      const wanted = goal
        .sub(ship.position)
        .multiplyScalar(0.9)
        .clampLength(0, mode === 'arrive' ? 46 : 15)
      v.lerp(wanted, 1 - Math.exp(-dt * 1.5))
      const delta = a.p.clone().sub(ship.position)
      const want = Math.atan2(-delta.x, -delta.z)
      const turn = Math.atan2(Math.sin(want - ship.rotation.y), Math.cos(want - ship.rotation.y))
      ship.rotation.y += clamp(turn, -0.95 * dt, 0.95 * dt)
      ship.rotation.x = T.MathUtils.damp(
        ship.rotation.x,
        clamp(-v.length() * 0.012 + delta.y * 0.006, -0.32, 0.2),
        2,
        dt
      )
      ship.rotation.z = T.MathUtils.damp(
        ship.rotation.z,
        clamp(-turn * 0.4, -0.3, 0.3) + (mode === 'reel' ? Math.sin(t * 17) * 0.13 : 0),
        3,
        dt
      )
    }
    ship.position.addScaledVector(v, dt)
    ship.updateMatrixWorld?.()
    const c = Math.abs(Math.cos(ship.rotation.y)),
      s = Math.abs(Math.sin(ship.rotation.y))
    hull.move(ship.position.x, ship.position.y + 0.6, ship.position.z, 6 * c + 14 * s, 4.4, 6 * s + 14 * c)
    hull.attach = mode !== 'fall'
    hull.velocity.copy(v)
    pods.forEach((p, i) => {
      if (!p) return
      if (hearts[i]?.visible) p.rotation.y += dt * 9
      else if (Math.random() < 0.35) fx.burst(world(p, ship.position), 0x57504c, 4, 3, 1.1)
    })

    if (mode !== 'fall' && a.hp > 0) {
      const muzzle = turret
        ? turret.localToWorld(new V((Math.floor(t * 14) % 2 ? 1 : -1) * 0.38, -0.08, -3.2))
        : ship.position.clone()
      if (turret) {
        const local = ship.worldToLocal(a.p.clone()).sub(turret.position)
        turret.rotation.set(
          clamp(Math.atan2(local.y, Math.hypot(local.x, local.z)), -1.3, 0.3),
          Math.atan2(-local.x, -local.z),
          0,
          'YXZ'
        )
      }
      const clearShot = () =>
        !ray(boxes, muzzle, a.p.clone().sub(muzzle).normalize(), a.p.distanceTo(muzzle) - 0.6, 0, hull)
      if (clock > next && mode !== 'sweep' && mode !== 'charge' && mode !== 'beam') {
        const plan =
          dead < 1
            ? ['sweep', 'salvo']
            : dead < 3
              ? ['sweep', 'salvo', 'charge']
              : ['charge', 'salvo', 'sweep', 'drones']
        mode = plan[order++ % plan.length]
        clock = 0
        next = 1.6
        if (mode === 'salvo') {
          launch(a)
          mode = 'hold'
          next = 4.4
        }
        if (mode === 'drones') {
          for (let i = 0; i < 3; i++)
            fight.spawn('drone', ship.position.x + (i - 1) * 4, ship.position.y - 3, ship.position.z, {
              team: 8,
              i,
            })
          mode = 'hold'
          next = 4
        }
        if (mode === 'charge') sound('charge', ship.position)
      }
      if (mode === 'sweep') {
        if (clock < 0.7) {
          threats.push({ point: ship.position, urgency: clock / 0.7 })
          fx.impact?.warn(muzzle, clock / 0.7, 1.1)
        } else if (Math.floor(clock * 11) !== Math.floor((clock - dt) * 11) && clearShot()) {
          const aim = a.p.clone().addScaledVector(a.v, 0.24)
          aim.add(new V(Math.sin(t * 7), Math.cos(t * 5), Math.sin(t * 6)).multiplyScalar(1.3))
          fight.tracer(muzzle, aim, {
            enemy: true,
            speed: 62,
            damage: 5,
            size: 1.6,
            owner: cores.find((c) => c.hp > 0),
          })
          fx.burst(muzzle, 0xffc060, 8, 6, 0.16)
          fx.impact?.flash(muzzle, 1.5, 0xffb45a)
          sound('shot', ship.position)
        }
        if (clock > 3.1) {
          mode = 'hold'
          clock = 0
          next = 1.7
        }
      }
      if (mode === 'charge') {
        threats.push({ point: ship.position, urgency: clamp(clock / 1.2, 0, 1) })
        if (clock < 0.9) beamAt.copy(a.p)
        const nose = ship.localToWorld(new V(0, -0.6, -8.2))
        fx.burst(nose, 0xff5a3a, 4, 3, 0.3)
        ray3.visible = true
        stretch(ray3, nose, beamAt.clone().sub(nose).multiplyScalar(1.6).add(nose), 0.03)
        if (clock > 1.25) {
          mode = 'beam'
          clock = 0
          sound('beam', ship.position)
        }
      }
      if (mode === 'beam') {
        // The beam chases slower than a swing. Keep moving across it.
        const nose = ship.localToWorld(new V(0, -0.6, -8.2))
        const chase = a.p.clone().sub(beamAt)
        beamAt.add(chase.clampLength(0, 17 * dt))
        const dir = beamAt.clone().sub(nose).normalize()
        const stop = ray(boxes, nose, dir, 140, 0, hull)
        const reach = stop?.dist ?? 140
        ray3.visible = true
        stretch(ray3, nose, nose.clone().addScaledVector(dir, reach), 0.24 + 0.06 * Math.sin(t * 60))
        if (stop) fx.burst(stop.point, 0xff9040, 9, 9, 0.5)
        const rel = a.p.clone().sub(nose),
          along = clamp(rel.dot(dir), 0, reach)
        if (rel.addScaledVector(dir, -along).length() < 1.15 && !a.hit) fight.hurt(a, 11, dir, null)
        if (clock > 2) {
          ray3.visible = false
          mode = 'hold'
          clock = 0
          next = 1.8
        }
      }
      if (mode === 'arrive' && clock > 3.5) {
        mode = 'hold'
        clock = 0
        next = 0.4
      }
      if (mode === 'reel' && clock > next) {
        mode = 'hold'
        clock = 0
        next = 0.8
      }
    }

    for (const d of darts) {
      if (d.life <= 0) continue
      d.life -= dt
      d.lock -= dt
      const to = a.p.clone().sub(d.p),
        range = to.length()
      if (d.lock < 0 && a.evade <= 0) {
        // A limited turn rate means a hard corner, or a dash, shakes them off.
        const speed = Math.min(37, d.v.length() + 16 * dt)
        const want = to.divideScalar(range || 1)
        const now = d.v.clone().normalize()
        const angle = now.angleTo(want)
        d.v.copy(
          now
            .lerp(want, Math.min(1, (2.1 * dt) / Math.max(0.001, angle)))
            .normalize()
            .multiplyScalar(speed)
        )
      }
      const step = d.v.length() * dt
      const wall = d.lock < 0 && ray(boxes, d.p, d.v.clone().normalize(), step + 0.3, 0, hull)
      d.p.addScaledVector(d.v, dt)
      d.mesh.position.copy(d.p)
      d.mesh.lookAt(d.p.x - d.v.x, d.p.y - d.v.y, d.p.z - d.v.z)
      fx.burst(d.p, 0xff9a5a, 3, 1.4, 0.45)
      if (range < 14) threats.push({ point: d.p, urgency: 1 - range / 14 })
      if (a.blade > 0 && range < 3.4) {
        blast(d, a, false)
        react('parry', {})
      } else if (wall || range < 1.5 || d.life <= 0) blast(d, a)
    }
    const left =
      cores.slice(0, 4).reduce((n, c) => n + Math.max(0, c.hp) / 16, 0) +
      (cores[4] ? Math.max(0, cores[4].hp) / 24 : 1)
    return {
      name: 'WARDEN',
      health: left / total,
      note: dead < 4 ? 4 - dead + ' reactors left' : 'Cockpit exposed',
    }
  }
  return {
    start,
    stop,
    update,
    get active() {
      return on
    },
    get position() {
      return ship.position
    },
  }
}
