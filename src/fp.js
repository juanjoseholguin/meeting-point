// Motor en primera persona: cámara, luces, cielo HDR, lluvia y las pasadas de imagen.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { U, Q, clamp, damp, lerp } from './kit.js';
import { RU, manager } from './real.js';
import { Post } from './post.js';
export function engine(canvas, { low = false } = {}) {
  Q.low = low; const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.__keep }); r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(68, 1, 0.05, 900), post = new Post(r); cam.rotation.order = 'YXZ'; scene.add(cam);
  const pm = new THREE.PMREMGenerator(r), hl = new HDRLoader(manager), hs = {};
  // cúpula: imagen HDR + volcán y su columna, si la escena lo pide
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 32), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: { t: { value: null }, k: { value: 1 }, rot: { value: 0 }, uTime: U.uTime, vol: { value: 0 }, vd: { value: new THREE.Vector2(0, 0.3) }, tint: { value: new THREE.Color(1, 1, 1) }, uNoise: RU.uNoise, flash: { value: 0 }, uXR: { value: 0 } },
    vertexShader: 'out vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `precision highp float; in vec3 d; uniform sampler2D t,uNoise; uniform float k,rot,uTime,vol,flash,uXR; uniform vec2 vd; uniform vec3 tint; layout(location=0) out vec4 o; layout(location=1) out vec4 a;
    float fb(vec2 p){return texture(uNoise,p).r*.5+texture(uNoise,p*2.3+.3).g*.3+texture(uNoise,p*5.1+.7).b*.2;}
    void main(){ vec3 n=normalize(d); float az=atan(n.z,n.x)+rot; vec2 uv=vec2(az/6.28318+.5, 1.-acos(clamp(n.y,-1.,1.))/3.14159); vec3 c=textureLod(t,uv,0.).rgb*k*tint; c=min(c,vec3(30.));
      if(vol>.001){ float x=atan(n.z,n.x)-vd.x; x=mod(x+3.14159,6.28318)-3.14159; float y=n.y-vd.y; float drift=max(y,0.); float cx=x-drift*drift*.9; float w=.05+max(y,0.)*.8+pow(max(y,0.),2.)*1.1; vec2 q=vec2(cx*.55,y*.5-uTime*.012); float f=fb(q*1.1+fb(q*.7+uTime*.004)*.35); float e=abs(cx)/w; float dn=smoothstep(1.1,.55,e+(f-.5)*1.9)*smoothstep(-.01,.03,y)*vol;
        float l=fb(q*1.1+vec2(.018,.022)+fb(q*.7+uTime*.004)*.35); float lit=clamp(.5+(f-l)*7.,0.,1.); vec3 ash=mix(vec3(.030,.026,.028),vec3(.24,.19,.17),lit*(.35+.65*smoothstep(0.,.5,y))); ash+=vec3(1.9,.42,.07)*exp(-max(y,0.)*13.)*(.35+.65*lit); ash+=flash*vec3(.8,.7,1.)*smoothstep(.45,.6,f)*.8; c=mix(c,ash,clamp(dn,0.,1.)); c+=vec3(.9,.22,.04)*exp(-length(vec2(x,y)*vec2(1.,1.2))*7.)*vol*.35; }
      c+=flash*vec3(.05,.06,.09); if(uXR>0.){ c*=uXR*.6; c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); c=pow(c,vec3(1./2.2)); o=vec4(c,1.); } else o=vec4(c,0.); a=vec4(0.); }` })); sky.frustumCulled = false; sky.renderOrder = -5; scene.add(sky);
  const sun = new THREE.DirectionalLight('#fff', 1); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3; scene.add(sun, sun.target);
  const torch = new THREE.SpotLight('#fff1d8', 0, 26, 0.5, 0.75, 1.5); torch.castShadow = !low; torch.shadow.mapSize.setScalar(1024); torch.shadow.camera.near = 0.3; torch.shadow.bias = -0.002; torch.position.set(0.22, -0.2, 0.1); torch.target.position.set(0, -0.12, -5); cam.add(torch, torch.target);
  const E = { r, scene, cam, post, sky, sun, torch, U, RU, low, lamps: [], shake: 0, dirty: 3, n: 0, busy: false, eye: { x: 0, y: 1.62, z: 0, yaw: 0, pitch: 0, roll: 0 }, fov: 68, zone: null, L: { exp: 1 } };
  E.size = (w, h, dpr = 1) => { const W = Math.round(w * dpr), H = Math.round(h * dpr); r.setPixelRatio(1); r.setSize(W, H, false); post.size(W, H); cam.aspect = w / h; };
  E.hdr = (n) => (hs[n] ||= hl.loadAsync(`/a/h/${n}.hdr`).then((t) => { t.mapping = THREE.EquirectangularReflectionMapping; t.wrapS = THREE.RepeatWrapping; const env = pm.fromEquirectangular(t).texture; return { t, env }; }));
  // aplica la atmósfera de un lugar
  E.mood = async (m) => {
    const h = await E.hdr(m.hdr); E.L = m; const s = sky.material.uniforms; s.t.value = h.t; s.k.value = m.sky ?? 1; s.rot.value = m.rot || 0; s.tint.value.set(m.skyTint || '#fff'); s.vol.value = 0; scene.environment = h.env; scene.environmentIntensity = m.env ?? 1; scene.environmentRotation.set(0, m.rot || 0, 0);
    sun.color.set(m.sun?.[0] || '#fff'); sun.intensity = m.sun?.[1] || 0; sun.visible = !!m.sun; const d = m.sun?.[2] || [1, 2, 1]; E.sunD = new THREE.Vector3(...d).normalize(); E.sunS = m.sun?.[3] || 20; E.sunC = m.sunC;
    const u = post.u; u.uExp.value = m.exp ?? 1; u.uFogC.value.set(m.fog?.[0] || '#000').multiplyScalar(m.fog?.[2] ?? 1); u.uFogD.value = m.fog?.[1] ?? 0.005; u.uHaze.value.set(m.haze || '#445'); u.uSat.value = m.sat ?? 1.08; u.uTint.value.set(m.tint || '#fff'); u.uBloom.value = m.bloom ?? 1; RU.uWet.value = m.wet ?? 0; RU.uPud.value = m.pud ?? 0.5; E.rain = m.rain ?? 0; RU.uAsh.value = 0; torch.intensity = m.torch ?? 0; torch.visible = !!m.torch; E.dirty = 3;
  };
  { const g = r.getContext(), d = g.getExtension('WEBGL_debug_renderer_info'), n = d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : ''; E.weak = low || /intel|uhd|iris|vega|radeon\(tm\) graphics|swiftshader|mali|adreno/i.test(n); }
  E.warm = async () => { await post.warm(); await r.compileAsync(scene, cam); };
  E.rain = 0; const v = new THREE.Vector3(), M = new THREE.Matrix4();
  E.light = (p, yaw) => { if (!sun.visible) return; const S = E.sunS, sc = sun.shadow.camera; v.copy(p); if (E.sunC) v.set(...E.sunC); else { v.x += -Math.sin(yaw) * S * 0.6; v.z += -Math.cos(yaw) * S * 0.6; } const tx = (S * 2) / sun.shadow.mapSize.x, q = tx * Math.max(1, Math.round((S * 0.1) / tx)); v.x = Math.round(v.x / q) * q; v.z = Math.round(v.z / q) * q; if (sun.target.position.distanceToSquared(v) > 1e-6) E.dirty = Math.max(E.dirty, 1); sun.target.position.copy(v); sun.position.copy(v).addScaledVector(E.sunD, 60); if (sc.right !== S) { sc.left = sc.bottom = -S; sc.right = sc.top = S; sc.near = 1; sc.far = 130; sc.updateProjectionMatrix(); } };
  E.render = (t) => {
    U.uTime.value = t; U.uD0.value = 0; const e = E.eye, k = E.shake; cam.position.set(e.x + Math.sin(t * 31) * 0.018 * k, e.y + Math.sin(t * 43) * 0.022 * k, e.z + Math.sin(t * 37 + 1) * 0.018 * k); cam.rotation.set(e.pitch + Math.sin(t * 27) * 0.013 * k, e.yaw + Math.sin(t * 21) * 0.011 * k, (e.roll || 0) + Math.sin(t * 19) * 0.016 * k); cam.fov = E.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    E.light(cam.position, e.yaw); if (E.dirty > 0 || ++E.n >= (E.busy ? 3 : 14)) { E.dirty--; E.n = 0; r.shadowMap.needsUpdate = true; if (E.dirty < 0) E.dirty = 0; }
    const u = post.u; RU.uRain.value = Math.min(1, E.rain); u.uRainK.value = E.indoor ? 0 : E.rain; u.uYaw.value = -e.yaw; u.uPitch.value = e.pitch; u.uAO.value = E.L.ao ?? 1; u.uDof.value = E.dof ?? 0;
    M.copy(cam.matrixWorldInverse); const near = E.lamps.filter((l) => l.on !== false).map((l) => [l, l.p.distanceToSquared(cam.position)]).sort((a, b) => a[1] - b[1]).slice(0, 6); u.uLn.value = near.length; near.forEach(([l], i) => { v.copy(l.p).applyMatrix4(M); u.uL.value[i].set(v.x, v.y, v.z, l.k); u.uLc.value[i].copy(l.c).multiplyScalar(l.f ?? 1); });
    r.info.reset(); post.render(scene, cam, E.target || null);
  };
  // farola o ventana: luz puntual + halo en la niebla
  E.lamp = (p, c, i, dist = 14, halo = 0.012, parent = scene, light = true) => { const l = { p: new THREE.Vector3(...p), c: new THREE.Color(c), k: halo, f: 1 }; if (light) { l.l = new THREE.PointLight(c, i, dist, 1.7); l.l.position.set(...p); parent.add(l.l); } E.lamps.push(l); return l; };
  return E;
}
