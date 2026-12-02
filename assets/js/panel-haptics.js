/* Immediate, touch-only haptics for Sapien's primary mobile actions. */
(()=>{
 'use strict';
 if(!('vibrate' in navigator)||typeof navigator.vibrate!=='function')return;
 const targets=[
  '.mobile-nav a[data-view]','#app-rail .nav a[data-view]',
  '#rail-toggle','#settings-gear-top','#mobile-profile-trigger','#mobile-rail-backdrop','#rail-settings-button','#rail-drawer-close','#settings-close',
  '#mobile-open-profile','#mobile-open-settings','#mobile-agents-action',
  '#settings-open-profile','#settings-open-preferences','#settings-open-agents','#preferences-open-security',
  '#panel-notifications-toggle','.setting-switch',
  '#passkey-register','#auth-passkey-signin','#passkey-list button','#change-password',
  '#open-security','#settings-open-security','.assistant-suggestions button','.agent-node',
  '#settings-theme-toggle','#theme-toggle','#security-back','#preferences-back','#terms-back',
  '#agents-return','.account-v27-back','.account-mobile-back',
  '#request-close','#request-cancel','#request-send','#request-modal .request-upload-action',
  '.ecosystem-scroll-button','.web-service-more','.web-offer-cta-v41','.google-seo-more','.google-profile-more','.notice-dismiss','#settings-save','#settings-open-terms','#settings-open-preferences','#settings-open-security',
  '#view-mural .sapien-ai-send','#view-mural .chat-attach','#support-chat-input','#view-mural .sapien-chat-voice','#view-news [data-news-direction]','#view-news [data-news-page]','.news-carousel-controls button','#request-modal .request-upload-action',
  '#notification-welcome button','#view-ecosystem .ecosystem-scroll-button'
 ].join(',');
 let lastTarget=null,lastAt=0;
 const haptic=e=>{
  if(!e.isTrusted||!e.target||!e.target.closest)return false;
  const target=e.target.closest(targets);if(!target)return false;
  const now=Date.now();
  // pointerdown, touchstart and click may all describe one physical tap.
  if(target===lastTarget&&now-lastAt<260)return true;
  try{
   const accepted=navigator.vibrate(18);
   if(accepted!==false){lastTarget=target;lastAt=now;return true}
   return false;
  }catch(_){return false}
 };
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&e.isPrimary!==false&&e.button===0)haptic(e);
 },{capture:true,passive:true});
 // Legacy touch-only devices and engines where pointer input is absent.
 document.addEventListener('touchstart',e=>{
  if(e.touches&&e.touches.length===1)haptic(e);
 },{capture:true,passive:true});
 // Last-resort activation-event fallback for touch browsers that omit start events.
 document.addEventListener('click',e=>{
  if(e.pointerType&&e.pointerType!=='touch')return;
  if(!e.pointerType&&!(e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents))return;
  if(e.detail===0)return; // preserve keyboard/switch accessibility without a spurious pulse
  haptic(e);
 },{capture:true,passive:true});
})();
