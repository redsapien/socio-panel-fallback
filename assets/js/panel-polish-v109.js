(()=>{'use strict';
const rail=document.getElementById('app-rail');
const toggle=document.getElementById('sidebar-collapse-toggle');
if(!rail||!toggle)return;
// A simple chevron communicates direction; no crossbar that reads as a boxed K.
toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5-7 7 7 7"></path></svg>';
const sync=()=>{const expanded=!document.documentElement.classList.contains('rail-collapsed');toggle.setAttribute('aria-expanded',String(expanded));toggle.setAttribute('aria-label',expanded?'Contraer menú lateral':'Expandir menú lateral');toggle.setAttribute('title',expanded?'Contraer menú':'Expandir menú');toggle.classList.toggle('is-collapsed',!expanded)};
sync();
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();
