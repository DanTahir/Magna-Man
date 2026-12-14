// Run with Node to print a Sculta-Pipe scene. Coordinates below are cm, +Y faces forward.
const materials = {
  carbon: ['151726', 0.32],
  steel: ['323747', 0.55],
  edge: ['66738c', 0.62],
  lacquer: ['e51434', 0.34],
  blood: ['850c28', 0.44],
  rubber: ['080918', 0.1],
  led: ['ff2143', 0.1, 'ff0820'],
  ice: ['edffff', 0, 'beffff'],
  orange: ['ffa634', 0.18, 'ff6005'],
  ink: ['1c2336', 0.2],
  armor: ['555c76', 0.4],
  denim: ['314161', 0.16],
  coat: ['34babb', 0.1],
  skin: ['cf865b', 0.04],
  glass: ['152744', 0.55],
  paint: ['4153b4', 0.52],
  lamp: ['51eeff', 0.15, '30ddff'],
}
const fmt = (n) => +n.toFixed(5)
const pt = (a) => '(' + a.map((n) => fmt(n / 100)).join(',') + ')'
const rgb = (code) =>
  '(' +
  code
    .match(/../g)
    .map((c) => fmt(parseInt(c, 16) / 255))
    .join(',') +
  ')'
let count = 0,
  root = 'hero',
  bone = 'body'
