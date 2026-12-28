// Joins and shrinks the drawing: node bin/steel_article/works/build.mjs -> assets/js/steel-works.js (loaded by steel-figs.js when a figure comes near)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib';
const esbuild = createRequire(process.env.HOME + '/code/Website/package.json')('esbuild'), D = import.meta.dirname, O = path.resolve(D, '../../../assets/js/steel-works.js');
const src = ['kit', 'st_iron', 'st_furnace', 'st_steel', 'st_mill', 'flows', 'extra', 'app'].map((f) => fs.readFileSync(`${D}/${f}.js`, 'utf8')).join('\n');
const { code } = await esbuild.transform(src, { minify: true, target: 'es2020' }); fs.writeFileSync(O, '/* A steelworks cut open, drawn on a canvas for this site. Source: bin/steel_article/works/ */\n' + code);
console.log(O, (code.length / 1024).toFixed(0) + ' KB', (zlib.gzipSync(code).length / 1024).toFixed(0) + ' KB gzip');
