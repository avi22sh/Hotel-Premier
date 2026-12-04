/* Dependency-free static runtime. The served directory contains public build output only. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.woff':'font/woff','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.ico':'image/x-icon'};
function createServer(directory=path.join(__dirname,'public')){
 const root=fs.realpathSync(directory);
 return http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('Cache-Control','no-cache');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
  let pathname;try{pathname=decodeURIComponent(req.url.split('?')[0]);}catch{res.writeHead(400).end();return;}
  if(pathname==='/healthz'){res.writeHead(200,{'Content-Type':'text/plain'}).end(req.method==='HEAD'?undefined:'ok');return;}
  if(pathname.includes('\0')||pathname.includes('\\')||pathname.split('/').some(s=>s.startsWith('.'))){res.writeHead(404).end();return;}
  let file=path.resolve(root,'.'+pathname);if(file===root)file=path.join(root,'index.html');
  if(!file.startsWith(root+path.sep)){res.writeHead(404).end();return;}
  let stat;try{stat=fs.statSync(file);if(!stat.isFile()||!fs.realpathSync(file).startsWith(root+path.sep))throw Error();}catch{res.writeHead(404,{'Content-Type':'text/plain'}).end(req.method==='HEAD'?undefined:'Not found');return;}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.setHeader('Accept-Ranges','bytes');
  if(pathname==='/sw.js'){res.setHeader('Cache-Control','no-store');res.setHeader('Service-Worker-Allowed','/');}
  if(pathname.startsWith('/content/'))res.setHeader('Cache-Control','no-store');
  let start=0,end=stat.size-1;
  if(req.headers.range){const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(match&&(match[1]||match[2])){if(!match[1])start=Math.max(0,stat.size-Number(match[2]));else{start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]));}}else start=stat.size;
   if(start>end||start>=stat.size||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)){res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();return;}
   res.statusCode=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${stat.size}`);
  }
  res.setHeader('Content-Length',Math.max(0,end-start+1));if(req.method==='HEAD'||stat.size===0){res.end();return;}
  const stream=fs.createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
 });
}
module.exports={createServer};
if(require.main===module){const port=Number(process.env.PORT||8080);if(!Number.isInteger(port)||port<1||port>65535)throw Error('PORT must be between 1 and 65535');const server=createServer(process.env.PUBLIC_DIR||path.join(__dirname,'public'));server.listen(port,'0.0.0.0',()=>console.log('Hotel Premier public site listening on '+port));process.on('SIGTERM',()=>{server.close(()=>process.exit(0));setTimeout(()=>process.exit(1),10000).unref();});}
