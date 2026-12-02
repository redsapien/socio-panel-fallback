(()=>{'use strict';
 const root=document.documentElement;
 let raf=0;
 const mobile=()=>matchMedia('(max-width:720px)').matches;
 const removeInlineIf=(el,property,value)=>{if(el&&el.style.getPropertyValue(property)===value)el.style.removeProperty(property)};
 function repairScroll(){
  if(raf)return;
  raf=requestAnimationFrame(()=>{
   raf=0;
   const body=document.body,app=document.querySelector('.app'),main=document.querySelector('.app>.main'),content=document.querySelector('.app>.main>.content');
   if(!body||!mobile())return;
   const request=document.getElementById('request-modal'),settings=document.getElementById('settings-menu');
   const keyboardOpen=root.classList.contains('sapien-chat-keyboard')&&document.activeElement===document.getElementById('support-chat-input');
   const requestKeyboardOpen=root.classList.contains('request-keyboard-open')&&!request?.hidden&&request?.contains(document.activeElement);
   const overlayOpen=!!(!document.getElementById('auth-modal')?.hidden||(!request?.hidden&&request?.classList.contains('open'))||(!settings?.hidden)||['web-service-modal','google-seo-modal','google-profile-modal'].some(id=>{const modal=document.getElementById(id);return !!(modal&&!modal.hidden)})||root.classList.contains('mobile-rail-open')||root.classList.contains('account-menu-open'));
   if(!overlayOpen&&!keyboardOpen&&!requestKeyboardOpen){
    removeInlineIf(body,'overflow','hidden');
    removeInlineIf(root,'overflow','hidden');
    for(const el of [app,main,content]){removeInlineIf(el,'overflow','hidden');if(el&&['100vh','100dvh'].includes(el.style.height))el.style.removeProperty('height');if(el&&['100vh','100dvh'].includes(el.style.maxHeight))el.style.removeProperty('max-height')}
    if(getComputedStyle(root).overflowY==='hidden')root.style.setProperty('overflow-y','auto','important');
    if(getComputedStyle(body).overflowY==='hidden')body.style.setProperty('overflow-y','auto','important');
    if(content&&getComputedStyle(content).overflowY==='hidden')content.style.setProperty('overflow-y','visible','important');
    if(content&&content.style.webkitOverflowScrolling!=='touch')content.style.setProperty('-webkit-overflow-scrolling','touch','important');
   }
  });
 }
 const memory=Number(navigator.deviceMemory||0),cores=Number(navigator.hardwareConcurrency||0),connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 const slowConnection=!!(connection&&(connection.saveData||/^(slow-2g|2g|3g)$/.test(String(connection.effectiveType||''))));
 if((memory&&memory<=4)||(cores&&cores<=6)||slowConnection)root.classList.add('sapien-low-power');
 repairScroll();
 window.addEventListener('pageshow',repairScroll,{passive:true});
 window.addEventListener('orientationchange',()=>setTimeout(repairScroll,180),{passive:true});
 window.addEventListener('resize',repairScroll,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)repairScroll()},{passive:true});
 document.addEventListener('DOMContentLoaded',repairScroll,{once:true});
})();
