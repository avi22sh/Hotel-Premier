const assert=require('node:assert/strict');
async function smoke(address){
 const base=new URL(address);if(!['http:','https:'].includes(base.protocol)||base.username||base.password)throw Error('Use an HTTP(S) deployment address without credentials');
 const get=async path=>{const r=await fetch(new URL(path,base),{signal:AbortSignal.timeout(15000),cache:'no-store'});assert.equal(r.status,200,path);return r;};
 await get('/');const manifest=await(await get('/manifest.webmanifest')).json();for(const key of ['id','scope','start_url'])assert.equal(manifest[key],'/');
 const sw=await get('/sw.js');assert.equal(sw.headers.get('cache-control'),'no-store');
 const release=await(await get('/content/release.json')).json();assert.equal(release.hostingTarget,'portable');assert.equal(release.goLive,false);
 const rooms=await(await get('/content/rooms.json')).json();assert.ok(rooms.items.length);
 for(const p of ['/assets/js/app.js','/assets/js/tariff-view.js','/assets/icons/icon-192.png'])await get(p);
 for(const p of ['/.env','/.git/config','/scripts/build.cjs','/CNAME','/missing.js'])assert.equal((await fetch(new URL(p,base))).status,404,p);
 console.log('PASS portable deployment: HTTP, assets, root PWA scope, SW cache policy, public content and protected source paths');
}
module.exports={smoke};if(require.main===module)smoke(process.argv[2]||'http://localhost:8080').catch(e=>{console.error(e.message);process.exitCode=1});
