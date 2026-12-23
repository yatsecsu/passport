'use strict';
(()=>{
 const selector='button,a[href],summary,[role="button"],svg[data-medal-id]';
 const authored=new WeakMap();
 const descriptions=new Map([
  [T('Paszport','Passport'),T('Przeglądaj wszystkie wpisy w paszporcie kanału.','Browse all entries in the channel passport.')],
  [T('Mapa','Map'),T('Zobacz miejsca z filmów na mapie.','Explore film locations on the map.')],
  [T('Filmy','Films'),T('Znajdź film do obejrzenia lub otwórz swój album pieczątek.','Find a film to watch or open your stamp album.')],
  [T('Nagrody','Awards'),T('Sprawdź zdobyte nagrody i warunki odblokowania kolejnych.','See your awards and how to unlock more.')],
  [T('Do obejrzenia','To watch'),T('Pokaż filmy, których jeszcze nie oznaczyłeś jako obejrzane.','Show films you have not yet marked as watched.')],
  [T('Obejrzane','Watched'),T('Pokaż filmy oznaczone przez Ciebie jako obejrzane. Możesz je ponownie uruchomić na YouTube.','Show films you have marked as watched. You can play them again on YouTube.')],
  [T('Wszystkie','All'),T('Pokaż wszystkie filmy, od najnowszych, niezależnie od oznaczenia.','Show every film, newest first, whether or not you have marked it as watched.')],
  [T('Mój paszport','My passport'),T('Otwórz album swoich zebranych pieczątek.','Open your collected stamp album.')],
  [T('Otwórz Mój paszport','Open My passport'),T('Otwórz album swoich zebranych pieczątek.','Open your collected stamp album.')],
  [T('Znajdź pierwszą pieczątkę','Find your first stamp'),T('Przejdź do filmów z pieczątkami do zebrania.','Browse films with stamps to collect.')],
  [T('Obejrzyj film','Watch film'),T('Otwórz film na YouTube w nowej karcie. Nie dodaje to pieczątki.','Open the film on YouTube in a new tab. This does not collect a stamp.')],
  [T('Zobacz w paszporcie','See in passport'),T('Otwórz wpis tego filmu w paszporcie kanału.','Open this film’s entry in the channel passport.')],
  [T('Otwórz w paszporcie →','Open in passport →'),T('Przejdź z mapy do wpisu tego filmu w paszporcie.','Go from the map to this film’s passport entry.')],
  [T('Kopiuj link','Copy link'),T('Skopiuj bezpośredni link do tego wpisu w paszporcie.','Copy a direct link to this passport entry.')],
  [T('✓ Skopiowano','✓ Copied'),T('Link został skopiowany do schowka.','The link has been copied to the clipboard.')],
  [T('Poprzednia strona','Previous page'),T('Przewróć stronę paszportu wstecz.','Turn to the previous passport page.')],
  [T('Następna strona','Next page'),T('Przewróć stronę paszportu dalej.','Turn to the next passport page.')],
  [T('Zamknij paszport','Close passport'),T('Zamknij paszport i pokaż okładkę.','Close the passport and show its cover.')],
  [T('Otwórz paszport','Open passport'),T('Otwórz okładkę paszportu.','Open the passport cover.')],
  [T('Poprzedni rozkład','Previous spread'),T('Przewróć rozkładówkę albumu wstecz.','Turn to the previous album spread.')],
  [T('Następny rozkład','Next spread'),T('Przewróć rozkładówkę albumu dalej.','Turn to the next album spread.')],
  [T('Zamknij Mój paszport','Close My passport'),T('Zamknij swój album i pokaż jego okładkę.','Close your album and show its cover.')],
  [T('Pobierz kopię pieczątek','Download stamp backup'),T('Pobierz plik ze swoimi pieczątkami, aby zachować kopię lub przenieść ją na inne urządzenie.','Download your stamps as a file to keep a backup or transfer it to another device.')],
  [T('Wczytaj kopię pieczątek','Import stamp backup'),T('Dodaj pieczątki z pobranej wcześniej kopii. Twoje obecne pieczątki pozostaną zachowane.','Add stamps from a previously downloaded backup. Your existing stamps will be kept.')],
  [T('Zezwól na statystyki','Allow analytics'),T('Włącz Google Analytics do pomiaru odwiedzin i użycia funkcji.','Enable Google Analytics to measure visits and feature usage.')],
  [T('Nie, dziękuję','No, thanks'),T('Korzystaj z paszportu bez Google Analytics.','Use the passport without Google Analytics.')],
  [T('Szczegóły i prywatność','Details and privacy'),T('Sprawdź zasady zbierania danych i ustawienia statystyk.','Read about data collection and analytics settings.')],
  [T('Prywatność Google','Google privacy'),T('Otwórz politykę prywatności Google w nowej karcie.','Open Google’s privacy policy in a new tab.')],
  [T('Kontakt: nasz kanał','Contact: our channel'),T('Otwórz nasz kanał YouTube w nowej karcie.','Open our YouTube channel in a new tab.')],
  [T('Kolejna nagroda →','Next award →'),T('Zobacz kolejną właśnie odblokowaną nagrodę.','View the next award you just unlocked.')],
  [T('Następny film →','Next film →'),T('Zamknij szczegóły nagrody i otwórz następny wpis z pieczątką do zebrania.','Close the award details and open the next entry with a stamp to collect.')],
  [T('Super!','Great!'),T('Zamknij szczegóły nagrody i wróć do paszportu.','Close the award details and return to the passport.')],
  [T('Zamknij','Close'),T('Zamknij to okno i wróć do strony.','Close this window and return to the page.')]
 ]);
 const staticDescriptions={
  channel:T('Otwórz nasz kanał YouTube w nowej karcie.','Open our YouTube channel in a new tab.'),
  share:T('Udostępnij link do całego paszportu lub skopiuj go do schowka.','Share a link to the whole passport or copy it to the clipboard.'),
  'analytics-settings':T('Sprawdź zasady prywatności i zmień swój wybór dotyczący statystyk.','Review privacy information and change your analytics choice.'),
  'spotted-map-link':T('Otwórz mapę całego kanału w Spotted by w nowej karcie.','Open the whole channel’s Spotted by map in a new tab.')
 };
 function labelFor(control){
  return (control.getAttribute('aria-label')||(control.getAttribute('role')==='tab'?control.firstChild?.textContent:control.textContent)||'').replace(/\s+/g,' ').trim();
 }
 function headingFor(control){
  if(control.matches('.thumb-link'))return T('Obejrzyj film','Watch film');
  if(control.matches('.row'))return control.querySelector('b').textContent;
  if(control.matches('.leaflet-control-zoom-in'))return T('Powiększ mapę','Zoom in');
  if(control.matches('.leaflet-control-zoom-out'))return T('Pomniejsz mapę','Zoom out');
  if(control.matches('.leaflet-popup-close-button'))return T('Zamknij podgląd','Close preview');
  if(control.matches('.leaflet-marker-icon'))return T('Miejsce z filmu','Film location');
  if(control.matches('a[aria-label]')&&control.textContent.trim())return control.textContent.trim();
  return labelFor(control).replace(/^[🔗✓]\s*/u,'');
 }
 function descriptionFor(control){
  if(staticDescriptions[control.id])return staticDescriptions[control.id];
  if(control.matches('.leaflet-control-zoom-in'))return T('Powiększ mapę.','Zoom in on the map.');
  if(control.matches('.leaflet-control-zoom-out'))return T('Pomniejsz mapę.','Zoom out on the map.');
  if(control.matches('.leaflet-popup-close-button'))return T('Zamknij podgląd miejsca na mapie.','Close the location preview on the map.');
  if(control.closest('.leaflet-control-attribution'))return T('Otwórz stronę dostawcy mapy lub danych mapowych.','Open the map or map-data provider’s website.');
  if(control.matches('.nav:disabled'))return control.closest('.stage')?.querySelector('[aria-busy="true"]')?T('Trwa przewracanie strony.','A page is turning.'):control.matches('.prev')?T('Paszport jest zamknięty. Otwórz go prawą strzałką.','The passport is closed. Open it with the right arrow.'):T('To ostatnia rozkładówka paszportu.','This is the last passport spread.');
  if(authored.has(control))return authored.get(control);
  const label=labelFor(control);
  if(control.matches('summary'))return control.parentElement.open?T('Zwiń listę kolejnych wpisów w paszporcie.','Collapse the list of upcoming passport entries.'):T('Rozwiń listę kolejnych wpisów w paszporcie.','Expand the list of upcoming passport entries.');
  if(control.matches('.dot'))return T(`Przejdź do wpisu: ${label}.`,`Go to entry: ${label}.`);
  if(control.matches('.row'))return T(`Otwórz wpis w paszporcie: ${control.querySelector('b').textContent}.`,`Open passport entry: ${control.querySelector('b').textContent}.`);
  if(control.matches('.album-stamp'))return T(`Otwórz wpis tej pieczątki w paszporcie: ${label}.`,`Open this stamp’s passport entry: ${label}.`);
  if(control.matches('.thumb-link'))return descriptions.get(T('Obejrzyj film','Watch film'));
  return descriptions.get(label)||label;
 }
 // Action-owned titles can change after rendering. Save their text, but suppress native bubbles.
 function capture(control){
  const title=control.getAttribute('title');
  if(title!==null){if(title)authored.set(control,title);else authored.delete(control);control.removeAttribute('title')}
 }
 function scan(root){
  if(!(root instanceof Element)&&root!==document)return;
  if(root instanceof Element){const control=root.closest(selector);if(control)capture(control)}
  root.querySelectorAll(selector).forEach(capture);
 }
 const tooltip=el('div',null,'passport-tooltip');
 tooltip.id='passport-tooltip';tooltip.hidden=true;tooltip.setAttribute('role','tooltip');
 const usePopover=typeof tooltip.showPopover==='function';
 if(usePopover)tooltip.setAttribute('popover','manual');
 document.body.append(tooltip);
 let active=null,openTimer=0,closeTimer=0,dismissed=null,keyboard=false;
 function describe(control,add){
  const ids=new Set((control.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));
  if(add)ids.add(tooltip.id);else ids.delete(tooltip.id);
  if(ids.size)control.setAttribute('aria-describedby',[...ids].join(' '));else control.removeAttribute('aria-describedby');
 }
 function hide(){
  clearTimeout(openTimer);clearTimeout(closeTimer);
  if(active)describe(active,false);
  active=null;
  if(usePopover&&tooltip.matches(':popover-open'))tooltip.hidePopover();
  tooltip.hidden=true;
 }
 function paint(control){
  capture(control);
  const content=el('div',null,'passport-tip-content');
  const art=control.matches('svg[data-medal-id]')?control:control.querySelector('svg[data-medal-id]');
  const medal=art&&MEDALS.find(m=>m.id===art.dataset.medalId);
  if(medal){
   const earned=isEarned(medal),count=value(medal);
   const row=el('div',null,'passport-tip-award'),preview=el('div',null,'passport-tip-award-art');
   const svg=html(medalSVG(medal,earned));
   svg.removeAttribute('data-medal-id');svg.removeAttribute('aria-label');svg.setAttribute('aria-hidden','true');
   svg.querySelectorAll('animate,animateTransform').forEach(node=>node.remove());
   preview.append(svg);
   const copy=el('div',null,'passport-tip-award-copy');
   copy.append(el('div',earned?T('Nagroda zdobyta','Award earned'):T('Do odblokowania','To unlock'),'passport-tip-kicker'),el('div',medal.name[pl?0:1],'passport-tip-heading'),el('div',desc(medal),'passport-tip-description'));
   row.append(preview,copy);content.append(row);
   const progress=el('div',null,'passport-tip-progress'),label=el('div',null,'passport-tip-progress-label');
   label.append(el('span',medal.kind==='films'?T('Zebrane pieczątki','Collected stamps'):T('Kraje z pieczątką','Countries with a stamp')),el('strong',`${Math.min(count,medal.n)} / ${medal.n}`));
   const track=el('div',null,'passport-tip-progress-track'),fill=el('span',null,'passport-tip-progress-fill');
   track.setAttribute('aria-hidden','true');fill.style.width=Math.min(100,count/medal.n*100)+'%';track.append(fill);progress.append(label,track);content.append(progress);
   if(control.matches('button')||control.closest('button')){
    const footer=el('div',null,'passport-tip-footer');
    footer.append(el('span',T('Kliknij medal, aby zobaczyć szczegóły.','Click the medal to see its details.')));content.append(footer);
   }
  }else{
   const navigation=control.matches('.nav,.dot,.row,.album-stamp,[role="tab"],summary');
   const youtube=control.matches('a[href*="youtu"]');
   const heading=headingFor(control);
   content.append(el('div',youtube?'YouTube':navigation?T('Nawigacja','Navigation'):T('Twój paszport','Your passport'),'passport-tip-kicker'),el('div',heading,'passport-tip-heading'));
   const description=descriptionFor(control);
   if(description!==heading)content.append(el('div',description,'passport-tip-description'));
  }
  tooltip.replaceChildren(content);
 }
 function position(){
  if(!active||tooltip.hidden)return;
  const viewport=window.visualViewport;
  const width=viewport?.width||innerWidth,height=viewport?.height||innerHeight;
  const x=viewport?.offsetLeft||0,y=viewport?.offsetTop||0,gap=12,edge=12;
  const anchor=active.getBoundingClientRect();
  if(!anchor.width||!anchor.height||anchor.bottom<y||anchor.top>y+height){hide();return}
  tooltip.style.maxWidth=Math.max(0,width-edge*2)+'px';
  const box=tooltip.getBoundingClientRect();
  const above=anchor.top-gap-box.height>=y+edge||anchor.top-y>y+height-anchor.bottom;
  const left=Math.max(x+edge,Math.min(anchor.left+anchor.width/2-box.width/2,x+width-edge-box.width));
  const top=Math.max(y+edge,Math.min(above?anchor.top-gap-box.height:anchor.bottom+gap,y+height-edge-box.height));
  tooltip.dataset.side=above?'above':'below';
  tooltip.style.left=left+'px';tooltip.style.top=top+'px';
  tooltip.style.setProperty('--tip-arrow-x',Math.max(20,Math.min(box.width-20,anchor.left+anchor.width/2-left))+'px');
 }
 function show(){
  if(!active?.isConnected){hide();return}
  const anchor=active.getBoundingClientRect(),viewport=window.visualViewport;
  const top=viewport?.offsetTop||0,bottom=top+(viewport?.height||innerHeight);
  // Keyboard focus may arrive before the page's smooth scroll reaches the control.
  if(keyboard&&(anchor.bottom<top||anchor.top>bottom))return;
  const host=active.closest('dialog[open]')||document.body;
  if(tooltip.parentNode!==host)host.append(tooltip);
  paint(active);tooltip.hidden=false;
  if(usePopover&&!tooltip.matches(':popover-open'))tooltip.showPopover();
  describe(active,true);position();
 }
 function schedule(control,fromKeyboard){
  clearTimeout(closeTimer);
  if(control===dismissed)return;
  if(active===control&&!tooltip.hidden){keyboard=fromKeyboard;return}
  hide();active=control;keyboard=fromKeyboard;
  openTimer=setTimeout(show,fromKeyboard?0:600);
 }
 function controlFor(target){
  if(!(target instanceof Element)||tooltip.contains(target)||target.closest('#dlg'))return null;
  return target.closest('.icon-control');
 }
 scan(document);
 new MutationObserver(records=>{
  const roots=new Set();
  for(const record of records){
   if(tooltip.contains(record.target))continue;
   roots.add(record.target instanceof Element?record.target:record.target.parentElement);
   for(const node of record.addedNodes)if(node instanceof Element&&node!==tooltip)roots.add(node);
  }
  roots.forEach(scan);
  if(active&&!active.isConnected)hide();
  else if(active&&!tooltip.hidden&&[...roots].some(root=>root?.contains(active))){paint(active);position()}
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','aria-pressed','open','disabled']});
 document.addEventListener('pointerover',event=>{
  if(event.pointerType==='touch')return;
  if(keyboard&&(active===document.activeElement||dismissed===document.activeElement))return;
  const control=controlFor(event.target);
  if(control)schedule(control,false);
 });
 document.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch'||(!event.movementX&&!event.movementY))return;
  const control=controlFor(event.target);
  if(dismissed&&control!==dismissed)dismissed=null;
  if(keyboard&&control)schedule(control,false);
 });
 document.addEventListener('pointerout',event=>{
  const next=event.relatedTarget;
  if(!active||keyboard)return;
  if(next instanceof Node&&(active.contains(next)||tooltip.contains(next)))return;
  if(active.contains(event.target)||tooltip.contains(event.target))closeTimer=setTimeout(hide,130);
 });
 tooltip.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
 document.addEventListener('focusin',event=>{
  const control=controlFor(event.target);
  if(control?.matches(':focus-visible'))schedule(control,true);
 });
 document.addEventListener('focusout',event=>{if(active===event.target&&keyboard)hide()});
 document.addEventListener('keydown',event=>{
  if(event.key==='Tab')dismissed=null;
  if(event.key==='Escape'&&active){dismissed=active;hide();event.preventDefault();event.stopPropagation()}
 },true);
 document.addEventListener('pointerdown',()=>{dismissed=null;hide()},true);
 document.addEventListener('scroll',event=>{
  if(tooltip.contains(event.target))return;
  if(keyboard&&active===document.activeElement){if(tooltip.hidden)show();else position()}else hide();
 },true);
 window.addEventListener('resize',position);
 window.visualViewport?.addEventListener('resize',position);
 window.addEventListener('blur',hide);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
})();
