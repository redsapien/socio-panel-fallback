(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Preserve the existing hamburger geometry: 3 lines, middle line shorter; no background tile.
const toggle=document.getElementById('rail-toggle');if(toggle){const svg=toggle.querySelector('svg');if(svg)svg.replaceChildren(...['M4 7h16','M4 12h11','M4 17h16'].map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return p}))}
// Marketplace showcase is managed once by panel-polish-v100.js.
})();
