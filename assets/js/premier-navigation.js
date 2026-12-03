/* Navigation disclosure only: no changes to sections, guest data or publishing. */
(() => {
 'use strict';
 const sectionTabs={
  'section-home':'tab-nav-home','section-stay':'tab-nav-stay',
  'section-tariffs':'tab-nav-tariffs','section-dine':'tab-nav-dine',
  'section-celebrate':'tab-nav-celebrate','section-explore':'tab-nav-explore',
  'guest-feedback-section':'tab-nav-reviews','section-contact':'tab-nav-contact'
 };
 const primary=new Set(['section-home','section-stay','section-dine']);
 let nav,inner,more,panel,reserve,queued=false;
 function text(key,fallback){return window.HOTEL_PREMIER_I18N?.getText(key,fallback)||fallback;}
 function focusMore(){try{more?.focus({preventScroll:true});}catch{more?.focus();}}
 function close(returnFocus=false){
  if(!panel)return;
  panel.hidden=true;more.setAttribute('aria-expanded','false');
  if(returnFocus)focusMore();
 }
 function sync(sectionId=window.app?.activeSection,{closePanel=true}={}){
  if(!nav)return;
  const selected=sectionTabs[sectionId];
  for(const button of inner.querySelectorAll('.hotel-nav-tab')){
   if(button.id===selected)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
  for(const button of panel.querySelectorAll('[data-nav-section]')){
   const current=button.dataset.navSection===sectionId;
   button.classList.toggle('is-current',current);
   if(current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
  const secondary=Boolean(selected&&!primary.has(sectionId));
  more.classList.toggle('is-current',secondary);
  const label=window.HotelGuestLanguage?.text('More hotel sections')||'More hotel sections';
  const activeLabel=selected?document.getElementById(selected)?.textContent?.trim():'';
  more.setAttribute('aria-label',secondary&&activeLabel?label+' · '+activeLabel:label);
  reserve?.setAttribute('aria-label',text('btnReserveStay','Room Enquiry'));
  if(closePanel)close(panel.contains(document.activeElement));
 }
 function refresh(){
  if(!nav)return;
  const previouslyCompact=nav.classList.contains('is-compact');
  nav.classList.remove('is-compact');
  const compact=window.matchMedia('(max-width:899px)').matches||inner.scrollWidth>inner.clientWidth+1;
  nav.classList.toggle('is-compact',compact);
  if(!compact)close();
  else if(!previouslyCompact&&document.activeElement?.matches('#tab-nav-tariffs,#tab-nav-celebrate,#tab-nav-explore,#tab-nav-reviews,#tab-nav-contact'))focusMore();
  sync(window.app?.activeSection,{closePanel:false});
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh();});}
 function open(focusFirst=false){
  if(!nav?.classList.contains('is-compact'))return;
  panel.hidden=false;more.setAttribute('aria-expanded','true');
  if(focusFirst)panel.querySelector('button')?.focus();
 }
 function init(){
  nav=document.querySelector('.hotel-nav-editorial');if(!nav)return;
  inner=nav.querySelector('.hotel-nav-inner');more=document.getElementById('premier-nav-more');panel=document.getElementById('premier-nav-more-panel');reserve=inner.querySelector('.hotel-nav-reserve-btn');
  if(!inner||!more||!panel)return;
  more.addEventListener('click',()=>panel.hidden?open():close());
  more.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();open(true);}});
  panel.addEventListener('click',event=>{
   const button=event.target.closest('[data-nav-section]');if(!button||!window.app?.switchSection)return;
   close(event.detail===0);window.app.switchSection(button.dataset.navSection);
  });
  document.addEventListener('click',event=>{if(!nav.contains(event.target))close();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){event.preventDefault();close(true);}});
  document.addEventListener('focusin',event=>{if(!nav.contains(event.target))close();});
  nav.addEventListener('click',event=>{if(event.target.closest('.hotel-nav-reserve-btn'))close();});
  window.addEventListener('resize',schedule);
  if(window.MutationObserver)new MutationObserver(schedule).observe(nav,{subtree:true,childList:true,characterData:true});
  document.fonts?.ready?.then(schedule).catch(()=>{});
  refresh();
 }
 window.HotelPremierNav=Object.freeze({sync,refresh,close});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
