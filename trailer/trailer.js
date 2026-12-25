// Dibuja el video cuadro por cuadro, siempre igual. window.frame(toma, n) devuelve un JPEG en base64.
import '@fontsource-variable/bricolage-grotesque';
import { engine } from '../src/fp.js'; import { ZONES } from '../src/zones.js'; import { CLIPS } from './clips.js'; import { ease, clamp } from '../src/kit.js';
window.__keep = 1; const FPS = 30, q = new URLSearchParams(location.search), W = +(q.get('w') || 1920), H = (W * 9) / 16, K = W / 1920, E = engine(document.getElementById('c')); E.size(W, H);
const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); const F = (w, s) => (g.font = `${w} ${s * K}px "Bricolage Grotesque Variable"`);
let S = null, cur = null, t = 8, n = -1;
const sign = (x, y, w, h, on) => { g.fillStyle = on ? '#fff' : '#0b7a4b'; g.beginPath(); g.roundRect(x, y, w, h, 8 * K); g.fill(); if (!on) { g.strokeStyle = '#fff'; g.lineWidth = 3 * K; g.beginPath(); g.roundRect(x + 5 * K, y + 5 * K, w - 10 * K, h - 10 * K, 5 * K); g.stroke(); } };
const fade = (T, a, b, f = 0.3) => clamp((T - a) / f) * clamp((b - T) / f);
function text(c, T) {
  g.textBaseline = 'alphabetic'; g.shadowColor = 'transparent';
  if (c.name) { const a = fade(T, 0.25, 4.2); if (a > 0) { F(800, 46); const w = g.measureText(c.name).width; g.globalAlpha = a; sign(80 * K, 80 * K, w + 72 * K, 96 * K); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(c.name, 116 * K, 144 * K); } }
  for (const [a, b, kind, s, opts, ok, at] of c.txt || []) { const v = fade(T, a, b); if (v <= 0) continue; g.globalAlpha = v; g.fillStyle = '#fff'; g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 22 * K;
    if (kind === 'sub') { F(650, 44); g.fillText(s, W / 2, H - 92 * K); } else if (kind === 'big') { F(800, 118); g.letterSpacing = `${-3.4 * K}px`; s.split('\n').forEach((l, i, L) => g.fillText(l, W / 2, H / 2 + (i - (L.length - 1) / 2) * 122 * K + (40 + (opts || 0)) * K)); g.letterSpacing = '0px'; }
    else { F(800, 62); g.fillText(s, W / 2, H - 290 * K); g.shadowColor = 'transparent'; const w = 540 * K, gap = 24 * K, x0 = (W - w * 3 - gap * 2) / 2; opts.forEach((p, i) => { const on = i === ok && T > at, x = x0 + i * (w + gap), y = H - 236 * K; sign(x, y, w, 140 * K, on); g.fillStyle = on ? '#075636' : '#fff'; g.textAlign = 'left'; F(800, 52); g.fillText(i + 1, x + 30 * K, y + 88 * K); F(700, 33); g.fillText(p, x + 80 * K, y + 82 * K); }); }
    g.shadowColor = 'transparent'; } g.globalAlpha = 1;
}
function endCard(T) { const a = ease(T / 0.5); g.fillStyle = '#0b7a4b'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 12 * K; g.strokeRect(44 * K, 44 * K, W - 88 * K, H - 88 * K); g.globalAlpha = a; g.fillStyle = '#fff'; g.textAlign = 'left'; F(800, 300); g.letterSpacing = `${-13 * K}px`; g.fillText('Meeting', 120 * K, 420 * K); g.fillText('Point', 120 * K, 670 * K); g.letterSpacing = '0px'; F(650, 46); g.fillText('Five emergencies in first person. Free, in your browser.', 130 * K, 800 * K); F(800, 46); g.fillText('meeting-point-game.vercel.app', 130 * K, 870 * K); F(550, 32); g.fillText('Design and code: Juan José Holguín. A learning game, not official training.', 130 * K, 960 * K); g.globalAlpha = 1; }
const at = (c, k, T, d) => (typeof c[k] === 'function' ? c[k](T) : d);
async function open(c) {
  cur = c; n = -1; t = 8; if (c.end) return; if (S?.zid !== c.z) { if (S) S.root.visible = false; E.lamps = []; const s = await ZONES[c.z](E); s.lamps = E.lamps; s.zid = c.z; S = s; } S.root.visible = true; await E.mood({ ...S.mood }); E.indoor = !!S.indoor; S.reset?.(); if (!S.reset) S.hz = S.hzT = S.mess = S.messT = 0; Object.assign(S, c.set || {}); if (c.preHz) S.hzT = c.preHz; place(c, 0); for (let i = 0; i < (c.pre || 0) * FPS; i++) { t += 1 / FPS; S.up?.(1 / FPS, t); } S.messT = 0;
}
const place = (c, T) => { const v = c.cam(T); Object.assign(E.eye, { x: v[0], y: v[1], z: v[2], yaw: v[3], pitch: v[4], roll: 0 }); E.fov = v[5]; };
window.frame = async (id, k, save = true) => {
  await document.fonts.load('800 60px "Bricolage Grotesque Variable"'); const c = CLIPS.find((x) => x.id === id); if (cur !== c) await open(c);
  while (n < k) { n++; const T = n / FPS; if (c.end) continue; const ts = at(c, 'ts', T, 1), dt = ts / FPS; if (c.hz) S.hzT = c.hz(T); if (c.mess) S.messT = c.mess(T); t += dt; S.up?.(dt, t); if (c.rain !== undefined) E.rain = c.rain; if (ts < 0.2) E.shake = 0; E.post.u.uCold.value = 1 - ts; place(c, T); }
  const T = k / FPS; if (!save) return ''; if (c.end) endCard(T); else { E.busy = true; E.dirty = 2; E.render(t); g.drawImage(E.r.domElement, 0, 0, W, H); const v = clamp(T / 0.18) * clamp((c.d - T) / 0.18); if (v < 1) { g.fillStyle = `rgba(0,0,0,${1 - v})`; g.fillRect(0, 0, W, H); } text(c, T); }
  return o.toDataURL('image/jpeg', 0.93).slice(23);
};
window.CLIPS = CLIPS;

