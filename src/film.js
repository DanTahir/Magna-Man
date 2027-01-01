import * as T from 'three'
import { mood, lightGLSL } from './mood.js'

// Linear HDR in, display colour out. Contact shading and light shafts share one
// half-resolution buffer, then a highlight pyramid, a filmic curve and FXAA.
// The HUD stays outside this pass so it is always sharp.
const depthGLSL = `
uniform sampler2D depthMap;
uniform vec4 frustum;
float depth(vec2 p){
  float z=textureLod(depthMap,p,0.).r;
  return frustum.x/(1.-z+z*frustum.x/frustum.y);
}`
export function film(renderer) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const format = { type: hdr ? T.HalfFloatType : T.UnsignedByteType }
  const flat = { ...format, depthBuffer: false }
  const frame = new T.WebGLRenderTarget(1, 1, {
    ...format,
    samples: Math.min(4, renderer.capabilities.maxSamples),
  })
  frame.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const air = [0, 1].map(() => new T.WebGLRenderTarget(1, 1, flat))
  const down = Array.from({ length: 6 }, () => new T.WebGLRenderTarget(1, 1, flat))
  const up = Array.from({ length: 5 }, () => new T.WebGLRenderTarget(1, 1, flat))
  const display = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  const screen = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2))
  quad.frustumCulled = false
  screen.add(quad)
  const params = {
    ...mood,
    source: { value: null },
    low: { value: null },
    airMap: { value: air[0].texture },
    bloomMap: { value: up[0].texture },
    streakMap: { value: down[3].texture },
    depthMap: { value: frame.depthTexture },
    frustum: { value: new T.Vector4() },
    delta: { value: new T.Vector2() },
    first: { value: 0 },
    rush: { value: 0 },
    shafts: { value: 1 },
    steps: { value: 28 },
    sense: { value: 0 },
    hurt: { value: 0 },
    // Screen position, radius and strength of the air a heavy impact displaces.
    ripple: { value: new T.Vector4() },
    seconds: { value: 0 },
    cameraWorld: { value: new T.Matrix4() },
  }
  const shader = (frag) =>
    new T.ShaderMaterial({
      uniforms: params,
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'varying vec2 v; uniform sampler2D source; uniform vec2 delta;\n' + frag,
    })

  // rgb: sunlight scattered towards the lens. a: contact shading.
  const airPass = shader(`
    ${depthGLSL}
    ${lightGLSL}
    uniform mat4 cameraWorld;
    uniform float shafts;
    uniform int steps;
    vec3 place(vec2 p){float z=depth(p);return vec3((p-.5)/frustum.zw*z,z);}
    void main(){
      vec3 p=place(v);
      float dither=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float ao=1.;
      if(p.z<190.){
        // The shorter difference on each axis keeps normals clean at edges.
        vec3 l=p-place(v-vec2(delta.x,0.)),r=place(v+vec2(delta.x,0.))-p;
        vec3 b=p-place(v-vec2(0.,delta.y)),t=place(v+vec2(0.,delta.y))-p;
        vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
        if(dot(n,p)>0.)n=-n;
        float sum=0.;
        for(int i=0;i<14;i++){
          float broad=float(i%2);
          float reach=mix(.75,4.2,broad);
          float a=(float(i)+dither)*2.39996;
          vec2 off=vec2(cos(a),sin(a))*min(frustum.zw*reach*sqrt((float(i)+.6)/14.)/p.z,vec2(.14));
          vec3 d=place(v+off)-p;
          float vv=dot(d,d),vn=dot(d,n)-.012*p.z*.12-.012;
          float f=max(reach*reach-vv,0.)/(reach*reach);
          sum+=f*f*f*max(vn/sqrt(vv+.01),0.)*mix(1.,1.25,broad);
        }
        ao=mix(clamp(1.-sum*.255,.12,1.),1.,smoothstep(95.,190.,p.z));
      }
      vec3 light=vec3(0.);
      if(shafts>.01){
        vec3 ray=mat3(cameraWorld)*vec3((v-.5)/frustum.zw,-1.);
        vec3 eye=cameraWorld[3].xyz;
        float reach=min(p.z,250.),total=float(steps),last=0.,sum=0.;
        for(int i=0;i<steps;i++){
          float t=reach*pow((float(i)+dither)/total,1.4);
          vec3 at=eye+ray*t;
          float density=.0005+.0019*exp(-max(at.y,0.)/58.);
          sum+=sunShadow(at)*density*(t-last+.4)*exp(-t*.0052);
          last=t;
        }
        float mu=dot(normalize(ray),SUN);
        float phase=.05+.115*pow(1.+.64*.64-2.*.64*mu,-1.5)*(1.-.64*.64);
        light=sunColor()*sum*phase*shafts*(1.-.4*night);
      }
      gl_FragColor=vec4(light,ao);
    }`)
  const airBlur = shader(`
    ${depthGLSL}
    void main(){
      float z=depth(v),w=1.;
      vec4 s=texture2D(source,v);
      for(int i=1;i<=3;i++)for(int k=-1;k<=1;k+=2){
        vec2 p=v+delta*float(i*k)*1.35;
        float g=exp(-float(i*i)*.17)*exp(-abs(depth(p)-z)/(.03*z+.05));
        s+=texture2D(source,p)*g;w+=g;
      }
      gl_FragColor=s/w;
    }`)
  const merge = shader(`
    uniform sampler2D airMap;
    void main(){gl_FragColor=vec4(texture2D(source,v).rgb+texture2D(airMap,v).rgb,1.);}`)
  const shrink = shader(`
    uniform float first;
    vec3 tap(vec2 p){
      vec3 s=min(texture2D(source,p).rgb,vec3(24.));
      if(any(isnan(s)))s=vec3(0.);
      if(first<.5)return s;
      float peak=max(max(s.r,s.g),s.b);
      s*=smoothstep(.55,2.1,peak);
      return s/(1.+peak*.09);
    }
    void main(){
      vec2 d=delta;
      vec3 a=tap(v+d*vec2(-2.,2.))+tap(v+d*vec2(2.,2.))+tap(v+d*vec2(-2.,-2.))+tap(v+d*vec2(2.,-2.));
      vec3 b=tap(v+d*vec2(0.,2.))+tap(v+d*vec2(-2.,0.))+tap(v+d*vec2(2.,0.))+tap(v+d*vec2(0.,-2.));
      vec3 c=tap(v+d*vec2(-1.,1.))+tap(v+d*vec2(1.,1.))+tap(v+d*vec2(-1.,-1.))+tap(v+d*vec2(1.,-1.));
      gl_FragColor=vec4(tap(v)*.125+a*.03125+b*.0625+c*.125,1.);
    }`)
  const grow = shader(`
    uniform sampler2D low;
    void main(){
      vec2 d=delta;
      vec3 s=texture2D(low,v).rgb*4.;
      s+=(texture2D(low,v+vec2(d.x,0.)).rgb+texture2D(low,v-vec2(d.x,0.)).rgb+texture2D(low,v+vec2(0.,d.y)).rgb+texture2D(low,v-vec2(0.,d.y)).rgb)*2.;
      s+=texture2D(low,v+d).rgb+texture2D(low,v-d).rgb+texture2D(low,v+vec2(d.x,-d.y)).rgb+texture2D(low,v+vec2(-d.x,d.y)).rgb;
      gl_FragColor=vec4(texture2D(source,v).rgb+s*.0625*1.06,1.);
    }`)
  const blur = shader(`
    void main(){
      vec2 d=delta*.86;
      gl_FragColor=vec4((texture2D(source,v).rgb*4.+texture2D(source,v+d).rgb+texture2D(source,v-d).rgb
        +texture2D(source,v+vec2(-d.x,d.y)).rgb+texture2D(source,v+vec2(d.x,-d.y)).rgb)*.125,1.);
    }`)
  const finish = shader(`
    ${depthGLSL}
    uniform sampler2D airMap,bloomMap,streakMap;
    uniform float rush,sense,hurt,night;
    uniform vec4 ripple;
    // Fit of the ACES reference and output transforms by Stephen Hill (MIT).
    vec3 filmic(vec3 x){
      x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
      x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
      return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);
    }
    void main(){
      vec2 off=v-.5;
      float rim=dot(off,off);
      // One thin pressure front bends the picture as it passes, then it is gone.
      vec2 from=(v-ripple.xy)*vec2(frustum.w/max(.001,frustum.z),1.);
      float gap=length(from);
      float front=(gap-ripple.z)*(9.-4.*min(1.,ripple.z));
      vec2 at=v+from/max(.001,gap)*front*exp(-front*front)*ripple.w;
      vec3 base=texture2D(source,at).rgb;
      if(any(isnan(base)))base=vec3(0.);
      // A short shutter and lens fringe at the edges. The character stays sharp.
      float shutter=rush*smoothstep(.05,.36,rim);
      float fringe=(.0011+.0042*shutter+.004*sense)*rim*4.;
      if(shutter>.002){
        vec2 s=off*shutter*.0105;
        base=(base*2.+texture2D(source,at-s).rgb+texture2D(source,at+s).rgb
          +texture2D(source,at-s*2.).rgb+texture2D(source,at-s*3.).rgb)/6.;
      }
      base.r=mix(base.r,texture2D(source,at+off*fringe).r,.82);
      base.b=mix(base.b,texture2D(source,at-off*fringe).b,.82);
      // Depth-aware upsampling keeps shafts and shading behind silhouettes.
      float z=depth(v),w=.0001;
      vec4 sky=vec4(0.);
      for(int i=0;i<4;i++){
        vec2 p=v+(vec2(float(i%2),float(i/2))-.5)*delta*2.;
        float g=1./(.02+abs(depth(p)-z)/(.05*z+.05));
        sky+=texture2D(airMap,p)*g;w+=g;
      }
      sky/=w;
      float peak=max(max(base.r,base.g),base.b);
      base*=mix(sky.a,1.,smoothstep(.55,2.2,peak));
      vec3 bloom=texture2D(bloomMap,v).rgb;
      vec3 streak=vec3(0.);
      for(int i=1;i<=6;i++){
        float s=float(i)*.021;
        streak+=(texture2D(streakMap,v+vec2(s,0.)).rgb+texture2D(streakMap,v-vec2(s,0.)).rgb)*(1.-float(i)/7.);
      }
      vec3 x=base+sky.rgb+bloom*.105+streak*vec3(.0036,.0046,.0082);
      x*=1.-.42*smoothstep(.12,.62,rim);
      x=filmic(x*2.05);
      x=pow(x,vec3(.4545));
      // Cool shadows, warm highlights, then a little contrast.
      float l=dot(x,vec3(.2126,.7152,.0722));
      x+=mix(vec3(-.010,.002,.022),vec3(.014,.003,-.015),smoothstep(.12,.75,l))*(1.-l)*1.1;
      x=mix(vec3(l),x,1.07-.62*sense-.45*hurt);
      x=mix(x,x*x*(3.-2.*x),.16);
      x=mix(x,x*vec3(.72,.95,1.18)+vec3(0.,.01,.03),sense*.55);
      gl_FragColor=vec4(x,1.);
    }`)
  const smooth = shader(`
    uniform float seconds;
    float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
    void main(){
      vec3 m=texture2D(source,v).rgb;
      float nw=luma(texture2D(source,v+delta*vec2(-1.,-1.)).rgb),ne=luma(texture2D(source,v+delta*vec2(1.,-1.)).rgb);
      float sw=luma(texture2D(source,v+delta*vec2(-1.,1.)).rgb),se=luma(texture2D(source,v+delta).rgb),c=luma(m);
      float lo=min(c,min(min(nw,ne),min(sw,se))),hi=max(c,max(max(nw,ne),max(sw,se)));
      vec2 dir=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));
      float reduce=max((nw+ne+sw+se)*.03125,.0078125);
      dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+reduce),-8.,8.)*delta;
      vec3 a=.5*(texture2D(source,v+dir*(1./3.-.5)).rgb+texture2D(source,v+dir*(2./3.-.5)).rgb);
      vec3 b=a*.5+.25*(texture2D(source,v-dir*.5).rgb+texture2D(source,v+dir*.5).rgb);
      float lb=luma(b);
      vec3 x=lb<lo||lb>hi?a:b;
      if(hi-lo<max(.03,hi*.09)){
        // Flat areas skip the edge filter and regain a little texture detail.
        vec3 n=texture2D(source,v+vec2(delta.x,0.)).rgb+texture2D(source,v-vec2(delta.x,0.)).rgb
          +texture2D(source,v+vec2(0.,delta.y)).rgb+texture2D(source,v-vec2(0.,delta.y)).rgb;
        x=m+(m-n*.25)*.38;
      }
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+fract(seconds*7.)*61.,vec2(.06711056,.00583715))));
      gl_FragColor=vec4(x+(grain-.5)*.017,1.);
    }`)
  const passes = [airPass, airBlur, merge, shrink, grow, blur, finish, smooth]
  const size = new T.Vector2()
  function pass(material, from, to, scale = 1) {
    quad.material = material
    if (from) {
      params.source.value = from.texture
      params.delta.value.set(scale / from.width, scale / from.height)
    }
    material.uniformsNeedUpdate = true
    renderer.setRenderTarget(to)
    renderer.render(screen, camera)
  }
  function atmosphere(view, shafts) {
    params.shafts.value = shafts
    params.cameraWorld.value.copy(view.matrixWorld)
    params.frustum.value.set(
      view.near,
      view.far,
      view.projectionMatrix.elements[0] * 0.5,
      view.projectionMatrix.elements[5] * 0.5
    )
    pass(airPass, frame, air[0])
    for (const [i, axis] of [
      [0, 'x'],
      [1, 'y'],
    ]) {
      quad.material = airBlur
      params.source.value = air[i].texture
      params.delta.value.set(axis === 'x' ? 1 / air[0].width : 0, axis === 'y' ? 1 / air[0].height : 0)
      airBlur.uniformsNeedUpdate = true
      renderer.setRenderTarget(air[1 - i])
      renderer.render(screen, camera)
    }
  }
  return {
    params,
    // Start compiling every pass at once. Only the last one draws to the screen.
    prepare() {
      for (const material of passes) {
        quad.material = material
        renderer.setRenderTarget(material === smooth ? null : display)
        renderer.compile(screen, camera)
      }
    },
    resize() {
      renderer.getDrawingBufferSize(size)
      const { x, y } = size
      frame.setSize(x, y)
      display.setSize(x, y)
      for (const rt of air) rt.setSize(Math.ceil(x / 2), Math.ceil(y / 2))
      down.forEach((rt, i) => rt.setSize(Math.max(1, x >> (i + 1)), Math.max(1, y >> (i + 1))))
      up.forEach((rt, i) => rt.setSize(Math.max(1, x >> (i + 1)), Math.max(1, y >> (i + 1))))
    },
    begin() {
      renderer.setRenderTarget(frame)
      renderer.clear()
    },
    // Light the title background, then soften it behind the live suit.
    defocus(view) {
      atmosphere(view, 1)
      pass(merge, frame, down[0])
      pass(blur, down[0], down[1])
      pass(blur, down[1], frame)
    },
    end(view, speed = 0, shafts = 1) {
      params.rush.value = T.MathUtils.smoothstep(speed, 21, 52)
      params.seconds.value = (params.seconds.value + 0.0167) % 97
      atmosphere(view, shafts)
      let src = frame
      for (const rt of down) {
        params.first.value = Number(src === frame)
        pass(shrink, src, rt)
        src = rt
      }
      for (let i = up.length - 1; i >= 0; i--) {
        params.low.value = src.texture
        quad.material = grow
        params.source.value = down[i].texture
        params.delta.value.set(1 / src.width, 1 / src.height)
        grow.uniformsNeedUpdate = true
        renderer.setRenderTarget(up[i])
        renderer.render(screen, camera)
        src = up[i]
      }
      pass(finish, frame, display)
      pass(smooth, display, null)
    },
  }
}
