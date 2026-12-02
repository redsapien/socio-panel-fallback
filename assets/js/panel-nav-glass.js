(()=>{'use strict';
const paint=()=>{
 const nav=document.querySelector('nav.mobile-nav');if(!nav)return;
 const mobile=()=>Math.min(window.innerWidth||9999,document.documentElement.clientWidth||9999)<=720;
 if(!mobile()){for(const k of ['background','background-color','background-image','backdrop-filter','-webkit-backdrop-filter','border','border-bottom','box-shadow'])nav.style.removeProperty(k);return}
 const light=document.documentElement.dataset.theme==='light';
 // Inline important is intentional: legacy stylesheets contain later solid backgrounds and filters.
 nav.style.setProperty('background-color',light?'rgba(245,248,249,0.36)':'rgba(20,24,28,0.30)','important');
 nav.style.setProperty('background-image',light?'linear-gradient(180deg,rgba(255,255,255,.22) 0%,rgba(239,244,246,.38) 52%,rgba(229,236,239,.54) 100%)':'linear-gradient(180deg,rgba(41,47,52,.18) 0%,rgba(25,30,34,.30) 52%,rgba(13,17,20,.48) 100%)','important');
 nav.style.setProperty('backdrop-filter','blur(24px) saturate(150%)','important');nav.style.setProperty('-webkit-backdrop-filter','blur(24px) saturate(150%)','important');
 nav.style.setProperty('border','0','important');nav.style.setProperty('border-bottom','0','important');nav.style.setProperty('box-shadow','0 8px 26px rgba(0,0,0,.20)','important');
 nav.style.setProperty('background-clip','padding-box','important');
};
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;paint()})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint,{once:true});else paint();
window.addEventListener('load',paint,{once:true});window.addEventListener('resize',schedule,{passive:true});window.addEventListener('orientationchange',()=>setTimeout(paint,100),{passive:true});window.addEventListener('pageshow',paint);new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();