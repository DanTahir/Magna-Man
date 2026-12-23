import * as T from 'three'
import { levels } from './levels.js'

// Each row in these menus corresponds to a particular interior on the glass.
const names = [
  ['AKARI', 'NOODLE BAR', '#ff6449'],
  ['BENTO 24', 'MINI MART', '#81ff94'],
  ['TRACKSIDE', 'ACTIVE WEAR', '#ffa740'],
  ['KOGANE', 'LOUNGE', '#ffd985'],
  ['RED BOWL', 'RAMEN', '#ff3d33'],
  ['NIGHT OWL', 'LATE MARKET', '#7cffee'],
  ['OVERDRIVE', 'ARCADE', '#fe59d5'],
  ['WAVEFORM', 'AUDIO', '#ffae59'],
  ['KESTREL', 'DRONE LAB', '#9defff'],
  ['OUTER', 'TECHWEAR', '#ff681c'],
  ['SIDE B', 'RECORDS', '#b791ff'],
  ['OPTIC', 'VIRTUAL REALITY', '#22ceff'],
  ['HANAMI', 'FLOWERS', '#ffa7c3'],
  ['MIEL', 'PÂTISSERIE', '#ffdda5'],
  ['SENCHA', 'TEA ROOM', '#93f9cd'],
  ['SOLIS', 'EYEWEAR', '#ffba9d'],
  ['CHAPTER', 'BOOKS', '#b3faff'],
  ['TSUKI', 'COFFEE', '#ffe7b5'],
]
export const rowCount = 27

export function signs() {
  const a = document.createElement('canvas')
  a.width = 1024
  a.height = 128 * rowCount
  const ctx = a.getContext('2d')
  function label(t, x, y, style, w) {
    ctx.font = style
    ctx.textBaseline = 'middle'
    ctx.fillText(t, x, y, w)
  }
  function stripe(x, y, w, h) {
    ctx.fillRect(x, y, w, h)
  }
  for (const [i, [name, tag, color]] of names.entries()) {
    ctx.save()
    ctx.translate(0, i * 128)
    const tier = Math.floor(i / 6)
    ctx.fillStyle = ['#250f12', '#061126', '#09201e'][tier]
    stripe(0, 0, 1024, 128)
    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineWidth = 5
    ctx.save()
    ctx.translate(78, 64)
    if (tier === 0) {
      ctx.beginPath()
      ctx.arc(0, 0, 43, 0, 2 * Math.PI)
      ctx.stroke()
      for (let n = 0; n < 3; n++) {
        ctx.rotate((Math.PI * 2) / 3)
        stripe(-7, 0, 14, 32)
      }
    } else if (tier === 1) {
      ctx.transform(1, 0, -0.32, 1, 0, 0)
      for (let n = 0; n < 4; n++) stripe(n * 22 - 40, -33 + n * 5, 14, 66 - n * 10)
      for (let n = 0; n < 10; n++) stripe(730 + n * 24, 109, 18, 4)
    } else {
      for (let n = 0; n < 6; n++) {
        ctx.rotate(Math.PI / 3)
        ctx.beginPath()
        ctx.ellipse(0, 21, 10, 20, 0, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    ctx.restore()
    ctx.shadowColor = color
    ctx.shadowBlur = 9
    ctx.letterSpacing = tier === 2 ? '9px' : '3px'
    label(name, 151, 68, ['bold 81px Arial', 'italic 900 85px Arial', '76px Georgia'][tier], 536)
    ctx.shadowBlur = 0
    ctx.letterSpacing = '3px'
    ctx.textAlign = 'center'
    label(tag, 862, 66, 'bold 29px Arial', 275)
    if (tier !== 1) {
      stripe(740, 27, 247, 2)
      stripe(740, 100, 247, 2)
    }
    ctx.restore()
  }
  for (const [i, { name, tint }] of levels.entries()) {
    for (const lift of [false, true]) {
      ctx.save()
      ctx.translate(0, (18 + 3 * Number(lift) + i) * 128)
      ctx.fillStyle = '#07141e'
      stripe(0, 0, 1024, 128)
      ctx.fillStyle = tint
      stripe(0, 0, 188, 128)
      ctx.fillStyle = '#07141e'
      label('0' + (i + 1), 39, 68, '900 96px Arial', 110)
      ctx.fillStyle = tint
      if (lift) {
        label('LIFT', 242, 68, 'bold 98px Arial', 450)
        for (let k = 0; k < 2; k++) {
          ctx.save()
          ctx.translate(750 + k * 144, 64)
          ctx.scale(1, k ? -1 : 1)
          ctx.strokeStyle = tint
          ctx.lineWidth = 17
          ctx.beginPath()
          ctx.moveTo(-44, 19)
          ctx.lineTo(0, -23)
          ctx.lineTo(44, 19)
          ctx.stroke()
          ctx.restore()
        }
      } else {
        ctx.letterSpacing = '5px'
        label(name.toUpperCase(), 238, 67, 'bold 83px Arial', 737)
      }
      ctx.restore()
    }
  }
  // Gate headers read across the street and from the opposite end of a tunnel.
  for (const [i, { tint, name }] of levels.entries()) {
    ctx.save()
    ctx.translate(0, (24 + i) * 128)
    ctx.fillStyle = '#04121a'
    stripe(0, 0, 1024, 128)
    ctx.fillStyle = tint
    ctx.textAlign = 'center'
    ctx.letterSpacing = '5px'
    label(name.toUpperCase(), 512, 67, 'bold 73px Arial', 635)
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.translate(512 + side * 400, 62)
      ctx.strokeStyle = tint
      ctx.lineWidth = 13
      for (const d of [-25, 18]) {
        ctx.beginPath()
        ctx.moveTo(-48, d + 20)
        ctx.lineTo(0, d - 13)
        ctx.lineTo(48, d + 20)
        ctx.stroke()
      }
      ctx.restore()
    }
    ctx.restore()
  }
  const tex = new T.CanvasTexture(a)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}
