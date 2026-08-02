function wavePath(w,amp,step){let d='M0 '+(amp+1);for(let x=0;x<w;x+=step){d+=` q ${step/4} ${-amp} ${step/2} 0 q ${step/4} ${amp} ${step/2} 0`;}return d;}
function svgWave(el){
  const w=Math.max(20,el.getAttribute('data-w')|0||el.parentElement.offsetWidth);
  const c=el.getAttribute('data-c')||'#dc2733';
  const amp=parseFloat(el.getAttribute('data-amp')||3);
  const step=parseFloat(el.getAttribute('data-step')||11);
  const sw=el.getAttribute('data-sw')||2;
  el.innerHTML=`<svg width="${w}" height="${amp*2+4}" viewBox="0 0 ${w} ${amp*2+4}"><path d="${wavePath(w,amp,step)}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/></svg>`;
}
function svgLine(el){
  const w=Math.max(20,el.getAttribute('data-w')|0||el.parentElement.offsetWidth);
  const c=el.getAttribute('data-c')||'#1e3fc8';
  el.innerHTML=`<svg width="${w}" height="6" viewBox="0 0 ${w} 6"><path d="M1 3 L ${w-1} 3" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
}
function scallop(w,h,r){
  const seg=(len)=>Math.max(1,Math.round(len/(2*r)));
  let d='',x=r,y=r;
  d=`M ${r} ${r}`;
  let n=seg(w-2*r), sx=(w-2*r)/n;
  for(let i=0;i<n;i++) d+=` a ${sx/2} ${r} 0 0 1 ${sx} 0`;
  n=seg(h-2*r); let sy=(h-2*r)/n;
  for(let i=0;i<n;i++) d+=` a ${r} ${sy/2} 0 0 1 0 ${sy}`;
  n=seg(w-2*r); sx=(w-2*r)/n;
  for(let i=0;i<n;i++) d+=` a ${sx/2} ${r} 0 0 1 ${-sx} 0`;
  n=seg(h-2*r); sy=(h-2*r)/n;
  for(let i=0;i<n;i++) d+=` a ${r} ${sy/2} 0 0 1 0 ${-sy}`;
  return d+' Z';
}
function makeCloud(el){
  const w=el.offsetWidth,h=el.offsetHeight;
  const r=parseFloat(el.getAttribute('data-r')||14);
  const c=el.getAttribute('data-c')||'#e8b820';
  const f=el.getAttribute('data-f')||'#fffbe8';
  const sw=el.getAttribute('data-sw')||2;
  const dash=el.getAttribute('data-dash');
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('width',w);s.setAttribute('height',h);s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  s.style.cssText='position:absolute;left:0;top:0;z-index:1;overflow:visible';
  s.innerHTML=`<path d="${scallop(w,h,r)}" fill="${f}" stroke="${c}" stroke-width="${sw}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linejoin="round"/>`;
  el.insertBefore(s,el.firstChild);
}
function arrow(el){
  const w=parseFloat(el.getAttribute('data-w')||30);
  const c=el.getAttribute('data-c')||'#111';
  const dir=el.getAttribute('data-dir')||'r';
  const sw=el.getAttribute('data-sw')||2.6;
  let d,vb,hh=16;
  if(dir==='r'){d=`M2 8 L ${w-9} 8`;}
  el.innerHTML=`<svg width="${w}" height="${hh}" viewBox="0 0 ${w} ${hh}"><path d="${d}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round"/><path d="M ${w-11} 3 L ${w-2} 8 L ${w-11} 13 Z" fill="${c}"/></svg>`;
}
window.addEventListener('load',()=>{
  document.querySelectorAll('.wavy').forEach(svgWave);
  document.querySelectorAll('.uline').forEach(svgLine);
  document.querySelectorAll('.cloud').forEach(makeCloud);
  document.querySelectorAll('.arw').forEach(arrow);
  document.querySelectorAll('[data-fit]').forEach(el=>{
    const max=parseFloat(el.getAttribute('data-fit'));
    let fs=parseFloat(getComputedStyle(el).fontSize);
    let guard=0;
    while(el.scrollHeight>max&&guard++<60){fs-=0.5;el.style.fontSize=fs+'px';}
  });
  document.body.setAttribute('data-ready','1');
});
