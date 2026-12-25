// Utilidades comunes: uniforms compartidos, azar con semilla y curvas.
export const U = { uTime: { value: 0 }, uEnv: { value: 1 }, uD0: { value: 0 } };
export const Q = { low: false }; // en celulares: menos detalle
export const rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
export const ease = (t) => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
