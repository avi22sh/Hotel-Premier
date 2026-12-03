const {fs,path,root,readJSON}=require('./lib/project.cjs'),cp=require('child_process');
const {releaseTarget,confirmationErrors}=require('./lib/release-target.cjs');
function gateChecks(config,marker){
  const fail=confirmationErrors(config);
  if(marker.publishing!==false)fail.push('Unfinished publishing batch');
  for(const k of ['owner','repository','ownerReviewer','developerReviewer'])if(!config[k])fail.push(k+' missing');
  let target;try{target=releaseTarget(config);}catch(_){return fail;}
  if(target.mode==='custom-domain'&&fs.readFileSync(path.join(root,'CNAME'),'utf8')!=='hotelpremier.in\n')fail.push('CNAME must contain exactly hotelpremier.in and a newline');
  return fail;
}
function environmentErrors(environment,branches,config){
  const fail=[],review=environment.protection_rules?.find(r=>r.type==='required_reviewers');
  if(!review)fail.push('production required reviewers are missing');
  else{
    const names=new Set((review.reviewers||[]).filter(r=>r.type==='User').map(r=>r.reviewer?.login?.toLowerCase()));
    for(const name of [config.ownerReviewer,config.developerReviewer])if(!names.has(name?.toLowerCase()))fail.push('production reviewer missing: '+name);
    if(review.prevent_self_review!==true)fail.push('production must prevent self-review');
  }
  if(environment.deployment_branch_policy?.custom_branch_policies!==true||environment.deployment_branch_policy?.protected_branches!==false)fail.push('production must select deployment branches explicitly');
  const policies=branches?.branch_policies||[];
  if(policies.length!==1||policies[0].name!=='main'||(policies[0].type&&policies[0].type!=='branch'))fail.push('production must allow only the main branch');
  return fail;
}
async function production(){
  const config=readJSON('release.config.json'),fail=gateChecks(config,readJSON('content/publish-state.json'));
  if(process.env.GO_LIVE!=='true')fail.push('Release gate closed');
  if(fail.length){fail.forEach(x=>console.error('FAIL '+x));return false;}
  const target=releaseTarget(config);
  try{
    const api='https://api.github.com/repos/'+config.owner+'/'+config.repository;
    const headers={Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{})};
    async function get(p){const response=await fetch(api+p,{headers});if(!response.ok)throw Error('Cannot verify '+p+' (HTTP '+response.status+')');return response.json();}
    const repo=await get('');if(repo.owner?.login?.toLowerCase()!==config.owner.toLowerCase()||repo.name!==config.repository||repo.private)throw Error('Expected public hotel-owned repository is not verified');
    const pages=await get('/pages');
    if(pages.build_type!=='workflow')throw Error('Pages must use the gated workflow');
    if(target.mode==='github-pages'){
      if(pages.cname)throw Error('Temporary launch must not bind or redirect a custom domain');
      if(pages.html_url!==target.url)throw Error('GitHub Pages destination differs from the approved URL');
      console.log('PASS approved temporary GitHub Pages destination; custom-domain DNS untouched');
    }else{
      const dns=require('dns').promises,expected=['185.199.108.153','185.199.109.153','185.199.110.153','185.199.111.153'];
      const values=await dns.resolve4(config.domain);if(expected.some(v=>!values.includes(v))||values.some(v=>!expected.includes(v)))throw Error('A records differ from the verified GitHub Pages addresses');
      const www=await dns.resolveCname('www.'+config.domain);if(!www.some(v=>v.toLowerCase().replace(/\.$/,'')===config.owner.toLowerCase()+'.github.io'))throw Error('www must target the owner’s GitHub Pages address');
      if(pages.cname!==config.domain)throw Error('GitHub Pages custom domain is not verified');
      console.log('PASS domain DNS and Pages binding');
    }
    const env=await get('/environments/production'),branches=await get('/environments/production/deployment-branch-policies');
    const environmentFailures=environmentErrors(env,branches,config);if(environmentFailures.length)throw Error(environmentFailures.join('; '));
    console.log('PASS production reviewers, self-review protection and main-only deployment');
    const commit=await get('/commits/main');if(process.env.GITHUB_SHA&&commit.sha!==process.env.GITHUB_SHA)throw Error('A newer commit exists; refusing an obsolete deployment');
    const response=await get('/contents/content/publish-state.json?ref=main'),marker=JSON.parse(Buffer.from(response.content,'base64'));
    if(marker.publishing!==false)throw Error('The current main branch contains an unfinished publish batch');
    console.log('PASS latest main and complete publish batch');
  }catch(e){console.error('FAIL '+e.message);return false;}
  if(process.argv.includes('--deploy-recheck'))return true;
  for(const script of ['check','test']){const r=cp.spawnSync(process.execPath,['scripts/'+script+'.cjs'],{cwd:root,stdio:'inherit'});if(r.status!==0)return false;}
  return true;
}
module.exports={gateChecks,environmentErrors,production};if(require.main===module)production().then(ok=>{if(!ok)process.exitCode=1});
