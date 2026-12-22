import * as T from 'three'

// One linear HDR render, a half-resolution highlight pyramid, then a filmic shoulder.
// UI stays outside this pass, so silhouettes can glow without affecting readability.
export function film(renderer) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const format = { type: hdr ? T.HalfFloatType : T.UnsignedByteType }
  const frame = new T.WebGLRenderTarget(1, 1, {
    ...format,
    samples: Math.min(2, renderer.capabilities.maxSamples),
  })
  frame.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const glow = Array.from(
    { length: 5 },
    () => new T.WebGLRenderTarget(1, 1, { ...format, depthBuffer: false })
  )
  const screen = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2))
  quad.frustumCulled = false
  screen.add(quad)
  const params = {
    rush: { value: 0 },
    depthMap: { value: frame.depthTexture },
    frustum: { value: new T.Vector4() },
    source: { value: frame.texture },
    delta: { value: new T.Vector2() },
    first: { value: false },
  }
  glow.forEach((rt, i) => (params['g' + i] = { value: rt.texture }))
  const shader = (frag) =>
    new T.ShaderMaterial({
      uniforms: params,
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'varying vec2 v; uniform sampler2D source; uniform vec2 delta;\n' + frag,
    })
  const blur = shader(`
    uniform bool first;
    vec3 sampleLight(vec2 p){
      vec3 s=min(texture2D(source,p).rgb,vec3(7.));
      float peak=max(max(s.r,s.g),s.b);
      return first?s*smoothstep(.32,1.28,peak):s;
    }
    void main(){
      vec2 d=delta*.86;
      vec3 s=sampleLight(v)*4.;
      s+=sampleLight(v+d)+sampleLight(v-d);
      s+=sampleLight(v+vec2(-d.x,d.y))+sampleLight(v+vec2(d.x,-d.y));
      gl_FragColor=vec4(s*.125,1.);
    }`)
  const finish = shader(`
    uniform sampler2D g0,g1,g2,g3,g4;
    uniform float rush;
    uniform sampler2D depthMap;
    uniform vec4 frustum;
    float depth(vec2 p){
      float z=textureLod(depthMap,p,0.).r;
      return frustum.x/(1.-z+z*frustum.x/frustum.y);
    }
    // Paired taps reject the smooth depth slopes of roads and glass.
    float occlusion(vec2 p){
      float z=depth(p);
      if(z>165.)return 1.;
      float radius=clamp(.039*z,.105,2.5);
      vec2 stepUV=frustum.zw*radius/z;
      float ao=0.;
      for(int i=0;i<6;i++){
        float a=float(i)*2.4;
        vec2 offset=vec2(cos(a),sin(a))*stepUV*(.22+float(i)*.146);
        float l=(z-depth(p-offset))/radius;
        float r=(z-depth(p+offset))/radius;
        float coverage=smoothstep(.014,.55,l+r);
        ao+=coverage*(1.-smoothstep(.3,2.4,max(abs(l),abs(r))));
      }
      return 1.-ao*.104;
    }
    void main(){
      vec3 base=texture2D(source,v).rgb;
      // A short shutter only at the edges. Protect the character and reticle.
      vec2 off=v-.5;
      float shutter=rush*smoothstep(.058,.33,dot(off,off));
      if(shutter>.002){
        vec2 shift=off*shutter*.008;
        base=(base*2.+texture2D(source,v-shift).rgb+texture2D(source,v+shift).rgb+
          texture2D(source,v-shift*2.).rgb+texture2D(source,v+shift*2.).rgb)/6.;
      }
      base*=occlusion(v);
      vec3 bloom=texture2D(g0,v).rgb*.085+texture2D(g1,v).rgb*.105+
        texture2D(g2,v).rgb*.116+texture2D(g3,v).rgb*.13+texture2D(g4,v).rgb*.14;
      vec3 x=max(base+bloom*.59,vec3(0.));
      x*=1.0-.23*smoothstep(.13,.57,dot(v-.5,v-.5));
      x=x*(1.+x*.17)/(1.+x*.91);
      x=pow(max(x,vec3(0.)),vec3(.465));
      x=1.105*x-.028;
      x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.055);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      gl_FragColor=vec4(x+(grain-.5)*.016,1.);
    }`)
  const size = new T.Vector2()
  return {
    resize() {
      renderer.getDrawingBufferSize(size)
      frame.setSize(size.x, size.y)
      glow.forEach((rt, i) => rt.setSize(Math.max(1, size.x >> (i + 1)), Math.max(1, size.y >> (i + 1))))
    },
    begin() {
      renderer.setRenderTarget(frame)
      renderer.clear()
    },
    defocus() {
      // Scatter highlights in the title background without softening the live suit.
      params.first.value = false
      quad.material = blur
      let src = frame
      for (const dst of [glow[0], glow[1], frame]) {
        params.source.value = src.texture
        params.delta.value.set(1 / src.width, 1 / src.height)
        blur.uniformsNeedUpdate = true
        renderer.setRenderTarget(dst)
        renderer.render(screen, camera)
        src = dst
      }
    },
    end(view, speed = 0) {
      params.rush.value = T.MathUtils.smoothstep(speed, 21, 45)
      params.frustum.value.set(
        view.near,
        view.far,
        view.projectionMatrix.elements[0] * 0.5,
        view.projectionMatrix.elements[5] * 0.5
      )
      let src = frame
      quad.material = blur
      for (const rt of glow) {
        params.source.value = src.texture
        params.delta.value.set(1 / src.width, 1 / src.height)
        params.first.value = src === frame
        blur.uniformsNeedUpdate = true
        renderer.setRenderTarget(rt)
        renderer.render(screen, camera)
        src = rt
      }
      params.source.value = frame.texture
      quad.material = finish
      renderer.setRenderTarget(null)
      renderer.render(screen, camera)
    },
  }
}
