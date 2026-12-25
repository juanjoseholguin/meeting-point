// Guion del video: cada toma usa los lugares del juego. T = segundos dentro de la toma.
import { ease, clamp, lerp } from '../src/kit.js';
const go = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), walk = (T, k = 1) => Math.sin(T * 7.4) * 0.02 * k;
// cam(T) → [x, altura del ojo, z, yaw, pitch, fov]
export const CLIPS = [
  { id: 'a', z: 'flood', d: 15, name: 'Flood', ts: (T) => 1 - ease((T - 5.4) / 0.35) + ease((T - 12.2) / 0.5), rain: 1, hz: (T) => (T > 12.2 ? 0.5 : 0),
    cam: (T) => { const w = ease(T / 5.6), o = ease((T - 5.6) / 6.6); return [lerp(0.4, 0.25, w) - o * 1.5, 1.62 + walk(T, T < 5.4 ? 1 : 0) + o * 0.12, lerp(13.4, 9.4, w) - o * 0.5, 0.05 - o * 0.32, 0.03 + o * 0.04, 62 - o * 4]; },
    txt: [[0.9, 4.9, 'sub', 'Radio: the river is rising. If you live on the lower street, move up now.'], [6.0, 8.3, 'big', 'When it is time to decide,\ntime stops.'], [8.6, 12.2, 'ask', 'The river is about to overflow. What now?', ['Wait and watch the river', 'Go to higher ground now', 'Move the car first'], 1, 11.0]] },
  { id: 'b', z: 'flood', d: 4.5, pre: 9, preHz: 1, rain: 0.8, hz: () => 1, cam: (T) => { const k = ease(T / 4.5); return [lerp(9.6, 13.4, k), lerp(4.3, 6.6, k), -1.2, 1.48, lerp(-0.2, -0.26, k), 66]; }, txt: [] },
  { id: 'c', z: 'quake', d: 12, name: 'Earthquake', hz: (T) => (T > 2.4 && T < 9.4 ? 1 : 0), mess: (T) => (T > 3 ? 1 : 0),
    cam: (T) => { const k = ease((T - 3.6) / 1.5), o = ease((T - 9.6) / 2.4); return [lerp(lerp(1.9, 0.75, k), 2.15, o), lerp(lerp(1.62, 0.6, k), 1.62, o), lerp(lerp(2.3, 0.12, k), 1.9, o), lerp(lerp(0.42 + T * 0.03, 0.25, k), 0.5, o), lerp(lerp(0.02, 0.05, k), -0.12, o), 70]; },
    txt: [[5.4, 8.8, 'sub', 'Drop, cover and hold on until the shaking stops.'], [9.6, 11.8, 'sub', 'Then take the stairs, never the elevator.']] },
  { id: 'd', z: 'slide', d: 8, name: 'Landslide', pre: 1, preHz: 1, rain: 0.75, hz: () => 1, mess: (T) => 1, cam: (T) => { const k = ease(T / 8); return [lerp(-4.4, -6.2, k), lerp(3.6, 4.95, k), 9.9, lerp(-0.2, -0.36, k), lerp(-0.06, -0.17, k), 70]; }, txt: [[2.2, 6.4, 'sub', 'Out of its path, and then up.']] },
  { id: 'e', z: 'volcano', d: 7.5, name: 'Volcano', pre: 3, preHz: 1, hz: () => 1, mess: () => 0.6, cam: (T) => { const k = T / 7.5; return [lerp(1.0, 2.6, k), 1.66 + walk(T), lerp(12.4, 8.9, k), lerp(0.2, 0.12, k), 0.1, 62]; }, txt: [[2.0, 6.2, 'sub', 'Ash is falling. Close the doors, the windows and the vents.']] },
  { id: 'f', z: 'tsunami', d: 4.6, name: 'Tsunami', set: { drT: 1 }, hz: () => 0, cam: (T) => { const k = T / 4.6; return [-0.8, 1.62 + walk(T), lerp(5, 3.2, k), 0.04, -0.06, 64]; }, txt: [[0.9, 4.2, 'sub', 'The sea pulls back. No siren. You leave anyway.']] },
  { id: 'g', z: 'tsunami', d: 7, pre: 0.2, set: { dr: 1, drT: 1, wx: -62, run: true }, cam: (T) => { const k = ease(T / 7); return [lerp(17.4, 17.0, k), 12.0, lerp(17.2, 16.8, k), lerp(0.44, 0.5, k), -0.22, 60]; }, txt: [] },
  { id: 'h', z: 'plaza', d: 7.5, name: 'The meeting point', cam: (T) => { const k = ease(T / 7.5); return [lerp(-1.2, 0, k), 1.62 + walk(T, 0.7), lerp(13, 7.4, k), lerp(-0.12, 0, k), 0.08, 60]; }, txt: [[1.6, 6.8, 'big', 'Does your family know\nwhere to meet?', 250]] },
  { id: 'i', d: 4.5, end: true },
];
