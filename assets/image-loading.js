'use strict';
const passportImages=(()=>{
 const pending=new Set();
 const selector='img[data-passport-src]';
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const image=entry.target;
   if(!image.isConnected||!pending.has(image))continue;
   image.src=image.dataset.passportSrc;
   delete image.dataset.passportSrc;
   observer.unobserve(image);pending.delete(image);
  }
 }):null;
 function observe(image){
  if(!image.isConnected||pending.has(image))return;
  pending.add(image);observer.observe(image);
 }
 if(observer)new MutationObserver(records=>{
  for(const image of pending)if(!image.isConnected){observer.unobserve(image);pending.delete(image)}
  for(const record of records)for(const node of record.addedNodes){
   if(node.nodeType!==Node.ELEMENT_NODE||!node.isConnected)continue;
   if(node.matches(selector))observe(node);
   node.querySelectorAll(selector).forEach(observe);
  }
 }).observe(document.body,{childList:true,subtree:true});
 return {
  defer(image,src){
   // Native lazy loading may fetch many screens ahead; defer the source itself.
   if(observer)image.dataset.passportSrc=src;
   else image.src=src;
  }
 };
})();
