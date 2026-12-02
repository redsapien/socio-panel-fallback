(()=>{'use strict';
// Repair track gestures across all 3 mobile product rows; horizontal touch scrolling is native.
const tracks=[...document.querySelectorAll('#view-ecosystem .ecosystem-group .marketplace-grid')];
tracks.forEach((track,index)=>{
 track.style.setProperty('touch-action','pan-x pan-y','important');
 track.style.setProperty('-webkit-overflow-scrolling','touch','important');
 track.style.setProperty('overflow-x','auto','important');
 track.querySelectorAll('.ecosystem-card').forEach(card=>card.style.setProperty('touch-action','auto','important'));
 if(index>0)track.dataset.showcaseBound='manual-only';
});
})();