function part(m, expr, smooth = 0) {
  const [color, metal, glow] = materials[m]
  console.log(
    'p' +
      ++count +
      ' = ' +
      expr +
      (smooth ? ' | smooth(angle=' + smooth + ')' : '') +
      ' | mat("' +
      m +
      '",color=' +
      rgb(color) +
      ',metallic=' +
      metal +
      ',roughness=0.36' +
      (glow ? ',emissive=' + rgb(glow) : '') +
      ') | group("' +
      root +
      '/' +
      root +
      '_' +
      bone +
      '")'
  )
}
function oval(m, x, y, z, w, d, h, tilt = 0, n = 16) {
  part(
    m,
    'sphere(0.01,segs=' +
      n +
      ') | scale(' +
      [w, d, h].join(',') +
      ') | rot(0,' +
      tilt +
      ',0) | move' +
      pt([x, y, z]),
    65
  )
}
function box(m, x, y, z, w, d, h, tilt = 0) {
  part(m, 'box' + pt([w, d, h]) + ' | rot(0,' + tilt + ',0) | move' + pt([x, y, z]))
}
function band(m, x, y, z, w, d, h, n = 16) {
  part(
    m,
    'cyl(0.01,' +
      fmt(h / 100) +
      ',segs=' +
      n +
      ') | scale(' +
      [w, d, 1].join(',') +
      ') | move' +
      pt([x, y, z]),
    32
  )
}
function shell(m, rings, n = 16) {
  const sections = rings.map(([z, w, d, x = 0, y = 0, power = 1]) => {
    const f = (t) => Math.sign(t) * Math.pow(Math.abs(t), power)
    return (
      '(' +
      fmt(z / 100) +
      ',[' +
      Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n
        return pt([x + w * f(Math.cos(a)), y + d * f(Math.sin(a))])
      }).join(',') +
      '])'
    )
  })
  part(m, 'loft([' + sections.join(',') + '])', 54)
}
function plate(m, y, depth, points, side = 1, angle = 0, x = 0, z = 0) {
  const poly = points.map(([a, b]) => pt([side * a, b]))
  part(
    m,
    'extrude2d([' +
      poly.join(',') +
      '],' +
      fmt(-depth / 200) +
      ',' +
      fmt(depth / 200) +
      ') | rot(90,0,0) | rot(0,0,' +
      angle +
      ') | move' +
      pt([x, y, z])
  )
}
const both = (f) => {
  for (const s of [-1, 1]) f(s, s < 0 ? 'L' : 'R')
}
// Anatomical undersuit, waist lamellae, collar and articulated chest.
shell('carbon', [
  [91, 13, 10],
  [99, 18, 12],
  [108, 15, 10],
  [118, 15, 10],
  [133, 21, 13],
  [146, 25, 14, 0, 0, 0.8],
  [154, 24, 11],
  [161, 11, 9],
])
oval('rubber', 0, 0, 97, 18.5, 12.5, 11)
band('steel', 0, 0, 103, 17.9, 12, 4)
for (let i = 0; i < 4; i++) {
  const z = 106 + i * 6,
    w = 15.4 + Math.abs(i - 1) * 1.25
  shell(
    i % 2 ? 'carbon' : 'steel',
    [
      [z - 1, w - 2, 10.6],
      [z + 3, w, 11.9],
      [z + 6, w - 0.6, 10.7],
    ],
    12
  )
  both((s) =>
    plate(
      'rubber',
      11.15,
      1.2,
      [
        [0, z - 1],
        [12, z + 3],
        [11, z + 4],
        [0, z + 1],
      ],
      s
    )
  )
}
band('rubber', 0, 0, 161, 9, 9, 14)
for (let i = 0; i < 3; i++) band('steel', 0, 0, 161 + i * 2.2, 9.5, 9.2, 1)
shell('steel', [
  [128, 17, 11],
  [137, 21, 14],
  [145, 24, 14.8, 0, 0, 0.74],
  [152, 24, 13],
  [157, 16, 10],
  [160, 11, 9],
])
shell('lacquer', [
  [150, 21, 11],
  [154, 25, 12.5],
  [159, 16, 11],
  [162, 11, 10],
])
band('blood', 0, 0, 162, 11, 9.9, 2)
both((s, l) => {
  oval('carbon', 11 * s, 10.6, 143, 12.6, 5.3, 9, -8 * s)
  oval('carbon', 10 * s, -10.9, 143, 12.5, 5.2, 11, 20 * s)
  for (const v of [-1, 1]) {
    // Red yoke wraps the chest. Two parallel poles form the M on both sides.
    plate(
      'blood',
      v * 13.85,
      3.5,
      [
        [0, 135],
        [23, 152],
        [22, 155],
        [15, 156],
        [0, 146],
      ],
      s
    )
    plate(
      'lacquer',
      v * 15.5,
      2.5,
      [
        [0, 137],
        [24, 153],
        [22, 156],
        [16, 155],
        [0, 146],
      ],
      s
    )
    plate(
      'lacquer',
      v * 16,
      2,
      [
        [2.3, 136],
        [13, 144],
        [12, 136],
        [3, 129],
      ],
      s
    )
    plate(
      'led',
      v * 17.1,
      0.6,
      [
        [0, 139],
        [15, 150],
        [14, 148],
        [0, 137.6],
      ],
      s
    )
    plate(
      'ice',
      v * 17.1,
      0.55,
      [
        [3, 129],
        [6.5, 131.7],
        [6.5, 134],
        [3, 131.6],
      ],
      s
    )
  }
  for (let i = 0; i < 4; i++)
    oval(i === 3 ? 'lacquer' : 'blood', s * (15.4 + i * 1.4), 0, 111 + i * 6, 2.3, 8, 5, 15 * s)
  box('lacquer', s * 13, 8, 103, 6, 7, 4)
  box('edge', s * 13, -8, 103, 6, 6, 4)
})
plate('rubber', 12.3, 2, [
  [-6, 105],
  [6, 105],
  [4, 100],
  [-4, 100],
])
box('led', 0, 13.5, 103, 6, 1, 1)
bone = 'head'
// Faceted sealed face, swept visor and twin temple discs.
shell(
  'rubber',
  [
    [164, 6, 7, 0, 2],
    [167, 9, 10, 0, 1],
    [175, 11.9, 12.7],
    [185, 11, 11],
    [190, 7, 7],
  ],
  20
)
shell(
  'lacquer',
  [
    [174, 11, 11.6],
    [179, 12.4, 13.4, 0, 0, 0.85],
    [184, 12, 12.8],
    [189, 9.5, 10.2],
    [192, 5.3, 5.8],
    [192.8, 1, 1],
  ],
  24
)
shell('carbon', [
  [164, 4, 4, 0, 8, 0.7],
  [167, 7.2, 7.2, 0, 5.4, 0.72],
  [175, 10.9, 9.8, 0, 3, 0.8],
  [180, 11.9, 10, 0, 2],
])
both((s) => {
  // Panels turn around the front of the helmet.
  const facet = (m, d, poly, y = 13) => plate(m, y, d, poly, s, -s * 26, 0, 0)
  facet(
    'rubber',
    2.8,
    [
      [0, 173],
      [9, 174],
      [13, 180.5],
      [8.5, 181],
      [0, 178],
    ],
    13.3
  )
  facet(
    'lacquer',
    2,
    [
      [0, 178.6],
      [12, 182],
      [11, 184],
      [5, 184.5],
      [0, 183],
    ],
    13
  )
  facet(
    'led',
    1,
    [
      [0, 174.6],
      [8.7, 176],
      [12.5, 180.1],
      [0, 177.4],
    ],
    14.8
  )
  facet(
    'ice',
    0.85,
    [
      [0, 175.2],
      [8.3, 176.55],
      [11.8, 179.55],
      [0, 177.05],
    ],
    15.32
  )
  facet(
    'blood',
    1.5,
    [
      [3, 165],
      [9.6, 170],
      [12.6, 177],
      [9, 174.6],
      [6.8, 170.6],
    ],
    12.45
  )
  facet(
    'steel',
    1,
    [
      [0, 165],
      [4.8, 167.3],
      [6, 172.6],
      [0, 174],
    ],
    13.15
  )
  for (let i = 0; i < 3; i++)
    facet(
      'rubber',
      0.45,
      [
        [1, 167 + i * 1.6],
        [4.8, 168.7 + i * 1.6],
        [4.8, 169.35 + i * 1.6],
        [1, 167.6 + i * 1.6],
      ],
      13.75
    )
  oval('blood', s * 11, 0, 175.5, 1.8, 6.7, 7)
  oval('steel', s * 12, 0, 175.5, 1.5, 4.2, 4.6)
  oval('led', s * 13, 0, 175.5, 1, 2.7, 2.9)
  oval('carbon', s * 13.4, 0, 175.5, 0.85, 1.9, 2)
})
both((s, l) => {
  bone = 'arm' + l
  const a = 29 * s
  oval('rubber', a, 0, 146, 9, 9.6, 10)
  shell(
    'carbon',
    [
      [115, 5.4, 5.3, a],
      [123, 7.6, 8, a],
      [134, 8.5, 9.4, a],
      [147, 8.4, 9, a],
    ],
    16
  )
  oval('blood', a, 0, 146, 10.1, 11.1, 11)
  shell('lacquer', [
    [141, 9.9, 11.3, a],
    [147, 10.8, 12, a],
    [153, 9.6, 10.5, a],
    [157, 6, 6, a],
    [158, 2, 2, a],
  ])
  band('rubber', a, 0, 138, 9.2, 10.5, 2)
  band('lacquer', a, 0, 134, 8.7, 9.8, 2)
  oval('steel', a + 6.9 * s, 0, 126, 2, 6, 8)
  oval('rubber', a, 0, 115, 6.2, 6.8, 7.2)
  bone = 'fore' + l
  shell('lacquer', [
    [84, 5, 5.3, a],
    [95, 6.3, 7.6, a],
    [105, 7.7, 8, a],
    [112, 6, 6.6, a],
  ])
  shell('carbon', [
    [86, 5.8, 6.4, a],
    [97, 7.4, 8.4, a],
    [103, 7.6, 8.8, a],
    [107, 7.1, 8.3, a],
  ])
  for (const [z, r, m] of [
    [86, 6.4, 'edge'],
    [88, 6.5, 'led'],
    [102, 7.9, 'blood'],
    [105, 7.8, 'steel'],
  ])
    band(m, a, 0, z, r, r + 0.6, 1.8)
  box('blood', a + 6 * s, 0, 96, 3.1, 7.9, 16)
  box('led', a + 7.8 * s, 0, 96, 1, 2.2, 11)
  box('steel', a, 6.4, 93, 7, 5, 14)
  box('ice', a, 9, 91, 4.5, 1, 2)
  oval('rubber', a, 0.8, 79.7, 5.2, 6.4, 8.8)
  for (let i = 0; i < 4; i++) oval('steel', a + s * 2.7, 5 - i * 2.8, 76.7, 3.3, 1.67, 4.9)
  oval('lacquer', a - s * 2.9, 5.2, 80, 2.7, 2.8, 5, -s * 25)
  bone = 'leg' + l
  const k = 10 * s
  shell('carbon', [
    [52, 6.2, 6, k],
    [64, 8, 9, k],
    [79, 10, 11, k],
    [89, 10, 10, k],
    [98, 7, 7, k],
  ])
  oval('steel', k, 6, 77, 8, 6.3, 17)
  oval('blood', k + 8 * s, 0, 79, 3.5, 7, 17, 5 * s)
  oval('lacquer', k + 10 * s, 0, 81, 2, 5, 13, 5 * s)
  band('rubber', k, 0, 66, 9.4, 10.8, 3)
  oval('rubber', k, 0, 52, 7.2, 7.7, 8)
  bone = 'shin' + l
  shell('carbon', [
    [8, 5, 6, k],
    [20, 5.6, 6.2, k],
    [36, 7.9, 9.5, k, -1],
    [45, 7.4, 7, k],
    [52, 6.2, 6, k],
  ])
  oval('blood', k, 6, 51, 7.4, 5, 9)
  oval('lacquer', k, 8, 51, 6, 4, 7.8)
  oval('steel', k, 5.4, 31, 5.8, 3.5, 16)
  box('lacquer', k, 9, 30, 2.5, 1, 23)
  band('lacquer', k, 0, 15, 6, 7.1, 3)
  shell('rubber', [
    [0.5, 6.8, 14, k, 5, 0.53],
    [3, 7.1, 14.5, k, 5, 0.62],
    [7, 7, 14, k, 5, 0.73],
    [12, 5.8, 8, k, 0],
    [17, 5, 6, k],
  ])
  oval('blood', k, 12, 6, 6.8, 8, 4)
})
bone = 'sword'
box('steel', 29, 1, 78, 3.6, 38, 3.6)
box('lacquer', 29, 18, 78, 5, 6, 21)
plate(
  'edge',
  0,
  2,
  [
    [14, -6],
    [117, -5],
    [143, 5],
    [28, 6],
    [14, 4],
  ],
  1,
  90,
  29,
  78
)
plate(
  'led',
  0,
  2.5,
  [
    [21, -5],
    [117, -5],
    [143, 5],
    [113, -2],
    [21, -2],
  ],
  1,
  90,
  29,
  78
)

