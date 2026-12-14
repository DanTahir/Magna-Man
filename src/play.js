import * as T from 'three'
import {STEP,newPlayer,clamp,advance,ray,forward,right,anchor} from './motion.js'
import {poseHero,wrist} from './actors.js'
import {dust,filament} from './effects.js'
import {combat} from './fight.js'

const $=id=>document.getElementById(id)
const V=T.Vector3
const ctx=$('markers').getContext('2d')
const tip=$('tips').innerHTML

function markers(camera,a,result,preview){
  const w=innerWidth,h=innerHeight
  if(ctx.canvas.width!==w||ctx.canvas.height!==h){
    ctx.canvas.width=w;ctx.canvas.height=h
  }
  ctx.clearRect(0,0,w,h)
  ctx.lineWidth=2
  ctx.font='500 12px "IBM Plex Mono"'
  ctx.textAlign='center'
  ctx.shadowBlur=5;ctx.shadowColor='#130929'
  function badge(p,tint,size,offscreen=false,label=''){
    const ndc=p.clone().project(camera)
    if(ndc.z>1){ndc.x*=-1;ndc.y*=-1}
    const off=ndc.z>1||Math.abs(ndc.x)>.93||Math.abs(ndc.y)>.78
    if(off&&!offscreen)return
    const x=clamp((ndc.x+1)*w/2,41,w-41), y=clamp((1-ndc.y)*h/2,118,h-100)
    ctx.save();ctx.translate(x,y);ctx.strokeStyle=tint
    ctx.beginPath()
    if(off){
      ctx.save();ctx.rotate(Math.atan2(-ndc.y,ndc.x))
      ctx.moveTo(-4,-8);ctx.lineTo(6,0);ctx.lineTo(-4,8);ctx.restore()
    }else{
      ctx.moveTo(0,-size);ctx.lineTo(size,0);ctx.lineTo(0,size);ctx.lineTo(-size,0);ctx.closePath()
    }
    ctx.stroke()
    if(label){
      ctx.fillStyle='#0c0c22c9';ctx.fillRect(-26,12,52,19)
      ctx.fillStyle='#fafaff';ctx.fillText(label,0,26)
    }
    ctx.restore()
  }
  if(preview)badge(preview.point,'#80fbff',5)
  result.sites.forEach((site,i)=>{
    if(!result.teams[i])return
    const p=new V(...site);p.y+=3.2
    const d=p.distanceTo(a.p)
    if(d>27)badge(p,'#ff4358',9,true,Math.round(d)+' m')
  })
  for(const e of result.foes){
    if(e.hp<=0||e.point.distanceTo(a.p)>34)continue
    const point=e.point.clone().add(new V(0,1.41,0))
    badge(point,e.flash?'white':'#ff4e54',5)
  }
  const rush=clamp((a.v.length()-25)/22,0,1)
  if(rush>.1){
    ctx.shadowBlur=0;ctx.lineWidth=1;ctx.strokeStyle='rgba(187,217,255,'+rush*.34+')'
    ctx.beginPath()
    for(let i=0;i<54;i++){
      const t=i*2.4, u=.42+((performance.now()*.0008+i*.79)%1)*.28
      const x=Math.cos(t)*w,y=Math.sin(t)*h
      ctx.moveTo(w*.5+x*u,h*.5+y*u)
      ctx.lineTo(w*.5+x*(u+.085),h*.5+y*(u+.085))
    }
    ctx.stroke()
  }
}

