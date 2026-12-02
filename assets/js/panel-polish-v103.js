(()=>{'use strict';
// Suggestions stay optional, concise chips; their full prompts remain accessible to assistive tech.
document.querySelectorAll('#view-mural .assistant-suggestions [data-prompt]').forEach((b,i)=>{
 const labels=['Ventas','Presencia','Ideas'];b.textContent=labels[i]||b.textContent.trim();b.setAttribute('aria-label',b.dataset.prompt);b.title=b.dataset.prompt;
});
// The notification deck is demonstrative until a real backend feed is connected.
const deck=document.getElementById('notice-demo-stack');if(deck){deck.setAttribute('aria-label','Ejemplos de notificaciones');deck.querySelectorAll('.notice-demo').forEach(card=>{card.dataset.demoNotice='example';const small=card.querySelector('small');if(small)small.textContent='EJEMPLO';});}
const section=document.querySelector('#view-news .notification-section');if(section){const h=section.querySelector('.info-section-head h3');if(h)h.textContent='Notificaciones';const caption=section.querySelector('.info-section-caption');if(caption)caption.textContent='Ejemplos de notificaciones';const empty=section.querySelector('.notifications-empty-state');if(empty){const copy=empty.querySelector('span:last-child');if(copy)copy.textContent='No hay notificaciones de ejemplo para mostrar.';}}
})();
