/* Mode tampilan: auto | desktop | mobile (Android/HP). Dipakai CSS lewat class html.lm (HP) / html.ld (desktop). */
(function(){var m='auto';try{m=localStorage.getItem('crtxmath-layout')||'auto'}catch(e){}
if(m!=='desktop'&&m!=='mobile')m='auto';
function narrow(){return window.matchMedia&&matchMedia('(max-width: 820px)').matches}
function mob(){return m==='mobile'||(m==='auto'&&narrow())}
function ap(){var h=document.documentElement,x=mob();h.classList.toggle('lm',x);h.classList.toggle('ld',!x);
h.classList.toggle('lmf',m==='mobile'&&!narrow());
var v=document.querySelector('meta[name=viewport]');if(v)v.setAttribute('content',m==='desktop'?'width=1100':'width=device-width, initial-scale=1.0')}
window.crtxApplyLayout=function(x){if(x==='auto'||x==='desktop'||x==='mobile')m=x;ap()};
ap();window.addEventListener('resize',ap)})();
