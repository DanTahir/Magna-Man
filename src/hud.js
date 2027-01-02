import { Vector3 as V } from 'three'
import { PLATE, clamp } from './motion.js'

const $ = (id) => document.getElementById(id)
const TAU = Math.PI * 2

// Text lives in the DOM. Anything that tracks the world is drawn on one canvas.
export function display() {
  const ctx = $('markers').getContext('2d')
  const root = $('hud')
  const make = (id, html = '') => {
    const el = document.createElement('div')
    el.id = id
    el.innerHTML = html
    root.append(el)
    return el
  }
  const card = make('card', '<small></small><h3></h3><p></p>'),
    radio = make('radio', '<b></b><span></span>'),
    flow = make(
      'flow',
      '<div class="rank"><b>D</b><i></i></div><div class="sum"><strong>0</strong><em></em></div><ul></ul>'
    ),
    chief = make('chief', '<small></small><div><i></i></div><span></span>'),
    lead = make('gap', '<b></b><span></span>')
  const dash = document.createElement('span')
  dash.id = 'dash'
  $('line').after(dash)
  // The markup is shared with the Sculta edition, so additions happen here.
  $('mission').insertAdjacentHTML('beforebegin', '<span id="chapter"></span><br>')
  $('tips').innerHTML =
    'Hold <kbd>RMB</kbd> to swing &nbsp; · &nbsp; <kbd>W</kbd> <kbd>S</kbd> line &nbsp; · &nbsp; <kbd>F</kbd> zip &nbsp; · &nbsp; <kbd>Q</kbd> dash &nbsp; · &nbsp; <kbd>E</kbd> sword &nbsp; · &nbsp; <kbd>Shift</kbd> shield'
  const tip = $('tips').innerHTML
  // The iron shield has a bar of its own, right under the one for the suit.
  $('bar').parentElement.insertAdjacentHTML(
    'afterend',
    '<div id="plate"><span>SHIELD</span><div><i></i></div></div>'
  )
  const plate = $('plate')
  const wounds = []
  const last = {}
  let cardTime = 0,
    noticeTime = 0,
    tips = 0
  const text = (el, value) => {
    if (last[el.id] !== value) el.textContent = last[el.id] = value
  }

  function mark(camera, p, w, h, { tone, size = 7, label, edge = true, near = false, health }) {
    const q = p.clone().project(camera)
    if (q.z > 1) {
      q.x *= -1
      q.y *= -1
    }
    const off = q.z > 1 || Math.abs(q.x) > 0.93 || Math.abs(q.y) > 0.8
    if (off && !edge) return null
    const x = clamp(((q.x + 1) * w) / 2, 42, w - 42),
      y = clamp(((1 - q.y) * h) / 2, 124, h - 148)
    ctx.save()
    ctx.translate(x, y)
    ctx.strokeStyle = tone
    ctx.lineWidth = 2
    ctx.beginPath()
    if (off) {
      ctx.save()
      ctx.rotate(Math.atan2(-q.y, q.x))
      ctx.moveTo(-4, -8)
      ctx.lineTo(6, 0)
      ctx.lineTo(-4, 8)
      ctx.restore()
    } else {
      ctx.moveTo(0, -size)
      ctx.lineTo(size, 0)
      ctx.lineTo(0, size)
      ctx.lineTo(-size, 0)
      ctx.closePath()
    }
    ctx.stroke()
    if (label && !(near && off)) {
      const wide = ctx.measureText(label).width / 2 + 9
      // Keep the whole label on screen when its marker is pinned to an edge.
      const slide = clamp(x, wide + 10, w - wide - 10) - x
      ctx.fillStyle = '#0a0b1cc4'
      ctx.fillRect(slide - wide, 13, wide * 2, 19)
      ctx.fillStyle = '#fafaff'
      ctx.fillText(label, slide, 27)
    }
    if (health !== undefined && !off) {
      ctx.fillStyle = '#0a0b1cc4'
      ctx.fillRect(-32, -22, 64, 6)
      ctx.fillStyle = tone
      ctx.fillRect(-32, -22, 64 * clamp(health, 0, 1), 6)
    }
    ctx.restore()
    return off ? null : [x, y]
  }

  function compass(w, yaw, marks, a) {
    const cx = w / 2,
      y = 40,
      span = Math.min(230, w * 0.19)
    ctx.save()
    const back = ctx.createLinearGradient(cx - span * 1.25, 0, cx + span * 1.25, 0)
    back.addColorStop(0, '#090b1e00')
    back.addColorStop(0.5, '#090b1e9c')
    back.addColorStop(1, '#090b1e00')
    ctx.fillStyle = back
    ctx.fillRect(cx - span * 1.25, y - 16, span * 2.5, 34)
    ctx.lineWidth = 1.5
    const at = (angle) => Math.atan2(Math.sin(angle - yaw), Math.cos(angle - yaw))
    for (let i = 0; i < 24; i++) {
      const d = at((i / 24) * TAU)
      if (Math.abs(d) > 1.15) continue
      const x = cx + (d / 1.15) * span,
        fade = 1 - (Math.abs(d) / 1.15) ** 2
      ctx.globalAlpha = fade
      if (i % 6 === 0) {
        ctx.fillStyle = '#ffffff'
        ctx.font = '700 14px "Space Grotesk"'
        ctx.fillText('NESW'[i / 6], x, y + 5)
      } else {
        ctx.strokeStyle = '#d7e0ff'
        ctx.beginPath()
        ctx.moveTo(x, y - (i % 3 ? 3 : 6))
        ctx.lineTo(x, y + (i % 3 ? 3 : 6))
        ctx.stroke()
      }
    }
    for (const m of marks) {
      const d = clamp(at(Math.atan2(m.p.x - a.p.x, -(m.p.z - a.p.z))), -1.15, 1.15)
      ctx.globalAlpha = 1
      ctx.fillStyle = m.tone
      const x = cx + (d / 1.15) * span
      ctx.beginPath()
      ctx.moveTo(x - 5, y + 15)
      ctx.lineTo(x + 5, y + 15)
      ctx.lineTo(x, y + 9)
      ctx.fill()
    }
    ctx.restore()
  }

  function draw(view) {
    const {
      camera,
      a,
      result,
      preview,
      ledge,
      hook,
      marks,
      threats,
      style,
      bar,
      gap,
      calm,
      speed,
      dt,
      state,
    } = view
    const w = innerWidth,
      h = innerHeight,
      ratio = Math.min(2, devicePixelRatio || 1)
    const { canvas } = ctx
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, w, h)
    ctx.font = '500 12px "IBM Plex Mono"'
    ctx.textAlign = 'center'
    ctx.shadowBlur = 5
    ctx.shadowColor = '#130929'
    const yaw = api.view.yaw
    compass(w, yaw, marks, a)
    if (preview) mark(camera, preview.point, w, h, { tone: '#80fbff', size: 5 })
    for (const m of marks) {
      const d = m.p.distanceTo(a.p)
      if (d > 24 || m.near)
        mark(camera, m.p, w, h, {
          tone: m.tone,
          size: 9,
          label: (m.label ? m.label + '  ' : '') + Math.round(d) + ' m',
          near: m.near,
          health: m.health,
          edge: m.edge ?? true,
        })
    }
    for (const e of result.foes) {
      if (e.hp <= 0 || e.type === 'core' || e.type === 'missile' || e.point.distanceTo(a.p) > 46) continue
      const p = mark(
        camera,
        e.point.clone().add(new V(0, e.rules.tall ?? 1.45 * (e.rules.scale ?? 1), 0)),
        w,
        h,
        {
          tone: e.flash ? '#ffffff' : '#ff4e54',
          size: 4,
          edge: false,
        }
      )
      if (!p) continue
      const full = e.type === 'heavy' ? 52 : 30
      ctx.fillStyle = '#0a0b1cb0'
      ctx.fillRect(p[0] - full / 2, p[1] - 15, full, 4)
      ctx.fillStyle = e.guard ? '#ffd27a' : '#ff5a64'
      ctx.fillRect(p[0] - full / 2, p[1] - 15, full * clamp(e.hp / e.max, 0, 1), 4)
    }
    // F prompt: the exact edge or opponent the next line would reach.
    const goal = hook?.point ?? ledge?.lip
    if (goal) {
      const q = goal.clone().project(camera)
      if (q.z < 1 && Math.abs(q.x) < 0.95 && Math.abs(q.y) < 0.95) {
        const x = ((q.x + 1) * w) / 2,
          y = ((1 - q.y) * h) / 2
        ctx.save()
        ctx.translate(x, y)
        ctx.strokeStyle = hook ? '#ff5a64' : '#ffffffd0'
        ctx.lineWidth = 1.6
        for (const s of [0, 1, 2, 3]) {
          ctx.rotate(Math.PI / 2)
          ctx.beginPath()
          ctx.moveTo(8, 12)
          ctx.lineTo(12, 12)
          ctx.lineTo(12, 8)
          ctx.stroke()
        }
        ctx.fillStyle = '#ffffff'
        ctx.font = '700 12px "IBM Plex Mono"'
        ctx.fillText('F', 0, 4.5)
        ctx.restore()
      }
    }
    // The suit feels iron moving. Arcs around the reticle say where from.
    for (const { point, urgency } of threats) {
      const d = point.clone().sub(a.p)
      const angle = Math.atan2(d.x, -d.z) - yaw - Math.PI / 2
      ctx.strokeStyle = urgency > 0.72 ? '#ffffff' : '#ffb34d'
      ctx.globalAlpha = 0.35 + 0.65 * urgency
      ctx.lineWidth = 2 + 3 * urgency
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, 74 - urgency * 18, angle - 0.26, angle + 0.26)
      ctx.stroke()
    }
    for (const o of wounds) {
      o.life -= dt
      ctx.strokeStyle = '#ff2a40'
      ctx.globalAlpha = Math.max(0, o.life)
      ctx.lineWidth = 7
      ctx.beginPath()
      const angle = o.angle - yaw - Math.PI / 2
      ctx.arc(w / 2, h / 2, 128, angle - 0.4, angle + 0.4)
      ctx.stroke()
    }
    while (wounds.length && wounds[0].life <= 0) wounds.shift()
    ctx.globalAlpha = 1

    $('reticle').classList.toggle('on', !!result.target)
    text($('hp'), Math.ceil(a.hp))
    $('bar').style.width = a.hp + '%'
    $('bar').classList.toggle('low', a.hp < 35)
    const held = clamp((a.plate ?? PLATE) / PLATE, 0, 1)
    plate.lastChild.firstChild.style.width = held * 100 + '%'
    const mood = a.shattered ? 'broken' : a.guard ? 'up' : ''
    if (plate.className !== mood) plate.className = mood
    text($('speed'), Math.round(speed * 3.6))
    text($('line'), state)
    const pips = a.ground ? a.spare : a.dashes
    const vents = 'DASH ' + '●'.repeat(Math.max(0, pips)) + '○'.repeat(Math.max(0, a.spare - pips))
    if (dash.textContent !== vents) dash.textContent = vents
    $('damage').style.opacity = Math.max(
      a.hit * 2.1,
      a.hp < 35 ? (calm ? 0.24 : 0.22 + 0.16 * Math.sin(performance.now() / 190)) : 0
    )

    flow.classList.toggle('live', style.heat > 0 || style.idle > 0)
    const [badge, sum] = [flow.firstChild, flow.children[1]]
    if (last.rank !== style.rank) {
      badge.firstChild.textContent = last.rank = style.rank
      badge.className = 'rank r' + style.rank
    }
    badge.lastChild.style.transform = 'scaleX(' + style.progress.toFixed(3) + ')'
    if (last.score !== style.score)
      sum.firstChild.textContent = (last.score = style.score).toLocaleString('en-US')
    const chain = style.mult > 1 ? '×' + style.mult : ''
    if (last.chain !== chain) sum.lastChild.textContent = last.chain = chain

    chief.classList.toggle('live', !!bar)
    if (bar) {
      chief.children[0].textContent = bar.name
      chief.children[1].firstChild.style.width = bar.health * 100 + '%'
      chief.children[2].textContent = bar.note
      chief.classList.toggle('friend', !!bar.friend)
    }
    // Racing yourself: seconds ahead of or behind the best run, as they change.
    const racing = Number.isFinite(gap)
    lead.classList.toggle('live', racing)
    if (racing) {
      const tenths = Math.round(gap * 10)
      if (last.gap !== tenths) {
        last.gap = tenths
        lead.firstChild.textContent =
          (tenths > 0 ? '+' : tenths < 0 ? '−' : '±') + (Math.abs(tenths) / 10).toFixed(1) + ' s'
        lead.lastChild.textContent =
          tenths > 0 ? 'behind your ghost' : tenths < 0 ? 'ahead of your ghost' : 'level with your ghost'
        lead.dataset.side = tenths > 0 ? 'behind' : 'ahead'
      }
    }
    tips += dt
    if (tips > 14 && $('tips').textContent) $('tips').textContent = ''
    if (noticeTime > 0 && (noticeTime -= dt) <= 0) $('notice').textContent = ''
    if (cardTime > 0 && (cardTime -= dt) <= 0) card.classList.remove('live')
  }
  const api = {
    view: { yaw: 0, pitch: 0 },
    draw,
    notify(message) {
      $('notice').textContent = message
      noticeTime = 2.4
    },
    award(label, points) {
      const row = document.createElement('li')
      row.innerHTML = '<span></span><b></b>'
      row.firstChild.textContent = label
      row.lastChild.textContent = '+' + points
      const list = flow.lastChild
      list.prepend(row)
      while (list.children.length > 4) list.lastChild.remove()
      setTimeout(() => row.remove(), 2600)
    },
    wound(dir) {
      wounds.push({ angle: Math.atan2(-dir.x, dir.z), life: 1 })
    },
    card(kicker, title, body) {
      card.children[0].textContent = kicker
      card.children[1].textContent = title
      card.children[2].textContent = body
      card.classList.remove('live')
      void card.offsetWidth
      card.classList.add('live')
      cardTime = 4.6
    },
    // The result of the last trial must not cover the start of the next one.
    dismiss() {
      card.classList.remove('live')
      cardTime = 0
    },
    radio(line) {
      radio.classList.toggle('live', !!line)
      if (!line) return
      radio.dataset.who = line.who
      radio.firstChild.textContent = line.who
      radio.lastChild.textContent = line.text
    },
    objective(title, detail) {
      const joined = title + '\n' + detail
      if (last.objective === joined) return
      last.objective = joined
      $('mission').textContent = detail
      $('chapter').textContent = title
    },
    reset() {
      $('notice').textContent = ''
      $('tips').innerHTML = tip
      flow.lastChild.replaceChildren()
      wounds.length = 0
      tips = 0
      api.radio(null)
      card.classList.remove('live')
      for (const k of Object.keys(last)) delete last[k]
    },
  }
  return api
}
