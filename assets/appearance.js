'use strict';
(()=>{
 const key='yatsecsu.passport.theme.v1';
 const system=matchMedia('(prefers-color-scheme: dark)');
 let preferred=null;
 function preference(value){
  if(value===null||value==='light'||value==='dark')return value;
  console.warn('Ignoring an invalid passport theme preference.');
  return null;
 }
 try{preferred=preference(localStorage.getItem(key))}
 catch(error){console.warn('Could not read the passport theme preference.',error)}
 function apply(){
  const theme=preferred||(system.matches?'dark':'light');
  document.documentElement.dataset.theme=theme;
  document.documentElement.style.colorScheme=theme;
  dispatchEvent(new CustomEvent('passport-theme-change'));
 }
 window.passportAppearance=Object.freeze({
  get theme(){return document.documentElement.dataset.theme},
  toggle(){
   preferred=this.theme==='dark'?'light':'dark';
   apply();
   localStorage.setItem(key,preferred);
  }
 });
 system.addEventListener('change',()=>{if(preferred===null)apply()});
 addEventListener('storage',event=>{
  if(event.key===key||event.key===null){preferred=preference(event.newValue);apply()}
 });
 apply();
})();
