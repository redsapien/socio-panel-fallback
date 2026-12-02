(function(){
  'use strict';
  /* Native href is the fallback; use the app router when it is available. */
  document.addEventListener('click',function(event){
    var node=event.target;
    if(node&&node.nodeType===3)node=node.parentNode;
    while(node&&node!==document&&node.id!=='welcome-action-link')node=node.parentNode;
    if(!node||node===document)return;
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    var route=window.__SAPIEN_VIEW__;
    if(typeof route==='function'){
      event.preventDefault();
      try{route('mural',true)}catch(error){window.location.hash='view-mural'}
    }
  },false);
})();
