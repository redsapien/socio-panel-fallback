(()=>{'use strict';
// More conversational Help prompt, selectable starters, and a larger answer area.
const head=document.querySelector('#view-mural .support-agent-head b');if(head)head.textContent='Pregunte lo que quiera';
const greeting=document.querySelector('#view-mural .assistant-chat-welcome');if(greeting)greeting.textContent='¿Cómo empezamos a impulsar su negocio hoy?';
const log=document.getElementById('support-chat-log');if(log){log.setAttribute('aria-label','Conversación');const old=log.querySelector('.chat-bubble.bot');if(old&&old.hidden)old.textContent='Hola. Cuénteme qué necesita.'}
const suggestions=document.querySelector('#view-mural .assistant-suggestions');if(suggestions){suggestions.setAttribute('aria-label','Ideas para comenzar');suggestions.querySelectorAll('button').forEach(b=>{b.removeAttribute('disabled');b.removeAttribute('aria-disabled')})}
// Personal handoff label and photo scaled up without touching the linked destination.
const human=document.querySelector('#view-mural .support-human-inline');if(human){const small=human.querySelector('small'),bold=human.querySelector('b');if(small)small.textContent='HOLA, SOY CRISTIAN';if(bold)bold.textContent='Hablemos.';human.setAttribute('aria-label','Hola, soy Cristian. Hablemos por WhatsApp')}
// A calm bell state appears only after the last notification card is dismissed.
const deck=document.getElementById('notice-demo-stack');if(deck){const section=deck.closest('.notification-section');let empty=section&&section.querySelector('.notifications-empty-state');if(section&&!empty){empty=document.createElement('div');empty.className='notifications-empty-state';empty.setAttribute('role','status');empty.setAttribute('aria-live','polite');empty.innerHTML='<span class="notifications-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></span><b>Todo al día</b><span>No hay avisos pendientes por ahora.</span>';deck.after(empty)}const sync=()=>{const has=deck.querySelector('.notice-demo');deck.hidden=!has;if(empty)empty.hidden=!!has};new MutationObserver(sync).observe(deck,{childList:true});sync()}
})();
