(()=>{'use strict';
const view=document.getElementById('view-mural'),agent=view&&view.querySelector('.support-agent'),log=document.getElementById('support-chat-log'),suggestions=view&&view.querySelector('.assistant-suggestions'),welcome=view&&view.querySelector('.assistant-chat-welcome'),human=view&&view.querySelector('.support-human-inline'),form=document.getElementById('support-chat-form');
const title=view&&view.querySelector('.support-agent-head b');if(title)title.textContent='Pregunte lo que quiera';
if(welcome)welcome.textContent='¿Cómo empezamos a impulsar su negocio hoy?';
if(log){log.setAttribute('aria-label','Conversación');const first=log.querySelector('.chat-bubble.bot');if(first){first.textContent='Cuénteme qué necesita y le orientamos desde aquí.';first.classList.add('chat-empty-prompt')}}
if(suggestions){suggestions.setAttribute('aria-label','Ideas para comenzar');suggestions.querySelectorAll('button').forEach(b=>{b.removeAttribute('disabled');b.removeAttribute('aria-disabled')})}
if(human){const small=human.querySelector('small'),bold=human.querySelector('b');if(small)small.textContent='HOLA, SOY CRISTIAN';if(bold)bold.textContent='Hablemos.';human.setAttribute('aria-label','Hola, soy Cristian. Hablemos.')}
if(form){const input=form.querySelector('textarea');if(input){input.placeholder='Pregunte aquí…';input.setAttribute('aria-label','Pregunte aquí')}}
})();
