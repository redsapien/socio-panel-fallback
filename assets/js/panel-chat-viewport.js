/* Adapt only Hablemos while a real mobile software keyboard reduces the viewport. */
(()=>{
 'use strict';
 const input=document.getElementById('support-chat-input'),view=document.getElementById('view-mural'),root=document.documentElement;
 if(!input||!view)return;
 const mobile=window.matchMedia('(max-width:720px)'),vv=window.visualViewport;
 let restingHeight=0,raf=0,keyboardWasOpen=false;
 function readHeight(){return vv?vv.height:window.innerHeight}
 function remember(){if(document.activeElement!==input&&mobile.matches)restingHeight=Math.max(window.innerHeight||0,readHeight()||0)}
 function sync(){
  raf=0;const height=readHeight(),focus=document.activeElement===input,active=view.classList.contains('active')&&!view.hidden;
  if(!focus){remember();keyboardWasOpen=false;root.classList.remove('sapien-chat-keyboard');root.style.removeProperty('--sapien-chat-visible-height');root.style.removeProperty('--sapien-chat-visible-top');return}
  const baseline=restingHeight||Math.max(window.innerHeight||0,height||0);
  const open=mobile.matches&&active&&height>0&&(baseline-height)>110;
  root.classList.toggle('sapien-chat-keyboard',open);
  if(open){const safeHeight=Math.max(220,Math.round(height-18));root.style.setProperty('--sapien-chat-visible-height',safeHeight+'px');root.style.setProperty('--sapien-chat-visible-top',Math.round(vv?vv.offsetTop:0)+'px');if(!keyboardWasOpen){const log=document.getElementById('support-chat-log');requestAnimationFrame(()=>{if(log)log.scrollTo({top:log.scrollHeight,behavior:'auto'});const composer=document.getElementById('support-chat-form');composer?.scrollIntoView({block:'nearest',behavior:'auto'})})}}
  else{root.style.removeProperty('--sapien-chat-visible-height');root.style.removeProperty('--sapien-chat-visible-top')}
  keyboardWasOpen=open;
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(sync)}
 remember();input.addEventListener('focus',()=>{schedule();setTimeout(schedule,180);setTimeout(schedule,500)});
 input.addEventListener('blur',()=>setTimeout(schedule,60));window.addEventListener('resize',schedule,{passive:true});window.addEventListener('orientationchange',()=>{restingHeight=0;setTimeout(()=>{remember();schedule()},250)},{passive:true});
 if(vv){vv.addEventListener('resize',schedule,{passive:true});vv.addEventListener('scroll',schedule,{passive:true})}
 document.addEventListener('visibilitychange',schedule);window.addEventListener('hashchange',schedule);
})();
