// Imagen final: reflejos en el agua, luz que se riega, oclusión, niebla de las farolas, lluvia y color de cine.
import * as THREE from 'three';
import { U } from './kit.js';

const common = /* glsl */`precision highp float; precision highp sampler2D;
uniform sampler2D tCol,tNrm,tA,tB; uniform vec2 uRes,uC,uSunP; uniform float uT,uTan,uFocus,uAO,uFade,uSat,uDof,uTilt,uFog,uVig,uD0; uniform vec3 uFadeC,uHaze,uTint,uFogC; uniform float uExp,uFogD,uRainK,uYaw,uPitch,uBloom,uGrain,uLn,uCold; uniform vec4 uL[6]; uniform vec3 uLc[6]; uniform vec2 uDir; uniform sampler2D tBl,tBl2;
#define T(s,u) textureLod(s,u,0.)
in vec2 vUv; layout(location=0) out vec4 o;
float h1(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float L(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float Z(vec2 u){vec4 n=T(tNrm,u);return dot(n.xyz,n.xyz)<.1?1e4:n.w+uD0;}
`;
const REAL = /* glsl */`vec3 aces(vec3 x){x*=.6;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float layer(vec2 q,float i,float z){float sc=9.+i*7.;q.x+=q.y*(.05+.02*i);q*=vec2(sc,sc*.09);q.y+=uT*(3.1-i*.35)+h1(vec2(floor(q.x),i))*9.;vec2 c=floor(q),f=fract(q);float r=h1(c+i*17.);float x=abs(f.x-.2-.6*h1(c+4.));return step(r,uRainK*.72)*smoothstep(.055+.012*i,.0,x)*smoothstep(0.,.25,f.y)*smoothstep(1.,.35,f.y);}
vec3 real(vec2 u){
  vec4 n=T(tNrm,u);bool sky=dot(n.xyz,n.xyz)<.1;float z=sky?90.:n.w+uD0;vec3 c=T(tA,u).rgb;float ar=uRes.x/uRes.y;
  if(uAO>.5&&!sky){float R=.55*uRes.y/(2.*uTan*z);R=clamp(R,3.,uRes.y*.13);float ao=0.,a0=h1(gl_FragCoord.xy+fract(uT*3.1)*61.)*6.283;for(int i=0;i<8;i++){float fi=float(i),a=a0+fi*2.4,r=R*sqrt((fi+.5)/8.);vec2 q=u+vec2(cos(a),sin(a))*r/uRes;vec2 q2=u-vec2(cos(a),sin(a))*r/uRes;float d=z-Z(q),e=z-Z(q2);float bend=d+e;ao+=smoothstep(.02,.14,bend*.5)*(1.-smoothstep(.6,1.5,max(d,e)));}c*=1.-clamp(ao/8.*uAO*1.25,0.,.72);}
  vec3 ray=vec3((u*2.-1.)*vec2(uTan*ar,uTan),-1.);float rl=length(ray);ray/=rl;float D=z*rl;
  float fg=1.-exp(-pow(D*uFogD,1.35));c=mix(c,uFogC,sky?min(fg,.55):fg);
  for(int i=0;i<6;i++){if(float(i)>=uLn)break;vec3 q=-uL[i].xyz;float b=dot(ray,q),k=dot(q,q)-b*b,sq=inversesqrt(max(k,.0004));float l=sq*(atan((D+b)*sq)-atan(b*sq));c+=uLc[i]*l*uL[i].w;}
  if(uRainK>.01){vec2 q=vec2((u.x-.5)*ar*uTan*2.+uYaw*1.2,(u.y-.5)*uTan*2.+uPitch);float s=0.;for(int i=0;i<4;i++){float fi=float(i),d=1.6+fi*fi*2.1;if(d<D)s+=layer(q,fi,d)*(.62-fi*.07);}vec3 lit=uHaze*.6+T(tBl2,u).rgb*1.6;c+=s*lit*.55;}
  c+=T(tBl,u).rgb*uBloom*.55+T(tBl2,u).rgb*uBloom*.75;
  c=aces(c*uExp*uTint);c=pow(c,vec3(1./2.2));float l=L(c);c=mix(vec3(l),c,uSat*(1.-.38*uCold));c=mix(c,(c-.5)*1.12+.5,uCold);c=mix(c,c*vec3(.88,.98,1.12),uCold*.8);return clamp(c,0.,1.);
}`;
const EXTRA = {
dof: /* glsl */`vec3 dofp(vec2 u){float b=smoothstep(.2,.52,abs(u.y-.5))*uDof;vec3 c=T(tA,u).rgb;if(b<.02)return c;vec3 s=c;float a0=h1(gl_FragCoord.xy+1.7)*6.28;for(int i=0;i<12;i++){float a=a0+float(i)*2.4;s+=T(tA,u+vec2(cos(a),sin(a))*sqrt((float(i)+.5)/12.)*b*uRes.y*.012/uRes).rgb;}return s/13.;}`,
ssr: /* glsl */`vec3 P(vec2 u,float z){return vec3((u*2.-1.)*vec2(uTan*uRes.x/uRes.y,uTan)*z,-z);}
void main(){vec2 u=vUv;vec4 c=T(tCol,u);vec4 n=T(tNrm,u);o=vec4(min(c.rgb,vec3(60.)),1.);if(dot(n.xyz,n.xyz)<.1||c.a<.06)return;float z=n.w+uD0;vec3 p=P(u,z),N=normalize(n.xyz),V=normalize(p),R=reflect(V,N);float F=.04+.96*pow(1.-max(dot(-V,N),0.),4.2);if(F*c.a<.02)return;
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float st=.05+z*.022,t=st*(.4+j);vec2 k=vec2(uTan*uRes.x/uRes.y,uTan);bool hit=false;vec2 h=u;
 for(int i=0;i<22;i++){vec3 q=p+R*t;if(q.z>-.06)break;vec2 w=q.xy/(-q.z)/k*.5+.5;if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)break;float d=-q.z-Z(w);if(d>0.&&d<st*1.9+.12){float a=t-st,b=t;for(int m=0;m<5;m++){float mid=(a+b)*.5;vec3 g=p+R*mid;h=g.xy/(-g.z)/k*.5+.5;if(-g.z>Z(h))b=mid;else a=mid;}hit=true;break;}t+=st;st*=1.21;}
 if(!hit)return;vec2 e=smoothstep(vec2(0.),vec2(.12),h)*smoothstep(vec2(1.),vec2(.88),h);float bl=(1.-c.a)*.03*min(1.,t*.3)+.0012;vec3 r=T(tCol,h).rgb*.4+T(tCol,h+vec2(0,bl)).rgb*.2+T(tCol,h-vec2(0,bl)).rgb*.2+T(tCol,h+vec2(bl*.4,0)).rgb*.1+T(tCol,h-vec2(bl*.4,0)).rgb*.1;
 o.rgb=mix(o.rgb,min(r,vec3(24.)),clamp(F*1.15,0.,.95)*c.a*e.x*e.y);}`,
bright: /* glsl */`void main(){vec2 e=1.5/uRes;vec3 c=vec3(0.);for(int x=0;x<3;x++)for(int y=0;y<3;y++)c+=min(T(tA,vUv+vec2(float(x)-1.,float(y)-1.)*e*1.4).rgb,vec3(18.));c/=9.;float l=L(c)*uExp;o=vec4(c*smoothstep(.75,2.6,l),1.);}`,
blur: /* glsl */`void main(){vec3 c=T(tA,vUv).rgb*.2;float w=.2;for(int i=1;i<9;i++){float g=exp(-float(i*i)/22.)*.2;c+=(T(tA,vUv+uDir*float(i)).rgb+T(tA,vUv-uDir*float(i)).rgb)*g;w+=2.*g;}o=vec4(c/w,1.);}`,
fx: /* glsl */`vec4 fin(vec3 k){vec3 c=mix(uFadeC,k,uFade);vec2 v=vUv-.5;c*=1.-uVig*dot(v,v);float g=h1(gl_FragCoord.xy*.71+fract(uT*7.))-.5;return vec4(c+g*(uGrain+.004),1.);}
void main(){vec2 e=1./uRes;vec3 m=T(tA,vUv).rgb;float a=L(T(tA,vUv+vec2(-1,-1)*e).rgb),b=L(T(tA,vUv+vec2(1,-1)*e).rgb),c=L(T(tA,vUv+vec2(-1,1)*e).rgb),d=L(T(tA,vUv+vec2(1,1)*e).rgb),l=L(m);float mn=min(l,min(min(a,b),min(c,d))),mx=max(l,max(max(a,b),max(c,d)));if(mx-mn<.05){o=fin(m);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float q=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03125,.0078));g=clamp(g*q,-8.,8.)*e;vec3 A=.5*(T(tA,vUv+g*(1./3.-.5)).rgb+T(tA,vUv+g*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(T(tA,vUv-g*.5).rgb+T(tA,vUv+g*.5).rgb);float lb=L(B);o=fin(lb<mn||lb>mx?A:B);}`,
};
const vert = 'out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

