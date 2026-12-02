(()=>{'use strict';
// Last UI-only pass: preserve all existing navigation and content, refine mobile readiness.
const human=document.querySelector('#view-mural .support-human-inline');if(human){const b=human.querySelector('b'),s=human.querySelector('small');if(s)s.textContent='HOLA, SOY CRISTIAN';if(b)b.textContent='Hablemos.';human.setAttribute('aria-label','Hola, soy Cristian. Hablemos.')}
const empty=document.querySelector('#view-news .notifications-empty-state');if(empty){const b=empty.querySelector('b');if(b)b.textContent='Todo al día';const icon=empty.querySelector('.notifications-empty-icon');if(icon)icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>'}
})();
