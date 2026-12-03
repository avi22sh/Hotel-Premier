const OWNER='hotelpremierbsl',REPOSITORY='Hotel-Premier';
function releaseTarget(config){
  const mode=config.hostingTarget||'custom-domain';
  if(mode==='github-pages'){
    if(config.owner!==OWNER||config.repository!==REPOSITORY||config.temporaryLaunchApproved!==true)throw Error('Temporary Pages launch is not authorized for this repository.');
    const basePath='/'+REPOSITORY+'/';
    return {mode,basePath,url:'https://'+OWNER+'.github.io'+basePath};
  }
  if(mode!=='custom-domain'||config.domain!=='hotelpremier.in')throw Error('Unknown release target.');
  return {mode,basePath:'/',url:'https://hotelpremier.in/'};
}
function confirmationErrors(config){
  let target;try{target=releaseTarget(config);}catch(e){return [e.message];}
  if(target.mode==='github-pages')return config.contentPublishingPolicy!=='reviewed-public-export'?['Reviewed public-export publishing policy required']:[];
  return ['ownershipConfirmed','previousDeveloperReleased','domainVerified','productionReviewersConfigured','contentPublishingPolicyConfirmed'].filter(k=>config[k]!==true).map(k=>k+' not confirmed');
}
module.exports={releaseTarget,confirmationErrors};
