import * as T from 'three'
import { mood } from './mood.js'
import { sites } from './fight.js'
import { races, courier, caches, visible, clear } from './routes.js'
import { ghosts, recorder } from './ghost.js'

const V = T.Vector3
const key = 'magna-man'
export function progress() {
  // `reach` holds the furthest a failed attempt got, from 0 to 1, per contract.
  let data = { cores: [], medals: {}, best: 0, done: false, reach: {} }
  try {
    data = { ...data, ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    // A private window simply starts fresh.
  }
  return {
    data,
    save() {
      try {
        localStorage.setItem(key, JSON.stringify(data))
      } catch {
        // Storage is a convenience, never a requirement.
      }
    },
    wipe() {
      Object.assign(data, { cores: [], medals: {}, best: 0, done: false, reach: {} })
      this.save()
    },
  }
}
export const perks = [
  [8, 'Twin vents', 'A second dash before you land'],
  [16, 'Dense weave', 'The suit recovers twice as fast'],
  [24, 'Ground current', 'Slams reach half as far again'],
  [40, 'Full spectrum', 'All three upgrades grow stronger'],
]

// The four contracts, then open city: time trials, cores and ambushes.
export function missions({ scene, city, models, fight, boss, audio, hud, store, end }) {
  const { boxes } = city
  let chapter, step, clock, wait, queue, line, list, chase, race, ambush, hour, storm, bolt, said
  let last = null,
    gap = null,
    bar = null
  const shadows = ghosts()
  const tracks = races(boxes),
    spots = caches(city),
    route = courier(),
    lap = route.getLength()

  const prop = (name) => models.gear?.[name]?.() ?? new T.Group()
  const runner = prop('Drone')
  runner.scale.setScalar(1.7)
  const crate = prop('JammerCore')
  crate.scale.setScalar(0.6)
  crate.position.set(0, -0.42, 0.1)
  runner.add(crate)
  const masts = [0, 1, 2].map(() => prop('Jammer')),
    pulse = [0, 1, 2].map(() => prop('JammerCore'))
  const hoops = Array.from({ length: 5 }, () => prop('Gate'))
  const orbs = spots.map((p) => {
    const o = prop('DustCore')
    o.position.copy(p)
    return o
  })
  // A light column shows the current objective from across the district.
  const column = new T.Mesh(
    new T.CylinderGeometry(1.3, 1.3, 240, 20, 1, true).translate(0, 120, 0),
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, tint: { value: new T.Color(1, 0.12, 0.22) } },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec3 w;varying float u;void main(){u=uv.y;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:
        'uniform float time;uniform vec3 tint;varying vec3 w;varying float u;void main(){float d=length(w.xz-cameraPosition.xz);float s=.5+.5*sin(w.y*.8-time*5.);gl_FragColor=vec4(tint*(.10+.12*s)*pow(max(0.,1.-u),1.5)*smoothstep(7.,34.,d),1.);}',
    })
  )
  column.frustumCulled = false
  for (const o of [runner, ...masts, ...pulse, ...hoops, ...orbs, column]) {
    o.visible = false
    scene.add(o)
  }

  function radio(who, text, hold = Math.max(2.6, text.length * 0.058)) {
    queue.push({ who, text, hold })
  }
  function once(id, ...args) {
    if (said.has(id)) return
    said.add(id)
    radio(...args)
  }
  // `kept` comes from a failed attempt. What was already won stays won.
  function open(n, kept = null) {
    chapter = n
    step = clock = 0
    wait = 0
    list = []
    column.visible = false
    const [title, brief] = [
      ['Iron sunset', 'Break the three hunter teams'],
      ['Stolen signal', 'Run down the courier drone'],
      ['Blackout', 'Tear the cores out of three jammers'],
      ['Warden', 'Bring down the gunship over Koi Court'],
      ['New Meridian', 'The city is yours'],
    ][n]
    hud.card(n < 4 ? 'Contract ' + (n + 1) + ' of 4' : 'Free roam', title, brief)
    audio.sound('chapter')
    const tell = kept ? () => {} : radio
    if (kept)
      radio(
        'SABLE',
        {
          0: kept.teams.length
            ? 'The suit is back up. ' + (3 - kept.teams.length) + ' to go, the rest stay down.'
            : 'The suit is back up. Watch for the glint. They always aim before they fire.',
          1: kept.grip
            ? 'The suit is back up. Its shielding never recovered, so you are halfway there.'
            : 'The suit is back up. The drone is still circling the district.',
          2: kept.jammers.length
            ? 'The suit is back up. The jammers you broke are still broken.'
            : 'The suit is back up. Three jammers, same as before.',
          3: 'The suit is back up, and WARDEN had time to patch itself. Keep moving across the beam.',
          4: 'The suit is back up. They cleared out while you were down.',
        }[n]
      )
    if (n === 0) {
      tell('SABLE', 'Three Halcyon squads just went loud. They brought your name and a very good photo.')
      tell('SABLE', 'Swing down the avenue and take them apart. Red markers are theirs.')
      tell('SABLE', 'On the line, W reels you up and S lets you down. Use it.')
    }
    if (n === 1) {
      chase = { u: 0.02, grip: kept?.grip ?? 0, speed: 24 }
      runner.visible = true
      tell('SABLE', 'That last squad pushed a file to a courier drone. It is leaving down the avenue.')
      tell('SABLE', 'Stay close until its shielding drops, then hook it with F.')
    }
    if (n === 2) {
      const places = ['130,208', '-208,130', '286,-52'].map((at) => {
        const roof = city.gates.find((b) => b.slot === 'gate ' + at)
        return [roof.x, roof.hi[1], roof.z]
      })
      list = places.map(([x, y, z], i) => {
        masts[i].position.set(x, y, z)
        pulse[i].position.set(x, y + 4.5, z)
        masts[i].visible = true
        const broken = !!kept?.jammers.includes(i)
        pulse[i].visible = !broken
        if (broken) return { at: new V(x, y + 1, z), e: { hp: 0, max: 12 }, woke: true }
        const e = fight.spawn('core', x, y + 4.5, z, { team: 9, i, hp: 12, hidden: true })
        return { at: new V(x, y + 1, z), e, woke: false }
      })
      tell('SABLE', 'The file is a kill order for the whole power grid. Three jammers are already up.')
      tell('VOSS', 'Magna-Man. You stole the Magna Gene formula from my laboratory. I want it back.')
    }
    if (n === 3) {
      tell('VOSS', 'I had hoped to recover the formula quietly. WARDEN, you are cleared over Koi Court.')
      tell('SABLE', 'It flies on four reactors. Wear one down, or hook on and rip it out by hand.')
    }
    if (n === 4) {
      wait = 24
      for (const [i, o] of orbs.entries()) o.visible = !store.data.cores.includes(i)
      tell(
        'SABLE',
        store.data.done
          ? 'Quiet night. Well, quiet for here.'
          : 'Voss is running. The city saw everything. Go stretch your arms.'
      )
      tell('SABLE', 'There are time trials at the green rings, and loose iron cores all over town.')
    }
  }
  function begin(n = 0, night = [0, 0.22, 0.45, 1, 0][n], kept = null) {
    queue = []
    said = new Set()
    // Lines about progress that a retry keeps have been heard already.
    if (kept?.teams.length) said.add('one')
    if (kept?.teams.length > 1) said.add('two')
    if (kept?.grip) said.add('half')
    line = null
    race = ambush = last = gap = bar = null
    storm = n >= 3 && n < 4 ? 1 : 0
    bolt = 4
    hour = night
    mood.night.value = night
    boss.stop()
    for (const o of [runner, ...masts, ...pulse, ...hoops, ...orbs]) o.visible = false
    fight.reset(n === 0, kept?.teams)
    open(n, kept)
  }
  // A finished contract has nothing left to come close to.
  function pass(next) {
    store.data.reach[chapter] = 1
    store.save()
    open(next)
  }
  // Retry: the same contract, minus the parts that were already finished. The
  // boss fight itself always starts over, but the way to the court does not.
  function again() {
    const kept = {
      teams: chapter === 0 ? [0, 1, 2].filter((i) => !alive(i)) : [],
      grip: chapter === 1 && chase.grip >= 0.5 ? 0.5 : 0,
      jammers: chapter === 2 ? [0, 1, 2].filter((i) => list[i].e.hp <= 0) : [],
      court: chapter === 3 && step > 0,
    }
    begin(chapter, hour, kept)
    return kept
  }
  // How far this contract got, for the defeat screen. Free roam has no end.
  function standing() {
    const sum = (foes) => foes.reduce((n, e) => n + Math.max(0, e.hp) / e.max, 0)
    if (chapter === 0) {
      const left = fight.foes.filter((e) => e.team < 3 && e.hp > 0)
      return {
        value: 1 - sum(left) / 12,
        note: 12 - left.length + ' of 12 hunters down',
        goal: 'All squads down',
      }
    }
    if (chapter === 1)
      return {
        value: chase.grip,
        note: 'Courier shielding ' + Math.round(chase.grip * 100) + '% down',
        goal: 'Drone open',
      }
    if (chapter === 2) {
      const left = list.filter(({ e }) => e.hp > 0)
      return {
        value: 1 - sum(left.map((j) => j.e)) / 3,
        note: 3 - left.length + ' of 3 jammers down',
        goal: 'Grid restored',
      }
    }
    if (chapter === 3)
      return step
        ? { value: 1 - (bar?.health ?? 0), note: bar?.note ?? 'WARDEN is down', goal: 'WARDEN down' }
        : { value: 0, note: 'WARDEN not reached', goal: 'WARDEN down' }
    return null
  }
  function squad(at, types, team = 7, area = undefined) {
    types.forEach((type, i) => {
      const a = (i / types.length) * Math.PI * 2 + 0.4,
        r = type === 'drone' ? 8 : 4.4
      fight.spawn(
        type,
        at.x + Math.cos(a) * r,
        at.y - 1 + (type === 'drone' ? 7 : 0),
        at.z + Math.sin(a) * r,
        { team, i, area }
      )
    })
  }
  const alive = (team) => fight.foes.filter((e) => e.team === team && e.hp > 0).length

  // Red markers for hostiles, green for things worth reaching.
  function targets(a) {
    const marks = []
    if (chapter === 0)
      sites.forEach((s, i) => {
        if (alive(i)) marks.push({ p: new V(s[0], s[1] + 3.2, s[2]), tone: '#ff4358' })
      })
    if (chapter === 1) marks.push({ p: runner.position, tone: '#ffd06a' })
    if (chapter === 2)
      for (const { at, e } of list)
        if (e.hp > 0) marks.push({ p: at.clone().setY(at.y + 5), tone: '#ff4358' })
    if (chapter === 3) {
      if (!step) marks.push({ p: new V(city.plazas[3].x, 22, city.plazas[3].z), tone: '#ff4358' })
      else
        for (const e of fight.foes)
          if (e.type === 'core' && e.hp > 0) marks.push({ p: e.point, tone: '#ff4358', near: true })
    }
    if (chapter === 4) {
      if (race) marks.push({ p: race.track.gates[race.n]?.p ?? a.p, tone: '#5dffc0' })
      else {
        for (const t of tracks) marks.push({ p: t.gates[0].p, tone: '#5dffc0', label: t.name, edge: false })
        if (ambush) marks.push({ p: ambush.at, tone: '#ff4358' })
      }
    }
    return marks
  }
  function show(gates, from) {
    hoops.forEach((h, i) => {
      const g = gates[from + i]
      h.visible = !!g
      if (!g) return
      h.position.copy(g.p)
      h.rotation.set(0, Math.atan2(g.dir.x, g.dir.z), 0)
      h.scale.setScalar(i ? 0.86 : 1)
    })
  }
  const medal = (track, time) => ['Gold', 'Silver', 'Bronze'][track.medals.findIndex((m) => time <= m)]

  function roam(a, before, dt, t, style, keys) {
    if (race) {
      race.time += dt
      race.tape.add(race.time, a, keys)
      gap = race.ghost ? race.ghost.gap(race.time, a.p) : null
      const g = race.track.gates[race.n]
      const side = (p) => p.clone().sub(g.p).dot(g.dir)
      const flat = a.p.clone().sub(g.p)
      // Crossing the plane inside the hoop counts from either direction.
      const through =
        side(before) * side(a.p) <= 0 && flat.addScaledVector(g.dir, -flat.dot(g.dir)).length() < 6.6
      if (through || a.p.distanceTo(g.p) < 3.6) {
        race.n++
        audio.sound('gate')
        style('Gate', 40)
        if (race.n === race.track.gates.length) {
          const { name } = race.track,
            time = race.time
          const best = store.data.medals[name],
            rank = medal(race.track, time)
          if (!best || time < best) store.data.medals[name] = Math.round(time * 100) / 100
          store.save()
          // A best time from before ghosts existed gets its first ghost here.
          if (!race.ghost || time < race.ghost.time) {
            race.tape.add(time, a, {})
            shadows.put(name, {
              time: Math.round(time * 100) / 100,
              data: race.tape.data,
            })
          }
          hud.card(
            name,
            time.toFixed(2) + ' s',
            (rank ? rank + ' medal' : 'Bronze is ' + race.track.medals[2] + ' s') +
              (best
                ? time < best
                  ? ' · ' + (best - time).toFixed(2) + ' s faster than before'
                  : ' · ' + (time - best).toFixed(2) + ' s off your best'
                : '') +
              ' · R to race again'
          )
          audio.sound(rank ? 'chapter' : 'arrival')
          style('Trial complete', 500)
          race = gap = null
          return show([], 0)
        }
      } else if (race.time > race.track.medals[2] * 2.2 || a.p.distanceTo(g.p) > 190) {
        hud.notify('Trial abandoned  ·  R to try again')
        race = gap = null
        return show([], 0)
      }
      show(race.track.gates, race.n)
      hud.objective(
        race.track.name,
        race.time.toFixed(1) + ' s   ·   ' + race.n + ' / ' + race.track.gates.length
      )
      return
    }
    tracks.forEach((track, i) => {
      const g = track.gates[0]
      hoops[i].visible = true
      hoops[i].position.copy(g.p)
      hoops[i].rotation.set(0, Math.atan2(g.dir.x, g.dir.z) + Math.sin(t * 0.8) * 0.12, 0)
      hoops[i].scale.setScalar(1)
      if (!race && a.p.distanceTo(g.p) < 5.4) {
        race = { track, n: 1, time: 0, tape: recorder(), ghost: shadows.get(track.name) }
        last = track
        race.tape.add(0, a, keys)
        audio.sound('gate')
        const best = store.data.medals[track.name]
        hud.notify(
          track.name + (best ? '  ·  best ' + best.toFixed(2) + ' s' : '  ·  gold ' + track.medals[0] + ' s')
        )
      }
    })
    for (const [i, o] of orbs.entries()) {
      if (!o.visible) continue
      o.rotation.set(t * 0.9, t * 1.3 + i, 0)
      if (o.position.distanceTo(a.p) > 2.7) continue
      o.visible = false
      store.data.cores.push(i)
      store.save()
      audio.sound('core')
      style('Iron core', 200)
      const n = store.data.cores.length
      const perk = perks.find(([need]) => need === n)
      if (perk) hud.card('Suit upgrade', perk[1], perk[2])
      else hud.notify('Iron core  ' + n + ' / ' + orbs.length)
      apply(a)
    }
    wait -= dt
    if (!ambush && wait < 0) {
      // Land the next squad on a flat roof within a few swings of the player.
      const roofs = city.gates
        .map((b) => new V(b.x, b.hi[1] + 1, b.z))
        .concat(sites.map((s) => Object.assign(new V(s[0], s[1] + 1, s[2]), { area: s.area })))
      const near = roofs.filter((p) => p.distanceTo(a.p) > 45 && p.distanceTo(a.p) < 220)
      if (near.length) {
        const at = near[Math.floor(Math.random() * near.length)]
        const mix = [
          ['rifle', 'rifle', 'lancer', 'drone', 'drone'],
          ['heavy', 'lancer', 'duelist', 'rifle'],
          ['sniper', 'rifle', 'rifle', 'drone', 'duelist'],
          ['heavy', 'heavy', 'drone', 'drone'],
          ['duelist', 'duelist', 'rifle', 'lancer'],
        ]
        squad(at, mix[Math.floor(Math.random() * mix.length)], 7, at.area)
        ambush = { at }
        radio(
          'SABLE',
          [
            'Halcyon stragglers on a roof near you.',
            'Another squad thinks it can collect on you.',
            'Hostiles setting up. Want to ruin their evening?',
          ][Math.floor(Math.random() * 3)]
        )
      }
    }
    if (ambush && !alive(7)) {
      ambush = null
      wait = 40
      style('Squad cleared', 400)
      hud.notify('Squad cleared')
    }
    hud.objective(
      'Free roam',
      store.data.cores.length +
        ' / ' +
        orbs.length +
        ' cores   ·   ' +
        Object.keys(store.data.medals).length +
        ' / ' +
        tracks.length +
        ' trials'
    )
  }
  // Collected iron becomes permanent suit upgrades.
  function apply(a) {
    const n = store.data.cores.length
    a.spare = n >= 40 ? 3 : n >= 8 ? 2 : 1
    a.regen = n >= 40 ? 16 : n >= 16 ? 12 : 6
    a.reach = n >= 40 ? 1.8 : n >= 24 ? 1.5 : 1
  }

  // Back to just before the first ring of the latest trial, always at the same
  // place and speed, so two attempts can be compared.
  function restart(a) {
    if (chapter !== 4 || !last) return false
    const { p, dir } = last.gates[0]
    race = gap = null
    show([], 0)
    for (const back of [16, 12, 9, 7]) {
      a.p.copy(p).addScaledVector(dir, -back)
      if (clear(boxes, a.p, 1.1) && visible(boxes, a.p, p)) break
    }
    a.v.copy(dir).multiplyScalar(22).setY(4)
    Object.assign(a, {
      rope: null,
      zip: null,
      wall: null,
      slam: 0,
      dash: 0,
      flip: 0,
      blade: 0,
      ground: false,
    })
    a.dashes = a.spare
    return Math.atan2(dir.x, -dir.z)
  }

  function update(a, before, dt, t, { style, threats, keys }) {
    clock += dt
    column.material.uniforms.time.value = t
    // One transmission at a time, with a beat between them.
    if (line) {
      line.hold -= dt
      if (line.hold < 0) {
        line = null
        hud.radio(null)
      }
    } else if (queue.length && clock > 1.6) {
      line = queue.shift()
      hud.radio(line)
      audio.sound('radio')
    }
    mood.night.value += T.MathUtils.clamp(hour - mood.night.value, -0.09 * dt, 0.09 * dt)
    bolt -= dt
    if (storm && bolt < 0) {
      bolt = 5 + Math.random() * 9
      mood.flash.value = 1
      audio.sound('thunder')
    }
    mood.flash.value *= Math.exp(-dt * 7)
    if (mood.flash.value > 0.1 && Math.random() < 0.2) mood.flash.value *= 1.7
    mood.flash.value = Math.min(1.2, mood.flash.value)

    bar = null
    if (chapter === 0) {
      const down = [0, 1, 2].filter((i) => !alive(i)).length
      hud.objective('Iron sunset', 'Hunter teams  ' + down + ' / 3')
      if (down === 1) once('one', 'SABLE', 'One squad down. The rest know you are coming now.')
      if (down === 2)
        once('two', 'SABLE', 'Two for two. Watch the big one, his shield eats dust. Slam him or get behind.')
      if (down === 3) {
        if (!wait) wait = clock
        if (clock > wait + 3) pass(1)
      }
    } else if (chapter === 1) {
      const gap = runner.position.distanceTo(a.p)
      // It outruns a stroll and never quite outruns a good swing.
      const pace = T.MathUtils.clamp(40 - gap * 0.27, 13, 34) * (1 - 0.35 * chase.grip)
      chase.speed = T.MathUtils.damp(chase.speed, pace, 1.4, dt)
      chase.u = (chase.u + (chase.speed * dt) / lap) % 1
      const at = route.getPointAt(chase.u),
        look = route.getPointAt((chase.u + 0.004) % 1)
      runner.position.copy(at).y += Math.sin(t * 2.2) * 1.2
      runner.lookAt(at.x * 2 - look.x, at.y * 2 - look.y, at.z * 2 - look.z)
      runner.spin?.(dt)
      const close = gap < 46
      chase.grip = T.MathUtils.clamp(
        chase.grip + dt * (close ? 0.085 + Math.max(0, 25 - gap) * 0.006 : -0.03),
        0,
        1
      )
      if (chase.grip > 0.5) once('half', 'SABLE', 'Shielding is failing. Keep on it.')
      if (chase.grip === 1) once('full', 'SABLE', 'It is open. Look at it and press F.')
      hud.objective(
        'Stolen signal',
        chase.grip === 1
          ? 'Hook the drone  ·  F'
          : close
            ? 'Shield down  ' + Math.round(chase.grip * 100) + '%'
            : 'Catch up  ·  ' + Math.round(gap) + ' m'
      )
      if (chase.grip === 1 && !fight.foes.some((e) => e.follow && e.team === 6))
        chase.foe = fight.spawn('core', 0, 0, 0, {
          team: 6,
          hp: 5,
          hidden: true,
          follow: () => runner.position,
        })
      if (chase.foe && chase.foe.hp <= 0) {
        runner.visible = false
        chase.foe = null
        style('Signal recovered', 600)
        audio.sound('boom')
        hour = 0.45
        pass(2)
      }
    } else if (chapter === 2) {
      let left = 0
      list.forEach((j, i) => {
        if (j.e.hp <= 0) {
          if (pulse[i].visible) {
            pulse[i].visible = false
            style('Jammer torn out', 500)
            hour = Math.min(1, hour + 0.19)
            const n = list.filter((o) => o.e.hp <= 0).length
            radio(
              'SABLE',
              [
                'One jammer down. Lights are coming back on the east side.',
                'Two. Halcyon is pulling everyone it has.',
                'Grid is stable. Something large just left their hangar.',
              ][n - 1]
            )
          }
          return
        }
        left++
        pulse[i].rotation.y = t * 2.2
        pulse[i].scale.setScalar(1 + 0.08 * Math.sin(t * 6))
        if (!j.woke && a.p.distanceTo(j.at) < 80) {
          j.woke = true
          squad(
            j.at,
            [
              ['rifle', 'duelist', 'rifle', 'heavy'],
              ['drone', 'drone', 'drone', 'duelist', 'sniper'],
              ['heavy', 'duelist', 'duelist', 'drone', 'rifle'],
            ][i]
          )
          once('jam', 'SABLE', 'The core is on top of the mast. Shoot it out, or hook on and pull.')
        }
      })
      hud.objective('Blackout', 'Jammers  ' + (3 - left) + ' / 3')
      if (!left) {
        if (!wait) wait = clock
        if (clock > wait + 4.5) {
          for (const m of masts) m.visible = false
          hour = 1
          storm = 1
          pass(3)
        }
      }
    } else if (chapter === 3) {
      const court = city.plazas[3]
      const at = new V(court.x, 0, court.z)
      if (!step) {
        hud.objective('Warden', 'Get to Koi Court')
        if (a.p.distanceTo(at) < 105) {
          step = 1
          boss.start(at)
          audio.sound('alarm')
        }
      } else {
        bar = boss.update(a, dt, t, threats)
        hud.objective('Warden', bar?.note ?? 'WARDEN is down')
        if (!bar && step === 2) {
          if (!wait) wait = clock
          // Long enough to watch it burn.
          if (clock > wait + 4.6) {
            store.data.done = true
            storm = 0
            hour = 0
            pass(4)
            store.save()
            end('won')
          }
        }
      }
    } else roam(a, before, dt, t, style, keys)
    const mark = targets(a)[0]
    column.visible =
      !!mark && chapter < 4 && chapter !== 1 && !(chapter === 3 && step) && mark.p.distanceTo(a.p) > 30
    if (column.visible) column.position.copy(mark.p)
    return bar
  }
  function event(name, info) {
    if (name === 'wreck') step = 2
    if (name === 'core' && chapter === 3) {
      const text = [
        'It is all on the cockpit now. Finish it.',
        'One reactor left. It is barely flying.',
        'Two gone. It will start using the lance.',
        'Reactor out! It felt that.',
      ][info.left]
      if (text) radio('SABLE', text)
    }
    if (name === 'bossdown') {
      queue = []
      radio('VOSS', 'No. No, that airframe cost more than your district.')
    }
    if (name === 'deflect')
      once(
        'deflect',
        'SABLE',
        'White sword. He bats your dust away, but not all of it. He cannot stop a blade.'
      )
    if (name === 'disarm') once('disarm', 'SABLE', 'Shield is off him. Go.')
  }
  return {
    begin,
    again,
    standing,
    restart,
    update,
    get race() {
      return race
    },
    get gap() {
      return gap
    },
    event,
    targets,
    apply,
    visible: (p, q) => visible(boxes, p, q),
    clear: (p, r) => clear(boxes, p, r),
    get chapter() {
      return chapter
    },
    get storm() {
      return storm
    },
    toggleHour() {
      if (chapter !== 4) return false
      hour = hour > 0.5 ? 0 : 1
      return true
    },
    tracks,
    spots,
  }
}
