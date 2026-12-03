(()=>{
  const menu=document.getElementById('settings-menu');
  const gear=document.getElementById('settings-gear-top');
  const mobile=document.getElementById('rail-toggle');
  const rail=document.getElementById('app-rail');
  const backdrop=document.getElementById('mobile-rail-backdrop');
  const drawerClose=document.getElementById('rail-drawer-close');
  const collapse=document.getElementById('sidebar-collapse-toggle');
  const railSettings=document.getElementById('rail-settings-button');
  const paneIds=['profile','settings','preferences','security','terms'];
  function selectPane(name){if(!['profile','settings','preferences','security','terms'].includes(name))name='settings';menu.scrollTop=0;menu.dataset.accountPane=name;paneIds.forEach(k=>{const el=document.getElementById('account-pane-'+k);if(el)el.hidden=k!==name});const title=document.getElementById('account-sheet-title');if(title)title.textContent=name==='profile'?'Perfil':name==='security'?'Seguridad':name==='preferences'?'Configuración':name==='terms'?'Términos y privacidad':'Menú';if(window.__SAPIEN_I18N__&&window.__SAPIEN_I18N__.apply)requestAnimationFrame(()=>window.__SAPIEN_I18N__.apply());const back=document.getElementById('account-mobile-back');if(back){const backTarget=name==='security'?'preferences':'settings';back.dataset.backPane=backTarget;back.hidden=name==='settings';back.setAttribute('aria-label',name==='security'?'Volver a Configuración':mq.matches?'Volver al menú':'Volver al menú de cuenta')}const preferenceBack=document.getElementById('preferences-back');if(preferenceBack)preferenceBack.hidden=name!=='preferences';if(window.__SAPIEN_I18N__&&window.__SAPIEN_I18N__.apply)requestAnimationFrame(()=>window.__SAPIEN_I18N__.apply())}
  window.__rsSelectAccountPane=selectPane;
  function populateProfile(){const source=document.getElementById('account-profile-name'),email=document.getElementById('account-profile-email'),business=document.getElementById('top-business-name');const set=(id,v)=>{const x=document.getElementById(id);if(x&&v!=null)x.value=v};set('settings-email',email&&email.textContent!=='Su correo de acceso'?email.textContent:'')}

  if(!menu||!rail)return;
  const hintText=el=>el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent.trim();
  const updateHint=el=>{if(el.hasAttribute('data-hint'))el.dataset.hint=hintText(el)};
  const hintObserver=new MutationObserver(ms=>ms.forEach(m=>updateHint(m.target)));
  document.querySelectorAll('[data-hint]').forEach(el=>{updateHint(el);hintObserver.observe(el,{attributes:true,attributeFilter:['aria-label','title']})});
  const mq=window.matchMedia('(max-width:720px)');
  let returnFocus=null;
  const setSettingState=(open,restore=true,reflowOnly=false)=>{
    if(open&&!reflowOnly)returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
    menu.hidden=!open;menu.setAttribute('aria-modal',mq.matches?'true':'false');
    if(open){const mobileMode=mq.matches;menu.style.setProperty('position','fixed','important');menu.style.setProperty('box-sizing','border-box','important');menu.style.setProperty('z-index','190','important');menu.style.setProperty('overflow-y','auto','important');menu.style.setProperty('font-size','16px','important');menu.style.setProperty('line-height','1.55','important');if(mobileMode){menu.style.setProperty('inset','0','important');menu.style.setProperty('width','100%','important');menu.style.setProperty('min-width','0','important');menu.style.setProperty('height','100dvh','important');menu.style.setProperty('max-height','100dvh','important');menu.style.setProperty('border-radius','0','important');menu.style.setProperty('z-index','3200','important');menu.style.setProperty('padding','calc(env(safe-area-inset-top) + 18px) max(18px, env(safe-area-inset-right)) calc(env(safe-area-inset-bottom) + 24px) max(18px, env(safe-area-inset-left))','important')}else{menu.style.removeProperty('inset');menu.style.removeProperty('border-radius');menu.style.setProperty('z-index','400','important');menu.style.setProperty('inset','70px 0 0 var(--rail-width,252px)','important');menu.style.setProperty('width','auto','important');menu.style.setProperty('min-width','0','important');menu.style.setProperty('height','calc(100dvh - 70px)','important');menu.style.setProperty('max-height','calc(100dvh - 70px)','important');menu.style.setProperty('padding','max(32px,5vh) clamp(24px,6vw,100px) 40px','important');menu.style.setProperty('border-radius','0','important')}}
    document.body.classList.toggle('account-menu-open',open);
    document.documentElement.classList.toggle('account-menu-open',open);
    const content=document.querySelector('.content'),nav=document.querySelector('.mobile-nav');
    if(content)content.hidden=false;
    if(nav)nav.hidden=false;
    if(rail)rail.hidden=false;
    if(gear){gear.setAttribute('aria-expanded',open?'true':'false');gear.setAttribute('aria-label',open?'Cerrar configuración':'Abrir configuración')}
    if(open&&!reflowOnly){menu.scrollTop=0;if(!window.__RS_FACTORY_PREVIEW__)populateProfile();const first=document.getElementById('settings-close');if(first)setTimeout(()=>{const active=document.activeElement;if(!menu.hidden&&!(active&&menu.contains(active)&&active.matches('input,textarea,select,[contenteditable=true]')))first.focus({preventScroll:true})},40)}else if(!open&&returnFocus&&returnFocus.isConnected){const el=returnFocus;returnFocus=null;if(restore)setTimeout(()=>{if(el.getClientRects().length)el.focus({preventScroll:true})},0)}
  };
  const drawerOpen=()=>document.documentElement.classList.contains('mobile-rail-open');
  const fitMobileDrawer=()=>{if(!mq.matches||!drawerOpen()||!rail)return;requestAnimationFrame(()=>{if(!drawerOpen())return;rail.style.setProperty('overflow-y','auto','important');rail.style.setProperty('overflow-x','hidden','important');rail.style.setProperty('overscroll-behavior','contain','important');const actions=document.querySelector('#app-rail .mobile-account-actions');if(actions){actions.style.setProperty('display','flex','important');actions.style.setProperty('visibility','visible','important');actions.style.setProperty('flex','0 0 auto','important');actions.style.setProperty('height','auto','important');actions.style.setProperty('max-height','none','important');actions.style.setProperty('overflow','visible','important');actions.querySelectorAll('.mobile-account-action,.share-friend').forEach(item=>{if(!item.hidden){item.style.setProperty('display','flex','important');item.style.setProperty('visibility','visible','important');item.style.setProperty('pointer-events','auto','important')}})}})};
  let drawerCloseTimer=0;
  const setDrawerState=open=>{
    const root=document.documentElement,body=document.body;
    if(open){clearTimeout(drawerCloseTimer);root.classList.remove('drawer-closing');body.classList.remove('drawer-closing')}
    else if(root.classList.contains('mobile-rail-open')){
      // Close hit-testing and accessibility state synchronously. The former 190ms
      // delayed close left the z-index:3000 drawer over the account sheet and
      // swallowed taps/keyboard focus while the sheet sat at z-index:1200.
      clearTimeout(drawerCloseTimer);root.classList.add('drawer-closing');body.classList.add('drawer-closing');
    }
    const allowed=open&&mq.matches;
    root.classList.toggle('mobile-rail-open',allowed);
    body.classList.toggle('mobile-rail-open',allowed);
    if(backdrop){backdrop.hidden=!allowed;backdrop.setAttribute('aria-hidden',allowed?'false':'true');backdrop.style.setProperty('display',allowed?'block':'none','important')}
    if(rail){if(mq.matches)rail.setAttribute('aria-hidden',allowed?'false':'true');else rail.removeAttribute('aria-hidden');if(allowed){rail.style.setProperty('display','flex','important');rail.style.setProperty('position','fixed','important');rail.style.setProperty('left','0','important');rail.style.setProperty('top','0','important');rail.style.setProperty('bottom','0','important');rail.style.setProperty('right','0','important');rail.style.setProperty('height','100dvh','important');rail.style.setProperty('width','100vw','important');rail.style.setProperty('max-width','100vw','important');rail.style.setProperty('overflow-y','hidden','important');rail.style.setProperty('z-index','3000','important');rail.style.removeProperty('transform');rail.style.setProperty('pointer-events','auto','important');rail.style.setProperty('box-shadow','20px 0 70px rgba(0,0,0,.55)','important')}else{rail.style.setProperty('pointer-events','none','important');['display','position','left','top','bottom','right','height','width','max-width','overflow-y','z-index','transform','box-shadow'].forEach(k=>rail.style.removeProperty(k));if(!mq.matches)rail.style.removeProperty('pointer-events')}}
    if(backdrop){if(allowed){backdrop.style.setProperty('position','fixed','important');backdrop.style.setProperty('inset','0','important');backdrop.style.setProperty('z-index','2990','important');backdrop.style.setProperty('background','rgba(4,5,7,.68)','important');backdrop.style.setProperty('backdrop-filter','blur(3px)','important');backdrop.style.setProperty('-webkit-backdrop-filter','blur(3px)','important')}else{['position','inset','z-index','background','backdrop-filter','-webkit-backdrop-filter'].forEach(k=>backdrop.style.removeProperty(k))}}
    if(mobile){mobile.setAttribute('aria-expanded',allowed?'true':'false');mobile.setAttribute('aria-label',allowed?'Cerrar menú':'Abrir menú')}
    if(allowed){fitMobileDrawer();setTimeout(fitMobileDrawer,450);if(drawerClose)setTimeout(()=>drawerClose.focus(),40)}
    if(!allowed&&root.classList.contains('drawer-closing')){
      drawerCloseTimer=setTimeout(()=>{
        root.classList.remove('drawer-closing');body.classList.remove('drawer-closing');
        if(rail){['display','position','left','top','bottom','right','height','width','max-width','overflow-y','z-index','transform','box-shadow'].forEach(k=>rail.style.removeProperty(k));rail.style.setProperty('pointer-events','none','important')}
      },190);
    }
  };
  // Moto E15/Android hardening: route a touch by the hamburger's geometry before document-level
  // synthetic-click routers run. The hidden theme control or an animation may not steal this tap.
  let hamburgerTouch=null,suppressHamburgerClickUntil=0;
  window.addEventListener('pointerdown',e=>{
    if(!mq.matches||e.pointerType!=='touch'||!mobile||mobile.getClientRects().length===0)return;
    const r=mobile.getBoundingClientRect();
    if(e.clientX>=r.left-3&&e.clientX<=r.right+3&&e.clientY>=r.top-3&&e.clientY<=r.bottom+3)
      hamburgerTouch={id:e.pointerId,x:e.clientX,y:e.clientY};
  },true);
  window.addEventListener('pointerup',e=>{
    const t=hamburgerTouch;hamburgerTouch=null;
    if(!t||!mq.matches||t.id!==e.pointerId||Math.abs(e.clientX-t.x)>18||Math.abs(e.clientY-t.y)>18)return;
    e.preventDefault();e.stopImmediatePropagation();suppressHamburgerClickUntil=Date.now()+650;
    const open=!drawerOpen();setSettingState(false,false);setDrawerState(open);
    if(open&&drawerClose)setTimeout(()=>drawerClose.focus({preventScroll:true}),80);
  },true);
  window.addEventListener('pointercancel',()=>{hamburgerTouch=null},true);
  window.addEventListener('click',e=>{
    if(Date.now()>suppressHamburgerClickUntil||!mobile)return;
    const r=mobile.getBoundingClientRect();
    if(e.clientX>=r.left-3&&e.clientX<=r.right+3&&e.clientY>=r.top-3&&e.clientY<=r.bottom+3){
      e.preventDefault();e.stopImmediatePropagation();suppressHamburgerClickUntil=0;
    }
  },true);
  const applyViewport=()=>{
    const isMobile=mq.matches;
    if(mobile){mobile.style.setProperty('display',isMobile?'grid':'none','important');mobile.style.setProperty('visibility',isMobile?'visible':'hidden','important');mobile.style.setProperty('pointer-events',isMobile?'auto':'none','important')}
    if(gear){gear.style.setProperty('display','none','important');gear.style.setProperty('visibility','hidden','important');gear.style.setProperty('pointer-events','none','important')}
    if(collapse)collapse.style.setProperty('display',isMobile?'none':'grid','important');
    if(!isMobile)setDrawerState(false);
    if(!menu.hidden)setSettingState(true,false,true);
  };
  applyViewport();
  setDrawerState(false);
  if(mq.addEventListener)mq.addEventListener('change',applyViewport);else if(mq.addListener)mq.addListener(applyViewport);
  window.addEventListener('resize',()=>{applyViewport();fitMobileDrawer()},{passive:true});
  if(!mq.matches){document.documentElement.classList.remove('rail-collapsed');if(collapse){collapse.setAttribute('aria-expanded','true');collapse.setAttribute('aria-label','Contraer menú lateral')}}
  if(gear)gear.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();if(drawerOpen())setDrawerState(false);if(menu.hidden){selectPane('preferences');setSettingState(true)}else setSettingState(false)},true);
  if(mobile)mobile.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();if(!mq.matches)return;const opening=!drawerOpen();if(opening){mobile.classList.remove('menu-opening');void mobile.offsetWidth;mobile.classList.add('menu-opening');const paths=Array.from(mobile.querySelectorAll('svg path'));const reset=()=>paths.forEach(p=>{p.style.removeProperty('transform');p.style.removeProperty('transition');p.style.removeProperty('opacity')});const finish=()=>{reset();mobile.classList.remove('menu-opening');setSettingState(false);setDrawerState(true)};if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}paths.forEach(p=>p.style.setProperty('transition','transform 110ms ease, opacity 110ms ease','important'));const pose=(i)=>{paths.forEach((p,n)=>{let value='translateX(0) rotate(0deg)';if(i===1)value=n===1?'scaleX(.64)':n===0?'translateX(-3px) rotate(-6deg)':'translateX(3px) rotate(6deg)';if(i===2)value='translateX(0) rotate(0deg)';p.style.setProperty('transform',value,'important');if(n===1)p.style.setProperty('opacity',i===1?'.62':'1','important')})};requestAnimationFrame(()=>pose(1));setTimeout(()=>pose(2),135);setTimeout(finish,390)}else{mobile.classList.remove('menu-opening');setDrawerState(false)}},true);
  const closeSettings=document.getElementById('settings-close');if(closeSettings)closeSettings.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();setSettingState(false)},true);
  const mobileBack=document.getElementById('account-mobile-back');
  if(mobileBack)mobileBack.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();const current=menu.dataset.accountPane||'settings';selectPane(current==='security'?'preferences':'settings')},true);
  if(drawerClose)drawerClose.addEventListener('click',()=>{setDrawerState(false);if(mobile)mobile.focus({preventScroll:true})});
  if(railSettings)railSettings.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);selectPane('preferences');setSettingState(true)},true);const settingsProfile=document.getElementById('settings-open-profile'),settingsAgents=document.getElementById('settings-open-agents');if(settingsProfile)settingsProfile.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();selectPane('profile')},true);if(settingsAgents)settingsAgents.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();setSettingState(false);location.hash='#view-agents'},true);document.querySelectorAll('#app-rail .nav [data-view]').forEach(link=>link.addEventListener('click',()=>{if(!menu.hidden)setSettingState(false,false)},true));
  const profileBtn=document.getElementById('mobile-open-profile'),settingsBtn=document.getElementById('mobile-open-settings'),mobileSignout=document.getElementById('mobile-signout'),mobileAgents=document.getElementById('mobile-agents-action'),desktopSignout=document.getElementById('signout-desktop'),mobileLegal=document.getElementById('mobile-legal');
  
  
  if(mobileSignout)mobileSignout.addEventListener('click',()=>document.getElementById('signout-button').click());if(desktopSignout)desktopSignout.addEventListener('click',()=>document.getElementById('signout-button').click());const desktopMenuSignout=document.getElementById('desktop-menu-signout');if(desktopMenuSignout)desktopMenuSignout.addEventListener('click',()=>document.getElementById('signout-button').click());document.querySelectorAll('[data-open-module]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();const key=button.dataset.openModule;setDrawerState(false);const link=document.querySelector('.nav [data-view="'+key+'"]');if(link)link.click();else location.hash='#view-'+key}));document.querySelectorAll('[data-open-view]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();const key=button.dataset.openView;setDrawerState(false);const link=document.querySelector('.nav [data-view="'+key+'"]');if(link)link.click();else location.hash='#view-'+key}));
  const installStatus=document.getElementById('install-app-status');if(installStatus)new MutationObserver(fitMobileDrawer).observe(installStatus,{attributes:true,attributeFilter:['hidden'],childList:true,characterData:true,subtree:true});
  const agentsReturn=document.getElementById('agents-return');if(agentsReturn)agentsReturn.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();setSettingState(false,false);setDrawerState(false);const target=document.querySelector('.nav [data-view="ecosystem"]');if(target)target.click();else location.hash='#view-ecosystem'},true);
  const shareUrl=location.origin+'/?auth=signup';
  const shareText='Conozca Soci@: un espacio digital para su negocio. Ingrese o cree su cuenta en '+shareUrl;
  const shareImagePromise=(async()=>{try{const response=await fetch('/assets/brand/socio-s-white-colombia-halo-v3.svg?v=20261203-pwa-black-v3',{cache:'force-cache',credentials:'same-origin'});if(!response.ok)return null;const svg=await response.text();if(svg.length>12000||!/^\s*<svg\b/i.test(svg)||/<(?:script|foreignObject|image|iframe)\b/i.test(svg))return null;const blob=new Blob([svg],{type:'image/svg+xml'}),objectUrl=URL.createObjectURL(blob),image=new Image();try{image.src=objectUrl;await image.decode();const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;const context=canvas.getContext('2d',{alpha:false});if(!context)return null;context.fillStyle='#050505';context.fillRect(0,0,512,512);const size=352;context.drawImage(image,(512-size)/2,(512-size)/2,size,size);const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!png)return null;return new File([png],'Soci@.png',{type:'image/png',lastModified:Date.now()})}finally{URL.revokeObjectURL(objectUrl)}}catch(_){return null}})();
  const shareTimers=new WeakMap();const animateShareStatus=(status,text)=>{if(!status)return;clearInterval(shareTimers.get(status));if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){status.textContent=text;return}status.textContent='';let i=0;const timer=setInterval(()=>{status.textContent=text.slice(0,++i);if(i>=text.length)clearInterval(timer)},20);shareTimers.set(status,timer)};
  [document.getElementById('share-friend'),document.getElementById('share-friend-desktop'),document.getElementById('share-panel-button')].filter(Boolean).forEach(button=>button.addEventListener('click',async()=>{
    if(button.dataset.busy==='1')return;button.dataset.busy='1';let status=button.querySelector('small');if(!status){status=document.createElement('small');status.className='share-status';status.setAttribute('aria-live','polite');button.append(status)}
    try{
      if(navigator.share){const artwork=await shareImagePromise;const canShareImage=!!(artwork&&navigator.canShare&&navigator.canShare({files:[artwork]}));const pending=canShareImage?navigator.share({title:'Soci@ · Su ecosistema digital',text:shareText,files:[artwork]}):navigator.share({title:'Soci@ · Su ecosistema digital',text:'Conozca Soci@: un espacio digital para su negocio. Ingrese o cree su cuenta.',url:shareUrl});await pending;animateShareStatus(status,canShareImage?'Imagen de Soci@ y enlace listos para compartir.':'Listo para compartir con otro negocio.')}
      else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(shareText);animateShareStatus(status,'Enlace copiado. Ya puede enviarlo a un amigo.')}
      else{const box=document.createElement('textarea');box.value=shareText;box.setAttribute('readonly','');box.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(box);box.select();const ok=document.execCommand('copy');box.remove();if(!ok)throw Error('copy');animateShareStatus(status,'Enlace copiado. Ya puede enviarlo a un amigo.')}
    }catch(err){if(err&&err.name==='AbortError')animateShareStatus(status,'Puede compartirlo cuando quiera.');else animateShareStatus(status,'No se abrió el menú para compartir. Puede intentarlo de nuevo.')}
    finally{button.dataset.busy='0'}
  }));
  document.querySelectorAll('.agent-node').forEach(node=>{const toggle=()=>{const detail=node.querySelector('.node-detail');if(!detail)return;const open=detail.hidden;detail.hidden=!open;node.setAttribute('aria-expanded',open?'true':'false')};node.addEventListener('click',e=>{if(e.target.closest('a'))return;toggle()});node.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===node){e.preventDefault();toggle()}})});const security=document.getElementById('open-security'),back=document.getElementById('security-back'),termsButton=document.getElementById('open-terms'),termsBack=document.getElementById('terms-back'),switchAccount=document.getElementById('switch-account');
  if(security)security.addEventListener('click',()=>selectPane('security'));
  if(back)back.addEventListener('click',()=>{selectPane('settings');if(security)security.focus({preventScroll:true})});
  const termsCredit=document.getElementById('terms-credit');
  const showTerms=()=>{selectPane('terms');if(termsCredit){termsCredit.textContent=termsCredit.dataset.text||termsCredit.textContent;termsCredit.classList.remove('typing')}};
  if(termsButton)termsButton.addEventListener('click',showTerms);
  if(mobileLegal)mobileLegal.addEventListener('click',()=>{setDrawerState(false);setSettingState(true);showTerms()});
  const desktopLegal=document.getElementById('desktop-account-legal');if(desktopLegal)desktopLegal.addEventListener('click',showTerms);
  if(termsBack)termsBack.addEventListener('click',()=>{selectPane('settings');if(termsButton)termsButton.focus({preventScroll:true})});
  if(switchAccount)switchAccount.addEventListener('click',()=>document.getElementById('signout-button').click());
  
  document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!drawerOpen())return;const list=[...rail.querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]')&&getComputedStyle(el).visibility!=='hidden');if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&(document.activeElement===first||!rail.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  document.addEventListener('keydown',e=>{if(e.key!=='Tab'||menu.hidden||!mq.matches)return;const list=[...menu.querySelectorAll('button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),a[href]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&(document.activeElement===first||!menu.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  if(backdrop)backdrop.addEventListener('click',()=>setDrawerState(false));
  document.addEventListener('click',e=>{if(drawerOpen()&&e.target.closest('.nav [data-view],.mobile-nav [data-view]'))setDrawerState(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(drawerOpen()){setDrawerState(false);if(mobile)mobile.focus({preventScroll:true})}if(!menu.hidden)setSettingState(false)}});
  if(collapse)collapse.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();const collapsed=document.documentElement.classList.toggle('rail-collapsed');collapse.setAttribute('aria-expanded',collapsed?'false':'true');collapse.setAttribute('aria-label',collapsed?'Expandir menú lateral':'Contraer menú lateral');} ,true);
  document.addEventListener('click',e=>{
    const el=e.target&&e.target.closest&&e.target.closest('#settings-open-profile,#mobile-open-profile,#settings-open-agents,#settings-open-preferences,#settings-open-security,#preferences-open-security,#open-security,#open-terms,#settings-open-terms,#mobile-legal,#mobile-open-settings,#rail-settings-button,#settings-gear-top,#account-mobile-back,#security-back,#terms-back,#preferences-back,#settings-close');
    if(!el)return;
    const id=el.id;
    if(id==='settings-open-profile'||id==='mobile-open-profile'){e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);selectPane('profile');setSettingState(true);return}
    if(id==='mobile-open-settings'){e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);selectPane('preferences');setSettingState(true);return}if(id==='rail-settings-button'){e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);selectPane('settings');setSettingState(true);return}if(id==='settings-gear-top'){e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);selectPane('settings');setSettingState(true);return}
    if(id==='settings-open-preferences'){e.preventDefault();e.stopImmediatePropagation();selectPane('preferences');return}
    if(id==='mobile-legal'){e.preventDefault();e.stopImmediatePropagation();setDrawerState(false);setSettingState(true);showTerms();return}
    if(id==='settings-open-terms'||id==='open-terms'){e.preventDefault();e.stopImmediatePropagation();showTerms();return}
    if(id==='preferences-open-security'||id==='settings-open-security'||id==='open-security'){e.preventDefault();e.stopImmediatePropagation();selectPane('security');return}
    if(id==='settings-open-agents'){e.preventDefault();e.stopImmediatePropagation();setSettingState(false);location.hash='#view-agents';return}
    if(id==='preferences-back'||id==='security-back'||id==='terms-back'){e.preventDefault();e.stopImmediatePropagation();selectPane(id==='security-back'?'preferences':id==='preferences-back'?'settings':'settings');return}
    if(id==='account-mobile-back'){e.preventDefault();e.stopImmediatePropagation();const current=menu.dataset.accountPane||'settings';if(mq.matches&&current!=='security'){setSettingState(false,false);setDrawerState(true)}else selectPane(current==='security'?'preferences':'settings');return}
    if(id==='settings-close'){e.preventDefault();e.stopImmediatePropagation();setSettingState(false);return}
  },true);
})();

