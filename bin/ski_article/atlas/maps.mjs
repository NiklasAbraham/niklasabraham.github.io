// Crystal shapes for the renderer, grown with the model of the post: `node maps.mjs [names]` writes map_<name>.bin into the cache folder
// Order: node maps.mjs, atlas.py 1040, pack.py. The folder is ~/.cache/ski_article/crystal unless SKI_ATLAS names another
import {writeFileSync,mkdirSync} from 'fs';import {homedir} from 'os';const OUT=process.env.SKI_ATLAS||homedir()+'/.cache/ski_article/crystal';mkdirSync(OUT,{recursive:true});
globalThis.window={};globalThis.document={};
const m=await import(new URL('../../../assets/js/ski-crystal.js',import.meta.url));
const R=260,E=0.86,N=2*R+1,P=(rho,beta,o={})=>({rho,beta,alpha:.08,theta:.025,kappa:.003,mu:.07,gamma:.00005,...o});
const K={plate:[[1,P(.55,2.1)]],sector:[[.45,P(.62,2)],[1,P(.8,2.0)]],broad:[[.12,P(.6,2)],[1,P(.8,1.62)]],dendrite:[[.07,P(.6,2)],[1,P(.5,1.3)]],fern:[[.04,P(.6,2)],[1,P(.65,1.3)]],
 ends:[[.13,P(.6,2)],[.6,P(.5,1.32)],[1,P(.75,1.95)]],ext:[[.42,P(.62,2)],[1,P(.62,1.32)]],star:[[.05,P(.6,2)],[1,P(.8,1.35)]],orn:[[.3,P(.65,1.9)],[.42,P(.5,1.3)],[.62,P(.7,1.9)],[.8,P(.55,1.35)],[1,P(.7,1.85)]],
 star2:[[.2,P(.6,2)],[.5,P(.8,1.6)],[.75,P(.5,1.3)],[1,P(.7,1.7)]],lace:[[1,P(.35,1.3)]],plate2:[[.32,P(.6,2.05)],[1,P(.74,2.05)]],simple:[[.1,P(.6,2)],[1,P(.52,1.5)]]};
const only=process.argv.slice(2);
for(const [k,sch] of Object.entries(K)){if(only.length&&!only.includes(k))continue;const s=m.crystal(R);m.seed(s,sch[0][1].rho);
 for(const [u,p] of sch){m.air(s,p.rho);const t=s.t;while(s.tip<R*E*u&&s.t-t<70000)m.step(s,p)}
 const buf=new Float32Array(N*N);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const [x,y]=m.home(i,j);const c=s.id.get(x*4096+y);buf[(i+R)*N+j+R]=c===undefined||!s.a[c]?0:s.c[c]}
 writeFileSync(`${OUT}/map_${k}.bin`,Buffer.from(buf.buffer));console.log(k,s.t,s.tip);}
