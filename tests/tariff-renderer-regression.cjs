const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
class Element{constructor(tag){this.tag=tag;this.children=[];this.dataset={};}append(...nodes){for(const n of nodes)this.children.push(...(n.tag==='fragment'?n.children:[n]));}replaceChildren(...nodes){this.children=[];this.append(...nodes);}}
const document={createElement:t=>new Element(t),createDocumentFragment:()=>new Element('fragment')};let enquiry,plan;
const window={app:{currentLang:'en',currentTariffPlan:'cp',setTariffPlanView:p=>plan=p,openConciergeBookingModal:id=>enquiry=id}};
vm.runInNewContext(fs.readFileSync('assets/js/tariff-view.js','utf8'),{window,document});
const rooms=JSON.parse(fs.readFileSync('content/rooms.json')).items.filter(r=>r.visible),host=new Element('host');
const all=e=>[e,...e.children.flatMap(all)],find=(e,c)=>all(e).filter(n=>n.className?.split(' ').includes(c));
window.HotelTariffView.render(host,rooms);
assert.equal(host.children.length,2,'Restore the original King and combined Queen/Twin cards');assert.equal(plan,'cp');
for(const card of host.children){const room=rooms.find(r=>r.id===card.dataset.roomId);assert.equal(find(card,'plan-ro').length,1);assert.equal(find(card,'plan-cp').length,1);assert.deepEqual(find(card,'occ-price').map(n=>n.textContent),['single','double'].map(k=>'₹ '+room.tariff[k].roomOnly.toLocaleString('en-IN')).concat(['single','double'].map(k=>'₹ '+room.tariff[k].withBreakfast.toLocaleString('en-IN'))));const targets=window.HotelTariffView.groups(rooms).find(r=>r.id===room.id).companions;const buttons=find(card,'btn-tariff-card-reserve');assert.equal(buttons.length,targets.length);buttons.forEach((button,i)=>{button.onclick();assert.equal(enquiry,targets[i].id);});}
const changed=JSON.parse(JSON.stringify(rooms));changed[1].tariff.double.roomOnly=2345;window.HotelTariffView.render(host,changed);assert.equal(host.children.length,3,'Different Queen/Twin rates are displayed separately instead of hiding a price difference');assert.equal(find(host.children[1],'occ-price')[1].textContent,'₹ 2,345','Saved edits use the same price cells');
window.HotelTariffView.render(host,rooms);assert.equal(host.children.length,2,'Equal rates return to the original compact presentation');assert.ok(find(host.children[0],'tariff-suite-ribbon').length);assert.equal(find(host.children[0],'tariff-card-amenities')[0].children.length,5);
for(const lang of ['hi','mr']){window.app.currentLang=lang;window.HotelTariffView.render(host,rooms);assert.equal(find(host.children[0],'tariff-suite-name')[0].textContent,rooms[0].translations[lang].name);}
const admin=fs.readFileSync('assets/js/admin-workspace.js','utf8');assert.doesNotMatch(admin,/tariffs\.replaceChildren\(\)/,'Admin must not insert its own simplified tariff cards');assert.match(admin,/HotelPublicContent\?\.syncTariffs/);
console.log('PASS: shared tariff layout, aligned price cells, repeat render, saved edit, language and correct enquiry destination');
