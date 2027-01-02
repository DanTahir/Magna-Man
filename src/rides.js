// Every vehicle in the streets: how big it is, where its wheels turn and which
// boxes make it solid. Nothing in here draws. Lengths run forward from the middle.
const sports = { length: 4.86, width: 2.14, wheel: 0.38, track: 0.884, axles: [1.465, -1.465], lamp: 0.624 }
export const rides = [
  {
    name: 'Apex',
    ...sports,
    share: 0.26,
    // Each box: from, to, width and height. The first is the body, the second the cabin.
    boxes: [
      [-2.39, 2.39, 2.08, 0.88],
      [-1.62, 0.76, 1.62, 1.2],
    ],
  },
  {
    name: 'Nova',
    ...sports,
    share: 0.24,
    boxes: [
      [-2.39, 2.39, 2.08, 0.88],
      [-1.62, 0.76, 1.62, 1.36],
    ],
  },
  {
    name: 'Lumen',
    length: 3.58,
    width: 1.84,
    wheel: 0.33,
    track: 0.74,
    axles: [1.13, -1.13],
    lamp: 0.52,
    share: 0.18,
    boxes: [
      [-1.68, 1.68, 1.76, 0.86],
      [-1.3, 0.92, 1.4, 1.58],
    ],
  },
  {
    name: 'Vanta',
    length: 5,
    width: 2.14,
    wheel: 0.38,
    track: 0.86,
    axles: [1.5, -1.5],
    lamp: 0.68,
    share: 0.14,
    boxes: [
      [-2.42, 2.44, 2.04, 0.92],
      [-1.5, 0.62, 1.4, 1.38],
    ],
  },
  {
    name: 'Porter',
    length: 5.7,
    width: 2.22,
    wheel: 0.39,
    track: 0.93,
    axles: [1.78, -1.72],
    lamp: 0.66,
    share: 0.1,
    boxes: [
      [-2.74, 2.74, 2.12, 1.12],
      [-2.72, 1.06, 1.96, 2.18],
    ],
  },
  {
    name: 'Goliath',
    length: 7.8,
    width: 2.28,
    wheel: 0.47,
    track: 0.94,
    axles: [2.8, -1.52, -2.76],
    lamp: 0.78,
    share: 0.08,
    // Heavy traffic keeps to the outer lanes.
    slow: true,
    boxes: [
      [-3.8, 3.78, 2.2, 1.44],
      [-3.78, 2.96, 2.12, 2.71],
    ],
  },
].map((ride, index) => ({
  ...ride,
  index,
  half: ride.length / 2,
  // The body follows the lane at its first and last axle.
  front: ride.axles[0],
  rear: ride.axles.at(-1),
  roof: ride.boxes[1][3],
}))

// Which vehicle takes a place in the flow, for a draw between 0 and 1.
export function pick(draw, room = Infinity, outer = true) {
  const list = rides.filter((ride) => ride.roof < room && (outer || !ride.slow))
  let left = draw * list.reduce((sum, ride) => sum + ride.share, 0)
  return list.find((ride) => (left -= ride.share) < 0) ?? list[0]
}
