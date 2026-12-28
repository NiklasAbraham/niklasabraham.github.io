// Bundles js/main.js with the vendored three.js r180 into one classic script, so that index.html also opens from disk.
//   node build.mjs   → walk.js
import { createRequire } from 'module'; import path from 'path'; import fs from 'fs'; import zlib from 'zlib';
const here = import.meta.dirname, esbuild = createRequire(process.env.HOME + '/code/Website/node_modules/')('esbuild');
await esbuild.build({ entryPoints: [here + '/js/main.js'], outfile: here + '/walk.js', bundle: true, minify: true, format: 'iife', target: 'es2021', legalComments: 'none', banner: { js: '/* walk through a steelworks; contains three.js r180, MIT, (c) 2010-2025 three.js authors */' }, alias: { three: path.resolve(here, '../../../../assets/vendor/three/three.module.min.js') } });
const b = fs.readFileSync(here + '/walk.js'); console.log('walk.js', (b.length / 1024).toFixed(0) + ' KB,', (zlib.gzipSync(b).length / 1024).toFixed(0) + ' KB gzip');
