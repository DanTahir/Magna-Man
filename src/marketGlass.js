import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { signs, rowCount } from './marketSigns.js'
import { at, depth } from './levels.js'
import { mood, lightGLSL } from './mood.js'

// All panels and tiled floors share a draw. A reflected ray from an upper
// walkway hits its own row of shops, so light moves underfoot as the view turns.
export function marketGlass(scene, assets) {
  const panels = []
  function panel(m, u, y, v, w, h, kind, index, yaw = m.angle) {
    const [x, z] = at(m, u, v)
    const g = new T.PlaneGeometry(w, h)
    if (kind >= 2) g.rotateX(-Math.PI / 2)
    g.rotateY(yaw).translate(x, y + m.y, z)
    const data = [],
      axis = []
    for (let i = 0; i < 4; i++) {
      // Reserve the second set of six floor indices for split shopfronts.
      data.push(kind === 2 && m.connected ? 2.25 : kind, m.tier, kind === 2 && m.gate ? index + 6 : index, w)
      axis.push(Math.cos(yaw), -Math.sin(yaw))
    }
    g.setAttribute('data', new T.Float32BufferAttribute(data, 4))
    g.setAttribute('axis', new T.Float32BufferAttribute(axis, 2))
    panels.push(g)
  }
  function build() {
    const time = { value: 0 }
    const material = new T.ShaderMaterial({
      uniforms: {
        ...mood,
        time,
        lettering: { value: signs() },
        stores: { value: assets.stores },
        mid: { value: assets.circuit },
        upper: { value: assets.canopy },
        stone: { value: assets.concrete },
        normalTex: { value: assets.concreteNormal },
      },
      vertexShader: `
        attribute vec4 data;
        attribute vec2 axis;
        varying vec4 meta;
        varying vec2 tex,along;
        varying vec3 point;
        void main(){
          point=position;meta=data;tex=uv;along=axis;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,
      fragmentShader: `
        varying vec4 meta;
        varying vec2 tex,along;
        varying vec3 point;
        uniform sampler2D mid, upper, stores, lettering, stone,normalTex;
        uniform float time;
        ${lightGLSL}
        vec3 display(float level,float n,vec2 p,float blur){
          p=clamp(p,.009,.991);
          vec3 result=vec3(0.);
          vec2 uv=(p+vec2(mod(n,2.),2.-floor(n*.5)))/vec2(2.,3.);
          if(level<.5)result=texture2D(stores,vec2(p.x,(3.-mod(n,4.)+p.y)*.25),blur).rgb;
          else if(level<1.5)result=texture2D(mid,uv,blur).rgb;
          else result=texture2D(upper,uv,blur).rgb;
          return result;
        }
        vec3 signAt(float i,vec2 p,float blur){
          return texture2D(lettering,vec2(p.x,1.-(i+.99-.98*p.y)/${rowCount}.),blur).rgb;
        }
        float joint(float x,float w){
          float a=fwidth(x)*.55;
          return 1.-smoothstep(w-a,w+a+.0001,abs(fract(.5+x)-.5));
        }
        void main(){
          vec3 eye=point-cameraPosition;
          float dist=length(eye);
          vec3 dir=normalize(eye);
          float kind=meta.x,level=meta.y,n=floor(meta.z+.5),W=meta.w;
          float du=dot(dir.xz,along),dv=dot(dir.xz,vec2(-along.y,along.x));
          vec3 tint=level<.5?vec3(1.,.25,.055):level<1.5?vec3(.035,.57,1.):vec3(.14,1.,.57);
          vec3 col;
          if(kind<.5){
            vec2 slope=clamp(vec2(du,dir.y)/max(.13,-dv),-2.,2.);
            vec2 uv=tex*.89+.055+slope*vec2(.045,.123);
            float edge=pow(1.-abs(dv),3.);
            col=display(level,n,uv,0.)*(1.38-.67*edge);
            float reveal=smoothstep(0.,.08,tex.y)*(1.-.62*smoothstep(.85,1.,tex.y));
            col*=.19+.81*reveal;
            // Skylight and recessed door, solid recessed aluminium mullions.
            vec2 refl=vec2(du,dir.y)*1.5+tex*.23;
            col+=(.08+.48*edge)*vec3(.42,.68,1.)*(.45+.28*sin(floor(refl.x*24.)*28.)+.35*joint(refl.y*6.,.06));
            float bar=max(joint(tex.x*4.,.014),joint(tex.y-.095,.013));
            col=mix(col,vec3(.009,.016,.027),bar*.97);
            col+=vec3(.15,.19,.22)*joint(tex.x*4.-.015,.004);
          } else if(kind<1.5){
            col=signAt(n,tex,0.)*1.92;
            if(level>.5 && level<1.5)col*=1.+.28*pow(max(0.,cos(tex.x*3.1-time*1.81)),12.);
          } else {
            vec2 p=point.xz;
            vec2 stoneUV=p*.256;
            vec3 albedo=texture2D(stone,stoneUV).rgb;
            vec2 bump=texture2D(normalTex,stoneUV).rg-.5;
            float sheen=1.-clamp(dir.y*-1.,0.,1.);
            vec2 tile=p*vec2(.94,1.37);
            float seam=max(joint(tile.x,.007),joint(tile.y,.012));
            float grout=joint(tile.x-.017,.005)+joint(tile.y-.017,.005);
            col=albedo*(level<1.5?vec3(.064,.082,.139):vec3(.177,.144,.121))*(1.-seam*.7)+.039*grout;
            if(kind<2.5){
              float v=(1.-tex.y)*${depth};
              vec2 slope=(vec2(du,-dir.y)+bump*.19)/max(.025,-dv);
              float u=tex.x*W+v*slope.x;
              float h=v*slope.y;
              bool gate=n>5.5;
              float right=step(W*.5,u);
              float start=gate?right*(W*.5+7.):0.;
              float window=gate?W*.5-7.-right*3.76:(W-3.76)/3.;
              float id=mod(n+(gate?right:floor(u/window)),6.);
              float lit=step(0.,u)*step(u,W-3.76)*step(0.,-dv)*smoothstep(.09,.46,h)*(1.-smoothstep(3.88,5.,h));
              if(gate)lit*=step(7.,abs(u-W*.5));
              vec2 uv=vec2(fract((u-start)/window),(h-.2)/3.07);
              vec3 image=display(level,id,uv,2.5);
              if(h>3.3)image=signAt(id+level*6.,vec2(uv.x,(h-3.3)/1.21),2.8);
              col+=image*lit*(.105+.43*sheen*sheen);
              col*=.43+.57*smoothstep(.0,1.7,v);
              col+=tint*(.23*exp(-abs(v-6.93)*2.)+.13*exp(-abs(v-1.1)*1.3));
              col+=tint*1.11*joint((v-.65)/5.96,.006);
              col+=vec3(.47,.37,.26)*joint((v-6.31)/9.,.009)*joint(dot(p,along)*3.35,.22);
            }else{
              float edge=min(min(tex.x,tex.y),min(1.-tex.x,1.-tex.y));
              col+=tint*.49*exp(-edge*40.);
              if(kind>3.5) {
                float r=length((tex-.5)*W);
                col+=tint*(.38*exp(-abs(r-5.)*1.2)+joint((r-5.)/6.,.011));
                vec2 cell=abs((tex-.5)*W);
                vec2 ordered=vec2(max(cell.x,cell.y),min(cell.x,cell.y));
                // The index holds how far out the stalls stand. Open squares have none.
                float bench=length(vec2(ordered.x-4.82,max(0.,ordered.y-1.68)));
                float stalls=length(vec2(ordered.x-meta.z-.36,max(0.,abs(ordered.y-5.)-1.12)));
                float tree=min(max(0.,r-1.1),length(cell-meta.z));
                float contact=meta.z<1.?max(0.,r-1.1):min(min(stalls,tree),bench);
                col*=1.-.9*exp(-contact*1.22);
                if(meta.z>1.)col+=tint*.022*exp(-abs(stalls-1.)*.9);
                col+=vec3(.15,.11,.082)*joint(r*.44,.005);
              }
            }
            if(kind>2.1 && kind<3.5) {
              float x=(tex.x-.5)*W;
              float guide=abs(abs(x)-2.48);
              float a=clamp(.55*fwidth(x),.001,.19);
              float activeLane=kind<2.5 && n<5.5?smoothstep(.65,.94,1.-tex.y):1.;
              col=mix(col,vec3(.014,.028,.04),activeLane*(1.-smoothstep(.151-a,.151+a,guide)));
              float pulse=pow(max(0.,cos(sign(x)*dot(p,vec2(-along.y,along.x))*.837+time*2.6)),8.);
              col+=tint*activeLane*(.083*exp(-guide*1.48)+(1.17+1.88*pulse)*(1.-smoothstep(.044-a,.044+a,guide)));
            }
            col*=mix(1.,.62,night);
            col+=vec3(.05,.098,.16)*sheen*sheen*mix(1.,.4,night);
            col+=(albedo*.36+.03)*(1.-seam*.7)*sunColor()*sunSoft(point+SUN*.3)*SUN.y;
          }
          gl_FragColor=vec4(mix(col,haze(dir,point.y),fogAt(dist)),1.);
        }`,
    })
    scene.add(new T.Mesh(mergeGeometries(panels), material))
    return (t) => {
      time.value = t
    }
  }
  return { panel, build }
}
