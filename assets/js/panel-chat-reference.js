(()=>{'use strict';
const form=document.getElementById('support-chat-form');
const file=document.getElementById('support-attachment');
const preview=document.getElementById('support-attachment-preview');
const log=document.getElementById('support-chat-log');
const rail=document.querySelector('#view-mural .sapien-ai-quick-prompts');
const note=document.querySelector('#view-mural .sapien-ai-disclaimer');
const voice=form&&form.querySelector('.sapien-chat-voice');
if(!form||!file||!preview)return;
let chosen=null,objectUrl='';
const cleanUrl=()=>{if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=''}};
const message=text=>{if(note)note.textContent=text};
if(rail&&log&&rail.previousElementSibling!==log)log.after(rail);
const voiceLive=form.querySelector('.sapien-voice-live');
if(rail&&voiceLive){const syncVoiceSurface=()=>{const listening=form.classList.contains('is-voice-listening'),hasConversation=!!log?.querySelector('.chat-bubble'),target=listening&&hasConversation?form:rail;if(voiceLive.parentElement!==target)target.append(voiceLive);voiceLive.hidden=!listening;voiceLive.style.removeProperty('display');rail.classList.toggle('is-voice-listening',listening&&!hasConversation);rail.classList.toggle('has-voice-activity',listening&&form.classList.contains('has-voice-activity'));};new MutationObserver(syncVoiceSurface).observe(form,{attributes:true,attributeFilter:['class'],childList:true});syncVoiceSurface()}
const clear=()=>{chosen=null;file.value='';cleanUrl();preview.replaceChildren();preview.hidden=true;form.classList.remove('has-local-image');if(voice)voice.disabled=false};
file.addEventListener('change',()=>{
 const f=file.files&&file.files[0];clear();if(!f)return;
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)){message('Use una imagen JPG, PNG o WebP. PDF y otros formatos aún no se procesan en este chat.');clear();return}
 if(f.size>8*1024*1024){message('La imagen supera 8 MB. El análisis visual aún no está habilitado; no se envió nada.');clear();return}
 chosen=f;if(voice)voice.disabled=true;objectUrl=URL.createObjectURL(f);const row=document.createElement('div');row.className='chat-image-preview';const img=document.createElement('img');img.src=objectUrl;img.alt='Vista previa local de la imagen seleccionada';const copy=document.createElement('span');copy.className='chat-image-preview-copy';const name=document.createElement('strong');name.textContent=f.name;const hint=document.createElement('small');hint.textContent='Vista previa local · análisis con IA aún no habilitado';copy.append(name,hint);const remove=document.createElement('button');remove.type='button';remove.className='chat-image-preview-remove';remove.setAttribute('aria-label','Quitar imagen');remove.textContent='×';remove.addEventListener('click',()=>{clear();message('Imagen retirada. El chat de texto sigue disponible.')});row.append(img,copy,remove);preview.append(row);preview.hidden=false;form.classList.add('has-local-image');message('Vista previa local lista. La imagen todavía no se envía ni consume su cuota de IA; falta activar el modelo de visión.');
});
const blockImageSubmit=e=>{if(!chosen)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();message('No envié la imagen: el modelo visual aún requiere autorización y activación. Su consulta de texto no se ha enviado.');};
document.addEventListener('submit',blockImageSubmit,true);
document.addEventListener('click',e=>{if(chosen&&e.target.closest('#support-chat-form .sapien-ai-send'))blockImageSubmit(e)},true);
window.addEventListener('pagehide',cleanUrl,{once:true});
})();
