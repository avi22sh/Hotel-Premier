function portableTarget(env=process.env){
 const address=env.PUBLIC_SITE_URL||(env.VERCEL_URL?'https://'+env.VERCEL_URL:null);
 if(!address)throw Error('Set PUBLIC_SITE_URL to the public HTTPS site address (or http://localhost:8080 for local Docker).');
 let url;try{url=new URL(address);}catch{throw Error('PUBLIC_SITE_URL must be an absolute HTTP(S) address.');}
 const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 if(url.username||url.password||url.search||url.hash||!['https:','http:'].includes(url.protocol)||url.protocol==='http:'&&!local)throw Error('Use HTTPS without credentials, query or fragment; HTTP is allowed only on localhost.');
 if(url.pathname!=='/')throw Error('Portable deployments serve the site at /. Use the origin only, without /Hotel-Premier/.');
 return {mode:'portable',basePath:'/',url:url.href};
}
module.exports={portableTarget};
