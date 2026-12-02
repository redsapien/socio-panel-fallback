(()=>{'use strict';
const root=document.documentElement,section=document.getElementById('view-mural');
if(!section)return;
const empty=section.querySelector('.chat-empty-state'),title=empty?.querySelector('strong'),copy=empty?.querySelector('span');
const cards=[...section.querySelectorAll('.sapien-ai-quick-prompts button')];
const input=document.getElementById('support-chat-input');
if(!empty||!title||!copy)return;
const content={es:{title:'¿En qué le puedo ayudar hoy?',copy:'Pregunte por su negocio, comparta una idea o dícteme una consulta.',placeholder:'Escriba su mensaje…',cards:[['VENTAS','Ideas para atraer nuevas consultas','Quiero ideas para atraer más consultas y ventas a mi negocio.'],['PRESENCIA DIGITAL','Revise su web y su perfil local','Quiero revisar qué podría mejorar en mi presencia digital.'],['PRÓXIMO PASO','Priorice una mejora concreta','Ayúdeme a priorizar el siguiente paso de mi negocio.']]},en:{title:'How can I help today?',copy:'Ask about your business, share an idea or dictate a question.',placeholder:'Write your message…',cards:[['SALES','Ideas to bring in more enquiries','I would like ideas to attract more enquiries and sales to my business.'],['ONLINE PRESENCE','Review your website and local profile','I would like to review what could improve in my online presence.'],['NEXT STEP','Prioritize one practical improvement','Help me prioritize the next step for my business.']]},pt:{title:'Como posso ajudar hoje?',copy:'Pergunte sobre seu negócio, compartilhe uma ideia ou dite uma consulta.',placeholder:'Escreva sua mensagem…',cards:[['VENDAS','Ideias para atrair novas consultas','Quero ideias para atrair mais consultas e vendas para meu negócio.'],['PRESENÇA DIGITAL','Revise seu site e perfil local','Quero revisar o que pode melhorar na minha presença digital.'],['PRÓXIMO PASSO','Priorize uma melhoria concreta','Ajude-me a priorizar o próximo passo do meu negócio.']]}};
const lang=()=>{const key=(root.lang||'es').slice(0,2).toLowerCase();return content[key]?key:'es'};
function update(){const t=content[lang()];title.textContent=t.title;copy.textContent=t.copy;if(input)input.placeholder=t.placeholder;cards.forEach((button,index)=>{if(button.classList.contains('sapien-task-card'))return;const item=t.cards[index];if(!item)return;const kicker=button.querySelector('.chat-idea-copy small'),heading=button.querySelector('.chat-idea-copy strong');if(kicker)kicker.textContent=item[0];if(heading)heading.textContent=item[1];button.dataset.prompt=item[2];button.setAttribute('aria-label',item[1]+'; al pulsar completaré el campo de mensaje.')})}
update();
const fixPartialGreeting=()=>{empty.classList.remove('is-typing');if(copy.textContent!==content[lang()].copy)copy.textContent=content[lang()].copy;};
new MutationObserver(fixPartialGreeting).observe(copy,{childList:true,characterData:true,subtree:true});
new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['lang']});
document.addEventListener('sapien:business-profile',update);
})();
