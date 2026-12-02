(function(){
  'use strict';
  var title=document.getElementById('welcome-business-title');
  if(title){title.setAttribute('role','link');title.setAttribute('tabindex','0');title.setAttribute('aria-label','Abrir Soci@ y empezar a avanzar hoy')}
  function openAssistant(){var route=window.__SAPIEN_VIEW__;if(typeof route==='function'){try{route('mural',true);return}catch(error){}}window.location.hash='view-mural'}
  document.addEventListener('click',function(event){var node=event.target;while(node&&node!==document&&node.id!=='welcome-business-title')node=node.parentNode;if(!node||node===document)return;if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();openAssistant()},false);
  document.addEventListener('keydown',function(event){var node=event.target;if(!node||node.id!=='welcome-business-title')return;if(event.key==='Enter'||event.key===' '||event.key==='Spacebar'||event.keyCode===13||event.keyCode===32){event.preventDefault();node.click()}},false);
})();
