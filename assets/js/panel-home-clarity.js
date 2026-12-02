(()=>{'use strict';
const root=document.documentElement,host=document.querySelector('#view-ecosystem');if(!host||host.dataset.homeClarity==='v1')return;host.dataset.homeClarity='v1';
const groups=[...host.querySelectorAll('.ecosystem-carousel-section')];if(groups.length<3)return;
const later=groups.slice(1),button=document.createElement('button');button.type='button';button.className='rs-home-more';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',later.map((g,i)=>{if(!g.id)g.id='rs-preparation-group-'+(i+1);return g.id}).join(' '));
const labels={es:['Ver módulos en desarrollo','Ocultar módulos en desarrollo'],en:['See modules in development','Hide modules in development'],pt:['Ver módulos em desenvolvimento','Ocultar módulos em desenvolvimento']};
const copy=()=>labels[String(root.lang||'es').slice(0,2).toLowerCase()]||labels.es;
function render(){button.textContent=button.getAttribute('aria-expanded')==='true'?copy()[1]:copy()[0]}
function toggle(){const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));later.forEach(g=>{g.hidden=!open;g.setAttribute('aria-hidden',String(!open))});render()}
later.forEach(g=>{g.hidden=true;g.setAttribute('aria-hidden','true')});button.addEventListener('click',toggle);button.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){toggle();button.focus()}});groups[0].after(button);render();
new MutationObserver(()=>{render()}).observe(root,{attributes:true,attributeFilter:['lang']});
})();
