/* Explicit opt-in for provider-neutral public files; never opens the GitHub release gate. */
const {portableTarget}=require('./lib/portable-target.cjs');
require('./build.cjs').build({portableTarget:portableTarget()});
