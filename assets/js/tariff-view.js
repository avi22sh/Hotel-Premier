/* One tariff presentation for published content and saved device edits. */
(function(w){'use strict';
const copy={
 en:{ro:'Room only (RO)',cp:'With breakfast (CP)',single:'Single',double:'Double',night:'/ night',tax:'All taxes included',breakfast:'Fixed-menu breakfast included',enquire:'Enquire about',rooms:'rooms',extra:'extra beds maximum'},
 hi:{ro:'केवल कमरा (RO)',cp:'नाश्ते सहित (CP)',single:'एक अतिथि',double:'दो अतिथि',night:'/ रात',tax:'सभी कर शामिल',breakfast:'निर्धारित मेनू से नाश्ता शामिल',enquire:'जानकारी लें',rooms:'कमरे',extra:'अतिरिक्त बेड की अधिकतम संख्या'},
 mr:{ro:'फक्त खोली (RO)',cp:'नाश्त्यासह (CP)',single:'एक पाहुणा',double:'दोन पाहुणे',night:'/ रात्र',tax:'सर्व कर समाविष्ट',breakfast:'निश्चित मेनूमधील नाश्ता समाविष्ट',enquire:'चौकशी करा',rooms:'खोल्या',extra:'अतिरिक्त बेडची कमाल संख्या'}
};
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function render(host,rooms){
 if(!host)return;const lang=['hi','mr'].includes(w.app?.currentLang)?w.app.currentLang:'en',t=copy[lang],fragment=document.createDocumentFragment();
 for(const room of rooms.filter(r=>r.visible!==false&&!r.notAvailable&&!r.deletedAt)){
  const name=(lang==='hi'?room.hindiName:lang==='mr'?room.marathiName:room.name)||room.translations?.[lang]?.name||room.name;
  const card=node('article',undefined,'tariff-suite-card');card.dataset.roomId=room.id;
  const header=node('div',undefined,'tariff-suite-header');
  const count=parseInt(room.inventoryCount,10);if(count>0)header.append(node('span',count+' '+t.rooms,'tariff-badge-pill'));
  const capacity=lang==='en'?'Up to '+room.maxExtraBeds+' extra bed'+(Number(room.maxExtraBeds)===1?'':'s'):room.maxExtraBeds+' '+t.extra;
  header.append(node('h3',name,'tariff-suite-name'),node('p',room.bedType||'','tariff-suite-bed-type'),node('p',room.areaSqFt+' sq.ft · '+capacity,'tariff-suite-space'));
  const plans=node('div',undefined,'tariff-pricing-breakdown');
  for(const [key,cls,title]of [['roomOnly','plan-ro',t.ro],['withBreakfast','plan-cp',t.cp]]){
   const plan=node('section',undefined,'tariff-plan-box '+cls);plan.append(node('h4',title,'plan-badge-label'+(key==='withBreakfast'?' gold-badge':'')));
   const prices=node('div',undefined,'plan-price-row');
   for(const [index,occ]of ['single','double'].entries()){
    if(index)prices.append(node('span',undefined,'plan-divider-pipe'));
    const cell=node('div',undefined,'plan-occ-item'+(index?' highlight':''));
    cell.append(node('span',t[occ],'occ-label'),node('span','₹ '+Number(room.tariff[occ][key]).toLocaleString('en-IN'),'occ-price'),node('span',t.night,'occ-unit'));prices.append(cell);
   }
   plan.append(prices,node('p',key==='withBreakfast'?t.breakfast+' · '+t.tax:t.tax,'plan-inclusions-note'));plans.append(plan);
  }
  const action=node('div',undefined,'tariff-card-action'),button=node('button',t.enquire+' '+name+' →','btn-tariff-card-reserve btn-gold-action');button.type='button';button.onclick=()=>w.app?.openConciergeBookingModal(room.id);action.append(button);card.append(header,plans,action);fragment.append(card);
 }
 host.hidden=false;host.replaceChildren(fragment);w.app?.setTariffPlanView?.(w.app.currentTariffPlan||'all');
}
w.HotelTariffView={render};
})(window);
