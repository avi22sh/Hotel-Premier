const fs=require('fs'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');
const {portableTarget}=require('../scripts/lib/portable-target.cjs'),{createServer}=require('../scripts/container-server.cjs');
assert.equal(portableTarget({VERCEL_URL:'preview.example.vercel.app'}).url,'https://preview.example.vercel.app/');
for(const url of ['https://u:p@example.com','http://example.com','https://example.com/Hotel-Premier/','https://example.com/?token=x','file:///etc/passwd'])assert.throws(()=>portableTarget({PUBLIC_SITE_URL:url}));
assert.throws(()=>portableTarget({}));assert.equal(portableTarget({PUBLIC_SITE_URL:'http://localhost:8080'}).basePath,'/');
const run=(file,env)=>{const r=cp.spawnSync(process.execPath,[file],{env:{...process.env,...env},encoding:'utf8'});assert.equal(r.status,0,r.stderr);};
(async()=>{let server;try{
 run('scripts/build-portable.cjs',{VERCEL:'1',GO_LIVE:'true',PUBLIC_SITE_URL:'https://portable.example/'});
 const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest')),release=JSON.parse(fs.readFileSync('dist/content/release.json'));
 for(const key of ['id','scope','start_url'])assert.equal(manifest[key],'/');assert.equal(fs.existsSync('dist/CNAME'),false);assert.equal(release.goLive,false,'Portable builds cannot open direct publishing or GitHub production gates');
 assert.equal(release.hostingTarget,'portable');assert.equal(release.siteUrl,'https://portable.example/');assert.match(fs.readFileSync('dist/index.html','utf8'),/rel="canonical" href="https:\/\/portable.example\/"/);
 assert.doesNotMatch(fs.readFileSync('dist/sw.js','utf8'),/__BUILD_VERSION__|__CORE_FILES__/);
 server=createServer(path.resolve('dist'));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
 for(const p of ['/','/manifest.webmanifest','/content/menu.json','/assets/js/tariff-view.js','/healthz'])assert.equal((await fetch(base+p)).status,200,p);
 for(const p of ['/.git/config','/.env','/scripts/build.cjs','/CNAME','/not-a-file.js'])assert.equal((await fetch(base+p)).status,404,p);
 assert.equal((await fetch(base+'/',{method:'POST'})).status,405);const head=await fetch(base+'/',{method:'HEAD'});assert.equal(await head.text(),'');assert.ok(Number(head.headers.get('content-length'))>0);
 const range=await fetch(base+'/index.html',{headers:{Range:'bytes=0-9'}});assert.equal(range.status,206);assert.equal((await range.arrayBuffer()).byteLength,10);
 assert.equal((await fetch(base+'/index.html',{headers:{Range:'bytes=999999999-'}})).status,416);
 assert.equal((await fetch(base+'/sw.js')).headers.get('cache-control'),'no-store');assert.equal((await fetch(base+'/content/rooms.json')).headers.get('cache-control'),'no-store');
 const config=JSON.parse(fs.readFileSync('vercel.json'));assert.equal(config.outputDirectory,'dist');assert.equal(config.buildCommand,'node scripts/build-portable.cjs');
 assert.match(fs.readFileSync('Dockerfile','utf8'),/USER node/);assert.doesNotMatch(fs.readFileSync('Dockerfile','utf8'),/COPY \. /);
 console.log('PASS: Vercel opt-in root build, URL validation, unchanged gates, no domain binding, public-only HTTP, media ranges and cache headers');
 }finally{if(server)await new Promise(resolve=>server.close(resolve));run('scripts/build.cjs',{VERCEL:'',NETLIFY:'',CF_PAGES:'',GO_LIVE:''});}
})().catch(e=>{console.error(e.message);process.exitCode=1});