export function game(world,camera,city,models,audio,end){
  const scene=new T.Group()
  world.add(scene)
  scene.visible=false
  const hero=models.actor('hero')
  scene.add(hero)
  const shadow=new T.Mesh(new T.CircleGeometry(.72,24),new T.MeshBasicMaterial({
    color:0x03051a,transparent:true,opacity:.55,depthWrite:false}))
  shadow.rotation.x=-Math.PI/2
  scene.add(shadow)
  const fx=dust(scene,1300),cord=filament(scene)
  const fight=combat(scene,models,city.boxes,fx,audio.sound,notify)
  let a,elapsed,acc,notice,done,zoom,bank
  const keys={}
  function notify(text){
    $('notice').textContent=text
    notice=2.2
  }
  function reset(){
    scene.visible=true
    a=newPlayer()
    Object.assign(keys,{x:0,z:0,pitch:-.18,yaw:0,fire:false,swing:false,jump:false,dive:false,blade:false})
    elapsed=acc=notice=bank=0;done=false;zoom=65
    $('notice').textContent=''
    $('tips').innerHTML=tip
    hero.rotation.set(0,0,0)
    fight.reset()
  }
  function chase(dt){
    const {yaw,pitch}=keys
    const f=forward(yaw).multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
    const origin=a.p.clone().add(new V(0,.61-a.land*.23,0))
    const speed=a.v.length()
    const dist=4.4+speed*.038
    const offset=f.clone().multiplyScalar(-dist).addScaledVector(right(yaw),.64)
    const wall=ray(city.boxes,origin,offset.clone().normalize(),offset.length(),.21)
    if(wall)offset.setLength(Math.max(.12,wall.dist-.03))
    camera.position.copy(origin).add(offset)
    camera.position.y=Math.max(.38,camera.position.y)
    if(a.hit)camera.position.y+=Math.sin(elapsed*94)*a.hit*.14
    bank=T.MathUtils.damp(bank,clamp(a.v.dot(right(yaw))*.0034,-.065,.065),5,dt)
    camera.rotation.set(pitch,-yaw,bank,'YXZ')
    hero.visible=camera.position.distanceTo(a.p)>.92
    zoom=T.MathUtils.damp(zoom,64+clamp((speed-8)*.39,0,17),4.5,dt)
    camera.fov=zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  function tick(dt){
    elapsed+=dt;acc+=dt
    const before=a.land
    while(acc>=STEP){advance(a,keys,city.boxes,STEP,audio.sound);acc-=STEP}
    if(a.land>before+.1){
      audio.sound('land')
      fx.burst(a.p.clone().add(new V(0,-.91,0)),0xd6c0ba,46,5,.41)
    }
    chase(dt)
    poseHero(hero,a,keys,elapsed,dt)
    const from=wrist(hero,a.hand)
    cord(from,a.rope,elapsed)
    if(a.rope)fx.burst(from,0xff2346,3,1.8,.24)
    if(!a.ground&&a.v.length()>23)fx.burst(a.p,0xf32645,3,1,.25)
    const result=fight.update(a,keys,hero,camera,dt,elapsed)
    fx.tick(dt)
    const below=ray(city.boxes,a.p,new V(0,-1,0),16)
    const floor=below?.point.y||0
    shadow.position.set(a.p.x,floor+.035,a.p.z)
    shadow.material.opacity=clamp(.61-(a.p.y-floor)*.046,0,.6)
    audio.wind(a.v.length())
    const preview=a.rope?null:anchor(city.boxes,a.p,keys.yaw,keys.pitch,-a.hand)
    markers(camera,a,result,preview)
    $('reticle').classList.toggle('on',!!result.target)
    $('hp').textContent=Math.ceil(a.hp)
    $('bar').style.width=a.hp+'%'
    $('speed').textContent=Math.round(a.v.length()*3.6)
    $('mission').textContent=result.finished?'Free roam':'Mercenary teams  '+result.teams.filter(n=>!n).length+' / 3'
    $('line').textContent=a.rope?'LINKED':a.wall?'WALL RUN':preview?'IN RANGE':'NO ANCHOR'
    $('damage').style.opacity=a.hit*2.1
    if(elapsed>9||a.rope)$('tips').textContent=''
    if(notice>0){notice-=dt;if(notice<=0)$('notice').textContent=''}
    if(!a.hp)end('lost')
    else if(result.finished&&!done){done=true;end('won')}
  }
  return {keys,tick,reset,hide(){scene.visible=false}}
}
