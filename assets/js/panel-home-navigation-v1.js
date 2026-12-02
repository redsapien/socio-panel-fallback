(()=>{'use strict';
const byId=id=>document.getElementById(id);
const shortBrand=value=>String(value||'').trim().split(/\s+/).filter(Boolean).slice(0,2).join(' ');
const setWelcomeQuestion=(node,value)=>{if(!node)return;const link=node.querySelector('#welcome-action-link');const target=link||node;if(target.textContent!==value)target.textContent=value};
const refreshIdentity=()=>{
 const context=window.__SOCI_CONTEXT__||{};
 const accountName=String(byId('account-profile-name')?.textContent||'').trim();
 const first=String(context.firstName||(!/^su cuenta$/i.test(accountName)?accountName.split(/\s+/)[0]:'')||'').trim().split(/\s+/)[0];
 const brand=shortBrand(context.businessName||byId('settings-business')?.value||'');
 const greeting=byId('welcome-title'),question=byId('welcome-business-title'),tagline=document.querySelector('#view-ecosystem>.sapien-brand-tagline');
 if(greeting&&first){const value='Hola, '+first+'.';if(greeting.textContent!==value)greeting.textContent=value}
 if(question&&brand){const value='¿Qué creamos hoy para '+brand+'?';setWelcomeQuestion(question,value)}
 if(tagline&&tagline.textContent!=='Nosotros hacemos todo y lo dejamos en automático.')tagline.textContent='Nosotros hacemos todo y lo dejamos en automático.';
 const welcome=byId('socio-chat-greeting');if(welcome){let lockup=welcome.querySelector('.socio-chat-lockup');if(!lockup){lockup=document.createElement('em');lockup.className='socio-chat-lockup';lockup.setAttribute('aria-hidden','true');const img=document.createElement('img');img.src='/assets/brand/socio-s-v8.svg';img.alt='';const ia=document.createElement('small');ia.textContent='IA';lockup.append(img,ia);welcome.insertBefore(lockup,welcome.firstChild)}else{const ia=lockup.querySelector('small');if(ia&&ia.textContent!=='IA')ia.textContent='IA'}
  const strong=welcome.querySelector('strong'),copy=welcome.querySelector('span');if(strong&&first){const value='Hola, '+first+'. ¿Cómo está?';if(strong.textContent!==value)strong.textContent=value}if(copy&&brand){const value='IA para '+brand+'. ¿Qué avanzamos hoy?';if(copy.textContent!==value)copy.textContent=value}
 }
};
const scheduleIdentity=()=>requestAnimationFrame(refreshIdentity);
document.addEventListener('sapien:business-profile',scheduleIdentity);
document.addEventListener('sapien:language-changed',scheduleIdentity);
const name=byId('account-profile-name');if(name)new MutationObserver(scheduleIdentity).observe(name,{subtree:true,childList:true,characterData:true});
const business=byId('settings-business');if(business)business.addEventListener('change',scheduleIdentity);
scheduleIdentity();let tries=0;const bootRetry=setInterval(()=>{scheduleIdentity();if(++tries>=24)clearInterval(bootRetry)},350);
function routeTo(key,push){const target=byId('view-'+key);if(!target)return false;const main=window.__SAPIEN_VIEW__;
 if(typeof main==='function'){try{main(key,push);if(target.classList.contains('active')&&!target.hidden)return true}catch(error){console.warn('Soci@ route fallback used',error)}}
 document.querySelectorAll('.view').forEach(view=>{const active=view===target;view.hidden=!active;view.classList.toggle('active',active)});
 document.querySelectorAll('#app-rail [data-view],.mobile-nav [data-view]').forEach(link=>{const active=link.dataset.view===key;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
 document.body.classList.toggle('socio-chat-open',key==='mural');
 try{const url=new URL(location.href);url.hash='view-'+key;history[push?'pushState':'replaceState']({module:key},'',url.pathname+url.search+url.hash)}catch(_){}
 try{window.scrollTo({top:0,left:0,behavior:'instant'})}catch(_){}
 return true;
}
// Independent bubble-phase safety net. The primary router handles normal clicks; this only repairs a missed state transition.
document.addEventListener('click',event=>{
 const link=event.target&&event.target.closest&&event.target.closest('#app-rail [data-view],.mobile-nav [data-view],.socio-companion-fab[data-view]');if(!link)return;
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const key=link.dataset.view;if(!key||!byId('view-'+key))return;
 const target=byId('view-'+key);if(!target.hidden&&target.classList.contains('active')&&location.hash==='#view-'+key)return;
 event.preventDefault();routeTo(key,true);
},false);
// Keep the floating AI shortcut visible, but remove it from the hit target when it would cover a real action.
const fab=document.querySelector('.socio-companion-fab');let frame=0;
const updateFab=()=>{frame=0;if(!fab)return;const r=fab.getBoundingClientRect();let overlaps=false;for(const el of document.querySelectorAll('#view-ecosystem .web-offer-cta-v41,#view-ecosystem .ecosystem-scroll-button,#view-ecosystem .ecosystem-more-tile')){if(el.hidden||!el.getClientRects().length)continue;const b=el.getBoundingClientRect();if(b.width&&b.height&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top){overlaps=true;break}}fab.hidden=overlaps;fab.tabIndex=overlaps?-1:0;fab.setAttribute('aria-hidden',overlaps?'true':'false')};
const requestFabCheck=()=>{if(!frame)frame=requestAnimationFrame(updateFab)};
window.addEventListener('scroll',requestFabCheck,{passive:true,capture:true});window.addEventListener('resize',requestFabCheck,{passive:true});document.addEventListener('scroll',requestFabCheck,{passive:true,capture:true});window.addEventListener('pageshow',requestFabCheck,{passive:true});document.addEventListener('click',requestFabCheck,true);requestFabCheck();
})();
