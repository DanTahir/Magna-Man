import * as T from 'three'
import {rng} from './city.js'
import {walk} from './actors.js'

export function streets(scene,models){
  const rnd=rng(535), pop=[]
  const colors=[0x343754,0xffbd29,0x9841ac,0x25bfc6,0x10658b,0xef4357,0xeeeeff]
  for(let i=0;i<260;i++){
    const car=i<100
    const obj=models.actor(car?'taxi':'local',colors[i%colors.length])
    const s=rnd()<.5?-1:1, across=i%2===0
    const way=(Math.floor(rnd()*11)-5)*52
    const lane=car?(i%3?4.64:1.87)*s:(7.36+rnd()*.82)*(rnd()<.5?1:-1)
    const speed=(car?9+(i%3?0:4):1.1+rnd()*.75)*s
    const offset=rnd()*640
    obj.rotation.y=(across?-Math.PI/2:0)+(s<0?Math.PI:0)
    pop.push({car,obj,speed,way:way+lane,across,offset})
    scene.add(obj)
  }
  return (camera,t)=>{
    for(const {car,obj,speed,way,across,offset} of pop){
      const u=((t*speed+offset)%640+640)%640-320
      obj.position.set(across?u:way,0,across?way:-u)
      const d=obj.position.distanceToSquared(camera.position)
      obj.visible=d<(car?155**2:86**2)
      if(!car&&obj.visible)walk(obj,t*speed*4+offset,.47)
    }
  }
}
