const fs=require('fs');exports.fallbackHTML=()=>{if(!fs.existsSync('dist/build-info.json'))require('../scripts/build.cjs').build();return fs.readFileSync('dist/index.html','utf8');};
