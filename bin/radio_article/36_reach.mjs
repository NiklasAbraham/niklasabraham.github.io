// Prints the reach table of assets/js/lr/radio/skyline.js, so that the numbers in the text can be checked: node bin/radio_article/36_reach.mjs
import { reach } from '../../assets/js/lr/radio/skyline.js';
for (const w of ['town', 'land']) { console.log(w, 'none old neu deep (metres)'); for (const f of [0.7, 0.8, 0.9, 1.5, 1.8, 2.1, 2.6, 3.6]) console.log(f, ['none', 'old', 'neu', 'deep'].map((q) => Math.round(reach(f, w, q))).join(' ')); }
