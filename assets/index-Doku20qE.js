var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function r(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function i(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function a(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function o(){let e=a(`canvas`);return e.style.display=`block`,e}function s(...e){let t=`THREE.`+e.shift();cn?cn(`log`,t,...e):console.log(t,...e)}function c(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function l(...e){e=c(e);let t=`THREE.`+e.shift();if(cn)cn(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function u(...e){e=c(e);let t=`THREE.`+e.shift();if(cn)cn(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function d(...e){let t=e.join(` `);t in sn||(sn[t]=!0,l(...e))}function f(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function p(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function m(e,t,n){return Math.max(t,Math.min(n,e))}function h(e,t){return(e%t+t)%t}function g(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _(e,t,n){return e===t?0:(n-e)/(t-e)}function v(e,t,n){return(1-n)*e+n*t}function y(e,t,n,r){return v(e,t,1-Math.exp(-n*r))}function b(e,t=1){return t-Math.abs(h(e,t*2)-t)}function x(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function S(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function C(e,t){return e+Math.floor(Math.random()*(t-e+1))}function w(e,t){return e+Math.random()*(t-e)}function T(e){return e*(.5-Math.random())}function E(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D(e){return e*pn}function O(e){return e*mn}function k(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function A(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function j(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function M(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),u=a((t+r)/2),d=o((t+r)/2),f=a((t-r)/2),p=o((t-r)/2),m=a((r-t)/2),h=o((r-t)/2);switch(i){case`XYX`:e.set(s*d,c*f,c*p,s*u);break;case`YZY`:e.set(c*p,s*d,c*f,s*u);break;case`ZXZ`:e.set(c*f,c*p,s*d,s*u);break;case`XZX`:e.set(s*d,c*h,c*m,s*u);break;case`YXY`:e.set(c*m,s*d,c*h,s*u);break;case`ZYZ`:e.set(c*h,c*m,s*d,s*u);break;default:l(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function N(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function P(e,t){if(t.constructor===Float32Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function F(e,t){if(t.constructor===Float32Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}function I(){let e={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=L(e.r),e.g=L(e.g),e.b=L(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=R(e.r),e.g=R(e.g),e.b=R(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?en:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[$t]:{primaries:t,whitePoint:r,transfer:en,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),e}function L(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function R(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(l(`Texture: Unable to serialize Texture.`),{})}function te(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}function ne(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ur.fromArray(e,a);let o=i.x*Math.abs(Ur.x)+i.y*Math.abs(Ur.y)+i.z*Math.abs(Ur.z),s=t.dot(Ur),c=n.dot(Ur),l=r.dot(Ur);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}function re(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function ie(e){Math.abs(e)>65504&&l(`DataUtils.toHalfFloat(): Value out of range.`),e=m(e,-65504,65504),Wr.floatView[0]=e;let t=Wr.uint32View[0],n=t>>23&511;return Wr.baseTable[n]+((t&8388607)>>Wr.shiftTable[n])}function ae(e){let t=e>>10;return Wr.uint32View[0]=Wr.mantissaTable[Wr.offsetTable[t]+(e&1023)]+Wr.exponentTable[t],Wr.floatView[0]}function oe(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=p()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}function se(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;zi.copy(s),zi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(zi);return l<n.near||l>n.far?null:{distance:l,point:zi.clone(),object:e}}function z(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ni),e.getVertexPosition(c,Pi),e.getVertexPosition(l,Fi);let u=se(e,t,n,r,Ni,Pi,Fi,Ri);if(u){let e=new G;kr.getBarycoord(Ri,Ni,Pi,Fi,e),i&&(u.uv=kr.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=kr.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=kr.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};kr.getNormal(Ni,Pi,Fi,t.normal),u.face=t,u.barycoord=e}return u}function ce(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_a.fromBufferAttribute(s,i),va.fromBufferAttribute(s,a),n.distanceSqToSegment(_a,va,Sa,Ca)>r)return;Sa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sa);if(!(c<t.near||c>t.far))return{distance:c,point:Ca.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}function le(e,t,n,r,i,a,o){let s=ja.distanceSqToPoint(e);if(s<n){let n=new G;ja.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function ue(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}function de(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pe(i))i.isRenderTargetTexture?(l(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pe(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fe(e){let t={};for(let n=0;n<e.length;n++){let r=de(e[n]);for(let e in r)t[e]=r[e]}return t}function pe(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function me(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function he(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}function ge(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _e(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ve(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function ye(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function be(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function xe(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Se(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ce(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xe(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Se(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}function B(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function we(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}function Te(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return bo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return wo;case`color`:return yo;case`quaternion`:return So;case`bool`:case`boolean`:return vo;case`string`:return Co}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ee(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Te(e.type);if(e.times===void 0){let t=[],n=[];be(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),_e(e.settings)&&(n.settings={inTangents:ge(e.settings.inTangents,Float32Array),outTangents:ge(e.settings.outTangents,Float32Array)}),n}function V(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}function De(e,t,n,r){let i=H(r);switch(n){case Ze:return e*t;case nt:case rt:return e*t/i.components*i.byteLength;case it:case at:return e*t*2/i.components*i.byteLength;case Qe:return e*t*3/i.components*i.byteLength;case $e:case ot:return e*t*4/i.components*i.byteLength;case st:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lt:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ft:case mt:return Math.max(e,16)*Math.max(t,8)/4;case dt:case pt:return Math.max(e,8)*Math.max(t,8)/2;case ht:case gt:case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _t:case bt:case xt:case St:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ct:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Dt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ot:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case kt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case At:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case jt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Mt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Pt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ft:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case It:case Lt:case Rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case zt:case Bt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vt:case Ht:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function H(e){switch(e){case Re:case ze:return{byteLength:1,components:1};case Ve:case Be:case Ge:return{byteLength:2,components:1};case Ke:case qe:return{byteLength:2,components:4};case Ue:case He:case We:return{byteLength:4,components:1};case Ye:case Xe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,U,W,hn,G,gn,_n,K,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,q,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,J,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Y,Bi,Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws=t((()=>{Oe=`attached`,ke=1e3,Ae=1001,je=1002,Me=1003,Ne=1004,Pe=1005,Fe=1006,Ie=1007,Le=1008,Re=1009,ze=1010,Be=1011,Ve=1012,He=1013,Ue=1014,We=1015,Ge=1016,Ke=1017,qe=1018,Je=1020,Ye=35902,Xe=35899,Ze=1021,Qe=1022,$e=1023,et=1026,tt=1027,nt=1028,rt=1029,it=1030,at=1031,ot=1033,st=33776,ct=33777,lt=33778,ut=33779,dt=35840,ft=35841,pt=35842,mt=35843,ht=36196,gt=37492,_t=37496,vt=37488,yt=37489,bt=37490,xt=37491,St=37808,Ct=37809,wt=37810,Tt=37811,Et=37812,Dt=37813,Ot=37814,kt=37815,At=37816,jt=37817,Mt=37818,Nt=37819,Pt=37820,Ft=37821,It=36492,Lt=36494,Rt=36495,zt=36283,Bt=36284,Vt=36285,Ht=36286,Ut=2300,Wt=2301,Gt=2302,Kt=2303,qt=2400,Jt=2401,Yt=2402,Xt=2500,Zt=3200,Qt=`srgb`,$t=`srgb-linear`,en=`linear`,tn=`srgb`,nn=7680,rn=35044,an=35048,on=2e3,sn={},cn=null,ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI,U={DEG2RAD:pn,RAD2DEG:mn,generateUUID:p,clamp:m,euclideanModulo:h,mapLinear:g,inverseLerp:_,lerp:v,damp:y,pingpong:b,smoothstep:x,smootherstep:S,randInt:C,randFloat:w,randFloatSpread:T,seededRandom:E,degToRad:D,radToDeg:O,isPowerOfTwo:k,ceilPowerOfTwo:A,floorPowerOfTwo:j,setQuaternionFromProperEuler:M,normalize:F,denormalize:P},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),u=o(r/2),d=o(i/2),f=s(n/2),p=s(r/2),m=s(i/2);switch(a){case`XYZ`:this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:l(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(m(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new G,_n=new hn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return d(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return d(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return d(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new K,yn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=I(),Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=a(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=a(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=L(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(L(t[e]/255)*255):t[e]=L(t[e]);return{data:t,width:e.width,height:e.height}}return l(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=p(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ee(r[t].image)):e.push(ee(r[t]))}else e=ee(r);n.url=e}return t||(e.images[this.uuid]=n),n}},En=0,Dn=new G,On=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ae,i=Ae,a=Fe,o=Le,s=$e,c=Re,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=p(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dn).x}get height(){return this.source.getSize(Dn).y}get depth(){return this.source.getSize(Dn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){l(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?l(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ke:e.x-=Math.floor(e.x);break;case Ae:e.x=e.x<0?0:1;break;case je:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ke:e.y-=Math.floor(e.y);break;case Ae:e.y=e.y<0?0:1;break;case je:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}},On.DEFAULT_IMAGE=null,On.DEFAULT_MAPPING=300,On.DEFAULT_ANISOTROPY=1,kn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this.w=m(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this.w=m(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},An=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kn(0,0,e,t),this.scissorTest=!1,this.viewport=new kn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new On({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},jn=class extends An{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mn=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Me,this.minFilter=Me,this.wrapR=Ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nn=class extends On{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Me,this.minFilter=Me,this.wrapR=Ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Pn.setFromMatrixColumn(e,0).length(),i=1/Pn.setFromMatrixColumn(e,1).length(),a=1/Pn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(In,e,Ln)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Rn.crossVectors(n,Bn),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Rn.crossVectors(n,Bn)),Rn.normalize(),zn.crossVectors(Bn,Rn),r[0]=Rn.x,r[4]=zn.x,r[8]=Bn.x,r[1]=Rn.y,r[5]=zn.y,r[9]=Bn.y,r[2]=Rn.z,r[6]=zn.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Pn.set(r[0],r[1],r[2]).length(),o=Pn.set(r[4],r[5],r[6]).length(),s=Pn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Fn.copy(this);let c=1/a,l=1/o,u=1/s;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=l,Fn.elements[5]*=l,Fn.elements[6]*=l,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pn=new G,Fn=new q,In=new G(0,0,0),Ln=new G(1,1,1),Rn=new G,zn=new G,Bn=new G,Vn=new q,Hn=new hn,Un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case`XYZ`:this._y=Math.asin(m(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(f,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-m(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(m(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-m(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(m(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,p));break;case`XZY`:this._z=Math.asin(-m(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,p),this._y=0);break;default:l(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hn.setFromEuler(this),this.setFromQuaternion(Hn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},Un.DEFAULT_ORDER=`XYZ`,Wn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gn=0,Kn=new G,qn=new hn,Jn=new q,Yn=new G,Xn=new G,Zn=new G,Qn=new hn,$n=new G(1,0,0),er=new G(0,1,0),tr=new G(0,0,1),nr={type:`added`},rr={type:`removed`},ir={type:`childadded`,child:null},ar={type:`childremoved`,child:null},or=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gn++}),this.uuid=p(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Un,r=new hn,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qn.setFromAxisAngle(e,t),this.quaternion.multiply(qn),this}rotateOnWorldAxis(e,t){return qn.setFromAxisAngle(e,t),this.quaternion.premultiply(qn),this}rotateX(e){return this.rotateOnAxis($n,e)}rotateY(e){return this.rotateOnAxis(er,e)}rotateZ(e){return this.rotateOnAxis(tr,e)}translateOnAxis(e,t){return Kn.copy(e).applyQuaternion(this.quaternion),this.position.add(Kn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($n,e)}translateY(e){return this.translateOnAxis(er,e)}translateZ(e){return this.translateOnAxis(tr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yn.copy(e):Yn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Xn,Yn,this.up):Jn.lookAt(Yn,Xn,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),qn.setFromRotationMatrix(Jn),this.quaternion.premultiply(qn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(u(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nr),ir.child=e,this.dispatchEvent(ir),ir.child=null):u(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rr),ar.child=e,this.dispatchEvent(ar),ar.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nr),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,e,Zn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,Qn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}},or.DEFAULT_UP=new G(0,1,0),or.DEFAULT_MATRIX_AUTO_UPDATE=!0,or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,sr=class extends or{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cr={type:`move`},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ur={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dr={h:0,s:0,l:0},fr={h:0,s:0,l:0},J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=h(e,1),t=m(t,0,1),n=m(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=te(i,r,e+1/3),this.g=te(i,r,e),this.b=te(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function n(t){t!==void 0&&parseFloat(t)<1&&l(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:l(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);l(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=ur[e.toLowerCase()];return n===void 0?l(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=L(e.r),this.g=L(e.g),this.b=L(e.b),this}copyLinearToSRGB(e){return this.r=R(e.r),this.g=R(e.g),this.b=R(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return xn.workingToColorSpace(pr.copy(this),e),Math.round(m(pr.r*255,0,255))*65536+Math.round(m(pr.g*255,0,255))*256+Math.round(m(pr.b*255,0,255))}getHexString(e=Qt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(pr.copy(this),t);let n=pr.r,r=pr.g,i=pr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(pr.copy(this),t),e.r=pr.r,e.g=pr.g,e.b=pr.b,e}getStyle(e=Qt){xn.workingToColorSpace(pr.copy(this),e);let t=pr.r,n=pr.g,r=pr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(fr);let n=v(dr.h,fr.h,t),r=v(dr.s,fr.s,t),i=v(dr.l,fr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pr=new J,J.NAMES=ur,mr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},hr=class extends or{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gr=new G,_r=new G,vr=new G,yr=new G,br=new G,xr=new G,Sr=new G,Cr=new G,wr=new G,Tr=new G,Er=new kn,Dr=new kn,Or=new kn,kr=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gr.subVectors(e,t),r.cross(gr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gr.subVectors(r,t),_r.subVectors(n,t),vr.subVectors(e,t);let a=gr.dot(gr),o=gr.dot(_r),s=gr.dot(vr),c=_r.dot(_r),l=_r.dot(vr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yr)!==null&&yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yr.x),s.addScaledVector(a,yr.y),s.addScaledVector(o,yr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Er.setScalar(0),Dr.setScalar(0),Or.setScalar(0),Er.fromBufferAttribute(e,t),Dr.fromBufferAttribute(e,n),Or.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Er,i.x),a.addScaledVector(Dr,i.y),a.addScaledVector(Or,i.z),a}static isFrontFacing(e,t,n,r){return gr.subVectors(n,t),_r.subVectors(e,t),gr.cross(_r).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gr.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),gr.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;br.subVectors(r,n),xr.subVectors(i,n),Cr.subVectors(e,n);let s=br.dot(Cr),c=xr.dot(Cr);if(s<=0&&c<=0)return t.copy(n);wr.subVectors(e,r);let l=br.dot(wr),u=xr.dot(wr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(br,a);Tr.subVectors(e,i);let f=br.dot(Tr),p=xr.dot(Tr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(br,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ar=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Mr):Mr.fromBufferAttribute(r,t),Mr.applyMatrix4(e.matrixWorld),this.expandByPoint(Mr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mr),Mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Vr.subVectors(this.max,Br),Pr.subVectors(e.a,Br),Fr.subVectors(e.b,Br),Ir.subVectors(e.c,Br),Lr.subVectors(Fr,Pr),Rr.subVectors(Ir,Fr),zr.subVectors(Pr,Ir);let t=[0,-Lr.z,Lr.y,0,-Rr.z,Rr.y,0,-zr.z,zr.y,Lr.z,0,-Lr.x,Rr.z,0,-Rr.x,zr.z,0,-zr.x,-Lr.y,Lr.x,0,-Rr.y,Rr.x,0,-zr.y,zr.x,0];return!ne(t,Pr,Fr,Ir,Vr)||(t=[1,0,0,0,1,0,0,0,1],!ne(t,Pr,Fr,Ir,Vr))?!1:(Hr.crossVectors(Lr,Rr),t=[Hr.x,Hr.y,Hr.z],ne(t,Pr,Fr,Ir,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jr=[new G,new G,new G,new G,new G,new G,new G,new G],Mr=new G,Nr=new Ar,Pr=new G,Fr=new G,Ir=new G,Lr=new G,Rr=new G,zr=new G,Br=new G,Vr=new G,Hr=new G,Ur=new G,Wr=re(),Gr=class{static toHalfFloat(e){return ie(e)}static fromHalfFloat(e){return ae(e)}},Kr=new G,qr=new W,Jr=0,Yr=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=We,this.version=0,this._normalizationScale=e===void 0?void 0:N(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix4(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyNormalMatrix(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.transformDirection(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?P(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?F(e,this.array):Math.round(e*t)}},Xr=class extends Yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zr=class extends Yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qr=class extends Yr{constructor(e,t,n){super(new Float32Array(e),t,n)}},$r=new Ar,ei=new G,ti=new G,ni=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?$r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ei.subVectors(e,this.center);let t=ei.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ei,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ti.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ei.copy(e.center).add(ti)),this.expandByPoint(ei.copy(e.center).sub(ti))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=0,ii=new q,ai=new or,oi=new G,si=new Ar,ci=new Ar,li=new G,ui=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=p(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(r(e)?Zr:Xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return ai.lookAt(e),ai.updateMatrix(),this.applyMatrix4(ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Qr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&l(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)u(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];si.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&u(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)u(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ci.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(si.min,ci.min),si.expandByPoint(li),li.addVectors(si.max,ci.max),si.expandByPoint(li)):(si.expandByPoint(ci.min),si.expandByPoint(ci.max))}si.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(li));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)li.fromBufferAttribute(a,t),o&&(oi.fromBufferAttribute(e,t),li.add(oi)),r=Math.max(r,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&u(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){u(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Yr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,d=new G,f=new G,p=new W,m=new W,h=new W,g=new G,_=new G;function v(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(l),f.sub(l),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new G,x=new G,S=new G,C=new G;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Yr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yr(a,r,i)}if(this.index===null)return l(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},di=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=rn,this.updateRanges=[],this.version=0,this.uuid=p()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oe(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oe(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}},fi=new G,pi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:N(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){s(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Yr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){s(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?P(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?F(e,this.data.array):Math.round(e*t)}},mi=new G,hi=new G,gi=new K,_i=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mi.subVectors(n,t).cross(hi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gi.getNormalMatrix(e),r=this.coplanarPoint(mi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vi=0,yi=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=p(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){l(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?l(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _i().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bi=new G,xi=new G,Si=class extends or{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){bi.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(bi);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){bi.setFromMatrixPosition(e.matrixWorld),xi.setFromMatrixPosition(this.matrixWorld);let n=bi.distanceTo(xi)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},Ci=new G,wi=new G,Ti=new G,Ei=new G,Di=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wi.copy(e).add(t).multiplyScalar(.5),Ti.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(wi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ti),o=Ei.dot(this.direction),s=-Ei.dot(Ti),c=Ei.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wi).addScaledVector(Ti,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,ae=L*re-R*ne,oe=ee*R-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let z=I*(ie*D+ae*A+oe*N);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ki=new q,Ai=new Di,ji=new ni,Mi=new G,Ni=new G,Pi=new G,Fi=new G,Ii=new G,Li=new G,Ri=new G,zi=new G,Y=class extends or{constructor(e=new ui,t=new Oi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Li.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ii.fromBufferAttribute(s,e),a?Li.addScaledVector(Ii,r):Li.addScaledVector(Ii.sub(t),r))}t.add(Li)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(i),Ai.copy(e.ray).recast(e.near),ji.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(ji,Mi)===null||Ai.origin.distanceToSquared(Mi)>(e.far-e.near)**2)||(ki.copy(i).invert(),Ai.copy(e.ray).applyMatrix4(ki),(n.boundingBox===null||Ai.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=z(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=z(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=z(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=z(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}},Bi=new kn,Vi=new kn,Hi=new kn,Ui=new kn,Wi=new q,Gi=new G,Ki=new ni,qi=new q,Ji=new Di,Yi=class extends Y{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Oe,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ar),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Gi),this.boundingBox.expandByPoint(Gi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Gi),this.boundingSphere.expandByPoint(Gi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(r),e.ray.intersectsSphere(Ki)!==!1&&(qi.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(qi),(this.boundingBox===null||Ji.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ji)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():l(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Vi.fromBufferAttribute(r.attributes.skinIndex,e),Hi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Bi.copy(t),t.set(0,0,0,0)):(Bi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Hi.getComponent(e);if(r!==0){let i=Vi.getComponent(e);Wi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ui.copy(Bi).applyMatrix4(Wi),r)}}return t.isVector4&&(t.w=Bi.w),t.applyMatrix4(this.bindMatrixInverse)}},Xi=class extends or{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Zi=class extends On{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Me,l=Me,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qi=new q,$i=new q,ea=class e{constructor(e=[],t=[]){this.uuid=p(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){l(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:$i;Qi.multiplyMatrices(i,t[r]),Qi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zi(t,e,e,$e,We);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(l(`Skeleton: No bone found with UUID:`,r),i=new Xi),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ta=class extends Yr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new q,ra=new q,ia=[],aa=new Ar,oa=new q,sa=new Y,ca=new ni,la=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),aa.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(aa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),ca.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,na),ra.multiplyMatrices(n,na),sa.matrixWorld=ra,sa.raycast(e,ia);for(let e=0,n=ia.length;e<n;e++){let n=ia[e];n.instanceId=i,n.object=this,t.push(n)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(r*this.count),r,this.count,nt,We));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ua=new ni,da=new W(.5,.5),fa=new G,pa=class{constructor(e=new _i,t=new _i,n=new _i,r=new _i,i=new _i,a=new _i){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ua.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ua.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ua)}intersectsSprite(e){ua.center.set(0,0,0);let t=da.distanceTo(e.center);return ua.radius=.7071067811865476+t,ua.applyMatrix4(e.matrixWorld),this.intersectsSphere(ua)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fa.x=r.normal.x>0?e.max.x:e.min.x,fa.y=r.normal.y>0?e.max.y:e.min.y,fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ma=new q,ha=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ma.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pa),n[e].setFromProjectionMatrix(ma,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ga=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new G,va=new G,ya=new q,ba=new Di,xa=new ni,Sa=new G,Ca=new G,wa=class extends or{constructor(e=new ui,t=new ga){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_a.fromBufferAttribute(t,e-1),va.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_a.distanceTo(va);e.setAttribute(`lineDistance`,new Qr(n,1))}else l(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),xa.radius+=i,e.ray.intersectsSphere(xa)===!1)return;ya.copy(r).invert(),ba.copy(e.ray).applyMatrix4(ya);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ce(this,e,ba,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ce(this,e,ba,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ce(this,e,ba,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ce(this,e,ba,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},Ta=new G,Ea=new G,Da=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ta.distanceTo(Ea);e.setAttribute(`lineDistance`,new Qr(n,1))}else l(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Oa=class extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ka=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Aa=new q,ja=new Di,Ma=new ni,Na=new G,Pa=class extends or{constructor(e=new ui,t=new ka){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=i,e.ray.intersectsSphere(Ma)===!1)return;Aa.copy(r).invert(),ja.copy(e.ray).applyMatrix4(Aa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Na.fromBufferAttribute(l,n),le(Na,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Na.fromBufferAttribute(l,a),le(Na,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},Fa=class extends On{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends On{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},La=class extends On{constructor(e,t,n=Ue,r,i,a,o=Me,s=Me,c,l=et,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends La{constructor(e,t=Ue,n=301,r,i,a=Me,o=Me,s,c=et){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ba=class e extends ui{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Qr(c,3)),this.setAttribute(`normal`,new Qr(l,3)),this.setAttribute(`uv`,new Qr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Va=class e extends ui{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Qr(u,3)),this.setAttribute(`normal`,new Qr(d,3)),this.setAttribute(`uv`,new Qr(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class e extends Va{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=class e extends ui{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Qr(i,3)),this.setAttribute(`normal`,new Qr(i.slice(),3)),this.setAttribute(`uv`,new Qr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Wa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){l(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(m(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(m(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ga=new G,Ka=new G,qa=new ue,Ja=new ue,Ya=new ue,Xa=class extends Wa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ka.subVectors(r[0],r[1]).add(r[0]),c=Ka);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ga.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ga),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),qa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ja.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ya.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(qa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ja.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ya.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qa.calc(s),Ja.calc(s),Ya.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Za=class e extends Ua{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qa=class e extends Ua{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$a=class e extends ui{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Qr(p,3)),this.setAttribute(`normal`,new Qr(m,3)),this.setAttribute(`uv`,new Qr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},eo=class e extends ui{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Qr(p,3)),this.setAttribute(`normal`,new Qr(m,3)),this.setAttribute(`uv`,new Qr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},to=class extends yi{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new J(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},no={clone:de,merge:fe},ro=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ao=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ro,this.fragmentShader=io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=de(e.uniforms),this.uniformsGroups=me(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new kn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends ao{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},so=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},co=class extends so{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return m(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return d(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){d(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lo=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Zt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},fo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},po=class extends fo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qt,endingEnd:qt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jt:i=e,o=2*t-n;break;case Yt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Jt:a=e,s=2*n-t;break;case Yt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mo=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ho=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends fo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ce(n,t,g,y,r);i[p]=xe(x,o,_,b,m)}return i}},_o=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ge(t,this.TimeBufferType),this.values=ge(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ge(e.times,Array),values:ge(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_e(e.settings)&&(n.settings={inTangents:ge(e.settings.inTangents,Array),outTangents:ge(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ut:t=this.InterpolantFactoryMethodDiscrete;break;case Wt:t=this.InterpolantFactoryMethodLinear;break;case Gt:t=this.InterpolantFactoryMethodSmooth;break;case Kt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return l(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ut;case this.InterpolantFactoryMethodLinear:return Wt;case this.InterpolantFactoryMethodSmooth:return Gt;case this.InterpolantFactoryMethodBezier:return Kt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_e(this.settings)&&(B(this.settings.inTangents,e),B(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_e(this.settings)&&(we(this.settings.inTangents,e),we(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(u(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(u(`KeyframeTrack: Track is empty.`,this),e=!1);let o=null;for(let t=0;t!==a;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){u(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(o!==null&&o>r){u(`KeyframeTrack: Out of order keys.`,this,t,r,o),e=!1;break}o=r}if(r!==void 0&&i(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){u(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_e(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}},_o.prototype.ValueTypeName=``,_o.prototype.TimeBufferType=Float32Array,_o.prototype.ValueBufferType=Float32Array,_o.prototype.DefaultInterpolation=Wt,vo=class extends _o{constructor(e,t,n){super(e,t,n)}},vo.prototype.ValueTypeName=`bool`,vo.prototype.ValueBufferType=Array,vo.prototype.DefaultInterpolation=Ut,vo.prototype.InterpolantFactoryMethodLinear=void 0,vo.prototype.InterpolantFactoryMethodSmooth=void 0,yo=class extends _o{constructor(e,t,n,r){super(e,t,n,r)}},yo.prototype.ValueTypeName=`color`,bo=class extends _o{constructor(e,t,n,r){super(e,t,n,r)}},bo.prototype.ValueTypeName=`number`,xo=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},So=class extends _o{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}},So.prototype.ValueTypeName=`quaternion`,So.prototype.InterpolantFactoryMethodSmooth=void 0,Co=class extends _o{constructor(e,t,n){super(e,t,n)}},Co.prototype.ValueTypeName=`string`,Co.prototype.ValueBufferType=Array,Co.prototype.DefaultInterpolation=Ut,Co.prototype.InterpolantFactoryMethodLinear=void 0,Co.prototype.InterpolantFactoryMethodSmooth=void 0,wo=class extends _o{constructor(e,t,n,r){super(e,t,n,r)}},wo.prototype.ValueTypeName=`vector`,To=class{constructor(e=``,t=-1,n=[],r=Xt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=p(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ee(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(_o.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ve(o);o=ye(o,1,c),s=ye(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new bo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}},Eo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(V(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!V(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Do=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Oo=new Do,ko=class{constructor(e){this.manager=e===void 0?Oo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},ko.DEFAULT_MATERIAL_NAME=`__DEFAULT`,Ao={},jo=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends ko{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Eo.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ao[e]!==void 0){Ao[e].push({onLoad:t,onProgress:n,onError:r});return}Ao[e]=[],Ao[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&l(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ao[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new jo(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Eo.add(`file:${e}`,t);let n=Ao[e];delete Ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ao[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},No=new WeakMap,Po=class extends ko{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,o=Eo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(o),i.manager.itemEnd(e)},0);else{let e=No.get(o);e===void 0&&(e=[],No.set(o,e)),e.push({onLoad:t,onError:r})}return o}let s=a(`img`);function c(){u(),t&&t(this);let n=No.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}No.delete(this),i.manager.itemEnd(e)}function l(t){u(),r&&r(t),Eo.remove(`image:${e}`);let n=No.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}No.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function u(){s.removeEventListener(`load`,c,!1),s.removeEventListener(`error`,l,!1)}return s.addEventListener(`load`,c,!1),s.addEventListener(`error`,l,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Eo.add(`image:${e}`,s),i.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Fo=class extends ko{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Zi,o=new Mo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?u(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Zi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?Ae:t.wrapS,e.wrapT=t.wrapT===void 0?Ae:t.wrapT,e.magFilter=t.magFilter===void 0?Fe:t.magFilter,e.minFilter=t.minFilter===void 0?Fe:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Le),t.mipmapCount===1&&(e.minFilter=Fe),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Io=class extends ko{constructor(e){super(e)}load(e,t,n,r){let i=new On,a=new Po(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Lo=class extends or{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ro=class extends Lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(or.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zo=new q,Bo=new G,Vo=new G,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=Re,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new kn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bo),Vo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new G,Wo=new hn,Go=new G,Ko=class extends or{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Wo,Go),Go.x===1&&Go.y===1&&Go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Wo,Go.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Wo,Go),Go.x===1&&Go.y===1&&Go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Wo,Go.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qo=new G,Jo=new W,Yo=new W,Xo=class extends Ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qo.x,qo.y).multiplyScalar(-e/qo.z),qo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qo.x,qo.y).multiplyScalar(-e/qo.z)}getViewSize(e,t){return this.getViewBounds(e,Jo,Yo),t.subVectors(Yo,Jo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zo=class extends Ho{constructor(){super(new Xo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qo=class extends Lo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(or.DEFAULT_UP),this.updateMatrix(),this.target=new or,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Zo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$o=class extends Ho{constructor(){super(new Xo(90,1,.5,500)),this.isPointLightShadow=!0}},es=class extends Lo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new $o}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ts=class extends Ko{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ns=class extends Ho{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(or.DEFAULT_UP),this.updateMatrix(),this.target=new or,this.shadow=new ns}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},is=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},as=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},os=new WeakMap,ss=class extends ko{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&l(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&l(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Eo.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{os.has(a)===!0?(r&&r(os.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Eo.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),os.set(s,t),Eo.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Eo.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cs=-90,ls=1,us=class extends or{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xo(cs,ls,e,t);r.layers=this.layers,this.add(r);let i=new Xo(cs,ls,e,t);i.layers=this.layers,this.add(i);let a=new Xo(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new Xo(cs,ls,e,t);o.layers=this.layers,this.add(o);let s=new Xo(cs,ls,e,t);s.layers=this.layers,this.add(s);let c=new Xo(cs,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ds=class extends Xo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fs=`\\[\\]\\.:\\/`,ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),ms=`[^\\[\\]\\.:\\/]`,hs=`[^`+fs.replace(`\\.`,``)+`]`,gs=`((?:WC+[\\/:])*)`.replace(`WC`,ms),_s=`(WCOD+)?`.replace(`WCOD`,hs),vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ms),ys=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ms),bs=RegExp(`^`+gs+_s+vs+ys+`$`),xs=[`material`,`materials`,`bones`,`map`],Ss=class{constructor(e,t,n){let r=n||Cs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ps,``)}static parseTrackName(e){let t=bs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){l(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){u(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){u(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){u(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){u(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){u(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){u(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){u(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){u(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){u(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){u(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Cs.Composite=Ss,Cs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cs.prototype.GetterByBindingType=[Cs.prototype._getValue_direct,Cs.prototype._getValue_array,Cs.prototype._getValue_arrayElement,Cs.prototype._getValue_toArray],Cs.prototype.SetterByBindingTypeAndVersioning=[[Cs.prototype._setValue_direct,Cs.prototype._setValue_direct_setNeedsUpdate,Cs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_array,Cs.prototype._setValue_array_setNeedsUpdate,Cs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_arrayElement,Cs.prototype._setValue_arrayElement_setNeedsUpdate,Cs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_fromArray,Cs.prototype._setValue_fromArray_setNeedsUpdate,Cs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?l(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`)}));function Ts(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Es(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}function Ds(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new Ba(1,1,1),new ao({name:`BackgroundCubeMaterial`,uniforms:de(kl.backgroundCube.uniforms),vertexShader:kl.backgroundCube.vertexShader,fragmentShader:kl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ml),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new $a(2,2),new ao({name:`BackgroundMaterial`,uniforms:de(kl.background.uniforms),vertexShader:kl.background.vertexShader,fragmentShader:kl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Al,he(e)),n.buffers.color.setClear(Al.r,Al.g,Al.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Os(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ks(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function As(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=c(u);d!==u&&(l(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&l(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&l(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function js(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _i,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Ms(e,t,n){return new Nl(e,{minFilter:Le,generateMipmaps:t,type:Ge,colorSpace:$t,depthBuffer:n})}function Ns(e,t,n){return new ao({name:e,uniforms:t,vertexShader:Ol.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ps(){return Ns(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ll}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fs(){return Ns(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Is(){return Ns(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Il}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ls(){return Ns(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rs(){return Ns(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&d(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Zr:Xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hs(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Us(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:u(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ws(e,t,n){let r=new WeakMap,i=new kn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Mn(h,p,m,u);g.type=We,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}function Ks(e,t,n,r,i,a){let o=new jn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ui;u.setAttribute(`position`,new Qr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Qr([0,2,0,0,2,0],2));let d=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new ts(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new jn(t,n,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),c=new jn(t,n,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new La(t,n),a===!0&&(l.format=tt,l.type=Je)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ul[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function qs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Xl[i];if(a===void 0&&(a=new Float32Array(i),Xl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Js(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ys(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xs(e,t){let n=Zl[t];n===void 0&&(n=new Int32Array(t),Zl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2fv(this.addr,t),Ys(n,t)}}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Js(n,t))return;e.uniform3fv(this.addr,t),Ys(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4fv(this.addr,t),Ys(n,t)}}function tc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;eu.set(r),e.uniformMatrix2fv(this.addr,!1,eu),Ys(n,r)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;$l.set(r),e.uniformMatrix3fv(this.addr,!1,$l),Ys(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Ql.set(r),e.uniformMatrix4fv(this.addr,!1,Ql),Ys(n,r)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2iv(this.addr,t),Ys(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3iv(this.addr,t),Ys(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4iv(this.addr,t),Ys(n,t)}}function cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2uiv(this.addr,t),Ys(n,t)}}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3uiv(this.addr,t),Ys(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4uiv(this.addr,t),Ys(n,t)}}function fc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fc(Gl):Wl,n.setTexture2D(t||a,i)}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Jl,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fc(Kl):Yl,n.setTextureCube(t||a,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ql,i)}function _c(e){switch(e){case 5126:return Zs;case 35664:return Qs;case 35665:return $s;case 35666:return ec;case 35674:return tc;case 35675:return nc;case 35676:return rc;case 5124:case 35670:return ic;case 35667:case 35671:return ac;case 35668:case 35672:return oc;case 35669:case 35673:return sc;case 5125:return cc;case 36294:return lc;case 36295:return uc;case 36296:return dc;case 35678:case 36198:case 36298:case 36306:case 35682:return pc;case 35679:case 36299:case 36307:return mc;case 35680:case 36300:case 36308:case 36293:return hc;case 36289:case 36303:case 36311:case 36292:return gc}}function vc(e,t){e.uniform1fv(this.addr,t)}function yc(e,t){let n=qs(t,this.size,2);e.uniform2fv(this.addr,n)}function bc(e,t){let n=qs(t,this.size,3);e.uniform3fv(this.addr,n)}function xc(e,t){let n=qs(t,this.size,4);e.uniform4fv(this.addr,n)}function Sc(e,t){let n=qs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cc(e,t){let n=qs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wc(e,t){let n=qs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tc(e,t){e.uniform1iv(this.addr,t)}function Ec(e,t){e.uniform2iv(this.addr,t)}function Dc(e,t){e.uniform3iv(this.addr,t)}function Oc(e,t){e.uniform4iv(this.addr,t)}function kc(e,t){e.uniform1uiv(this.addr,t)}function Ac(e,t){e.uniform2uiv(this.addr,t)}function jc(e,t){e.uniform3uiv(this.addr,t)}function Mc(e,t){e.uniform4uiv(this.addr,t)}function Nc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fc(Gl):Wl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Jl,a[e])}function Fc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fc(Kl):Yl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ic(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ql,a[e])}function Lc(e){switch(e){case 5126:return vc;case 35664:return yc;case 35665:return bc;case 35666:return xc;case 35674:return Sc;case 35675:return Cc;case 35676:return wc;case 5124:case 35670:return Tc;case 35667:case 35671:return Ec;case 35668:case 35672:return Dc;case 35669:case 35673:return Oc;case 5125:return kc;case 36294:return Ac;case 36295:return jc;case 36296:return Mc;case 35678:case 36198:case 36298:case 36306:case 35682:return Nc;case 35679:case 36299:case 36307:return Pc;case 35680:case 36300:case 36308:case 36293:return Fc;case 36289:case 36303:case 36311:case 36292:return Ic}}function Rc(e,t){e.seq.push(t),e.map[t.id]=t}function zc(e,t,n){let r=e.name,i=r.length;for(iu.lastIndex=0;;){let a=iu.exec(r),o=iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Rc(n,l===void 0?new tu(s,e,t):new nu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ru(s),Rc(n,e)),n=e}}}function Bc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function Vc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Hc(e){xn._getMatrix(cu,xn.workingColorSpace,e);let t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case en:return[t,`LinearTransferOETF`];case tn:return[t,`sRGBTransferOETF`];default:return l(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Uc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vc(e.getShaderSource(t),r)}return i}function Wc(e,t){let n=Hc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}function Gc(e,t){let n=lu[t];return n===void 0?(l(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Kc(){return xn.getLuminanceCoefficients(uu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${uu.x.toFixed(4)}, ${uu.y.toFixed(4)}, ${uu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function qc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Xc).join(`
`)}function Jc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Yc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xc(e){return e!==``}function Zc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function $c(e){return e.replace(du,el)}function el(e,t){let n=Ol[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return $c(n)}function tl(e){return e.replace(fu,nl)}function nl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function il(e){return pu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}function al(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:mu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}function ol(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:hu[e.combine]||`ENVMAP_BLENDING_NONE`}function sl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=il(n),d=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=al(n),p=ol(n),m=qc(n),h=Jc(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Xc).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Xc).join(`
`),v.length>0&&(v+=`
`)):(_=[rl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Xc).join(`
`),v=[rl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ol.tonemapping_pars_fragment,n.toneMapping===0?``:Gc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ol.colorspace_pars_fragment,Wc(`linearToOutputTexel`,n.outputColorSpace),Kc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Xc).join(`
`)),o=$c(o),o=Zc(o,n),o=Qc(o,n),s=$c(s),s=Zc(s,n),s=Qc(s,n),o=tl(o),s=tl(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=Bc(i,i.VERTEX_SHADER,b),C=Bc(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),d=!0,f=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(d=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=Uc(i,S,`vertex`),n=Uc(i,C,`fragment`);u(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(f=!1):l(`WebGLProgram: Program Info Log:`,o);f&&(t.diagnostics={runnable:d,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new au(i,g),E=Yc(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,ou)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=su++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}function cl(e){return e===1030||e===37490||e===36285}function ll(e,t,n,r,i,a){let o=new Wn,s=new _u,c=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&l(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=kl[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,z=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=z&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,B=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=me&&!!i.transmissionMap,V=me&&!!i.thicknessMap,De=!!i.gradientMap,H=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Ne={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?Me.length-1:null,envMapSize:R?Me[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&cl(i.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:z,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:B,specularColorMap:we,specularIntensityMap:Te,transmission:me,transmissionMap:Ee,thicknessMap:V,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:ee&&m(i.aoMap.channel),lightMapUv:te&&m(i.lightMap.channel),bumpMapUv:ne&&m(i.bumpMap.channel),normalMapUv:re&&m(i.normalMap.channel),displacementMapUv:ie&&m(i.displacementMap.channel),emissiveMapUv:ae&&m(i.emissiveMap.channel),metalnessMapUv:oe&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:B&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:Ee&&m(i.transmissionMap.channel),thicknessMapUv:V&&m(i.thicknessMap.channel),alphaMapUv:H&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||z),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(F||H),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=kl[t];n=no.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new sl(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function ul(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function dl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||dl),r.length>1&&r.sort(t||fl),i.length>1&&i.sort(t||fl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ml(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new pl,e.set(t,[i])):n>=r.length?(i=new pl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function hl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function gl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}function _l(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vl(e){let t=new hl,n=gl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new q,o=new q;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_l);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yl(e){let t=new vl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function bl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yl(e),t.set(n,[a])):r>=i.length?(a=new yl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}function xl(e,t,n){let r=new pa,i=new W,a=new W,o=new kn,s=new lo,c=new uo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ao({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:bu,fragmentShader:xu}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new ui;h.setAttribute(`position`,new Yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Y(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(l(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){l(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){l(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new jn(i.x,i.y,{format:it,type:Ge,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new La(i.x,i.y,We),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=et,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Me,f.map.depthTexture.magFilter=Me}else u.isPointLight?(f.map=new Nl(i.x),f.map.depthTexture=new Ra(i.x,Ue)):(f.map=new jn(i.x,i.y),f.map.depthTexture=new La(i.x,i.y,Ue)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=et,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=Fe,f.map.depthTexture.magFilter=Fe):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Me,f.map.depthTexture.magFilter=Me);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tu.setFromMatrixPosition(u.matrixWorld),e.position.copy(Tu),Eu.copy(e.position),Eu.add(Su[t]),e.up.copy(Cu[t]),e.lookAt(Eu),e.updateMatrixWorld(),n.makeTranslation(-Tu.x,-Tu.y,-Tu.z),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),x(n,s,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,s),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new jn(i.x,i.y,{format:it,type:Ge}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sl(e,t){function n(){let t=!1,n=new kn,r=null,i=new kn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=F>=1);let L=null,R={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new kn().fromArray(ee),re=new kn().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),oe(e.CULL_FACE),fe(0);function oe(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function se(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function z(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,d){if(t===0)_===!0&&(se(e.BLEND),_=!1);else if(_===!1&&(oe(e.BLEND),_=!0),t!==5){if(t!==v||d!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:u(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:u(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:u(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:u(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=d}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(ue[n],ue[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function pe(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function he(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ge(t){t!==A&&(P&&e.lineWidth(t),A=t)}function _e(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ve(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+N-1),L!==t&&(e.activeTexture(t),L=t)}function be(t,n,r){r===void 0&&(r=L===null?e.TEXTURE0+N-1:L);let i=R[r];i===void 0&&(i={type:void 0,texture:void 0},R[r]=i),(i.type!==t||i.texture!==n)&&(L!==r&&(e.activeTexture(r),L=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function xe(){let t=R[L];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function B(){try{e.texSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function V(){try{e.texStorage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function H(){try{e.texImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function ke(t){return f[t]===void 0?e.getParameter(t):f[t]}function Ae(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function je(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function Me(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},L=null,R={},p={},c={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:se,bindFramebuffer:z,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:H,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:V,texStorage3D:De,texSubImage2D:B,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:je,viewport:Me,reset:Fe}}function Cl(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new W,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):a(`canvas`)}function x(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),l(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&l(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];l(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||l(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&c&&(u=c.R16_EXT),i===e.SHORT&&c&&(u=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&c&&(u=c.RG16_EXT),i===e.SHORT&&c&&(u=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(u=c.RGB16_EXT),i===e.SHORT&&c&&(u=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?en:xn.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(u=c.RGBA16_EXT),i===e.SHORT&&c&&(u=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,l(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){M(e.target)}function j(e){N(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),P(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function N(e){e.removeEventListener(`dispose`,j),k(e),I(e)}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],s.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)l(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)l(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[ke]:e.REPEAT,[Ae]:e.CLAMP_TO_EDGE,[je]:e.MIRRORED_REPEAT},re={[Me]:e.NEAREST,[Ne]:e.NEAREST_MIPMAP_NEAREST,[Pe]:e.NEAREST_MIPMAP_LINEAR,[Fe]:e.LINEAR,[Ie]:e.LINEAR_MIPMAP_NEAREST,[Le]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&l(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=R(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let u=oe(t,a),d=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=a.colorSpace===``?null:xn.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=x(a.image,!1,i.maxTextureSize);t=ve(a,t);let r=o.convert(a.format,a.colorSpace),p=o.convert(a.type),h=T(a.internalFormat,r,p,a.normalized,a.colorSpace,a.isVideoTexture);ae(c,a);let g,_=a.mipmaps,v=a.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=D(a,t);if(a.isDepthTexture)h=E(a.format===tt,a.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,null));else if(a.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data);a.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&z(a,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,p,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],a.format!==1023){if(r!==null){if(v){if(b){if(a.layerUpdates.size>0){let t=De(g.width,g.height,a.format,a.type);for(let o of a.layerUpdates){let a=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,g.width,g.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,p,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],a.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,p,g.data):r===null?l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(a.layerUpdates.size>0){let i=De(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,p,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,p,t.data)}else if(a.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,p,t.data);else if(a.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,h,r,p,g);a.generateMipmaps=!1}else if(v){if(y){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,p,t);S(a)&&a.mipmapsAutoUpdate===!0&&C(c),f.__version=d.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function le(t,a,s){if(a.image.length!==6)return;let c=oe(t,a),u=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xn.getPrimaries(xn.workingColorSpace),r=a.colorSpace===``?null:xn.getPrimaries(a.colorSpace),f=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(a.image[e],!0,i.maxCubemapSize):h[e]=m?a.image[e].image:a.image[e],h[e]=ve(a,h[e]);let g=h[0],_=o.convert(a.format,a.colorSpace),v=o.convert(a.type),y=T(a.internalFormat,_,v,a.normalized,a.colorSpace),b=a.isVideoTexture!==!0,w=d.__version===void 0||c===!0,O=u.dataReady,k=D(a,g);ae(e.TEXTURE_CUBE_MAP,a);let A;if(a.isDepthTexture){if(y=E(a.format===tt,a.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,b&&w){A.length>0&&k++;let t=ye(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(a)&&a.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ue(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);ge(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=s.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=s.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&l(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):u(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&l(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ae(c,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),S(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):M(t))}_.clear(),m.clear()}}function wl(e,t){function n(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}function Tl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,he(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ju.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Mu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function El(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(h(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?l(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):l(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:v}}function Dl(){return Pu===null&&(Pu=new Zi(Nu,16,16,it,Ge),Pu.name=`DFG_LUT`,Pu.minFilter=Fe,Pu.magFilter=Fe,Pu.wrapS=Ae,Pu.wrapT=Ae,Pu.generateMipmaps=!1,Pu.needsUpdate=!0),Pu}var Ol,X,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Z=t((()=>{ws(),Ol={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},kl={basic:{uniforms:fe([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Ol.meshbasic_vert,fragmentShader:Ol.meshbasic_frag},lambert:{uniforms:fe([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Ol.meshlambert_vert,fragmentShader:Ol.meshlambert_frag},phong:{uniforms:fe([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ol.meshphong_vert,fragmentShader:Ol.meshphong_frag},standard:{uniforms:fe([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ol.meshphysical_vert,fragmentShader:Ol.meshphysical_frag},toon:{uniforms:fe([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Ol.meshtoon_vert,fragmentShader:Ol.meshtoon_frag},matcap:{uniforms:fe([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Ol.meshmatcap_vert,fragmentShader:Ol.meshmatcap_frag},points:{uniforms:fe([X.points,X.fog]),vertexShader:Ol.points_vert,fragmentShader:Ol.points_frag},dashed:{uniforms:fe([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ol.linedashed_vert,fragmentShader:Ol.linedashed_frag},depth:{uniforms:fe([X.common,X.displacementmap]),vertexShader:Ol.depth_vert,fragmentShader:Ol.depth_frag},normal:{uniforms:fe([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Ol.meshnormal_vert,fragmentShader:Ol.meshnormal_frag},sprite:{uniforms:fe([X.sprite,X.fog]),vertexShader:Ol.sprite_vert,fragmentShader:Ol.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ol.background_vert,fragmentShader:Ol.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Ol.backgroundCube_vert,fragmentShader:Ol.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ol.cube_vert,fragmentShader:Ol.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ol.equirect_vert,fragmentShader:Ol.equirect_frag},distance:{uniforms:fe([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ol.distance_vert,fragmentShader:Ol.distance_frag},shadow:{uniforms:fe([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Ol.shadow_vert,fragmentShader:Ol.shadow_frag}},kl.physical={uniforms:fe([kl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Ol.meshphysical_vert,fragmentShader:Ol.meshphysical_frag},Al={r:0,b:0,g:0},jl=new q,Ml=new K,Ml.set(-1,0,0,0,1,0,0,0,1),Nl=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ba(5,5,5),i=new ao({name:`CubemapFromEquirect`,uniforms:de(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Fe),new us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pl=256,Fl=3,Il=20,Ll=256,Rl=16,zl=3,Bl=new G,Vl=new J,Hl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new Y(new Ba(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vl));let h=new us(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ls(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pl,j(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ms(e,!1,!1),n=Math.log2(e)-Fl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ms(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ls()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ps(),this._integrationMaterial=Fs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ll*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Is());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}},Ul={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`},Wl=new On,Gl=new La(1,1),Kl=new Ra(1),ql=new Mn,Jl=new Nn,Yl=new Fa,Xl=[],Zl=[],Ql=new Float32Array(16),$l=new Float32Array(9),eu=new Float32Array(4),tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_c(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lc(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g,au=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);zc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}},ou=37297,su=0,cu=new K,lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},uu=new G,du=/^[ \t]*#include +<([\w\d./]+)>/gm,fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,pu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},mu={302:`ENVMAP_MODE_REFRACTION`},hu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`},gu=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=gu++,this.code=e,this.usedTimes=0}},yu=0,bu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Su=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Cu=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],wu=new q,Tu=new G,Eu=new G,Du=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ou=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ao({vertexShader:Du,fragmentShader:Ou,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new $a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ku,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new W,w=null,T=null,E=new Xo;E.viewport=new kn;let D=new Xo;D.viewport=new kn;let O=[E,D],k=new ds,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new lr,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new lr,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new lr,x[e]=t),t.getHandSpace()};function M(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,j=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&l(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&l(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?tt:et,a=v.stencil?Je:Ue);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new jn(f.textureWidth,f.textureHeight,{format:$e,type:Re,depthTexture:new La(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new jn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:Re,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;F(k,i);for(let e=0;e<a.length;e++)F(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),I(e,k,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let L=null;function R(t,i){if(u=i.getViewerPose(c||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new Xo,o.layers.enable(n),o.viewport=new kn,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new za,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ee=new Ts;ee.setAnimationLoop(R),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},ju=new q,Mu=new K,Mu.set(-1,0,0,0,1,0,0,0,1),Nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pu=null,Fu=class{constructor(e={}){let{canvas:t=o(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Re}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let y=_,b=new Set([ot,at,rt]),x=new Set([Re,Ue,Ve,Je,Ke,qe]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,N=null,P=null,F=null;this._outputColorSpace=Qt;let I=0,L=0,R=null,ee=-1,te=null,ne=new kn,re=new kn,ie=null,ae=new J(0),oe=0,se=t.width,z=t.height,ce=1,le=null,ue=null,de=new kn(0,0,se,z),fe=new kn(0,0,se,z),pe=!1,me=new pa,he=new ha,ge=!1,_e=!1,ve=new q,ye=new G,be=new kn,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return R===null?ce:1}let B=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,V,De,H,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,ze,Be,He,We,Ye,Xe,Ze,Qe,$e;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),B===null){let t=`webgl2`;if(B=we(t,e),B===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),u(`WebGLRenderer: `+e.message),e}function et(){Te=new Bs(B),Te.init(),Ze=new wl(B,Te),Ee=new As(B,Te,e,Ze),V=new Sl(B,Te),Ee.reversedDepthBuffer&&g&&V.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),F=B.createFramebuffer(),De=new Us(B),H=new ul,Oe=new Cl(B,Te,V,H,Ee,Ze,De),ke=new zs(A),Ae=new Es(B),Qe=new Os(B,Ae),je=new Vs(B,Ae,De,Qe),Me=new Gs(B,je,Ae,Qe,De),We=new Ws(B,Ee,Oe),ze=new js(H),Ne=new ll(A,ke,Te,Ee,Qe,ze),Pe=new Tl(A,H),Fe=new ml,Ie=new bl(Te),He=new Ds(A,ke,V,Me,v,d),Be=new xl(A,Me,Ee),$e=new El(B,De,Ee,V),Ye=new ks(B,Te,De),Xe=new Hs(B,Te,De),De.programs=Ne.programs,A.capabilities=Ee,A.extensions=Te,A.properties=H,A.renderLists=Fe,A.shadowMap=Be,A.state=V,A.info=De}y!==1009&&(k=new Ks(y,t.width,t.height,c,r,i));let tt=new Au(A,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(se,z,!1))},this.getSize=function(e){return e.set(se,z)},this.setSize=function(e,n,r=!0){tt.isPresenting?l(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,z=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*ce,z*ce).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,z=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)u(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){l(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),V.viewport(ne.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),V.scissor(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){V.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=b.has(t)}if(e){let e=R.texture.type,t=x.has(e),n=He.getClearColor(),r=He.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferuiv(B.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,B.clearBufferiv(B.COLOR,0,C))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),He.dispose(),Fe.dispose(),Ie.dispose(),Oe.dispose(),H.dispose(),ke.dispose(),Me.dispose(),je.dispose(),Qe.dispose(),$e.dispose(),Ne.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,mt),tt.removeEventListener(`sessionend`,ht),gt.stop()};function nt(e){e.preventDefault(),s(`WebGLRenderer: Context Lost.`),j=!0}function it(){s(`WebGLRenderer: Context Restored.`),j=!1;let e=De.autoReset,t=Be.enabled,n=Be.autoUpdate,r=Be.needsUpdate,i=Be.type;et(),De.autoReset=e,Be.enabled=t,Be.autoUpdate=n,Be.needsUpdate=r,Be.type=i}function st(e){u(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),H.remove(e)}function ut(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Ae.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),ge===!0&&ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=Ie.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),_e=this.localClippingEnabled,ge=ze.init(this.clippingPlanes,_e),ge===!0&&ze.setGlobalState(this.clippingPlanes,t),M!==null&&Be.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new Ts;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,tt.setAnimationLoop(e),e===null?gt.stop():gt.start()},tt.addEventListener(`sessionstart`,mt),tt.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){u(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=k!==null&&(R===null||n)&&k.begin(A,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,R),E=Ie.get(e,O.length),E.init(t),E.state.textureUnits=Oe.getTextureUnits(),O.push(E),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,on,t.reversedDepth),_e=this.localClippingEnabled,ge=ze.init(this.clippingPlanes,_e),T=Fe.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,A.sortObjects)}_t(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(le,ue),Se=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Se&&He.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ze.beginShadows();let i=E.state.shadowsArray;if(Be.render(i,e,t),ge===!0&&ze.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Se&&He.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(T,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Se&&He.render(e),vt(T,e,t)}R!==null&&L===0&&(Oe.updateMultisampleRenderTarget(R),Oe.updateRenderTargetMipmap(R)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),Qe.resetDefaultState(),ee=-1,te=null,O.pop(),O.length>0?(E=O[O.length-1],Oe.setTextureUnits(E.state.textureUnits),ge===!0&&ze.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=Me.update(e),a=e.material;a.visible&&T.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,be.z,s,t)}}else a.visible&&T.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),ge===!0&&ze.setGlobalState(A.clippingPlanes,n),r&&V.viewport(ne.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new jn(1,1,{generateMipmaps:!0,type:e?Ge:Re,minFilter:Le,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ae),oe=A.getClearAlpha(),oe<1&&A.setClearColor(0xffffff,.5),A.clear(),Se&&He.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),ge===!0&&ze.setGlobalState(A.clippingPlanes,r),bt(e,n,r),Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),A.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=xe);let r=H.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ne.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ze.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=au.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=xe),Oe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?A.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=E.state.lights;if(ge===!0&&(_e===!0||e!==te)){let t=e===te&&r.id===ee;ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ze.numPlanes||v.numIntersection!==ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(V.useProgram(S.program)&&(C=!0,T=!0,D=!0),r.id!==ee&&(ee=r.id,T=!0),C||te!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Oe),y.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Oe),y.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Oe),y.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Oe)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,Oe))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,Oe),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,Oe),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,Oe));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&We.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Dl()),T){if(O.setValue(B,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Ot(k,D),a&&r.fog===!0&&Pe.refreshFogUniforms(k,a),Pe.refreshMaterialUniforms(k,r,ce,z,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}au.upload(B,Tt(v),k,Oe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(au.upload(B,Tt(v),k,Oe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,S),$e.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,I=t,L=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,V.viewport(ne),V.scissor(re),V.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)Oe.setupRenderTarget(e);else if(o.__hasExternalTextures)Oe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Oe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Oe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(ce).floor(),re.copy(fe).multiplyScalar(ce).floor(),ie=pe;if(n!==0&&(r=N),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ne),V.scissor(re),V.setScissorTest(ie),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function At(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let m=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,m);let h=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await f(B,h,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Oe.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(Oe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Oe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,P),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Oe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Oe.setTextureCube(e,0):e.isData3DTexture?Oe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Oe.setTexture2DArray(e,0):Oe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){I=0,L=0,R=null,V.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}}})),Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu=t((()=>{Iu=`modulepreload`,Lu=function(e,t){return new URL(e,t).href},Ru={},zu={},Bu=function(e){return e.pathname.endsWith(`.css`)},Vu=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Hu=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Lu(t,n);let r=s(t),i=Bu(r);return Vu(Ru,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?zu[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Iu,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete zu[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(zu[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})}}));function Wu(e){let t={type:e.extensions.has(`EXT_color_buffer_float`)?Ge:Re},n=new jn(1,1,{...t,samples:Math.min(2,e.capabilities.maxSamples)});n.depthTexture=new La(1,1,Ue);let r=Array.from({length:5},()=>new jn(1,1,{...t,depthBuffer:!1})),i=new hr,a=new ts(-1,1,1,-1,0,1),o=new Y(new $a(2,2));o.frustumCulled=!1,i.add(o);let s={depthMap:{value:n.depthTexture},frustum:{value:new kn},source:{value:n.texture},delta:{value:new W},first:{value:!1}};r.forEach((e,t)=>s[`g`+t]={value:e.texture});let c=e=>new ao({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v; uniform sampler2D source; uniform vec2 delta;
`+e}),l=c(`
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
    }`),u=c(`
    uniform sampler2D g0,g1,g2,g3,g4;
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
      vec3 base=texture2D(source,v).rgb*occlusion(v);
      vec3 bloom=texture2D(g0,v).rgb*.085+texture2D(g1,v).rgb*.105+
        texture2D(g2,v).rgb*.116+texture2D(g3,v).rgb*.13+texture2D(g4,v).rgb*.14;
      vec3 x=max(base+bloom*.59,vec3(0.));
      x*=1.0-.23*smoothstep(.13,.57,dot(v-.5,v-.5));
      x=x*(1.+x*.17)/(1.+x*.91);
      x=pow(max(x,vec3(0.)),vec3(.465));
      x=1.05*x-.018;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      gl_FragColor=vec4(x+(grain-.5)*.016,1.);
    }`),d=new W;return{resize(){e.getDrawingBufferSize(d),n.setSize(d.x,d.y),r.forEach((e,t)=>e.setSize(Math.max(1,d.x>>t+1),Math.max(1,d.y>>t+1)))},begin(){e.setRenderTarget(n),e.clear()},end(t){s.frustum.value.set(t.near,t.far,t.projectionMatrix.elements[0]*.5,t.projectionMatrix.elements[5]*.5);let c=n;o.material=l;for(let t of r)s.source.value=c.texture,s.delta.value.set(1/c.width,1/c.height),s.first.value=c===n,l.uniformsNeedUpdate=!0,e.setRenderTarget(t),e.render(i,a),c=t;s.source.value=n.texture,o.material=u,e.setRenderTarget(null),e.render(i,a)}}}var Gu=t((()=>{Z()}));function Ku(e,t,n,r=1/0,i=0){let a=null,o=r,s=[t.x,t.y,t.z],c=[n.x,n.y,n.z];e:for(let t of e){let e=0,n=o;for(let r=0;r<3;r++){let a=s[r],o=c[r],l=t.lo[r]-i,u=t.hi[r]+i;if(Math.abs(o)<1e-8){if(a<l||a>u)continue e}else{let t=(l-a)/o,r=(u-a)/o;if(e=Math.max(e,Math.min(t,r)),n=Math.min(n,Math.max(t,r)),e>n)continue e}}e<o&&(a=t,o=e)}return a?{box:a,dist:o,point:t.clone().addScaledVector(n,o)}:null}function qu(e,t,n,r,i=1){let a=$u(n),o=ed(n),s=a.clone().multiplyScalar(Math.cos(r)).setY(Math.sin(r));if(r>.29){let n=Ku(e,t,s,96);if(n?.box.attach&&n.dist>7&&n.point.y>t.y+5)return n}let c=[],l=t.clone().addScaledVector(a,34).addScaledVector(o,i*8);for(let n of e){if(!n.attach||n.hi[1]<t.y+6)continue;let e=new G(Qu(l.x,n.lo[0]+.25,n.hi[0]-.25),Math.min(n.hi[1]-.25,t.y+Qu(31+r*21,19,55)),Qu(l.z,n.lo[2]+.25,n.hi[2]-.25)).sub(t),s=e.length(),u=e.dot(a),d=e.dot(o);if(u<1||s>104||Math.abs(d)>u*2+7)continue;let f=Math.abs(u-33)*.8+Math.abs(d-i*9)*.74+Math.abs(e.y-33)*.48+Math.max(0,16-e.y)*2;c.push({cost:f,v:e.normalize()})}c.sort((e,t)=>e.cost-t.cost);for(let{v:n}of c){let r=Ku(e,t,n,96);if(r?.box.attach&&r.point.y>t.y+5&&r.dist>7)return r}return null}function Ju(){return{p:rd.clone(),v:new G,ground:!0,rope:null,hand:-1,delay:0,coyote:.12,wall:null,hp:100,hit:0,grace:0,blade:0,fire:0,land:0}}function Yu(e,t=!1){e.rope&&(e.rope=null,e.v.y=Math.min(32,Math.max(e.v.y,t?8:-12)+(t?10:3.4)),e.delay=t?.18:.04)}function Xu(e,t,n,r){let{p:i,v:a}=e;e.ground=!1,e.wall=null;let o=.39;function s(t){a.y<-21&&(e.land=Math.min(1,-a.y/43)),a.y<-38&&(e.hp=Math.max(0,e.hp-Math.min(22,(-a.y-38)*1.5)),e.hit=.32,e.grace=4),i.y=t+1,a.y=0,e.ground=!0}i.y<1&&s(0);for(let c of t){let t=i.x-c.x,l=i.z-c.z,u=c.w*.5+o-Math.abs(t),d=c.d*.5+o-Math.abs(l);if(u<=0||d<=0||i.y-1>=c.hi[1]||i.y+1<=c.lo[1])continue;if(i.y-1-a.y*r>=c.hi[1]-.07&&a.y<=0){s(c.hi[1]);continue}if(i.y+1-a.y*r<=c.lo[1]+.02&&a.y>0){i.y=c.lo[1]-1,a.y=0;continue}let f=u<d?new G(Math.sign(t)||1,0,0):new G(0,0,Math.sign(l)||1);i.addScaledVector(f,Math.min(u,d));let p=Math.max(0,-a.dot(f));a.addScaledVector(f,p),c.attach&&n.dot(f)<-.32&&(e.wall=f,a.y=Math.max(a.y,Math.min(25,12+p*.62)),i.y>c.hi[1]-.55&&a.addScaledVector(f,-6),e.ground=!1)}}function Zu(e,t,n,r,i=()=>{}){let{p:a,v:o}=e,s=$u(t.yaw),c=ed(t.yaw),l=s.clone().multiplyScalar(t.z).addScaledVector(c,t.x).normalize();for(let t of[`hit`,`grace`,`delay`,`blade`,`fire`,`land`])e[t]=Math.max(0,e[t]-r);if(e.grace||(e.hp=Math.min(100,e.hp+r*6)),e.coyote=e.ground?.115:Math.max(0,e.coyote-r),t.swing||Yu(e),t.jump&&=(e.rope?(Yu(e,!0),o.addScaledVector(s,5),i(`leap`)):e.wall?(o.addScaledVector(e.wall,15),o.y=19,i(`leap`)):e.coyote&&(o.y=16,e.ground=!1,e.coyote=0,i(`leap`)),!1),!e.rope&&t.swing&&!e.delay){let r=qu(n,a,t.yaw,t.pitch,-e.hand);r?(e.hand=-e.hand,e.rope={...r,length:r.dist,age:0},(e.ground||e.wall)&&(o.y=Math.max(o.y,13),o.addScaledVector(c,Qu(r.point.clone().sub(a).dot(c)*.42,-9,9))),o.dot(s)<17&&o.addScaledVector(s,Math.min(13,17-o.dot(s))),e.ground=!1,e.coyote=0,i(`catch`)):e.delay=.075}let u=e.rope;if(u){u.age+=r;let e=a.clone().sub(u.point),t=e.length();e.normalize();let n=Qu(3.4+(13-a.y)*.74,3.4,14);u.length=Math.max(5,Math.min(u.length,t+.65)-n*r),o.y-=26*r;let i=l.lengthSq()?l:s;if(o.addScaledVector(i,r*(o.dot(i)<31?22:8)),o.addScaledVector(c,-o.dot(c)*r*2.1),t>=u.length-.1){let t=o.dot(e);if(t>-n){o.addScaledVector(e,-n-t);let r=o.dot(c),i=Qu(r,-9,9)-r;Math.abs(i)>0&&e.y<-.18&&(o.addScaledVector(c,i),o.y-=i*c.dot(e)/e.y)}}a.y<5&&o.y<2&&(o.y+=r*48)}else if(e.ground){let e=Math.hypot(o.x,o.z),t=l.multiplyScalar(Math.max(12,e-19*r));o.x=U.damp(o.x,t.x,12,r),o.z=U.damp(o.z,t.z,12,r),o.y-=32*r}else if(o.y-=(t.dive?73:28)*r,l.lengthSq()){o.addScaledVector(l,r*(o.dot(l)<14?23:4));let e=l.clone().cross(td);o.addScaledVector(e,-o.dot(e)*r*1.6)}if(o.clampLength(0,t.dive?52:43),a.addScaledVector(o,r),u){let e=a.clone().sub(u.point),t=e.length();t>u.length&&a.addScaledVector(e,(u.length-t)/t)}if(Xu(e,n,l,r),u){let t=u.point.clone().sub(a),r=t.length();(Ku(n,a,t.clone().normalize(),r-.08)||r<4||u.age>2.25||t.y<1||u.age>.26&&t.dot(s)<-6&&o.y>0)&&Yu(e)}if(Math.abs(a.x)>334||Math.abs(a.z)>334)for(let e of[`x`,`z`])Math.abs(a[e])>334&&(a[e]=Math.sign(a[e])*334,o[e]*=-.25)}var Qu,$u,ed,td,nd,rd,id,ad=t((()=>{Z(),Qu=U.clamp,$u=e=>new G(Math.sin(e),0,-Math.cos(e)),ed=e=>new G(Math.cos(e),0,Math.sin(e)),td=new G(0,1,0),nd=1/120,rd=new G(-9.7,39,10.5),id=(e,t,n,r,i,a,o=!0)=>({x:e,y:t,z:n,w:r,h:i,d:a,lo:[e-r/2,t-i/2,n-a/2],hi:[e+r/2,t+i/2,n+a/2],attach:o})}));function od(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function sd(){let e=od(33),t=[],n=[],r=[];function i(e,i,a,o,s,c=0,l=!0){let u=id(e,c+s/2,i,a,s,o,l);return r.push(u),l?t.push(u):n.push(u),u}for(let t=-6;t<6;t++)for(let n=-6;n<6;n++){let r=t*52+26,a=n*52+26,o=28+Math.floor(e()*7),s=29+Math.floor(e()*6),c=22+Math.round(e()**1.55*103);t===-1&&n===0?i(r,a,34,34,38):((t===0||t===-1)&&n<0&&(c=[0,56,74,44,81,62,90][-n]-(t===-1?14:0)),t===1&&n===-2&&(c=137),t===-2&&n===-3&&(c=121),t===1&&n===-4&&(c=152),t===0&&n===0&&(c=68),t===-2&&n===1&&(c=32),t===2&&n===-2&&(c=34),t===0&&n===-3&&(c=29),t===1&&n===1||t===-2&&n===-1||t===2&&n===2||(c>88&&e()<.6?(i(r,a,o,s,42),i(r,a,o-6,s-6,c-42,42)):i(r,a,o,s,c)))}for(let[e,t,n,r]of[[0,-78,21],[0,78,17],[104,-26,25],[-104,130,33],[-156,-78,18],[156,78,22],[-52,-182,20],[78,-52,23,1],[-78,104,17,1],[26,156,22,1]])i(e,t,r?7:34,r?34:7,1.6,n-1.6,!1);return i(-156,0,5.5,648,1.7,13,!1),i(0,-156,648,5.5,1.7,17,!1),{towers:t,decks:n,boxes:r}}var cd=t((()=>{ad()}));function ld(e,t){let n=e.attributes.position.count,r=new Float32Array(3*n),i=new Float32Array(3*n),a=new Float32Array(4*n),[o,s]=fd[t.name]||[.4,0],c=[`paint`,`coat`].includes(t.name)?1:t.name===`skin`?2:t.name===`hair`?3:0;for(let e=0;e<n;e++)t.color.toArray(r,3*e),t.emissive.toArray(i,3*e),a.set([o,t.metalness,s,c],e*4);e.setAttribute(`color`,new Yr(r,3)),e.setAttribute(`glow`,new Yr(i,3)),e.setAttribute(`finish`,new Yr(a,4))}function ud(e,t){let n=[0xc28362,8866357,0xeab898,7750446,0xb06c4b,0xdb9d79],r=[1447200,3940641,2036240,4597804,3414311],i=new so({vertexColors:!0,roughness:.4,metalness:.18});return i.onBeforeCompile=e=>{e.uniforms.trim={value:new J(t)},e.uniforms.skin={value:new J(n[t%n.length])},e.uniforms.hair={value:new J(r[t%r.length])},e.vertexShader=`
      attribute vec4 finish;
      attribute vec3 glow;
      uniform vec3 trim,skin,hair;
      varying vec3 vGlow,vLocal,vSurface;
      `+e.vertexShader.replace(`#include <color_vertex>`,`
        #include <color_vertex>
        vGlow=glow;
        vLocal=position;
        vSurface=finish.xyz;
        if(finish.w>.5)vColor.rgb=finish.w>2.5?hair:(finish.w>1.5?skin:trim);
      `),e.fragmentShader=`
      varying vec3 vGlow,vLocal,vSurface;
      float fleck(vec3 p){
        p=fract(p*vec3(.1031,.1173,.0973));
        p+=dot(p,p.yzx+31.32);
        return fract((p.x+p.y)*p.z);
      }
      `+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
          #include <roughnessmap_fragment>
          float fade=1.-smoothstep(.001,.006,length(fwidth(vLocal)));
          float grit=(fleck(floor(vLocal*920.))-.5)*fade;
          roughnessFactor=vSurface.x;
          float grain=0.;
          if(vSurface.z>1.5&&vSurface.z<2.5){
            vec2 weave=vec2(vLocal.x+vLocal.z,vLocal.y+vLocal.z*.45)*1350.;
            float t=sin(weave.x+weave.y)*cos(weave.y-weave.x);
            grain=fade*t;
            diffuseColor.rgb*=.91+grain*.26+grit*.3;
            roughnessFactor+=grain*.105;
          }else if(vSurface.z>.5&&vSurface.z<3.5){
            roughnessFactor+=grit*.095;
            diffuseColor.rgb*=1.+grit*.16;
          }
        `).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=vSurface.y;`).replace(`#include <normal_fragment_maps>`,`
          #include <normal_fragment_maps>
          normal=normalize(normal+vec3(grain*.041+grit*.019,grain*.02,0.));
        `).replace(`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          totalEmissiveRadiance+=vGlow*4.;
        `)},i}function dd(e){let t=new Float32Array(524288);for(let e=0;e<256;e++)for(let n=0;n<512;n++){let r=n/512,i=e/256,a=.43+.31*Math.sin(Math.floor(r*36)*171.334)**2,o=i>a?[.9,1.06,1.48]:[.027,.044,.087];i<.47&&o.splice(0,3,.034,.029,.05),i<a&&i>.44&&(n*7+e*19)%31<7&&o.splice(0,3,.36,.29,.26),Math.abs(i-.68)<.029&&r>.13&&r<.46&&o.splice(0,3,4.3,7,10),Math.abs(r-.41)<.014&&i>.36&&i<.71&&o.splice(0,3,9,.67,.32),Math.abs(r-.72)<.017&&i>.43&&i<.81&&o.splice(0,3,2.8,5.1,8),Math.abs(i-.78)<.048&&r>.59&&r<.89&&o.splice(0,3,9.4,8.5,8.1),Math.abs(i-.47)<.013&&r>.82&&o.splice(0,3,7,.023,.24),t.set([...o,1],(e*512+n)*4)}let n=new Zi(t,512,256,$e,We);n.mapping=303,n.needsUpdate=!0;let r=new Hl(e),i=r.fromEquirectangular(n);return r.dispose(),n.dispose(),i.texture}var fd,pd=t((()=>{Z(),fd={lacquer:[.237,1],blood:[.29,1],graphite:[.32,1],chrome:[.17,0],steel:[.26,1],carbon:[.44,2],weave:[.59,2],knit:[.81,2],textile:[.63,2],coat:[.54,2],denimBlue:[.78,2],leather:[.52,1],rubber:[.7,1],gasket:[.72,0],paint:[.185,3],smoke:[.086,4],visor:[.14,4],glass:[.16,4],skin:[.6,1],satin:[.36,1],hair:[.56,2]}}));function md(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ui;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=hd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=hd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function hd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Yr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function gd(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var _d=t((()=>{Z()}));function vd(e){let t=new Map,n=new Map,r=e.clone();return yd(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function yd(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)yd(e.children[r],t.children[r],n)}var bd=t((()=>{}));function xd(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Sd(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}function Cd(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new so({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function wd(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Td(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Ed(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Dd(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Od(e){let t,n=e.extensions&&e.extensions[Fd.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+kd(n.attributes):e.indices+`:`+kd(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+kd(e.targets[n]);return t}function kd(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Ad(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function jd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}function Md(e,t,n){let r=t.attributes,i=new Ar;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=Ad(pf[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Ad(pf[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Nd(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=_f[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return xn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xn.workingColorSpace}" not supported.`),Td(e,t),Md(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Ed(e,t.targets,n)})}var Pd,Fd,Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,Zd,Qd,$d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf=t((()=>{Z(),_d(),bd(),Pd=class extends ko{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new zd(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new Zd(e)}),this.register(function(e){return new Qd(e)}),this.register(function(e){return new Ud(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new qd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Yd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new Id(e)}),this.register(function(e){return new $d(e,Fd.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new $d(e,Fd.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ef(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=is.extractUrlBase(e);a=is.resolveURL(t,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Mo(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===tf){try{a[Fd.KHR_BINARY_GLTF]=new af(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Fd.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Sf(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Fd.KHR_MATERIALS_UNLIT:a[t]=new Ld;break;case Fd.KHR_DRACO_MESH_COMPRESSION:a[t]=new of(i,this.dracoLoader);break;case Fd.KHR_TEXTURE_TRANSFORM:a[t]=new sf;break;case Fd.KHR_MESH_QUANTIZATION:a[t]=new cf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}},Fd={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Id=class{constructor(e){this.parser=e,this.name=Fd.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],$t);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new rs(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new es(s),o.distance=c;break;case`spot`:o=new Qo(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Td(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ld=class{constructor(){this.name=Fd.KHR_MATERIALS_UNLIT}getMaterialType(){return Oi}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],$t),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Qt))}return Promise.all(r)}},Rd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Ud=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_SHEEN}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],$t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Qt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_VOLUME}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],$t),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_IOR}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],$t),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Qt)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=Fd.EXT_MATERIALS_BUMP}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=Fd.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Sd(this.parser,e,this.name)===null?null:co}extendMaterialParams(e,t){let n=Sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=Fd.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Zd=class{constructor(e){this.parser=e,this.name=Fd.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Qd=class{constructor(e){this.parser=e,this.name=Fd.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},$d=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ef=class{constructor(e){this.name=Fd.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ff.TRIANGLES&&e.mode!==ff.TRIANGLE_STRIP&&e.mode!==ff.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new hn,s=new G(1,1,1),c=new la(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new ta(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ui,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new ta(t.array,t.itemSize,t.normalized))}or.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},tf=`glTF`,nf=12,rf={JSON:0x4e4f534a,BIN:5130562},af=class{constructor(e){this.name=Fd.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nf),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tf)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-nf,i=new DataView(e,nf),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===rf.JSON){let r=new Uint8Array(e,nf+a,t);this.content=n.decode(r)}else if(r===rf.BIN){let n=nf+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},of=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Fd.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=_f[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=_f[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=pf[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,$t,n)})})}},sf=class{constructor(){this.name=Fd.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cf=class{constructor(){this.name=Fd.KHR_MESH_QUANTIZATION}},lf=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},uf=new hn,df=class extends lf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return uf.fromArray(i).normalize().toArray(i),i}},ff={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:Me,9729:Fe,9984:Ne,9985:Ie,9986:Pe,9987:Le},hf={33071:Ae,33648:je,10497:ke},gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_f={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},vf={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},yf={CUBICSPLINE:void 0,LINEAR:Wt,STEP:Ut},bf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`},xf=new q,Sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ss(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return wd(i,a,r),Td(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Fd.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(is.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=gf[r.type],t=pf[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Yr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=gf[r.type],o=pf[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new di(f,u/s),t.cache.add(n,c)),p=new pi(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Yr(f,a,d);if(r.sparse!==void 0){let t=gf.SCALAR,n=pf[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Yr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=mf[n.magFilter]||1006,t.minFilter=mf[n.minFilter]||1008,t.wrapS=hf[n.wrapS]||1e3,t.wrapT=hf[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new On(e);t.needsUpdate=!0,n(t)}),t.load(is.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Td(e,a),e.userData.mimeType=a.mimeType||jd(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Fd.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Fd.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Fd.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ka,yi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ga,yi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return so}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Fd.KHR_MATERIALS_UNLIT]){let e=r[Fd.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],$t),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Qt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||bf.OPAQUE;if(l===bf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===bf.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Oi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Oi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Oi){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],$t)}return i.emissiveTexture!==void 0&&a!==Oi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Qt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Td(n,i),t.associations.set(n,{materials:e}),i.extensions&&wd(r,n,i),n})}createUniqueName(e){let t=Cs.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Fd.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Nd(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Od(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Fd.KHR_DRACO_MESH_COMPRESSION]?i(o):Nd(new ui,o,t),o.mode===ff.TRIANGLE_STRIP?e=e.then(e=>gd(e,1)):o.mode===ff.TRIANGLE_FAN&&(e=e.then(e=>gd(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Cd(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===ff.TRIANGLES||u.mode===ff.TRIANGLE_STRIP||u.mode===ff.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Yi(l,f):new Y(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===ff.LINES)d=new Da(l,f);else if(u.mode===ff.LINE_STRIP)d=new wa(l,f);else if(u.mode===ff.LINE_LOOP)d=new Oa(l,f);else if(u.mode===ff.POINTS)d=new Pa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Dd(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Td(d,i),u.extensions&&wd(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&wd(r,c[0],i),c[0];let l=new sr;i.extensions&&wd(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Xo(U.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ts(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Td(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ea(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new To(i,void 0,l);return Td(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,xf)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Xi:t.length>1?new sr:t.length===1?t[0]:new or,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Td(o,i),i.extensions&&wd(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new sr;n.name&&(i.name=r.createUniqueName(n.name)),Td(i,n),n.extensions&&wd(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(vd(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof yi||e instanceof On)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}vf[i.path]===vf.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(vf[i.path]){case vf.weights:l=bo;break;case vf.rotation:l=So;break;case vf.translation:case vf.scale:l=wo;break;default:l=n.itemSize===1?bo:wo}let u=r.interpolation===void 0?Wt:yf[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+vf[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Ad(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof So?df:lf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}}));async function wf(){let{scene:e}=await new Pd().loadAsync(`./models/cast.glb?v=2`),t={};e.updateMatrixWorld();for(let n of e.children){let e=t[n.name]={};for(let t of n.children){let r=[];t.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone().applyMatrix4(e.matrixWorld);ld(t,e.material),r.push(t)});let i=t.name.split(`_`)[1];e[i]=md(r);let a=[`courier`,`local`].includes(n.name)&&/^(arm|fore)/.test(i)?[i.endsWith(`L`)?-.21:.21,i.startsWith(`arm`)?1.39:1.145,0]:Mf[i]||[0,0,0];e[i].translate(-a[0],-a[1],-a[2])}}let n={};function r(e,t){let r=e+t;return n[r]?n[r]:n[r]=ud(e,t)}function i(e,n=0xffffff){let i=new sr,a={};for(let[o,s]of Object.entries(t[e])){let t=a[o]=new Y(s,r(e,n));t.position.fromArray(Mf[o]||[0,0,0]),i.add(t)}if(a.legR)for(let e of[`L`,`R`])a[`arm`+e]?.attach(a[`fore`+e]),a[`leg`+e].attach(a[`shin`+e]);if(a.sword&&(a.foreR.attach(a.sword),a.sword.visible=!1),e===`courier`||e===`local`)for(let e of[-1,1]){let t=e===1?`R`:`L`;a[`arm`+t].position.set(e*.21,1.39,0),a[`fore`+t].position.set(0,-.245,0)}return i.j=a,i}return{actor:i,library:t,material:r}}function Tf(e,t){let n=e.j;e.rotation.set(.025,Math.PI-.61,0),e.position.y=.009*Math.sin(t*1.85),n.body.rotation.y=.05,n.head.rotation.set(-.035,-.18+.025*Math.sin(t*.84),-.08);for(let e of[-1,1]){let r=e===1?`R`:`L`;n[`arm`+r].rotation.set(e===1?-.24:.02,0,e*(.255+.016*Math.sin(t*1.85))),n[`fore`+r].rotation.set(e===1?.53:.32,0,-e*.15),n[`leg`+r].rotation.set(.24*e,0,.24*e),n[`shin`+r].rotation.x=-.18}}function Ef(e,t,n,r,i){let a=e.j,o=Math.hypot(t.v.x,t.v.z),s=t.rope||!t.ground&&!t.wall,c=e.userData.heading??-n.yaw,l=Math.atan2(-t.v.x,-t.v.z),u;if(s)u=o>.05?l:c;else{let e=t.wall?Math.atan2(t.wall.x,t.wall.z):!t.fire&&!t.blade&&o>2?l:-n.yaw;u=c+Math.atan2(Math.sin(e-c),Math.cos(e-c))*(1-Math.exp(-i*19))}e.userData.heading=u;let d=t.ground||t.wall,f=d?Math.sin(r*14)*Qu((t.wall?16:o)/10,0,1):0;e.position.copy(t.p);let p=t.wall&&!t.rope?-.19:t.ground?-.14*o/14:t.rope?Qu(t.v.y/49,-.52,.51):n.dive?-1.25:-.31,m=t.rope?-t.hand*Qu(t.rope.age*1.6,0,.15):0,h=U.damp(e.userData.bank||0,m,11,i);e.userData.bank=h,e.rotation.set(p,u,h,`YXZ`),e.position.add(new kf(0,-.98,0).applyQuaternion(e.quaternion)),e.position.y+=(d?.055*Math.abs(f):0)-t.land*.15,a.body.rotation.set(0,!s&&t.blade?Math.sin(9*t.blade)*.56:0,0),a.head.rotation.set(-p*.55+n.pitch*.38,0,0),e.updateMatrixWorld();let g=1-Math.exp(-i*21);for(let r of[-1,1]){let i=r===1?`R`:`L`,o=a[`arm`+i],s=a[`fore`+i],c=t.rope&&t.hand===r,l=t.fire&&r===(t.rope?t.hand*-1:1),u=t.blade&&r===1,p=new hn;if(c||l){let r=c?t.rope.point.clone().sub(o.getWorldPosition(new kf)).normalize():$u(n.yaw).multiplyScalar(Math.cos(n.pitch)).setY(Math.sin(n.pitch));p.setFromUnitVectors(jf,r.applyQuaternion(e.quaternion.clone().invert()))}else u?p.setFromEuler(new Un(1,-1.45+t.blade*8,.28,`YXZ`)):p.setFromEuler(new Un(d?-.18-r*f*.96:-.63+r*.22,0,r*(d?.18:t.rope?.65:1.26)));o.quaternion.slerp(p,c||l?1:g),s.quaternion.slerp(c||l?Af:new hn().setFromAxisAngle(new kf(1,0,0),u?.31:d?.65+Math.abs(f)*.48:.35),g);let m=a[`leg`+i],h=a[`shin`+i];m.rotation.z=r*(d?.11:.24),m.rotation.x=U.lerp(m.rotation.x,d?.21+r*f*.96+t.land*.65:n.dive?.05:r===t.hand?1.03:-.13,g),h.rotation.x=U.lerp(h.rotation.x,d?-.19-Math.max(0,-f*r)*.93-t.land*1.2:n.dive?-.24:r===t.hand?-1.32:-.77,g)}a.sword.visible=t.blade>0,a.sword.scale.z=Qu(t.blade*16,.03,1)}function Df(e,t){return e.j[t===1?`foreR`:`foreL`].localToWorld(new kf(0,-.28,-.08))}function Of(e,t,n){for(let r of[-1,1]){let i=r===1?`R`:`L`,a=r*Math.sin(t);e.j[`leg`+i].rotation.x=(.18+a)*n;let o=e.j[`shin`+i];o&&(o.rotation.x=-n*(.22+Math.max(0,-Math.cos(t)*r)*1.05));let s=e.j[`arm`+i];s&&(s.rotation.set(-.13-a*n*.84,0,r*.12),e.j[`fore`+i].rotation.x=.29+n*.27)}e.j.head&&(e.j.head.rotation.y=Math.sin(.35*t)*.16)}var kf,Af,jf,Mf,Nf=t((()=>{pd(),Z(),Cf(),_d(),ad(),kf=G,Af=new hn,jf=new kf(0,-1,0),Mf={body:[0,1,0],head:[0,1.62,0],sword:[.24,.77,0]};for(let e of[-1,1]){let t=e<0?`L`:`R`;Mf[`arm`+t]=[e*.24,1.48,0],Mf[`fore`+t]=[e*.24,1.16,0],Mf[`leg`+t]=[e*.097,.95,0],Mf[`shin`+t]=[e*.097,.52,0]}}));function Pf(e,t){let{taxi:n}=e.library;return md([n.chassis,t?n.touring:n.coupe])}function Ff(e,t,n){let r=new sr;r.add(new Y(Pf(e,t),e.material(`taxi`,n)));for(let[t,n]of Rf){let i=new Y(e.library.wheel.hub,e.material(`wheel`,0));i.applyMatrix4(zf(t,n)),r.add(i)}return r}function If(e,t,n,r){let i=new la(t,n,r);return i.frustumCulled=!1,i.count=0,e.add(i),i}function Lf(e,t){let n=od(535),r=[],i=[2765890,0xff6605,7606835,556952,1524916,0xc40119,0xd8dadd,9470057],a=[Pf(t,!1),Pf(t,!0)],o=i.map((n,r)=>If(e,a[r%2],t.material(`taxi`,n),90)),s=If(e,t.library.wheel.hub,t.material(`wheel`,0),96),c=If(e,new Va(.36,.36,.23,14).rotateZ(Math.PI/2),new so({color:723985}),480),l=If(e,new $a(2.82,5.73).rotateX(-Math.PI/2),new ao({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){gl_FragColor=vec4(.002,.002,.003,(1.-smoothstep(.48,1.,max(abs(p.x),abs(p.y))))*.92);}`}),120),u=If(e,new $a(1.1,.82).rotateX(-Math.PI/2),new ao({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){gl_FragColor=vec4(.001,.003,.007,(1.-smoothstep(.07,1.,length(p)))*.9);}`}),410),d=If(e,new $a(2.45,4.6).rotateX(-Math.PI/2),new ao({transparent:!0,blending:2,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){vec2 q=vec2((p.x-.5)*2.,(p.y-.18)*1.25);float d=length(q);gl_FragColor=vec4(.21,.48,.69,.5*(1.-smoothstep(.03,.88,d)));}`}),240),f=[],p=new q,m=new G;for(let e of[!0,!1])for(let t of[-1,1])for(let r=-5;r<=5;r++)for(let i=0;i<12;i++){let a=r*52+(n()>.56?4.8:1.76)*t,s=(e?-Math.PI/2:0)+(t<0?Math.PI:0);f.push({across:e,s:t,lane:a,offset:i*52+(e?0:26),rotation:s,fleet:o[Math.floor(n()*o.length)]})}for(let a=0;a<410;a++){let o=t.actor(a%2?`local`:`courier`,i[(a+Math.floor(a/7))%8]);o.scale.setScalar((a%2?.982:.919)+n()*.06);let s=n()<.5?-1:1,c=a%2==0,l=(Math.floor(n()*11)-5)*52,u=(7.18+n()*1.08)*(n()<.5?1:-1),d=(1.1+n()*.75)*s,f=n()*640;o.rotation.y=(c?-Math.PI/2:0)+(s<0?Math.PI:0),r.push({obj:o,speed:d,way:l+u,across:c,offset:f}),e.add(o)}let h=new pa,g=new q,_=new ni(m,3.5),v=new q,y=[-1,1].map(e=>new q().makeTranslation(e*.72,.03,-3.41));return(e,t)=>{e.updateMatrixWorld(),h.setFromProjectionMatrix(g.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),s.count=c.count=l.count=d.count=0;let n=Rf.map(([e,n])=>zf(e,n,t*10.4/.36));for(let e of o)e.count=0;for(let{across:r,s:i,lane:a,offset:o,rotation:u,fleet:g}of f){let f=((t*10.4+o)%624-312)*i;m.set(r?f:a,0,r?a:-f);let b=m.distanceToSquared(e.position);if(b>137**2||!h.intersectsSphere(_))continue;p.makeRotationY(u).setPosition(m),g.setMatrixAt(g.count++,p);let x=b<1024?s:c;for(let e of n)x.setMatrixAt(x.count++,v.multiplyMatrices(p,e));l.setMatrixAt(l.count++,v.copy(p).setPosition(m.x,.026,m.z));for(let e of y)d.setMatrixAt(d.count++,v.multiplyMatrices(p,e))}for(let e of[...o,s,c,l,d])e.instanceMatrix.needsUpdate=!0;u.count=0;for(let{obj:n,speed:i,way:a,across:o,offset:s}of r){let r=((t*i+s)%640+640)%640-320;n.position.set(o?r:a,0,o?a:-r);let c=n.position.distanceToSquared(e.position);m.copy(n.position),m.y=1,n.visible=c<3364&&h.intersectsSphere(_),n.visible&&(u.setMatrixAt(u.count++,p.makeRotationY(n.rotation.y).setPosition(m.x,.017,m.z)),n.position.y=.021*Math.cos(t*i*8+s*2)),n.visible&&Of(n,t*Math.abs(i)*4+s,.47)}u.instanceMatrix.needsUpdate=!0}}var Rf,zf,Bf=t((()=>{Z(),cd(),Nf(),_d(),Rf=[[-1,-1],[-1,1],[1,-1],[1,1]],zf=(e,t,n=0)=>new q().makeRotationY(e===1?0:Math.PI).multiply(new q().makeRotationX(-n*e)).setPosition(e*.945,.36,t*1.48)}));function Vf(e,t,n){let r=new hr,i=new Xo(35,1,.07,100);r.environment=t,r.environmentIntensity=.64;let a=e=>document.getElementById(e),o=[[`LYNX R`,`01 / 06     ·     STREET COUPE`,Ff(e,!1,0xfe4106)],[`LYNX GT`,`02 / 06     ·     SPORT TOURER`,Ff(e,!0,2269884)],[`MAGNA-MAN`,`03 / 06     ·     IRON DUST SUIT`,e.actor(`hero`)],[`MERCENARY`,`04 / 06     ·     INTERDICTION UNIT`,e.actor(`merc`)],[`COURIER`,`05 / 06     ·     NEW MERIDIAN`,e.actor(`courier`,0xc51832)],[`CIVILIAN`,`06 / 06     ·     NEW MERIDIAN`,e.actor(`local`,0xcb690c)]];r.background=new J(791329),r.fog=new mr(1055792,.017);let s=new sr;r.add(s);let c=new ao({uniforms:{foot:{value:new W},turn:{value:0}},vertexShader:`varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`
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
      }`}),l=new Y(new $a(130,130).rotateX(-Math.PI/2),c);r.add(l,new Ro(0xd9e7ff,4866142,1.2));function u(e,t,n,i,a){let o=new rs(e,t);o.position.set(n,i,a),r.add(o),a>0&&(o.castShadow=!0,o.shadow.mapSize.set(1536,1536),Object.assign(o.shadow.camera,{left:-3.6,right:3.6,bottom:-3.6,top:3.6,near:.25,far:14}),o.shadow.normalBias=.004,o.shadow.bias=-17e-5,o.shadow.radius=2)}for(let[,,e]of o)e.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)});u(0xfff6ea,2.6,2,5,1),u(5040383,3.5,3,2,-4),u(0xff5936,3.2,-4,2,-2);let d=0,f,p,m,h=null;function g(e){d=(e+o.length)%o.length;let[t,n,r]=o[d];a(`modelName`).textContent=t,a(`modelLabel`).textContent=n,s.clear(),s.add(r),f=d<2?Math.PI+.92:Math.PI-.44,c.uniforms.foot.value.set(...d<2?[1.18,2.59]:[.44,.38]),p=1,m=2}a(`prevModel`).onclick=()=>g(d-1),a(`nextModel`).onclick=()=>g(d+1),a(`closeGallery`).onclick=n;let _=a(`gallery`);return _.onpointerdown=e=>{e.target.closest(`button`)||(h=e.clientX)},_.onpointermove=e=>{h!==null&&(f+=(e.clientX-h)*.009,h=e.clientX,m=4)},_.onpointerup=_.onpointercancel=_.onpointerleave=()=>h=null,_.onwheel=e=>{p=U.clamp(p+e.deltaY*65e-5,.59,1.38)},{scene:r,camera:i,open(){g(0)},step(e){g(d+e)},update(e,t){if(d===2){let t=o[d][2];Tf(t,e),t.rotation.y=0,t.j.legR.rotation.set(.07,0,.159),t.j.legL.rotation.set(.042,0,-.159),t.j.shinR.rotation.x=t.j.shinL.rotation.x=-.094,t.position.y=-.011}d>=3&&Of(o[d][2],e,.04),m-=t,m<=0&&h===null&&(f+=t*.14),s.rotation.y=f,c.uniforms.turn.value=f,i.aspect=innerWidth/innerHeight;let n=d<2,r=(n?6.52:4.03)*p*Math.max(1,(n?1.63:.87)/i.aspect),a=n?.68:1;i.position.set(0,a+r*(n?.205:.063),r),i.lookAt(0,a,0),i.updateProjectionMatrix()}}}var Hf=t((()=>{Z(),Bf(),Nf()}));function Uf(e,t,n){let r=od(995),i=new Map,a=new or;function o(e,t,n,r,o=0,s=1,c=1,l=1,u=0){i.has(e)||i.set(e,[]),a.position.set(t,n,r),a.rotation.set(0,o,u,`YXZ`),a.scale.set(s,c,l),a.updateMatrix(),i.get(e).push(a.matrix.clone())}let s={frame:1844531,slab:3754073,ledge:1186599,cyan:6154238,rose:0xff235e,hot:0xffb158},c=[];for(let e of t.towers){let{x:n,z:i,w:a,d:s,h:l}=e,u=e.lo[1],d=e.hi[1],f=!t.towers.some(t=>t.x===n&&t.z===i&&t.y>e.y),p=Math.floor(r()*4),m=[`rose`,`cyan`,`hot`,`cyan`][p],h=[8.9,16.3,11.6,14.2][p];if(f&&d>66&&r()>.43){let e=.64+r()*.46;o(`lantern`,n,d,i,0,e,e,e),t.boxes.push(id(n,d+e*2.6,i,e*14,e*5.2,e*14,!1)),p===1&&o(`spire`,n,d+e*7.82,i)}f&&(n!==130||i!==-78)&&(o(`plant`,n-6.5,d,i+7),t.boxes.push(id(n-6.5,d+.96,i+7,4.1,1.92,3.2,!1)));for(let e=0;e<4;e++){let t=e*Math.PI/2,g=Math.cos(t),_=Math.sin(t),v=e%2?s:a,y=(e,r,c,l,u=1,d=1,f=1,p=0)=>o(e,n-_*(a/2+l)+r*g,c,i-g*(s/2+l)-r*_,t,u,d,f,p);for(let e of[-1,1]){let t=e*(v/2-.97),n=u||5.78;y(p===2?`flute`:`buttress`,t,n,-.083,p===2?.55:.85,(d-n)/(p===2?10:9.7),.73),p===3&&y(`frame`,e*v*.27,(d+n)/2,.14,.54,d-n,.49)}if((p===0||p===2)&&y(`flute`,v*.125,u||6,-.075,.89,(l-(u?0:6))/10,.87),y(`frame`,0,d-.26,.038,v,.44,.48),y(`ledge`,0,d-.96,.067,v,.39,.59),f)for(let e of[-1,1])y(`rose`,e*(v/2-.55),d+.075,-.46,.189,.17,.19);for(let e=d-h;e>u+7.5;e-=h)if(y(`frame`,0,e,.18,v+.14,.64,.69),y(`slab`,0,e+.31,.22,v+.24,.08,.79),y(`ledge`,0,e-.55,.045,v,.44,.16),p===2||p===1){y(m,v*.32,e-.093,.55,v*.24,.057,.086);for(let t=0;t<4;t++)y(`ledge`,-v*.32,e+.47+t*.167,.18,v*.15,.105,.66)}if(u===0){y(`frame`,0,5.56,.16,v,1.63,.34),y(`ledge`,0,4.73,.57,v+.2,.18,1.48),y(m,0,4.61,.97,v-.67,.067,.17);for(let e=-2;e<=2;e++)y(`frame`,e*v/5,2.36,.18,.31,4.72,.43);y(`lightbox`,v*.3,0,.58,.9,.93,.9),y(`streetlight`,-v*.23,0,1.11),r()>.75&&c.push([n-_*(a/2+1),i-g*(s/2+1),t,v])}}}for(let[e,t,n,i]of c){let a=6+r()*2;for(let r=0;r<9;r++){let s=i/9,c=(r-4)*s,l=4*c/i**2;o(`ledge`,e+Math.cos(n)*c,a+c*l,t-Math.sin(n)*c,n,s*1.03,.051,.051,Math.atan(l*2))}}for(let e of t.decks){let t=Math.max(e.w,e.d),n=e.w>e.d?0:Math.PI/2,r=e.hi[1];for(let i of[-1,1]){let a=e.x+Math.sin(n)*i*(Math.min(e.w,e.d)/2-.11),s=e.z+Math.cos(n)*i*(Math.min(e.w,e.d)/2-.11);o(`frame`,a,r+.69,s,n,t,.12,.15),o(`frame`,a,r+.27,s,n,t,.09,.11);for(let e=1;e<t;e+=3.36)o(`slab`,a+Math.cos(n)*(e-t/2),r+.355,s-Math.sin(n)*(e-t/2),n,.067,.71,.154);o(`ledge`,a,r-1.52,s,n,t,.4,.53),o(`cyan`,a,r-1.71,s,n,t,.068,.48)}}for(let[t,r]of i){let i=n.library.city[t]||(t===`spire`?n.library.spire.crown:null),a=i?n.material(`city`,0xffffff):[`cyan`,`hot`,`rose`].includes(t)?new Oi({color:new J(s[t]).multiplyScalar(2.65)}):new so({color:s[t],metalness:.66,roughness:.42}),o=new la(i||new Ba,a,r.length);r.forEach((e,t)=>o.setMatrixAt(t,e)),e.add(o)}}var Wf=t((()=>{Z(),cd(),ad()}));function Gf(e,t){let n=od(923),r=document.createElement(`canvas`);r.width=1024,r.height=2048;let i=r.getContext(`2d`),a=[`VECTOR`,`SYNTH`,`MOON`,`RAMEN`,`CIRCUIT`,`HALO`,`PARALLAX`,`METRO`],o=[`#fa365d`,`#40dfef`,`#9777ff`,`#ff7447`,`#afe45c`,`#36bdfc`,`#fd4d98`,`#ffca59`];i.textAlign=`center`;for(let e=0;e<8;e++){let t=e*240,n=o[e];i.fillStyle=`#101126`,i.fillRect(0,t,1024,240),i.fillStyle=n,i.fillRect(0,t,1024,8),i.fillRect(0,t+231,1024,9),i.fillRect(0,t,218,240),i.fillStyle=`#130f24`,i.beginPath(),i.arc(109,t+117,83,0,Math.PI*2),i.fill(),i.fillStyle=n,i.font=`bold italic 105px Arial`,i.fillText(a[e][0],106,t+151),i.font=`bold 139px Arial`,i.shadowColor=n,i.shadowBlur=14,i.fillText(a[e],607,t+156,657),i.shadowBlur=0;for(let e=0;e<5;e++)i.fillRect(304+e*133,t+185,102,4)}i.fillStyle=`#12182b`,i.fillRect(0,1920,1024,128),i.fillStyle=`#65f4ff`,i.fillRect(0,1953,1024,64);let s=new Ia(r);s.colorSpace=Qt,s.anisotropy=4;let c=[],l=[];function u(e,t,n,r,i,a,o){let s=new $a(e,t),l=s.attributes.uv;for(let e=0;e<4;e++){let t=o===8?1960+l.getY(e)*46:240*o+1+(1-l.getY(e))*238;l.setXY(e,.005+.99*l.getX(e),1-t/2048)}s.rotateY(a),s.translate(n,r,i),c.push(s)}for(let e of t)if(!(e.lo[1]>.1))for(let t=0;t<4;t++){let r=t*Math.PI/2,i=Math.sin(r),a=Math.cos(r),o=e.x+i*(e.w*.5+.408),s=e.z+a*(e.d*.5+.408),c=(n()-.5)*15;u(8.4,1.82,o+c*a,5.77,s-c*i,r,Math.floor(n()*8));for(let e of[-11,11]){let t=o+a*e+i*.6,n=s-i*e+a*.6;l.push(new Ba(.19,3.58,.19).translate(t,1.79,n)),u(.14,2.82,t+i*.127,2,n+a*.127,r,8)}}e.add(new Y(md(c),new Oi({map:s}))),e.add(new Y(md(l),new Oi({color:1250600})))}var Kf=t((()=>{Z(),_d(),cd()})),qf,Jf,Yf,Xf,Zf,Qf=t((()=>{qf=`
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float grid(float t,float width){
  float aa=clamp(fwidth(t)*.55,.00001,.2);
  return 1.-smoothstep(width-aa,width+aa,abs(fract(t+.5)-.5));
}
vec3 fogLight(vec3 dir,float y){
  float key=pow(max(0.,dot(dir,normalize(vec3(.18,.19,-1.)))),7.);
  float loft=smoothstep(8.,145.,y);
  vec3 c=mix(vec3(.048,.125,.225),vec3(.105,.157,.265),loft);
  c+=vec3(.66,.206,.109)*key*loft;
  return c;
}`,Jf=`
varying vec3 vD;
uniform float time;
uniform float sunX;
${qf}
float clouds(vec2 p){
  mat2 m=mat2(1.66,-1.09,1.09,1.66);
  float f=0.,a=.61;
  for(int i=0;i<6;i++){
    f+=a*noise(p);
    p=m*p+vec2(3.6,7.1);a*=.51;
  }
  return f;
}
void main(){
  vec3 d=normalize(vD);
  vec3 sun=normalize(vec3(sunX,.237,-1.));
  float r=length(d-sun), y=max(0.,d.y);
  float glow=exp(-r*2.7);
  vec3 warm=vec3(1.25,.42,.169);
  vec3 sky=mix(vec3(.275,.341,.46),vec3(.012,.047,.123),smoothstep(.04,.46,y));
  sky=mix(sky,vec3(.002,.006,.021),smoothstep(.39,.93,y));
  sky+=warm*glow*1.13;
  vec2 plane=d.xz/max(.09,y+.08);
  vec2 p=plane*vec2(2.03,2.6)+vec2(time*.006,0.);
  float vapor=clouds(p);
  float mask=smoothstep(.41,.815,vapor)*smoothstep(.015,.18,y);
  vec3 shade=mix(vec3(.046,.074,.131),vec3(.13,.095,.163),glow);
  shade+=warm*pow(glow,1.5)*max(.0,1.14-vapor);
  shade+=vec3(.13,.146,.196)*(1.-smoothstep(.21,.48,y));
  sky=mix(sky,shade,mask*.95);
  sky+=vec3(.93,.47,.32)*glow*mask*(1.-mask)*1.95;
  float cover=1.-smoothstep(.68,.88,vapor);
  sky+=vec3(1.,.617,.357)*cover*(4.9*(1.-smoothstep(.066,.068,r))+1.8*exp(-r*15.));
  sky+=vec3(.94,.66,.46)*exp(-abs(d.y-.21)*26.)*glow*.16;
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*360.;
  sky+=step(.998,hash(floor(stars)))*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.22,.65,y)*.75;
  gl_FragColor=vec4(mix(fogLight(d,0.),sky,smoothstep(-.24,.14,d.y)),1.);
}`,Yf=`
varying vec3 vP;
flat varying vec3 vN,vData;
varying vec4 vClip;
attribute vec3 data;
void main(){
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`,Xf=`
varying vec3 vP;
flat varying vec3 vN,vData;
${qf}
// Window recesses project onto the back wall, ceiling, or side of a virtual room.
vec3 interior(vec2 f,vec3 ray,vec2 tile,vec3 lamp,float seed){
  vec2 move=ray.xy/max(.08,ray.z)*vec2(1.27,.75);
  vec2 cover=mix(f,1.-f,step(vec2(0),move))/max(abs(move),vec2(.0001));
  float stop=min(1.,min(cover.x,cover.y));
  vec2 hit=f+move*stop;
  float ceiling=step(.998,hit.y);
  float back=step(.999,stop);
  vec3 walls=mix(vec3(.032,.045,.057),lamp*.43,back);
  float shelf=step(.63,hash(floor(hit*vec2(7.,1.))+tile));
  float rooms=step(.19,hit.y)*step(hit.y,.63)*back;
  walls*=1.-rooms*shelf*.65;
  walls+=lamp*ceiling*(.15+1.81*step(.82,fract(stop*2.8)));
  walls+=lamp*step(stop,.03)*.047;
  walls+=lamp*.68*step(.812,hit.y)*back;
  walls*=.47+.53*smoothstep(.05,.45,hit.y);
  return walls;
}
void main(){
  float dist=length(cameraPosition-vP);
  vec3 dir=normalize(vP-cameraPosition);
  float seed=vData.x, top=vData.y, kind=vData.z, y=vP.y;
  vec3 c;
  vec3 accent=seed<.44?vec3(.026,1.19,2.19):seed<.74?vec3(2.35,.037,.178):
    seed<.88?vec3(.64,.16,2.35):vec3(1.84,.391,.057);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz;
    float grit=hash(floor(p*107.));
    float rain=noise(p*.64)*.66+noise(p*3.68)*.29+grit*.05;
    float seam=clamp(grid(p.x/3.,.0046)+grid(p.y/6.,.0025),0.,1.);
    vec3 deck=vec3(.031,.045,.063)*(1.-.64*seam)*(.78+.43*grit);
    c=deck+vec3(.052,.071,.112)*smoothstep(.41,.59,rain)*pow(1.-abs(dir.y),2.);
    c+=vec3(.072,.15,.28)*grid(p.x/13.,.004)*grid(p.y/6.,.36);
    c+=vec3(.18,.117,.027)*grid((p.x+p.y)*.76,.16)*grid(p.y/26.,.0053);
    if(kind==1.)c*=.58+.31*grid(p.y*4.,.24);
    if(kind>1.)c+=accent*.027;
    if(vN.y<0.)c*=.15;
  }else{
    vec3 tangent=vec3(vN.z,0.,-vN.x);
    float u=dot(tangent,vP);
    float h=3.16+.84*fract(seed*7.);
    float w=1.29+1.33*fract(seed*31.);
    vec2 uv=vec2(u/w,(y-top)/h);
    vec2 f=fract(uv),tile=floor(uv);
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed*153.));
    float suite=hash(vec2(floor(uv.x/3.),tile.y)+seed*11.);
    float transom=seed<.26?.12:seed<.72?.27:.087;
    float glass=(1.-grid(uv.x,.017))*smoothstep(transom-.015,transom+.015,f.y)*(1.-grid(uv.y,.018));
    vec3 mirror=reflect(dir,vN);
    float sunset=pow(max(0.,dot(mirror,normalize(vec3(.21,.22,-1.)))),12.);
    float reflected=hash(vec2(floor((mirror.x+mirror.z)*39.),seed));
    float high=smoothstep(.012,.48,mirror.y+(.05-reflected*.41));
    float streak=noise(vec2(u*.345,y*.042));
    vec3 metal=mix(vec3(.006,.01,.019),vec3(.053,.064,.097),seed)*(.62+streak*.48);
    vec3 sky=mix(vec3(.013,.055,.137),vec3(.62,.264,.164),sunset);
    vec3 base=metal*.46+sky*(.08+high*.82)*(.64+streak*.3);
    base+=vec3(.009,.013,.022)*bay;
    c=mix(metal*.72,base,glass);
    float lit=smoothstep(.46,.72,suite*.38+bay*.18+floorLit*.44);
    vec3 lamp=bay>.55?vec3(1.,.583,.244):vec3(.295,.704,.99);
    if(suite<.53)lamp=mix(lamp,vec3(.95,.799,.65),.53);
    if(seed>.74)lamp=mix(lamp,vec3(.97,.328,.211),.4);
    vec3 room=lamp*(.26+.49*bay);
    if(kind>=0.&&dist<126.){
      room=interior(f,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),tile,lamp,seed);
      room*=.5+.64*bay;
    }
    float blinds=mix(1.,.43,grid(f.y*16.,.25)*step(.74,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.026*lit;
    c+=vec3(.052,.076,.112)*grid(uv.x-.023,.004)*(.36+high);
    c*=1.-.58*grid(uv.y-.04,.044);
    c+=vec3(.065,.087,.117)*grid(uv.y-.055,.0076);
    if(seed<.32)c=mix(c,metal*.42,grid(uv.x/6.,.055));
    if(seed>.62) c+=accent*grid((u+seed*72.)/17.,.005)*.64;
    if(seed>.29&&seed<.54)c+=accent*grid(uv.y/8.,.003)*.7;
    if(y<5.84){
      vec2 shopUV=vec2(u/3.36,y/4.82);
      vec2 pf=fract(shopUV);
      vec3 sub=interior(pf,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),floor(shopUV),accent,seed);
      c=(sub+accent*.058+sky*.17)*smoothstep(.1,.9,y);
      c+=accent*.27*step(.63,hash(floor(vec2(u*4.,y*2.))))*step(y,2.6);
      c*=1.-.93*grid(shopUV.x,.02);
      c+=accent*grid(shopUV.y,.009);
      if(y>4.91)c=metal*.3;
    }
    if(kind>1.)c=metal*(.5+grid(u*.33,.02))+.8*accent*(1.-smoothstep(.046,.115,abs(top-y-.46)));
    if(kind==1.)c=vec3(.038,.051,.074)*(.21+.78*grid(y*6.,.21));
    if(kind<0.)c=(base+lamp*glass*lit*.36)*.7;
    if(kind==0.)c+=accent*(1.-smoothstep(.048,.148,abs(top-y-.6)))*.92;
    c*=.79+.17*vN.z+.076*vN.x;
    c+=vec3(.015,.058,.163)*exp(-y/16.);
  }
  float haze=1.-exp(-dist*(kind<0.?.0043:.0039));
  gl_FragColor=vec4(mix(c,fogLight(dir,y),haze*haze*.94),1.);
}`,Zf=`
varying vec3 vP;
varying vec4 vClip;
uniform sampler2D puddle;
uniform float reflected;
${qf}
void main(){
  vec2 p=vP.xz;
  vec2 uv=abs(mod(p+26.,52.)-26.);
  float side=min(uv.x,uv.y),other=max(uv.x,uv.y);
  float along=uv.x<uv.y?p.y:p.x;
  float fine=hash(floor(116.*p));
  float grit=noise(p*19.)*.48+fine*.52;
  float wet=noise(p*.43)*.67+noise(p*2.33)*.25+grit*.08;
  float broken=smoothstep(.25,.63,wet);
  float arrow=grid(along/5.,.26)*grid((side-3.4)/13.,.0036);
  vec3 c=vec3(.015,.024,.04)*(.48+grit);
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  if(other>7.7){
    c+=vec3(.41,.234,.048)*grid((side-.145)/8.,.005);
    c+=vec3(.31,.34,.37)*(arrow+grid((side-6.59)/11.,.007));
  }
  if(other>5.65&&other<7.47&&side<6.45)c+=vec3(.342,.37,.416)*grid(side*1.4,.235);
  if(side>6.9){
    float crack=max(grid(side/1.3,.005),grid(along/2.,.004));
    c=vec3(.045,.051,.069)*(1.-crack*.88)*(.57+grit);
    if(side<7.09)c=vec3(.19,.21,.23);
    c+=vec3(.29,.104,.032)*grid((side-7.48)*.14,.01)*grid(along*4.,.35);
  }
  vec2 screen=vClip.xy/vClip.w*.5+.5;
  vec2 smear=(vec2(grit,noise(p*4.))-.5)*(.074-.069*broken);
  vec2 at=vec2(screen.x,1.-screen.y)+smear;
  vec3 mirror=texture2D(puddle,at).rgb;
  vec3 dir=normalize(vP-cameraPosition);
  float fresnel=pow(1.-abs(dir.y),3.);
  c+=mirror*(.11+.65*fresnel)*(.21+.75*broken)*reflected;
  c+=vec3(.013,.071,.176)*exp(-abs(side-7.)*.58)*wet;
  c+=vec3(.151,.011,.052)*exp(-abs(side-7.)*.76)*noise(p*.23);
  c+=vec3(.092,.118,.14)*pow(max(0.,cos(along*.24166)),8.)*exp(-abs(side-5.)*.39);
  gl_FragColor=vec4(mix(c,fogLight(dir,0.),1.-exp(-.0045*length(cameraPosition-vP))),1.);
}`}));function $f(e,t,n){let r=document.createElement(`canvas`);r.width=1024,r.height=1024;let i=r.getContext(`2d`),a=[`ION`,`NOVA`,`KAI`,`AXIS`,`ZEN`,`LUX`,`ARC`,`NEO`];for(let e=0;e<8;e++){let t=128*e,n=[`#fd265e`,`#16ddf6`,`#ff7442`,`#995cff`][e%4];i.fillStyle=n,i.fillRect(t,0,128,1024),i.fillStyle=`#10112b`,i.fillRect(t+5,7,118,1010),i.fillStyle=n,i.textAlign=`center`,i.fillRect(t+16,30,96,106),i.fillStyle=`#12152a`,i.font=`bold 63px Arial`,i.fillText(`0`+(e+1),t+64,104),i.fillStyle=n,i.font=`900 118px Arial`,i.shadowColor=n,i.shadowBlur=13,a[e].split(``).forEach((e,n)=>i.fillText(e,t+64,307+n*151,110)),i.shadowBlur=0;for(let e=0;e<6;e++)i.fillRect(t+22,865+e*17,84,e%2?4:10)}let o=new Ia(r);o.colorSpace=Qt;let s=[];for(let e of t){if(n()>.6||e.h<25)continue;let t=Math.floor(n()*8),r=Math.min(26,e.h*.74),i=r/5.6,a=new $a(i,r),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setX(e,(t+.015+o.getX(e)*.97)/8);let c=n()>.54?0:Math.PI/2,l=n()>.5?1:-1,u=c?e.x+l*(e.w/2+.7):e.x-e.w*.28,d=c?e.z-e.d*.28:e.z+l*(e.d/2+.7);a.rotateY(c+(l<0?Math.PI:0)).translate(u,e.hi[1]-r*.62,d),s.push(a)}e.add(new Y(md(s),new Oi({map:o})))}function ep(e,t,n){e.fog=new mr(5323638,.005),e.add(new Ro(0xd1daff,0xff8095,1.65));let r=new rs(0xffd0b6,2.5);r.position.set(3,5,4),e.add(r);let i=new rs(9555967,2.4);i.position.set(-4,2,-4),e.add(i);let a={time:{value:0},sunX:{value:.28}},o=new Y(new eo(800,48,32),new ao({depthWrite:!1,side:1,uniforms:a,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Jf}));o.renderOrder=-1,e.add(o);let s=od(74),c=[];function l(e,t,n,r,i,a,o=0,l=s()){let u=new Ba(r,i,a).translate(e,t,n),d=[];for(let e=0;e<24;e++)d.push(l,t+i/2,o);u.setAttribute(`data`,new Qr(d,3)),c.push(u)}let u=[];for(let e of t.towers){let{x:n,y:r,z:i,w:a,h:o,d:c}=e,d=e.hi[1];if(l(n,r,i,a,o,c),!t.towers.some(t=>t!==e&&t.x===n&&t.z===i&&t.y>r)){s()>.65&&o>45&&(u.push(new q().makeTranslation(n,d,i)),t.boxes.push(id(n,d+2,i,6,4,6,!1),id(n,d+14.5,i,1,21,1,!1)));for(let e=0;e<3;e++){let e=2+s()*3,r=n+(s()-.5)*a*.58,o=i+(s()-.5)*c*.58;(n!==130||i!==-78)&&(l(r,d+e*.21,o,e,e*.42,e*.75,1,.19),t.boxes.push(id(r,d+e*.21,o,e,e*.42,e*.75,!1)))}}}let d=new la(n.library.spire.crown,n.material(`spire`,0),u.length);u.forEach((e,t)=>d.setMatrixAt(t,e)),e.add(d);for(let e of t.decks)if(l(e.x,e.y,e.z,e.w,e.h,e.d,2),e.w>400||e.d>400)for(let t=-5;t<=5;t++)l(e.x+(e.w>400?t*52+12:0),e.y/2,e.z+(e.d>400?t*52+12:0),1.6,e.y,1.6,2,.11);for(let e=-13;e<=13;e++)for(let t=-13;t<=13;t++){if(Math.abs(e)<=6&&Math.abs(t)<=6)continue;let n=24+s()**1.35*180;l(e*53,n/2,t*53,22+s()*19,n,19+s()*18,-1),s()<.4&&l(e*53,n+10,t*53,6,20,6,-1)}e.add(new Y(md(c),new ao({vertexShader:Yf,fragmentShader:Xf})));let f=new jn(640,384,{type:Re}),p={puddle:{value:f.texture},reflected:{value:0}},m=new Y(new $a(1600,1600).rotateX(-Math.PI/2),new ao({uniforms:p,vertexShader:Yf,fragmentShader:Zf})),h=new Xo;e.add(m),$f(e,t.towers,s),Gf(e,t.towers),Uf(e,t,n);let g=[];for(let t=0;t<6;t++){let t=n.actor(`rail`);e.add(t),g.push(t)}return(t,n,r,i)=>{p.reflected.value=r?0:1-U.smoothstep(t.position.y,12,42),p.reflected.value>0&&(h.copy(t),h.position.y*=-1,h.rotation.set(-t.rotation.x,t.rotation.y,-t.rotation.z,`YXZ`),m.visible=!1,o.position.copy(h.position),i.setRenderTarget(f),i.clear(),i.render(e,h),m.visible=!0),o.position.copy(t.position),a.time.value=n,a.sunX.value=r?t.aspect*.108:.28,g.forEach((e,t)=>{let r=(n*26+t%3*17.8+(t<3?415:53))%644-322;e.position.set(t<3?-156:r,t<3?14.7:18.7,t<3?-r:-156),e.rotation.y=t<3?0:-Math.PI/2})}}var tp=t((()=>{Wf(),Z(),_d(),cd(),ad(),Kf(),Qf()}));function np(e,t,n,r){let i=n.clone().sub(t);e.position.lerpVectors(t,n,.5),e.scale.set(r,i.length(),r),e.quaternion.setFromUnitVectors(cp,i.normalize())}function rp(e,t){let n=new ui,r=new Yr(new Float32Array(t*3),3),i=new Yr(new Float32Array(t*3),3);n.setAttribute(`position`,r),n.setAttribute(`color`,i);let a=new ka({size:.045,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float r=length(gl_PointCoord-.5);
      diffuseColor.rgb *= 2.5;
      diffuseColor.a*=1.-smoothstep(.06,.49,r);
    `)};let o=new Pa(n,a);o.frustumCulled=!1,e.add(o);let s=Array.from({length:t},()=>({p:new sp,v:new sp,life:0})),c=0;return{burst(e,n,r,a,o,l=new sp){let u=new J(n);for(let n=0;n<r;n++){c=(c+1)%t;let n=s[c];n.p.copy(e),n.v.randomDirection().multiplyScalar(a*(.25+Math.random()*.75)).add(l),n.life=o*(.5+Math.random()*.5),i.setXYZ(c,u.r,u.g,u.b)}i.needsUpdate=!0},tick(e){s.forEach(({p:t,v:n,life:i},a)=>{i>0?(s[a].life-=e,t.addScaledVector(n,e),n.y-=e*5,r.setXYZ(a,t.x,t.y,t.z)):r.setXYZ(a,0,-2e3,0)}),r.needsUpdate=!0}}}function ip(e){let t=od(826),n=1450,r=new or,i=new la(new Qa(1),new Oi,n),a=Array.from({length:n},(e,n)=>(i.setColorAt(n,new J([0xff1837,0xfa3255,461848,1446439,2236987,0xff8465][Math.floor(t()*6)])),[t(),t()*7,.001+t()**3*.007,t()*.25+.04]));return i.frustumCulled=!1,e.add(i),e=>{a.forEach(([t,n,a,o],s)=>{let c=(t+e*o*.4)%1,l=n+e*o*9+c*7,u=s%2?1:-1,d=.055+c*.28,f=u*(.375+c**1.8*.92)+Math.sin(l)*d,p=.89+Math.cos(l)*d+c*(.24+o*3)-.2*Math.sin(c*4);r.position.set(f,p,u*.2+Math.sin(l*.8)*d),r.rotation.set(l,l*.8,-u*c),r.scale.set(a*(1+c*2),a,a),r.updateMatrix(),i.setMatrixAt(s,r.matrix)}),i.instanceMatrix.needsUpdate=!0}}function ap(e){let t=(t,n)=>{let r=new Y(new Va(n,n,1,6),new Oi({color:t}));return e.add(r),r},n=t(1839656,1.58),r=t(0xff3955,.76),i=new Y(new Za(.18),new Oi({color:0xffccc7}));e.add(i);let a=new la(new Qa,new Oi,155);a.frustumCulled=!1;let o=new or;for(let e=0;e<155;e++)a.setColorAt(e,new J(e%4==0?0xff2244:1512238));return e.add(a),(e,t,s)=>{if(a.visible=i.visible=n.visible=r.visible=!!t,!t)return;let c=e.clone().lerp(t.point,Math.min(1,t.age*18));i.position.copy(c),np(n,e,c,.024),np(r,e,c,.024),r.position.add(new sp(.029,0,0).applyQuaternion(n.quaternion));for(let t=0;t<155;t++){let r=(t/155+s*1.37)%1,i=(.72+Math.sin(t*2.1)*.4)*.079;o.position.lerpVectors(e,c,r);let l=r*65+s*12;o.position.x+=Math.cos(l)*i,o.position.z+=Math.sin(l)*i,o.rotation.copy(n.rotation),o.scale.set(.023,.1,.023),o.updateMatrix(),a.setMatrixAt(t,o.matrix)}a.instanceMatrix.needsUpdate=!0}}function op(){let e,t,n,r=!0;function i(){if(e){e.resume();return}e=new AudioContext,t=e.createGain(),t.connect(e.destination),t.gain.value=r?.34:0;let i=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;i.buffer=o,i.loop=!0,n=e.createGain(),n.gain.value=0,a.type=`lowpass`,a.frequency.value=730,i.connect(a).connect(n).connect(t),i.start()}function a(n){if(!e||!r)return;let[i,a,o,s,c]={catch:[170,1310,.145,`triangle`,.38],leap:[216,564,.17,`sine`,.27],fire:[620,61,.097,`sawtooth`,.17],blade:[1330,82,.27,`triangle`,.48],hurt:[110,29,.21,`sawtooth`,.32],down:[232,931,.23,`sine`,.33],click:[466,699,.13,`sine`,.3],land:[105,25,.17,`triangle`,.48]}[n],l=e.createOscillator(),u=e.createGain(),d=e.currentTime;l.type=s,l.frequency.setValueAtTime(i,d),l.frequency.exponentialRampToValueAtTime(a,d+o),u.gain.setValueAtTime(c,d),u.gain.exponentialRampToValueAtTime(.001,d+o),l.connect(u).connect(t),l.start(),l.stop(d+o)}return{init:i,sound:a,wind(t){n&&n.gain.setTargetAtTime(Math.min(.53,t**2*35e-5),e.currentTime,.09)},toggle(){return r=!r,i(),t.gain.value=r?.34:0,a(`click`),r}}}var sp,cp,lp=t((()=>{Z(),cd(),sp=G,cp=new sp(0,1,0)}));function up(e,t,n,r,i,a){let o=[],s=[],c=new Va(1,1,1,6),l=pp.map(e=>new Oi({color:e}));function u(t,n,r=!1){let i=s.find(e=>e.life<=0);if(!i){let t=new Y(c,l[0]);e.add(t),i={mesh:t},s.push(i)}i.mesh.visible=!0,i.mesh.material=l[+r],i.life=r?1.95:.083,i.enemy=r,i.dir=n.clone().sub(t).normalize(),i.p=t.clone(),r?np(i.mesh,t,t.clone().add(i.dir),.084):np(i.mesh,t,n,.028)}for(let[n,r]of fp.entries())for(let i=0;i<4;i++){let a=t.actor(`merc`),s=new dp(...r).add(new dp((i-1.5)*3,1,i%2?1.5:-1.5));e.add(a),o.push({obj:a,home:s,team:n,i,point:new dp})}let d=null,f,p;function m(){for(let e of o)e.point.copy(e.home),e.obj.visible=!0,e.hp=3,e.cool=.9+.37*e.i,e.flash=0,e.alert=0,e.obj.position.copy(e.point).y--;for(let e of s)e.life=0,e.mesh.visible=!1;f=[4,4,4],p=!1,d=null}function h(e,t){e.hp-=t,e.flash=.14,r.burst(e.point,0xff8438,16,7,.28),e.hp>0||(e.obj.visible=!1,r.burst(e.point,0xf9c070,54,10,.46),f[e.team]--,f[e.team]||(f.some(Boolean)?a(`Team 0`+(e.team+1)+` eliminated`):p=!0),i(`down`))}function g(e,t,a,c,l,m){let g=c.getWorldDirection(new dp),_=c.position,v=.072;d=null;for(let t of o){if(t.hp<=0)continue;let i=e.p.clone().sub(t.point),a=i.length(),o=t.point.clone().sub(_),s=o.length(),c=o.dot(g),f=(o.addScaledVector(g,-c).length()-.61)/Math.max(1,s);c>0&&s<120&&f<v&&!Ku(n,_,t.point.clone().sub(_).normalize(),s-.05)&&(d=t,v=f),t.flash=Math.max(0,t.flash-l),t.cool-=l;let p=a<59&&!Ku(n,t.point,i.clone().normalize(),a-.05);t.alert=p?3:Math.max(0,t.alert-l);let h=t.home.clone();t.alert?(h.lerp(e.p,.77),h.x+=Math.sin(m*1.2+t.i)*2+(t.i-1.5)*2.1,h.z+=Math.cos(m+t.i)*1.2):h.x+=Math.sin(m*.86+t.i)*1.65;let[y,,b]=fp[t.team],x=[8.3,6,10][t.team],S=[2.65,6,10][t.team];h.set(Qu(h.x,y-x,y+x),t.home.y,Qu(h.z,b-S,b+S));let C=h.sub(t.point).clampLength(0,(t.alert?3.1:1.4)*l);if(t.point.add(C),t.obj.position.copy(t.point).y--,t.obj.rotation.y=Math.atan2(-i.x,-i.z),t.obj.rotation.x=t.flash*1.8,Of(t.obj,m*9+t.i,Math.min(.6,C.length()/(l||1)*.32)),p&&t.cool<=0){let n=t.point.clone().add(new dp(0,.35,0)),i=e.p.clone().addScaledVector(e.v,Math.min(.32,a/83));i.x+=Math.sin(3*m+t.i)*.4,i.y+=Math.cos(1.5*m+t.i)*.47,u(n,i,!0),r.burst(n,0xffbe23,9,4,.22),t.cool=1.65+.13*t.i}}if(t.blade&&!e.blade){e.rope&&e.hand===1&&(e.rope=null,e.delay=.38),e.blade=.34,e.fire=0,i(`blade`);let r=$u(t.yaw);for(let t of o){if(t.hp<=0)continue;let i=t.point.clone().sub(e.p),a=i.length();a<3.95&&i.normalize().dot(r)>-.28&&!Ku(n,e.p,i,a-.02)&&h(t,3)}}if(e.blade>0&&r.burst(a.j.sword.localToWorld(new dp(0,0,-1.15)),0xff3855,5,2,.15),t.fire&&!e.blade&&!e.fire){e.fire=.126;let t=Df(a,e.rope?-e.hand:1),o=d?d.point:Ku(n,_,g,124)?.point||_.clone().addScaledVector(g,124),s=o.clone().sub(t),c=s.length(),l=Ku(n,t,s.normalize(),c-.04),f=l?.point||o;u(t,f),i(`fire`),r.burst(t,0xff375d,6,4,.14),d&&!l?h(d,1):r.burst(f,0xffaf64,9,5,.4)}for(let t of s)if(!(t.life<=0)){if(t.life-=l,t.enemy){let a=36*l,o=Ku(n,t.p,t.dir,a),s=e.p.clone().sub(t.p),c=Qu(s.dot(t.dir),0,a);s.addScaledVector(t.dir,-c),s.length()<.84&&(!o||o.dist>c)&&(t.life=0,e.hp=Math.max(0,e.hp-7),e.hit=.32,e.grace=5,e.v.addScaledVector(t.dir,3.1),r.burst(e.p,0xff4830,27,9,.28),i(`hurt`)),o&&(t.life=0),t.p.addScaledVector(t.dir,a),np(t.mesh,t.p,t.p.clone().addScaledVector(t.dir,-1.12),.068)}t.life<=0&&(t.mesh.visible=!1)}return{foes:o,target:d,teams:f,finished:p,sites:fp}}return{reset:m,update:g}}var dp,fp,pp,mp=t((()=>{Z(),ad(),Nf(),lp(),dp=G,fp=[[0,21,-78],[-52,0,-52],[130,34,-78]],pp=[0xff3457,0xffc65b]}));function hp(e,t,n,r){let i=innerWidth,a=innerHeight;(yp.canvas.width!==i||yp.canvas.height!==a)&&(yp.canvas.width=i,yp.canvas.height=a),yp.clearRect(0,0,i,a),yp.lineWidth=2,yp.font=`500 12px "IBM Plex Mono"`,yp.textAlign=`center`,yp.shadowBlur=5,yp.shadowColor=`#130929`;function o(t,n,r,o=!1,s=``){let c=t.clone().project(e);c.z>1&&(c.x*=-1,c.y*=-1);let l=c.z>1||Math.abs(c.x)>.93||Math.abs(c.y)>.78;if(l&&!o)return;let u=Qu((c.x+1)*i/2,41,i-41),d=Qu((1-c.y)*a/2,118,a-100);yp.save(),yp.translate(u,d),yp.strokeStyle=n,yp.beginPath(),l?(yp.save(),yp.rotate(Math.atan2(-c.y,c.x)),yp.moveTo(-4,-8),yp.lineTo(6,0),yp.lineTo(-4,8),yp.restore()):(yp.moveTo(0,-r),yp.lineTo(r,0),yp.lineTo(0,r),yp.lineTo(-r,0),yp.closePath()),yp.stroke(),s&&(yp.fillStyle=`#0c0c22c9`,yp.fillRect(-26,12,52,19),yp.fillStyle=`#fafaff`,yp.fillText(s,0,26)),yp.restore()}r&&o(r.point,`#80fbff`,5,!0),n.sites.forEach((e,r)=>{if(!n.teams[r])return;let i=new vp(...e);i.y+=3.2;let a=i.distanceTo(t.p);a>27&&o(i,`#ff4358`,9,!0,Math.round(a)+` m`)});for(let e of n.foes)e.hp<=0||e.point.distanceTo(t.p)>34||o(e.point.clone().add(new vp(0,1.41,0)),e.flash?`white`:`#ff4e54`,5);let s=Qu((t.v.length()-25)/22,0,1);if(s>.1){yp.shadowBlur=0,yp.lineWidth=1,yp.strokeStyle=`rgba(187,217,255,`+s*.34+`)`,yp.beginPath();for(let e=0;e<54;e++){let t=e*2.4,n=.42+(performance.now()*8e-4+e*.79)%1*.28,r=Math.cos(t)*i,o=Math.sin(t)*a;yp.moveTo(i*.5+r*n,a*.5+o*n),yp.lineTo(i*.5+r*(n+.085),a*.5+o*(n+.085))}yp.stroke()}}function gp(e,t,n,r,i,a){let o=new sr;e.add(o),o.visible=!1;let s=r.actor(`hero`);o.add(s);let c=document.createElement(`canvas`);c.width=c.height=96;let l=c.getContext(`2d`),u=l.createRadialGradient(48,48,0,48,48,48);u.addColorStop(0,`#fff`),u.addColorStop(1,`#ffffff00`),l.fillStyle=u,l.fillRect(0,0,96,96);let d=new Y(new $a(1.8,1.38),new Oi({color:197914,map:new Ia(c),transparent:!0,opacity:.55,depthWrite:!1}));d.rotation.x=-Math.PI/2,o.add(d);let f=rp(o,1300),p=ap(o),m=up(o,r,n.boxes,f,i.sound,C),h,g,_,v,y,b,x,S={};function C(e){_p(`notice`).textContent=e,v=2.2}function w(){o.visible=!0,h=Ju(),Object.assign(S,{x:0,z:0,pitch:-.18,yaw:0,fire:!1,swing:!1,jump:!1,dive:!1,blade:!1}),g=_=v=x=0,y=!1,b=65,_p(`notice`).textContent=``,_p(`tips`).innerHTML=bp,s.rotation.set(0,0,0),s.userData.heading=s.userData.bank=0,m.reset()}function T(e){let{yaw:r,pitch:i}=S,a=$u(r).multiplyScalar(Math.cos(i)).setY(Math.sin(i)),o=h.p.clone().add(new vp(0,.61-h.land*.23,0)),c=h.v.length(),l=4.4+c*.038,u=a.clone().multiplyScalar(-l).addScaledVector(ed(r),.64),d=Ku(n.boxes,o,u.clone().normalize(),u.length(),.21);d&&u.setLength(Math.max(.12,d.dist-.03)),t.position.copy(o).add(u),t.position.y=Math.max(.38,t.position.y),h.hit&&(t.position.y+=Math.sin(g*94)*h.hit*.14),x=U.damp(x,Qu(h.v.dot(ed(r))*.0034,-.065,.065),5,e),t.rotation.set(i,-r,x,`YXZ`),s.visible=t.position.distanceTo(h.p)>.92,b=U.damp(b,64+Qu((c-8)*.39,0,17),4.5,e),t.fov=b,t.updateProjectionMatrix(),t.updateMatrixWorld()}function E(e){g+=e,_+=e;let r=h.land;for(;_>=nd;)Zu(h,S,n.boxes,nd,i.sound),_-=nd;h.land>r+.1&&(i.sound(`land`),f.burst(h.p.clone().add(new vp(0,-.91,0)),0xd6c0ba,46,5,.41)),T(e),Ef(s,h,S,g,e);let o=Df(s,h.hand);p(o,h.rope,g),h.rope&&f.burst(o,0xff2346,3,1.8,.24),!h.ground&&h.v.length()>23&&f.burst(h.p,0xf32645,3,1,.25);let c=m.update(h,S,s,t,e,g);f.tick(e);let l=Ku(n.boxes,h.p,new vp(0,-1,0),16)?.point.y||0;d.position.set(h.p.x,l+.035,h.p.z),d.material.opacity=Qu(.61-(h.p.y-l)*.046,0,.6),i.wind(h.v.length());let u=h.rope?null:qu(n.boxes,h.p,S.yaw,S.pitch,-h.hand);hp(t,h,c,u),_p(`reticle`).classList.toggle(`on`,!!c.target),_p(`hp`).textContent=Math.ceil(h.hp),_p(`bar`).style.width=h.hp+`%`,_p(`speed`).textContent=Math.round(h.v.length()*3.6),_p(`mission`).textContent=c.finished?`Free roam`:`Mercenary teams  `+c.teams.filter(e=>!e).length+` / 3`;let b=Math.max(Math.abs(h.p.x),Math.abs(h.p.z))>307;_p(`line`).textContent=b?`DISTRICT EDGE`:h.rope?`LINKED`:h.wall?`WALL RUN`:u?`IN RANGE`:`NO ANCHOR`,_p(`damage`).style.opacity=h.hit*2.1,(g>9||h.rope)&&(_p(`tips`).textContent=``),v>0&&(v-=e,v<=0&&(_p(`notice`).textContent=``)),h.hp?c.finished&&!y&&(y=!0,a(`won`)):a(`lost`)}return{keys:S,tick:E,reset:w,hide(){o.visible=!1}}}var _p,vp,yp,bp,xp=t((()=>{Z(),ad(),Nf(),lp(),mp(),_p=e=>document.getElementById(e),vp=G,yp=_p(`markers`).getContext(`2d`),bp=_p(`tips`).innerHTML})),Sp=n({});async function Cp(){let e=new Fu({canvas:Tp,antialias:!0,powerPreference:`high-performance`});e.autoClear=!1,e.shadowMap.enabled=!0,e.shadowMap.type=1;let t=new hr,n=new Xo(52,1,.075,960),r=new hr,i=new Xo(36,1,.05,30);t.environment=r.environment=dd(e),t.environmentIntensity=.62,r.environmentIntensity=.65;let a=sd(),o=await wf(),s=Wu(e),c=Vf(o,t.environment,D),l=ep(t,a,o),u=Lf(t,o),d=op(),f=gp(t,n,a,o,d,O),p=f.keys,m=new Set,h=ip(r),g=o.actor(`hero`);r.add(g),g.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),r.add(new Ro(0xffedf4,8027558,1.58));function _(e,t,n,i,a){let o=new rs(e,t);o.position.set(n,i,a),a>0&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.2,right:1.2,bottom:-1.6,top:1.6,near:.6,far:16}),o.target.position.y=1,r.add(o.target),o.shadow.normalBias=.003,o.shadow.bias=-16e-5,o.shadow.radius=2.4),r.add(o)}_(0xffeeed,1.84,-4,5,4),_(0xff2251,4.55,-4,4,-3),_(4902911,3.6,4,2,-1.5),_(0xffb892,2,0,3,-4);let v=0,y=0;window.addEventListener(`mousemove`,e=>{v=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5});let b=1,x=.016,S=0;function C(){e.setPixelRatio(b*Math.min(devicePixelRatio,1.6,Math.sqrt(29e5/(innerWidth*innerHeight)))),e.setSize(innerWidth,innerHeight,!1),s.resize(),n.aspect=i.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),i.updateProjectionMatrix()}C(),window.addEventListener(`resize`,C);function w(){n.position.set(0,84,3),n.rotation.set(.017-y*.012,-v*.034,0,`YXZ`),n.fov=52,n.updateProjectionMatrix(),Tf(g,Dp),h(Dp),i.position.set(0,1.21,2.9),i.setViewOffset(innerWidth,innerHeight,-innerWidth*(i.aspect<.9?.19:.235)+v*9,innerHeight*.06+y*7,innerWidth,innerHeight)}wp(`startText`).textContent=`Start game`,wp(`start`).disabled=!1;function T(){m.clear(),Object.assign(p,{x:0,z:0,jump:!1,dive:!1,fire:!1,swing:!1,blade:!1})}function E(e=!0){T(),d.init(),d.sound(`click`),e&&f.reset(),Ep=`play`,wp(`menu`).hidden=wp(`overlay`).hidden=wp(`audio`).hidden=!0,wp(`hud`).hidden=!1,Tp.requestPointerLock?.()?.catch(()=>{})}function D(){Ep=`menu`,wp(`gallery`).hidden=!0,f.hide(),wp(`menu`).hidden=wp(`audio`).hidden=!1,wp(`overlay`).hidden=wp(`hud`).hidden=!0,d.wind(0),document.pointerLockElement&&document.exitPointerLock()}function O(e){Ep=e,T(),d.wind(0),document.pointerLockElement&&document.exitPointerLock(),wp(`overlay`).hidden=!1,wp(`hud`).hidden=!0,wp(`audio`).hidden=e!==`pause`,wp(`title`).hidden=e===`controls`,wp(`bindings`).hidden=wp(`hint`).hidden=[`lost`,`won`].includes(e);let t={lost:[`Suit offline`,`The suit took too much damage. Break line of sight for five seconds to start recovering health.`,`Retry`],won:[`City secured`,`All three teams are down. Keep exploring New Meridian or return to the main menu.`,`Free roam`],controls:[`Controls`,`Take down three mercenary teams across the city. The cyan diamond marks your next grip.`,`Back`],pause:[`Paused`,`Defeat all three mercenary teams. Red markers show their positions.`,`Resume`]}[e];wp(`panelTitle`).textContent=t[0],wp(`brief`).textContent=t[1],wp(`resume`).textContent=t[2]}wp(`audio`).onclick=()=>{let e=d.toggle();wp(`audio`).setAttribute(`aria-pressed`,e),wp(`audio`).querySelector(`span`).textContent=e?`Sound on`:`Sound off`,wp(`waves`).setAttribute(`d`,e?`M16 8q4 4 0 8M19 5q7 7 0 14`:`M16 9l6 6m0-6-6 6`)},wp(`showroom`).onclick=()=>{Ep=`showroom`,wp(`menu`).hidden=wp(`audio`).hidden=!0,wp(`gallery`).hidden=!1,c.open()},wp(`start`).onclick=()=>E(),wp(`title`).onclick=D,wp(`controls`).onclick=()=>O(`controls`),wp(`resume`).onclick=function(){Ep===`controls`?D():E(Ep===`lost`)};function k(){p.x=Number(m.has(`KeyD`))-Number(m.has(`KeyA`)),p.z=Number(m.has(`KeyW`))-Number(m.has(`KeyS`)),p.dive=m.has(`ShiftLeft`)||m.has(`ShiftRight`),p.blade=m.has(`KeyE`)}document.addEventListener(`keydown`,e=>{e.repeat||(Ep===`showroom`?(e.code===`Escape`&&D(),(e.code===`ArrowRight`||e.code===`ArrowLeft`)&&c.step(e.code===`ArrowRight`?1:-1)):e.code===`Escape`||e.code===`KeyP`?Ep===`play`?O(`pause`):Ep===`controls`&&D():Ep===`play`&&(m.add(e.code),k(),e.code===`Space`&&(e.preventDefault(),p.jump=!0)))}),document.addEventListener(`keyup`,e=>{m.delete(e.code),k()}),document.addEventListener(`mousemove`,e=>{Ep===`play`&&(Math.abs(e.movementX)>450||Math.abs(e.movementY)>450||(p.yaw+=e.movementX*.0025,p.pitch=Qu(p.pitch-e.movementY*.00235,-1.37,1.28)))}),document.addEventListener(`mousedown`,e=>{Ep===`play`&&e.target===Tp&&(document.pointerLockElement||Tp.requestPointerLock?.()?.catch(()=>{}),e.button===0&&(p.fire=!0),e.button===2&&(p.swing=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0&&(p.fire=!1),e.button===2&&(p.swing=!1)}),Tp.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`blur`,()=>{Ep===`play`&&O(`pause`)}),document.addEventListener(`pointerlockchange`,()=>{Ep===`play`&&!document.pointerLockElement&&O(`pause`)});function A(a){let o=Math.min(.066,(a-Op)*.001);if(x+=.05*(o-x),++S>130){let e=x>.028?Math.max(.67,b-.11):x<.018?Math.min(1,b+.11):b;e!==b&&(b=e,C()),S=0}if(Op=a,Ep===`showroom`){Dp+=o,c.update(Dp,o),s.begin(),e.render(c.scene,c.camera),s.end(c.camera),requestAnimationFrame(A);return}let d=Ep===`menu`||Ep===`controls`;!d&&Ep!==`play`||(Dp+=o,d?w():f.tick(o),u(n,Dp),l(n,Dp,d,e),s.begin(),e.render(t,n),d&&(e.clearDepth(),e.render(r,i)),s.end(d?i:n)),requestAnimationFrame(A)}requestAnimationFrame(A)}var wp,Tp,Ep,Dp,Op,kp=t((()=>{Gu(),Hf(),pd(),Z(),Nf(),cd(),tp(),Bf(),lp(),xp(),ad(),wp=e=>document.getElementById(e),Tp=wp(`world`),Ep=`menu`,Dp=0,Op=0,Cp().catch(e=>{console.error(e),wp(`failure`).hidden=!1,wp(`failure`).textContent=`Unable to load Magna-Man. Use a WebGL 2 browser and reload. `+e.message})}));function Ap(e,t,n,r=346,i=262){let a=new ts;a.position.copy(jp).multiplyScalar(900),a.lookAt(0,0,0),a.updateMatrixWorld();let o=a.matrixWorld.clone().invert(),s=new Ar;for(let e of[-r,r])for(let t of[0,i])for(let n of[-r,r])s.expandByPoint(new G(e,t,n).applyMatrix4(o));Object.assign(a,{left:s.min.x,right:s.max.x,bottom:s.min.y,top:s.max.y,near:-s.max.z-5,far:-s.min.z+5}),a.updateProjectionMatrix();let c=Math.min(4096,e.capabilities.maxTextureSize),l=Math.round(c*(a.top-a.bottom)/(a.right-a.left)),u=new La(c,l,Ue);u.compareFunction=515,u.minFilter=u.magFilter=Fe;let d=new jn(c,l,{depthTexture:u,type:Re}),f=new ao({side:2,vertexShader:`
      #ifndef USE_INSTANCING
      attribute vec4 data;
      #endif
      void main(){
        #ifdef USE_INSTANCING
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
        #else
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        // The far skyline is scenery. It would leave the entire district in shade.
        if(data.z<0.)gl_Position=vec4(2.,2.,2.,1.);
        #endif
      }`,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`}),p=new hr,m=new Y(t.geometry,f);m.frustumCulled=!1,p.add(m);for(let{geometry:e,matrices:t}of n){let n=new la(e,f,t.length);n.frustumCulled=!1,t.forEach((e,t)=>n.setMatrixAt(t,e)),p.add(n)}e.setRenderTarget(d),e.clear(),e.render(p,a),e.setRenderTarget(null);for(let e of p.children)e.isInstancedMesh&&e.dispose();f.dispose(),Mp.sunMap.value=u,Mp.sunTexel.value.set(1/c,1/l),Mp.sunMatrix.value.makeTranslation(.5,.5,.5).scale(new G(.5,.5,.5)).multiply(a.projectionMatrix).multiply(o)}var jp,Mp,Np,Pp,Fp=t((()=>{Z(),jp=new G(.17,.3,-1).normalize(),Mp={sunMap:{value:null},sunMatrix:{value:new q},sunTexel:{value:new W(1,1)},night:{value:0},flash:{value:0}},Np=e=>`vec3(${e.toArray().map(e=>e.toFixed(6))})`,Pp=`
uniform highp sampler2DShadow sunMap;
uniform mat4 sunMatrix;
uniform vec2 sunTexel;
uniform float night,flash;
const vec3 SUN=${Np(jp)};
vec3 sunColor(){return mix(vec3(3.5,1.46,.52),vec3(.055,.095,.19),night);}
// Static city shadow. An explicit level keeps Direct3D from needing screen
// derivatives inside the light-shaft loop. Positions outside the district are in open light.
float sunShadow(vec3 p){
  vec3 q=(sunMatrix*vec4(p,1.)).xyz;
  if(any(lessThan(q,vec3(.002)))||any(greaterThan(q,vec3(.998))))return 1.;
  return textureLod(sunMap,q,0.);
}
float sunSoft(vec3 p){
  vec3 q=(sunMatrix*vec4(p,1.)).xyz;
  if(any(lessThan(q,vec3(.002)))||any(greaterThan(q,vec3(.998))))return 1.;
  vec2 t=sunTexel*1.15;
  return .25*(textureLod(sunMap,vec3(q.xy+vec2(-.95,-.36)*t,q.z),0.)+textureLod(sunMap,vec3(q.xy+vec2(.36,-.95)*t,q.z),0.)
    +textureLod(sunMap,vec3(q.xy+vec2(.95,.36)*t,q.z),0.)+textureLod(sunMap,vec3(q.xy+vec2(-.36,.95)*t,q.z),0.));
}
// Direct light on a surface, including its own facing.
float sunlit(vec3 p,vec3 n){
  float facing=dot(n,SUN);
  return facing<=0.?0.:facing*sunSoft(p+n*.32+SUN*.25);
}
vec3 haze(vec3 dir,float y){
  float key=pow(max(0.,dot(dir,SUN)),7.);
  float loft=smoothstep(0.,130.,y);
  vec3 dusk=mix(vec3(.028,.050,.082),vec3(.098,.104,.158),loft)+vec3(.40,.118,.040)*key*(.16+.84*loft);
  vec3 dark=mix(vec3(.047,.024,.058),vec3(.010,.017,.040),loft)+vec3(.012,.035,.052)*key;
  return mix(dusk,dark,night)+flash*vec3(.17,.21,.32)*(.3+.7*loft);
}
float fogAt(float dist){return 1.-exp(-pow(dist*.0046,1.55));}
`}));function Ip(e){let t={type:e.extensions.has(`EXT_color_buffer_float`)?Ge:Re},n={...t,depthBuffer:!1},r=new jn(1,1,{...t,samples:Math.min(4,e.capabilities.maxSamples)});r.depthTexture=new La(1,1,Ue);let i=[0,1].map(()=>new jn(1,1,n)),a=Array.from({length:6},()=>new jn(1,1,n)),o=Array.from({length:5},()=>new jn(1,1,n)),s=new jn(1,1,{depthBuffer:!1}),c=new hr,l=new ts(-1,1,1,-1,0,1),u=new Y(new $a(2,2));u.frustumCulled=!1,c.add(u);let d={...Mp,source:{value:null},low:{value:null},airMap:{value:i[0].texture},bloomMap:{value:o[0].texture},streakMap:{value:a[3].texture},depthMap:{value:r.depthTexture},frustum:{value:new kn},delta:{value:new W},first:{value:0},rush:{value:0},shafts:{value:1},steps:{value:28},sense:{value:0},hurt:{value:0},seconds:{value:0},cameraWorld:{value:new q}},f=e=>new ao({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v; uniform sampler2D source; uniform vec2 delta;
`+e}),p=f(`
    ${Lp}
    ${Pp}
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
    }`),m=f(`
    ${Lp}
    void main(){
      float z=depth(v),w=1.;
      vec4 s=texture2D(source,v);
      for(int i=1;i<=3;i++)for(int k=-1;k<=1;k+=2){
        vec2 p=v+delta*float(i*k)*1.35;
        float g=exp(-float(i*i)*.17)*exp(-abs(depth(p)-z)/(.03*z+.05));
        s+=texture2D(source,p)*g;w+=g;
      }
      gl_FragColor=s/w;
    }`),h=f(`
    uniform sampler2D airMap;
    void main(){gl_FragColor=vec4(texture2D(source,v).rgb+texture2D(airMap,v).rgb,1.);}`),g=f(`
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
    }`),_=f(`
    uniform sampler2D low;
    void main(){
      vec2 d=delta;
      vec3 s=texture2D(low,v).rgb*4.;
      s+=(texture2D(low,v+vec2(d.x,0.)).rgb+texture2D(low,v-vec2(d.x,0.)).rgb+texture2D(low,v+vec2(0.,d.y)).rgb+texture2D(low,v-vec2(0.,d.y)).rgb)*2.;
      s+=texture2D(low,v+d).rgb+texture2D(low,v-d).rgb+texture2D(low,v+vec2(d.x,-d.y)).rgb+texture2D(low,v+vec2(-d.x,d.y)).rgb;
      gl_FragColor=vec4(texture2D(source,v).rgb+s*.0625*1.06,1.);
    }`),v=f(`
    void main(){
      vec2 d=delta*.86;
      gl_FragColor=vec4((texture2D(source,v).rgb*4.+texture2D(source,v+d).rgb+texture2D(source,v-d).rgb
        +texture2D(source,v+vec2(-d.x,d.y)).rgb+texture2D(source,v+vec2(d.x,-d.y)).rgb)*.125,1.);
    }`),y=f(`
    ${Lp}
    uniform sampler2D airMap,bloomMap,streakMap;
    uniform float rush,sense,hurt,night;
    // Fit of the ACES reference and output transforms by Stephen Hill (MIT).
    vec3 filmic(vec3 x){
      x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
      x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
      return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);
    }
    void main(){
      vec2 off=v-.5;
      float rim=dot(off,off);
      vec3 base=texture2D(source,v).rgb;
      if(any(isnan(base)))base=vec3(0.);
      // A short shutter and lens fringe at the edges. The character stays sharp.
      float shutter=rush*smoothstep(.05,.36,rim);
      float fringe=(.0011+.0042*shutter+.004*sense)*rim*4.;
      if(shutter>.002){
        vec2 s=off*shutter*.0105;
        base=(base*2.+texture2D(source,v-s).rgb+texture2D(source,v+s).rgb
          +texture2D(source,v-s*2.).rgb+texture2D(source,v-s*3.).rgb)/6.;
      }
      base.r=mix(base.r,texture2D(source,v+off*fringe).r,.82);
      base.b=mix(base.b,texture2D(source,v-off*fringe).b,.82);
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
    }`),b=f(`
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
    }`),x=new W;function S(t,n,r,i=1){u.material=t,n&&(d.source.value=n.texture,d.delta.value.set(i/n.width,i/n.height)),t.uniformsNeedUpdate=!0,e.setRenderTarget(r),e.render(c,l)}function C(t,n){d.shafts.value=n,d.cameraWorld.value.copy(t.matrixWorld),d.frustum.value.set(t.near,t.far,t.projectionMatrix.elements[0]*.5,t.projectionMatrix.elements[5]*.5),S(p,r,i[0]);for(let[t,n]of[[0,`x`],[1,`y`]])u.material=m,d.source.value=i[t].texture,d.delta.value.set(n===`x`?1/i[0].width:0,n===`y`?1/i[0].height:0),m.uniformsNeedUpdate=!0,e.setRenderTarget(i[1-t]),e.render(c,l)}return{params:d,resize(){e.getDrawingBufferSize(x);let{x:t,y:n}=x;r.setSize(t,n),s.setSize(t,n);for(let e of i)e.setSize(Math.ceil(t/2),Math.ceil(n/2));a.forEach((e,r)=>e.setSize(Math.max(1,t>>r+1),Math.max(1,n>>r+1))),o.forEach((e,r)=>e.setSize(Math.max(1,t>>r+1),Math.max(1,n>>r+1)))},begin(){e.setRenderTarget(r),e.clear()},defocus(e){C(e,1),S(h,r,a[0]),S(v,a[0],a[1]),S(v,a[1],r)},end(t,n=0,i=1){d.rush.value=U.smoothstep(n,21,52),d.seconds.value=(d.seconds.value+.0167)%97,C(t,i);let f=r;for(let e of a)d.first.value=Number(f===r),S(g,f,e),f=e;for(let t=o.length-1;t>=0;t--)d.low.value=f.texture,u.material=_,d.source.value=a[t].texture,d.delta.value.set(1/f.width,1/f.height),_.uniformsNeedUpdate=!0,e.setRenderTarget(o[t]),e.render(c,l),f=o[t];S(y,r,s),S(b,s,null)}}}var Lp,Rp=t((()=>{Z(),Fp(),Lp=`
uniform sampler2D depthMap;
uniform vec4 frustum;
float depth(vec2 p){
  float z=textureLod(depthMap,p,0.).r;
  return frustum.x/(1.-z+z*frustum.x/frustum.y);
}`}));function zp(e,t){return Math.abs(t-Bp.z)>Bp.half||Math.abs(e)>338||Math.abs(((e+26)%52+52)%52-26)<Bp.bridge?0:Bp.floor}var Bp,Vp=t((()=>{Bp={z:104,half:4.8,floor:-1.05,bridge:9.4}}));function Hp(e,t,n,r,i,a=!0){return{...om(e,t,n,r*2,i,r*2,a),r}}function Up(e,t,n,r,i,a,o,s=!0){let c=Math.cos(o),l=Math.sin(o),u=Math.abs(c)*r+Math.abs(l)*a,d=Math.abs(l)*r+Math.abs(c)*a;return{...om(e,t,n,u,i,d,s),turn:o,c,s:l,lw:r,ld:a}}function Wp(e,t,n,r,i,a){let o=t.x-e.x,s=t.z-e.z,c=n.x,l=n.z;if(e.r){let t=e.r+a,n=c*c+l*l,u=o*c+s*l,d=o*o+s*s-t*t;if(n<1e-9)return d<0?r:null;let f=u*u-n*d;if(f<0)return null;let p=Math.sqrt(f);return r=Math.max(r,(-u-p)/n),r<=Math.min(i,(-u+p)/n)?r:null}[o,s]=[o*e.c-s*e.s,o*e.s+s*e.c],[c,l]=[c*e.c-l*e.s,c*e.s+l*e.c];for(let[t,n,u]of[[o,c,e.lw/2+a],[s,l,e.ld/2+a]]){if(Math.abs(n)<1e-8){if(Math.abs(t)>u)return null;continue}let e=(-u-t)/n,a=(u-t)/n;if(r=Math.max(r,Math.min(e,a)),i=Math.min(i,Math.max(e,a)),r>i)return null}return r}function Gp(e,t,n){let r=t.x-e.x,i=t.z-e.z;if(e.r){let t=Math.hypot(r,i);return{depth:e.r+n-t,n:t>1e-6?new G(r/t,0,i/t):new G(1,0,0)}}let a=e.c??1,o=e.s??0,s=r*a-i*o,c=r*o+i*a,l=(e.lw??e.w)*.5+n-Math.abs(s),u=(e.ld??e.d)*.5+n-Math.abs(c);if(l<=0||u<=0)return{depth:0};if(l<u){let e=Math.sign(s)||1;return{depth:l,n:new G(e*a,0,-e*o)}}let d=Math.sign(c)||1;return{depth:u,n:new G(d*o,0,d*a)}}function Kp(e,t,n,r){if(e.r){let i=t-e.x,a=n-e.z,o=Math.min(1,(e.r-r)/(Math.hypot(i,a)||1));return[e.x+i*o,e.z+a*o]}if(e.turn===void 0)return[Q(t,e.lo[0]+r,e.hi[0]-r),Q(n,e.lo[2]+r,e.hi[2]-r)];let i=t-e.x,a=n-e.z,o=Q(i*e.c-a*e.s,r-e.lw/2,e.lw/2-r),s=Q(i*e.s+a*e.c,r-e.ld/2,e.ld/2-r);return[e.x+o*e.c+s*e.s,e.z-o*e.s+s*e.c]}function qp(e,t,n,r=1/0,i=0){let a=null,o=r,s=[t.x,t.y,t.z],c=[n.x,n.y,n.z];e:for(let r of e){let e=0,l=o;for(let t=0;t<3;t++){let n=s[t],a=c[t],o=r.lo[t]-i,u=r.hi[t]+i;if(Math.abs(a)<1e-8){if(n<o||n>u)continue e}else{let t=(o-n)/a,r=(u-n)/a;if(e=Math.max(e,Math.min(t,r)),l=Math.min(l,Math.max(t,r)),e>l)continue e}}if(r.r||r.turn!==void 0){let a=Wp(r,t,n,e,l,i);if(a===null)continue;e=a}e<o&&(a=r,o=e)}return a?{box:a,dist:o,point:t.clone().addScaledVector(n,o)}:null}function Jp(e,t,n,r,i=1){let a=tm(n),o=nm(n),s=a.clone().multiplyScalar(Math.cos(r)).setY(Math.sin(r));if(r>.29){let n=qp(e,t,s,96);if(n?.box.attach&&n.dist>7&&n.point.y>t.y+5)return n}for(let n of e){let r=n.passage;if(!r||t.y<r.y||n.lo[1]-t.y<=5)continue;let i=a.x*r.dx+a.z*r.dz;if(Math.abs(i)<.925)continue;let o=t.x-r.x,s=t.z-r.z;if(Math.abs(o*r.dz-s*r.dx)>4.8)continue;let c=-(o*r.dx+s*r.dz)/i,l=r.length*.5/Math.abs(i),u=Math.min(21,c+l-1);if(u<9||u<c-l+1)continue;let d=qp(e,t,a.clone().multiplyScalar(u).setY(n.lo[1]-t.y).normalize(),96);if(d?.box===n)return{...d,overhead:!0}}let c=[],l=t.clone().addScaledVector(a,34).addScaledVector(o,i*8);for(let n of e){if(!n.attach||n.hi[1]<t.y+6||n.lo[1]>t.y+60)continue;let[e,s]=Kp(n,l.x,l.z,.25),u=new G(e,Math.min(n.hi[1]-.25,t.y+Q(31+r*21,19,55)),s);u.y=Math.max(u.y,n.lo[1]+.25),u.sub(t);let d=u.length(),f=u.dot(a),p=u.dot(o);if(f<1||d>104||Math.abs(p)>f*2+7)continue;let m=Math.abs(f-33)*.8+Math.abs(p-i*9)*.74+Math.abs(u.y-33)*.48+Math.max(0,16-u.y)*2;c.push({cost:m,v:u.normalize()})}c.sort((e,t)=>e.cost-t.cost);for(let{v:n}of c){let r=qp(e,t,n,96);if(r?.box.attach&&r.point.y>t.y+5&&r.dist>7)return r}return null}function Yp(e,t,n,r,i=72){let a=tm(n).multiplyScalar(Math.cos(r)).setY(Math.sin(r)),o=null;for(let[r,s]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05],[.11,0],[-.1,.05],[-.1,-.05]]){let c=a.clone().addScaledVector(nm(n),s).addScaledVector(rm,r).normalize(),l=qp(e,t,c,i);if(!l||l.dist<6)continue;let u=l.box.hi[1],d=Math.abs(l.point.y-u)<.05;if(!d&&u-l.point.y>9)continue;let f=c.clone().setY(0).normalize(),p=l.point.clone().addScaledVector(f,d?0:.75);if(p.y=u+1.02,e.some(e=>Gp(e,p,.42).depth>.02&&p.y-.95<e.hi[1]&&p.y+.95>e.lo[1]))continue;let m=l.point.clone().setY(u+.6),h=m.clone().sub(t),g=h.length();if(g>i||qp(e,t,h.normalize(),g-1.2))continue;let _=Math.hypot(s,r)+g*.0012+(d?.05:0);(!o||_<o.score)&&(o={spot:p,lip:m,box:l.box,dist:g,score:_})}return o}function Xp(){return{p:am.clone(),v:new G,ground:!0,rope:null,hand:-1,delay:0,coyote:.12,wall:null,hp:100,hit:0,grace:0,blade:0,fire:0,land:0,leap:0,dash:0,dashes:1,evade:0,zip:null,slam:0,flip:0,launch:0,air:0,peak:0,wade:!1,regen:6,spare:1}}function Zp(e,t=!1){e.rope&&(e.rope=null,e.v.y=Math.min(32,Math.max(e.v.y,t?8:-12)+(t?10:3.4)),e.delay=t?.18:.04)}function Qp(e,t,n,r,i){let{p:a,v:o}=e;e.ground=!1;let s=e.wall;e.wall=null;let c=.39;function l(t){e.slam?(i(`slam`),e.land=1,e.slam=0,o.x*=.2,o.z*=.2):(o.y<-21&&(e.land=Math.min(1,-o.y/43)),o.y<-38&&(e.hp=Math.max(0,e.hp-Math.min(22,(-o.y-38)*1.5)),e.hit=.32,e.grace=4)),a.y=t+1,o.y=0,e.ground=!0,e.flip=0,e.dashes=e.spare}let u=zp(a.x,a.z);e.wade=u<0&&a.y<.6,a.y<1+u&&(u===0&&a.y<.6?(a.y=1,o.y=8.4,i(`splash`)):(u<0&&o.y<-3&&i(`splash`),l(u)));for(let i of t){if(a.y-1>=i.hi[1]||a.y+1<=i.lo[1])continue;let t=i.turn===void 0?c:c*1.42;if(Math.abs(a.x-i.x)>=i.w*.5+t||Math.abs(a.z-i.z)>=i.d*.5+t)continue;let{depth:s,n:u}=Gp(i,a,c);if(s<=0)continue;if(a.y-1-o.y*r>=i.hi[1]-.07&&o.y<=0){l(i.hi[1]);continue}if(a.y+1-o.y*r<=i.lo[1]+.02&&o.y>0){a.y=i.lo[1]-1,o.y=0;continue}a.addScaledVector(u,s);let d=Math.max(0,-o.dot(u));o.addScaledVector(u,d);let f=-n.dot(u);if(!i.attach||e.slam)continue;let p=n.clone().addScaledVector(u,f),m=Math.hypot(o.x,o.z);if(p.lengthSq()>.36&&f>-.2&&m>7&&!e.ground){e.wall=u,e.wallRun=`side`,p.normalize();let t=o.dot(p);o.addScaledVector(p,Math.max(0,Math.min(27-t,26*r))),o.y=U.damp(Math.max(o.y,-3),3.2+f*9,5,r),o.addScaledVector(u,-.6),e.dashes=e.spare}else f>.32&&(e.wall=u,e.wallRun=`up`,o.y=Math.max(o.y,Math.min(25,12+d*.62)),a.y>i.hi[1]-.55&&o.addScaledVector(u,-6),e.ground=!1,e.dashes=e.spare)}e.wall&&!s&&i(`wall`)}function $p(e,t,n){let{rope:r,v:i,p:a}=e,o=a.clone().sub(r.point),s=o.dot(t)/Math.max(1,-o.y);return r.age>.34&&!r.overhead&&i.y>2&&i.y<24&&s>-.42&&i.dot(t)>15}function em(e,t,n,r,i=()=>{}){let{p:a,v:o}=e,s=tm(t.yaw),c=nm(t.yaw),l=s.clone().multiplyScalar(t.z).addScaledVector(c,t.x);l.lengthSq()>1&&l.normalize();for(let t of[`hit`,`grace`,`delay`,`blade`,`fire`,`land`,`leap`,`dash`,`evade`,`flip`,`launch`])e[t]=Math.max(0,e[t]-r);if(!e.grace&&e.hp>0&&(e.hp=Math.min(100,e.hp+r*e.regen)),e.coyote=e.ground?.115:Math.max(0,e.coyote-r),e.air=e.ground?0:e.air+r,e.peak=e.ground||e.rope||e.wall?a.y:Math.max(e.peak,a.y),t.jump&&=(e.leap=.13,!1),e.zip){let{zip:t}=e;t.t+=r,e.leap&&=(t.boost=!0,0),t.track&&t.to.copy(t.track());let n=Math.min(1,t.t/t.time),s=n*n*(3-2*n),c=t.from.clone().lerp(t.to,s);if(c.y+=Math.sin(n*Math.PI)*t.arc,o.copy(c).sub(a).divideScalar(r).clampLength(0,58),a.copy(c),e.ground=!1,e.wall=null,n===1){let n=t.to.clone().sub(t.from).setY(0).normalize();t.strike?o.copy(n).multiplyScalar(4).setY(5):t.boost?(o.copy(n).multiplyScalar(27).setY(15.5),e.flip=.62,i(`perfect`)):o.set(0,-1,0);let r=t.done;e.zip=null,e.delay=.08,e.dashes=e.spare,r?.()}return}let u=e.rope&&$p(e,s,c);if(!t.swing&&e.rope&&(Zp(e),u&&(o.addScaledVector(s,5.5),o.y+=3.2,e.launch=.5,i(`perfect`))),e.leap&&(e.rope?(Zp(e,!0),o.addScaledVector(s,u?9:5),e.flip=.66,e.leap=0,u&&(e.launch=.5),i(u?`perfect`:`leap`)):e.wall?(o.addScaledVector(e.wall,13),e.wallRun===`side`&&o.addScaledVector(s,4),o.y=19,e.leap=0,e.flip=.5,i(`leap`)):e.coyote&&(o.y=e.wade?12:16,e.ground=!1,e.coyote=e.leap=0,i(`leap`))),t.dash&&(t.dash=!1,!e.dash&&(e.ground||e.dashes>0)&&!e.slam)){let t=l.lengthSq()>.01?l.clone().normalize():s.clone(),n=Math.max(0,o.dot(t));e.ground||e.dashes--,e.rope&&=null,o.copy(t.multiplyScalar(Math.max(e.ground?25:30,n+8))).setY(e.ground?1.5:Math.max(4.5,o.y*.35)),e.dash=.52,e.evade=.3,i(`dash`)}if(t.slam&&(t.slam=!1,!e.ground&&!e.slam&&!e.wade&&a.y>zp(a.x,a.z)+3&&(e.rope=null,e.slam=1,o.set(o.x*.35,-30,o.z*.35),i(`dive`))),!e.rope&&t.swing&&!e.delay&&!e.slam){let r=Jp(n,a,t.yaw,t.pitch,-e.hand);r?(e.hand=-e.hand,e.rope={...r,length:r.dist,age:0},(e.ground||e.wall)&&(o.y=Math.max(o.y,13),o.addScaledVector(c,Q(r.point.clone().sub(a).dot(c)*.42,-9,9))),o.dot(s)<17&&o.addScaledVector(s,Math.min(13,17-o.dot(s))),o.y<-16&&o.addScaledVector(s,Math.min(9,(-o.y-16)*.42)),e.ground=!1,e.coyote=0,e.flip=0,e.dashes=e.spare,i(`catch`)):e.delay=.075}let d=e.rope;if(d){d.age+=r;let e=a.clone().sub(d.point),n=e.length();e.normalize();let i=Q(3.4+(13-a.y)*.74,3.4,14);d.length=Math.max(5,Math.min(d.length,n+.65)-i*r),o.y-=27*r;let u=l.lengthSq()?l:s;if(o.addScaledVector(u,r*(o.dot(u)<33?23:9)),o.addScaledVector(c,-o.dot(c)*r*2.1),o.addScaledVector(c,t.x*r*15),n>=d.length-.1){let n=o.dot(e);if(n>-i){o.addScaledVector(e,-i-n);let r=o.dot(c),a=9+7*Math.abs(t.x),s=Q(r,-a,a)-r;Math.abs(s)>0&&e.y<-.18&&(o.addScaledVector(c,s),o.y-=s*c.dot(e)/e.y)}}a.y<5&&o.y<2&&(o.y+=r*48)}else if(e.slam)o.x*=1-3*r,o.z*=1-3*r,o.y=Math.max(-66,o.y-150*r);else if(e.ground){let n=Math.hypot(o.x,o.z),i=e.wade?5.5:t.dive?20:12,a=l.multiplyScalar(Math.max(i,n-(e.wade?60:19)*r));o.x=U.damp(o.x,a.x,12,r),o.z=U.damp(o.z,a.z,12,r),o.y-=32*r}else{let n=e.launch&&!t.dive?.62:1;if(o.y-=(t.dive?73:28)*n*r,l.lengthSq()){o.addScaledVector(l,r*(o.dot(l)<14?23:4));let e=l.clone().cross(rm);o.addScaledVector(e,-o.dot(e)*r*1.6);let n=Math.hypot(o.x,o.z);if(t.z>0&&n>12){let e=Math.atan2(o.x,-o.z),i=Math.atan2(Math.sin(t.yaw-e),Math.cos(t.yaw-e)),a=e+Q(i,-1.7*r,1.7*r);o.x=Math.sin(a)*n,o.z=-Math.cos(a)*n}}}let f=o.length(),p=t.dive||e.slam?58:45;if(f>p&&o.multiplyScalar(1-Math.min(.5,(f-p)*.055*r*4)),o.clampLength(0,e.slam?68:62),a.addScaledVector(o,r),d){let e=a.clone().sub(d.point),t=e.length();t>d.length&&a.addScaledVector(e,(d.length-t)/t)}if(Qp(e,n,l,r,i),d&&e.rope){let t=d.point.clone().sub(a),r=t.length(),i=qp(n,a,t.clone().normalize(),r-.08);(d.overhead&&t.dot(s)<4.5||i||r<4||d.age>2.25||t.y<1||d.age>.26&&t.dot(s)<-6&&o.y>0)&&Zp(e)}if(Math.abs(a.x)>334||Math.abs(a.z)>334)for(let e of[`x`,`z`])Math.abs(a[e])>334&&(a[e]=Math.sign(a[e])*334,o[e]*=-.25)}var Q,tm,nm,rm,im,am,om,sm=t((()=>{Z(),Vp(),Q=U.clamp,tm=e=>new G(Math.sin(e),0,-Math.cos(e)),nm=e=>new G(Math.cos(e),0,Math.sin(e)),rm=new G(0,1,0),im=1/120,am=new G(-9.7,39,10.5),om=(e,t,n,r,i,a,o=!0)=>({x:e,y:t,z:n,w:r,h:i,d:a,lo:[e-r/2,t-i/2,n-a/2],hi:[e+r/2,t+i/2,n+a/2],attach:o})}));function cm(e){let t=[];function n(n,r,i=e.w,a=e.d,o=e.x,s=e.z){r>n&&t.push(om(o,(n+r)/2,s,i,r-n,a))}let r=e.lo[1];for(let t of e.passages.sort((e,t)=>e.y-t.y)){if(t.y<r||t.y+9>e.hi[1]-1)throw Error(`Passage out of bounds at `+[e.x,e.z,t.y]);n(r,t.y);let i=((t.dx?e.d:e.w)-12)*.5;r=t.y+9;for(let a of[-1,1]){let o=a*(12+i)*.5;n(t.y,r,t.dx?e.w:i,t.dx?i:e.d,e.x+t.dz*o,e.z-t.dx*o)}}n(r,e.hi[1]);for(let n of e.passages)t.find(e=>e.lo[1]===n.y+9).passage=n;e.parts=t}function lm(e,t,n,r,i,a){let o=new Map(e.filter(e=>!e.lo[1]).map(e=>[[e.x,e.z].join(),e])),s=[],c=[],l=[];function u(e,t,r,a){let o={x:e.x,z:e.z,dx:t,dz:r,y:i[a].y,tier:a,length:t?e.w:e.d,id:s.length};return(e.passages??=[]).push(o),s.push(o),e.marketId!==void 0&&e.marketSide%2===t&&(n[e.marketId*i.length+a].gate=o),o}function d(e,n,r,a,o,s,l=7.6,u=!1){let d=i[s].y,f=om(e,d-.53,n,r?o:l,1.06,r?l:o,!1);if(c.push({x:e,z:n,dx:r,dz:a,length:o,tier:s,y:d,width:l,junction:u,box:f}),t.push(f),u)for(let r of[-1,1])for(let i of[-1,1])t.push(om(e+r*5.37,d+1.11,n+i*5.37,2.46,2.22,2.46,!1))}function f(e,t,s,c,f){let p=Number(t!==c),m=1-p,h=c-t+(f-s),g=+!!p,_=i[e].y,v=[];for(let r=0;r<=h;r+=52){let c=o.get([t+p*r,s+m*r].join());if(!c)continue;let l=(p?c.w:c.d)*.5,d=c.marketSide===g,f=c.marketSide===g+2;!(r===0&&d)&&!(r===h&&f)&&u(c,p,m,e),(d||f)&&(n[c.marketId*i.length+e].connected=!0),v.push({u:r,lo:r-l-(f?a:0),hi:r+l+(d?a:0),b:c})}let y=v[0],b=v.at(-1),x=y.b.marketSide===g?y.hi-3.2:y.lo+3.2,S=b.b.marketSide===g+2?b.lo+3.2:b.hi-3.2;l.push({x:t+p*x,z:s+m*x,dx:p,dz:m,length:S-x,tier:e,y:_});for(let n=1;n<v.length;n++){let i=v[n-1],a=v[n];if(r.some(t=>t.tier===e&&t.a===i.b.marketId&&t.b===a.b.marketId))continue;let o=i.hi,c=a.lo;function l(n,r){let i=(n+r)*.5;d(t+p*i,s+m*i,p,m,r-n,e)}let u=p?78-t:78-s;e===1&&(p?s:t)===78&&u>o&&u<c?(l(o,u-7),p&&d(78,78,1,0,14,e,14,!0),l(u+7,c)):l(o,c)}}f(2,-130,26,234,26),f(1,-130,26,26,26),f(1,26,-26,182,-26),f(1,-26,78,130,78),f(1,78,26,78,130),f(2,-78,-182,-78,26),f(2,234,78,234,234),f(2,-26,130,-26,286),f(1,26,182,182,182);for(let[e,t,n]of[[-26,26,1],[26,26,1],[78,-26,1],[-78,-78,0],[234,130,0]]){let r=u(o.get([e,t].join()),n,1-n,0),i=r.length/2-1;l.push({...r,x:e-i*r.dx,z:t-i*r.dz,length:2*i})}for(let n of e)n.passages&&(cm(n),t.splice(t.indexOf(n),1,...n.parts));return{passages:s,links:c,routes:l,walls:e.flatMap(e=>e.parts??[e])}}function um(e,t){for(let n of e.passages){if(t.y<n.y||t.y>n.y+9)continue;let e=t.x-n.x,r=t.z-n.z;if(Math.abs(e*n.dx+r*n.dz)<=n.length*.5&&Math.abs(e*n.dz-r*n.dx)<=6)return{tier:n.tier,label:`PASSAGE`}}for(let n of[e.links,e.crossings])for(let{tier:e,box:r,junction:i}of n)if(!(t.y<r.hi[1]||t.y>r.hi[1]+9)&&Math.abs(t.x-r.x)<=r.w*.5&&Math.abs(t.z-r.z)<=r.d*.5)return{tier:e,label:i?`PLAZA`:`BRIDGE`};return null}var dm=t((()=>{sm()}));function fm(e,t,n){return[e.x+t*e.c+n*e.s,e.z-t*e.s+n*e.c]}function pm(e,t,n,r,i,a,o){let[s,c]=fm(e,t,n);return om(s,r,c,e.s?a:i,o,e.s?i:a,!1)}function mm(e,t){for(let n of e){if(Math.abs(t.y-n.y-1)>.16)continue;let e=t.x-n.x,r=t.z-n.z,i=e*n.c-r*n.s,a=e*n.s+r*n.c;if(Math.abs(i)<=n.width/2+.2&&a>=0&&a<=(n.tier?7.45:5.3))return{m:n,lift:Math.abs(i-n.lift)<4.5}}return null}function hm(e){if(!e.gate)return null;let[t,n]=fm(e,0,e.tier?7.08:3.32);return{x:t,z:n,y:e.y+1,yaw:-e.angle,passage:!0}}function gm(e,t){let[n,r]=fm(e,e.lift,3.32);return{x:n,z:r,y:vm[t].y+1,yaw:-e.angle-Math.PI/2}}function _m(e,t,n){let r=[],i=[],a=new Map(e.filter(e=>!e.lo[1]).map(e=>[[e.x,e.z].join(),e]));function o(e,n,i){let o=a.get([e,n].join());if(!o||o.h<45||o.marketSide!==void 0)throw Error(`Invalid market lot `+[e,n]);let s=i*Math.PI/2,c=Math.round(Math.cos(s)),l=Math.round(Math.sin(s)),u=l?o.d:o.w;o.marketSide=i,o.marketId=r.length/vm.length;let d={x:e+l*o.w/2,z:n+c*o.d/2,width:u,angle:s,s:l,c,lift:u/2-1.88,id:o.marketId};for(let[e,{y:n}]of vm.entries()){let i={...d,y:n,tier:e};e&&(i.deck=pm(i,0,ym/2,n-.54,u,ym,1.08),t.push(i.deck)),r.push(i)}return d}function s(e,n,r,a){let s=o(e,n,r),c=o(e+s.s*52,n+s.c*52,(r+2)%4),l=Math.hypot(c.x-s.x,c.z-s.z)-ym*2,u=vm[a].y,d=pm(s,0,ym+l/2,u-.37,5.6,l,.74);t.push(d),i.push({a:s.id,b:c.id,tier:a,box:d,span:l})}s(-26,26,1,2),o(26,-26,3),o(-26,-78,2),o(26,-78,2),s(78,-26,1,1),o(-78,26,2),o(-26,78,1),o(130,78,3),o(78,130,2),s(26,-182,1,1),s(26,-234,2,2),s(182,-130,0,2),s(234,26,3,1),s(234,78,0,2),s(26,182,1,1),s(-26,182,0,2),s(-130,130,0,1),s(-234,-78,3,2),s(-234,234,1,1),s(-78,-234,0,2),o(182,234,2),o(286,-234,3),o(-286,78,1),o(-78,286,2),o(-130,26,1),o(182,-26,3),o(78,26,0),o(234,234,2),o(-26,130,0),o(-26,286,2),o(182,182,3);let c=lm(e,t,r,i,vm,ym);for(let e of r){let n=e.width/2,r=e.gate?[[-n,-7],[7,n-3.76]]:[[-n,n-3.76]];e.shopSpans=r;for(let[n,i]of r)t.push(pm(e,(n+i)/2,.75,e.y+4.74,i-n,1.5,.54))}let l=[];function u(e,n,r,i,a,o,s,c=0,u=1){let[d,f]=fm(e,r,i);l.push({name:n,x:d,z:f,y:e.y,angle:e.angle+c,k:u}),t.push(pm(e,r,i,e.y+s/2,a,o,s))}function d(e,t,n,r){u(e,`Sakura`,t,n,1.34*r,1.34*r,1.32*r,r*71,r)}function f(e,t,n,r,i=Math.PI){u(e,`Stand`+r,t,n,2.68,1.46,[2.82,2.31,2.83][r],i)}for(let e of r){let{id:t,tier:n}=e,r=e.width/2;n===0?f(e,-r+1.84,.95,0,0):n===1?(f(e,-r+4,5.96,1),t%2&&f(e,r-4.7,5.96,1)):(d(e,-r+3.1,6,.83+t%4*.046),t!==0&&t%3!=1?d(e,r-4.5,6,.72):t!==0&&f(e,r-5,6,2))}for(let[e,r]of n.entries()){let n={...r,y:0,tier:e,angle:0,s:0,c:1};d(n,0,0,1.8);for(let r=0;r<4;r++){n.angle=r*Math.PI/2,n.s=Math.round(Math.sin(n.angle)),n.c=Math.round(Math.cos(n.angle)),d(n,13,13,1.06),t.push(pm(n,0,4.82,.27,3.8,.82,.54));for(let t of[-1,1])f(n,t*5,13.36,(e+r+Number(t>0))%3)}}return{markets:r,crossings:i,props:l,...c}}var vm,ym,bm=t((()=>{dm(),sm(),vm=[{name:`Lantern Row`,y:0,tint:`#ff894f`},{name:`Circuit Walk`,y:18,tint:`#5ce5ff`},{name:`Canopy Gardens`,y:38,tint:`#91ffd0`}],ym=7.3}));function xm(e,t){let{x:n,z:r,base:i,top:a,style:o,seed:s}=t,c=Cm[o],l=Math.max(3,Math.floor((a-i)/c)),u=a-l*c,d={seed:s,turn:s*.9,spin:s>.5?1:-1,side:s*10%1>.5,sx:s>.5?1:-1,sz:s*4%1>.5?1:-1},f=[],p=[],m=[];for(let t=0;t<l;t++){let a=t?u+t*c:i,o=u+(t+1)*c,s=Dm[e]((t+.5)/l,d,t).map(e=>({...e,x:n+(e.x||0),z:r+(e.z||0),y0:a,y1:o})),h=Om.has(e),g=h&&Dm[e](t/l,d,t),_=h&&Dm[e]((t+1)/l,d,t);f.push(...s.map((e,n)=>({...e,n:t,r0:g?g[n].r:e.r,r1:_?_[n].r:e.r})));let v=(e,t)=>[`r`,`w`,`d`,`x`,`z`,`turn`].every(n=>Math.abs((e[n]??0)-(t[n]??0))<.02);m.length===s.length&&(s.every((e,t)=>v(e,m[t]))||km[e]&&t%km[e]!==0)?m.forEach((e,t)=>(e.y1=o,e.r=e.r&&Math.max(e.r,s[t].r))):(p.push(...m),m=s.map(e=>({...e})))}p.push(...m);let h=[];for(let e of f){let t=h.findLast(t=>t.y1===e.y0&&[`r0`,`r1`,`w`,`d`,`x`,`z`,`turn`].every(n=>t[n]===e[n]));t&&(e.w||e.r0===e.r1)?t.y1=e.y1:h.push({...e})}let g=p.map(({r:e,w:t,d:n,turn:r,x:i,z:a,y0:o,y1:s})=>{let c=(o+s)/2,l=s-o;return e?Hp(i,c,a,e,l):r===void 0?om(i,c,a,t,l,n):Up(i,c,a,t,l,n,r)});return{name:e,...t,floor:c,count:l,plates:h,boxes:g}}function Sm(e,t){let{towers:n,boxes:r,plazas:i}=e,a=[],o=new Map;for(let e of n){let t=e.x+`,`+e.z;o.has(t)||o.set(t,[]),o.get(t).push(e)}let s=(e,t)=>e.splice(e.indexOf(t),1);function c(e){for(let t of e)s(n,t),s(r,t)}function l(e,t){let n=xm(e,t);return a.push(n),r.push(...n.boxes),n}let u={x:-156,z:-52,y:31};for(let[e,t]of[[-182,-78],[-130,-78],[-182,-26],[-130,-26]]){c(o.get(e+`,`+t)),o.delete(e+`,`+t);let i=om(e,u.y/2,t,32,u.y,32);i.podium=!0,n.push(i),r.push(i)}let d={name:`arcology`,...u,style:3,seed:.62,floor:3.15,plates:[],boxes:[],gardens:[]};d.top=u.y+110.25;for(let e=0;e<7;e++){let t=86-e*7.6,n=25+e*1.6,r=u.y+e*5*3.15,i=r+15.75,a=(t-n)/2,o=(t+n)/4;for(let s of[-1,1]){let[c,l]=e%2?[t,n]:[n,t];for(let[t,n,f,p]of[[0,s*o,c,a],[s*o,0,a,l]]){let a={x:u.x+t,z:u.z+n,w:f,d:p,y0:r,y1:i};d.boxes.push(om(a.x,(r+i)/2,a.z,f,i-r,p));for(let t=0;t<5;t++)d.plates.push({...a,y0:r+t*3.15,y1:r+(t+1)*3.15,n:e*5+t})}}for(let n of[-1,1])for(let r of[-1,1])d.gardens.push([u.x+n*(t/2-2),i,u.z+r*(t/2-2-e%3*6)])}d.gardens.splice(-4),a.push(d),r.push(...d.boxes);for(let[e,i]of o){let a=i.find(e=>!e.lo[1]);if(a.marketSide!==void 0||a.passages||a.parts||Mm.has(e))continue;let{x:o,z:s}=a,u=Math.max(...i.map(e=>e.hi[1])),d=t(),f=t(),p=Am.get(e);if(!p&&(f<.2||Math.abs(o)<30&&s<0))continue;let m=jm[Number(o>0)+2*Number(s>0)],h=p?.[0]??m[Math.floor(f*7919)%m.length],g=p?.[1]??Math.max(42+d*13%1*52,u*(.95+d*.5));c(i);let _=9.6+3.2*Math.floor(d*3),v=om(o,_/2,s,a.w,_,a.d);v.podium=!0,n.push(v),r.push(v),l(h,{x:o,z:s,base:_,top:g,seed:d,style:Math.floor(f*977)%5})}let f=[];for(let[t,n,i,a,o]of[[-208,130,1,27,18],[-208,-286,1,24,14.4],[208,286,1,33,21.6],[208,-182,1,30,18],[-286,208,0,25,14.4],[130,208,0,31,21.6],[286,-52,0,36,18],[-234,0,0,22,14.4],[104,234,1,26,14.4]]){let s=om(t,a+o/2,n,i?34:17,o,i?17:34);[...e.decks,...e.links.map(e=>e.box),...e.crossings.map(e=>e.box),...e.markets.map(e=>e.deck).filter(Boolean)].some(e=>[0,1,2].every(t=>s.lo[t]<e.hi[t]+3&&s.hi[t]>e.lo[t]-3))||(s.gateway=!0,f.push(s),r.push(s))}return e.forms=a,e.gates=f,e.walls=e.walls.filter(e=>r.includes(e)).concat(n.filter(e=>e.podium),a.flatMap(e=>e.boxes),f),e}var Cm,wm,Tm,Em,Dm,Om,km,Am,jm,Mm,Nm=t((()=>{sm(),Cm=[3.8,3.42,3.6,3.15,4],wm=Math.PI*2,Tm=(e,t,n)=>e+(t-e)*n,Em=e=>e*e*(3-2*e),Dm={drum:()=>[{r:13.4}],bullet:e=>[{r:14.2*Math.sqrt(Math.max(.05,1-Math.max(0,e-.34)**2*1.9))}],waist:e=>[{r:Tm(9.2,14.3,Math.abs(e-.56)**1.4*2.35)}],twist:(e,t)=>[{w:21.6,d:21.6,turn:t.turn+t.spin*Em(e)*1.9}],screw:(e,t)=>[{w:25-7*e,d:17-3*e,turn:t.turn+t.spin*e*2.9}],prism:(e,t)=>[{w:21.4,d:21.4,turn:Math.PI/4+t.turn}],crates:(e,t,n)=>{let r=Math.floor(n/5),i=r*2.4+t.seed*wm;return[{w:22+4*(r*7%3==0),d:21+4*(r*5%3==1),x:3.4*Math.cos(i),z:3.4*Math.sin(i)}]},steps:(e,t)=>{let n=Math.floor(e*5)/5,r=Tm(28,11,n),i=Tm(28,13,n);return[{w:r,d:i,x:t.sx*(14-r/2),z:t.sz*(14-i/2)}]},twins:(e,t,n)=>{let r=n%9==7||n%9==8,i=8-1.2*Math.sin(e*Math.PI),a=e=>t.side?{x:0,z:e*i}:{x:e*i,z:0},o=[{r:6.7,...a(-1)},{r:6.7,...a(1)}];return r&&o.push(t.side?{w:5,d:10}:{w:10,d:5}),o},saucer:e=>[{r:e<.7?Tm(7.4,5.6,e/.7):e<.93?14.6-Math.abs(e-.81)*22:7}],eye:(e,t)=>{let[n,r]=t.side?[14,29]:[29,14];if(e<.6||e>.86)return[{w:n,d:r}];let i=7.6;return[-1,1].map(e=>t.side?{w:n,d:i,z:e*(14.5-i/2)}:{w:i,d:r,x:e*(14.5-i/2)})}},Om=new Set([`bullet`,`waist`,`twins`]),km={twist:1,screw:1,bullet:2,waist:2,saucer:2,twins:2},Am=new Map(Object.entries({"78,-78":[`twist`,171],"26,-130":[`bullet`,118],"-26,-130":[`prism`,74],"130,-130":[`screw`,158],"234,-78":[`drum`,128],"-182,-130":[`waist`,96],"-26,-234":[`twist`,104],"-130,26":null,"78,234":[`bullet`,96],"-78,234":[`screw`,139],"-182,130":[`saucer`,126],"286,130":[`twist`,146],"286,-26":[`eye`,122],"-26,-286":[`eye`,98],"234,286":[`twins`,132],"-130,286":[`drum`,104],"-182,286":[`twins`,118],"130,-26":null,"182,-182":[`crates`,82],"286,26":[`crates`,104],"78,-286":[`twins`,121],"182,-286":[`waist`,97],"-286,-26":[`eye`,104],"-130,234":[`bullet`,126],"286,182":[`steps`,132],"130,234":[`prism`,78],"182,286":[`saucer`,88]})),jm=[[`crates`,`steps`,`prism`,`drum`,`crates`],[`twist`,`bullet`,`eye`,`screw`,`steps`],[`waist`,`drum`,`twins`,`saucer`,`steps`],[`crates`,`crates`,`steps`,`prism`,`twins`]],Mm=new Set([`130,-78`,`-26,-182`,`-130,-182`,`-78,-130`,`-26,-26`,`26,26`,`-78,26`,`130,26`])}));function Pm(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function Fm(){let e=Pm(33),t=[],n=[],r=[];function i(e,i,a,o,s,c=0,l=!0){let u=om(e,c+s/2,i,a,s,o,l);return r.push(u),l?t.push(u):n.push(u),u}let a=[{x:78,z:78},{x:-78,z:-26},{x:130,z:130},{x:130,z:-182}];for(let t=-6;t<6;t++)for(let n=-6;n<6;n++){let r=t*52+26,o=n*52+26,s=28+Math.floor(e()*7),c=29+Math.floor(e()*6),l=22+Math.round(e()**1.55*103);if(t===-1&&n===0)i(r,o,24,34,49);else if((t===0||t===-1)&&n<0&&(l=[0,56,74,44,81,62,90][-n]-(t===-1?14:0)),(t===-5||t===-4)&&n===4&&(l=52),t===1&&n===0&&(l=67),t===2&&n===0&&(l=59),t===-2&&n===-2&&(l=55),t===4&&n===3&&(l=53),t===3&&n===3&&(l=54),t===1&&n===-2&&(l=137),t===-2&&n===-3&&(l=121),t===1&&n===-4&&(l=152),t===0&&n===0&&(l=68),t===-2&&n===1&&(l=32),t===2&&n===-2&&(l=34),t===0&&n===-3&&(l=29),!a.some(e=>e.x===r&&e.z===o)){if(l>88&&e()<.6){let e=r===-78||r===234?52:46;i(r,o,s,c,e),i(r,o,s-6,c-6,l-e,e)}else i(r,o,s,c,l)}}for(let[e,t,n,r]of[[0,-78,21],[0,130,17],[104,-130,25],[-104,130,33],[-156,-78,24],[156,78,22],[-52,-182,20],[78,-52,23,1],[-78,104,17,1],[26,156,22,1]])i(e,t,r?7:34,r?34:7,1.6,n-1.6,!1);return i(-156,0,5.5,648,1.7,13,!1),i(0,-156,648,5.5,1.7,17,!1),Sm({towers:t,decks:n,boxes:r,plazas:a,..._m(t,r,a)},Pm(2089))}var Im=t((()=>{bm(),sm(),Nm()}));function Lm(e,t){let n=e.j;e.rotation.set(.025,Math.PI-.61,0),e.position.y=.004*Math.sin(t*1.85),n.body.rotation.set(-.043+.012*Math.sin(t*1.85),.075+.024*Math.sin(t*.85),.016),n.head.rotation.set(-.026+.025*Math.sin(t*1.03),-.135+.065*Math.sin(t*.84),-.06);for(let e of[-1,1]){let r=e===1?`R`:`L`;n[`arm`+r].rotation.set(e===1?-.24:.02,0,e*(.255+.016*Math.sin(t*1.85))),n[`fore`+r].rotation.set(e===1?.53:.32,0,-e*.15),n[`leg`+r].rotation.set(.24*e,0,.24*e),n[`shin`+r].rotation.x=-.18}}function Rm(e,t,n,r,i){let a=e.j,o=Math.hypot(t.v.x,t.v.z),s=t.rope||t.zip?.line,c=t.wall&&t.wallRun===`side`,l=s||!t.ground&&!t.wall,u=e.userData.heading??-n.yaw,d=Math.atan2(-t.v.x,-t.v.z),f;if(l)f=o>.05?d:u;else{let e=c?d:t.wall?Math.atan2(t.wall.x,t.wall.z):!t.fire&&!t.blade&&o>2?d:-n.yaw;f=u+Math.atan2(Math.sin(e-u),Math.cos(e-u))*(1-Math.exp(-i*19))}e.userData.heading=f;let p=t.ground||t.wall,m=p?Q((t.wall?16:o)/10,0,1):0,h=e.userData.phase=(e.userData.phase||0)+i*(6+8*m),g=Math.sin(h)*m,_=Math.sin(r*2.45)*(1-m),v=s?Math.sin(Q(s.age*6,0,1)*Math.PI):0,y=t.ground?(1-m)*.12+t.land*.48:0;e.position.copy(t.p);let b=t.slam?.42:t.zip?-1.12:t.dash>.24?-.62:t.wall&&!t.rope?c?-.3:-.19:t.ground?-.14*o/14:t.rope?Q(t.v.y/49,-.52,.51):n.dive?-1.25:-.31,x=c?.62*Math.sign(t.wall.x*-t.v.z+t.wall.z*t.v.x||1)*-1:t.rope?-t.hand*(.19+.08*v):p?.034*g:0,S=U.damp(e.userData.bank||0,x,11,i);e.userData.bank=S;let C=t.flip>0?-Math.PI*2*(1-(t.flip/.66)**1.35):0,w=t.blade>0&&t.swing===2?Math.PI*2*(1-t.blade/.4):0;e.rotation.set(b+C,f+w,S,`YXZ`),e.position.add(new Vm(0,-.98,0).applyQuaternion(e.quaternion)),e.position.y+=(p?.055*Math.abs(g):0)-t.land*.15;let T=(e,t)=>U.damp(e,t,15,i),E=t.blade?Math.sin(14*t.blade)*(t.swing===1?-.7:.62):t.rope?t.hand*(.25+.2*v):-g*.23;a.body.rotation.set(T(a.body.rotation.x,p?-y-.05+.019*_:-.11+.1*v),T(a.body.rotation.y,E),T(a.body.rotation.z,t.rope?t.hand*.11:g*.037));let D=Math.atan2(Math.sin(-n.yaw-f),Math.cos(-n.yaw-f));a.head.rotation.set(-b*.53+n.pitch*.35-a.body.rotation.x*.66,T(a.head.rotation.y,Q(D,-.57,.57)-a.body.rotation.y*.79),-S*.37),e.updateMatrixWorld();let O=1-Math.exp(-i*21);for(let e of[-1,1]){let i=e===1?`R`:`L`,o=a[`arm`+i],c=a[`fore`+i],l=s&&t.hand===e,u=t.fire&&e===(t.rope?t.hand*-1:t.arm??1),d=t.blade&&e===1,f=new hn;if(l||u){let e=l?s.point.clone().sub(o.getWorldPosition(new Vm)).normalize():tm(n.yaw).multiplyScalar(Math.cos(n.pitch)).setY(Math.sin(n.pitch));f.setFromUnitVectors(Um,e.applyQuaternion(o.parent.getWorldQuaternion(new hn).invert()))}else if(d){let e=1-t.blade/(t.swing===2?.4:.3);t.swing===1?f.setFromEuler(new Un(1.35-.3*e,1.5-3*e,-.2,`YXZ`)):t.swing===2?f.setFromEuler(new Un(1.5,-.5,.35,`YXZ`)):f.setFromEuler(new Un(2.2-1.7*e,-1.25+2.3*e,.28,`YXZ`))}else t.slam?f.setFromEuler(new Un(e===1?2.75:-.5,0,e*.42)):t.flip>.08?f.setFromEuler(new Un(.9,0,e*.5)):f.setFromEuler(new Un(p?-.13-e*g*.97:n.dive?-.36:-.81+.28*Math.sin(r*2+e),0,e*(p?.21+_*.015:t.rope?.74+.29*v:n.dive?.26:1.35)));o.quaternion.slerp(f,l||u?1:O),c.quaternion.slerp(l||u?Hm:new hn().setFromAxisAngle(new Vm(1,0,0),d?.31:p?.43+m*.82+_*.036:.29),O);let x=a[`leg`+i],S=a[`shin`+i];x.rotation.z=T(x.rotation.z,e*(p?.18-.095*m:.22+(e===t.hand?.19:.04))),x.rotation.x=U.lerp(x.rotation.x,p?.14+y+e*g*.91+e*.135*(1-m):n.dive?.05:t.flip>.08||t.slam?1.55:e===t.hand?1.05+.23*v+.13*Math.sin(r*3):-.21+.1*Math.cos(r*3),O),S.rotation.x=U.lerp(S.rotation.x,p?-.26-y*.68-Math.max(0,Math.cos(h)*e)*m*1.38:n.dive?-.24:t.flip>.08||t.slam?-1.9:e===t.hand?-1.31-.23*v:-.74-.23*Math.cos(r*3),O);let C=a[`foot`+i];if(C){let r=p?Q(-x.rotation.x-S.rotation.x-b,-.48,.52):n.dive?-.82:e===t.hand?-.39:-.66;C.rotation.x=T(C.rotation.x,r),C.rotation.z=-e*(p?.12:.02)}}if(t.ground&&!t.wall&&a.footL&&a.footR){let n=a.footL.getWorldPosition(new Vm).y,r=a.footR.getWorldPosition(new Vm).y,i=Math.min(n,r)-.106-(t.p.y-1);e.position.y-=Q(i,-.07,.11)*(1-m*.76)}a.sword.visible=t.blade>0,a.sword.scale.z=Q(t.blade*16,.03,1)}function zm(e,t){return e.j[t===1?`foreR`:`foreL`].localToWorld(new Vm(0,-.28,-.08))}function Bm(e,t,n){if(e.userData.walk)return e.userData.walk(t,n);for(let r of[-1,1]){let i=r===1?`R`:`L`,a=r*Math.sin(t);e.j[`leg`+i].rotation.x=(.18+a)*n;let o=e.j[`shin`+i];o&&(o.rotation.x=-n*(.22+Math.max(0,-Math.cos(t)*r)*1.05));let s=e.j[`arm`+i];s&&(s.rotation.set(-.13-a*n*.84,0,r*.12),e.j[`fore`+i].rotation.x=.29+n*.27)}e.j.head&&(e.j.head.rotation.y=Math.sin(.35*t)*.16)}var Vm,Hm,Um,Wm=t((()=>{Z(),sm(),Vm=G,Hm=new hn,Um=new Vm(0,-1,0)}));function Gm(e,t,n,r,i,a,{u:o=0,v:s=0,pairs:c=!0}={}){let l=2*Math.PI/n,u=2*r+i*l,d=(n===4?r:0)+i,f=t()*u*n,p=f>u*n/2?-1:1,m=1.03+t()*.61,h=c&&t()<(n===2?.79:.19),g=u*n/(h?a-1:a);for(let t=0;t<a;t++){let a=h&&t<2,c=f+(a?1.05*t:(h?t-1:t)*g),_=a?f:c;e((e,h)=>{let g=h*.72+_,v=c+h*m+.4*Math.sin(g),y=Math.floor(v/u),b=v-y*u,x=y%n*l,S=Math.max(0,b-2*r)/i,C=Math.min(b-r,r)+i*Math.sin(S),w=-d+i*(1-Math.cos(S)),T=Math.sin(x),E=Math.cos(x);e.u=o+(C*E-w*T)*p,e.v=s+C*T+w*E,e.yaw=p*(-Math.PI/2-x-S),e.pace=m+.288*Math.cos(g),e.travel=v,e.glance=a?(t?-.47:.34)*Math.max(0,Math.sin(h*.89+f)):0,e.idle=0})}}function Km(e,t,n,r,i,a){let o=r/(.76+t()*.39),s=o+3.1+t()*5,c=t()*2*s;for(let t of a?[-1,1]:[0])e((e,a)=>{let l=a+c,u=Math.floor(l/s),d=u%2?-1:1,f=Math.min(1,(l-u*s)/o),p=$m(f),m=$m(Math.min(1,4*f,4*(1-f)));e.u=n+t*.48+d*r*(p-.5),e.v=i+.09*m,e.yaw=-d*m*Math.PI/2+t*.42*(1-m),e.pace=r/o*6*f*(1-f),e.travel=(u+p)*r,e.idle=1-m,e.glance=e.idle*(.33*Math.sin(a*1.5+c)+t*.37)})}function qm(e){let t=Pm(812),n=[];function r(e,r,i,a,o,s=t){let c=Math.sin(a),l=Math.cos(a),u=new ni(new G(e,i+.94,r),o),d=[];return n.push({bounds:u,walkers:d}),t=>{let n=Xm[Math.floor(s()*Xm.length)],o=Math.floor(s()*6),u=s()>.5?`local`:`courier`,f=.937+s()*.119,p=s()*2*Math.PI;d.push({coat:n,variant:o,kind:u,height:f,phase:p,position:new G,sample(n){t(this,n),this.position.set(e+this.u*l+this.v*c,i,r-this.u*c+this.v*l),this.yaw+=a}})}}for(let e=-6;e<6;e++)for(let n=-6;n<6;n++)Gm(r(52*e+26,52*n+26,0,0,29),t,4,17.85,1.45,2+Math.floor(t()*3));for(let{x:n,z:i,y:a,angle:o,width:s,tier:c}of e?.markets??[]){let e=c>0,l=n*Math.sin(o)+i*Math.cos(o),u=Math.abs(l-52*Math.round(l/52));if(!e&&u<9.99999)continue;let d=r(n,i,a,o,s/2+1),f=e?2.51:Math.min(2.83,u-7.54);for(let n of[-1,1])!e&&u<13&&n>0&&t()<.44||Km(d,t,n*s*(.185+t()*.08),2.9+t()*2.1,f,t()<.28);!e&&u>=13&&Gm(d,t,2,s/2-4.9,.51,5,{u:-.9,v:4.27}),e&&Gm(d,t,2,s/2-3.06,.55,4+Math.floor(t()*3),{u:-.7,v:4.04})}for(let{x:n,z:i}of e?.plazas??[]){let e=r(n,i,0,t()*Math.PI,11);Gm(e,t,4,1.45,5.5,3),Gm(e,t,4,1.45,7.4,4)}let i=Pm(1703);for(let{x:t,z:n,dx:a,dz:o,length:s,y:c}of e?.routes??[]){let e=s/2,l=r(t+a*e,n+o*e,c,Math.atan2(-o,a),e+1,i),u=Math.max(2,Math.round(s/14));Gm(l,i,2,e-2.5,1.5,u,{pairs:!1})}for(let{a:n,tier:i,box:a,span:o}of e?.crossings??[]){let s=e.markets[n*3+i];Gm(r(a.x,a.z,s.y,s.angle-Math.PI/2,o/2+4),t,2,o/2+1.77,.67,3)}return n}function Jm(e,t,n){e.position.copy(t.position),e.scale.setScalar(t.height),e.rotation.y=t.yaw,Bm(e,t.phase+4.13*t.travel/t.height,Math.min(.56,.36*t.pace));let r=e.j;r.head.rotation.y+=t.glance;let i=t.idle*$m(Math.max(0,Math.sin(n*1.8+t.phase)));r.foreR.rotation.x+=i*1.24,r.armR.rotation.x+=i*.37,r.head.rotation.x-=i*.29,r.body.rotation.z+=t.idle*Math.sin(n*1.57+t.phase)*.027;let a=1/0;for(let e of[`L`,`R`]){let t=r[`leg`+e].rotation.x,n=t+r[`shin`+e].rotation.x,i=n+r[`ankle`+e].rotation.x,o=r.body.position.y-.05-.43*Math.cos(t)+.024*Math.sin(t)-.399*Math.cos(n)-.024*Math.sin(n)-.09*Math.cos(i);a=Math.min(a,o+(i<0?.17:-.07)*Math.sin(i))}e.position.y-=a*t.height}function Ym(e,t,n){let r=qm(n),i=n?.walls??n?.towers,a=[],o={};for(let n of[`local`,`courier`])o[n]=Array.from({length:Zm},()=>{let r=t.actor(n);return r.visible=!1,e.add(r),r});let s=new ni(new G,1.17),c=new q,l=new G;return(e,t,n,u)=>{a.length=0;for(let{bounds:o,walkers:c}of r)if(!(o.center.distanceToSquared(e.position)>(Qm+o.radius)**2||!n.intersectsSphere(o)))for(let r of c)r.sample(t),s.center.copy(r.position),s.center.y+=.92,r.dist=s.center.distanceToSquared(e.position),r.dist>=Qm**2||!n.intersectsSphere(s)||(l.subVectors(s.center,e.position),i&&qp(i,e.position,l,1,-s.radius)||a.push(r));a.sort((e,t)=>e.dist-t.dist);let d={courier:0,local:0};u.count=0;for(let e of a){if(d[e.kind]===Zm)continue;let n=o[e.kind][d[e.kind]++];n.visible=!0,n.userData.outfit(e.coat,e.variant),Jm(n,e,t),c.makeRotationY(e.yaw).setPosition(e.position.x,e.position.y+.017,e.position.z),u.setMatrixAt(u.count++,c)}for(let e of[`local`,`courier`])for(let t=d[e];t<Zm;t++)o[e][t].visible=!1;u.count&&(u.instanceMatrix.needsUpdate=!0)}}var Xm,Zm,Qm,$m,eh=t((()=>{Z(),Im(),Wm(),sm(),Xm=[1915208,0xbc4936,0xe6bc87,9147983,4157833,6837371,5449271,0xde6a37,4226930,0xd7cfd1,2699335,0xc68f2c,7631726,0xbe3866,3492215,1216154],Zm=24,Qm=88,$m=e=>e*e*(3-2*e)}));function th(e,t){let n=[];return e.traverse(r=>{if(!r.isMesh)return;if(t&&r.material.name===`Glazing`){t[e.name]=r.geometry;return}let i=r.geometry.clone(),a=r.material,o=i.attributes.position.count,s=a.name===`Coachwork`,c=new Float32Array(3*o),l=new Float32Array(3*o),u=a.emissiveIntensity*+(a.emissive.r+a.emissive.g+a.emissive.b>0);for(let e=0;e<o;++e)a.color.toArray(c,e*3),l.set([a.roughness,a.metalness,s?-1:u],e*3);i.setAttribute(`color`,new Yr(c,3)),i.setAttribute(`finish`,new Yr(l,3)),n.push(i)}),md(n)}function nh(){let e=new so({vertexColors:!0,envMapIntensity:1.23});return e.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 finish; varying vec3 vFinish;
`+e.vertexShader.replace(`#include <color_vertex>`,`
        vFinish = finish;
        vColor = vec4(color,1.);
        #ifdef USE_INSTANCING_COLOR
          if(finish.z < 0.) vColor.rgb=instanceColor;
        #endif
      `),e.fragmentShader=`varying vec3 vFinish;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vFinish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance=diffuseColor.rgb*max(0.,vFinish.z);`)},e}function rh(e,t,n=0){return new q().makeRotationY(e===1?0:Math.PI).multiply(new q().makeRotationX(-n*e)).setPosition(e*.884,.38,t*1.465)}async function ih(){let{scene:e}=await new Pd().loadAsync(`./models/fleet.glb`),t={},n=Object.fromEntries(e.children.map(e=>[e.name,th(e,/^(Apex|Nova)$/.test(e.name)?t:null)])),r=new so({color:1188398,metalness:.32,roughness:.089,opacity:.755,transparent:!0,depthWrite:!1}),i=nh();function a(t,n){let r=t?`Nova`:`Apex`,i=e.getObjectByName(r).clone();i.traverse(e=>{if(!e.isMesh)return;let t=e.material;t.name===`Coachwork`&&(e.material=new co({color:n,roughness:t.roughness,metalness:t.metalness,clearcoat:1,clearcoatRoughness:.124,envMapIntensity:1.1}),i.userData.enamel=e.material,e.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPaint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPaint=position;`),e.fragmentShader=`varying vec3 vPaint;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
            #include <roughnessmap_fragment>
            vec3 a=fract(floor(vPaint*533.)*vec3(.1031,.107,.0942));
            a+=dot(a,a.yzx+19.21);
            float d=(fract((a.x+a.y)*a.z)-.5)*(1.-smoothstep(.002,.009,length(fwidth(vPaint))));
            roughnessFactor+=d*.062;
            diffuseColor.rgb*=.78+.22*smoothstep(.115,.72,vPaint.y)+.121*d;
          `)}),t.name===`Glazing`&&(e.material=new co({color:t.color,transparent:!0,opacity:.675,depthWrite:!1,roughness:.07,metalness:.2,clearcoat:1,clearcoatRoughness:.076,envMapIntensity:1.05}))});for(let[t,n]of ah)for(let a of[r+`Wheel`,`Brake`]){let r=e.getObjectByName(a).clone();r.applyMatrix4(rh(t,n)),a===`Brake`&&t===n&&r.rotateX(Math.PI),i.add(r)}return i}return{geometry:n,metal:i,tint:r,windows:t,display:a}}var ah,oh=t((()=>{Z(),Cf(),_d(),ah=[[-1,-1],[-1,1],[1,-1],[1,1]]}));function sh(e,t,n){return e.fleet.display(t,n)}function ch(e,t,n,r){let i=new la(t,n,r);return i.frustumCulled=!1,i.count=0,e.add(i),i}function lh(e,t,n){let r=Pm(535),i=Ym(e,t,n),a=[2765890,0xff6605,7606835,556952,1524916,0xc40119,0xd8dadd,9470057],{geometry:o,metal:s}=t.fleet,c=t=>ch(e,o[t],s,128),l=[`Apex`,`Nova`].map(n=>({close:c(n),glass:ch(e,t.fleet.windows[n],t.fleet.tint,16),distance:c(n+`LOD`),wheel:c(n+`Wheel`)})),u=c(`Brake`),d=ch(e,o.WheelLOD,s,256),f=ch(e,new Va(.38,.38,.254,12).rotateZ(Math.PI/2),new so({color:1316124}),480),p=[...l.flatMap(e=>[e.close,e.glass,e.distance,e.wheel]),u,d,f],m=ch(e,new $a(3.09,5.98).rotateX(-Math.PI/2),new ao({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p; void main(){
          vec2 q=abs(p);
          float body=1.-smoothstep(.49,.99,max(q.x,q.y));
          float tires=1.-smoothstep(.063,.201,length(q-vec2(.575,.49)));
          gl_FragColor=vec4(.001,.002,.003,.972*max(body,tires));
        }`}),120),h=ch(e,new $a(1.1,.82).rotateX(-Math.PI/2),new ao({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){gl_FragColor=vec4(.001,.003,.007,(1.-smoothstep(.07,1.,length(p)))*.9);}`}),48),g=ch(e,new $a(2.85,7.2).rotateX(-Math.PI/2),new ao({transparent:!0,blending:2,depthWrite:!1,vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){float w=pow(p.y,.5);float edge=abs(p.x-.5);
       float f=(1.-smoothstep(.0,.96,p.y))*smoothstep(0.,.11,p.y)*(1.-smoothstep(.03+.12*w,.08+.405*w,edge));
       gl_FragColor=vec4(.35,.70,1.,.55*f);}`}),240),_=ch(e,new $a(2.35,2.1).rotateX(-Math.PI/2),new ao({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;void main(){float k=1.-smoothstep(.14,.55,abs(p.x-.5));gl_FragColor=vec4(1.,.007,.022,.31*k*(1.-smoothstep(.01,.98,abs(p.y-.64)*1.91)));}`}),120),v=a.map(e=>new J(e)),y=[],b=new q,x=new G;for(let e of[!0,!1])for(let t of[-1,1])for(let n=-5;n<=5;n++)for(let i=0;i<12;i++){let o=n*52+(r()>.56?4.8:1.76)*t;if(e&&n*52===Bp.z)continue;let s=(e?-Math.PI/2:0)+(t<0?Math.PI:0);y.push({across:e,s:t,lane:o,offset:i*52+(e?0:26),rotation:s,paint:Math.floor(r()*a.length)})}let S=new pa,C=new q,w=new ni(x,3.5),T=new q,E=[-1,1].map(e=>new q().makeTranslation(e*.624,.028,-5.49)),D=new q().makeTranslation(0,.029,2.53),O=ah.map(([e,t])=>rh(e,t,e===t?Math.PI:0));return(e,t)=>{e.updateMatrixWorld(),S.setFromProjectionMatrix(C.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),_.count=m.count=g.count=0;let n=ah.map(([e,n])=>rh(e,n,t*10.4/.38));for(let e of p)e.count=0;for(let{across:r,s:i,lane:a,offset:o,rotation:s,paint:c}of y){let p=((t*10.4+o)%624-312)*i;x.set(r?p:a,0,r?a:-p);let h=x.distanceToSquared(e.position);if(h>137**2||!S.intersectsSphere(w))continue;b.makeRotationY(s).setPosition(x);let y=l[c%2],C=h<361?y.close:y.distance;C===y.close&&y.glass.setMatrixAt(y.glass.count++,b),C.setColorAt(C.count,v[c]),C.setMatrixAt(C.count++,b);let k=h<225?y.wheel:h<2209?d:f;for(let e=0;e<4;e++)k.setMatrixAt(k.count++,T.multiplyMatrices(b,n[e])),h<225&&u.setMatrixAt(u.count++,T.multiplyMatrices(b,O[e]));_.setMatrixAt(_.count++,T.multiplyMatrices(b,D)),m.setMatrixAt(m.count++,T.copy(b).setPosition(x.x,.026,x.z));for(let e of E)g.setMatrixAt(g.count++,T.multiplyMatrices(b,e))}for(let e of[...p,_,m,g])e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0));i(e,t,S,h)}}var uh=t((()=>{Z(),Im(),Vp(),eh(),oh()}));function dh(e,t,n,r,i){let a=new hr,o=new Xo(35,1,.07,100);a.environment=t,a.environmentIntensity=.64;let s=e=>document.getElementById(e),c=(t,n,r)=>{let i=e.gear[t](),a=new sr;return i.scale.setScalar(n),i.position.y=r,i.traverse(e=>{e.isMesh&&/Ceramic|Steel|Olive/.test(e.material.name)&&(e.material=e.material.clone(),e.material.color.multiplyScalar(.4),e.material.envMapIntensity=.7)}),a.add(i),a.userData.spin=i.spin,a},l=[[`APEX R`,`HYPERCAR`,sh(e,!1,0xfe4106)],[`NOVA GT`,`GRAND TOURER`,sh(e,!0,2269884)],[`MAGNA-MAN`,`IRON DUST SUIT`,e.actor(`hero`)],[`MERCENARY`,`INTERDICTION UNIT`,e.actor(`merc`)],[`COURIER`,`NEW MERIDIAN`,e.actor(`courier`,0xc51832)],[`CIVILIAN`,`NEW MERIDIAN`,e.actor(`local`,0xcb690c)],[`KESTREL`,`PRIVATE HOVERCAR`,c(`Spinner`,.9,.42),[6.6,.85,1.5]],[`WASP`,`HUNTER DRONE`,c(`Drone`,1.3,1.15),[4.4,1.1,1.1]],[`WARDEN`,`HALCYON GUNSHIP`,c(`Warden`,.34,1.75),[8.4,1.6,2.3]]].map(([e,t,n,r],i,a)=>[e,`0${i+1} / 0${a.length}     ·     ${t}`,n,r]);a.background=new J(791329),a.fog=new mr(1055792,.017);let u=new sr;a.add(u);let d=new Xo,f=new jn(880,512,{type:r.extensions.has(`EXT_color_buffer_float`)?Ge:Re}),p=new ao({uniforms:{reflection:{value:f.texture},granite:{value:i.concrete},bump:{value:i.concreteNormal},foot:{value:new W},turn:{value:0}},vertexShader:`varying vec3 pos;varying vec4 clip;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);clip=gl_Position;}`,fragmentShader:`
      varying vec3 pos;varying vec4 clip;uniform sampler2D granite,bump,reflection;
      uniform vec2 foot;
      uniform float turn;
      void main(){
        vec2 p=pos.xz;
        vec2 q=abs(mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p)/foot;
        float shadow=smoothstep(.65,1.35,max(q.x,q.y));
        if(foot.x<1.) shadow=1.-exp(-dot(p,p)*9.);

        float r=length(p);
        float angle=atan(p.y,p.x);
        float floorMask=1.-smoothstep(3.7,13.,r);
        float spec=texture2D(granite,p*.325).r;
        vec2 n=texture2D(bump,p*.325).rg-.5;
        vec3 pool=vec3(.022,.035,.059)*exp(-.037*r*r);
        pool+=vec3(.006,.078,.118)*exp(-.52*abs(p.x-3.));
        pool+=vec3(.092,.009,.023)*exp(-.67*abs(p.x+3.));
        vec2 v=(clip.xy/clip.w)*vec2(.5,-.5)+.5;
        vec2 uv=v+n*.026+vec2(0.,.003);
        vec3 reflected=(texture2D(reflection,uv).rgb*2.+texture2D(reflection,uv+vec2(.001,.006)).rgb+texture2D(reflection,uv-vec2(.001,.006)).rgb)*.25;
        vec3 c=pool*(.36+.82*spec)*(.065+.935*shadow);
        c+=reflected*(.11+.08*shadow)*smoothstep(.02,.16,v.y);
        float edge=max(.002,fwidth(r));
        float rim=1.-smoothstep(.002,.009+edge,abs(r-3.42));
        float rim2=1.-smoothstep(.004,.018+edge,abs(r-3.53));
        float ticks=step(.76,cos(180.*angle))*smoothstep(3.26,3.29,r)*(1.-smoothstep(3.36,3.38,r));
        c+=vec3(.19,.364,.53)*(rim*.18+rim2*step(-.65,sin(6.*angle))*.77+ticks*.42);
        c+=vec3(.013,.064,.121)*exp(-abs(r-3.53)*6.);
        c=mix(vec3(.0036765,.0069954,.0152085),c,floorMask);
        gl_FragColor=vec4(c,1.);
      }`}),m=new Y(new $a(130,130).rotateX(-Math.PI/2),p);a.add(m,new Ro(0xd9e7ff,4866142,1.2));function h(e,t,n,r,i){let o=new rs(e,t);o.position.set(n,r,i),a.add(o),i>0&&(o.castShadow=!0,o.shadow.mapSize.set(1536,1536),Object.assign(o.shadow.camera,{left:-3.6,right:3.6,bottom:-3.6,top:3.6,near:.25,far:14}),o.shadow.normalBias=.004,o.shadow.bias=-17e-5,o.shadow.radius=2)}for(let[,,e]of l)e.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)});h(0xfff6ea,2.6,2,5,1),h(5040383,3.5,3,2,-4),h(0xff5936,3.2,-4,2,-2);let g=0,_,v,y,b=null,x=0,S=document.createElement(`div`);S.id=`finishes`,S.setAttribute(`role`,`group`),S.setAttribute(`aria-label`,`Showroom paint`);let C=[[`Ember`,0xfe4106],[`Lagoon`,2269884],[`Pearl`,0xeae8e3],[`Violet`,5257645],[`Graphite`,2106415]];function w(e,t){l[e][2].userData.enamel.color.setHex(t);for(let e of S.children)e.setAttribute(`aria-pressed`,Number(e.value)===t)}for(let[e,t]of C){let n=document.createElement(`button`);n.title=e,n.setAttribute(`aria-label`,e),n.value=t,n.style.setProperty(`--paint`,`#`+t.toString(16).padStart(6,`0`)),n.onclick=()=>w(g,t),S.appendChild(n)}s(`gallery`).appendChild(S);function T(e){g=(e+l.length)%l.length;let[t,n,r]=l[g];s(`modelName`).textContent=t,s(`modelLabel`).textContent=n,S.hidden=g>=2,g<2&&w(g,r.userData.enamel.color.getHex()),u.clear(),u.add(r),_=g<2?Math.PI+.92:Math.PI-.44;let i=l[g][3]?.[2];p.uniforms.foot.value.set(...g<2?[1.18,2.59]:i?[i,i]:[.44,.38]),x=0,v=1,y=2}s(`prevModel`).onclick=()=>T(g-1),s(`nextModel`).onclick=()=>T(g+1),s(`closeGallery`).onclick=n;let E=s(`gallery`);return E.onpointerdown=e=>{e.target.closest(`button`)||(b=[e.clientX,e.clientY],E.setPointerCapture(e.pointerId))},E.onpointermove=e=>{b!==null&&(_+=(e.clientX-b[0])*.009,x=U.clamp(x+(e.clientY-b[1])*.003,-.14,1.05),b=[e.clientX,e.clientY],y=4)},E.onpointerup=E.onpointercancel=E.onpointerleave=()=>b=null,E.onwheel=e=>{v=U.clamp(v+e.deltaY*65e-5,.49,1.38)},{scene:a,camera:o,open(){T(0)},step(e){T(g+e)},update(e,t){if(g===2){let t=l[g][2];Lm(t,e),t.rotation.y=0,t.j.legR.rotation.set(.07,0,.159),t.j.legL.rotation.set(.042,0,-.159),t.j.shinR.rotation.x=t.j.shinL.rotation.x=-.094,t.j.footR.rotation.z=-.159,t.j.footL.rotation.z=.159,t.position.y=-.011}let n=l[g][3];g>=3&&!n&&Bm(l[g][2],e,.04),n&&(l[g][2].position.y=Math.sin(e*1.3)*.05,l[g][2].userData.spin?.(t)),y-=t,y<=0&&b===null&&(_+=t*.14),u.rotation.y=_,p.uniforms.turn.value=_,o.aspect=innerWidth/innerHeight;let i=g<2,s=(n?n[0]:i?6.85:4.32)*v*Math.max(1,(i||n?1.63:.87)/o.aspect),c=n?n[1]:i?.63:1.02+Math.max(0,1-v)*.895,h=x+(i||n?.2:.06);o.position.set(0,Math.max(.19,c+s*Math.sin(h)),s*Math.cos(h)),o.lookAt(0,c,0),o.updateProjectionMatrix(),d.copy(o),d.position.y*=-1,d.lookAt(0,-c,0),m.visible=!1;let S=a.background;a.background=null,r.setRenderTarget(f),r.clear(),r.render(a,d),a.background=S,m.visible=!0}}}var fh=t((()=>{Z(),uh(),Wm()}));function ph(e){let t=new Float32Array(524288);for(let e=0;e<256;e++)for(let n=0;n<512;n++){let r=n/512,i=e/256,a=.43+.31*Math.sin(Math.floor(r*36)*171.334)**2,o=i>a?[.9,1.06,1.48]:[.027,.044,.087];i<.47&&o.splice(0,3,.034,.029,.05),i<a&&i>.44&&(n*7+e*19)%31<7&&o.splice(0,3,.36,.29,.26),Math.abs(i-.68)<.029&&r>.13&&r<.46&&o.splice(0,3,4.3,7,10),Math.abs(r-.41)<.014&&i>.36&&i<.71&&o.splice(0,3,9,.67,.32),Math.abs(r-.72)<.017&&i>.43&&i<.81&&o.splice(0,3,2.8,5.1,8),Math.abs(i-.78)<.048&&r>.59&&r<.89&&o.splice(0,3,9.4,8.5,8.1),Math.abs(i-.47)<.013&&r>.82&&o.splice(0,3,7,.023,.24),t.set([...o,1],(e*512+n)*4)}let n=new Zi(t,512,256,$e,We);n.mapping=303,n.needsUpdate=!0;let r=new Hl(e),i=r.fromEquirectangular(n);return r.dispose(),n.dispose(),i.texture}var mh=t((()=>{Z()}));async function hh(){let{scene:e}=await new Pd().loadAsync(`./models/hero.glb`);return e.traverse(e=>{if(!e.isMesh)return;e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0;let{material:t}=e;for(let e of[t.map,t.normalMap,t.roughnessMap])e&&(e.anisotropy=4)}),()=>{let t=vd(e),n={};t.traverse(e=>{e.isBone&&(n[e.name]=e)});let r=t.getObjectByName(`Ironblade`);return r.position.set(0,-.39,0),n.foreR.add(r),n.sword=r,n.sword.visible=!1,t.j=n,t}}var gh=t((()=>{Cf(),bd()}));function _h(e,t){let n=[0xffffff,0xe0bca2,9856332,0xe8c2bc,0xc89176,9593432],r=[0xffffff,9468804,8815501,0xffc3bb,0xf3b1ce,6768218],i=new so({vertexColors:!0});return i.onBeforeCompile=i=>{i.uniforms.dye={value:new J(e)},i.uniforms.complexion={value:new J(n[t%n.length])},i.uniforms.hair={value:new J(r[t%r.length])},i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 _finish;
uniform vec3 dye,complexion,hair;
varying vec3 fabric, finish;`).replace(`#include <color_vertex>`,`
        #include <color_vertex>
        fabric = position;
        finish = vec3(_finish.xy, max(0., _finish.z));
        if (_finish.z < -.5) {
          vColor.rgb *= _finish.z < -2.5 ? hair : (_finish.z < -1.5 ? complexion : dye);
        }
      `),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 fabric, finish;`).replace(`#include <roughnessmap_fragment>`,`
        // Evaluate the weave in bind space so it follows the cloth as limbs bend.
        vec2 pattern = vec2(fabric.x + fabric.z * .58, fabric.y);
        vec2 yarn = pattern * 1470.;
        float weave = sin(yarn.x + yarn.y * .21) * sin(yarn.y);
        float fade = 1.0 - smoothstep(.55, 3.0, length(fwidth(yarn)));
        float nap = weave * fade * smoothstep(.42, .84, finish.x);
        // A wider twill and contrasting nylon ripstop grid remain visible from
        // a few meters out. Filter them out as they fall below pixel size.
        vec2 warp = pattern * vec2(140., 172.);
        vec2 freq = fwidth(warp);
        vec2 tape = 1.0 - smoothstep(vec2(.015), vec2(.06) + freq, abs(fract(warp) - .5));
        float grid = max(tape.x, tape.y) * (1.0 - smoothstep(.16, .55, max(freq.x, freq.y)));
        float textile = smoothstep(.72, .83, finish.x) +
            (1.0 - smoothstep(.005, .01, abs(finish.x - .56))) * (1.0 - smoothstep(.10,.16, finish.y));
        float cloth = textile * (.44 * nap + .13 * grid);
        float scuff = sin(dot(fabric,vec3(313.,124.,190.))) * sin(dot(fabric,vec3(246.,367.,301.)));
        float variation = .048 * finish.y * scuff * (1.-smoothstep(.001,.008,length(fwidth(fabric))));
        diffuseColor.rgb *= 1.0 + cloth + variation;
        float roughnessFactor = clamp(finish.x + .09 * nap, .08, 1.);
      `).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = finish.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * finish.z;`)},i}function vh(e){this.visible&&or.prototype.updateMatrixWorld.call(this,e)}function yh(e,t,n,r){let i=Math.sin(n),a=Math.cos(n),o=Math.sin(n*2),s=Math.max(0,r-.07);e.head.rotation.y=Math.sin(.31*n)*(t?.035:.14),e.head.rotation.x=.034*o*r+(t?e.aim.rotation.x*.65:0),e.body.rotation.y=-i*r*(t?.038:.16),e.body.rotation.z=a*r*.055,e.body.position.y=.97-s*(.051+.04*i*i);for(let n of[-1,1]){let o=n<0?`L`:`R`,s=e[`leg`+o],c=e[`shin`+o],l=n*i,u=Math.max(0,a*n),d=Math.max(0,-l);s.rotation.x=(.17+l*.9+u*.37)*r,s.rotation.z=n*(t?.11:.023),c.rotation.x=-(.22+u*1.16+d*.12)*r,e[`ankle`+o].rotation.x=-s.rotation.x-c.rotation.x-d*.86*r,t||(e[`arm`+o].rotation.set(-.17-l*r*.81,0,n*(.085+r*.06)),e[`fore`+o].rotation.x=.29+r*(.33-l*.16))}}async function bh(){let{scene:e}=await new Pd().loadAsync(`./models/people.glb`),t={},n=new Map;for(let n of e.children){let e=n.children.find(e=>e.isSkinnedMesh);e.boundingSphere=new ni(new G(0,.98,0),1.28);for(let t of e.skeleton.bones)t.name=t.name.replace(/_\d+$/,``);t[e.name]={root:n,mesh:e}}function r(e,t){let r=e*6+t;return n.has(r)||n.set(r,_h(e,t)),n.get(r)}return(e,n=0xffffff)=>{let i=e===`merc`,a=vd(t[e].root);a.updateMatrixWorld=vh;let o=a.children.find(e=>e.isSkinnedMesh);o.material=r(n,0);let s=new Yi(t[e+`Far`].mesh.geometry,o.material);s.bind(o.skeleton,o.bindMatrix),s.boundingSphere=o.boundingSphere;let c=new Si;c.addLevel(o,0),c.addLevel(s,i?22:13,.13),a.add(c);let l=a.j=Object.fromEntries(o.skeleton.bones.map(e=>[e.name,e]));return i&&(l.muzzle=new or,l.muzzle.position.set(.11,-.012,-.826),l.aim.add(l.muzzle)),a.userData.walk=(e,t)=>yh(l,i,e,t),a.userData.outfit=(e,t)=>{o.material=s.material=r(e,t)},a}}var xh=t((()=>{Z(),Cf(),bd()})),Sh,Ch=t((()=>{Z(),Sh=class extends Fo{constructor(e){super(e),this.type=Ge}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Gr.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Gr.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Gr.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Gr.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case We:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=We;break;case Ge:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=Ge;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:$t,minFilter:Fe,magFilter:Fe,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}}));function wh(e){let t=[];return e.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.clone().applyMatrix4(e.matrixWorld),r=e.material,i=r.color.clone();r.emissiveIntensity>0&&i.add(r.emissive.clone().multiplyScalar(r.emissiveIntensity));let a=new Float32Array(n.attributes.position.count*3);for(let e=0;e<a.length;e+=3)i.toArray(a,e);n.setAttribute(`color`,new Yr(a,3)),t.push(n)}),md(t)}async function Th(){let e=new Io,t=async t=>{let n=await e.loadAsync(`./textures/`+t);return n.anisotropy=4,n.wrapS=n.wrapT=ke,n},[n,r,i,a,o,s,c,l,u,d,f,p]=await Promise.all([Promise.all([`meridian`,`landmarks`,`market`,`arcades`,`skylife`].map(e=>new Pd().loadAsync(`./models/`+e+`.glb`))),new Sh().loadAsync(`./textures/industrial_sunset_02_puresky_2k.hdr`),t(`campaigns.png`),t(`shops.png`),t(`circuit.png`),t(`canopy.png`),t(`concrete_wall_007_diff_1k.jpg`),t(`concrete_wall_007_nor_gl_1k.jpg`),t(`asphalt_02_diff_1k.jpg`),t(`asphalt_02_nor_gl_1k.jpg`),t(`plate_wear_1k.jpg`),t(`plate_nor_gl_1k.jpg`)]);r.wrapS=ke;for(let e of[i,a,o,s])e.colorSpace=Qt;let m={},h=n.at(-1).scene;for(let{scene:e}of n){e.updateMatrixWorld();for(let t of e.children)m[t.name]=wh(t)}return{kit:m,skylife:h,panorama:r,ad:i,stores:a,circuit:o,canopy:s,concrete:c,concreteNormal:l,asphalt:u,asphaltNormal:d,plate:f,plateNormal:p}}function Eh(e,{kit:t,panorama:n,plate:r,plateNormal:i}){let a=new Map,o={},s=new or,c={value:0},l=new ao({vertexColors:!0,uniforms:{...Mp,time:c,panorama:{value:n},plate:{value:r},plateNormal:{value:i}},vertexShader:`
      varying vec3 tint,world,normalW,grainP;
      flat varying vec3 face;
      flat varying float seed;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        world=(m*vec4(position,1.)).xyz;
        // Normals need the inverse scale. Texture space stays in metres.
        vec3 size=max(vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz)),vec3(.0001));
        normalW=normalize(mat3(m)*(normal/(size*size)));
        grainP=position*size;
        face=abs(normal);
        seed=fract(dot(instanceMatrix[3].xyz,vec3(.137,.271,.119)));
        tint=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 tint,world,normalW,grainP;
      flat varying vec3 face;
      flat varying float seed;
      uniform sampler2D panorama,plate,plateNormal;
      uniform float time;
      ${Pp}
      void main(){
        vec3 n=normalize(normalW),v=world-cameraPosition;
        if(dot(v,v)<1.69)discard;
        float d=length(v);
        vec3 ray=v/d;
        float height=smoothstep(0.,85.,world.y);
        float peak=max(max(tint.r,tint.g),tint.b);
        vec3 col;
        if(peak>1.){
          // A lit tube: white-hot core, slow breathing, the odd failing ballast.
          float beat=.93+.07*sin(time*1.7+seed*40.);
          float fail=step(.965,seed)*step(.4,fract(sin(floor(time*13.+seed*90.))*43.7));
          float core=pow(abs(dot(n,ray)),1.6);
          col=mix(tint,vec3(peak)*.82,.10+.22*core)*beat*(1.-.82*fail)*mix(.86,1.24,night);
        }else{
          vec2 uv=(face.x>face.y&&face.x>face.z?grainP.zy:face.y>face.z?grainP.xz:grainP.xy)+seed*7.;
          vec3 worn=texture2D(plate,uv*.19).rgb;
          float close=1.-smoothstep(28.,85.,d);
          vec2 dent=(texture2D(plateNormal,uv*.19).rg-.5)*close;
          vec3 side=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
          vec3 relief=normalize(n+side*dent.x*.85+cross(n,side)*dent.y*.85);
          vec3 paint=tint*(.50+1.12*worn.r);
          float chips=smoothstep(.30,.62,worn.b+.24*texture2D(plate,uv*.043).b);
          paint=mix(paint,vec3(.150,.066,.030)*(.35+worn.r),chips*.42);
          float rough=clamp(.30+.62*worn.g+.2*chips,.2,1.);
          float facing=max(0.,dot(relief,SUN));
          float lightAt=facing>0.?sunSoft(world+n*.3+SUN*.25):0.;
          vec3 sky=mix(vec3(.21,.29,.42),vec3(.050,.060,.115),night);
          vec3 street=mix(vec3(.17,.12,.13),vec3(.155,.060,.120),night)*(1.1-.8*height);
          vec3 ambient=mix(street,sky*(.58+.6*height),.5+.5*relief.y);
          col=paint*(ambient+sunColor()*facing*lightAt);
          vec3 r=reflect(ray,relief);
          vec2 at=vec2(atan(r.x,-r.z)*.159155+.5745,.5+asin(clamp(r.y,-1.,1.))*.31831-.066);
          vec3 gleam=min(textureLod(panorama,at,0.).rgb,vec3(5.))*vec3(.19,.175,.21)*mix(1.,.16,night)+flash*vec3(.2,.26,.4);
          float open=smoothstep(-.12,.35,r.y)*(.30+.70*height);
          float rim=pow(max(0.,1.-abs(dot(n,ray))),5.);
          col+=gleam*open*(1.-rough*.72)*(.16+.84*rim);
          float glint=pow(max(0.,dot(r,SUN)),mix(120.,14.,rough))*mix(2.2,.18,rough);
          col+=sunColor()*glint*lightAt;
          // Soot gathers near the ground and on undersides.
          col*=(.60+.40*smoothstep(0.,1.6,world.y))*(.78+.22*smoothstep(-1.,-.2,n.y));
        }
        gl_FragColor=vec4(mix(col,haze(ray,world.y),fogAt(d)),1.);
      }`});function u(e,n,r,i,c=0,l=1,u=1,d=1,f=0){if(!a.has(e)){let n=t[e]||new Ba;if(!t[e]){let t=new Float32Array(3*n.attributes.position.count),r=new J(o[e]).multiplyScalar([`cyan`,`hot`,`rose`,`ice`,`jade`,`gold`].includes(e)?3.2:1);for(let e=0;e<t.length;e+=3)r.toArray(t,e);n.setAttribute(`color`,new Yr(t,3))}n.computeBoundingSphere(),a.set(e,{geometry:n,list:[]})}let p=a.get(e);s.position.set(n,r,i),s.rotation.set(0,c,f,`YXZ`),s.scale.set(l,u,d),s.updateMatrix();let m=s.matrix.clone(),h=t[e]?p.geometry.boundingSphere.radius*Math.max(l,u,d):.51*Math.hypot(l,u,d),g=p.geometry.boundingSphere.center.clone().applyMatrix4(m),_=({Solar:320,Spinnaker:320,Vortex:330,Meridian:320,Sakura:108,Stand0:64,Stand1:64,Stand2:64,Beacon:265,Relay:285,Orbit:285,Vend:47,Transit:89,Cooler:85,Terrace:105,Lamp:120,Planter:95,Pipes:100,Dish:130,Mast:190,Tank:160,Barge:190,Sill:100}[e]||148)+h;return p.list.push({mobile:e===`Rail`||e===`Skiff`,matrix:m,sphere:new ni(g,h),limit:_*_}),m}function d(){for(let t of a.values()){let n=t.mesh=new la(t.geometry,l,t.list.length);n.frustumCulled=!1,n.instanceMatrix.setUsage(an),e.add(n)}let t=new pa,n=new q;return(e,r)=>{c.value=r,t.setFromProjectionMatrix(n.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{list:n,mesh:r}of a.values()){let i=0;for(let{matrix:a,sphere:o,limit:s,mobile:c}of n)c&&o.center.setFromMatrixPosition(a),o.center.distanceToSquared(e.position)>s||!t.intersectsSphere(o)||r.setMatrixAt(i++,a);r.count=i,r.visible=i>0,i&&(r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,i*16),r.instanceMatrix.needsUpdate=!0)}}}function f(){let e=[];for(let[t,{geometry:n,list:r}]of a){if(/^(Rail|Skiff|Vend|cyan|rose|jade|gold|ice|hot)$/.test(t))continue;let i=r.filter(e=>e.sphere.radius>.7).map(e=>e.matrix);i.length&&e.push({geometry:n,matrices:i})}return e}return{place:u,blocks:o,build:d,casters:f,material:l}}var Dh=t((()=>{Z(),_d(),Cf(),Ch(),Fp()}));function Oh(e,t){let n=Pm(221),r={value:0},i=new ui,a=[],o=[];for(let e=0;e<6400;e++){let e=n()*35,t=n()*35,r=n()*35;a.push(e,t,r,e,t,r),o.push(0,1)}i.setAttribute(`position`,new Qr(a,3)),i.setAttribute(`tip`,new Qr(o,1));let s=t.towers.filter(e=>e.passages),c=s.map(e=>new kn(e.x,e.z,e.w*.5,e.d*.5)),l=s.map(e=>e.hi[1]),u=new Da(i,new ao({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,roofs:{value:c},heights:{value:l}},defines:{ROOFS:c.length},vertexShader:`
      uniform vec4 roofs[ROOFS];
      uniform float heights[ROOFS];
      attribute float tip;
      uniform float time;
      varying float light;
      void main(){
        vec3 wind=vec3(1.45,-12.-position.x*.115,.31);
        vec3 p=mod(position+time*wind-cameraPosition+17.5,35.)-17.5;
        light=(.11-.065*tip)*(1.-smoothstep(8.,17.,length(p)))*smoothstep(.6,2.2,length(p));
        vec3 world=cameraPosition+p+wind*.011*tip;
        for(int i=0;i<ROOFS;++i){
          vec2 edge=abs(world.xz-roofs[i].xy)-roofs[i].zw;
          if(world.y<heights[i])light*=smoothstep(-.4,.16,max(edge.x,edge.y));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`varying float light;void main(){gl_FragColor=vec4(.36,.54,.81,light);}`}));u.frustumCulled=!1;let d=[];for(let e of t.towers)if(!(e.hi[1]>=60||e.podium||e.x===-26&&e.z===-26||e.x===130&&e.z===-78||n()<.37||t.towers.some(t=>t.x===e.x&&t.z===e.z&&t.y>e.y)))for(let t=0;t<7;t++)d.push(e.x-6.7,e.hi[1]+1.8,e.z+5,(t+n()*.6)/7);let f=new as().copy(new $a(1,1));f.setAttribute(`source`,new ta(new Float32Array(d),4)),f.instanceCount=d.length/4;let p=new Y(f,new ao({uniforms:{time:r},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 source;
      uniform float time;
      varying vec2 q;
      varying float phase,alpha;
      void main(){
        float t=fract(source.w+time*.19);
        float d=distance(source.xyz,cameraPosition);
        vec3 p=source.xyz+vec3(t*t*5.+sin(time+t*3.)*t,t*7.,.2*cos(source.w*7.+time));
        vec4 mv=viewMatrix*vec4(p,1.);
        mv.xy+=(2.5+t*7.)*position.xy;
        q=uv*2.-1.;
        phase=source.w*17.+time*.31;
        alpha=.139*smoothstep(.0,.16,t)*(1.-smoothstep(.23,1.,t))*(1.-smoothstep(75.,137.,d))*smoothstep(1.,4.,d);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 q;
      varying float phase,alpha;
      float h(vec2 p){return fract(sin(dot(p,vec2(51.45,27.356)))*4381.347);}
      float noise(vec2 p){
        vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
      }
      void main(){
        float d=dot(q,q);
        if(d>1.||alpha<.001)discard;
        float density=.49*noise(q*4.+phase)+.33*noise(q*9.-phase)+.18*noise(q*23.);
        gl_FragColor=vec4(.33,.391,.52,alpha*(1.-smoothstep(.06,.99,d))*smoothstep(.17,.78,density));
      }`}));return p.frustumCulled=!1,e.add(p,u),(e,t)=>{r.value=e,u.visible=!t}}var kh=t((()=>{Z(),Im()}));function Ah(e,t,n){let{x:r,z:i,w:a,d:o}=n,s=n.hi[1],c=[r,i].join(`,`);if(c===`-26,26`||c===`130,-78`||s<60&&!jh.has(c))return;let l=(r+286)/52,u=(i+286)/52,d=(Math.imul(l+97,73856093)^Math.imul(u+71,19349663)^Math.imul(Math.round(s),83492791))>>>0,[f,p,m,h=0,g=0]=jh.get(c)||[Nh[(l+2*u)%Nh.length],.82+(d>>>5)%44*.01,(d>>>13)%4],_=Math.min(p,(Math.min(a*.5-Math.abs(h),o*.5-Math.abs(g))-.3)/Mh[f]),v=m*Math.PI/2;e(f,r+h,s,i+g,v,_,_,_);function y(e,n,a,o=a,c=0,l=0){let u=Math.round(Math.cos(v)),d=Math.round(Math.sin(v));t.boxes.push(om(r+h+_*(c*u+l*d),s+(e+n)*_*.5,i+g+_*(l*u-c*d),_*(m%2?o:a),_*(n-e),_*(m%2?a:o),!1))}switch(f){case`Solar`:y(0,5.35,22.5,12.8),y(5.35,7.31,15,4.3);for(let e of[-1,1])y(5.35,12.6,4.2,6,e*8.82),y(12.6,19.7,3.34,4.8,e*9.85),y(19.7,23.42,3.78,3.8,e*8.37);y(23.42,26.67,13.6,3.82);break;case`Spinnaker`:y(0,4.2,23.63,20.42),y(4.2,15,18.3,16.57),y(15,25,13.75,14.33,-.62),y(25,34.6,8.93,11,-2.27),y(34.6,42.98,4.09,7.75,-5.42),y(42.98,48.98,1.15,2.6,-7.1),y(48.98,56.09,.58,.58,-7.1);break;case`Meridian`:for(let e=0;e<4;e++)y(e*7.2,e*7.2+7.2,22.4-3.6*e,19.5-3.19*e);y(28.8,33.31,8.47,6.68),y(33.31,50.5,1.12);break;case`Vortex`:y(0,3.02,20.3),y(3.02,16,14.96),y(16,45.5,12.8),y(45.5,50.28,9.36),y(50.28,60.91,.65);break;case`Orbit`:y(0,11,7.3),y(11,15,12.5),y(15,20,4.65),y(20,32.8,.64);break;case`Relay`:y(0,8.8,12.1,9);for(let e of[-1,1])y(8.8,26,3.3,5,e*4);break;case`Beacon`:y(0,7.6,9.8),y(7.6,28.2,1.3)}}var jh,Mh,Nh,Ph=t((()=>{sm(),jh=new Map([[`-26,-26`,[`Solar`,.47,0,4,-5.5]],[`-26,-78`,[`Spinnaker`,1.04,0]],[`26,-78`,[`Vortex`,1.1,0]],[`26,-182`,[`Meridian`,1.23,0]],[`-26,-182`,[`Orbit`,1.23,0]],[`-78,-130`,[`Solar`,1.06,0]],[`78,-182`,[`Relay`,.83,1]],[`-130,-182`,[`Relay`,.96,1]],[`-78,26`,[`Meridian`,.93,0]],[`26,26`,[`Solar`,1.18,1]]]),Mh={Solar:11.96,Spinnaker:12.1,Vortex:10.93,Meridian:12.44,Orbit:7.46,Relay:6.5,Beacon:5.41},Nh=[`Vortex`,`Beacon`,`Orbit`,`Meridian`,`Solar`,`Relay`,`Spinnaker`]}));function Fh(e,t,n){let r=[],i=[],a=[],o=[],s=[];function c({x:e,z:t,y:n,dx:c,dz:l,tier:u,length:d,id:f=0},p,m){let h=i.length/2,g=m===1,_=n+(g?8.975:.015),v=d/Math.max(1,Math.round(d/5));for(let[n,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let h=n*p*.5,g=s*d*.5;r.push(e+l*h+c*g,_,t-c*h+l*g),i.push(h,g),a.push(p*.5,d*.5,u,m),o.push(c,l,v,m===2?d/Math.ceil(d/3.1):f*3%6)}for(let e of g?[0,1,2,0,2,3]:[0,2,1,0,3,2])s.push(h+e)}for(let e of t.passages)c(e,12,0),c(e,12,1);for(let e of t.links)c(e,e.width,e.junction?3:2);if(!s.length)return()=>{};let l=new ui;l.setAttribute(`position`,new Qr(r,3)),l.setAttribute(`uv`,new Qr(i,2)),l.setAttribute(`region`,new Qr(a,4)),l.setAttribute(`axes`,new Qr(o,4)),l.setIndex(s);let u={value:0},d=new ao({uniforms:{...Mp,time:u,grain:{value:n.concrete},stoneNormal:{value:n.concreteNormal},street:{value:n.stores},circuit:{value:n.circuit},canopy:{value:n.canopy}},vertexShader:`
     attribute vec4 region,axes;
     varying vec4 dims,frame;
     varying vec3 world;
     varying vec2 local;
     void main(){
       world=position;local=uv;dims=region;frame=axes;
       gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
     }`,fragmentShader:Ih}),f=new Y(l,d);return f.name=`Arcade surfaces`,e.add(f),e=>{u.value=e}}var Ih,Lh=t((()=>{Fp(),Z(),dm(),Ih=`
${Pp}
varying vec4 dims,frame;
varying vec3 world;
varying vec2 local;
uniform sampler2D grain,stoneNormal,street,circuit,canopy;
uniform float time;

// Antialiased distance fields. Distance and feather are in metres.
float mask(float d,float feather){
 return 1.-smoothstep(-feather,feather,d);
}
float stripe(float d,float width,float feather){
 return mask(abs(d)-width,feather)*min(1.,width/feather);
}
float repeatAt(float d,float size){
 return mod(d+size*.5,size)-size*.5;
}
float bevel(vec2 p,vec2 halfSize,float cut){
 vec2 b=abs(p)-halfSize;
 return max(max(b.x,b.y),.7071*(b.x+b.y+cut));
}

// One cassette per pair of structural ribs. The floor traces the same emitters
// with a larger filter footprint, keeping the reflected lights under the fixtures.
vec2 cassette(vec2 p){
 return vec2(abs(p.x),mod(p.y+dims.y,frame.z)-frame.z*.5);
}
vec3 fixtures(vec2 p,float aa,vec3 tint,vec3 lamp){
 float diffuser=bevel(p-vec2(1.42,0.),vec2(.34,frame.z*.326),.23);
 float lip=bevel(p-vec2(1.42,0.),vec2(.63,frame.z*.388),.36);
 float bar=bevel(p-vec2(3.68,0.),vec2(.078,frame.z*.385),.08);
 float split=1.-stripe(p.y,.052,aa);
 vec3 core=lamp*(mask(diffuser,aa)*split*min(1.,.36/aa)+.078*exp(-abs(diffuser)*3.));
 return core+tint*(stripe(lip,.027,aa)*1.66+mask(bar,aa)*2.32*min(1.,.12/aa));
}

vec3 ceiling(vec2 p,float aa,vec3 tint,vec3 lamp){
 float d=bevel(p-vec2(1.42,0.),vec2(.67,frame.z*.395),.36);
 float rim=bevel(p-vec2(1.42,0.),vec2(.412,frame.z*.338),.25);
 float end=frame.z*.5-abs(p.y);
 vec3 metal=dims.z<.5?vec3(.159,.076,.046):dims.z<1.5?vec3(.052,.091,.17):vec3(.151,.137,.096);
 float crossLight=exp(-abs(p.x-1.42)*.93)+.55*exp(-abs(p.x-3.7)*1.44);
 vec3 col=metal*(.45+crossLight)*(.43+.88*texture2D(grain,local*.33).r);
 // Rolled edges, shadow gaps, two slotted return vents and a service spine.
 col*=1.-.83*max(mask(d,aa),stripe(p.x-3.68,.21,aa));
 col+=metal*(1.7*stripe(d-.07,.035,aa)+1.9*stripe(rim,.04,aa));
 float vent=bevel(p-vec2(2.8,0.),vec2(.29,frame.z*.388),.124);
 col*=1.-mask(vent,aa)*(.37+.58*stripe(repeatAt(p.y,.17),.048,aa));
 col+=metal*stripe(vent,.018,aa);
 float slit=min(abs(p.x-.32),abs(p.x-4.32));
 col*=1.-.84*stripe(slit,.049,aa);
 col+=metal*stripe(slit-.064,.02,aa);
 col+=tint*(.5*exp(-abs(p.x-3.68)*4.)+.23*exp(-p.x*3.));
 col*=smoothstep(.03,.66,end)*(.43+.57*smoothstep(.12,1.6,6.-p.x));
 float rib=stripe(repeatAt(p.y,.076),.004,aa)*.098;
 return col+fixtures(p,aa,tint,lamp)*(1.-rib);

}

// Ray projected onto the first shop facade. The source rectangles and order
// match the window atlases. A coarse mip models the spread on polished stone.
vec3 windows(float depth,float side,float h,float lod,vec3 tint){
 float bay=(depth+dims.y-.5)*3./(2.*dims.y-1.);
 // Interpolation can nudge an integral seed across an atlas row boundary.
 float id=mod(floor(frame.w+.5)+floor(bay)+2.*step(0.,side),6.);
 vec2 uv=vec2(.5+side*(fract(bay)-.5),(h-.185)/3.1);
 float border=min(uv.x,1.-uv.x);
 float glass=smoothstep(.032,.078,border)*smoothstep(.13,.44,h)*(1.-smoothstep(3.,3.39,h));
 uv=clamp(uv*vec2(.957,.89)+vec2(.0215,.055),.03,.97);
 vec2 cell=(uv+vec2(mod(id,2.),2.-floor(id*.5)))/vec2(2.,3.);
 vec3 shop=vec3(0.);
 if(dims.z<.5)shop=textureLod(street,vec2(uv.x,(3.-mod(id,4.)+uv.y)*.25),lod).rgb;
 else if(dims.z<1.5)shop=textureLod(circuit,cell,lod).rgb;
 else shop=textureLod(canopy,cell,lod).rgb;
 float led=min(abs(h-5.36),abs(h-7.86));
 return shop*glass*1.47+tint*(.4*exp(-abs(h-3.8)*3.4)+1.45*exp(-abs(h-.14)*15.)+.59*exp(-led*8.));
}

vec3 reflection(vec2 ray,float rise,float aa,vec3 tint,vec3 lamp){
 float side=ray.x<0.?-1.:1.;
 float toWall=max(.001,dims.x-.14-side*local.x)/max(abs(ray.x),.001);
 float toRoof=8.96/rise;
 float toEnd=(dims.y-sign(ray.y)*local.y)/max(abs(ray.y),.001);
 bool bridge=dims.w>1.5;
 vec3 sky=vec3(.074,.144,.234)+vec3(.24,.081,.049)*smoothstep(.64,1.,dot(ray,vec2(frame.x,-frame.y)));
 if(dims.w>2.5)return sky;
 if(bridge){
   float h=toWall*rise;
   float post=repeatAt(local.y+dims.y+ray.y*toWall,frame.w);
   float uprights=exp(-abs(post)*7.)*(1.-smoothstep(.85,.99,h));
   return sky*(.77-uprights*.67)+tint*(.83*exp(-abs(h-.86)*11.)+.19*exp(-h*.84));
 }
 float hit=min(toRoof,toWall);
 float opening=smoothstep(-1.6,2.,hit-toEnd);
 vec3 daylight=sky*(.18+.45*smoothstep(.3,4.,toEnd*rise));
 if(opening>=1.)return daylight;
 vec3 reflected=vec3(0.);
 if(toRoof<toWall){
   vec2 p=cassette(local+ray*toRoof);
   reflected=fixtures(p,.115+aa+toRoof*.018,tint,lamp);
 }else{
   float at=local.y+ray.y*toWall;
   reflected=windows(at,side,toWall*rise,clamp(3.02+toWall*.15,3.,5.9),tint);
 }
 return mix(reflected,daylight,opening);
}

// The four paths converge at a metal compass set into the plaza tiles.
vec3 junction(vec3 col,float aa,vec3 tint){
 vec2 p=abs(local);
 float x=min(p.x,p.y), z=max(p.x,p.y);
 float r=length(p);
 float track=stripe(r-3.73,.18,aa)+stripe(r-1.31,.081,aa);
 float spoke=stripe(x,.018,aa)*smoothstep(1.32,1.56,r)*(1.-smoothstep(2.31,2.74,r));
 float direction=mask(x-.39,aa)*stripe(z-2.34+1.82*x,.078,aa);
 float rim=stripe(r-3.53,.019,aa)+stripe(r-3.94,.019,aa)+stripe(r-1.12,.025,aa);
 vec3 bronze=vec3(.29,.19,.074);
 // Occlusion and spill from the arcade cabinets on the four corners.
 float cabinet=length(max(vec2(3.92)-p,0.));
 col*=1.-.74*exp(-cabinet*2.3);
 col+=tint*.116*exp(-cabinet*1.54);
 col=mix(col,vec3(.019,.029,.055),track*.93);
 col+=bronze*(rim+spoke+2.*direction);
 float outer=max(abs(r-3.73)-.042,1.23-x);
 float beacons=max(abs(r-1.31)-.035,.29-x);
 col+=tint*(1.3*mask(outer,aa)+mask(beacons,aa)+.115*exp(-abs(r-3.73)*2.5));
 return col;
}

// Directional sunlight from the same azimuth as the main city key light.
float bridgeShadow(float wall,float aa){
 float sunX=dot(vec2(.66,.46),frame.xy);
 float sunZ=dot(vec2(.46,-.66),frame.xy);
 float u=dims.x-.14-local.x;
 float v=local.y+dims.y;
 float fraction=clamp(u*.67/sunX,0.,1.);
 float post=abs(repeatAt(v+fraction*sunZ/.67,frame.w));
 float penumbra=aa+.026+.13*fraction;
 float shadow=mask(post-.063,penumbra)*mask(u-sunX/.67,penumbra)*mask(-u,aa);
 shadow+=.73*stripe(u-.89*sunX/.67,.067,penumbra);
 float foot=length(vec2(wall-.14,repeatAt(v,frame.w)));
 return (1.-.41*shadow)*(1.-.79*exp(-foot*3.7))*(1.-.58*exp(-wall*2.2));
}

vec3 floorFinish(vec2 ray,float rise,float aa,vec3 tint,vec3 lamp){
 float end=dims.y-abs(local.y), x=abs(local.x), wall=dims.x-x;
 vec2 p=cassette(local);
 bool bridge=dims.w>1.5;
 vec2 uv=local*vec2(.225,.183);
 vec3 grainColor=texture2D(grain,uv).rgb;
 vec2 bump=texture2D(stoneNormal,uv).rg-.5;
 vec3 base=dims.z<.5?vec3(.112,.082,.074):dims.z<1.5?vec3(.066,.097,.157):vec3(.156,.146,.129);
 float seam=frame.z*.5-abs(p.y);
 float foot=length(vec2(wall,seam));
 float shadow=(1.-.87*exp(-foot*1.59))*(1.-.62*exp(-wall*3.6));
 if(dims.w>2.5)shadow=1.;
 else if(bridge)shadow=bridgeShadow(wall,aa);
 else shadow*=.51+.48*smoothstep(.05,.98,seam);
 float beam=1.-smoothstep(.11,1.62,length(vec2(x-1.46,p.y*.52)));
 vec3 lit=bridge?vec3(.67,.87,1.25):vec3(.51,.55,.73)+lamp*(.085+.24*beam);
 vec3 col=base*grainColor*lit;
 if(!bridge)col+=vec3(.084,.145,.24)*exp(-end*.42);
 if(dims.w<2.5)col+=tint*(.159*exp(-wall*.94)+.075*exp(-abs(x-2.48)*1.48));
 vec2 tile=vec2(repeatAt(local.x,1.24),repeatAt(local.y+dims.y,frame.z/3.));
 float d=min(abs(tile.x),abs(tile.y));
 float grout=stripe(d,.009,aa);
 float bevelEdge=stripe(d-.018,.005,aa);
 float tileNoise=fract(dot(floor(vec2(local.x/1.24,(local.y+dims.y)*3./frame.z)),vec2(.719,.481)));
 col*=.87+.25*tileNoise;
 float sheen=.13+.24*pow(1.-rise,2.);
 vec2 reflectedDir=ray+bump*(.091+tileNoise*.048);
 vec3 image=reflection(reflectedDir,clamp(rise+bump.y*.086,.045,1.),aa,tint,lamp);
 col+=image*sheen*(.46+.84*grainColor.g);
 col=(col*(1.-grout*.93)+bevelEdge*vec3(.082,.103,.14))*shadow;
 // Inset light rail. Neighbouring lanes send pulses in opposite directions.
 vec2 route=local;
 vec2 along=frame.xy;
 float lane=1.;
 if(dims.w>2.5){
   col=junction(col,aa,tint);
   if(abs(route.x)>abs(route.y)){
     route=vec2(local.y,-local.x);
     along=vec2(0.,1.);
   }
   lane=smoothstep(3.73-aa,3.73+aa,length(route));
 }
 float edge=clamp(.55*fwidth(route.x),.001,.19);
 float guide=abs(route.x)-2.48;
 float channel=stripe(guide,.151,edge)*lane;
 float rail=stripe(abs(guide)-.109,.02,edge)*lane;
 float tip=abs(route.x)-1.96;
 float progress=sign(route.x)*dot(world.xz,along);
 float turn=repeatAt(progress-.55*abs(tip),5.);
 float chevron=mask(abs(tip)-.185,aa)*max(stripe(turn,.041,aa),stripe(turn-.18,.041,aa));
 float pulse=pow(max(0.,cos(progress*.837+time*2.6)),8.);
 col=mix(col,vec3(.013,.024,.036),channel*.88);
 col+=rail*vec3(.19,.156,.112)*shadow;
 col+=tint*(stripe(guide,.044,edge)*(1.17+pulse*1.88)+chevron*(.39+1.1*pulse)*smoothstep(3.95,4.3,length(route)+(dims.w>2.5?0.:6.)))*lane;
 float threshold=abs(end-.42);
 if(dims.w<2.5)col+=vec3(.175,.189,.185)*stripe(threshold,.024,aa)*smoothstep(2.67,2.86,x);
 if(bridge)col+=(grainColor*.34+.03)*(1.-grout)*sunColor()*sunSoft(world+SUN*.3)*SUN.y;
 return col;
}

void main(){
 vec3 eye=world-cameraPosition;
 float dist=length(eye);
 vec3 dir=eye/max(.001,dist);
 vec2 ray=vec2(dot(dir.xz,vec2(frame.y,-frame.x)),dot(dir.xz,frame.xy));
 float aa=clamp(.49*max(fwidth(local.x),fwidth(local.y)),.001,.29);
 vec3 tint=dims.z<.5?vec3(1.,.248,.041):dims.z<1.5?vec3(.032,.57,1.):vec3(.108,1.,.578);
 vec3 lamp=dims.z<.5?vec3(2.95,1.51,.71):dims.z<1.5?vec3(1.2,2.29,3.14):vec3(2.17,2.37,1.89);
 vec3 col;
 if(dims.w>.5 && dims.w<1.5)col=ceiling(cassette(local),aa,tint,lamp);
 else col=floorFinish(ray,clamp(-dir.y,.0,1.),aa,tint,lamp);
 col*=mix(1.,.8,night);
 gl_FragColor=vec4(mix(col,haze(dir,world.y),fogAt(dist)),1.);
}`}));function Rh(e,t,n,r,i){function a(e){let t={...e,s:e.dx,c:e.dz,angle:Math.atan2(e.dx,e.dz)};function r(r,i,a,o,s=0,...c){n(r,e.x+e.dz*i+e.dx*o,e.y+a,e.z-e.dx*i+e.dz*o,s+t.angle,...c)}function i(e,t,n,i,a,o,s,c=0){r(e,t,n,i,0,a,o,s,c)}return{m:t,piece:r,box:i}}for(let e of t.passages){let{m:t,piece:n,box:i}=a(e),{length:o,tier:s,id:c}=e,l=o/2,u=Math.round(o/5),d=zh[s];for(let e of[-1,1]){let a=e<0?Math.PI:0;n(`Gate`+s,0,0,e*l,a),r(t,0,9.095,e*(l+.815),7.52,.994,1,24+s,t.angle+a),i(`ledge`,e*6,4.5,0,.083,9,o),i(`frame`,e*5.945,6.8,0,.09,3.35,o);for(let t of[5.36,7.86])i(Bh[s],e*5.884,t,0,.146,.255,o),i(d,e*5.802,t+.018,0,.047,.057,o);let f=(o-1)/3;for(let a=0;a<3;a++){let o=f*(a-1),l=-e*Math.PI/2,u=(c*3+a+(e>0?2:0))%6;n(`Shop`+s,e*5.96,0,o,l,f/9,1,.69),r(t,e*5.85,1.735,o,f*.933,3.11,0,u,t.angle+l),r(t,e*5.74,3.93,o,f*.931,1.18,1,6*s+u,t.angle+l),i(`frame`,e*5.85,.098,o,.31,.194,f),i(d,e*5.693,.132,o,.032,.052,f-.23)}for(let t=0;t<u;t++){let n=(t+.5)*o/u-l,r=o/u-.38;i(`ledge`,e*5.888,6.65,n,.087,1.74,r);for(let a=0;a<4;a++)i(a===1&&t%2?`ice`:Bh[s],e*5.813,6.04+a*.35,n,.092,.087,r-.36)}}for(let e=1;e<u;e++)n(`Rib`+s,0,0,e*o/u-l)}for(let e of t.links){let{piece:t,box:n}=a(e),{width:r,length:i,tier:o}=e,s=r/2-.14,c=i/2,l=zh[o],u=Bh[o];if(n(`ledge`,0,-.534,0,r,1.061,i),e.junction){for(let e of[-1,1])for(let r of[-1,1]){let i=e*5.37,a=r*5.37;n(`frame`,i,.119,a,2.86,.238,2.86),n(l,i,.164,a,2.9,.043,2.9),n(`ledge`,i,.27,a,2.66,.066,2.66),t(`Stand1`,i,.303,a,Math.atan2(-e,-r),.82,.82,.82)}continue}let d=Math.ceil(i/3.1),f=i/d;for(let e of[-1,1]){let r=s*e;n(u,r,-.72,0,.38,.54,i),n(l,r,-.32,0,.41,.137,i),n(`frame`,r,.135,0,.255,.27,i);for(let e of[.43,.92])n(u,r,e,0,.125,.09,i);n(l,r,.84,0,.072,.046,i);for(let e=0;e<=d;e++){let i=e*f-c;if(n(`frame`,r,.47,i,.182,.95,.156),e===d)continue;let a=Math.atan2(1.19,f),o=Math.hypot(1.19,f);t(`slab`,r,-1.44,i+f/2,-Math.PI/2,o,.15,.16,(e%2?1:-1)*a)}n(`ledge`,r,-2.04,0,.29,.214,i),n(l,r,-2.14,0,.16,.036,i)}for(let e=0;e<=d;e+=2)n(`frame`,0,-1.023,e*f-c,r,.263,.249)}return Fh(e,t,i)}var zh,Bh,Vh=t((()=>{Lh(),dm(),zh=[`hot`,`cyan`,`jade`],Bh=[`bronze`,`frame`,`bronze`]}));function Hh(){let e=document.createElement(`canvas`);e.width=1024,e.height=3456;let t=e.getContext(`2d`);function n(e,n,r,i,a){t.font=i,t.textBaseline=`middle`,t.fillText(e,n,r,a)}function r(e,n,r,i){t.fillRect(e,n,r,i)}for(let[e,[i,a,o]]of Uh.entries()){t.save(),t.translate(0,e*128);let s=Math.floor(e/6);if(t.fillStyle=[`#250f12`,`#061126`,`#09201e`][s],r(0,0,1024,128),t.fillStyle=o,t.strokeStyle=o,t.lineWidth=5,t.save(),t.translate(78,64),s===0){t.beginPath(),t.arc(0,0,43,0,2*Math.PI),t.stroke();for(let e=0;e<3;e++)t.rotate(Math.PI*2/3),r(-7,0,14,32)}else if(s===1){t.transform(1,0,-.32,1,0,0);for(let e=0;e<4;e++)r(e*22-40,-33+e*5,14,66-e*10);for(let e=0;e<10;e++)r(730+e*24,109,18,4)}else for(let e=0;e<6;e++)t.rotate(Math.PI/3),t.beginPath(),t.ellipse(0,21,10,20,0,0,Math.PI*2),t.stroke();t.restore(),t.shadowColor=o,t.shadowBlur=9,t.letterSpacing=s===2?`9px`:`3px`,n(i,151,68,[`bold 81px Arial`,`italic 900 85px Arial`,`76px Georgia`][s],536),t.shadowBlur=0,t.letterSpacing=`3px`,t.textAlign=`center`,n(a,862,66,`bold 29px Arial`,275),s!==1&&(r(740,27,247,2),r(740,100,247,2)),t.restore()}for(let[e,{name:i,tint:a}]of vm.entries())for(let o of[!1,!0]){if(t.save(),t.translate(0,(18+3*Number(o)+e)*128),t.fillStyle=`#07141e`,r(0,0,1024,128),t.fillStyle=a,r(0,0,188,128),t.fillStyle=`#07141e`,n(`0`+(e+1),39,68,`900 96px Arial`,110),t.fillStyle=a,o){n(`LIFT`,242,68,`bold 98px Arial`,450);for(let e=0;e<2;e++)t.save(),t.translate(750+e*144,64),t.scale(1,e?-1:1),t.strokeStyle=a,t.lineWidth=17,t.beginPath(),t.moveTo(-44,19),t.lineTo(0,-23),t.lineTo(44,19),t.stroke(),t.restore()}else t.letterSpacing=`5px`,n(i.toUpperCase(),238,67,`bold 83px Arial`,737);t.restore()}for(let[e,{tint:i,name:a}]of vm.entries()){t.save(),t.translate(0,(24+e)*128),t.fillStyle=`#04121a`,r(0,0,1024,128),t.fillStyle=i,t.textAlign=`center`,t.letterSpacing=`5px`,n(a.toUpperCase(),512,67,`bold 73px Arial`,635);for(let e of[-1,1]){t.save(),t.translate(512+e*400,62),t.strokeStyle=i,t.lineWidth=13;for(let e of[-25,18])t.beginPath(),t.moveTo(-48,e+20),t.lineTo(0,e-13),t.lineTo(48,e+20),t.stroke();t.restore()}t.restore()}let i=new Ia(e);return i.colorSpace=Qt,i.anisotropy=8,i}var Uh,Wh=t((()=>{Z(),bm(),Uh=[[`AKARI`,`NOODLE BAR`,`#ff6449`],[`BENTO 24`,`MINI MART`,`#81ff94`],[`TRACKSIDE`,`ACTIVE WEAR`,`#ffa740`],[`KOGANE`,`LOUNGE`,`#ffd985`],[`RED BOWL`,`RAMEN`,`#ff3d33`],[`NIGHT OWL`,`LATE MARKET`,`#7cffee`],[`OVERDRIVE`,`ARCADE`,`#fe59d5`],[`WAVEFORM`,`AUDIO`,`#ffae59`],[`KESTREL`,`DRONE LAB`,`#9defff`],[`OUTER`,`TECHWEAR`,`#ff681c`],[`SIDE B`,`RECORDS`,`#b791ff`],[`OPTIC`,`VIRTUAL REALITY`,`#22ceff`],[`HANAMI`,`FLOWERS`,`#ffa7c3`],[`MIEL`,`PÂTISSERIE`,`#ffdda5`],[`SENCHA`,`TEA ROOM`,`#93f9cd`],[`SOLIS`,`EYEWEAR`,`#ffba9d`],[`CHAPTER`,`BOOKS`,`#b3faff`],[`TSUKI`,`COFFEE`,`#ffe7b5`]]}));function Gh(e,t){let n=[];function r(e,t,r,i,a,o,s,c,l=e.angle){let[u,d]=fm(e,t,i),f=new $a(a,o);s>=2&&f.rotateX(-Math.PI/2),f.rotateY(l).translate(u,r+e.y,d);let p=[],m=[];for(let t=0;t<4;t++)p.push(s===2&&e.connected?2.25:s,e.tier,s===2&&e.gate?c+6:c,a),m.push(Math.cos(l),-Math.sin(l));f.setAttribute(`data`,new Qr(p,4)),f.setAttribute(`axis`,new Qr(m,2)),n.push(f)}function i(){let r={value:0},i=new ao({uniforms:{...Mp,time:r,lettering:{value:Hh()},stores:{value:t.stores},mid:{value:t.circuit},upper:{value:t.canopy},stone:{value:t.concrete},normalTex:{value:t.concreteNormal}},vertexShader:`
        attribute vec4 data;
        attribute vec2 axis;
        varying vec4 meta;
        varying vec2 tex,along;
        varying vec3 point;
        void main(){
          point=position;meta=data;tex=uv;along=axis;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }`,fragmentShader:`
        varying vec4 meta;
        varying vec2 tex,along;
        varying vec3 point;
        uniform sampler2D mid, upper, stores, lettering, stone,normalTex;
        uniform float time;
        ${Pp}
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
          return texture2D(lettering,vec2(p.x,1.-(i+.99-.98*p.y)/27.),blur).rgb;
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
              float v=(1.-tex.y)*${ym};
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
                float bench=length(vec2(ordered.x-4.82,max(0.,ordered.y-1.68)));
                float stalls=length(vec2(ordered.x-13.36,max(0.,abs(ordered.y-5.)-1.12)));
                float tree=min(max(0.,r-1.1),length(cell-13.));
                col*=1.-.9*exp(-min(min(stalls,tree),bench)*1.22);
                col+=tint*.022*exp(-abs(stalls-1.)*.9);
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
        }`});return e.add(new Y(md(n),i)),e=>{r.value=e}}return{panel:r,build:i}}var Kh=t((()=>{Z(),_d(),Wh(),bm(),Fp()}));function qh(e,t,n,r){let{panel:i,build:a}=Gh(e,r),o=[];function s(e,t,r,i,a,o=0,...s){let[c,l]=fm(e,r,a);n(t,c,e.y+i,l,e.angle+o,...s)}for(let{name:e,x:r,y:i,z:a,angle:s,k:c}of t.props)n(e,r,i,a,s,c,c,c),e===`Sakura`&&o.push(r,i,a,c);for(let e of t.markets){let{id:t,tier:r,width:a,lift:o}=e,c=[`hot`,`cyan`,`jade`][r],l=r===2?`bronze`:`frame`,u=a/2,d=(t,n,r,i,a,o,c,l=0)=>s(e,t,n,r,i,0,a,o,c,l),f=(a-3.76)/3,p=(t*5+2*r+2)%6;for(let[t,n]of e.shopSpans)d(`ledge`,(t+n)/2,2.67,.007,n-t,5.34,.12);let m=e.gate?e.shopSpans:Array.from({length:3},(e,t)=>[t*f-u,(t+1)*f-u]);for(let[n,[a,o]]of m.entries()){let l=(a+o)*.5,u=o-a,f=r?(p+n)%6:(p%4+n)%4+((p%4+n)%4<2&&(t+n)%2==0?4:0);s(e,`Shop`+r,l,0,.026,0,u/9,1,1),i(e,l,1.735,.13,u*.933,3.11,0,f),i(e,l,3.93,.266,u*.931,1.18,1,r*6+f),d(`ledge`,l,.097,.17,u,.194,.4),d(c,l,.169,.392,u-.5,.033,.04)}d(l,o,2.56,.228,3.73,5.12,.41),d(`ledge`,o,2.14,.467,3.27,4.28,.14);for(let e of[-1,1]){d(`slab`,o+e*.596,1.54,.552,1.16,3.04,.089),d(l,o+e*.594,1.56,.602,1.04,2.88,.046),d(`ledge`,o+e*.669,1.68,.633,.38,1.02,.034),d(`slab`,o+e*.669,1.68,.657,.281,.92,.026),d(`ledge`,o+e*.669,1.68,.676,.239,.88,.025),d(c,o+e*.669,2.08,.695,.188,.025,.012),d(`slab`,o+e*.594,.203,.638,1.08,.238,.049),d(`ledge`,o+e*.594,.362,.637,1.08,.035,.023);for(let t of[2.41,2.54])d(t>2.5?c:`slab`,o+e*.44,t,.664,.848,.061,.046,e*.295);d(c,o+e*1.34,1.62,.592,.065,3.22,.092),d(`ice`,o+e*.596,2.97,.64,1.03,.039,.054),d(`ice`,o+e*1.507,1.28,.63,.113,.35,.025)}i(e,o,3.747,.57,3.07,.626,1,21+r),d(`ledge`,o,4.54,.95,3.7,.25,2);for(let e=0;e<3;e++)d(r===e?c:`ledge`,o+(e-1)*.36,3.207,.579,.272,.08,.042);if(r<2){let t=r===0?11.62:13.62,n=5.16+t*.5;d(`ledge`,o,n,.08,3.41,t,.28);for(let r of[-1,1]){d(l,o+r*1.41,n,.26,.19,t,.41),d(c,o+r*1.18,n,.29,.073,t,.09),d(`frame`,r*(u-.3),n,.13,.52,t,.51);for(let n=e.gate?2:1;n<4;n++)d(`ledge`,r*u*.48,5.16+n*t*.25,.124,u-.27,.13,.45)}for(let e=0;e<10;e++)d(e<3?r?`cyan`:`hot`:`slab`,o,5.92+e*1.08,.254,1.65,e%3==0?.22:.073,.19)}if(r){i(e,0,.008,ym*.5,a,ym,2,p),d(`ledge`,0,-.557,ym/2,a,1.09,ym);for(let e of[-1,1]){d(l,u*e,-.614,ym/2,.212,.58,ym),d(c,u*e,-.269,ym/2,.24,.086,ym);for(let t=0;t<8;t++)d(`ledge`,u*e,-.64,.6+t*.85,.22,.42,.12)}d(l,0,-.907,ym-.13,a,.255,.55),d(`slab`,0,-.103,ym-.02,a,.18,.25),d(c,0,-.269,ym+.063,a,.088,.145),d(c,0,-1.085,ym-.018,a-.2,.081,.114),d(`ice`,0,-1.106,ym-3,a-.5,.07,.14),d(`ledge`,0,-.655,ym+.21,10.75,1.4,.41),i(e,0,-.655,ym+.43,10.45,1.29,1,18+r);for(let t of[-1,1]){let r=e.connected?4:3.17,i=u-1.05-r,a=t*(r+i/2);d(l,a,.395,ym-.19,i,.112,.18),d(l,a,.863,ym-.19,i,.09,.132),d(c,a,.804,ym-.19,i,.029,.143);for(let e=0;e<=4;e++)d(`frame`,t*(r+e*i/4),.425,ym-.19,.109,.85,.152),d(`ledge`,t*(r+e*i/4),-1.11,ym/2,.324,.39,ym);for(let r=0;r<3;r++){let[i,a]=fm(e,t*(3.6+r*(u-4.6)/2),2.88);n(l,i,e.y-3.15,a,e.angle+Math.PI/2,.34,7.35,.35,.95)}}}else{if(e.gate)continue;d(`ledge`,-1.88,5.67,.516,10.68,1.42,.51),i(e,-1.88,5.67,.796,10.45,1.29,1,18)}}for(let{a:e,tier:n,span:r}of t.crossings){let a=t.markets[e*3+n],o=n===1?`cyan`:`jade`;i(a,0,.008,ym+r/2,5.6,r,3,0),s(a,`ledge`,0,-.376,ym+r/2,0,5.6,.73,r);for(let e of[-1,1]){for(let t of[-.49,.41,.855])s(a,`frame`,e*2.73,t,ym+r/2,0,.125,.098,r);s(a,o,e*2.78,-.36,ym+r/2,0,.11,.089,r);for(let t=0;t<=4;t++)s(a,`bronze`,e*2.73,.398,ym+t*r/4,0,.144,.877,.18)}}for(let[e,n]of t.plazas.entries()){let t={...n,y:0,tier:e,angle:0,s:0,c:1};i(t,0,.007,0,34,34,4,0);for(let n=0;n<4;n++){t.angle=n*Math.PI/2,t.s=Math.round(Math.sin(t.angle)),t.c=Math.round(Math.cos(t.angle));for(let e of[-1,1])s(t,`frame`,e*1.32,.24,4.82,0,.27,.48,.81);for(let e=0;e<4;e++)s(t,`timber`,0,.49,4.45+e*.223,0,3.88,.115,.19);s(t,e===2?`jade`:e===1?`cyan`:`hot`,0,.39,4.82,0,3.65,.037,.83),s(t,`ledge`,0,.12,4.82,0,2.84,.14,.64)}}let c=Rh(e,t,n,i,r),l=a(),u=Jh(e,o);return e=>{l(e),c(e),u(e)}}function Jh(e,t){let n=t.length/4*24,r=new ui;r.setAttribute(`position`,new Yr(new Float32Array(n*3),3));let i=new Float32Array(n*4);for(let e=0;e<n;e++)i.set(t.slice(4*Math.floor(e/24),4*Math.floor(e/24)+4),e*4);r.setAttribute(`source`,new Yr(i,4));let a={value:0},o=new Pa(r,new ao({uniforms:{time:a},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 source;uniform float time;
      varying float spin,alpha;
      void main(){
        float seed=float(gl_VertexID)*14.781;
        float age=fract(time*(.19+.03*cos(seed))+seed);
        spin=seed+age*16.;
        vec2 p=vec2(sin(seed),cos(seed))*(1.91+.32*cos(spin*.37));
        p+=vec2(1.56,.47)*age;
        vec3 world=source.xyz+source.w*vec3(p.x,4.05*(1.-age),p.y);
        vec4 eye=viewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(44./max(1.,-eye.z),1.,13.);
        alpha=(1.-smoothstep(23.,52.,-eye.z))*sin(age*3.14159);
      }`,fragmentShader:`
      varying float spin,alpha;
      void main(){
        vec2 d=gl_PointCoord-.5;
        vec2 p=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*d;
        gl_FragColor=vec4(1.43,.32,.51,alpha*(1.-smoothstep(.28,.49,length(p*vec2(1.,1.9)))));
      }`}));return o.frustumCulled=!1,e.add(o),e=>{a.value=e}}var Yh=t((()=>{Z(),bm(),Vh(),Kh()}));function Xh(e,t){return Array.from({length:t},()=>{let t=om(0,-500,0,1,1,1,!1);return t.velocity=new G,t.move=(e,n,r,i,a,o)=>{Object.assign(t,{x:e,y:n,z:r,w:i,h:a,d:o}),t.lo[0]=e-i/2,t.lo[1]=n-a/2,t.lo[2]=r-o/2,t.hi[0]=e+i/2,t.hi[1]=n+a/2,t.hi[2]=r+o/2},e.push(t),t})}var Zh=t((()=>{Z(),sm()}));function Qh(){let e=Pm(4711),t=[];for(let n of[!1,!0])for(let r=-5;r<=5;r++)for(let[i,a]of rg.entries())for(let o of[-1,1]){if(e()<.2+i*.07||a<150&&r*52==(n?-52:-156))continue;let s=i<2?4:3,c=15+i*5+e()*4;for(let l=0;l<s;l++)t.push({across:n,s:o,lane:r*52+o*(3.4+i*.5),y:a+(n?5.5:0)+o*1.1,speed:c,offset:(l/s+e()*.17)*700,heavy:e()<.24,paint:Math.floor(e()*6)})}return t}function $h(e,t,n){let r=((t*e.speed+e.offset)%700-350)*e.s;return n.set(e.across?r:e.lane,e.y+Math.sin(t*.7+e.offset)*.35,e.across?e.lane:r)}function eg(e,t,n,r){let{kit:i,ad:a}=n,o=Qh(),s=(t,n,r)=>{let i=new la(t,n,r);return i.frustumCulled=!1,i.count=0,e.add(i),i},c=(e,t,n=1)=>{let r=new J(t).multiplyScalar(n),i=new Float32Array(e.attributes.position.count*3);for(let e=0;e<i.length;e+=3)r.toArray(i,e);return e.setAttribute(`color`,new Yr(i,3)),e},l=md([c(new Ba(1.9,.8,5).translate(0,.5,0),3884370),c(new Ba(1.5,.24,.3).translate(0,.45,-2.6),0xdff1ff,5),c(new Ba(1.5,.2,.3).translate(0,.6,2.6),0xff1830,5)]),u=[s(i.Spinner,r,120),s(i.Hauler,r,70)],d=s(l,r,o.length),f=new q,p=new ng,m=new ni(p,6),h=new pa,g=new q,_=Xh(t.boxes,7),v=[0,1].map(n=>{let o=s(i.Airship,r,1);o.count=1;let c=new sr;for(let e of[-1,1]){let t=new $a(26,8.4),r=t.attributes.uv;for(let e=0;e<4;e++)r.setXY(e,r.getX(e),.36+r.getY(e)*.16);let i=new Y(t,new ao({uniforms:{...Mp,ad:{value:a},time:{value:0},first:{value:(n*2+ +(e>0))%4}},vertexShader:`varying vec2 q;varying vec3 world;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`
            varying vec2 q;varying vec3 world;uniform sampler2D ad;uniform float time,first;
            ${Pp}
            void main(){
              float beat=time*.11,page=mod(first+floor(beat),4.);
              // Slices of the next poster slide across the current one.
              float turn=smoothstep(.86,1.,fract(beat)+.08*sin(floor(q.y*60.)));
              page=mod(page+step(q.x,turn),4.);
              vec3 c=texture2D(ad,vec2((page+.02+.96*q.x)*.25,q.y)).rgb;
              vec2 px=fract(q*vec2(26.,52.)*8.)-.5;
              c*=1.45*(.82+.18*step(abs(px.y),.36));
              vec3 v=world-cameraPosition;
              gl_FragColor=vec4(mix(c,haze(normalize(v),world.y),fogAt(length(v))*.85),1.);
            }`}));i.rotation.y=e*Math.PI/2,i.position.set(e*9.19,.6,-4),c.add(i)}e.add(c);let l=Xh(t.boxes,1);return l[0].attach=!0,{hull:o,screens:c,box:l[0],phase:n*Math.PI,radius:150+n*45,height:214+n*24}}),y={value:0},b=(e,t,n)=>new ao({uniforms:{...Mp,time:y},vertexColors:!0,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`
        uniform float time;varying vec3 tint,world,nor;varying float along;
        void main(){
          vec3 p=position;
          float u=clamp((p.z+${(e/2).toFixed(2)})/${e.toFixed(2)},0.,1.4);
          float seed=instanceMatrix[3].x*.0137+instanceMatrix[3].z*.0071+float(gl_InstanceID)*1.7;
          float phase=u*4.6-time*${n.toFixed(2)}+float(gl_InstanceID)*1.9;
          float bend=sin(phase)*u*u*${t.toFixed(2)};
          ${t>1?`p.y+=bend;`:`p.x+=bend;`}
          vec4 w=instanceMatrix*vec4(p,1.);
          // An occasional tear in the projection, a few centimetres wide.
          float tear=step(.985,sin(time*1.3+seed*40.))*step(.6,sin(w.y*2.+time*30.));
          w.x+=tear*.7;
          world=w.xyz;nor=normalize(mat3(instanceMatrix)*normal);tint=color;along=u;
          gl_Position=projectionMatrix*viewMatrix*w;
        }`,fragmentShader:`
        uniform float time;varying vec3 tint,world,nor;varying float along;
        ${Pp}
        void main(){
          vec3 v=world-cameraPosition;float d=length(v);
          float rim=pow(max(0.,1.-abs(dot(normalize(nor),v/d))),1.7);
          float size=fwidth(world.y);
          float scan=mix(1.,.55+.45*sin(world.y*26.-time*5.),1.-smoothstep(.05,.16,size));
          float sweep=smoothstep(.93,1.,sin(world.y*.35-time*1.1));
          vec3 body=min(tint,vec3(1.1));
          vec3 c=body*vec3(.62,.82,1.)*(.16+.12*scan)+mix(vec3(.10,.62,.95),body*1.4,.45)*rim*1.35*scan;
          c+=vec3(.25,.9,1.)*sweep*.35;
          c*=mix(.62,1.25,night)*(1.-fogAt(d)*.8)*smoothstep(1.5,9.,d);
          gl_FragColor=vec4(c,1.);
        }`}),x=s(i.Koi,b(4.6,.62,3.1),14),S=s(i.Whale,b(12,1.35,1.15),1),C=new or,w=new ng,T=t.plazas[3];function E(e,t,n){if(e<5){let r=t*(.21+.02*e)+e*1.257;return n.set(T.x+Math.cos(r)*(9.5+e),12+e*4.4+Math.sin(t*.4+e)*2,T.z+Math.sin(r)*(9.5+e))}let r=(t*9+(e-5)*17)%900/900,i=Math.cos(r*Math.PI*2)*262,a=Math.sin(r*Math.PI*2)*104,o=1-Math.exp(-((a/34)**2));return n.set((Math.abs(a)<104?a*o:a)+Math.sin(t*.5+e*2.3)*3.4,96+74*o+Math.sin(t*.31+e*1.7)*7,i+Math.cos(e*1.9)*6)}function D(e,t,n,r,i){C.position.copy(n),C.up.set(0,1,0),C.lookAt(n.x*2-r.x,n.y*2-r.y,n.z*2-r.z),C.scale.setScalar(i),C.updateMatrix(),e.setMatrixAt(t,C.matrix)}let O=[[-156,146,-52],[78,172,-78],[234,129,-78],[-78,140,234],[286,147,130],[130,160,-130]],k=new Va(9,.5,190,24,1,!0).translate(0,95,0),A=new la(k,new ao({uniforms:{...Mp,time:y},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 n,w;varying float u;void main(){u=uv.y;vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform float night;varying vec3 n,w;varying float u;void main(){float f=pow(abs(dot(n,normalize(w-cameraPosition))),2.2);gl_FragColor=vec4(vec3(.35,.62,1.)*f*pow(max(0.,1.-u),1.6)*.32*night,1.);}`}),O.length);A.frustumCulled=!1,e.add(A);let j=[],M=0;return(e,n,r)=>{y.value=n;let i=Math.max(.001,Math.min(.1,n-M));M=n,h.setFromProjectionMatrix(g.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let e of u)e.count=0;d.count=0,j.length=0;for(let t of o){if($h(t,n,p),r){let e=p.distanceToSquared(r);e<1156&&j.push([e,t])}let i=p.distanceToSquared(e.position);if(i>480**2||!h.intersectsSphere(m))continue;f.makeRotationY(t.across?-Math.PI/2*t.s:t.s>0?Math.PI:0).setPosition(p);let a=i<150**2?u[+t.heavy]:d;a.count<a.instanceMatrix.count&&a.setMatrixAt(a.count++,f)}for(let e of[...u,d])e.count&&(e.instanceMatrix.needsUpdate=!0);j.sort((e,t)=>e[0]-t[0]);for(let[e,t]of _.entries()){let r=j[e]?.[1];if(!r){t.y>-400&&t.move(0,-500,0,1,1,1),t.velocity.set(0,0,0);continue}$h(r,n,p);let[i,a,o]=r.heavy?[2.6,2.9,7]:[2.1,1.35,5];t.move(p.x,p.y+a/2-(r.heavy?.15:.2),p.z,r.across?o:i,a,r.across?i:o),t.velocity.set(r.across?r.speed*r.s:0,0,r.across?0:r.speed*r.s)}for(let e of v){let t=e.phase+n*.018,r=Math.cos(t)*e.radius,i=Math.sin(t)*e.radius;C.position.set(r,e.height+Math.sin(n*.2+e.phase)*2,i),C.rotation.set(0,-t+Math.PI,0),C.scale.setScalar(1),C.updateMatrix(),e.hull.setMatrixAt(0,C.matrix),e.hull.instanceMatrix.needsUpdate=!0,e.screens.position.copy(C.position),e.screens.rotation.copy(C.rotation);for(let t of e.screens.children)t.material.uniforms.time.value=n;let a=Math.abs(Math.cos(t)),o=Math.abs(Math.sin(t));e.box.move(r,C.position.y,i,14+44*o,15,14+44*a),e.box.velocity.set(-Math.sin(t)*e.radius*.018,0,Math.cos(t)*e.radius*.018)}x.count=x.instanceMatrix.count;for(let e=0;e<x.count;e++)E(e,n,p),E(e,n+.25,w),D(x,e,p,w,e<5?t.alert?.001:1.7+e*.16:4.4+e%3*1.1);x.instanceMatrix.needsUpdate=!0,S.count=1;let a=(e,t)=>t.set(Math.sin(e)*170,192+Math.sin(e*3)*12,Math.sin(e*2)*120-40);return a(n*.035,p),a(n*.035+.02,w),D(S,0,p,w,4.6),S.instanceMatrix.needsUpdate=!0,A.visible=Mp.night.value>.03,A.visible&&(O.forEach(([e,t,r],i)=>{C.position.set(e,t,r),C.scale.setScalar(1),C.rotation.set(.55*Math.sin(n*.23+i*2),0,.55*Math.cos(n*.19+i*1.3)),C.updateMatrix(),A.setMatrixAt(i,C.matrix)}),A.instanceMatrix.needsUpdate=!0),i}}function tg(e,t){let n=Pm(616),r=(n,r,i,a,o,s,c,l,u=1)=>{t(n,r,i,a,o,u,u,u);let d=Math.abs(Math.sin(o))>.7;e.boxes.push(om(r,i+c*u/2,a,(d?l:s)*u,c*u,(d?s:l)*u,!1))};for(let t of e.towers){let i=t.hi[1];t.podium||i>=60||e.towers.some(e=>e!==t&&e.x===t.x&&e.z===t.z&&e.y>t.y)||t.x===130&&t.z===-78||Math.abs(t.x)===26&&Math.abs(t.z)<60||(n()<.8&&r(`Tank`,t.x+8,i,t.z+7,n()*6,3.7,5.6,3.7,.85+n()*.4),n()<.7&&r(`Dish`,t.x+8,i,t.z-8,n()*6,2.2,3.8,2.2,1+n()*.6),n()<.45&&r(`Mast`,t.x-9,i,t.z-9,n()*6,1.4,15,1.4),n()<.75&&r(`Pipes`,t.x-1,i,t.z-9.5,Math.PI/2,2.8,.6,8),n()<.35&&r(`Planter`,t.x,i,t.z+12,0,5.2,.9,1.7))}for(let t of e.gates)for(let e of[-1,1]){let n=t.w>t.d;r(`Planter`,t.x+(n?e*9:0),t.hi[1],t.z+(n?0:e*9),n?0:Math.PI/2,5.2,.9,1.7,1.2)}for(let t of e.forms)if(t.name===`arcology`)for(let e=0;e<6;e++){let n=(86-e*7.6)/2-1.9,i=t.y+(e+1)*5*3.15;for(let e of[-1,1])for(let a=-2;a<=2;a++)r(`Planter`,t.x+a*12.5,i,t.z+e*n,0,5.2,.9,1.7),r(`Planter`,t.x+e*n,i,t.z+a*12.5,Math.PI/2,5.2,.9,1.7)}for(let e=-5;e<=5;e++)r(`Barge`,e*52+26+e%2*5,-.35,104+(e%2?2.4:-2.4),Math.PI/2,3.4,3.9,13.4,.92);for(let n=-5;n<=5;n++)for(let r=-5;r<=5;r++)for(let i of[-1,1]){let a=n*52+i*8.2,o=r*52-i*8.2;e.boxes.some(e=>e.lo[1]<7&&a>e.lo[0]-1&&a<e.hi[0]+1&&o>e.lo[2]-1&&o<e.hi[2]+1)||t(`Lamp`,a,0,o,i>0?Math.PI/2:-Math.PI/2)}}var ng,rg,ig=t((()=>{Z(),_d(),Im(),Fp(),sm(),Zh(),ng=G,rg=[62,74,90,112]}));function ag(e,t,n){let{ad:r}=n,{place:i,blocks:a,build:o,casters:s,material:c}=Eh(e,n);Object.assign(a,{jade:6553543,gold:0xffcb79,timber:7882035,frame:3225925,slab:9016220,ledge:1054754,ceramic:0xbdc1ba,bronze:0xaa7347,cyan:5037567,rose:0xff1245,hot:0xff8732,ice:0xffecd4});let l=Pm(995),u=[];function d(e,t,n,r,i,a,o){let s=new $a(i,a),c=s.attributes.uv;for(let e=0;e<4;e++)c.setXY(e,(o+.008+.984*c.getX(e))*.25,.005+.99*c.getY(e));s.rotateY(r).translate(e,t,n),u.push(s)}for(let e of t.towers){let{x:n,z:r,w:a,d:o,h:s}=e,c=e.lo[1],u=e.hi[1],f=!t.towers.some(t=>t.x===n&&t.z===r&&t.y>e.y),p=e.style,m=[`rose`,`hot`,`cyan`,`ice`,`cyan`][p];if(f&&Ah(i,t,e),f&&!e.podium&&u<60&&(n!==-26||r!==-26)&&(n!==130||r!==-78))for(let e=0;e<2;e++){let a=n-6.7,o=r+5+e*3.43;i(`Cooler`,a,u,o),t.boxes.push(om(a,u+.95,o,4.48,1.9,2.64,!1))}for(let t=0;t<4;t++){let s=t*Math.PI/2,f=Math.cos(s),h=Math.sin(s),g=t%2?o:a,_=t%2?a:o,v=(e,t,i)=>[n+h*(_/2+i)+e*f,t,r+f*(_/2+i)-e*h],y=(e,t,n,r,...a)=>i(e,...v(t,n,r),s,...a),b=c||6,x=u-b,S=[11.4,17.1,14.4,12.6,16][p];if(y(`ledge`,0,u-.67,.11,g+.15,1.29,.54),y(`slab`,0,u-.08,.18,g+.35,.165,.56),y(m,0,u-.359,.4,g,.069,.09),t===e.marketSide)continue;let C=e.passages?.filter(e=>e.dx===t%2);if(C?.length){for(let e of[-1,1])y(`Pier1`,e*(g/2-1.22),b,-.04,.96,x/10,.98),y(`frame`,e*7.78,b+x/2,.12,.34,x,.51);if(C.some(e=>!e.tier))continue}else{for(let e of[-1,1])if(y(`Pier`+[0,1,2,0,1][p],e*(g/2-.98),b,-.04,p===2?1.55:.94,x/10,.98),(p===3||p===4)&&y(`frame`,e*g*.223,b+x*.5,.18,.73,x,.66),p===1)for(let t=0;t<3;t++)y(`bronze`,e*(g*.28+t*.8),b+x*.5,.22,.13,x,.68);(p===0||p===3)&&y(`Pier0`,0,b,0,1.5,x/10,1.1);for(let e=u-S;e>b+1;e-=S){if(y(`Sill`,0,e,.025,g*.1,p===1?.63:1,1),p===2){let t=Math.min(S,u-e-1),n=g*.43;for(let r of[-1,1])y(`ceramic`,r*n*.5,e+t*.5,.53,.57,Math.hypot(t,n),.6,r*Math.atan2(n,t)*(Math.round((u-e)/S)%2?1:-1))}if(p===0||p===3)for(let t=0;t<3;t++){let n=e+(t+.65)*S/3;n<u-1&&y(`Terrace`,g*(p===0?-.22:.31),n,-.085,1.03,1,.85)}if(p===4)for(let t=0;t<3;t++)y(`slab`,0,e+.55+t*.34,.265,g-.4,.084,.52)}let e=n===-26&&r===-26&&t===1||n===26&&r===-78&&t===3;if((n!==-26||r!==-78||t!==0)&&x>20&&(e||l()<.175)){let t=e?+(n>0):Math.floor(l()*4),r=e?29:Math.min(x-3,15+l()*16),i=r*.5,a=e?n>0?42:25.8:u-r*.5-2.4,o=e?n>0?5:-3:(l()-.5)*6;y(`ledge`,o,a,.76,i+.65,r+.71,.79),d(...v(o,a,1.17),s,i,r,t);for(let e of[-1,1])y(`frame`,o+e*(i/2+.18),a,.95,.15,r+.86,.56);y(`ice`,o,a+r/2+.17,1.18,i*.96,.072,.05)}}if(c===0){y(`frame`,0,5.61,.18,g,1.91,.32),y(`ledge`,0,4.68,.56,g+.11,.22,1.59),y(m,0,4.58,1.32,g-.37,.091,.14);for(let e=-2;e<=2;e++)y(`frame`,g*e/5,2.33,.14,.27,4.66,.47);y(`Vend`,g*.223,0,.48),y(`Transit`,-g*.32,0,_<32?1.5:.47),y(`ledge`,-4,1.62,.22,1.31,3.2,.15),d(...v(-4,1.71,.31),s,1.21,2.5,Math.floor(l()*4))}}}for(let e of t.forms){let n=e.plates.at(-1),r={drum:9.4,twist:7.6,screw:6.4,prism:7.5,waist:7.2}[e.name];r&&Ah(i,t,{x:e.x,z:e.z,w:r*2,d:r*2,hi:[0,e.top]}),(e.name===`crates`||e.name===`eye`)&&i(`Cooler`,n.x-3,e.top,n.z);for(let[t,[n,r,a]]of(e.gardens??[]).entries())i(`Sakura`,n,r,a,t*2.1,1.35,1.35,1.35)}for(let[e,n]of t.gates.entries()){let t=n.w>n.d,r=(t?n.d:n.w)/2+.5,a=n.h-3.2;for(let o of[-1,1]){let s=(t?0:Math.PI/2)+(o<0?Math.PI:0);for(let c of[-1,1]){let l=n.x+(t?c*5.4:o*r),u=n.z+(t?o*r:c*5.4);d(l+(t?0:o*.12),n.y,u+(t?o*.12:0),s,a*.5,a,(e+(c>0?2:0)+ +(o>0))%4),i(`ledge`,l,n.y,u-(t?o*.02:0),s,a*.5+.4,a+.4,.2)}}}for(let e=-6;e<6;e++)for(let t of[-1,1]){let n=e*52+26,r=Bp.z+t*5.05,a=52-Bp.bridge*2;i(`slab`,n,.12,r,0,a,.26,.5),i(`frame`,n,.72,r,0,a,.08,.08),i(t>0?`cyan`:`hot`,n,.05,r-t*.27,0,a,.07,.04);for(let e=0;e<=8;e++)i(`frame`,n+(e/8-.5)*a,.44,r,0,.09,.62,.09);for(let e of[-1,1])i(`slab`,n+e*(a+.4)/2,.2,r-t*.9,0,.6,.45,2.2)}let f=new Y(md(u),new ao({uniforms:{...Mp,poster:{value:r},time:{value:0}},vertexShader:`varying vec3 pos;varying vec2 vUv;varying float dist;void main(){
      pos=position;vUv=uv;dist=distance(position,cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 pos;varying vec2 vUv;varying float dist;uniform sampler2D poster;uniform float time;
      ${Pp}
      void main(){
        if(dist<1.3)discard;
        vec3 c=texture2D(poster,vUv).rgb*1.62;
        float s=1.-smoothstep(.001,.003,fwidth(vUv.y));
        c*=1.+s*.18*sin(vUv.y*3280.);
        c+=.13*smoothstep(.906,1.,cos(vUv.y*3.14159-time*.61))*c;
        c+=vec3(.005,.011,.02);
        gl_FragColor=vec4(mix(c,haze(normalize(pos-cameraPosition),pos.y),fogAt(dist)*.9),1.);
      }`}));e.add(f);for(let e of t.decks){let t=Math.max(e.w,e.d),n=e.w>e.d?0:Math.PI/2,r=e.hi[1],a=Math.sin(n),o=Math.cos(n);for(let s of[-1,1]){let c=e.x+a*s*(Math.min(e.w,e.d)/2-.11),l=e.z+o*s*(Math.min(e.w,e.d)/2-.11);i(`frame`,c,r+.7,l,n,t,.14,.15),i(`slab`,c,r+.27,l,n,t,.07,.13),i(`ledge`,c,r-1.45,l,n,t,.53,.45),i(`cyan`,c,r-1.67,l,n,t,.072,.49);for(let e=-t/2;e<t/2;e+=3.2)i(`frame`,c+o*e,r+.355,l-a*e,n,.11,.75,.154);if(t<100)for(let e=-3;e<=3;e++)i(`frame`,c+o*4*e,r-1.76,l-a*4*e,n,.38,2.72,.33,Math.PI*.27*Math.sign(e)),i(`hot`,c+o*4*e,r-.52,l-a*4*e,n,2.25,.18,.4)}}let p=Array.from({length:6},()=>i(`Rail`,0,0,0)),m=Array.from({length:34},()=>i(`Skiff`,0,0,0)),h=qh(e,t,i,n);tg(t,i);let g=o();function _(e,t){h(t),f.material.uniforms.time.value=t,p.forEach((e,n)=>{let r=(t*26+n%3*17.8+(n<3?415:53))%644-322;e.makeRotationY(n<3?0:-Math.PI/2).setPosition(n<3?-156:r,n<3?14.7:18.7,n<3?-r:-156)}),m.forEach((e,n)=>{let r=(t*(13+n%5)+n*139+372)%644-322,i=(n%9-4)*52,a=n%2?1:-1,o=n%4<2,s=48+n%7*12+Math.sin(t+n);e.makeRotationY((o?-Math.PI/2:0)+(a<0?Math.PI:0)).setPosition(o?r*a:i,s,o?i:-r*a)}),g(e,t)}return{draw:_,casters:s,material:c}}var og=t((()=>{Z(),Im(),Vp(),Fp(),sm(),Ph(),Yh(),Dh(),ig(),_d()}));function sg(e,t){let n=Pm(923),r=document.createElement(`canvas`);r.width=1024,r.height=2048;let i=r.getContext(`2d`),a=[`RAMEN`,`KUMO`,`CIRCUIT`,`NOVA 24`,`VECTOR`,`HALO`,`PARALLAX`,`METRO`],o=[`#ff523a`,`#ff8b33`,`#51fff0`,`#99de4e`,`#ed2f66`,`#bb8fff`,`#64bbff`,`#ffca59`];i.textAlign=`center`;for(let e=0;e<8;e++){let t=e*240,n=o[e];i.fillStyle=`#101126`,i.fillRect(0,t,1024,240),i.fillStyle=n,i.fillRect(0,t,1024,8),i.fillRect(0,t+231,1024,9),i.fillRect(0,t,218,240),i.fillStyle=`#130f24`,i.beginPath(),i.arc(109,t+117,83,0,Math.PI*2),i.fill(),i.fillStyle=n,i.font=`bold italic 105px Arial`,i.fillText(a[e][0],106,t+151),i.font=`bold 139px Arial`,i.shadowColor=n,i.shadowBlur=14,i.fillText(a[e],607,t+156,657),i.shadowBlur=0;for(let e=0;e<5;e++)i.fillRect(304+e*133,t+185,102,4)}i.fillStyle=`#12182b`,i.fillRect(0,1920,1024,128),i.fillStyle=`#65f4ff`,i.fillRect(0,1953,1024,64);let s=new Ia(r);s.colorSpace=Qt,s.anisotropy=4;let c=[],l=[];function u(e,t,n,r,i,a,o){let s=new $a(e,t),l=s.attributes.uv;for(let e=0;e<4;e++){let t=o===8?1960+l.getY(e)*46:240*o+1+(1-l.getY(e))*238;l.setXY(e,.005+.99*l.getX(e),1-t/2048)}s.rotateY(a),s.translate(n,r,i),c.push(s)}for(let e of t)if(!(e.lo[1]>.1))for(let t=0;t<4;t++){if(e.marketSide===t||e.passages?.some(e=>!e.tier&&e.dx===t%2))continue;let r=t*Math.PI/2,i=Math.sin(r),a=Math.cos(r),o=e.x+i*(e.w*.5+.408),s=e.z+a*(e.d*.5+.408),c=(n()-.5)*15,d=e.shopSeed*14+i*.37+a*.61,f=Math.floor((d-Math.floor(d))*4);u(8.4,1.82,o+c*a,5.77,s-c*i,r,f*2+Math.floor(n()*2));for(let e of[-11,11]){let t=o+a*e+i*.6,n=s-i*e+a*.6;l.push(new Ba(.19,3.58,.19).translate(t,1.79,n)),u(.14,2.82,t+i*.127,2,n+a*.127,r,8)}}e.add(new Y(md(c),new Oi({map:s}))),e.add(new Y(md(l),new Oi({color:1250600})))}var cg=t((()=>{Z(),_d(),Im()})),lg,ug,dg,fg,pg,mg=t((()=>{Fp(),lg=`
${Pp}
uniform sampler2D panorama;
uniform float time;
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float grid(float t,float width){
  float aa=clamp(fwidth(t)*.6,.00001,.38);
  return (1.-smoothstep(width-aa,width+aa,abs(fract(t+.5)-.5)))*min(1.,width*2./aa);
}
vec3 clouds(vec3 d){
  vec2 uv=vec2(atan(d.x,-d.z)*.159155+.5745+sin(time*.012)*.001,.5+asin(clamp(d.y,-1.,1.))*.31831-.066);
  vec3 hdr=texture2D(panorama,uv).rgb;
  vec3 sky=min(hdr,vec3(6.,4.9,3.4))*vec3(.205,.186,.215)*mix(1.,.42,smoothstep(.04,.77,d.y));
  float t=pow(max(0.,dot(d,SUN)),14.);
  sky+=t*vec3(.42,.062,.012);
  // After dark the same clouds are lit from below by the city.
  float body=dot(hdr,vec3(.12,.2,.1));
  vec3 dark=vec3(.004,.007,.019)+body*mix(vec3(.105,.030,.082),vec3(.012,.026,.055),smoothstep(-.02,.42,d.y));
  dark+=vec3(.020,.075,.085)*exp(-abs(d.y)*7.)*(.5+.5*sin(atan(d.x,-d.z)*3.+1.));
  float bolt=flash*smoothstep(.2,1.6,body)*(.35+.65*smoothstep(-.6,.6,dot(d,normalize(vec3(-.7,.3,-.6)))));
  return mix(sky,dark,night)+bolt*vec3(.75,.9,1.35);
}
// A thin orbital ring and its lift cable stand in for the moon.
vec3 orbital(vec3 d){
  vec3 axis=normalize(vec3(.42,.80,.36));
  float lift=dot(d,axis)-.115;
  float w=fwidth(lift)*.75;
  float ring=1.-smoothstep(.0034,.0034+w,abs(lift));
  float rail=1.-smoothstep(.0007,.0007+w,abs(lift-.0062));
  float a=atan(dot(d,normalize(cross(axis,vec3(0.,0.,1.)))),dot(d,cross(axis,normalize(cross(axis,vec3(0.,0.,1.))))));
  float bays=step(.18,fract(a*62.))*(.55+.45*hash(vec2(floor(a*62.),3.)));
  float lights=step(.86,fract(a*248.))*step(.3,hash(vec2(floor(a*248.),7.)));
  vec3 c=ring*(vec3(.20,.17,.19)*bays*mix(1.,.34,night)+vec3(1.6,1.15,.7)*lights*mix(.4,1.5,night));
  c+=rail*vec3(.12,.42,.62)*mix(.5,1.3,night);
  return c*smoothstep(.06,.3,d.y);
}
`,ug=`
varying vec3 vD;
${lg}
void main(){
  vec3 d=normalize(vD);
  float glow=length(d-SUN),day=1.-night;
  vec3 sky=clouds(d);
  sky+=day*vec3(1.,.42,.13)*(9.*(1.-smoothstep(.028,.0305,glow))+1.5*exp(-glow*15.));
  sky+=day*vec3(.62,.13,.045)*exp(-abs(d.y-SUN.y)*46.-glow*3.);
  vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*530.;
  sky+=step(.9985,hash(floor(stars)))*max(0.,1.-length(fract(stars)-.5)*2.)*smoothstep(.2,.6,d.y)*(.3+1.1*night);
  sky+=orbital(d);
  gl_FragColor=vec4(mix(haze(d,100.),sky,smoothstep(-.08,.13,d.y)),1.);
}`,dg=`
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying vec4 vClip;
varying float vU;
attribute vec4 data;
attribute float run;
void main(){
 vU=run;
 vP=position;vN=normal;vData=data;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 vClip=gl_Position;
}`,fg=`
varying vec3 vP;
flat varying vec3 vN;
flat varying vec4 vData;
varying float vU;
uniform sampler2D concrete,concreteNormal,stores,plate,plateNormal;
${lg}
// Trace a recessed room behind each window. Horizontal rays share the same
// furniture layout across a suite while the ceiling lights have their own depth.
vec3 interior(vec2 f,vec3 ray,vec2 tile,vec3 lamp){
  vec2 move=ray.xy/max(.035,ray.z)*vec2(1.35,.94);
  vec2 cover=mix(f,1.-f,step(vec2(0.),move))/max(abs(move),vec2(.0001));
  float stop=min(1.,min(cover.x,cover.y));
  vec2 hit=clamp(f+move*stop,0.,1.);
  float ceiling=step(.999,hit.y);
  float back=step(.999,stop);
  float horizontal=mix(stop,hit.x,back);
  float blind=hash(tile+17.);
  float cabinet=step(.52,hash(floor(vec2(horizontal*6.,0.))+tile))*step(hit.y,.58);
  float light=step(.81,fract(stop*2.1+.3))*step(.08,hit.x)*step(hit.x,.92);
  vec3 wall=lamp*(.18+.19*back)*(.21+hit.y)*(.75+.32*blind);
  wall*=1.-.66*cabinet;
  wall+=lamp*.41*step(.91,hit.y);
  wall=mix(wall,lamp*(.056+light*1.69),ceiling);
  wall*=smoothstep(.0,.33,hit.y);
  float drape=step(.82,blind)*smoothstep(.51,.54,hit.x);
  wall=mix(wall,lamp*(.14+.11*sin(hit.x*65.)),drape);
  return wall;
}
// Parallax reflections on curtain wall glass. Dome above the silhouette,
// other apartment facades below the horizon break.
vec3 skyline(vec3 p,vec3 r,vec3 tangent,float seed) {
  float nearDist=21./max(abs(dot(r,vN)),.19);
  float u=dot(p+r*nearDist,tangent);
  float y=p.y+r.y*nearDist;
  float lot=hash(vec2(floor(u/34.),floor(seed*63.)));
  float top=30.+lot*92.;
  float coverage=smoothstep(top-1.4,top+1.4,y);
  vec2 g=vec2(u/2.32,y/3.6);
  vec3 city=vec3(.021,.047,.082)*(.42+.69*lot);
  city+=vec3(.24,.152,.09)*step(.72,hash(floor(g)+seed))*(1.-grid(g.x,.09))*(1.-grid(g.y,.165));
  city+=vec3(.015,.17,.28)*grid(u/26.,.008);
  city+=vec3(.17,.007,.026)*grid(y/13.,.014);
  return mix(city,clouds(r),coverage);
}
void main(){
  float dist=length(cameraPosition-vP);
  vec3 dir=normalize(vP-cameraPosition);
  float seed=vData.x,top=vData.y,kind=vData.z,style=vData.w,y=vP.y;
  vec3 c;
  vec3 accent=style<.5?vec3(2.95,.023,.092):style<1.5?vec3(2.,.56,.093):style<2.5?vec3(.04,1.07,1.95):style<3.5?vec3(1.6,1.48,1.):vec3(.09,.71,1.72);
  float loft=smoothstep(0.,84.,y);
  float sun=kind<0.?max(0.,dot(vN,SUN))*.55:sunlit(vP,vN);
  if(abs(vN.y)>.8){
    vec2 p=vP.xz;
    vec3 albedo=texture2D(concrete,p/6.).rgb;
    vec2 normal=texture2D(concreteNormal,p/6.).rg-.5;
    float away=smoothstep(45.,170.,dist);
    float rain=mix(noise(p*.63)*.69+noise(p*2.)*.31+normal.x*.5,.56,away);
    float seam=max(grid(p.x/3.,.0046),grid(p.y/6.,.0025));
    vec4 worn=mix(texture2D(plate,p*.11),vec4(.46,.6,.12,1.),away*.8);
    vec3 stoneTone=mix(vec3(.060,.076,.098),vec3(.082,.072,.064),seed)*(.55+.9*worn.r);
    vec3 deck=stoneTone*(.18+albedo*1.34)*(1.-.81*seam)*mix(1.,.5,night);
    deck+=albedo*(.32+.5*worn.r)*sunColor()*sun*.42*(1.-.7*seam);
    c=deck+clouds(reflect(dir,normalize(vN+vec3(normal.x,0.,normal.y)*.49)))*(.055+.36*smoothstep(.48,.68,rain))*pow(max(0.,1.-abs(dir.y)),1.5);
    vec2 lot=abs(mod(p,52.)-26.);
    float edge=max(lot.x,lot.y);
    float rim=grid((edge-13.)/34.,.005);
    float hazard=grid((p.x+p.y)*.9,.19)*grid((edge-12.67)/33.,.006);
    c+=vec3(.36,.23,.061)*(rim+hazard);
    c+=vec3(.07,.097,.133)*grid(p.x/3.-.01,.0019);
    if(kind>1.) c=deck+vec3(.22,.25,.26)*(grid(p.x/6.35,.005)+grid(p.y/6.35,.005));
    if(vN.y<0.)c*=.092;
  }else{
    vec3 tangent=normalize(vec3(vN.z,0.,-vN.x));
    // Metres along the wall. Curved walls count one bay per facet.
    float u=vU;
    float h=style==0.?3.8:style==1.?3.42:style==2.?3.6:style==3.?3.15:4.;
    float w=style==1.?1.62:style==3.?2.8:2.21;
    vec2 uv=vec2(u/w,(y-top)/h);
    vec2 f=fract(uv),tile=floor(uv);
    float bay=hash(tile+seed*62.);
    float floorLit=hash(vec2(tile.y,seed*153.));
    float suite=hash(vec2(floor(uv.x/3.),tile.y)+seed*11.);
    float transom=style==0.?.31:style==3.?.36:.161;
    float frame=max(grid(uv.x,.017),grid(uv.y,.015));
    float glass=(1.-frame)*smoothstep(transom,transom+.018,f.y);
    float lit=smoothstep(.52-.075*night,.73-.075*night,suite*.49+bay*.18+floorLit*.33);
    vec3 lamp=mix(vec3(1.,.51,.25),vec3(.34,.78,1.),step(.49,suite));
    lamp=mix(lamp,vec3(1.,.797,.605),.39*floorLit);
    if(suite>.91)lamp=vec3(.94,.243,.12);
    vec3 room=lamp*(.17+.38*bay);
    float streak=noise(vec2(u*.514,y*.085));
    // Paint and rust run down from the slab edges. The far field uses the mean.
    vec4 worn=dist<210.?texture2D(plate,vec2(u,y)*.17):vec4(.46,.6,.12,1.);
    vec2 dent=dist<120.?texture2D(plateNormal,vec2(u,y)*.17).rg-.5:vec2(0.);
    float drip=noise(vec2(u*3.1,y*.16+seed*31.))*noise(vec2(u*.8,seed*9.));
    vec3 metal=mix(vec3(.005,.009,.017),vec3(.049,.06,.08),seed)*(.45+streak*.75);
    vec3 mirrored=vec3(.027,.059,.11)*(.33+loft);
    if(kind>=0. && dist<170.){
      vec3 r=reflect(dir,normalize(vN+tangent*(.017*bay-.008)));
      mirrored=skyline(vP,r,tangent,seed);
      room=interior(f,vec3(dot(dir,tangent),dir.y,abs(dot(dir,vN))),tile,lamp)*(.54+.78*bay);
    }
    float fresnel=pow(max(0.,1.-abs(dot(vN,dir))),3.);
    metal*=.55+1.05*worn.r;
    metal=mix(metal,vec3(.075,.032,.014)*(.4+worn.r),worn.b*.55*smoothstep(.1,.5,drip));
    vec3 base=vec3(.005,.014,.024)+mirrored*(.28+.44*fresnel)*(.39+loft*.63)*(.86+streak*.23);
    // Coloured architectural glass, bronze brise-soleil and pale stone
    // spandrels give adjacent towers different readings at street distance.
    if(kind==0.){
      vec3 dye=style==0.?vec3(.69,1.25,1.27):style==1.?vec3(1.69,1.04,.68):
               style==2.?vec3(.86,1.02,1.45):style==3.?vec3(1.32,1.1,1.05):vec3(1.08,.72,1.46);
      base*=mix(vec3(1.),dye,.62+.31*seed);
      if(style==3.||style==0.){
        float tile=texture2D(concrete,vec2(u,y)*.132).r;
        vec3 ceramic=style==3.?vec3(.33,.276,.205):vec3(.072,.162,.173);
        metal=mix(metal,tile*ceramic*(.39+.92*loft),.79);
        metal*=.62+.38*smoothstep(.01,.17,f.y);
      }
      if(style==1.) {
        float slot=grid(uv.x,.044);
        metal*=vec3(2.1,1.1,.83);
        base+=vec3(.19,.094,.061)*slot*(.15+loft);
      }
      // A broad moving reflection crosses the upper glass in broken bands.
      float catchLight=pow(max(0.,dot(reflect(dir,vN),SUN)),21.);
      base+=sunColor()*.27*catchLight*(.2+.8*sunSoft(vP+vN*.4))*(.39+.61*bay);
    }
    // Sun on the frame, spandrels and glass. The pane keeps a softer, dimmer wash.
    vec3 warm=sunColor()*sun;
    vec3 cladding=metal*mix(1.,.45,night);
    cladding+=(metal*2.4+vec3(.030,.027,.025)*worn.r)*warm*(1.+dent.x*1.6);
    c=mix(cladding,base*mix(1.,.5,night)+warm*vec3(.030,.034,.037),glass);
    c*=1.-.45*drip*(1.-glass);
    float blinds=mix(1.,.32,grid(uv.y*19.,.22)*step(.69,bay)*step(.48,f.y));
    c+=room*lit*glass*blinds;
    c+=lamp*.023*lit;
    c*=1.-frame*.76;
    c+=vec3(.079,.13,.17)*grid(uv.x-.022,.005)*(.21+loft);
    c+=vec3(.075,.101,.138)*grid(uv.y-.041,.01);
    if(style==3. || style==0.){
      float concreteStrip=grid(uv.x/4.,.052);
      vec3 stone=texture2D(concrete,vec2(u,y)*.162).rgb;
      c=mix(c,stone*(vec3(.092,.112,.140)*(.32+loft)*mix(1.,.5,night)+warm*.42)*(1.-.5*drip),concreteStrip);
    }
    if(style==4.) c+=accent*grid((u+seed*72.)/17.,.005)*.64;
    if(style==1.||style==3.)c+=accent*grid(uv.y/8.,.003)*.65;
    if(y<5.84 && kind==0.){
      // Store displays are recessed behind the moving glass highlights and mullions.
      float shop=floor(fract(seed*14.+dot(vN.xz,vec2(.37,.61)))*4.);
      vec2 slope=vec2(dot(dir,tangent),dir.y)/max(.15,-dot(dir,vN));
      vec2 roomUv=vec2(u/15.5,y/4.72)+clamp(slope,-2.,2.)*vec2(.062,.135);
      roomUv=vec2(1.-abs(mod(roomUv.x,2.)-1.),clamp(roomUv.y,.03,.96));
      vec3 inside=texture2D(stores,vec2(roomUv.x,(3.-shop+roomUv.y)*.25)).rgb;
      float topShade=1.-.67*smoothstep(3.85,4.8,y);
      c=inside*topShade*(1.3-fresnel*.82)+accent*.007+mirrored*(.26+fresnel*.74);
      c+=vec3(.006,.012,.021);
      c*=1.-.88*max(grid(u/2.25,.021),grid((y-.21)/3.77,.018));
      c+=vec3(.042,.069,.107)*grid((u-.06)/2.25,.006);
      if(y>4.72||y<.16)c=metal*.3;
    }
    if(kind>2.5)c=mix(accent,vec3(max(accent.r,max(accent.g,accent.b))),.16)*(1.1+.5*night);
    else if(kind>1.)c=metal*(.5+grid(u*.33,.02))+.8*accent*(1.-smoothstep(.046,.115,abs(top-y-.46)));
    if(kind<0.)c=metal*.25+lamp*glass*lit*.39+accent*grid(uv.y/10.,.0023)*.49;
    c*=.79+.17*vN.z+.076*vN.x;
    c+=mix(vec3(.004,.021,.041),vec3(.030,.013,.038),night)*exp(-y/12.);
    // Contact shade at the pavement and below the parapet.
    c*=.62+.38*smoothstep(0.,2.6,y);
  }
  float fog=fogAt(dist*(kind<0.?1.16:1.));
  gl_FragColor=vec4(mix(c,haze(dir,y),fog),1.);
}`,pg=`
varying vec3 vP;
varying vec4 vClip;
uniform sampler2D puddle,asphalt,asphaltNormal,concrete,concreteNormal;
uniform float reflected;
${lg}
void main(){
  vec2 p=vP.xz;
  vec2 uv=abs(mod(p+26.,52.)-26.);
  float side=min(uv.x,uv.y),other=max(uv.x,uv.y);
  float along=uv.x<uv.y?p.y:p.x;
  vec3 aggregate=texture2D(asphalt,p/5.).rgb;
  vec2 bump=(texture2D(asphaltNormal,p/5.).rg-.5)*(1.-.7*smoothstep(35.,150.,length(cameraPosition-vP)));
  float grit=aggregate.g;
  float wet=noise(p*.45)*.54+noise(p*2.3)*.12+grit*.3;
  // Puddle edges soften into an even sheen before they get smaller than a pixel.
  float away=smoothstep(35.,150.,length(cameraPosition-vP));
  float pool=mix(smoothstep(.34,.563,wet),.4,away);
  float arrow=grid(along/5.,.236)*grid((side-3.4)/13.,.0048);
  vec3 c=vec3(.066,.086,.126)*aggregate;
  c*=1.-.42*smoothstep(.64,.98,cos(side*3.52));
  float paint=.51+grit*.69;
  // The canal. Quays keep their stone, and the bridges stay road.
  float water=step(abs(p.y-104.),4.8)*step(9.4,abs(mod(p.x+26.,52.)-26.))*step(abs(p.x),338.);
  if(other>8.4&&water<.5){
    c+=vec3(.41,.234,.048)*grid((side-.145)/8.,.006)*paint;
    c+=vec3(.235,.274,.28)*(arrow+grid((side-6.59)/11.,.007))*paint;
  }
  if(other>5.65&&other<7.47&&side<6.45)c+=vec3(.292,.326,.369)*grid(side*1.4,.225)*paint;
  if(side>6.9){
    float crack=max(grid(side/1.3,.005),grid(along/2.,.004));
    c=texture2D(concrete,p/3.).rgb*vec3(.068,.086,.117)*(1.-crack*.88);
    bump=texture2D(concreteNormal,p/3.).rg-.5;
    if(side<7.09)c=vec3(.165,.19,.21)*paint;
    c+=vec3(.29,.104,.032)*grid((side-7.48)*.14,.01)*grid(along*4.,.35);
    pool*=.69;
  }
  vec2 screen=vClip.xy/vClip.w*.5+.5;
  vec2 smear=bump*(.103-.091*pool)+.008*(noise(p*6.)-.5);
  vec2 at=vec2(screen.x,1.-screen.y)+smear;
  vec3 mirror=texture2D(puddle,clamp(at,.005,.995)).rgb;
  vec3 dir=normalize(vP-cameraPosition);
  float ripple=0.;
  if(water>.5){
    // Two crossing wave trains, chopped by rain. Neon stretches along the slope.
    vec2 q=p*vec2(.62,1.05);
    vec2 slope=vec2(noise(q+time*vec2(.35,.12))-noise(q+vec2(.21,0.)+time*vec2(.35,.12)),noise(q*1.7-time*.3)-noise(q*1.7+vec2(0.,.2)-time*.3));
    slope+=.4*(vec2(noise(p*6.+time*1.7),noise(p*6.3-time*1.9))-.5);
    ripple=slope.x+slope.y;
    c=mix(vec3(.006,.020,.026),vec3(.012,.052,.050),.5+ripple)*(1.-.5*night);
    mirror=texture2D(puddle,clamp(vec2(screen.x,1.-screen.y)+slope*vec2(.10,.22),.005,.995)).rgb*1.35;
    float bank=4.8-abs(p.y-104.);
    c+=vec3(.05,.42,.52)*exp(-bank*2.4)*.55+vec3(.5,.62,.66)*smoothstep(.22,.0,bank-.12*ripple)*.35;
    pool=1.25;
  }
  float fresnel=pow(max(0.,1.-abs(dir.y)),3.);
  c*=mix(1.,.5,night);
  float sun=sunSoft(vP+SUN*.2)*SUN.y;
  c+=(aggregate*.36+.02)*sunColor()*sun*(1.-.45*pool);
  float glare=pow(max(0.,dot(reflect(dir,normalize(vec3(bump.x*.9,1.,bump.y*.9))),SUN)),46.);
  c+=sunColor()*glare*sun*(.35+2.6*pool);
  c+=mirror*(.12+.72*fresnel)*(.21+.75*pool)*reflected;
  c+=vec3(.011,.092,.213)*exp(-abs(side-7.)*.61)*wet;
  c+=vec3(.194,.007,.033)*exp(-abs(side-7.)*.83)*noise(p*.23);
  // Lamp pools at the two lit corners of each crossing.
  vec2 cell=mod(p+26.,52.)-26.;
  float pools=exp(-dot(cell-vec2(6.0,-8.2),cell-vec2(6.0,-8.2))*.034)+exp(-dot(cell-vec2(-6.0,8.2),cell-vec2(-6.0,8.2))*.034);
  c+=vec3(.42,.45,.44)*pools*(.25+aggregate.g)*(1.-water)*mix(.55,1.1,night);
  gl_FragColor=vec4(mix(c,haze(dir,0.),fogAt(length(cameraPosition-vP))),1.);
}`}));function hg(e,t,n){let r=document.createElement(`canvas`);r.width=1024,r.height=1024;let i=r.getContext(`2d`),a=[`ION`,`NOVA`,`KAI`,`AXIS`,`ZEN`,`LUX`,`ARC`,`NEO`];for(let e=0;e<8;e++){let t=128*e,n=[`#fd265e`,`#16ddf6`,`#ff7442`,`#995cff`][e%4];i.fillStyle=n,i.fillRect(t,0,128,1024),i.fillStyle=`#10112b`,i.fillRect(t+5,7,118,1010),i.fillStyle=n,i.textAlign=`center`,i.fillRect(t+16,30,96,106),i.fillStyle=`#12152a`,i.font=`bold 63px Arial`,i.fillText(`0`+(e+1),t+64,104),i.fillStyle=n,i.font=`900 118px Arial`,i.shadowColor=n,i.shadowBlur=13,a[e].split(``).forEach((e,n)=>i.fillText(e,t+64,307+n*151,110)),i.shadowBlur=0;for(let e=0;e<6;e++)i.fillRect(t+22,865+e*17,84,e%2?4:10)}let o=new Ia(r);o.colorSpace=Qt;let s=[];for(let e of t){if(e.passages||e.marketSide!==void 0||n()>.34||e.h<25)continue;let t=Math.floor(n()*8),r=Math.min(26,e.h*.74),i=r/5.6,a=new $a(i,r),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setX(e,(t+.015+o.getX(e)*.97)/8);let c=n()>.54?0:Math.PI/2,l=n()>.5?1:-1,u=c?e.x+l*(e.w/2+.86):e.x-e.w*.28,d=c?e.z-e.d*.28:e.z+l*(e.d/2+.86);a.rotateY(c+(l<0?Math.PI:0)).translate(u,e.hi[1]-r*.62,d),s.push(a)}e.add(new Y(md(s),new Oi({map:o})))}function gg(e,t,n,r){e.fog=new mr(2443626,.0062);let i=new Ro(0xd1e2ff,0x9d6085,1.05);e.add(i);let a=new rs(0xffcfac,2.22);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:.5,far:39}),a.shadow.normalBias=.005,a.shadow.bias=-17e-5,a.shadow.radius=2,e.add(a,a.target);let o=new rs(7458047,2.6);o.position.set(-4,2,-4),e.add(o);let s=new es(0xff8341,0,10);e.add(s);let c=[0xff6833,4308991,0xffc78b],l={...Mp,time:{value:0}};for(let e of[`plate`,`plateNormal`,`panorama`,`stores`,`concrete`,`concreteNormal`,`asphalt`,`asphaltNormal`])l[e]={value:n[e]};let u=new Y(new eo(800,48,32),new ao({depthWrite:!1,side:1,uniforms:l,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:ug}));u.renderOrder=-1,e.add(u);let d=Pm(74),f=[];function p(e){let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count);for(let e=0;e<t.count;e++)r[e]=t.getX(e)*n.getZ(e)-t.getZ(e)*n.getX(e);e.setAttribute(`run`,new Yr(r,1))}let m=[2.21,1.62,2.21,2.8,2.21];function h({x:e,z:t,r0:n,r1:r,w:i,d:a,y0:o,y1:s,turn:c},l,u,d,h,g=!0){if(i){let n=new Ba(i,s-o,a);n.rotateY(c||0).translate(e,(o+s)/2,t),n.setAttribute(`data`,new Qr(Array(24).fill([u,h,l,d]).flat(),4)),p(n),f.push(n);return}let _=Math.max(12,Math.round(2*Math.PI*Math.max(n,r)/m[d])),v=[],y=[],b=[],x=[],S=[],C=(n-r)/(s-o);for(let i=0;i<_;i++){let a=[i,i+1].map(e=>e/_*Math.PI*2),c=(a[0]+a[1])/2,l=v.length/3;for(let[l,u]of a.entries())for(let[a,f]of[[n,o],[r,s]])v.push(e+Math.sin(u)*a,f,t+Math.cos(u)*a),y.push(Math.sin(c),C,Math.cos(c)),b.push(0,0),x.push((i+l)*m[d]);S.push(l,l+2,l+1,l+1,l+2,l+3)}if(g)for(let[i,a,c]of[[n,o,-1],[r,s,1]]){let n=v.length/3;for(let r=0;r<_;r++){let o=r/_*Math.PI*2*c;v.push(e+Math.sin(o)*i,a,t+Math.cos(o)*i),y.push(0,c,0),b.push(0,0),x.push(0),r>1&&S.push(n,n+r-1,n+r)}}let w=new ui;w.setAttribute(`position`,new Qr(v,3)),w.setAttribute(`normal`,new Qr(y,3)),w.normalizeNormals(),w.setAttribute(`uv`,new Qr(b,2)),w.setAttribute(`run`,new Qr(x,1)),w.setAttribute(`data`,new Qr(Array(x.length).fill([u,h,l,d]).flat(),4)),w.setIndex(S),f.push(w)}for(let e of t.forms){let{seed:t,style:n,top:r,floor:i,plates:a,name:o}=e;for(let e of a)h(e,0,t,n,r);let s={drum:5,bullet:6,waist:5,twins:9,saucer:4,prism:7,crates:5,steps:5,eye:6,screw:4,twist:6}[o]??5,c=new Set;for(let e of a){let a=e.y1-e.y0;for(let l=e.y1;l>e.y0+.5;l-=i){let u=Math.round((r-l)/i);if(u%s||o===`twins`&&e.w)continue;let d=(t,n,r)=>{let i=(l-e.y0)/a,o=e.w?void 0:e.r0+(e.r1-e.r0)*i+t;return{...e,r0:o,r1:o,w:e.w&&e.w+t*2,d:e.d&&e.d+t*2,y0:n,y1:r}};h(d(.42,l-.34,l+.12),2,t,n,l+.12),u%(s*2)==0&&h(d(.46,l-.52,l-.4),3,t,n,l,!1),c.add(u)}}}for(let[e,n]of t.gates.entries()){let t=d(),r=[4,2,0][e%3];g(n.x,n.y,n.z,n.w,n.h,n.d,0,t,r,n.hi[1]);for(let e of[n.lo[1]-.3,n.hi[1]-.27])g(n.x,e,n.z,n.w+.1,.6,n.d+.9,2,t,r);g(n.x,n.lo[1]-.66,n.z,n.w-1,.12,n.d+.95,3,t,r)}function g(e,t,n,r,i,a,o=0,s=d(),c=Math.floor(s*5),l=t+i/2){let u=new Ba(r,i,a).translate(e,t,n),m=[];for(let e=0;e<24;e++)m.push(s,l,o,c);u.setAttribute(`data`,new Qr(m,4)),p(u),f.push(u)}let _=new Map;for(let e of t.towers){let{x:t,y:n,z:r,w:i,h:a,d:o}=e,s=t+`:`+r;_.has(s)||_.set(s,Math.floor(d()*5)),e.style=_.get(s),e.shopSeed=d();for(let t of e.parts??[e])g(t.x,t.y,t.z,t.w,t.h,t.d,0,e.shopSeed,e.style,e.hi[1])}for(let e of t.decks)if(g(e.x,e.y,e.z,e.w,e.h,e.d,2),e.w>400||e.d>400)for(let t=-5;t<=5;t++)g(e.x+(e.w>400?t*52+12:0),e.y/2,e.z+(e.d>400?t*52+12:0),1.6,e.y,1.6,2,.11);for(let e=-13;e<=13;e++)for(let t=-13;t<=13;t++){if(Math.abs(e)<=6&&Math.abs(t)<=6)continue;let n=24+d()**1.35*202;if(g(e*53,n/2,t*53,22+d()*19,n,19+d()*18,-1),d()<.61){let r=9+d()*35;g(e*53,n+r/2,t*53,13,r,16,-1),g(e*53+4,n+r+15,t*53,1.1,30,1.2,-1)}}let v=new Y(md(f),new ao({uniforms:l,vertexShader:dg,fragmentShader:fg}));e.add(v);let y=new jn(1280,720,{type:Ge}),b={...l,puddle:{value:y.texture},reflected:{value:0}},x=new Y(new $a(1600,1600).rotateX(-Math.PI/2),new ao({uniforms:b,vertexShader:dg,fragmentShader:pg})),S=new Xo;e.add(x),hg(e,t.towers,d),sg(e,t.towers);let{draw:C,casters:w,material:T}=ag(e,t,n),E=eg(e,t,n,T);Ap(r,v,w());let D=Oh(e,t),O={value:1};return(n,d,f,p)=>{n.updateMatrixWorld();let m=U.smoothstep(n.position.y,3,69),{value:h}=Mp.night,g=p?Number(!qp(t.boxes,p,jp,420)):1;O.value+=(g-O.value)*.09,a.position.copy(n.position).add(new G(2.6+2*(1-O.value),8.6,-10)),a.target.position.copy(n.position),a.color.setRGB(1,.77-.1*O.value+.1*h,.62-.2*O.value+.7*h),a.intensity=(.62+.5*m+3.3*O.value)*(1-.72*h),o.intensity=(1.5+.6*m)*(1-.25*h),i.intensity=1.05-.62*h+Mp.flash.value*2.2,e.environmentIntensity=(.44+.24*m)*(1-.35*h);let _=108;for(let e of t.markets){let t=n.position.y-e.y-2.3;if(Math.abs(t)>10)continue;let r=n.position.x-e.x,i=n.position.z-e.z,a=U.clamp(r*e.c-i*e.s,-e.width*.5+1,e.width*.5-4),o=e.x+e.c*a+1.46*e.s,l=e.z-e.s*a+1.46*e.c,u=(o-n.position.x)**2+(l-n.position.z)**2+t*t;u<_&&(_=u,s.position.set(o,e.y+2.67,l),s.color.setHex(c[e.tier]))}for(let e of t.passages){let t=n.position.y-e.y-4.6;if(Math.abs(t)>5)continue;let r=n.position.x-e.x,i=n.position.z-e.z,a=r*e.dx+i*e.dz,o=r*e.dz-i*e.dx,l=Math.max(0,Math.abs(a)-e.length*.5),u=o*o*.26+t*t+l*l;if(u<_){_=u;let t=U.clamp(a,1-e.length*.5,e.length*.5-1);s.position.set(e.x+e.dx*t,e.y+5.7,e.z+e.dz*t),s.color.setHex(c[e.tier])}}s.intensity=f?0:8.3*(1-U.smoothstep(_,11,107)),l.time.value=d,C(n,d),E(n,d,p),b.reflected.value=f?0:1-U.smoothstep(n.position.y,12,42),b.reflected.value>0&&(S.copy(n),S.position.y*=-1,S.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,`YXZ`),x.visible=!1,u.position.copy(S.position),r.setRenderTarget(y),r.clear(),r.render(e,S),x.visible=!0),D(d,f),u.position.copy(n.position)}}var _g=t((()=>{kh(),og(),Z(),sm(),_d(),Im(),Fp(),cg(),ig(),mg()}));function vg(e,t,n,r){let i=n.clone().sub(t);e.position.lerpVectors(t,n,.5),e.scale.set(r,i.length(),r),e.quaternion.setFromUnitVectors(Tg,i.normalize())}function yg(e,t){let n=new ui,r=new Yr(new Float32Array(t*3),3),i=new Yr(new Float32Array(t*3),3);n.setAttribute(`position`,r),n.setAttribute(`color`,i);let a=new ka({size:.045,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float r=length(gl_PointCoord-.5);
      diffuseColor.rgb *= 2.5;
      diffuseColor.a*=1.-smoothstep(.06,.49,r);
    `)};let o=new Pa(n,a);o.frustumCulled=!1,e.add(o);let s=Array.from({length:t},()=>({p:new wg,v:new wg,life:0})),c=0;return{burst(e,n,r,a,o,l=new wg){let u=new J(n);for(let n=0;n<r;n++){c=(c+1)%t;let n=s[c];n.p.copy(e),n.v.randomDirection().multiplyScalar(a*(.25+Math.random()*.75)).add(l),n.life=o*(.5+Math.random()*.5),i.setXYZ(c,u.r,u.g,u.b)}i.needsUpdate=!0},tick(e){s.forEach(({p:t,v:n,life:i},a)=>{i>0?(s[a].life-=e,t.addScaledVector(n,e),n.y-=e*5,r.setXYZ(a,t.x,t.y,t.z)):r.setXYZ(a,0,-2e3,0)}),r.needsUpdate=!0}}}function bg(e){let t=Pm(826),n=1450,r=new or,i=new la(new Qa(1),new Oi,n),a=Array.from({length:n},(e,n)=>(i.setColorAt(n,new J([0xff1837,0xfa3255,461848,1446439,2236987,0xff8465][Math.floor(t()*6)])),[t(),t()*7,.001+t()**3*.007,t()*.25+.04]));return i.frustumCulled=!1,e.add(i),e=>{a.forEach(([t,n,a,o],s)=>{let c=(t+e*o*.4)%1,l=n+e*o*9+c*7,u=s%2?1:-1,d=.055+c*.28,f=u*(.375+c**1.8*.92)+Math.sin(l)*d,p=.89+Math.cos(l)*d+c*(.24+o*3)-.2*Math.sin(c*4);r.position.set(f,p,u*.2+Math.sin(l*.8)*d),r.rotation.set(l,l*.8,-u*c),r.scale.set(a*(1+c*2),a,a),r.updateMatrix(),i.setMatrixAt(s,r.matrix)}),i.instanceMatrix.needsUpdate=!0}}function xg(e){let t=(t,n)=>{let r=n>1?new so({color:3817804,metalness:.82,roughness:.29}):new Oi({color:new J(t).multiplyScalar(3.1)}),i=new Y(new Va(n,n,1,9),r);return e.add(i),i},n=t(1839656,1.58),r=t(0xff3955,.76),i=t(0xff4e43,.32),a=new Y(new Za(.18),new Oi({color:0xffccc7}));e.add(a);let o=new la(new Qa,new Oi,155);o.frustumCulled=!1;let s=new or;for(let e=0;e<155;e++)o.setColorAt(e,new J(e%4==0?0xff2244:1512238));return e.add(o),(e,t,c)=>{if(o.visible=a.visible=n.visible=i.visible=r.visible=!!t,!t)return;let l=e.clone().lerp(t.point,Math.min(1,t.age*18));a.position.copy(l),vg(n,e,l,.024),vg(i,e,l,.026),i.position.add(new wg(-.031,0,0).applyQuaternion(n.quaternion)),vg(r,e,l,.021),r.position.add(new wg(.029,0,0).applyQuaternion(n.quaternion));for(let t=0;t<155;t++){let r=(t/155+c*1.37)%1,i=(.72+Math.sin(t*2.1)*.4)*.079;s.position.lerpVectors(e,l,r);let a=r*89+c*12;s.position.add(new wg(Math.cos(a)*i,0,Math.sin(a)*i).applyQuaternion(n.quaternion)),s.rotation.copy(n.rotation),s.scale.set(.023,.1,.023),s.updateMatrix(),o.setMatrixAt(t,s.matrix)}o.instanceMatrix.needsUpdate=!0}}function Sg(e){let t=new ui,n=[],r=new Yr(new Float32Array(72),3),i=new Yr(new Float32Array(24),1);for(let e=0;e<22;e+=2)n.push(e,e+1,e+2,e+1,e+2,e+3);t.setAttribute(`position`,r),t.setAttribute(`age`,i),t.setIndex(n);let a=new Y(t,new ao({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute float age; varying vec2 coord;void main(){
      coord=vec2(float(gl_VertexID%2),age);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;void main(){
      float edge=pow(clamp(coord.x,0.,1.),7.);
      gl_FragColor=vec4(1.72,.015+.15*edge,.071+.11*edge,(.16*coord.x+.63*edge)*pow(clamp(1.-coord.y,0.,1.),2.));
    }`}));a.frustumCulled=!1,e.add(a);let o=[];return(e,n)=>{for(e.visible&&o.unshift({t:n,root:e.localToWorld(new wg(0,0,-.19)),tip:e.localToWorld(new wg(0,0,-1.16))});o.length&&(o.length>12||n-o.at(-1).t>.154||o.at(-1).t>n);)o.pop();a.visible=o.length>1,a.visible&&(o.forEach(({t:e,root:t,tip:a},o)=>{t.toArray(r.array,o*6),a.toArray(r.array,o*6+3),i.array[o*2]=i.array[o*2+1]=(n-e)/.154}),r.needsUpdate=i.needsUpdate=!0,t.setDrawRange(0,(o.length-1)*6))}}function Cg(e){let t=Array.from({length:6},()=>{let t=new Y(new $a(2,2),new ao({uniforms:{age:{value:0},tint:{value:new J}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float age;uniform vec3 tint;void main(){
          float r=length(p),a=atan(p.y,p.x);
          float edge=1.-pow(1.-age,2.4);
          float grit=.65+.35*sin(a*37.+sin(a*11.)*4.);
          float w=exp(-abs(r-edge)*mix(34.,15.,age))*grit;
          gl_FragColor=vec4(tint*w*2.6*(1.-age),1.);}`}));return t.visible=!1,e.add(t),{mesh:t,life:0,span:1}}),n=0,r=(e,r,i,a,o)=>{let s=t[n=(n+1)%t.length];s.life=s.span=a,s.mesh.visible=!0,s.mesh.position.copy(e),s.mesh.scale.setScalar(i),s.mesh.material.uniforms.tint.value.setHex(r),o?s.mesh.lookAt(e.clone().add(o)):s.mesh.rotation.set(-Math.PI/2,0,0)};return r.tick=e=>{for(let n of t)n.mesh.visible&&(n.life-=e,n.mesh.material.uniforms.age.value=Math.min(1,1-n.life/n.span),n.life<=0&&(n.mesh.visible=!1))},r}var wg,Tg,Eg=t((()=>{Z(),Im(),wg=G,Tg=new wg(0,1,0)}));function Dg(e){let t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g=!0,_=0,v=0,y=0,b=0,x=0,S=0,C=0,w=!1;function T(){if(t)return void t.resume();t=new AudioContext({latencyHint:`interactive`}),n=t.createDynamicsCompressor(),Object.entries({threshold:-13,knee:9,ratio:7,attack:.004,release:.17}).forEach(([e,t])=>n[e].value=t);let e=t.createGain();n.connect(e).connect(t.destination),n.master=e;let g=(e=n)=>{let r=t.createGain();return r.connect(e),r};r=g(),i=g(),a=g(),c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),l=t.createBuffer(1,t.sampleRate*4,t.sampleRate);let _=c.getChannelData(0),v=l.getChannelData(0);for(let e=0;e<_.length;e++)_[e]=Math.random()*2-1;for(let e=0,t=0;e<v.length;e++)v[e]=(t=(t+.02*(Math.random()*2-1))/1.02)*3.4;let y=t.createBuffer(2,t.sampleRate*2,t.sampleRate);for(let e=0;e<2;e++){let t=y.getChannelData(e);for(let e=0,n=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*(.75-.6*r),t[e]=n*(1-r)**3.2*(e<900?e/900:1)}}o=t.createConvolver(),o.buffer=y;let b=g();b.gain.value=.42,o.connect(b),s=t.createDelay(1),s.delayTime.value=60/106*.75;let x=t.createGain();x.gain.value=.36,s.connect(x).connect(s),s.connect(i);let S=(e,n,r,i=.7)=>{let o=t.createBufferSource(),s=t.createBiquadFilter(),c=t.createGain();return o.buffer=e,o.loop=!0,s.type=n,s.frequency.value=r,s.Q.value=i,c.gain.value=0,o.connect(s).connect(c).connect(a),o.start(0,Math.random()),[c.gain,s.frequency]};[u,d]=S(c,`bandpass`,480,.55),[f]=S(l,`lowpass`,210),[p,m]=S(c,`highpass`,2600),[h]=S(l,`bandpass`,74,5),E(),t.resume()}function E(){if(!t)return;let o=t.currentTime;n.master.gain.setTargetAtTime(g?.85:0,o,.03),r.gain.setTargetAtTime(e.effects,o,.03),a.gain.setTargetAtTime(e.effects*.8,o,.03),i.gain.setTargetAtTime(e.music*.62,o,.03)}function D(e,n,i){let a=t.createGain();if(a.gain.value=e,n){let e=t.createStereoPanner();e.pan.value=n,a.connect(e).connect(r),i&&e.connect(o)}else a.connect(r),i&&a.connect(o);return a}function O(e,{type:n=`sine`,from:r,to:i=r,time:a,gain:o=.3,attack:s=.002,delay:c=0,bend:l=a,ring:u=0}){let d=t.createOscillator(),f=t.createGain(),p=t.currentTime+c;if(d.type=n,d.frequency.setValueAtTime(r,p),d.frequency.exponentialRampToValueAtTime(Math.max(12,i),p+l),u){let e=t.createOscillator(),n=t.createGain();e.frequency.value=r*1.414,n.gain.setValueAtTime(r*u,p),n.gain.exponentialRampToValueAtTime(1,p+a),e.connect(n).connect(d.frequency),e.start(p),e.stop(p+a)}f.gain.setValueAtTime(1e-4,p),f.gain.exponentialRampToValueAtTime(o,p+s),f.gain.exponentialRampToValueAtTime(1e-4,p+a),d.connect(f).connect(e),d.start(p),d.stop(p+a+.02)}function k(e,{type:n=`bandpass`,from:r,to:i=r,time:a,gain:o=.3,q:s=1,attack:l=.003,delay:u=0,buffer:d=c}){let f=t.createBufferSource(),p=t.createBiquadFilter(),m=t.createGain(),h=t.currentTime+u;f.buffer=d,f.loop=!0,p.type=n,p.Q.value=s,p.frequency.setValueAtTime(r,h),p.frequency.exponentialRampToValueAtTime(i,h+a),m.gain.setValueAtTime(1e-4,h),m.gain.exponentialRampToValueAtTime(o,h+l),m.gain.exponentialRampToValueAtTime(1e-4,h+a),f.connect(p).connect(m).connect(e),f.start(h,Math.random()*1.5),f.stop(h+a+.02)}let A=(e=.08)=>1+(Math.random()-.5)*2*e,j={catch(e){k(e,{from:900,to:6200,time:.13,gain:.34,q:2.4}),O(e,{type:`triangle`,from:1900*A(),to:3100,time:.24,gain:.07,ring:.7}),O(e,{from:190,to:62,time:.13,gain:.34})},leap(e){k(e,{from:320,to:1500,time:.24,gain:.2,q:.8,attack:.03}),O(e,{from:150,to:320,time:.12,gain:.14})},perfect(e){k(e,{from:400,to:3400,time:.42,gain:.26,q:.9,attack:.05});for(let[t,n]of[74,81,86].entries())O(e,{type:`triangle`,from:Og(n),time:.5,gain:.09,delay:t*.05})},dash(e){k(e,{type:`lowpass`,from:5200,to:240,time:.28,gain:.5}),O(e,{from:210,to:44,time:.2,gain:.46})},dive:e=>k(e,{from:1800,to:500,time:.4,gain:.24,q:1.4,attack:.06}),slam(e){O(e,{from:128,to:26,time:.75,gain:.95}),k(e,{type:`lowpass`,from:2600,to:90,time:.6,gain:.75}),k(e,{from:4200,to:1500,time:.35,gain:.16,delay:.05})},fire(e){O(e,{type:`sawtooth`,from:980*A(.12),to:90,time:.075,gain:.16}),k(e,{type:`highpass`,from:2400,time:.05,gain:.17}),O(e,{from:160,to:55,time:.07,gain:.24})},blade(e){k(e,{from:5200,to:900,time:.22,gain:.32,q:1.6,attack:.02}),O(e,{type:`triangle`,from:1250*A(.1),to:860,time:.5,gain:.08,ring:1.8})},hit(e){k(e,{type:`lowpass`,from:3800,to:260,time:.11,gain:.34}),O(e,{from:210*A(),to:60,time:.1,gain:.32})},ping:e=>O(e,{type:`triangle`,from:2700*A(.2),to:2100,time:.2,gain:.1,ring:1.2}),parry(e){O(e,{type:`triangle`,from:1760,to:1700,time:.75,gain:.2,ring:2.3}),k(e,{type:`highpass`,from:5e3,time:.08,gain:.3})},down(e){k(e,{type:`lowpass`,from:2400,to:120,time:.3,gain:.42}),O(e,{from:170,to:34,time:.3,gain:.5}),O(e,{type:`square`,from:520,to:110,time:.16,gain:.05})},hurt(e){O(e,{type:`sawtooth`,from:150,to:38,time:.24,gain:.34}),k(e,{from:1400,to:300,time:.16,gain:.34})},shot(e){k(e,{type:`lowpass`,from:5200*A(.2),to:300,time:.12,gain:.36}),O(e,{from:220,to:50,time:.08,gain:.24})},crack(e){k(e,{type:`highpass`,from:1700,time:.18,gain:.55}),O(e,{from:340,to:40,time:.2,gain:.5})},whiz:e=>k(e,{from:5200,to:900,time:.17,gain:.26,q:5,attack:.04}),charge:e=>O(e,{type:`sawtooth`,from:170,to:1250,time:.62,gain:.085,attack:.1}),sense(e){for(let t of[62,69,74])O(e,{from:Og(t),to:Og(t)*.985,time:1,gain:.12,attack:.02});k(e,{from:6e3,to:300,time:.7,gain:.16,q:.6})},missile:e=>k(e,{from:500,to:2600,time:.9,gain:.42,q:.7,attack:.05}),beam(e){O(e,{type:`sawtooth`,from:92,to:88,time:2,gain:.3,attack:.05}),O(e,{type:`sawtooth`,from:187,to:178,time:2,gain:.15,attack:.05}),k(e,{from:2400,to:1800,time:2,gain:.2})},boom(e){O(e,{from:105,to:20,time:1.2,gain:.95}),k(e,{type:`lowpass`,from:3600,to:70,time:1.3,gain:.85,buffer:l}),k(e,{type:`lowpass`,from:6e3,to:200,time:.35,gain:.5})},thunder(e){k(e,{type:`lowpass`,from:420,to:45,time:3.6,gain:1.4,buffer:l,attack:.09,delay:.35}),k(e,{type:`lowpass`,from:2400,to:160,time:.5,gain:.3,delay:.3})},splash(e){k(e,{type:`lowpass`,from:3e3,to:420,time:.5,gain:.44,attack:.02}),k(e,{from:5200,to:2400,time:.7,gain:.12,delay:.08})},land(e){O(e,{from:118,to:34,time:.2,gain:.62}),k(e,{type:`lowpass`,from:1500,to:160,time:.18,gain:.34})},step(e){k(e,{type:`lowpass`,from:1100*A(.25),to:260,time:.06,gain:.17}),O(e,{from:105*A(.15),to:58,time:.05,gain:.13})},gate:e=>[79,86].forEach((t,n)=>O(e,{type:`triangle`,from:Og(t),time:.38,gain:.16,delay:n*.07})),core(e){for(let[t,n]of[74,78,81,86,90].entries())O(e,{type:`triangle`,from:Og(n),time:.7,gain:.11,delay:t*.055});k(e,{type:`highpass`,from:5e3,time:.4,gain:.05,attack:.1})},chapter(e){for(let t of[38,50,57,62,65])O(e,{type:`sawtooth`,from:Og(t),time:2.4,gain:.055,attack:.03});O(e,{from:74,to:32,time:1.3,gain:.7}),k(e,{from:300,to:5200,time:1.1,gain:.12,attack:.5,q:.6})},alarm:e=>[0,.42,.84].forEach(t=>O(e,{type:`square`,from:466,to:440,time:.3,gain:.1,delay:t})),radio(e){k(e,{from:2300,time:.07,gain:.12,q:3}),O(e,{type:`square`,from:1180,time:.05,gain:.03,delay:.05})},arrival:e=>O(e,{from:988,time:.55,gain:.2}),click:e=>O(e,{type:`triangle`,from:560,to:820,time:.08,gain:.2}),deny:e=>O(e,{type:`square`,from:190,to:130,time:.11,gain:.05})},M=new Set([`slam`,`boom`,`crack`,`shot`,`parry`,`down`,`perfect`,`blade`,`thunder`,`chapter`,`alarm`,`core`,`fire`,`missile`]);function N(e,n=1,r=0){!t||!g||n<.02||!j[e]||j[e](D(Math.min(1.3,n),r,M.has(e)))}let P=[[38,[57,60,65,69]],[34,[58,62,65,69]],[31,[58,62,67,70]],[33,[57,61,64,67]],[38,[57,62,65,72]],[41,[57,60,65,69]],[36,[55,60,64,67]],[33,[57,61,64,70]]],F=[77,0,0,76,0,74,0,0,72,0,74,0,0,0,69,0,0,0,70,0,0,72,0,74,0,0,0,76,0,73,0,0];function I(e,n,{type:r=`sawtooth`,time:a,gain:c,cut:l,end:u=l,attack:d=.004,detune:f=0,q:p=1,wet:m=0}){let h=t.createOscillator(),g=t.createBiquadFilter(),_=t.createGain();h.type=r,h.frequency.value=Og(e),h.detune.value=f,g.type=`lowpass`,g.Q.value=p,g.frequency.setValueAtTime(l,n),g.frequency.exponentialRampToValueAtTime(u,n+a),_.gain.setValueAtTime(1e-4,n),_.gain.exponentialRampToValueAtTime(c,n+d),_.gain.exponentialRampToValueAtTime(1e-4,n+a),h.connect(g).connect(_).connect(i),m&&_.connect(m===2?s:o),h.start(n),h.stop(n+a+.05)}function L(e,n,r){let a=t.createGain();if(a.connect(i),e===`kick`){let e=t.createOscillator();e.frequency.setValueAtTime(155,n),e.frequency.exponentialRampToValueAtTime(43,n+.11),a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.3),e.connect(a),e.start(n),e.stop(n+.32);return}let s=t.createBufferSource(),l=t.createBiquadFilter();s.buffer=c,l.type=e===`hat`?`highpass`:`bandpass`,l.frequency.value=e===`hat`?8200:1900,l.Q.value=.6;let u=e===`hat`?.045:.2;a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(1e-4,n+u),s.connect(l).connect(a),e===`snare`&&a.connect(o),s.start(n,Math.random()),s.stop(n+u+.02)}function R(){let e=60/106/4;for(v<t.currentTime-.3&&(v=t.currentTime+.05);v<t.currentTime+.16;){let t=v,n=_%16,r=Math.floor(_/16),[i,a]=P[Math.floor(r/2)%P.length],o=420+y*1500+b*700-x*90;if(n===0&&r%2==0)for(let n of a)for(let r of[-9,8])I(n-12*(n>66),t,{time:e*33,gain:.021,cut:o*.6,end:o,attack:e*6,detune:r,wet:1});y>.16&&(n%2==0||b>.5&&n%4==3)&&I(i+(n===6||n===14?12:0),t,{time:e*1.7,gain:.13+.05*b,cut:260+1300*y+500*b,end:110,q:5}),(y>.32||!b&&n%4==2)&&I(a[(_*3+r)%a.length]+(n%8>3?12:0),t,{type:`square`,time:e*1.3,gain:.014+.018*y,cut:900+2600*y,end:500,wet:2}),(y>.45||b>.3)&&((b>.5?n%4==0||b>.9&&n%4==3:n===0||n===7||n===10)&&L(`kick`,t,.5),(n===4||n===12)&&L(`snare`,t,.21+.06*b),(n%2==0||b>.5)&&L(`hat`,t,(n%4==2?.085:.04)*(.6+y*.5)));let s=F[_%32];s&&(b>.5||y>.75)&&Math.floor(r/4)%2&&I(s,t,{time:e*3.6,gain:.034,cut:2300,end:800,detune:6,wet:2}),_++,v+=e}}function ee({speed:n,height:r,combat:a,night:o,storm:s,slow:c,inside:l,run:_}){if(!t)return;let v=t.currentTime;w=!0,y+=(Math.max(.12,Math.min(1,n/36),a*.85)-y)*.012,b+=(a-b)*.03,x=o,u.setTargetAtTime(Math.min(.62,n**2*34e-5),v,.09),d.setTargetAtTime(300+n*24,v,.12),f.setTargetAtTime(.34*Math.exp(-Math.max(0,r)/80)+.07,v,.4),p.setTargetAtTime((l?.008:.024)+.05*s,v,.3),m.setTargetAtTime(l?900:2600,v,.3),h.setTargetAtTime(.09+.16*o,v,1),C+=((c?.28:1)-C)*.16,i.gain.setTargetAtTime(e.music*.62*C,v,.05),_>3?(S+=_*.0167,S>2.7&&(S=0,N(`step`,.7))):S=2,g&&R()}return{init:T,sound:N,mix:ee,levels:E,idle(){if(!t)return;let e=t.currentTime;for(let t of[u,p,f])t.setTargetAtTime(t===f?.12:0,e,.2);y+=(.1-y)*.02,b+=(0-b)*.05,g&&w&&R()},hush(){if(t)for(let e of[u,p,h])e.setTargetAtTime(0,t.currentTime,.1)},toggle(){return g=!g,T(),E(),N(`click`),g},get context(){return t}}}var Og,kg=t((()=>{Og=e=>440*2**((e-69)/12)}));function Ag(){let e=jg(`markers`).getContext(`2d`),t=jg(`hud`),n=(e,n=``)=>{let r=document.createElement(`div`);return r.id=e,r.innerHTML=n,t.append(r),r},r=n(`card`,`<small></small><h3></h3><p></p>`),i=n(`radio`,`<b></b><span></span>`),a=n(`flow`,`<div class="rank"><b>D</b><i></i></div><div class="sum"><strong>0</strong><em></em></div><ul></ul>`),o=n(`chief`,`<small></small><div><i></i></div><span></span>`),s=document.createElement(`span`);s.id=`dash`,jg(`line`).after(s),jg(`mission`).insertAdjacentHTML(`beforebegin`,`<span id="chapter"></span><br>`),jg(`tips`).innerHTML=`Hold <kbd>RMB</kbd> to swing, let go on the way up &nbsp; · &nbsp; <kbd>F</kbd> zip to a ledge &nbsp; · &nbsp; <kbd>Q</kbd> dash &nbsp; · &nbsp; <kbd>E</kbd> sword`;let c=jg(`tips`).innerHTML,l=[],u={},d=0,f=0,p=0,m=(e,t)=>{u[e.id]!==t&&(e.textContent=u[e.id]=t)};function h(t,n,r,i,{tone:a,size:o=7,label:s,edge:c=!0,near:l=!1}){let u=n.clone().project(t);u.z>1&&(u.x*=-1,u.y*=-1);let d=u.z>1||Math.abs(u.x)>.93||Math.abs(u.y)>.8;if(d&&!c)return null;let f=Q((u.x+1)*r/2,42,r-42),p=Q((1-u.y)*i/2,124,i-148);if(e.save(),e.translate(f,p),e.strokeStyle=a,e.lineWidth=2,e.beginPath(),d?(e.save(),e.rotate(Math.atan2(-u.y,u.x)),e.moveTo(-4,-8),e.lineTo(6,0),e.lineTo(-4,8),e.restore()):(e.moveTo(0,-o),e.lineTo(o,0),e.lineTo(0,o),e.lineTo(-o,0),e.closePath()),e.stroke(),s&&!(l&&d)){let t=e.measureText(s).width/2+9,n=Q(f,t+10,r-t-10)-f;e.fillStyle=`#0a0b1cc4`,e.fillRect(n-t,13,t*2,19),e.fillStyle=`#fafaff`,e.fillText(s,n,27)}return e.restore(),d?null:[f,p]}function g(t,n,r,i){let a=t/2,o=Math.min(230,t*.19);e.save();let s=e.createLinearGradient(a-o*1.25,0,a+o*1.25,0);s.addColorStop(0,`#090b1e00`),s.addColorStop(.5,`#090b1e9c`),s.addColorStop(1,`#090b1e00`),e.fillStyle=s,e.fillRect(a-o*1.25,24,o*2.5,34),e.lineWidth=1.5;let c=e=>Math.atan2(Math.sin(e-n),Math.cos(e-n));for(let t=0;t<24;t++){let n=c(t/24*Mg);if(Math.abs(n)>1.15)continue;let r=a+n/1.15*o,i=1-(Math.abs(n)/1.15)**2;e.globalAlpha=i,t%6==0?(e.fillStyle=`#ffffff`,e.font=`700 14px "Space Grotesk"`,e.fillText(`NESW`[t/6],r,45)):(e.strokeStyle=`#d7e0ff`,e.beginPath(),e.moveTo(r,40-(t%3?3:6)),e.lineTo(r,40+(t%3?3:6)),e.stroke())}for(let t of r){let n=Q(c(Math.atan2(t.p.x-i.p.x,-(t.p.z-i.p.z))),-1.15,1.15);e.globalAlpha=1,e.fillStyle=t.tone;let r=a+n/1.15*o;e.beginPath(),e.moveTo(r-5,55),e.lineTo(r+5,55),e.lineTo(r,49),e.fill()}e.restore()}function _({camera:t,a:n,result:i,preview:c,ledge:_,hook:y,marks:b,threats:x,style:S,bar:C,speed:w,dt:T,state:E}){let D=innerWidth,O=innerHeight,k=Math.min(2,devicePixelRatio||1),{canvas:A}=e;(A.width!==Math.round(D*k)||A.height!==Math.round(O*k))&&(A.width=Math.round(D*k),A.height=Math.round(O*k)),e.setTransform(k,0,0,k,0,0),e.clearRect(0,0,D,O),e.font=`500 12px "IBM Plex Mono"`,e.textAlign=`center`,e.shadowBlur=5,e.shadowColor=`#130929`;let j=v.view.yaw;g(D,j,b,n),c&&h(t,c.point,D,O,{tone:`#80fbff`,size:5});for(let e of b){let r=e.p.distanceTo(n.p);(r>24||e.near)&&h(t,e.p,D,O,{tone:e.tone,size:9,label:(e.label?e.label+`  `:``)+Math.round(r)+` m`,near:e.near,edge:e.edge??!0})}for(let r of i.foes){if(r.hp<=0||r.type===`core`||r.point.distanceTo(n.p)>46)continue;let i=h(t,r.point.clone().add(new G(0,1.45*(r.rules.scale??1),0)),D,O,{tone:r.flash?`#ffffff`:`#ff4e54`,size:4,edge:!1});if(!i)continue;let a=r.type===`heavy`?52:30;e.fillStyle=`#0a0b1cb0`,e.fillRect(i[0]-a/2,i[1]-15,a,4),e.fillStyle=r.guard?`#ffd27a`:`#ff5a64`,e.fillRect(i[0]-a/2,i[1]-15,a*Q(r.hp/r.max,0,1),4)}let M=y?.point??_?.lip;if(M){let n=M.clone().project(t);if(n.z<1&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95){let t=(n.x+1)*D/2,r=(1-n.y)*O/2;e.save(),e.translate(t,r),e.strokeStyle=y?`#ff5a64`:`#ffffffd0`,e.lineWidth=1.6;for(let t of[0,1,2,3])e.rotate(Math.PI/2),e.beginPath(),e.moveTo(8,12),e.lineTo(12,12),e.lineTo(12,8),e.stroke();e.fillStyle=`#ffffff`,e.font=`700 12px "IBM Plex Mono"`,e.fillText(`F`,0,4.5),e.restore()}}for(let{point:t,urgency:r}of x){let i=t.clone().sub(n.p),a=Math.atan2(i.x,-i.z)-j-Math.PI/2;e.strokeStyle=r>.72?`#ffffff`:`#ffb34d`,e.globalAlpha=.35+.65*r,e.lineWidth=2+3*r,e.beginPath(),e.arc(D/2,O/2,74-r*18,a-.26,a+.26),e.stroke()}for(let t of l){t.life-=T,e.strokeStyle=`#ff2a40`,e.globalAlpha=Math.max(0,t.life),e.lineWidth=7,e.beginPath();let n=t.angle-j-Math.PI/2;e.arc(D/2,O/2,128,n-.4,n+.4),e.stroke()}for(;l.length&&l[0].life<=0;)l.shift();e.globalAlpha=1,jg(`reticle`).classList.toggle(`on`,!!i.target),m(jg(`hp`),Math.ceil(n.hp)),jg(`bar`).style.width=n.hp+`%`,jg(`bar`).classList.toggle(`low`,n.hp<35),m(jg(`speed`),Math.round(w*3.6)),m(jg(`line`),E);let N=n.ground?n.spare:n.dashes,P=`DASH `+`●`.repeat(Math.max(0,N))+`○`.repeat(Math.max(0,n.spare-N));s.textContent!==P&&(s.textContent=P),jg(`damage`).style.opacity=Math.max(n.hit*2.1,n.hp<35?.22+.16*Math.sin(performance.now()/190):0),a.classList.toggle(`live`,S.heat>0||S.idle>0);let[F,I]=[a.firstChild,a.children[1]];u.rank!==S.rank&&(F.firstChild.textContent=u.rank=S.rank,F.className=`rank r`+S.rank),F.lastChild.style.transform=`scaleX(`+S.progress.toFixed(3)+`)`,u.score!==S.score&&(I.firstChild.textContent=(u.score=S.score).toLocaleString(`en-US`));let L=S.mult>1?`×`+S.mult:``;u.chain!==L&&(I.lastChild.textContent=u.chain=L),o.classList.toggle(`live`,!!C),C&&(o.children[0].textContent=C.name,o.children[1].firstChild.style.width=C.health*100+`%`,o.children[2].textContent=C.note),p+=T,p>14&&jg(`tips`).textContent&&(jg(`tips`).textContent=``),f>0&&(f-=T)<=0&&(jg(`notice`).textContent=``),d>0&&(d-=T)<=0&&r.classList.remove(`live`)}let v={view:{yaw:0,pitch:0},draw:_,notify(e){jg(`notice`).textContent=e,f=2.4},award(e,t){let n=document.createElement(`li`);n.innerHTML=`<span></span><b></b>`,n.firstChild.textContent=e,n.lastChild.textContent=`+`+t;let r=a.lastChild;for(r.prepend(n);r.children.length>4;)r.lastChild.remove();setTimeout(()=>n.remove(),2600)},wound(e){l.push({angle:Math.atan2(-e.x,e.z),life:1})},card(e,t,n){r.children[0].textContent=e,r.children[1].textContent=t,r.children[2].textContent=n,r.classList.remove(`live`),r.offsetWidth,r.classList.add(`live`),d=4.6},radio(e){i.classList.toggle(`live`,!!e),e&&(i.dataset.who=e.who,i.firstChild.textContent=e.who,i.lastChild.textContent=e.text)},objective(e,t){let n=e+`
`+t;u.objective!==n&&(u.objective=n,jg(`mission`).textContent=t,jg(`chapter`).textContent=e)},reset(){jg(`notice`).textContent=``,jg(`tips`).innerHTML=c,a.lastChild.replaceChildren(),l.length=0,p=0,v.radio(null),r.classList.remove(`live`);for(let e of Object.keys(u))delete u[e]}};return v}var jg,Mg,Ng=t((()=>{Z(),sm(),jg=e=>document.getElementById(e),Mg=Math.PI*2}));function Pg(e,t,n,r,i,a,o=()=>{}){let s=[],c=[],l={},u=new Va(1,1,1,6),d=Lg.map(e=>new Oi({color:new J(e).multiplyScalar(2.4)})),f=new Oi({color:0xff2030,transparent:!0,opacity:.6,depthWrite:!1});function p(t,n,{enemy:r=!1,speed:i=36,damage:a=7,owner:o=null,size:s=1,returned:l=!1}={}){let f=c.find(e=>e.life<=0);if(!f){let t=new Y(u,d[0]);t.frustumCulled=!1,e.add(t),f={mesh:t},c.push(f)}f.mesh.visible=!0,f.mesh.material=l?d[2]:d[+r],f.life=r||l?120/i:.083,Object.assign(f,{enemy:r,speed:i,damage:a,owner:o,size:s,returned:l,passed:!1}),f.dir=n.clone().sub(t).normalize(),f.p=t.clone(),!r&&!l?vg(f.mesh,t,n,.028):vg(f.mesh,t,t.clone().add(f.dir),.084)}function m(e,n){let r=t.gear,i=e.j;if(!r||!i)return;let a=(e,t,n,i,a,o=1,s=0,c=0)=>{if(!t||!r[e])return null;let l=r[e]();return l.position.set(n,i,a),l.rotation.set(s,c,0),l.scale.setScalar(o),t.add(l),l};if(n===`heavy`){e.shield=a(`Shield`,i.aim,-.2,-.42,-.6,.92),a(`Minigun`,i.aim,.2,-.06,-.2,1.05),a(`Pack`,i.body,0,.36,.24);for(let e of[-1,1])a(`Pauldron`,i.body,e*.27,.5,0,1,0,e<0?Math.PI:0)}n===`sniper`&&a(`Longrifle`,i.aim,.11,.02,-.3,1.1),n===`lancer`&&(a(`Baton`,i.aim,.16,-.02,-.42,1,-1.05),a(`Pack`,i.body,0,.38,.2,.62))}function h(n){let r=l[n]??=[];if(r.length)return r.pop();let i;return n===`drone`&&t.drone?i=t.drone():n===`core`?i=t.core?.()??new sr:(i=t.actor(`merc`,zg[n]??zg.rifle),m(i,n)),e.add(i),i}let g=new Y(u,f);g.visible=!1,e.add(g);let _=null,v,y,b=0,x=-9,S=0;function C(e){let t=null;for(let r of n)r.velocity||Math.abs(r.hi[1]-(e.y-1))>.6||Gp(r,e,0).depth>0&&(!t||r.w*r.d>t.w*t.d)&&(t=r);if(!t)return{x:e.x,z:e.z,half:9,depth:9};let r=t.r||t.turn!==void 0?.62:1;return{x:t.x,z:t.z,half:Math.max(.6,t.w/2*r-1),depth:Math.max(.6,t.d/2*r-1)}}function w(e,t,n,r,{team:i=3,i:a=s.length,area:o,hidden:c=!1,hp:l,follow:u}={}){let d=Rg[e],f=h(e),p=new Fg(t,n+(d.flying||d.fixed?0:1),r),m={type:e,rules:d,obj:f,home:p,team:i,i:a,follow:u,area:o??(d.flying||d.fixed?null:C(p)),point:p.clone(),v:new Fg,hp:l??d.hp,cool:.9+a%4*.37,flash:0,alert:0,stagger:0,windup:0,burst:0,down:0,spin:new Fg,guard:e===`heavy`,aim:new Fg};return m.max=m.hp,f.visible=!c,f.scale?.setScalar(d.scale??1),f.rotation.set(0,0,0),f.shield&&(f.shield.visible=!0),f.position.copy(m.point),!d.flying&&!d.fixed&&f.position.y--,s.push(m),m}function T(e){e.obj.visible=!1;let t=s.indexOf(e);t>=0&&s.splice(t,1),e.type===`core`&&e.follow||(l[e.type]??=[]).push(e.obj)}function E(){for(let e of[...s])T(e);for(let e of c)e.life=0,e.mesh.visible=!1;g.visible=!1,_=null}function D(e=!0){if(E(),b=0,x=-9,v=e?[4,4,4]:[0,0,0],y=!e,!e)return;let t=[[`rifle`,`rifle`,`rifle`,`lancer`],[`rifle`,`lancer`,`rifle`,`drone`],[`rifle`,`sniper`,`heavy`,`rifle`]];for(let[e,n]of Ig.entries())t[e].forEach((t,r)=>w(t,n[0]+(r-1.5)*3,n[1]+(t===`drone`?6:0),n[2]+(r%2?1.5:-1.5),{team:e,i:r,area:{x:n[0],z:n[2],half:[8.3,6,10][e],depth:[2.65,6,10][e]}}))}function O(e,t,n=1){e.down=.001,e.v.copy(t),e.spin.set((Math.random()-.4)*9*n,(Math.random()-.5)*7,(Math.random()-.5)*6*n)}function k(e,t,n=new Fg,s=`dust`){if(e.hp<=0)return!1;if(e.guard&&s===`dust`){let t=new Fg(-Math.sin(e.obj.rotation.y),0,-Math.cos(e.obj.rotation.y));if(n.lengthSq()&&t.dot(n.clone().normalize())<-.3)return r.burst(e.point.clone().addScaledVector(t,.8),0xffe0a0,7,5,.18),i(`ping`),!1}return e.hp-=t,e.flash=.14,e.alert=4,s!==`dust`&&!e.rules.fixed&&(e.stagger=Math.max(e.stagger,e.type===`heavy`?.35:.7),e.windup=e.burst=0,e.v.add(n)),r.burst(e.point,0xff8438,s===`dust`?12:26,7,.28),o(`hit`,{e,n:t,how:s}),e.hp>0?!1:(e.hp=0,e.type===`core`?(r.burst(e.point,0xff5a4a,90,16,.8),e.obj.visible=!1,e.down=3):O(e,n.lengthSq()>4?n.clone().setY(Math.max(3.5,n.y)):new Fg(0,4,0)),e.type===`drone`&&r.burst(e.point,8380671,40,9,.5),e.team<3&&(v[e.team]--,v[e.team]||(v.some(Boolean)?a(`Team 0`+(e.team+1)+` eliminated`):y=!0)),i(`down`),o(`kill`,{e,how:s}),!0)}function A(e,t=8.5,n=7){let r=0;for(let i of[...s]){if(i.hp<=0)continue;let a=i.point.clone().sub(e),o=a.length();o>t||Math.abs(a.y)>4||(i.guard&&j(i),k(i,n*(1-o/(t*1.7)),a.setY(0).normalize().multiplyScalar(6).setY(9),`slam`),r++)}return r}function j(e){e.guard&&(e.guard=!1,e.stagger=1.8,e.obj.shield&&(e.obj.shield.visible=!1),r.burst(e.point,0xc8c090,40,9,.6),o(`disarm`,{e}))}function M(e,t){if(t.hp<=0)return;let n=t.point.clone().sub(e.zip?.from??e.p).setY(0).normalize();e.blade=.34,e.swing=2,x=S,b=2,i(`blade`),t.guard&&j(t),k(t,t.type===`core`?6:5,n.multiplyScalar(9).setY(8.5),`strike`)}function N(e,t,n,a){return e.evade>0?(e.evade>.1&&o(`dodge`,{source:a}),!1):!e.zip&&(e.hp=Math.max(0,e.hp-t),e.hit=.32,e.grace=5,e.v.addScaledVector(n,2+t*.16),r.burst(e.p,0xff4830,27,9,.28),i(`hurt`),o(`hurt`,{damage:t,dir:n}),!0)}let P=(e,t,n)=>{let r=Math.atan2(-t.x,-t.z),i=Math.atan2(Math.sin(r-e.obj.rotation.y),Math.cos(r-e.obj.rotation.y));e.obj.rotation.y+=e.type===`heavy`?Q(i,-1.5*n,1.5*n):i};function F(e){let t=qp(n,e,new Fg(0,-1,0),60);return t?t.point.y:0}function I(e,t){if(e.down+=t,e.type===`core`){e.down>3.2&&T(e);return}e.v.y-=24*t,e.point.addScaledVector(e.v,t);let n=F(e.point.clone().setY(e.point.y+.6)),i=e.type===`drone`?.2:.42;if(e.point.y<n+i){e.point.y=n+i,e.v.y<-6&&r.burst(e.point,0x9a938c,10,3,.4),e.v.set(e.v.x*.55,Math.max(0,-e.v.y*.24),e.v.z*.55),e.spin.multiplyScalar(.42);let a=Math.round((e.obj.rotation.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.obj.rotation.x=U.damp(e.obj.rotation.x,a,9,t),e.obj.rotation.z=U.damp(e.obj.rotation.z,0,7,t)}else e.obj.rotation.x+=e.spin.x*t,e.obj.rotation.z+=e.spin.z*t;e.obj.rotation.y+=e.spin.y*t*.4;let a=e.type===`drone`?0:.95;if(e.obj.position.copy(e.point).sub(new Fg(0,a,0).applyQuaternion(e.obj.quaternion)),e.obj.j&&Bm(e.obj,S*14+e.i,Q(e.v.length()*.05,.02,.5)),e.down>2.1){let t=Q((e.down-2.1)/.5,0,1);Math.random()<.7&&r.burst(e.point,0xd2503c,5,2.2,.7),e.obj.scale?.setScalar((e.rules.scale??1)*(1-t*.98)),t===1&&T(e)}}function L(e,t,a,c,l,u){let{rules:d}=e,f=t.p.clone().sub(e.point),m=f.length();if(e.flash=Math.max(0,e.flash-a),d.fixed){e.follow&&e.point.copy(e.follow()),e.obj.position?.copy(e.point),e.obj.scale?.setScalar(1+.5*e.flash+.05*Math.sin(c*5+e.i));return}let h=e.stagger>0;e.stagger=Math.max(0,e.stagger-a),e.cool-=a;let _=m<d.sight&&!qp(n,e.point,f.clone().normalize(),m-.05);e.alert=_?3:Math.max(0,e.alert-a);let v=_&&!h&&t.hp>0;if(d.flying){let r=c*.5+e.i*1.57,i=(e.alert?t.p.clone().add(new Fg(Math.cos(r)*12,4.5+Math.sin(c*1.3+e.i)*1.6,Math.sin(r)*12)):e.home.clone().add(new Fg(Math.sin(c*.5+e.i)*4,Math.sin(c+e.i),Math.cos(c*.4+e.i)*4))).sub(e.point).clampLength(0,d.pace);e.v.lerp(i,1-Math.exp(-a*(h?.6:2.4)));let o=e.v.length()*a;o>1e-4&&qp(n,e.point,e.v.clone().normalize(),o+.7)&&e.v.multiplyScalar(-.4).add(new Fg(0,2,0)),e.point.addScaledVector(e.v,a),e.obj.position.copy(e.point),P(e,f,a),e.obj.rotation.x=Q(-e.v.dot(f.clone().normalize())*.03,-.35,.35)+e.flash*1.6,e.obj.spin?.(a)}else{let{area:n}=e,r=e.home.clone();e.type===`lancer`&&e.alert&&Math.abs(f.y)<4?r.copy(t.p):e.alert&&e.type!==`sniper`?(r.lerp(t.p,.77),r.x+=Math.sin(c*1.2+e.i)*2+(e.i%4-1.5)*2.1,r.z+=Math.cos(c+e.i)*1.2):r.x+=Math.sin(c*.86+e.i)*1.65,r.set(Q(r.x,n.x-n.half,n.x+n.half),e.home.y,Q(r.z,n.z-n.depth,n.z+n.depth));for(let t of s){if(t===e||t.hp<=0||t.rules.flying||t.rules.fixed)continue;let n=e.point.clone().sub(t.point).setY(0);n.lengthSq()<2.9&&r.addScaledVector(n.lengthSq()<.01?n.set(e.i%2?1:-1,0,.3):n.normalize(),2.4)}let i=r.sub(e.point).setY(0),l=i.length();e.type===`lancer`&&m<2.1&&i.setScalar(0);let u=h||e.windup>0?0:e.alert?d.pace:1.4;i.clampLength(0,u*a),e.v.y-=24*a,e.point.add(i).addScaledVector(e.v,a),e.v.x*=Math.exp(-a*3.4),e.v.z*=Math.exp(-a*3.4);let p=e.v.lengthSq()>.6||e.air?F(e.point.clone().setY(e.point.y+.3)):e.home.y-1;if(e.air=e.point.y>p+1.02,e.air||(e.point.y=p+1,e.v.y=Math.max(0,e.v.y)),e.point.y<e.home.y-9){o(`ringout`,{e}),k(e,99,e.v.clone(),`fall`);return}e.obj.position.copy(e.point),--e.obj.position.y,h||P(e,f,a),e.obj.rotation.x=U.damp(e.obj.rotation.x,h?.42:e.flash*1.8,14,a),Bm(e.obj,c*(e.type===`lancer`?13:9)+e.i,Math.min(e.type===`lancer`?.95:.6,i.length()/(a||1)*.32)),e.obj.j?.aim&&(e.obj.j.aim.rotation.x=Q(Math.atan2(f.y-.42,Math.hypot(f.x,f.z)),-.58,.64)),l>.1&&(e.gap=l)}let y=()=>e.obj.j?.muzzle?.getWorldPosition(new Fg)??e.point.clone().add(new Fg(0,d.flying?-.3:.35,0)),b=(n,r)=>{let i=t.p.clone().addScaledVector(t.v,Math.min(.42,m/n)*.8);return i.x+=Math.sin(3*c+e.i)*r,i.y+=Math.cos(1.5*c+e.i)*r,i},x=(t,n)=>{let a=y();p(a,t,{enemy:!0,owner:e,damage:d.damage,...n}),r.burst(a,0xffbe23,9,4,.22),i(`shot`,e.point)};if(e.windup>0){if(e.windup-=a,u.push({point:e.point,urgency:Q(1-e.windup,.2,1)}),!v&&e.type!==`sniper`&&(e.windup=0),e.type===`sniper`){e.windup>.28&&e.aim.lerp(b(150,0),1-Math.exp(-a*7)),g.visible=!0;let t=y(),r=e.aim.clone().sub(t),i=qp(n,t,r.clone().normalize(),130);vg(g,t,t.clone().addScaledVector(r.normalize(),i?.dist??130),e.windup>.28?.012:.035)}e.windup<=0&&(e.type===`lancer`&&m<3.5&&N(t,d.damage,f.clone().normalize(),e),e.type===`lancer`&&r.burst(e.point.clone().addScaledVector(f.normalize(),1.2),8379647,24,7,.25),e.type===`heavy`&&(e.burst=16),e.type===`sniper`&&(x(e.aim.clone(),{speed:150,size:1.7}),i(`crack`,e.point)),e.cool=d.rest+.13*(e.i%4))}else e.burst>0?(e.tick=(e.tick??0)-a,e.tick<=0&&(e.burst--,e.tick=e.type===`heavy`?.085:.12,v&&x(b(e.type===`heavy`?46:40,e.type===`heavy`?.9:.45),{speed:e.type===`heavy`?46:40,damage:e.type===`heavy`?4:5}),e.burst||(e.cool=d.rest+.13*(e.i%4)))):v&&e.cool<=0&&(e.type===`lancer`?m<3&&(e.windup=.52,i(`charge`,e.point)):e.type===`heavy`?(e.windup=.85,i(`charge`,e.point)):e.type===`sniper`?(e.windup=1.5,e.aim.copy(t.p)):e.type===`drone`?(x(b(26,.3),{speed:26,size:1.8}),e.cool=d.rest+.2*(e.i%4)):e.burst=3)}function R(e,t,a,l,u,d){S=d;let f=l.getWorldDirection(new Fg),m=l.position,h=[],C=.078;_=null,g.visible=!1;for(let t of[...s]){if(t.down){I(t,u);continue}if(L(t,e,u,d,m,h),t.hp<=0)continue;let r=t.point.clone().sub(m),i=r.length(),a=r.dot(f),o=(r.addScaledVector(f,-a).length()-.61)/Math.max(1,i);a>0&&i<120&&o<C&&!qp(n,m,t.point.clone().sub(m).normalize(),i-(t.rules.fixed?1.4:.05))&&(_=t,C=o)}if(t.blade&&!e.blade&&!e.zip){e.rope&&e.hand===1&&(e.rope=null,e.delay=.38),b=d-x<.85?(b+1)%3:0,x=d,e.swing=b,e.blade=b===2?.4:.3,e.fire=0,i(`blade`);let r=tm(t.yaw),a=null,c=8;for(let t of s){if(t.hp<=0)continue;let i=t.point.clone().sub(e.p),o=i.length(),s=o-i.normalize().dot(r)*3;o<8&&i.dot(r)>.1&&s<c&&!qp(n,e.p,i,o-.4)&&(c=s,a=t)}if(a){let t=a.point.clone().sub(e.p),n=t.length();n>2.3?e.v.copy(t.normalize().multiplyScalar(Math.min(36,(n-1.5)/.15))):e.v.multiplyScalar(.25),e.ground||(e.v.y=Math.max(e.v.y,2.4)),e.chase=.15}let l=a?5.2:3.95,u=0;for(let t of[...s]){if(t.hp<=0)continue;let i=t.point.clone().sub(e.p),o=i.length();if(o>=(t===a?Math.max(l,8):l)||i.normalize().dot(r)<=-.28||qp(n,e.p,i,o-.4))continue;let s=b===2;t.guard&&s&&j(t),k(t,s?6:3,i.setY(0).normalize().multiplyScalar(s?11:3.4).setY(s?7.5:e.ground?1.6:4.2),s?`finisher`:`blade`),u++}u&&o(`cut`,{combo:b,struck:u})}if(e.blade>0){let t=a.j.sword.localToWorld(new Fg(0,0,-1.15));if(r.burst(t,0xff3855,5,2,.15),e.blade>.12)for(let t of c){if(t.life<=0||!t.enemy||t.p.distanceTo(e.p)>2.9)continue;t.life=0;let n=t.owner?.hp>0?t.owner.point:t.p.clone().addScaledVector(t.dir,-40);p(t.p,n,{speed:90,damage:3,returned:!0,owner:t.owner}),r.burst(t.p,9433855,14,6,.24),i(`parry`),o(`parry`,{})}}if(t.fire&&!e.blade&&!e.fire&&!e.zip){e.fire=.126,e.arm=e.rope?-e.hand:-(e.arm||-1);let t=zm(a,e.arm),o=_?_.point:qp(n,m,f,124)?.point||m.clone().addScaledVector(f,124),s=o.clone().sub(t),c=s.length(),l=qp(n,t,s.normalize(),c-(_?.rules.fixed?1.4:.04)),u=l?.point||o;p(t,u),i(`fire`),r.burst(t,0xff375d,6,4,.14),_&&!l?k(_,1,s.clone().multiplyScalar(2),`dust`):r.burst(u,0xffaf64,9,5,.4)}for(let t of c)if(t.life<=0)t.mesh.visible=!1;else{if(t.life-=u,t.enemy||t.returned){let r=t.speed*u,a=qp(n,t.p,t.dir,r);if(t.enemy){let n=e.p.clone().sub(t.p),o=n.dot(t.dir),s=n.clone().addScaledVector(t.dir,-o).length();o>0&&s<1.6&&h.push({point:t.p,urgency:Q(1-o/t.speed/.6,0,1),shot:!0});let c=Q(o,0,r);n.addScaledVector(t.dir,-c);let l=n.length();l<.84&&(!a||a.dist>c)?(t.life=0,N(e,t.damage,t.dir,t.owner)):l<1.9&&o>0&&o<r&&!t.passed&&(t.passed=!0,i(`whiz`))}else for(let e of s){if(e.hp<=0)continue;let n=e.point.clone().sub(t.p);if(n.addScaledVector(t.dir,-Q(n.dot(t.dir),0,r)),n.length()<1.2){t.life=0,k(e,t.damage,t.dir.clone().multiplyScalar(5),`parry`);break}}a&&(t.life=0),t.p.addScaledVector(t.dir,r),vg(t.mesh,t.p,t.p.clone().addScaledVector(t.dir,-1.12*t.size),.068*t.size)}t.life<=0&&(t.mesh.visible=!1)}return{foes:s,target:_,teams:v,finished:y,sites:Ig,threats:h,combo:d-x<.85?b+1:0}}return{reset:D,update:R,spawn:w,clear:E,shock:A,strike:M,hit:k,tracer:p,hurt:N,foes:s,get target(){return _}}}var Fg,Ig,Lg,Rg,zg,Bg=t((()=>{Z(),sm(),Wm(),Eg(),Fg=G,new Fg(0,1,0),Ig=[[0,21,-78],[-52,0,-52],[130,34,-78]],Lg=[0xff3457,0xffc65b,7334399],Rg={rifle:{hp:6,pace:3.1,sight:59,damage:7,rest:1.9,points:100},lancer:{hp:6,pace:9.2,sight:46,damage:15,rest:1.5,points:140},heavy:{hp:22,pace:1.9,sight:52,damage:5,rest:3.2,scale:1.24,points:320},sniper:{hp:4,pace:1.2,sight:118,damage:24,rest:2.6,points:180},drone:{hp:3,pace:11,sight:70,damage:6,rest:2.1,points:90,flying:!0},core:{hp:12,pace:0,sight:0,damage:0,rest:9,points:400,fixed:!0}},zg={rifle:0xfff0d8,lancer:0x98c9ff,heavy:0xb9b28a,sniper:8155028}}));function Vg(e,t=!1,n=15){let r=e.map(e=>new G(...e)),i=[];return r.forEach((e,a)=>{let o=r[a-1]??(t&&r.at(-1)),s=r[a+1]??(t&&r[0]);if(!o||!s)return i.push(e);i.push(e.clone().add(o.clone().sub(e).clampLength(0,n)),e.clone().add(s.clone().sub(e).clampLength(0,n)))}),new Xa(i,t,`centripetal`)}function Hg(e){return Gg.map(t=>{let n=Vg(t.points),r=Math.round(n.getLength()/42),i=[];for(let t=0;t<=r;t++){let a=n.getPointAt(t/r);for(let o of[0,4,-4,8,-8,12]){let s=a.clone().setY(a.y+o);if(s.y>9&&Kg(e,s,4.6)){i.push({p:s,dir:n.getTangentAt(t/r).setY(0).normalize()});break}}}return{...t,gates:i}})}function Ug(e){let t=[],n=(n,r,i)=>{let a=new G(n,r,i);t.length<40&&Kg(e.boxes,a,.7)&&!t.some(e=>e.distanceTo(a)<24)&&t.push(a)};for(let t of e.gates)n(t.x,t.hi[1]+2.4,t.z);for(let e of[44,84,122])n(-156,e,-52);for(let t of e.forms)if(t.name===`eye`&&n(t.x,t.base+(t.top-t.base)*.73,t.z),[`saucer`,`crates`,`steps`].includes(t.name)){let e=t.plates.at(-1);n(e.x,t.top+2,e.z)}for(let[t,r]of e.passages.entries())t%3==0&&n(r.x,r.y+5.6,r.z);for(let t of e.plazas)n(t.x+5,9.5,t.z+5);for(let e of[-182,-26,78,234])n(e,6.2,104);for(let t of e.links)(t.junction||t.length>14)&&n(t.x,t.y-4.5,t.z);return t}var Wg,Gg,Kg,qg,Jg=t((()=>{Z(),sm(),Wg=()=>Vg([[0,50,-40],[0,52,-208],[104,56,-208],[104,50,-52],[208,56,-52],[208,58,104],[0,52,104],[-104,58,104],[-104,54,-104],[0,50,-104],[0,54,52],[104,58,52],[104,56,-104],[0,58,-104]],!0),Gg=[{name:`Sunset Run`,medals:[15,19,26],points:[[0,46,-14],[0,34,-120],[0,50,-210],[0,40,-300]]},{name:`Canal Line`,medals:[24,30,40],points:[[262,29,104],[130,29,104],[20,30,104],[-120,29.5,104],[-262,29,104]]},{name:`Arcology Loop`,medals:[27,34,45],points:[[-52,30,-52],[-104,26,-52],[-156,24,-52],[-208,28,-52],[-208,40,-104],[-104,46,-104],[-104,44,0],[-52,40,0]]},{name:`Crown Circuit`,medals:[44,54,70],points:[[104,60,40],[104,66,-104],[208,70,-104],[208,72,-208],[52,76,-208],[52,70,-52],[-52,66,-52],[-52,60,60]]}],Kg=(e,t,n)=>!e.some(e=>!e.velocity&&Gp(e,t,n).depth>0&&t.y+n>e.lo[1]&&t.y-n<e.hi[1]),qg=(e,t,n)=>{let r=n.clone().sub(t),i=r.length();return!qp(e,t,r.divideScalar(i),i-1.5)}}));function Yg(){let e={cores:[],medals:{},best:0,done:!1};try{e={...e,...JSON.parse(localStorage.getItem(Qg))}}catch{}return{data:e,save(){try{localStorage.setItem(Qg,JSON.stringify(e))}catch{}},wipe(){Object.assign(e,{cores:[],medals:{},best:0,done:!1}),this.save()}}}function Xg({scene:e,city:t,models:n,fight:r,boss:i,audio:a,hud:o,store:s,end:c}){let{boxes:l}=t,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w=Hg(l),T=Ug(t),E=Wg(),D=E.getLength(),O=e=>n.gear?.[e]?.()??new sr,k=O(`Drone`);k.scale.setScalar(1.7);let A=O(`JammerCore`);A.scale.setScalar(.6),A.position.set(0,-.42,.1),k.add(A);let j=[0,1,2].map(()=>O(`Jammer`)),M=[0,1,2].map(()=>O(`JammerCore`)),N=Array.from({length:5},()=>O(`Gate`)),P=T.map(e=>{let t=O(`DustCore`);return t.position.copy(e),t}),F=new Y(new Va(1.3,1.3,240,20,1,!0).translate(0,120,0),new ao({uniforms:{time:{value:0},tint:{value:new J(1,.12,.22)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 w;varying float u;void main(){u=uv.y;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform float time;uniform vec3 tint;varying vec3 w;varying float u;void main(){float d=length(w.xz-cameraPosition.xz);float s=.5+.5*sin(w.y*.8-time*5.);gl_FragColor=vec4(tint*(.10+.12*s)*pow(max(0.,1.-u),1.5)*smoothstep(7.,34.,d),1.);}`}));F.frustumCulled=!1;for(let t of[k,...j,...M,...N,...P,F])t.visible=!1,e.add(t);function I(e,t,n=Math.max(2.6,t.length*.058)){m.push({who:e,text:t,hold:n})}function L(e,...t){C.has(e)||(C.add(e),I(...t))}function R(e){u=e,d=f=0,p=0,g=[],F.visible=!1;let[t,n]=[[`Iron sunset`,`Break the three hunter teams`],[`Stolen signal`,`Run down the courier drone`],[`Blackout`,`Tear the cores out of three jammers`],[`Warden`,`Bring down the gunship over Koi Court`],[`New Meridian`,`The city is yours`]][e];if(o.card(e<4?`Contract `+(e+1)+` of 4`:`Free roam`,t,n),a.sound(`chapter`),e===0&&(I(`SABLE`,`Three Halcyon squads just went loud. They brought your name and a very good photo.`),I(`SABLE`,`Swing down the avenue and take them apart. Red markers are theirs.`)),e===1&&(_={u:.02,grip:0,speed:24},k.visible=!0,I(`SABLE`,`That last squad pushed a file to a courier drone. It is leaving down the avenue.`),I(`SABLE`,`Stay close until its shielding drops, then hook it with F.`)),e===2&&(g=[[130,52.6,208],[-208,45,130],[286,54,-52]].map(([e,t,n],i)=>{j[i].position.set(e,t,n),M[i].position.set(e,t+4.5,n),j[i].visible=M[i].visible=!0;let a=r.spawn(`core`,e,t+4.5,n,{team:9,i,hp:12,hidden:!0});return{at:new Zg(e,t+1,n),e:a,woke:!1}}),I(`SABLE`,`The file is a kill order for the whole power grid. Three jammers are already up.`),I(`VOSS`,`Magna-Man. You are holding stolen Halcyon property. You are also wearing it.`)),e===3&&(I(`VOSS`,`I had hoped to keep the suit intact. WARDEN, you are cleared over Koi Court.`),I(`SABLE`,`It flies on four reactors. Wear one down, or hook on and rip it out by hand.`)),e===4){p=24;for(let[e,t]of P.entries())t.visible=!s.data.cores.includes(e);I(`SABLE`,s.data.done?`Quiet night. Well, quiet for here.`:`Voss is running. The city saw everything. Go stretch your arms.`),I(`SABLE`,`There are time trials at the green rings, and loose iron cores all over town.`)}}function ee(e=0,t=[0,.22,.45,1,0][e]){m=[],C=new Set,h=null,v=y=null,x=+(e>=3&&e<4),S=4,b=t,Mp.night.value=t,i.stop();for(let e of[k,...j,...M,...N,...P])e.visible=!1;r.reset(e===0),R(e)}function te(e,t,n=7){t.forEach((i,a)=>{let o=a/t.length*Math.PI*2+.4,s=i===`drone`?8:4.4;r.spawn(i,e.x+Math.cos(o)*s,e.y-1+(i===`drone`?7:0),e.z+Math.sin(o)*s,{team:n,i:a})})}let ne=e=>r.foes.filter(t=>t.team===e&&t.hp>0).length;function re(e){let n=[];if(u===0&&Ig.forEach((e,t)=>{ne(t)&&n.push({p:new Zg(e[0],e[1]+3.2,e[2]),tone:`#ff4358`})}),u===1&&n.push({p:k.position,tone:`#ffd06a`}),u===2)for(let{at:e,e:t}of g)t.hp>0&&n.push({p:e.clone().setY(e.y+5),tone:`#ff4358`});if(u===3){if(!d)n.push({p:new Zg(t.plazas[3].x,22,t.plazas[3].z),tone:`#ff4358`});else for(let e of r.foes)e.type===`core`&&e.hp>0&&n.push({p:e.point,tone:`#ff4358`,near:!0})}if(u===4){if(v)n.push({p:v.track.gates[v.n]?.p??e.p,tone:`#5dffc0`});else{for(let e of w)n.push({p:e.gates[0].p,tone:`#5dffc0`,label:e.name,edge:!1});y&&n.push({p:y.at,tone:`#ff4358`})}}return n}function ie(e,t){N.forEach((n,r)=>{let i=e[t+r];n.visible=!!i,i&&(n.position.copy(i.p),n.rotation.set(0,Math.atan2(i.dir.x,i.dir.z),0),n.scale.setScalar(r?.86:1))})}let ae=(e,t)=>[`Gold`,`Silver`,`Bronze`][e.medals.findIndex(e=>t<=e)];function oe(e,n,r,i,c){if(v){v.time+=r;let t=v.track.gates[v.n],i=e=>e.clone().sub(t.p).dot(t.dir),l=e.p.clone().sub(t.p);if(i(n)*i(e.p)<=0&&l.addScaledVector(t.dir,-l.dot(t.dir)).length()<6.6||e.p.distanceTo(t.p)<3.6){if(v.n++,a.sound(`gate`),c(`Gate`,40),v.n===v.track.gates.length){let{name:e}=v.track,t=v.time,n=s.data.medals[e],r=ae(v.track,t);return(!n||t<n)&&(s.data.medals[e]=Math.round(t*100)/100),s.save(),o.card(e,t.toFixed(2)+` s`,(r?r+` medal`:`Bronze is `+v.track.medals[2]+` s`)+(n&&t<n?` · new best`:``)),a.sound(r?`chapter`:`arrival`),c(`Trial complete`,500),v=null,ie([],0)}}else if(v.time>v.track.medals[2]*2.2||e.p.distanceTo(t.p)>190)return o.notify(`Trial abandoned`),v=null,ie([],0);ie(v.track.gates,v.n),o.objective(v.track.name,v.time.toFixed(1)+` s   ·   `+v.n+` / `+v.track.gates.length)}else{w.forEach((t,n)=>{let r=t.gates[0];if(N[n].visible=!0,N[n].position.copy(r.p),N[n].rotation.set(0,Math.atan2(r.dir.x,r.dir.z)+Math.sin(i*.8)*.12,0),N[n].scale.setScalar(1),!v&&e.p.distanceTo(r.p)<5.4){v={track:t,n:1,time:0},a.sound(`gate`);let e=s.data.medals[t.name];o.notify(t.name+(e?`  ·  best `+e.toFixed(2)+` s`:`  ·  gold `+t.medals[0]+` s`))}});for(let[t,n]of P.entries()){if(!n.visible||(n.rotation.set(i*.9,i*1.3+t,0),n.position.distanceTo(e.p)>2.7))continue;n.visible=!1,s.data.cores.push(t),s.save(),a.sound(`core`),c(`Iron core`,200);let r=s.data.cores.length,l=$g.find(([e])=>e===r);l?o.card(`Suit upgrade`,l[1],l[2]):o.notify(`Iron core  `+r+` / `+P.length),se(e)}if(p-=r,!y&&p<0){let n=t.gates.map(e=>new Zg(e.x,e.hi[1]+1.5,e.z)).concat(Ig.map(e=>new Zg(e[0],e[1]+1,e[2]))).filter(t=>t.distanceTo(e.p)>45&&t.distanceTo(e.p)<220);if(n.length){let e=n[Math.floor(Math.random()*n.length)],t=[[`rifle`,`rifle`,`lancer`,`drone`,`drone`],[`heavy`,`lancer`,`lancer`,`rifle`],[`sniper`,`rifle`,`rifle`,`drone`,`lancer`],[`heavy`,`heavy`,`drone`,`drone`]];te(e,t[Math.floor(Math.random()*t.length)]),y={at:e},I(`SABLE`,[`Halcyon stragglers on a roof near you.`,`Another squad thinks it can collect on you.`,`Hostiles setting up. Want to ruin their evening?`][Math.floor(Math.random()*3)])}}y&&!ne(7)&&(y=null,p=40,c(`Squad cleared`,400),o.notify(`Squad cleared`)),o.objective(`Free roam`,s.data.cores.length+` / `+P.length+` cores   ·   `+Object.keys(s.data.medals).length+` / `+w.length+` trials`)}}function se(e){let t=s.data.cores.length;e.spare=t>=40?3:t>=8?2:1,e.regen=t>=40?16:t>=16?12:6,e.reach=t>=40?1.8:t>=24?1.5:1}function z(e,n,l,v,{style:y,threats:C,tether:w}){f+=l,F.material.uniforms.time.value=v,h?(h.hold-=l,h.hold<0&&(h=null,o.radio(null))):m.length&&f>1.6&&(h=m.shift(),o.radio(h),a.sound(`radio`)),Mp.night.value+=U.clamp(b-Mp.night.value,-.09*l,.09*l),S-=l,x&&S<0&&(S=5+Math.random()*9,Mp.flash.value=1,a.sound(`thunder`)),Mp.flash.value*=Math.exp(-l*7),Mp.flash.value>.1&&Math.random()<.2&&(Mp.flash.value*=1.7),Mp.flash.value=Math.min(1.2,Mp.flash.value);let T=null;if(u===0){let e=[0,1,2].filter(e=>!ne(e)).length;o.objective(`Iron sunset`,`Hunter teams  `+e+` / 3`),e===1&&L(`one`,`SABLE`,`One squad down. The rest know you are coming now.`),e===2&&L(`two`,`SABLE`,`Two for two. Watch the big one, his shield eats dust. Slam him or get behind.`),e===3&&(p||=f,f>p+3&&R(1))}else if(u===1){let t=k.position.distanceTo(e.p),n=U.clamp(40-t*.27,13,34)*(1-.35*_.grip);_.speed=U.damp(_.speed,n,1.4,l),_.u=(_.u+_.speed*l/D)%1;let i=E.getPointAt(_.u),s=E.getPointAt((_.u+.004)%1);k.position.copy(i).y+=Math.sin(v*2.2)*1.2,k.lookAt(i.x*2-s.x,i.y*2-s.y,i.z*2-s.z),k.spin?.(l);let c=t<46;_.grip=U.clamp(_.grip+l*(c?.085+Math.max(0,25-t)*.006:-.03),0,1),_.grip>.5&&L(`half`,`SABLE`,`Shielding is failing. Keep on it.`),_.grip===1&&L(`full`,`SABLE`,`It is open. Look at it and press F.`),o.objective(`Stolen signal`,_.grip===1?`Hook the drone  ·  F`:c?`Shield down  `+Math.round(_.grip*100)+`%`:`Catch up  ·  `+Math.round(t)+` m`),_.grip===1&&!r.foes.some(e=>e.follow&&e.team===6)&&(_.foe=r.spawn(`core`,0,0,0,{team:6,hp:5,hidden:!0,follow:()=>k.position})),_.foe&&_.foe.hp<=0&&(k.visible=!1,_.foe=null,y(`Signal recovered`,600),a.sound(`boom`),b=.45,R(2))}else if(u===2){let t=0;if(g.forEach((n,r)=>{n.e.hp<=0?M[r].visible&&(M[r].visible=!1,y(`Jammer torn out`,500),b=Math.min(1,b+.19),I(`SABLE`,[`One jammer down. Lights are coming back on the east side.`,`Two. Halcyon is pulling everyone it has.`,`Grid is stable. Something large just left their hangar.`][g.filter(e=>e.e.hp<=0).length-1])):(t++,M[r].rotation.y=v*2.2,M[r].scale.setScalar(1+.08*Math.sin(v*6)),!n.woke&&e.p.distanceTo(n.at)<80&&(n.woke=!0,te(n.at,[[`rifle`,`lancer`,`rifle`,`heavy`],[`drone`,`drone`,`drone`,`lancer`,`sniper`],[`heavy`,`lancer`,`lancer`,`drone`,`rifle`]][r]),L(`jam`,`SABLE`,`The core is on top of the mast. Shoot it out, or hook on and pull.`)))}),o.objective(`Blackout`,`Jammers  `+(3-t)+` / 3`),!t&&(p||=f,f>p+4.5)){for(let e of j)e.visible=!1;b=1,x=1,R(3)}}else if(u===3){let n=t.plazas[3],r=new Zg(n.x,0,n.z);d?(T=i.update(e,l,v,C),o.objective(`Warden`,T?.note??`WARDEN is down`),!T&&d===2&&(p||=f,f>p+3.4&&(s.data.done=!0,s.save(),x=0,b=0,R(4),c(`won`)))):(o.objective(`Warden`,`Get to Koi Court`),e.p.distanceTo(r)<105&&(d=1,i.start(r),a.sound(`alarm`)))}else oe(e,n,l,v,y);let O=re(e)[0];return F.visible=!!O&&u<4&&u!==1&&!(u===3&&d)&&O.p.distanceTo(e.p)>30,F.visible&&F.position.copy(O.p),T}function ce(e,t){if(e===`wreck`&&(d=2),e===`core`&&u===3){let e=[`It is all on the cockpit now. Finish it.`,`One reactor left. It is barely flying.`,`Two gone. It will start using the lance.`,`Reactor out! It felt that.`][t.left];e&&I(`SABLE`,e)}e===`bossdown`&&(m=[],I(`VOSS`,`No. No, that airframe cost more than your district.`)),e===`disarm`&&L(`disarm`,`SABLE`,`Shield is off him. Go.`)}return{begin:ee,update:z,event:ce,targets:re,apply:se,visible:(e,t)=>qg(l,e,t),clear:(e,t)=>Kg(l,e,t),get chapter(){return u},get storm(){return x},toggleHour(){return u===4&&(b=b>.5?0:1,!0)},tracks:w,spots:T}}var Zg,Qg,$g,e_=t((()=>{Z(),Fp(),Bg(),Jg(),Zg=G,Qg=`magna-man`,$g=[[8,`Twin vents`,`A second dash before you land`],[16,`Dense weave`,`The suit recovers twice as fast`],[24,`Ground current`,`Slams reach half as far again`],[40,`Full spectrum`,`All three upgrades grow stronger`]]}));function t_(){let e={look:1,invert:!1,fov:60,shake:1,assist:!0,music:.7,effects:.9};try{Object.assign(e,JSON.parse(localStorage.getItem(`magna-man-settings`)))}catch{}return e}function n_(e,t){let n=document.createElement(`div`);n.id=`settings`;let r=(t,r,i,o,s,c)=>{let l=document.createElement(`label`);l.innerHTML=`<span></span><output></output><input type="range">`;let[u,d,f]=l.children;u.textContent=r,Object.assign(f,{min:i,max:o,step:s,value:e[t]});let p=()=>d.textContent=c(e[t]);f.oninput=()=>{e[t]=Number(f.value),p(),a()},p(),n.append(l)},i=(t,r)=>{let i=document.createElement(`label`);i.innerHTML=`<span></span><input type="checkbox">`,i.firstChild.textContent=r,i.lastChild.checked=e[t],i.lastChild.onchange=()=>{e[t]=i.lastChild.checked,a()},n.append(i)};function a(){try{localStorage.setItem(`magna-man-settings`,JSON.stringify(e))}catch{}t()}let o=e=>Math.round(e*100)+`%`;return r(`look`,`Look speed`,.3,2.5,.05,o),r(`fov`,`Field of view`,50,80,1,e=>e+`°`),r(`music`,`Music`,0,1,.05,o),r(`effects`,`Sound effects`,0,1,.05,o),r(`shake`,`Camera shake and roll`,0,1,.1,o),i(`invert`,`Invert vertical look`),i(`assist`,`Camera follows the swing`),n}function r_(e,t,n,r){let i=new Set,a=!1;return(o,s)=>{let c=navigator.getGamepads?.()?.find?.(e=>e?.connected&&e.mapping===`standard`);if(!c)return;let l=e=>(c.buttons[e]?.value??0)>.35,u=e=>{let t=l(e),n=t&&!i.has(e);return t?i.add(e):i.delete(e),n},d=e=>{let t=c.axes[e]??0,n=c.axes[e+1]??0,r=Math.hypot(t,n);if(r<.16)return[0,0];let i=Math.min(1,(r-.16)/.8)/r;return[t*i,n*i]},f=u(9),p=u(0),m=u(1);if(s!==`play`){p||f?r(`confirm`):m&&r(`back`);return}if(f)return r(`pause`);let h=e.keys,[g,_]=d(0),[v,y]=d(2);if(a||=!!(g||_||v||y),!a)return;g||_?(h.x=g,h.z=-_):t.size||(h.x=h.z=0),(v||y)&&(h.yaw+=v*Math.abs(v)*3.5*n.look*o,h.pitch=Q(h.pitch-y*Math.abs(y)*2.5*n.look*o*(n.invert?-1:1),-1.37,1.28),h.moved=!0);let b=(e,t)=>{let n=l(e);n!==i.has(`h`+e)&&(n?i.add(`h`+e):i.delete(`h`+e),h[t]=n)};b(7,`swing`),b(5,`fire`),b(2,`blade`),b(6,`dive`),p&&(h.jump=!0),m&&(h.dash=!0),u(3)&&r(`hook`),u(4)&&(h.slam=!0);for(let[t,n]of[[13,0],[14,1],[12,2]])u(t)&&e.selectFloor(n)}}var i_=t((()=>{sm()}));function a_(e,t){let n=document.getElementById(`hud`),r=document.createElement(`div`);r.id=`lift`,r.innerHTML=`<strong>EXPRESS LIFT</strong>`+vm.map(({name:e,tint:t},n)=>`<span style="--tone:`+t+`"><kbd>`+(n+1)+`</kbd>`+e+`</span>`).join(``);let i=document.createElement(`span`);i.id=`passageExit`,i.innerHTML=`<kbd>F</kbd>Passage entrance`,r.append(i);let a=document.createElement(`div`);a.id=`liftFade`,n.append(a,r);let o=document.querySelector(`.objective small`);document.getElementById(`bindings`).insertAdjacentHTML(`beforeend`,`<div>Choose floor at an express lift<kbd>1 / 2 / 3</kbd></div>`);let s,c;function l(){r.hidden=!0,a.hidden=!0,c=s=null,o.textContent=`NEW MERIDIAN`}l();function u(t){return t.ground&&!t.rope?mm(e.markets,t.p):null}function d(e,n){let r=u(e);if(s||!r?.lift||r.m.tier===n)return;let i=n===`passage`?hm(r.m):vm[n]&&gm(r.m,n);i&&(s={dest:i,age:0,moved:!1},t.sound(`click`),a.hidden=!1,a.style.opacity=0)}function f(e,n,r,i){if(!s)return!1;if(s.age+=i,a.style.opacity=String(Math.min(1,s.age/.16,Math.max(0,(.65-s.age)/.28))),s.age>.24&&!s.moved){let{x:i,y:a,z:o,yaw:c}=s.dest;e.p.set(i,a,o),e.zip=e.rope=null,e.v.set(0,0,0),e.hit=e.land=e.fire=e.blade=0,e.wall=null,n.yaw=c+(s.dest.passage?0:.142),n.pitch=s.dest.passage?.08:-.095,n.jump=!1,r.userData.heading=-n.yaw,s.moved=!0,t.sound(`arrival`)}return s.age>.65&&(s=null,a.hidden=!0),!0}function p(t){let n=u(t);r.hidden=!n?.lift,i.hidden=!n?.m.gate;let a=n?null:um(e,t.p),s=n?.m.tier??a?.tier,l=s===void 0?`NEW MERIDIAN`:vm[s].name.toUpperCase()+`  /  `+(a?.label??vm[s].y+` M`);c!==l&&(c=l,o.textContent=l,r.querySelectorAll(`span`).forEach((e,t)=>e.classList.toggle(`current`,t===s)))}return{request:d,travel:f,reset:l,update:p,gate:e=>{let t=u(e);return!!(s||t?.lift&&t.m.gate)}}}var o_=t((()=>{bm(),dm()}));function s_(e,t,n,r,i,a,o){let s=t?t():new sr;e.add(s),s.visible=!1;let c=e=>s.getObjectByName?.(e),l=[0,1,2,3].map(e=>c(`WardenPod`+e)),u=[0,1,2,3].map(e=>c(`WardenCore`+e)),d=c(`WardenTurret`),[f]=Xh(n,1),p=new Y(new Va(1,1,1,12,1,!0),new Oi({color:new J(6,.7,.4),transparent:!0,blending:2,depthWrite:!1}));p.visible=!1,p.frustumCulled=!1,e.add(p);let m=Array.from({length:l_},()=>{let t=new Y(new Ha(.16,1.1,8).rotateX(-Math.PI/2),new Oi({color:new J(4,1.3,.5)}));return t.visible=!1,e.add(t),{mesh:t,p:new c_,v:new c_,life:0}}),h=!1,g=new c_,_=[],v,y,b,x,S,C,w=new c_,T=new c_,E,D=(e,t)=>e?e.getWorldPosition(new c_):t.clone();function O(e){g.copy(e),h=!0,x=y=S=C=0,b=4,v=`arrive`,s.visible=!0,s.position.set(e.x+20,e.y+150,e.z-90),s.rotation.set(0,0,0,`YXZ`),T.set(0,-10,0);for(let e of[...l,...u])e&&(e.visible=!0);_=u.map((e,t)=>r.spawn(`core`,0,0,0,{team:9,i:t,hp:16,hidden:!0,follow:()=>D(e,s.position)})),E=5}function k(){h=!1,s.visible=p.visible=!1,f.move(0,-500,0,1,1,1);for(let e of m)e.mesh.visible=!!(e.life=0)}function A(e){let t=0;for(let e of m){if(e.life>0||t>=6)continue;let n=t%2?1:-1;e.p.copy(s.localToWorld(new c_(n*2.6,1.2,-2+t*.8))),e.v.set(n*9,17+t*1.5,0).applyQuaternion(s.quaternion),e.life=7,e.lock=.55+t*.12,e.mesh.visible=!0,t++}a(`missile`,s.position)}function j(e,t,n=!0){e.life=0,e.mesh.visible=!1,i.burst(e.p,0xff9a45,60,12,.5),a(`boom`,e.p);let o=t.p.clone().sub(e.p);n&&o.length()<3.6&&r.hurt(t,12,o.normalize(),null)}function M(e,t,c,O){if(!h)return null;x+=t,y+=t,_.forEach((e,t)=>{e.hp>0||e.counted||(e.counted=!0,S++,u[t]&&(u[t].visible=!1),t<4?(i.burst(D(l[t],s.position),0xffb060,160,20,1),a(`boom`,s.position),T.add(new c_((t%2?-1:1)*9,-7,0)),v=`reel`,y=0,b=2.6,p.visible=!1,o(`core`,{left:4-S}),S===4&&_.push(r.spawn(`core`,0,0,0,{team:9,i:4,hp:24,hidden:!0,follow:()=>s.localToWorld(new c_(0,1.9,-5.6))}))):(v=`fall`,y=0,p.visible=!1,o(`bossdown`,{})))});let M=x*.3,N=g.clone().add(new c_(Math.cos(M)*17,27+Math.sin(x*.43)*7,Math.sin(M)*17));if(v===`reel`&&(N.y-=9),v===`fall`){if(T.y-=9*t,T.multiplyScalar(1-.3*t),s.rotation.z+=t*.7,s.rotation.x-=t*.25,Math.random()<.6&&i.burst(s.position.clone().add(new c_().randomDirection().multiplyScalar(5)),0xff8a3a,26,9,.8),Math.random()<t*5&&a(`boom`,s.position),s.position.y<4||y>6){for(let e=0;e<6;e++)i.burst(s.position.clone().add(new c_().randomDirection().multiplyScalar(4)),[0xffc070,0xff5a30][e%2],120,26,1.4);return a(`boom`,s.position),k(),o(`wreck`,{}),null}}else{let n=N.sub(s.position).multiplyScalar(.9).clampLength(0,v===`arrive`?46:15);T.lerp(n,1-Math.exp(-t*1.5));let r=e.p.clone().sub(s.position),i=Math.atan2(-r.x,-r.z),a=Math.atan2(Math.sin(i-s.rotation.y),Math.cos(i-s.rotation.y));s.rotation.y+=Q(a,-.95*t,.95*t),s.rotation.x=U.damp(s.rotation.x,Q(-T.length()*.012+r.y*.006,-.32,.2),2,t),s.rotation.z=U.damp(s.rotation.z,Q(-a*.4,-.3,.3)+(v===`reel`?Math.sin(c*17)*.13:0),3,t)}s.position.addScaledVector(T,t),s.updateMatrixWorld?.();let P=Math.abs(Math.cos(s.rotation.y)),F=Math.abs(Math.sin(s.rotation.y));if(f.move(s.position.x,s.position.y+.6,s.position.z,6*P+14*F,4.4,6*F+14*P),f.attach=v!==`fall`,f.velocity.copy(T),l.forEach((e,n)=>{e&&(u[n]?.visible?e.rotation.y+=t*9:Math.random()<.35&&i.burst(D(e,s.position),5722188,4,3,1.1))}),v!==`fall`&&e.hp>0){let o=d?d.localToWorld(new c_((Math.floor(c*14)%2?1:-1)*.38,-.08,-3.2)):s.position.clone();if(d){let t=s.worldToLocal(e.p.clone()).sub(d.position);d.rotation.set(Q(Math.atan2(t.y,Math.hypot(t.x,t.z)),-1.3,.3),Math.atan2(-t.x,-t.z),0,`YXZ`)}let l=()=>!qp(n.filter(e=>e!==f),o,e.p.clone().sub(o).normalize(),e.p.distanceTo(o)-.6);if(y>b&&v!==`sweep`&&v!==`charge`&&v!==`beam`){let t=S<1?[`sweep`,`salvo`]:S<3?[`sweep`,`salvo`,`charge`]:[`charge`,`salvo`,`sweep`,`drones`];if(v=t[C++%t.length],y=0,b=1.6,v===`salvo`&&(A(e),v=`hold`,b=4.4),v===`drones`){for(let e=0;e<3;e++)r.spawn(`drone`,s.position.x+(e-1)*4,s.position.y-3,s.position.z,{team:8,i:e});v=`hold`,b=4}v===`charge`&&a(`charge`,s.position)}if(v===`sweep`){if(y<.7)O.push({point:s.position,urgency:y/.7});else if(Math.floor(y*11)!==Math.floor((y-t)*11)&&l()){let t=e.p.clone().addScaledVector(e.v,.24);t.add(new c_(Math.sin(c*7),Math.cos(c*5),Math.sin(c*6)).multiplyScalar(1.3)),r.tracer(o,t,{enemy:!0,speed:62,damage:5,size:1.6,owner:_.find(e=>e.hp>0)}),i.burst(o,0xffc060,8,6,.16),a(`shot`,s.position)}y>3.1&&(v=`hold`,y=0,b=1.7)}if(v===`charge`){O.push({point:s.position,urgency:Q(y/1.2,0,1)}),y<.9&&w.copy(e.p);let t=s.localToWorld(new c_(0,-.6,-8.2));i.burst(t,0xff5a3a,4,3,.3),p.visible=!0,vg(p,t,w.clone().sub(t).multiplyScalar(1.6).add(t),.03),y>1.25&&(v=`beam`,y=0,a(`beam`,s.position))}if(v===`beam`){let a=s.localToWorld(new c_(0,-.6,-8.2)),o=e.p.clone().sub(w);w.add(o.clampLength(0,17*t));let l=w.clone().sub(a).normalize(),u=qp(n.filter(e=>e!==f),a,l,140),d=u?.dist??140;p.visible=!0,vg(p,a,a.clone().addScaledVector(l,d),.24+.06*Math.sin(c*60)),u&&i.burst(u.point,0xff9040,9,9,.5);let m=e.p.clone().sub(a),h=Q(m.dot(l),0,d);m.addScaledVector(l,-h).length()<1.15&&!e.hit&&r.hurt(e,11,l,null),y>2&&(p.visible=!1,v=`hold`,y=0,b=1.8)}v===`arrive`&&y>3.5&&(v=`hold`,y=0,b=.4),v===`reel`&&y>b&&(v=`hold`,y=0,b=.8)}for(let r of m){if(r.life<=0)continue;r.life-=t,r.lock-=t;let a=e.p.clone().sub(r.p),s=a.length();if(r.lock<0&&e.evade<=0){let e=Math.min(37,r.v.length()+16*t),n=a.divideScalar(s||1),i=r.v.clone().normalize(),o=i.angleTo(n);r.v.copy(i.lerp(n,Math.min(1,2.1*t/Math.max(.001,o))).normalize().multiplyScalar(e))}let c=r.v.length()*t,l=r.lock<0&&qp(n.filter(e=>e!==f),r.p,r.v.clone().normalize(),c+.3);r.p.addScaledVector(r.v,t),r.mesh.position.copy(r.p),r.mesh.lookAt(r.p.x-r.v.x,r.p.y-r.v.y,r.p.z-r.v.z),i.burst(r.p,0xff9a5a,3,1.4,.45),s<14&&O.push({point:r.p,urgency:1-s/14}),e.blade>0&&s<3.4?(j(r,e,!1),o(`parry`,{})):(l||s<1.5||r.life<=0)&&j(r,e)}return{name:`WARDEN`,health:(_.slice(0,4).reduce((e,t)=>e+Math.max(0,t.hp)/16,0)+(_[4]?Math.max(0,_[4].hp)/24:1))/E,note:S<4?4-S+` reactors left`:`Cockpit exposed`}}return{start:O,stop:k,update:M,get active(){return h},get position(){return s.position}}}var c_,l_,u_=t((()=>{Z(),sm(),Zh(),Eg(),c_=G,l_=10}));function d_(e,t,n,r,i,a,{hud:o,store:s,settings:c,post:l}){let u=new sr;e.add(u),u.visible=!1;let{boxes:d}=n,f=r.actor(`hero`);u.add(f);let p=document.createElement(`canvas`);p.width=p.height=96;let m=p.getContext(`2d`),h=m.createRadialGradient(48,48,0,48,48,48);h.addColorStop(0,`#fff`),h.addColorStop(1,`#ffffff00`),m.fillStyle=h,m.fillRect(0,0,96,96);let g=new Y(new $a(1.8,1.38),new Oi({color:197914,map:new Ia(p),transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2;let _=new Y(new $a(1,1),new to({color:522,opacity:.47,depthWrite:!1}));_.receiveShadow=!0,_.rotation.x=-Math.PI/2;let v=new es(0xff0f32,0,3.8);u.add(g,_,v);let y=yg(u,3600),b=xg(u),x=Sg(u),S=Cg(u),C={score:0,chain:0,heat:0,mult:1,idle:0},w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee=new f_,te=new f_;function ne(e,t){if(!w?.hp)return;C.chain++,C.idle=5,C.mult=Math.min(5,1+Math.floor(C.chain/4)*.5);let n=Math.round(t*C.mult);C.score+=n,C.heat=Math.min(6200,C.heat+n),o.award(e,n)}function re(e,t){if(e===`hit`&&(t.how!==`dust`||Math.random()<.6)&&i.sound(`hit`,t.how===`dust`?.35:.9),e===`hit`&&(j=Math.max(j,t.how===`dust`?0:t.how===`blade`?.045:.085)),e===`cut`&&(k=Math.max(k,t.combo===2?.5:.22)),e===`kill`){let{e,how:n}=t,r={finisher:`Finisher`,slam:`Ground slam`,strike:`Tether strike`,parry:`Return to sender`,fall:`Long way down`,blade:`Cut down`}[n]??`Takedown`;ne(w.ground?r:`Air `+r.toLowerCase(),e.rules.points),w.hp=Math.min(100,w.hp+6),!ie.foes.some(e=>e.hp>0&&e.type!==`core`&&e.point.distanceTo(w.p)<60)&&n!==`dust`&&(A=Math.max(A,.55))}if(e===`dodge`){if(P.dodge>0)return;P.dodge=.8,A=.75,i.sound(`sense`),ne(`Perfect dodge`,120)}e===`parry`&&(j=Math.max(j,.05),k=Math.max(k,.3),ne(`Parry`,90)),e===`hurt`&&(k=Math.max(k,.35+t.damage*.022),C.chain=Math.floor(C.chain/2),C.heat*=.75,o.wound(t.dir,se.yaw)),e===`ringout`&&ne(`Off the edge`,60),(e===`core`||e===`bossdown`)&&(A=1,k=1,ne(e===`core`?`Reactor torn out`:`WARDEN down`,e===`core`?700:2500)),e===`wreck`&&(k=1.4),oe.event(e,t)}let ie=Pg(u,r,d,y,le,e=>o.notify(e),re),ae=s_(u,r.gear?.Warden,d,ie,y,le,re),oe=Xg({scene:u,city:n,models:r,fight:ie,boss:ae,audio:i,hud:o,store:s,end:a}),se=o.view={yaw:0,pitch:0},z={},ce=a_(n,i);function le(e,t){if(!t||!w)return i.sound(e);let n=t.clone().sub(w.p);i.sound(e,1/(1+(n.length()/22)**1.6),Q(n.dot(nm(se.yaw))/25,-.8,.8))}function ue(e=0){u.visible=!0,w=Xp(),Object.assign(z,{x:0,z:0,pitch:-.1,yaw:0,fire:!1,swing:!1,jump:!1,dive:!1,blade:!1,dash:!1,zip:!1,slam:!1}),T=E=O=k=A=j=I=L=R=0,M=!1,N=`ground`,P={miss:0,dodge:0},F=null,D=61,ee.copy(w.p),te.set(0,0,0),Object.assign(C,{score:0,chain:0,heat:0,mult:1,idle:0}),f.rotation.set(0,0,0),f.userData.heading=f.userData.bank=0,f.userData.flip=0,ce.reset(),o.reset(),oe.begin(e),oe.apply(w)}function de(e){if(e===`perfect`)i.sound(`perfect`),S(w.p,0xff5a4a,3.4,.4,w.v),ne(`Perfect release`,80),I=1;else if(e===`slam`){i.sound(`slam`);let e=8.5*(w.reach??1);S(w.p.clone().add(new f_(0,-.92,0)),0xff6040,e,.5),y.burst(w.p.clone().add(new f_(0,-.8,0)),0xd6b8a0,120,15,.7),y.burst(w.p.clone().add(new f_(0,-.8,0)),0xff3a3a,90,19,.55),k=1.1,j=.06,ie.shock(w.p,e)&&ne(`Ground slam`,60)}else if(e===`dash`){i.sound(`dash`);let e=w.v.clone().setY(0).normalize().multiplyScalar(-9);y.burst(w.p,0xff3048,46,4,.4,e),y.burst(w.p,2892600,30,3,.6,e)}else e===`splash`?(i.sound(`splash`),y.burst(w.p.clone().add(new f_(0,-.5,0)),0x9adfe8,70,7,.6,new f_(0,5,0))):e===`catch`?(i.sound(`catch`),w.peak-w.p.y>42&&ne(`Dive catch`,110)):e===`wall`?(i.sound(`step`),w.v.length()>20&&N!==`wall`&&ne(`Wall run`,30)):i.sound(e)}function fe(){let e=ie.target;if(e&&e.hp>0&&e.point.distanceTo(w.p)<48){let t=w.p.clone().sub(e.point).setY(0).clampLength(1.3,1.3);e.rules.fixed&&t.multiplyScalar(1.7);let n=()=>e.point.clone().add(t);w.zip={from:w.p.clone(),to:n(),track:n,t:0,time:Q(e.point.distanceTo(w.p)/52,.18,.8),arc:.5,strike:!0,line:{point:e.point,age:0},done:()=>ie.strike(w,e)}}else{let e=Yp(d,w.p,z.yaw,z.pitch);if(!e)return!1;w.zip={from:w.p.clone(),to:e.spot,t:0,time:Q(e.dist/46,.2,1.4),arc:.4,line:{point:e.lip,age:0}}}return w.rope=null,w.slam=0,w.blade=0,i.sound(`catch`),!0}function pe(e,n){let{yaw:r,pitch:i}=se,a=tm(r).multiplyScalar(Math.cos(i)).setY(Math.sin(i)),o=w.v.length(),s=w.v.clone().multiplyScalar(-.021).clampLength(0,.95);te.lerp(s,1-Math.exp(-e*6.5));let l=n.clone().add(new f_(0,.61-w.land*.3,0)).add(te),u=3.35+Math.min(o,56)*.043+(ae.active?.8:0),p=a.clone().multiplyScalar(-u).addScaledVector(nm(r),.64),m=qp(d,l,p.clone().normalize(),p.length(),.21);m&&p.setLength(Math.max(.12,m.dist-.03)),t.near=p.length()<1.1?.68:.085,t.position.copy(l).add(p),t.position.y=Math.max(.38,t.position.y),k=Math.max(0,k-e*2.4),I=Math.max(0,I-e*1.7);let h=k*k*c.shake,g=e=>Math.sin(T*(37+e*11)+e*2)*Math.sin(T*(23+e*7)),_=Q(w.v.dot(nm(r))*.0046+(w.rope?-w.hand*.022:0),-.11,.11);O=U.damp(O,_*c.shake,4.2,e),t.rotation.set(i+g(1)*h*.05,-r+g(2)*h*.05,O+g(3)*h*.06,`YXZ`),f.visible=t.position.distanceTo(n)>.92,D=U.damp(D,c.fov+Q((o-8)*.5,0,23)+I*5-(A>0?7:0),4.5,e),t.fov=D,t.updateProjectionMatrix(),t.updateMatrixWorld()}function me(e){j=Math.max(0,j-e),A=Math.max(0,A-e);let r=e*(j>0?.06:A>0?.3:1);T+=r;let u=ce.travel(w,z,f,r);u&&(E=O=0,D=60,r=0,ee.copy(w.p)),z.zip&&(z.zip=!1,w.zip||u||ce.gate(w)||!w.hp||fe()||i.sound(`deny`));let p=w.p.clone(),m=w.land;for(N=w.ground?`ground`:w.wall?`wall`:`air`,E+=r;E>=im;){if(ee.copy(w.p),w.zip&&(w.zip.line.age+=im),em(w,z,d,im,de),w.ground)for(let e of d)e.velocity&&Math.abs(w.p.y-1-e.hi[1])<.3&&Math.abs(w.p.x-e.x)<e.w/2+.3&&Math.abs(w.p.z-e.z)<e.d/2+.3&&(w.p.addScaledVector(e.velocity,im).setY(e.hi[1]+1),ee.addScaledVector(e.velocity,im));E-=im}ce.update(w),w.land>m+.1&&(i.sound(`land`,.5+w.land),k=Math.max(k,w.land*.6),y.burst(w.p.clone().add(new f_(0,-.91,0)),0xd6c0ba,46,5,.41));let h=ee.clone().lerp(w.p,w.p.distanceToSquared(ee)>4?1:E/im),I=w.p.clone();if(L+=e,z.moved&&(L=0),z.moved=!1,c.assist&&L>1.1&&!w.ground&&Math.hypot(w.v.x,w.v.z)>14&&!z.fire){let t=Math.atan2(w.v.x,-w.v.z),n=Math.atan2(Math.sin(t-z.yaw),Math.cos(t-z.yaw));Math.abs(n)<1.7&&(z.yaw+=n*(1-Math.exp(-e*.75)))}se.yaw=z.yaw,se.pitch=z.pitch,pe(e,h),w.p.copy(h),Rm(f,w,z,T,r||1e-4);let te=w.rope??w.zip?.line;w.zip&&(w.hand=1);let re=zm(f,w.hand);b(re,te,T),te&&y.burst(re,0xff2346,3,1.8,.24),!w.ground&&w.v.length()>26&&y.burst(w.p,0xf32645,3,1,.25),w.slam&&y.burst(w.p,0xff5030,10,3,.3);let le=ie.update(w,u?{}:z,f,t,r,T),ue=oe.update(w,p,r,T,{style:ne,threats:le.threats});x(f.j.sword,T),y.tick(r),S.tick(r);let me=qp(d,w.p,new f_(0,-1,0),16),ge=me?.point.y||0,_e=me?.box;if(_.visible=f.visible&&w.p.y-ge<5,_.visible){let e=Math.max(w.p.x-5,_e?.lo[0]??-1/0),t=Math.min(w.p.x+5,_e?.hi[0]??1/0),n=Math.max(w.p.z-5,_e?.lo[2]??-1/0),r=Math.min(w.p.z+5,_e?.hi[2]??1/0);_.position.set((e+t)*.5,ge+.011,(n+r)*.5),_.scale.set(t-e,r-n,1),_.material.opacity=.48*(1-U.smoothstep(w.p.y-ge,2.5,5))}let ve=w.blade>0;v.position.copy(ve?f.j.sword.localToWorld(new f_(0,0,-.59)):w.fire?zm(f,w.arm??1):re),v.intensity=ve?1.6:w.fire?2.25*w.fire/.126:te?.18:0,g.position.set(w.p.x,ge+.035,w.p.z),g.material.opacity=Q(.61-(w.p.y-ge)*.046,0,.6);let ye=w.v.length();for(let e of[`miss`,`dodge`])P[e]=Math.max(0,P[e]-r);!w.ground&&!w.wall&&!w.zip&&ye>25&&!P.miss&&d.some(e=>!e.passage&&I.y+1>e.lo[1]&&I.y-1<e.hi[1]&&Gp(e,I,1.55).depth>0)&&(P.miss=2.2,ne(`Close shave`,50),i.sound(`whiz`));let be=w.ground?null:um(n,I);be?.label===`PASSAGE`&&ye>17?(F||ne(`Threaded the tower`,120),F=!0):be||(F=null),C.idle-=r,C.idle<0&&(C.chain=0,C.mult=1,C.heat=Math.max(0,C.heat-r*(180+C.heat*.16))),C.score>s.data.best&&(s.data.best=C.score);let xe=ie.foes.some(e=>e.hp>0&&e.alert>0)||ae.active;if(R=xe?0:R+r,n.alert=ae.active,i.mix({speed:ye,height:w.p.y,combat:ae.active?1:R<4&&(xe||R>0)&&ie.foes.length?.7:0,night:Mp.night.value,storm:oe.storm,slow:A>0,inside:be?.label===`PASSAGE`,run:w.ground||w.wall?ye:0}),l){let{sense:t,hurt:n}=l.params;t.value=U.damp(t.value,+(A>0),9,e),n.value=U.damp(n.value,Q(1-w.hp/38,0,1),4,e)}let Se=le.target,Ce=Se&&Se.point.distanceTo(w.p)<48,B=!Ce&&!w.zip&&!u?Yp(d,I,z.yaw,z.pitch):null,we=w.rope||w.zip?null:Jp(d,I,z.yaw,z.pitch,-w.hand);o.draw({camera:t,a:w,result:le,preview:we,ledge:B,hook:Ce?Se:null,marks:oe.targets(w),threats:le.threats,style:{...C,rank:p_.findLast(([e])=>C.heat>=e)[1],progress:he(C.heat)},bar:ue,speed:ye,dt:e,state:Math.max(Math.abs(w.p.x),Math.abs(w.p.z))>307?`DISTRICT EDGE`:w.zip?`REELING`:w.rope?`LINKED`:w.wall?`WALL RUN`:w.slam?`SLAM`:we?`IN RANGE`:`NO ANCHOR`}),w.p.copy(I),!w.hp&&!M&&(M=!0,s.save(),a(`lost`))}let he=e=>{let t=p_.findLastIndex(([t])=>e>=t);return t===p_.length-1?1:(e-p_[t][0])/(p_[t+1][0]-p_[t][0])};return{keys:z,selectFloor(e){ce.request(w,e)},tick:me,reset:ue,resume(){ue(oe.chapter??0)},toggleHour:()=>oe.toggleHour(),get chapter(){return oe.chapter},get score(){return C.score},get position(){return w?.p},get speed(){return w?.v.length()||0},get player(){return w},fight:ie,boss:ae,quests:oe,hide(){u.visible=!1,Mp.night.value=0,Mp.flash.value=0,s.save()}}}var f_,p_,m_=t((()=>{o_(),Z(),sm(),Wm(),Eg(),Bg(),u_(),e_(),dm(),Fp(),f_=G,p_=[[0,`D`],[400,`C`],[1100,`B`],[2400,`A`],[4500,`S`]]})),h_=n({bench:()=>g_});async function g_({renderer:e,step:t,play:n,mood:r,size:i}){let a=e.getContext(),o=new Uint8Array(4),s=a.getExtension(`WEBGL_debug_renderer_info`),c=document.createElement(`pre`);c.id=`bench`,c.style.cssText=`position:fixed;inset:auto auto 0 0;margin:0;z-index:99;padding:14px 18px;background:#05070fee;color:#dff;font:14px/1.5 monospace;white-space:pre-wrap`,document.body.append(c);let l=[s?a.getParameter(s.UNMASKED_RENDERER_WEBGL):`unknown adapter`],u=e=>c.textContent=[...l,e].join(`
`),d=()=>new Promise(e=>setTimeout(e,30)),f=performance.now(),p=()=>{t(f+=16.67),a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,o)};for(let[e,t]of[[1920,1080],[2560,1440]]){i(e,t);for(let[i,a,o,s,c,f,m]of __){u(`Timing `+i+` at `+e+` × `+t),await d();let h=n.player,g=()=>{h.p.set(a,o,s),h.v.set(0,0,0),h.hp=100,Object.assign(n.keys,{yaw:c,pitch:f}),r.night.value=m};for(let e=0;e<12;e++)g(),p();let _=[];for(let e=0;e<48;e++){g();let e=performance.now();p(),_.push(performance.now()-e)}_.sort((e,t)=>e-t);let v=_[24],y=_[45];l.push(`${e}×${t}  ${i.padEnd(20)} ${v.toFixed(1)} ms  (95% under ${y.toFixed(1)})  ≈ ${Math.round(1e3/v)} fps`)}}u(`Done.`)}var __,v_=t((()=>{__=[[`Rooftop dusk`,-9.7,39,10.5,0,-.08,0],[`Avenue, high`,0,88,60,0,-.16,0],[`Koi Court, night`,112,24,-150,.5,.02,1],[`Lantern Row, night`,8,1,34,0,.02,1],[`Skyline`,-60,150,120,.6,-.12,.4]]})),y_=n({});async function b_(){$(`showroom`).disabled=$(`controls`).disabled=$(`audio`).disabled=!0;let e=0;Oo.onProgress=(t,n,r)=>{e=Math.max(e,Math.min(99,Math.round(100*n/r))),$(`startText`).textContent=`Loading `+e+`%`};let t=new Fu({canvas:x_,antialias:!1,powerPreference:`high-performance`});t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=1;let n=new hr,r=new Xo(52,1,.075,960),i=new hr,a=new Xo(36,1,.05,30);n.environment=i.environment=ph(t),n.environmentIntensity=.62,i.environmentIntensity=.65;let o=Fm(),[s,c,l,u]=await Promise.all([hh(),bh(),ih(),Th()]);Oo.onProgress=void 0;let d=Object.fromEntries(u.skylife.children.map(e=>[e.name,()=>{let t=e.clone(!0);t.position.set(0,0,0);let n=[0,1,2,3].map(e=>t.getObjectByName(`Rotor`+e)).filter(Boolean);return t.spin=e=>n.forEach((t,n)=>t.rotation.y+=e*(n%3?44:-44)),t}])),f={actor:(e,t)=>e===`hero`?s():c(e,t),fleet:l,gear:d,drone:d.Drone,core:()=>new sr},p=t_(),m=Yg(),h=Ip(t),g=dh(f,n.environment,R,t,u),_=gg(n,o,u,t),v=lh(n,f,o),y=Dg(p);$(`bindings`).innerHTML=[[`Move`,`W A S D`],[`Look and aim`,`Mouse`],[`Swing, hold`,`Right mouse`],[`Jump, launch`,`Space`],[`Zip to a ledge or enemy`,`F`],[`Dash, dodge`,`Q`],[`Sword combo, parry`,`E`],[`Fire iron dust`,`Left mouse`],[`Sprint, dive in the air`,`Shift`],[`Ground slam`,`C`],[`Day or night, free roam`,`T`],[`Pause`,`Esc`]].map(([e,t])=>`<div>`+e+`<kbd>`+t+`</kbd></div>`).join(``);let b=d_(n,r,o,f,y,ee,{hud:Ag(),store:m,settings:p,post:h}),x=n_(p,()=>y.levels()),S=document.createElement(`div`);S.id=`chapters`,[`Iron sunset`,`Stolen signal`,`Blackout`,`Warden`,`Free roam`].forEach((e,t)=>{let n=document.createElement(`button`);n.textContent=(t<4?t+1+`  `:``)+e,n.onclick=()=>I(t),S.append(n)}),$(`hint`).after(x,S);let C=b.keys,w=new Set,T=bg(i),E=f.actor(`hero`);i.add(E),E.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),i.add(new Ro(0xffedf4,8027558,1.58));function D(e,t,n,r,a){let o=new rs(e,t);o.position.set(n,r,a),a>0&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.2,right:1.2,bottom:-1.6,top:1.6,near:.6,far:16}),o.target.position.y=1,i.add(o.target),o.shadow.normalBias=.003,o.shadow.bias=-16e-5,o.shadow.radius=2.4),i.add(o)}D(0xffeeed,1.84,-4,5,4),D(0xff2251,4.55,-4,4,-3),D(4902911,3.6,4,2,-1.5),D(0xffb892,2,0,3,-4);let O=0,k=0;window.addEventListener(`mousemove`,e=>{O=e.clientX/innerWidth-.5,k=e.clientY/innerHeight-.5});let A=1,j=.016,M=0;function N(){t.setPixelRatio(A*Math.min(devicePixelRatio,1.6,Math.sqrt(43e5/(innerWidth*innerHeight)))),t.setSize(innerWidth,innerHeight,!1),h.resize(),r.aspect=a.aspect=innerWidth/innerHeight,r.updateProjectionMatrix(),a.updateProjectionMatrix()}N(),window.addEventListener(`resize`,N);function P(){r.position.set(0,74,6),r.rotation.set(.066-k*.012,-O*.034,0,`YXZ`),r.fov=52,r.updateProjectionMatrix(),Lm(E,C_),T(C_),a.position.set(0,1.39,1.84),a.setViewOffset(innerWidth,innerHeight,-innerWidth*(a.aspect<.9?.19:.221)+O*9,innerHeight*.023+k*7,innerWidth,innerHeight)}$(`startText`).textContent=m.data.done?`Free roam`:`Start game`,$(`showroom`).disabled=$(`controls`).disabled=$(`audio`).disabled=!1,$(`start`).disabled=!1;function F(){w.clear(),Object.assign(C,{x:0,z:0,jump:!1,dive:!1,fire:!1,swing:!1,blade:!1,dash:!1,zip:!1,slam:!1})}function I(e){F(),y.init(),y.sound(`click`),e===`retry`?b.resume():e!==void 0&&b.reset(e),S_=`play`,$(`menu`).hidden=$(`overlay`).hidden=$(`audio`).hidden=!0,$(`hud`).hidden=!1,L()}function L(){let e=()=>x_.requestPointerLock?.()?.catch?.(()=>{});try{(x_.requestPointerLock?.({unadjustedMovement:!0}))?.catch?.(t=>t.name===`NotSupportedError`&&e())}catch{e()}}function R(){S_=`menu`,$(`gallery`).hidden=!0,b.hide(),$(`menu`).hidden=$(`audio`).hidden=!1,$(`overlay`).hidden=$(`hud`).hidden=!0,y.hush(),document.pointerLockElement&&document.exitPointerLock()}function ee(e){S_=e,F(),y.hush(),document.pointerLockElement&&document.exitPointerLock(),$(`overlay`).hidden=!1,$(`hud`).hidden=!0,$(`audio`).hidden=e!==`pause`,$(`title`).hidden=e===`controls`;let t=[`lost`,`won`].includes(e);$(`bindings`).hidden=$(`hint`).hidden=x.hidden=t,S.hidden=e===`controls`||e===`lost`,$(`hint`).textContent=`Let go of a swing on the way up for a perfect release. Hold a direction and tap Q as a shot arrives to slip it. A gamepad works too.`;let n={lost:[`Suit offline`,`The weave could not hold. Dash through incoming fire, and keep cuts coming: every takedown restores the suit.`,`Retry`],won:[`City secured`,`WARDEN is scrap in Koi Court and Halcyon is on every front page. Style score `+b.score.toLocaleString(`en-US`)+`. New Meridian is open: time trials, 40 iron cores, and whoever is foolish enough to come back.`,`Free roam`],controls:[`Controls`,`New Meridian, 2089. Four contracts, then the whole city.`,`Back`],pause:[`Paused`,`Best style score `+m.data.best.toLocaleString(`en-US`)+`.`,`Resume`]}[e];$(`panelTitle`).textContent=n[0],$(`brief`).textContent=n[1],$(`resume`).textContent=n[2]}function te(){S_===`controls`?R():I(S_===`lost`?`retry`:void 0)}$(`audio`).onclick=()=>{let e=y.toggle();$(`audio`).setAttribute(`aria-pressed`,e),$(`audio`).querySelector(`span`).textContent=e?`Sound on`:`Sound off`,$(`waves`).setAttribute(`d`,e?`M16 8q4 4 0 8M19 5q7 7 0 14`:`M16 9l6 6m0-6-6 6`)},$(`showroom`).onclick=()=>{S_=`showroom`,$(`menu`).hidden=$(`audio`).hidden=!0,$(`gallery`).hidden=!1,g.open()},$(`start`).onclick=()=>I(m.data.done?4:0),$(`title`).onclick=R,$(`controls`).onclick=()=>ee(`controls`),$(`resume`).onclick=te;function ne(){b.selectFloor(`passage`),C.zip=!0}function re(){C.x=Number(w.has(`KeyD`))-Number(w.has(`KeyA`)),C.z=Number(w.has(`KeyW`))-Number(w.has(`KeyS`)),C.dive=w.has(`ShiftLeft`)||w.has(`ShiftRight`),C.blade=w.has(`KeyE`)}document.addEventListener(`keydown`,e=>{e.repeat||(S_===`showroom`?(e.code===`Escape`&&R(),(e.code===`ArrowRight`||e.code===`ArrowLeft`)&&g.step(e.code===`ArrowRight`?1:-1)):e.code===`Escape`||e.code===`KeyP`?S_===`play`?ee(`pause`):S_===`controls`&&R():S_===`play`&&(/^(Digit|Numpad)[123]$/.test(e.code)&&b.selectFloor(Number(e.code.at(-1))-1),e.code===`KeyF`&&ne(),e.code===`KeyQ`&&(C.dash=!0),e.code===`KeyC`&&(C.slam=!0),e.code===`KeyT`&&b.toggleHour(),w.add(e.code),re(),e.code===`Space`&&(e.preventDefault(),C.jump=!0)))}),document.addEventListener(`keyup`,e=>{w.delete(e.code),re()}),document.addEventListener(`mousemove`,e=>{S_===`play`&&(Math.abs(e.movementX)>450||Math.abs(e.movementY)>450||(C.moved=!0,C.yaw+=e.movementX*.0025*p.look,C.pitch=Q(C.pitch-e.movementY*.00235*p.look*(p.invert?-1:1),-1.37,1.28)))}),document.addEventListener(`mousedown`,e=>{S_===`play`&&e.target===x_&&(document.pointerLockElement||L(),e.button===0&&(C.fire=!0),e.button===2&&(C.swing=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0&&(C.fire=!1),e.button===2&&(C.swing=!1)}),x_.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`blur`,()=>{S_===`play`&&ee(`pause`)}),document.addEventListener(`pointerlockchange`,()=>{S_===`play`&&!document.pointerLockElement&&ee(`pause`)});let ie=r_(b,w,p,e=>{e===`pause`?ee(`pause`):e===`hook`?ne():S_===`menu`&&e===`confirm`?$(`start`).click():S_!==`menu`&&S_!==`showroom`?e===`confirm`?te():S_!==`lost`&&R():S_===`showroom`&&e===`back`&&R()}),ae=!1;function oe(e){let o=Math.min(.066,(e-w_)*.001);if(ie(o,S_),j+=.05*(o-j),++M>130&&!ae){let e=j>.028?Math.max(.56,A-.11):j<.018?Math.min(1,A+.11):A;e!==A&&(A=e,h.params.steps.value=A<.75?10:A<.95?18:28,N()),M=0}if(w_=e,S_===`showroom`){C_+=o,g.update(C_,o),h.begin(),t.render(g.scene,g.camera),h.end(g.camera,0,0);return}let s=S_===`menu`||S_===`controls`;(s||S_===`play`)&&(C_+=o,s?(y.idle(),P()):b.tick(o),v(r,C_),_(r,C_,s,s?null:b.position),h.begin(),t.render(n,r),s&&(h.defocus(r),t.clearDepth(),t.render(i,a)),h.end(s?a:r,s?0:b.speed,+!s))}function se(e){ae||oe(e),requestAnimationFrame(se)}location.hash===`#bench`&&(ae=!0,I(4),Hu(async()=>{let{bench:e}=await Promise.resolve().then(()=>(v_(),h_));return{bench:e}},void 0,import.meta.url).then(({bench:e})=>e({renderer:t,play:b,mood:Mp,step:oe,size(e,n){t.setPixelRatio(1),t.setSize(e,n,!1),h.resize(),r.aspect=e/n}}))),requestAnimationFrame(se)}var $,x_,S_,C_,w_,T_=t((()=>{Rp(),fh(),mh(),Z(),Wm(),gh(),xh(),oh(),Dh(),Im(),_g(),uh(),Eg(),kg(),Ng(),e_(),i_(),m_(),sm(),Fp(),Uu(),$=e=>document.getElementById(e),x_=$(`world`),S_=`menu`,C_=0,w_=0,b_().catch(e=>{Oo.onProgress=void 0,console.error(e),$(`failure`).hidden=!1,$(`failure`).textContent=`Unable to load the Blender Version. Reload in a WebGL 2 browser or try the Sculta Version below. `+String(e?.message??e).slice(0,160)})}));Z(),Uu();var E_=new URLSearchParams(location.search).get(`version`)===`sculta`;document.body.classList.add(E_?`sculta`:`blender`);var D_=document.querySelectorAll(`#editions a`)[Number(E_)];D_.setAttribute(`aria-current`,`page`),D_.removeAttribute(`href`),window.embedded&&Oo.setURLModifier(e=>e.startsWith(`blob:`)||e.startsWith(`data:`)?e:window.embedded[e.split(`?`)[0].replace(/^\.\//,``)]??e),E_?Hu(()=>Promise.resolve().then(()=>(kp(),Sp)),void 0,import.meta.url):Hu(()=>Promise.resolve().then(()=>(T_(),y_)),void 0,import.meta.url);