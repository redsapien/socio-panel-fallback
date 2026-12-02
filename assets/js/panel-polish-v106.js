(()=>{'use strict';
const mural=document.getElementById('view-mural');if(!mural)return;
const send=mural.querySelector('#support-chat-form button[type=\"submit\"]');if(send){send.style.setProperty('color','#fff','important');const svg=send.querySelector('svg');if(svg)svg.querySelectorAll('path').forEach(p=>{p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','2.8')})}
})();