export class Post {
  constructor(r) {
    this.r = r; const N = THREE.NearestFilter, v = (x) => ({ value: x });
    this.rt = new THREE.WebGLRenderTarget(4, 4, { count: 2, type: THREE.HalfFloatType, minFilter: N, magFilter: N }); this.rt.textures[0].minFilter = this.rt.textures[0].magFilter = THREE.LinearFilter;
    this.t = Array.from({ length: 2 }, () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
    this.u = { tCol: v(this.rt.textures[0]), tNrm: v(this.rt.textures[1]), tA: v(null), tB: v(null), uVig: v(0.55), uCold: v(0), uRes: v(new THREE.Vector2()), uT: U.uTime, uD0: U.uD0, uTan: v(0.3), uFocus: v(20), uAO: v(1), uFade: v(1), uSat: v(1.2), uDof: v(0.6), uC: v(new THREE.Vector2(0.5, 0.5)), uHaze: v(new THREE.Color('#223')), uTint: v(new THREE.Color(1, 1, 1)), uFogC: v(new THREE.Color('#223')), uExp: v(1), uFogD: v(0.01), uRainK: v(0), uYaw: v(0), uPitch: v(0), uBloom: v(1), uGrain: v(0.028), uLn: v(0), uL: v(Array.from({ length: 6 }, () => new THREE.Vector4())), uLc: v(Array.from({ length: 6 }, () => new THREE.Color())), uDir: v(new THREE.Vector2()), tBl: v(null), tBl2: v(null), uFadeC: v(new THREE.Color(0, 0, 0)) };
    const H = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, type: THREE.HalfFloatType }); this.h = H(); this.b = [H(), H(), H(), H()]; this.u.tBl.value = this.b[0].texture; this.u.tBl2.value = this.b[2].texture;
    this.m = {};
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q);
  }
  mat(k) {
    if (this.m[k]) return this.m[k]; const main = (n) => `void main(){o=vec4(${n}(vUv),1.);}`, src = k === 'real' ? REAL + main('real') : EXTRA[k] + (k === 'dof' ? main('dofp') : '');
    return (this.m[k] = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vert, fragmentShader: common + '\n' + src, uniforms: this.u, depthTest: false, depthWrite: false }));
  }
  size(w, h) { this.rt.setSize(w, h); this.t.forEach((t) => t.setSize(w, h)); this.h.setSize(w, h); const q = (x) => Math.max(2, Math.round(x)); this.b.forEach((t, i) => t.setSize(q(w / (i < 2 ? 4 : 16)), q(h / (i < 2 ? 4 : 16)))); this.u.uRes.value.set(w, h); }
  pass(k, to, a) { this.q.material = this.mat(k); this.u.tA.value = a?.texture || null; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  async warm() { for (const k of ['ssr', 'bright', 'blur', 'real', 'dof', 'fx']) { this.q.material = this.mat(k); await this.r.compileAsync(this.sc, this.cam); } }
  render(scene, cam, target = null) {
    const r = this.r, u = this.u, t = this.t, b = this.b, d = u.uDir.value; u.uTan.value = Math.tan((cam.fov * Math.PI) / 360);
    r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); r.render(scene, cam);
    const bl = (a, c, k) => { d.set(k / a.width, 0); this.pass('blur', c, a); d.set(0, k / a.height); this.pass('blur', a, c); };
    this.pass('ssr', this.h); this.pass('bright', b[0], this.h); bl(b[0], b[1], 1); this.pass('blur', b[2], b[0]); bl(b[2], b[3], 1.4);
    this.pass('real', t[0], this.h); if (u.uDof.value > 0.01) { this.pass('dof', t[1], t[0]); this.pass('fx', target, t[1]); } else this.pass('fx', target, t[0]);
  }
}
