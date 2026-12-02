(()=>{'use strict';
const ids=['web-service-modal','google-seo-modal'];
const desktop=()=>matchMedia('(min-width:761px)').matches;
function apply(modal){if(!modal)return;const card=modal.querySelector('.web-service-modal-card.web-service-modal-fullscreen');const scroller=modal.querySelector('.web-modal-app-scroll,.google-service-modal-scroll');if(!card||!scroller)return;
if(desktop()){card.style.setProperty('display','flex','important');card.style.setProperty('flex-direction','column','important');card.style.setProperty('box-sizing','border-box','important');card.style.setProperty('width','min(calc(100vw - 80px),960px)','important');card.style.setProperty('height','72vh','important');card.style.setProperty('max-height','calc(100dvh - 40px)','important');card.style.setProperty('min-height','0','important');card.style.setProperty('overflow','hidden','important');card.style.setProperty('margin','auto','important');scroller.style.setProperty('display','flex','important');scroller.style.setProperty('flex-direction','column','important');scroller.style.setProperty('flex','1 1 auto','important');scroller.style.setProperty('min-height','0','important');scroller.style.setProperty('overflow-y','auto','important');}
else {for(const k of ['display','flex-direction','box-sizing','width','height','max-height','min-height','overflow','margin'])card.style.removeProperty(k);for(const k of ['display','flex-direction','flex','min-height','overflow-y'])scroller.style.removeProperty(k)}
}
for(const id of ids){const modal=document.getElementById(id);if(!modal)continue;new MutationObserver(()=>{if(!modal.hidden)apply(modal)}).observe(modal,{attributes:true,attributeFilter:['hidden','class']});apply(modal);}
window.addEventListener('resize',()=>ids.forEach(id=>{const m=document.getElementById(id);if(m&&!m.hidden)apply(m)}),{passive:true});
})();
