// One street is water. Bridges carry the cross streets, and the channel floor
// sits a metre down so the suit wades instead of walking on the surface.
export const canal = { z: 104, half: 4.8, floor: -1.05, bridge: 9.4 }
export function groundAt(x, z) {
  if (Math.abs(z - canal.z) > canal.half || Math.abs(x) > 338) return 0
  const cross = Math.abs(((((x + 26) % 52) + 52) % 52) - 26)
  return cross < canal.bridge ? 0 : canal.floor
}
