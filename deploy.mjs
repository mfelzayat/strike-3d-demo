import { createHash } from 'crypto';
import { readFileSync, readdirSync, statSync } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const TOKEN = require('/opt/mfz-pa/state/netlify-credentials.json').access_token;
const SITE = 'f5eee25a-94ac-4eec-8798-99b1df82e821';
const ROOT = '/opt/mfz-pa/projects/strike-3d-demo/site';
const files={}, bodies={};
function add(rel){const buf=readFileSync(ROOT+rel);files[rel]=createHash('sha1').update(buf).digest('hex');bodies[rel]=buf;}
function walk(rel){for(const f of readdirSync(ROOT+rel)){const r=rel+'/'+f;if(statSync(ROOT+r).isDirectory())walk(r);else add(r);}}
add('/index.html'); add('/naxos.html'); walk('/assets');
const H={Authorization:'Bearer '+TOKEN,'Content-Type':'application/json'};
let r=await fetch(`https://api.netlify.com/api/v1/sites/${SITE}/deploys`,{method:'POST',headers:H,body:JSON.stringify({files})});
if(!r.ok){console.error('create',r.status,await r.text());process.exit(1);}
const dep=await r.json();
console.log('deploy',dep.id,'files',Object.keys(files).length,'required',dep.required?.length);
const map={}; for(const[rel,sha]of Object.entries(files))map[sha]=rel;
for(const sha of (dep.required||[])){const rel=map[sha];
  const u=await fetch(`https://api.netlify.com/api/v1/deploys/${dep.id}/files${rel}`,{method:'PUT',headers:{Authorization:'Bearer '+TOKEN,'Content-Type':'application/octet-stream'},body:bodies[rel]});
  if(!u.ok){console.error('upload',rel,u.status,await u.text());process.exit(1);}
  console.log('up',rel);}
for(let i=0;i<40;i++){const s=await(await fetch(`https://api.netlify.com/api/v1/deploys/${dep.id}`,{headers:H})).json();
  if(s.state==='ready'){console.log('LIVE',s.ssl_url||s.url,'| permalink',s.deploy_ssl_url);break;}
  if(s.state==='error'){console.error('err',s.error_message);process.exit(1);}
  await new Promise(r=>setTimeout(r,2000));}
