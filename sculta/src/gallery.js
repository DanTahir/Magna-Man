import * as T from 'three'
import { displayCar } from './street.js'
import { poseTitle, walk } from './actors.js'

export function gallery(models, environment, back) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.07, 100)
  scene.environment = environment
  scene.environmentIntensity = 0.64
  const $ = (id) => document.getElementById(id)
  const items = [
    ['LYNX R', '01 / 06     ·     STREET COUPE', displayCar(models, false, 0xfe4106)],
    ['LYNX GT', '02 / 06     ·     SPORT TOURER', displayCar(models, true, 0x22a2bc)],
    ['MAGNA-MAN', '03 / 06     ·     IRON DUST SUIT', models.actor('hero')],
    ['MERCENARY', '04 / 06     ·     INTERDICTION UNIT', models.actor('merc')],
    ['COURIER', '05 / 06     ·     NEW MERIDIAN', models.actor('courier', 0xc51832)],
    ['CIVILIAN', '06 / 06     ·     NEW MERIDIAN', models.actor('local', 0xcb690c)],
  ]
  scene.background = new T.Color(0x0c1321)
  scene.fog = new T.FogExp2(0x101c30, 0.017)
  const stage = new T.Group()
  scene.add(stage)
  const mat = new T.ShaderMaterial({
    uniforms: { foot: { value: new T.Vector2() }, turn: { value: 0 } },
    vertexShader:
      'varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}',
    fragmentShader: `
      varying vec3 pos;
      uniform vec2 foot;
      uniform float turn;
      void main(){
        vec2 p=pos.xz;
        vec2 q=abs(mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p)/foot;
        float shadow=smoothstep(.65,1.35,max(q.x,q.y));
        if(foot.x<1.) shadow=1.-exp(-dot(p,p)*9.);

        vec3 c=vec3(.055,.087,.13)*exp(-.035*dot(p,p));
        c+=vec3(.02,.12,.24)*exp(-.8*abs(p.x-3.));
        c+=vec3(.12,.022,.025)*exp(-.71*abs(p.x+3.));
        c+=.53*vec3(.37,.7,.96)*(1.-smoothstep(.005,.023,abs(length(p)-3.66)));
        c=mix(c*(.03+.97*shadow),vec3(.0036765,.0069954,.0152085),smoothstep(4.,14.,length(p)));
        gl_FragColor=vec4(c,1.);
      }`,
  })
  const floor = new T.Mesh(new T.PlaneGeometry(130, 130).rotateX(-Math.PI / 2), mat)
  scene.add(floor, new T.HemisphereLight(0xd9e7ff, 0x4a405e, 1.2))
  function lamp(color, power, x, y, z) {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
    if (z > 0) {
      light.castShadow = true
      light.shadow.mapSize.set(1536, 1536)
      Object.assign(light.shadow.camera, {
        left: -3.6,
        right: 3.6,
        bottom: -3.6,
        top: 3.6,
        near: 0.25,
        far: 14,
      })
      light.shadow.normalBias = 0.004
      light.shadow.bias = -0.00017
      light.shadow.radius = 2
    }
  }
  for (const [, , obj] of items)
    obj.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true
    })
  lamp(0xfff6ea, 2.6, 2, 5, 1)
  lamp(0x4ce8ff, 3.5, 3, 2, -4)
  lamp(0xff5936, 3.2, -4, 2, -2)
  let index = 0,
    turn,
    zoom,
    idle,
    drag = null
  function select(i) {
    index = (i + items.length) % items.length
    const [name, label, obj] = items[index]
    $('modelName').textContent = name
    $('modelLabel').textContent = label
    stage.clear()
    stage.add(obj)
    turn = index < 2 ? Math.PI + 0.92 : Math.PI - 0.44
    mat.uniforms.foot.value.set(...(index < 2 ? [1.18, 2.59] : [0.44, 0.38]))
    zoom = 1
    idle = 2
  }
  $('prevModel').onclick = () => select(index - 1)
  $('nextModel').onclick = () => select(index + 1)
  $('closeGallery').onclick = back
  const panel = $('gallery')
  panel.onpointerdown = (e) => {
    if (!e.target.closest('button')) drag = e.clientX
  }
  panel.onpointermove = (e) => {
    if (drag === null) return
    turn += (e.clientX - drag) * 0.009
    drag = e.clientX
    idle = 4
  }
  panel.onpointerup = panel.onpointercancel = panel.onpointerleave = () => (drag = null)
  panel.onwheel = (e) => {
    zoom = T.MathUtils.clamp(zoom + e.deltaY * 0.00065, 0.59, 1.38)
  }
  return {
    scene,
    camera,
    open() {
      select(0)
    },
    step(dir) {
      select(index + dir)
    },
    update(t, dt) {
      if (index === 2) {
        const suit = items[index][2]
        poseTitle(suit, t)
        suit.rotation.y = 0
        suit.j.legR.rotation.set(0.07, 0, 0.159)
        suit.j.legL.rotation.set(0.042, 0, -0.159)
        suit.j.shinR.rotation.x = suit.j.shinL.rotation.x = -0.094
        suit.position.y = -0.011
      }
      if (index >= 3) walk(items[index][2], t, 0.04)
      idle -= dt
      if (idle <= 0 && drag === null) turn += dt * 0.14
      stage.rotation.y = turn
      mat.uniforms.turn.value = turn
      camera.aspect = innerWidth / innerHeight
      const car = index < 2
      const d = (car ? 6.52 : 4.03) * zoom * Math.max(1, (car ? 1.63 : 0.87) / camera.aspect)
      const h = car ? 0.68 : 1
      camera.position.set(0, h + d * (car ? 0.205 : 0.063), d)
      camera.lookAt(0, h, 0)
      camera.updateProjectionMatrix()
    },
  }
}
