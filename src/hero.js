import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'

// SkeletonUtils preserves separate animation state for the title, showroom
// and in-game suit, while sharing the mesh data and material textures.
export async function loadHero() {
  const { scene } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'models/hero.glb')
  scene.traverse((node) => {
    if (!node.isMesh) return
    node.frustumCulled = false
    node.castShadow = node.receiveShadow = true
    const { material } = node
    for (const map of [material.map, material.normalMap, material.roughnessMap]) {
      if (map) map.anisotropy = 4
    }
  })
  return () => {
    const hero = clone(scene)
    const j = {}
    hero.traverse((node) => {
      if (node.isBone) j[node.name] = node
    })
    const sword = hero.getObjectByName('Ironblade')
    sword.position.set(0, -0.39, 0)
    j.foreR.add(sword)
    j.sword = sword
    j.sword.visible = false
    hero.j = j
    return hero
  }
}
