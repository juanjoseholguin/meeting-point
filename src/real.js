// Materiales reales: texturas CC0 con agua encima (charcos, gotas y ondas) para la primera persona.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { U, rng, Q } from './kit.js';

export const RU = { uWet: { value: 0 }, uPud: { value: 0.5 }, uRain: { value: 0 }, uNoise: { value: null }, uAsh: { value: 0 } };
{ // ruido suave que se repite
  const n = 256, d = new Uint8Array(n * n * 4), r = rng(91), oct = [4, 8, 16, 32, 64]; const L = oct.map((k) => Array.from({ length: 3 }, () => Float32Array.from({ length: k * k }, () => r())));
  const s = (g, k, x, y) => { const X = x * k, Y = y * k, i = Math.floor(X), j = Math.floor(Y); let u = X - i, v = Y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const G = (a, b) => g[(b % k) * k + (a % k)]; return (G(i, j) * (1 - u) + G(i + 1, j) * u) * (1 - v) + (G(i, j + 1) * (1 - u) + G(i + 1, j + 1) * u) * v; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let c = 0; c < 3; c++) { let v = 0, a = 0.5; oct.forEach((k, o) => { v += a * s(L[o][c], k, x / n, y / n); a *= 0.55; }); d[(y * n + x) * 4 + c] = Math.min(255, (v / 1.056) * 255); d[(y * n + x) * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; RU.uNoise.value = t;
}
const HEAD = /* glsl */`
layout(location=1) out highp vec4 gNrm;
varying float vGlow; varying vec3 vW; varying vec3 vWN; uniform sampler2D uNoise; uniform float uTime,uWet,uPud,uRain,uAsh; uniform highp float uD0;
float hh(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec2 rip(vec2 p){vec2 o=vec2(0);for(int l=0;l<2;l++){vec2 q=p*(l==0?3.1:4.7)+float(l)*7.3;vec2 c=floor(q),f=fract(q)-.5;float r=hh(c+float(l)*13.),t=fract(uTime*(.9+r*.5)+r*7.);if(hh(c+floor(uTime*(.9+r*.5)+r*7.)*1.7)>uRain)continue;vec2 d=f-(vec2(hh(c+3.),hh(c+9.))-.5)*.4;float s=length(d),w=(s-t*.42);o+=d/max(s,.01)*sin(w*62.)*exp(-w*w*620.)*(1.-t);}return o;}`;
export function rwire(m, o = {}) {
  m.defines = { ...(m.defines || {}), ...(o.id ? { A_ID: 1 } : {}), ...(o.wet ? { WETK: (+o.wet).toFixed(2) } : {}), ...(o.water ? { WATER: 1 } : {}), ...(o.sway ? { SWAY: 1 } : {}) };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, RU, { uTime: U.uTime, uD0: U.uD0, uWv: o.wave || { value: 1 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      #ifdef A_ID
      attribute float aGlow;
      #endif
      varying float vGlow; varying vec3 vW; varying vec3 vWN; uniform float uTime; uniform float uWv;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef SWAY
        { vec3 wo=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; float hy=max(0.,transformed.y); transformed.xz+=vec2(sin(uTime*1.7+wo.x*2.+transformed.y*3.),cos(uTime*1.3+wo.z*2.+transformed.x*4.))*.018*hy; }
      #endif
      #ifdef WATER
        { vec4 w0=modelMatrix*vec4(transformed,1.); transformed.z+=(sin(w0.x*.55+uTime*1.1)*.5+sin(w0.z*.8-uTime*.9+w0.x*.2)*.5+sin(w0.x*1.7+w0.z*1.3+uTime*1.9)*.2)*.05*uWv; }
      #endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
        wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
      #endif
      vW=(modelMatrix*wp).xyz; vWN=mat3(modelMatrix)*wn;
      #ifdef A_ID
        vGlow=aGlow;
      #else
        vGlow=0.;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD)
            .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 gn=normalize(vWN); 
      #ifdef WATER
        vec2 p=vW.xz; vec3 a=texture(uNoise,p*.09+uTime*vec2(.012,.007)).rgb,b=texture(uNoise,p*.23-uTime*vec2(.017,-.013)).rgb,c=texture(uNoise,p*.71+uTime*vec2(-.03,.02)).rgb;
        vec2 g=((a.rg-.5)*.5+(b.gb-.5)*.4+(c.rb-.5)*.25)*WATER_K+rip(p)*.22; normal=normalize((viewMatrix*vec4(normalize(vec3(g.x,1.,g.y)),0.)).xyz);
      #endif
      #ifdef WETK
        float up=smoothstep(.5,.93,gn.y); vec3 nz=texture(uNoise,vW.xz*.052).rgb; float nb=texture(uNoise,vW.xz*.31).g, W=uWet*WETK;
        float lvl=nz.r*.72+nz.g*.16+nb*.12; float pud=up*smoothstep(.66-uPud*.32,.72-uPud*.32,lvl)*W; float dmp=W*mix(.55*smoothstep(.3,.62,texture(uNoise,vec2((vW.x+vW.z)*.23,vW.y*.035)).b),.92,up);
        diffuseColor.rgb*=mix(1.,.40,dmp)*mix(1.,.62,pud); roughnessFactor=mix(roughnessFactor,roughnessFactor*.48,dmp); roughnessFactor=mix(roughnessFactor,.035,pud);
        vec2 rp=rip(vW.xz)*.20+(texture(uNoise,vW.xz*.6+uTime*.03).rg-.5)*.022; vec3 pn=normalize((viewMatrix*vec4(normalize(vec3(rp.x,1.,rp.y)),0.)).xyz); normal=normalize(mix(normal,pn,pud));
        float as=uAsh*smoothstep(.45,.8,gn.y)*smoothstep(.25,.5,nb*.6+nz.b*.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.285,.28)*(.8+.4*nb),as); roughnessFactor=mix(roughnessFactor,.97,as);
      #endif
      }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vGlow;')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      gl_FragColor.a=clamp(1.-roughnessFactor/.42,0.,1.); gNrm=vec4(normal,vViewPosition.z-uD0);`);
    if (o.water) s.fragmentShader = s.fragmentShader.replaceAll('WATER_K', (o.k ?? 1).toFixed(2));
  };
  m.customProgramCacheKey = () => 'rw' + JSON.stringify(o.water ? o.k ?? 1 : 0); m.needsUpdate = true; return m;
}
export const manager = new THREE.LoadingManager();
const TL = new THREE.TextureLoader(manager), cache = {};
const tex = (f, srgb) => { const t = TL.load(`/a/t/${f}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Q.low ? 2 : 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
// clave: "textura" o "textura#color*brillo"
export const DEF = {}; // nombre → { t, c, s (metros por repetición), wet, r }
export function mat(k) {
  if (cache[k]) return cache[k]; const d = DEF[k]; if (!d) throw new Error('material ' + k);
  const m = new THREE.MeshStandardMaterial({ color: d.c || '#fff', roughness: d.r ?? 1, metalness: d.m ?? (d.t ? 1 : 0), vertexColors: true, side: d.side || THREE.FrontSide, envMapIntensity: d.e ?? 1 }); if (d.k) m.color.multiplyScalar(d.k);
  if (d.t) { m.map = cache['T' + d.t] ||= tex(d.t + '_d', true); m.normalMap = cache['N' + d.t] ||= tex(d.t + '_n'); const a = (cache['A' + d.t] ||= tex(d.t + '_a')); m.roughnessMap = m.metalnessMap = a; if (!d.nm) m.metalness = 0; m.normalScale.setScalar(d.n ?? 1); }
  if (d.map) { m.map = d.map; m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 4; if (d.em) { m.emissiveMap = d.map; m.emissive.set('#fff'); m.emissiveIntensity = d.em; } }
  if (d.alpha) { m.alphaTest = d.alpha; m.side = THREE.DoubleSide; }
  return (cache[k] = rwire(m, { id: true, wet: d.wet ?? 0, sway: d.sway }));
}
const M4 = new THREE.Matrix4(), Eu = new THREE.Euler(), Qt = new THREE.Quaternion(), V = new THREE.Vector3(), V1 = new THREE.Vector3(1, 1, 1), Co = new THREE.Color();
export class R { // junta piezas por material; las texturas se proyectan en metros para que casen
  constructor() { this.g = {}; this.stack = []; }
  push(x, y, z, ry, fn) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V1); this.stack.unshift(m); fn(this); this.stack.shift(); return this; }
  add(k, geo, x = 0, y = 0, z = 0, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); M4.compose(V.set(x, y, z), Qt.setFromEuler(Eu.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), V1); g.applyMatrix4(M4);
    const p = g.attributes.position, nn = g.attributes.normal, n = p.count, d = DEF[k]; if (!d) throw new Error('material ' + k); const S = d.s || 1;
    if (!o.uv) { const uv = new Float32Array(n * 2), ou = o.ou ?? 0, sw = o.swap; for (let i = 0; i < n; i++) { const X = Math.abs(nn.getX(i)), Y = Math.abs(nn.getY(i)), Zz = Math.abs(nn.getZ(i)); let a, c; if (Y >= X && Y >= Zz) { a = p.getX(i); c = -p.getZ(i); } else if (X > Zz) { a = p.getZ(i) * -Math.sign(nn.getX(i)); c = p.getY(i); } else { a = p.getX(i) * Math.sign(nn.getZ(i)); c = p.getY(i); } uv[i * 2] = (sw ? c : a) / S + ou; uv[i * 2 + 1] = (sw ? a : c) / S; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
    for (const m of this.stack) g.applyMatrix4(m);
    const C = new Float32Array(n * 3), W = new Float32Array(n).fill(o.glow || 0); Co.set(o.c || '#fff'); const v = o.v ? 1 + (Math.sin(x * 12.9 + z * 78.2 + y * 3) % 1) * o.v : 1; for (let i = 0; i < n; i++) { C[i * 3] = Co.r * v; C[i * 3 + 1] = Co.g * v; C[i * 3 + 2] = Co.b * v; }
    g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aGlow', new THREE.BufferAttribute(W, 1)); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aGlow'].includes(a)) g.deleteAttribute(a); g.morphAttributes = {};
    (this.g[k] ||= []).push(g); return this;
  }
  box(k, w, h, d, x, y, z, o) { return this.add(k, new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), x, y, z, o); }
  cyl(k, r1, r2, h, x, y, z, o = {}) { return this.add(k, new THREE.CylinderGeometry(r1, r2, h, o.n ?? 16).translate(0, h / 2, 0), x, y, z, o); }
  tube(k, pts, r, o = {}) { return this.add(k, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), o.n ?? 20, r, o.k ?? 6), 0, 0, 0, o); }
  plane(k, w, h, x, y, z, o = {}) { return this.add(k, new THREE.PlaneGeometry(w, h, o.nx || 1, o.ny || 1), x, y, z, { uv: true, ...o }); }
  ground(k, w, d, x, y, z, fn, o = {}) { const g = new THREE.PlaneGeometry(w, d, o.nx || 40, o.nz || 40).rotateX(-Math.PI / 2); if (fn) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, fn(p.getX(i) + x, p.getZ(i) + z)); g.computeVertexNormals(); } return this.add(k, g, x, y, z, { flat: true, ...o }); }
  build(o = {}) { const G = new THREE.Group(); for (const k in this.g) { const geo = mergeGeometries(this.g[k]); this.g[k].forEach((q) => q.dispose()); const m = new THREE.Mesh(geo, mat(k)); m.castShadow = !(DEF[k].nocast || o.nocast); m.receiveShadow = true; G.add(m); } this.g = {}; return G; }
}
const GL = new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder), mods = {};
const mc = new Map();
export const model = (k, wet = 0.8) => (mods[k] ||= GL.loadAsync(`/a/m/${k}.glb`).then(({ scene }) => {
  scene.traverse((m) => { if (!m.isMesh) return; const a = m.material; if (!mc.has(a)) { const c = a.clone(); if (c.transmission) { c.transmission = 0; c.color.multiplyScalar(0.35); c.roughness = 0.08; } if (a.transparent || a.alphaMode === 'BLEND') { c.transparent = false; c.depthWrite = true; if (/grass|leaf|fern|shrub/.test(k + a.name)) c.alphaTest = 0.4; else { c.color.multiplyScalar(0.35); c.roughness = 0.08; } } if (c.alphaTest > 0) { c.side = THREE.DoubleSide; c.alphaTest = 0.4; } mc.set(a, rwire(c, { wet, sway: /grass|fern|shrub/.test(k) })); } m.material = mc.get(a); m.castShadow = m.receiveShadow = true; });
  const bx = new THREE.Box3().setFromObject(scene); scene.userData.box = bx; return scene;
}));
// Copia un objeto apoyado en el piso: s = escala, o h = alto deseado en metros
export async function place(parent, k, x, y, z, ry = 0, o = {}) {
  const s = await model(k), c = s.clone(), b = s.userData.box, sc = o.h ? o.h / (b.max.y - b.min.y) : o.s || 1, g = new THREE.Group(); c.position.set(-(b.min.x + b.max.x) / 2, o.raw ? 0 : -b.min.y, -(b.min.z + b.max.z) / 2); if (o.only) c.traverse((m) => { if (m.isMesh && !o.only.test(m.name)) m.visible = false; });
  g.add(c); g.scale.setScalar(sc); g.position.set(x, y, z); g.rotation.set(o.rx || 0, ry, o.rz || 0); if (o.name) g.name = o.name; parent.add(g); return g;
}
// Muchas copias iguales (pasto, helechos, piedras)
export async function scatter(parent, k, list) {
  const s = await model(k), b = s.userData.box, D = new THREE.Object3D(), T = new THREE.Matrix4().makeTranslation(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); s.updateMatrixWorld(true);
  const o = new THREE.Group(); s.traverse((m) => { if (!m.isMesh) return; const I = new THREE.InstancedMesh(m.geometry, m.material, list.length); list.forEach(([x, y, z, sc, ry = 0, rx = 0], i) => { D.position.set(x, y, z); D.rotation.set(rx, ry, 0); D.scale.setScalar(sc); D.updateMatrix(); I.setMatrixAt(i, D.matrix.clone().multiply(T).multiply(m.matrixWorld)); }); I.castShadow = !/grass/.test(k); I.receiveShadow = true; I.frustumCulled = false; o.add(I); }); parent.add(o); return o;
}
export function water(w, d, o = {}) { const wave = { value: o.wave ?? 1 }; const m = rwire(new THREE.MeshStandardMaterial({ color: o.c || '#0d1614', roughness: 0.06, metalness: 0 }), { water: true, k: o.k ?? 1, wave }); const g = new THREE.Mesh(new THREE.PlaneGeometry(w, d, o.n || 60, o.n || 60), m); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; g.userData.wave = wave; return g; }
export function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
