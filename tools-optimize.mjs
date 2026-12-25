// Convierte el paquete CC0 de Poly Haven (assets-src) en archivos ligeros para la web (public/a).
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, dedup, prune, textureCompress, meshopt, flatten, join } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; const only = process.argv[2];
for (const d of ['t', 'm', 'h']) fs.mkdirSync('public/a/' + d, { recursive: true });
if (!only || only === 't') await Promise.all(fs.readdirSync('assets-src/t').map(async (f) => { const n = f.replace('.jpg', ''); await sharp('assets-src/t/' + f).resize(1024).webp({ quality: n.endsWith('_n') ? 84 : 76 }).toFile(`public/a/t/${n}.webp`); }));
if (!only || only === 'h') for (const f of fs.readdirSync('assets-src/h')) fs.copyFileSync('assets-src/h/' + f, 'public/a/h/' + f);
if (!only || only === 'm') {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
  const tri = (doc) => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((s, p) => s + (p.getIndices()?.getCount() || p.getAttribute('POSITION').getCount()) / 3, 0);
  await Promise.all(fs.readdirSync('assets-src/m').map(async (k) => { const doc = await io.read(`assets-src/m/${k}/${k}.gltf`), a = tri(doc), goal = { shrub_02: 1500, fern_02: 1300, grass_medium_01: 1300 }[k] || (/plant/.test(k) ? 12000 : 7000), err = goal < 2000 ? 0.12 : 0.006;
    await doc.transform(dedup(), weld(), ...(a > goal ? [simplify({ simplifier: MeshoptSimplifier, ratio: goal / a, error: err })] : []), prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' })); await io.write(`public/a/m/${k}.glb`, doc); console.log(k, Math.round(a), '→', Math.round(tri(doc)), (fs.statSync(`public/a/m/${k}.glb`).size / 1e3).toFixed(0) + 'KB', doc.getRoot().listMaterials().map((m) => m.getAlphaMode()).join()); }));
}
