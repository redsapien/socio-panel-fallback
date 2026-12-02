(()=>{'use strict';
// Thicker, crisp send glyph; leave form behavior and accessible name untouched.
const send=document.querySelector('#support-chat-form button[type="submit"]');
if(send&&!send.dataset.iconRefined){send.dataset.iconRefined='true';send.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 11.8 20 4.2l-5.1 15.6-3.2-6.3-7.2-1.7Zm7.2 1.7L20 4.2" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
// Keep the empty notice state truthful and its check icon recognizable.
const empty=document.querySelector('#view-news .notifications-empty-state');
if(empty){const b=empty.querySelector('b');if(b)b.textContent='Todo al día';const icon=empty.querySelector('.notifications-empty-icon');if(icon)icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
})();
