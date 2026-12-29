// node sheet.mjs <machine> '<region [x,y,w,h]>' <scale> '<js per moment, separated by |>'   prints the drive.mjs actions for a sheet: each moment is a line of JS with f = the figure
// The pictures land in shots/s1.png, s2.png …; put them together with montage. Example: node sheet.mjs coke '[0,0,820,517]' 1 'f.state.t=0;f.run(0)|f.state.t=4;f.run(0)'
const [name, region, scale, moments] = process.argv.slice(2), here = new URL('./shots/', import.meta.url).pathname;
const out = [['wait', 900]];
moments.split('|').forEach((js, i) => out.push(['eval', `(()=>{const f=document.querySelector('.stl-one[data-machine=${name}]').figure;${js};return 1})()`], ['wait', 60], ['shot', `${here}s${i + 1}.png`, '.si-stage', +scale, JSON.parse(region)]));
console.log(JSON.stringify(out));
