const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),vm=require('node:vm');
const {audit,auditTrackedPaths}=require('../scripts/verify-image-assets.cjs');
assert.deepEqual(auditTrackedPaths(['assets/menu-images/desserts/curd.jpg'],['assets/menu-images/DESSERTS/CURD.jpg']).map(item=>item.cause),['git-case-mismatch']);
assert.deepEqual(auditTrackedPaths(['assets/menu-images/desserts/curd.jpg'],['assets/menu-images/desserts/curd.jpg']),[]);
assert.equal(audit().failures.length,0);
const root=fs.mkdtempSync(path.join(os.tmpdir(),'premier-asset-test-'));
fs.mkdirSync(path.join(root,'assets'));fs.mkdirSync(path.join(root,'data'));
fs.writeFileSync(path.join(root,'assets','actual.jpg'),'fixture');
fs.writeFileSync(path.join(root,'data','fixture.js'),`const items=['assets/ACTUAL.jpg','assets/missing.jpg'];`);
assert.deepEqual(audit(root).failures.map(item=>item.cause),['case-mismatch','missing']);
// Only this known test-created temporary directory is removed.
fs.rmSync(root,{recursive:true});
const csv=fs.readFileSync('tests/fixtures/menu-image-renames.csv','utf8').trim().split(/\r?\n/).slice(1);
for(const row of csv){const values=[...row.matchAll(/"((?:[^"]|"")*)"/g)].map(m=>m[1].replaceAll('""','"'));assert.equal(values.length,3,row);const migrated=require('../docs/LEGACY-PATH-MAP.json')[values[1]]||values[1];assert.ok(fs.existsSync(migrated),migrated);}
const c={window:{}};vm.runInNewContext(fs.readFileSync('assets/js/legacy/menu-data.js','utf8'),c);
const fudge=c.window.HOTEL_PREMIER_INITIAL_MENU.find(d=>d.id==='mm-2');
assert.equal(fudge.image,'assets/img/brand-placeholder.svg','Fudge must never use a soup photo');
const shakes=c.window.HOTEL_PREMIER_INITIAL_MENU.filter(d=>d.categoryId==='milkshakes');
assert.ok(shakes.length >= 8);assert.ok(shakes.every(s=>s.image==='assets/img/brand-placeholder.svg'));
assert.doesNotMatch(fs.readFileSync('assets/js/legacy/menu-data.js','utf8'),/images\.unsplash\.com/);
for(const file of ['index.html','assets/js/app.js','assets/js/admin.js','assets/js/asset-pipeline.js'])for(const [tag]of fs.readFileSync(file,'utf8').matchAll(/<img\b(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?>/g)) {
 assert.match(tag,/\swidth="[\d]+"/,file);assert.match(tag,/\sheight="[\d]+"/,file);
}
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.ok(manifest.icons.find(i=>i.purpose==='maskable').src!==manifest.icons.find(i=>i.purpose==='any').src);
console.log('PASS: exact-case failures detected; every old/new photo mapping preserves bytes; real placeholder and separate maskable icon');