// Banda sonora: la misma clase de sonido del juego, en un contexto sin tiempo real
import { Sound } from '../src/audio.js';
window.audio = async () => {
  const off = {}; let T0 = 0; for (const c of CLIPS) { off[c.id] = T0; T0 += c.d; } const sr = 48000, x = new OfflineAudioContext(2, Math.ceil((T0 + 0.6) * sr), sr), s = new Sound(x), { a, b, c, d, e, f, g: w, h, i } = off; s.out.gain.setValueAtTime(0, 0); s.out.gain.linearRampToValueAtTime(0.95, 0.6); s.out.gain.setValueAtTime(0.95, i + 2.6); s.out.gain.linearRampToValueAtTime(0, i + 4.4);
  const steps = (from, to, wet) => { for (let t = from; t < to; t += 0.52) s.step(wet, t); };
  s.mix({ rain: 1, rainlow: 0.8, stream: 0.15 }, 0, 0.05); steps(0.5, 5.2, true); s.radio(0.9, 3.4); s.thunder(3.4, 0.4); s.freeze(true, 5.4); s.ui(true, 11.0); s.freeze(false, 12.2); s.mix({ rain: 1, rainlow: 0.9, stream: 0.8 }, 12.3, 0.8); s.thunder(12.9, 0.55);
  s.mix({ rain: 0.8, rainlow: 0.7, stream: 1 }, b, 0.1); steps(b + 0.2, b + 4.2, true);
  s.mix({ room: 0.6 }, c, 0.06); s.mix({ room: 0.5, quake: 1 }, c + 2.3, 0.35); for (const [t, v] of [[3.1, 0.35], [4.0, 0.5], [4.9, 0.4], [5.7, 0.55], [6.6, 0.4], [7.6, 0.5], [8.5, 0.35]]) s.crash(c + t, v); s.mix({ room: 0.6 }, c + 9.3, 0.5); s.crash(c + 10.3, 0.15);
  s.mix({ rain: 0.75, rainlow: 0.5, mud: 1, quake: 0.25 }, d, 0.12); s.crash(d + 1.6, 0.4); s.crash(d + 3.1, 0.45); s.mix({ rain: 0.75, rainlow: 0.5, stream: 0.4, mud: 0.3 }, d + 6.2, 0.5);
  s.mix({ wind: 0.8, volcano: 0.9 }, e, 0.12); s.boom(e + 0.3, 0.8); s.boom(e + 4.4, 0.45); steps(e + 0.4, e + 7.2, false);
  s.mix({ sea: 0.35, wind: 0.35 }, f, 0.12); s.mix({ sea: 0.8, wind: 0.3 }, w, 0.1); s.mix({ sea: 1.9, quake: 0.3, wind: 0.3 }, w + 1, 1.3); s.crash(w + 5.2, 0.3);
  s.mix({ wind: 0.16 }, h, 0.2); steps(h + 0.3, h + 6.6, true); s.mix({}, i, 0.2);
  let k = 0; for (let t = 0; t < a + 5.4 - 1; t += 4) s.bar('calm', k++, t, 4); for (let t = 12.2; t < h - 0.5; t += 4) s.bar('tense', k++, t, 4); k = 0; for (let t = h; t < T0 - 1; t += 4) s.bar('home', k++, t, 4);
  const buf = await x.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length, v = new DataView(new ArrayBuffer(44 + n * 4)), W2 = (o2, z) => [...z].forEach((q2, j) => v.setUint8(o2 + j, q2.charCodeAt(0))); let pk = 0; for (let j = 0; j < n; j++) pk = Math.max(pk, Math.abs(L[j]), Math.abs(R[j])); const m = 0.94 / pk;
  W2(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); W2(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); W2(36, 'data'); v.setUint32(40, n * 4, true); for (let j = 0; j < n; j++) { v.setInt16(44 + j * 4, L[j] * m * 32767, true); v.setInt16(46 + j * 4, R[j] * m * 32767, true); }
  const by = new Uint8Array(v.buffer); let z = ''; for (let j = 0; j < by.length; j += 32768) z += String.fromCharCode(...by.subarray(j, j + 32768)); return btoa(z);
};
