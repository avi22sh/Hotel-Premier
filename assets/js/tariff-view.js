/* One tariff presentation for published content and saved device edits. */
(function(w){'use strict';
const copy={
 en:{ro:'Room only (RO)',cp:'With breakfast (CP)',single:'Single',double:'Double',night:'/ night',tax:'All taxes included',breakfast:'Fixed-menu breakfast included',enquire:'Enquire about',rooms:'rooms',extra:'extra beds maximum'},
 hi:{ro:'केवल कमरा (RO)',cp:'नाश्ते सहित (CP)',single:'एक अतिथि',double:'दो अतिथि',night:'/ रात',tax:'सभी कर शामिल',breakfast:'निर्धारित मेनू से नाश्ता शामिल',enquire:'जानकारी लें',rooms:'कमरे',extra:'अतिरिक्त बेड की अधिकतम संख्या'},
 mr:{ro:'फक्त खोली (RO)',cp:'नाश्त्यासह (CP)',single:'एक पाहुणा',double:'दोन पाहुणे',night:'/ रात्र',tax:'सर्व कर समाविष्ट',breakfast:'निश्चित मेनूमधील नाश्ता समाविष्ट',enquire:'चौकशी करा',rooms:'खोल्या',extra:'अतिरिक्त बेडची कमाल संख्या'}
};
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function groups(rooms){
 const available=rooms.filter(r=>r.visible!==false&&!r.notAvailable&&!r.deletedAt),queen=available.find(r=>r.id==='ac-deluxe-queen'),twin=available.find(r=>r.id==='ac-deluxe-twin');
 const same=queen&&twin&&['single','double'].every(o=>['roomOnly','withBreakfast'].every(p=>queen.tariff[o][p]===twin.tariff[o][p]));
 return available.filter(r=>!same||r!==twin).map(r=>same&&r===queen?{...r,companions:[queen,twin]}:{...r,companions:[r]});
}
function render(host,rooms){
 if(!host)return;const lang=['hi','mr'].includes(w.app?.currentLang)?w.app.currentLang:'en',t=copy[lang],fragment=document.createDocumentFragment();
 for(const room of groups(rooms)){
  const grouped=room.companions.length===2,king=room.id==='ac-super-deluxe';
  let name=(lang==='hi'?room.hindiName:lang==='mr'?room.marathiName:room.name)||room.translations?.[lang]?.name||room.name;
  if(grouped)name=lang==='en'?'Premier Signature & Companion Rooms':room.companions.map(r=>r.translations?.[lang]?.name||r.name).join(' / ');
  const card=node('article',undefined,'tariff-suite-card'+(king?' featured-suite':''));card.dataset.roomId=room.id;
  if(king)card.append(node('div',lang==='en'?'👑 Premium Suite':'👑 '+name,'tariff-suite-ribbon'));
  const header=node('div',undefined,'tariff-suite-header');
  const count=room.companions.reduce((sum,r)=>sum+(parseInt(r.inventoryCount,10)||0),0);if(count>0)header.append(node('span',lang==='en'?(king?'2 Exclusive Suites':count+' Rooms Total'):count+' '+t.rooms,'tariff-badge-pill'+(king?' gold-pill':'')));
  const capacity=lang==='en'?(grouped?'Queen: 1 extra bed • Twin: 2 extra beds':king?'Accommodates 2–3 extra beds':'Up to '+room.maxExtraBeds+' extra bed'+(Number(room.maxExtraBeds)===1?'':'s')):room.companions.map(r=>r.maxExtraBeds+' '+t.extra).join(' / ');
  header.append(node('h3',name,'tariff-suite-name'),node('p',lang==='en'?(grouped?'Queen Bed (4 Rooms) • Twin Beds (8 Rooms)':king?'King bed • Your own balcony retreat':room.bedType||''):room.bedType||'','tariff-suite-bed-type'),node('p',room.areaSqFt+' sq.ft · '+capacity,'tariff-suite-space'));
  const plans=node('div',undefined,'tariff-pricing-breakdown');
  for(const [key,cls,title]of [['roomOnly','plan-ro',t.ro],['withBreakfast','plan-cp',t.cp]]){
   const plan=node('section',undefined,'tariff-plan-box '+cls);plan.append(node('h4',title,'plan-badge-label'+(key==='withBreakfast'?' gold-badge':'')));
   const prices=node('div',undefined,'plan-price-row');
   for(const [index,occ]of ['single','double'].entries()){
    if(index)prices.append(node('span',undefined,'plan-divider-pipe'));
    const cell=node('div',undefined,'plan-occ-item'+(index?' highlight':''));
    cell.append(node('span',t[occ],'occ-label'),node('span','₹ '+Number(room.tariff[occ][key]).toLocaleString('en-IN'),'occ-price'),node('span',t.night,'occ-unit'));prices.append(cell);
   }
   plan.append(prices,node('p',key==='withBreakfast'?t.breakfast+' · '+t.tax:(lang==='en'?'Includes 24h C/Out (Direct Bookings) · ':'')+t.tax,'plan-inclusions-note'));plans.append(plan);
  }
  const amenities=node('div',undefined,'tariff-card-amenities');for(const text of (king?['👑 King Size Bed','💼 Executive Desk','❄️ Split AC','📺 LED TV with Cable Connection','📶 Premium Wi-Fi']:['❄️ Split AC','📺 Cable LED TV','📶 High-Speed Wi-Fi','🚿 Geyser Hot Water','🛎️ Room Service']))amenities.append(node('span',text));
  const action=node('div',undefined,'tariff-card-action'+(grouped?' tariff-room-choices':''));for(const target of room.companions){const label=grouped&&lang==='en'?(target.id==='ac-deluxe-queen'?'Signature Queen':'Companion Twin'):t.enquire+' '+name;const button=node('button',label+' →','btn-tariff-card-reserve'+(king?' btn-gold-action':''));button.type='button';button.onclick=()=>w.app?.openConciergeBookingModal(target.id);action.append(button);}
  card.append(header,plans,amenities,action);fragment.append(card);
 }
 host.hidden=false;host.replaceChildren(fragment);w.app?.setTariffPlanView?.(w.app.currentTariffPlan||'all');
}
w.HotelTariffView={render,groups};
})(window);