// Low-poly articulated street cast and transit.
for (root of ['merc', 'local']) {
  const suit = root === 'merc',
    m = suit ? 'armor' : 'coat'
  bone = 'body'
  shell(
    m,
    [
      [82, 18, 12],
      [100, 16, 11],
      [127, 22, 13],
      [139, 24, 12],
      [145, 10, 8],
    ],
    9
  )
  band('ink', 0, 0, 92, 18, 13, 9, 10)
  oval(suit ? 'ink' : 'skin', 0, 0, 158, 11, 12, 14, 0, 10)
  oval(suit ? 'armor' : 'rubber', 0, -1, 165, 12.2, 13, 10, 0, 10)
  if (suit) {
    box('ink', 0, 10, 158, 22, 8, 9)
    box('orange', 0, 14.5, 158, 20, 2, 3)
    box('ink', 0, 11, 125, 37, 10, 28)
    box('orange', 0, 17, 133, 18, 2, 3)
    box('ink', 0, -13, 124, 29, 12, 36)
    box('orange', 0, -20, 128, 5, 2, 15)
    box('steel', 14, 37, 124, 11, 51, 11)
    box('orange', 14, 63, 124, 6, 2, 6)
  } else {
    band('denim', 0, 0, 144, 16, 14, 9, 10)
    box('ink', 0, -13, 116, 28, 14, 34)
    box('ink', 0, 10, 158, 21, 4, 5)
    box('lamp', 0, 12.4, 158, 16, 1.2, 1)
    box('blood', 0, 10.5, 151, 6, 1.6, 0.8)
    box('edge', 0, -20, 119, 18, 1.3, 2)
  }
  both((s, l) => {
    if (suit) {
      bone = 'body'
      oval('ink', s * 24, 13, 126, 9.5, 21, 9.5, 0, 8)
      oval('armor', s * 24, 1, 136, 10.5, 12, 10, 0, 8)
      box('orange', s * 34, 1, 136, 2, 11, 4)
    } else {
      bone = 'arm' + l
      oval(m, 24 * s, 0, 115, 6.7, 7.2, 27, 0, 8)
      oval('skin', 24 * s, 0, 86, 5.5, 6, 8, 0, 8)
    }
    bone = 'leg' + l
    shell(
      suit ? 'ink' : 'denim',
      [
        [6, 5, 6, 10 * s],
        [41, 7.1, 7.6, 10 * s],
        [73, 8.5, 9, 10 * s],
        [92, 8.4, 9, 10 * s],
      ],
      8
    )
    if (suit) box('armor', 10 * s, 7, 43, 13, 8, 19)
    box('rubber', 10 * s, 4, 5, 13, 25, 10)
  })
}
root = 'taxi'
bone = 'chassis'
shell(
  'ink',
  [
    [17, 94, 215, 0, 0, 0.32],
    [41, 103, 232, 0, 0, 0.35],
    [58, 102, 229, 0, 0, 0.36],
  ],
  16
)
shell(
  'paint',
  [
    [48, 102, 230, 0, 0, 0.36],
    [69, 104, 226, 0, 0, 0.4],
    [84, 93, 206, 0, 0, 0.44],
  ],
  16
)
shell(
  'glass',
  [
    [82, 92, 167, 0, -13, 0.4],
    [122, 77, 98, 0, -27, 0.48],
    [129, 72, 82, 0, -32, 0.5],
  ],
  16
)
box('paint', 0, -33, 129, 137, 163, 6)
box('led', 0, -228, 62, 165, 5, 9)
box('rubber', 0, 227, 55, 180, 6, 19)
both((s) => {
  box('lamp', s * 57, 232, 63, 54, 6, 8)
  box('edge', s * 102, 0, 31, 4, 190, 6)
  box('ink', s * 84, -45, 101, 6, 9, 40, -s * 18)
  for (const j of [-1, 1]) {
    oval('rubber', s * 95, 145 * j, 34, 16, 36, 34, 0, 12)
    oval('edge', s * 106, 145 * j, 34, 6, 23, 23, 0, 12)
    oval('ink', s * 109, 145 * j, 34, 5, 17, 17, 0, 12)
  }
})
root = 'rail'
box('armor', 0, 0, 172, 358, 1730, 317)
box('glass', 0, 0, 199, 365, 1740, 140)
box('lamp', 0, 0, 126, 369, 1744, 6)
box('blood', 0, 0, 90, 366, 1743, 41)
for (let i = -4; i <= 4; i++) box('armor', 0, i * 175, 197, 372, 20, 145)
box('ink', 0, 0, 339, 304, 1640, 37)
root = 'spire'
bone = 'crown'
band('ink', 0, 0, 100, 420, 420, 200, 8)
band('armor', 0, 0, 310, 291, 291, 300, 8)
band('lamp', 0, 0, 380, 300, 300, 16, 8)
part('edge', 'cone(1.64,0.27,15) | move(0,0,12)')
band('armor', 0, 0, 1900, 39, 39, 1300, 8)
for (const h of [1240, 1680, 2050, 2510]) band('led', 0, 0, h, 50, 50, 72, 10)
