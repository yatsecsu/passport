'use strict';
const collectionStamp=(()=>{
 const soundKey='yatsecsu.passport.stamp-sound.v1',duration=1800,impactAt=duration*.4,audioLeadIn=500;
 let soundEnabled=true,sound=null,tool=null,active=null,soundTimer=null;
 try{soundEnabled=localStorage.getItem(soundKey)!=='off'}
 catch(error){console.warn('Could not read the stamp sound preference.',error)}
 function prepare(){
  if(!tool){tool=new Image();tool.src='../assets/collection-tool.webp'}
  if(!sound&&soundEnabled){sound=new Audio('../assets/collection-impact.mp3');sound.preload='auto';sound.volume=.6;sound.load()}
 }
 function stop(){
  if(soundTimer!==null){clearTimeout(soundTimer);soundTimer=null}
  if(active){const finished=active;clearTimeout(finished.timer);finished.layer.remove();finished.mark?.classList.remove('fresh');active=null;finished.resolve()}
  if(sound){sound.pause();sound.currentTime=0}
 }
 function toggleSound(){
  soundEnabled=!soundEnabled;
  if(!soundEnabled){
   if(soundTimer!==null){clearTimeout(soundTimer);soundTimer=null}
   if(sound)sound.pause();
  }
  try{localStorage.setItem(soundKey,soundEnabled?'on':'off')}
  catch(error){console.warn('Could not save the stamp sound preference.',error);throw error}
  return soundEnabled;
 }
 function makeMark(entry,label,place){
  const mark=document.createElement('div');mark.className='collection-mark';mark.setAttribute('aria-hidden','true');
  mark.innerHTML=`<svg class="collection-imprint" viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
   <g fill="none" stroke="#ad1428" stroke-linecap="round">
    <circle cx="140" cy="140" r="112" stroke-width="6" stroke-dasharray="153 2 43 1 88 3 114 2 188 3 104 3"/>
    <circle cx="140" cy="140" r="102" stroke-width="2.5"/>
    <path d="M250 112c24-22 44 22 68 0s44 22 70 0M250 137c24-22 44 22 68 0s44 22 70 0M250 162c24-22 44 22 68 0s44 22 70 0M246 187c24-22 44 22 68 0s44 22 70 0" stroke-width="4"/>
   </g>
   <rect x="14" y="104" width="252" height="72" rx="3" fill="#ad1428" stroke="#ffe6bf" stroke-width="1.5"/>
   <g fill="#ad1428" text-anchor="middle" font-family="Georgia,serif" font-weight="700">
    <text x="140" y="82" font-size="17" letter-spacing="3">YAT SEC SU</text>
    <text class="collection-word" x="140" y="155" fill="#fff3cf" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="44" textLength="224" lengthAdjust="spacingAndGlyphs"></text>
    <text class="collection-place" x="140" y="200" font-size="14"></text>
    <text class="collection-id" x="140" y="224" font-size="12" letter-spacing="2"></text>
   </g>
  </svg>`;
  mark.querySelector('.collection-word').textContent=label;
  const placeText=mark.querySelector('.collection-place');placeText.textContent=place.toLocaleUpperCase();
  if(place.length>18){placeText.setAttribute('textLength','166');placeText.setAttribute('lengthAdjust','spacingAndGlyphs')}
  mark.querySelector('.collection-id').textContent='FILM '+entry.id;
  return mark;
 }
 function sync(book,entry,collected,label,place){
  const mark=book.querySelector(':scope > .collection-mark');
  if(collected&&!mark)book.append(makeMark(entry,label,place));
  else if(!collected&&mark){if(active?.mark===mark)stop();mark.remove()}
 }
 function strike(book,reduced){
  stop();prepare();
  if(soundEnabled&&sound){
   const play=()=>{soundTimer=null;if(!soundEnabled||!sound)return;sound.play().catch(error=>{if(error.name!=='AbortError')console.warn('Could not play the stamp sound.',error)})};
   const desktopPointer=window.matchMedia?.('(hover: hover) and (pointer: fine)').matches??false;
   const delay=!reduced&&desktopPointer?Math.max(0,impactAt-audioLeadIn):0;
   if(delay)soundTimer=setTimeout(play,delay);else play();
  }
  if(reduced)return Promise.resolve();
  const mark=book.querySelector(':scope > .collection-mark'),layer=document.createElement('div');
  layer.className='collection-strike';layer.setAttribute('aria-hidden','true');
  const shadow=document.createElement('div');shadow.className='collection-shadow';
  const handle=tool.cloneNode();handle.className='collection-tool';handle.alt='';
  layer.append(shadow,handle);mark?.classList.add('fresh');book.append(layer);
  return new Promise(resolve=>{
   const finish=()=>{if(active?.layer!==layer)return;clearTimeout(active.timer);layer.remove();mark?.classList.remove('fresh');active=null;resolve()};
   handle.addEventListener('animationend',finish,{once:true});
   active={layer,mark,resolve,timer:setTimeout(finish,duration+100)};
  });
 }
 return {duration,prepare,stop,toggleSound,makeMark,sync,strike,get soundEnabled(){return soundEnabled},get busy(){return active!==null}};
})();
