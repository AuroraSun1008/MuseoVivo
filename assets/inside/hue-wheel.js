// The visitor sees a quadrant of an ellipse. Keeping the hub just outside
// the canvas lets the paper fill a tall window as well as a wide one.
(()=>{
'use strict';
const deg=180/Math.PI,needle=Math.PI/4;
const paper=[255,245,211],ink=[23,19,19];
const mix=(hex,p,t)=>'rgb('+hex.slice(1).match(/../g).map((n,i)=>Math.round(parseInt(n,16)*(1-t)+t*p[i])).join(',')+')';
const round=n=>+n.toFixed(2);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
window.hueWheel=function(root,families,onPick){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const zh=root.matches(':lang(zh)');
 svg.setAttribute('class','hw-instrument');
 svg.setAttribute('role','slider');
 svg.setAttribute('aria-label',zh?'色系，方向键切换':'Color family, use arrow keys');
 svg.setAttribute('tabindex','0');
 svg.setAttribute('aria-valuemin','1');
 svg.setAttribute('aria-valuemax',families.length);
 root.replaceChildren(svg);
 let W,H,X,Y,inner,outer,rotor,ribbon;
 const count=families.length,step=2*Math.PI/count;
 const wrap=n=>((n%count)+count)%count;
 const nearest=(n,from)=>from+wrap(n-from+count/2)-count/2;
 let picked=-1,progress=1,drag=null,groups=[],labels=[],cursor=0,goal=0,raf=0,internal=false;
 const turn=angle=>`translate(${X} ${Y}) scale(${W} ${H}) rotate(${angle}) scale(${1/W} ${1/H}) translate(${-X} ${-Y})`;
 function point(a,r){return [round(X-W*r*Math.cos(a)),round(Y-H*r*Math.sin(a))]}
 function arc(r,a,b){
   return `M${point(a,r)}A${W*r} ${H*r} 0 0 1 ${point(b,r)}`;
 }
 function sector(lo,hi,a,b){
   return arc(hi,a,b)+`L${point(b,lo)}A${W*lo} ${H*lo} 0 0 0 ${point(a,lo)}Z`;
 }
 function draw(){
  const w=root.clientWidth,h=root.clientHeight;
  if(!w||!h||(w===W&&h===H))return;
  W=w;H=h;X=W*1.002;Y=H*1.002;
  const compact=W<670;
  outer=.976;inner=compact ? .778 : .819;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const dial=families.map((entry,family)=>{
   const c=needle+step*family,a=c-step/2,b=c+step/2;
   const {name,hex}=entry;
   const path=sector(inner,outer,a,b);
   const pale=[2,3,4].includes(family);
   const bands=[mix(hex,ink,.45),mix(hex,ink,.22),hex,mix(hex,paper,.31),mix(hex,paper,.58)];
   const limits=[0,.08,.195,.74,.89,1].map(x=>inner+(outer-inner)*x);
   return `<g class="hw-slot">
    <path class="hw-hit" data-hue="${family}" fill="${hex}" d="${path}"><title>${name}</title></path>
    <g class="hw-leaf">
     ${bands.map((color,n)=>`<path d="${sector(limits[n],limits[n+1]+.00035,a,b)}" fill="${color}"/>`).join('')}
     <path d="${path}" fill="url(#arc-paper)"/>
     <path class="hw-edge" d="${path}"/>
    </g>
   </g>`;
  }).join('');
  const scale=repeat(241,i=>{
    const a=i*Math.PI/480;
    return 'M'+point(a,.98)+'L'+point(a,i%20===0?.998:i%5===0?.992:.986);
  });
  const gold=[.979,.997,inner-.003,inner-.009,inner-.031].map(r=>arc(r,0,Math.PI/2)).join('');
  const ribbons=['#de493a','#f0904d','#ffdb72','#aabb55','#70b194','#4281bb','#8459ad','#c44e80'];
  // A traveling band of parallel, overlapping paints leads the leaves in.
  const width=(outer-inner)/ribbons.length;
  const stream=ribbons.map((color,i)=>`<path fill="${color}" d="${sector(inner+i*width,inner+(i+1)*width+.0006,-1.62-.06*i,.55-.03*i)}"/>`).join('');
  const size=Math.min(33,Math.max(14,Math.min(W,H)*.036));
  const names=families.map(({name},i)=>`<text text-anchor="middle" dy=".335em" fill="${[2,3,4].includes(i)?'#271d0d':'#fffced'}" font-size="${size}" >${name}</text>`).join('');
  const angle=Math.atan2(-H,W)*deg;
  const marker=point(needle,inner+.013);
  svg.innerHTML=`<defs>
    <pattern id="arc-paper" width="152" height="152" patternUnits="userSpaceOnUse">
     <image width="152" height="152" href="assets/inside/paper-grain.svg"/>
    </pattern>
   </defs>
   <g class="hw-lines" fill="none" stroke="currentColor"><path d="${gold}"/><path d="${scale}"/></g>
   <g class="hw-stream" aria-hidden="true">${stream}</g>
   <g class="hw-rotor">${dial}</g>
   <g class="hw-labels">${names}</g>
   <g class="hw-pin" transform="translate(${marker}) rotate(${angle}) scale(${compact?.78:1})">
    <path fill="#ffe2a3" stroke="#3a2718" stroke-width="1.4" d="M0 -18L16 14H-16Z"/>
    <circle cy="6" r="3.5" fill="#63412b"/>
   </g>`;
  rotor=svg.querySelector('.hw-rotor');
  ribbon=svg.querySelector('.hw-stream');
  groups=[...rotor.children];
  if(drag!==null)drag=null;
  labels=[...svg.querySelector('.hw-labels').children];
  reveal(progress);
 }
 function reveal(t){
  progress=t;
  if(!rotor)return;
  const a=(1-t)*93;
  ribbon.setAttribute('transform',turn(a-9));
  ribbon.style.opacity=String(Math.min(1,t*10,(1-t)*8));
  svg.querySelector('.hw-lines').style.opacity=String(t*.69);
  svg.querySelector('.hw-pin').style.opacity=String(Math.max(0,t*5-4));
  render();
 }
 function render(){
  if(!rotor)return;
  rotor.setAttribute('transform',turn(-cursor*step*deg));
  const opacity=Math.min(1,Math.max(0,(progress-.48)*2.15));
  rotor.style.opacity=String(opacity);
  labels.forEach((label,i)=>{
   const a=needle+step*nearest(i-cursor,0);
   const visible=a>0&&a<Math.PI/2;
   label.style.display=visible?'':'none';
   if(!visible)return;
   const rotation=Math.atan2(-H*Math.cos(a),W*Math.sin(a))*deg;
   label.setAttribute('transform',`translate(${point(a,inner+(outer-inner)*.455)}) rotate(${rotation})`);
   label.style.opacity=String(opacity*Math.min(1,a*6,(Math.PI/2-a)*6));
  });
 }
 function mark(i){
  picked=i;
  groups.forEach((g,j)=>g.classList.toggle('is-picked',j===i));
  svg.setAttribute('aria-valuenow',i+1);
  svg.setAttribute('aria-valuetext',families[i].name);
 }
 function select(i){
  if(!families[i]||internal)return;
  if(picked===-1){cursor=goal=i;render()}
  else if(picked!==i)settle(nearest(i,cursor),false);
  mark(i);
 }
 function pick(i,force=false){
  if(!force&&i===picked)return;
  mark(i);internal=true;
  try{onPick(i)}finally{internal=false}
 }
 function position(){
  const [x,y]=point(needle,(inner+outer)/2);
  return {x,y};
 }
 function settle(target,notify=true,force=false){
  cancelAnimationFrame(raf);
  const start=cursor,at=performance.now(),repeatPick=force&&wrap(Math.round(target))===picked;
  goal=Math.round(target);
  const duration=window.galleryMotion.matches?0:Math.min(500,180+Math.abs(goal-start)*115);
  function tick(now){
   const t=duration?Math.min(1,Math.max(0,(now-at)/duration)):1;
   cursor=start+(goal-start)*(1-(1-t)**3);
   render();
   if(notify)pick(wrap(Math.round(cursor)));
   if(t<1)raf=requestAnimationFrame(tick);
   else{raf=0;cursor=goal=wrap(goal);if(notify&&repeatPick)pick(goal,true)}
  }
  tick(at);
 }
 function angleOf(e){
  const rect=svg.getBoundingClientRect();
  return Math.atan2((Y-e.clientY+rect.top)/H,(X-e.clientX+rect.left)/W);
 }
 svg.addEventListener('pointerdown',e=>{
  const target=e.target.closest('.hw-slot')?.querySelector('.hw-hit');
  if(!target||!e.isPrimary||e.button!==0||drag)return;
  cancelAnimationFrame(raf);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:angleOf(e),start:cursor,hue:+target.dataset.hue,moved:false};
  svg.focus({preventScroll:true});svg.setPointerCapture(e.pointerId);
 });
 svg.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
  drag.moved=true;
  cursor=drag.start+(drag.at-angleOf(e))/step;
  render();pick(wrap(Math.round(cursor)));
 });
 function end(e){
  if(drag?.id!==e.pointerId)return;
  const tap=!drag.moved&&e.type==='pointerup';
  const dest=tap?nearest(drag.hue,cursor):cursor;
  drag=null;settle(dest,true,tap);
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(name,end);
 let ticks=0,when=0;
 svg.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||drag||!e.target.closest('.hw-slot'))return;
  const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if(!amount)return;
  e.preventDefault();e.stopPropagation();
  const now=performance.now();
  if(now-when>165||amount*ticks<0)ticks=0;
  when=now;ticks+=amount*(e.deltaMode===1?32:e.deltaMode===2?320:1);
  const steps=Math.trunc(ticks/90);
  if(steps){
   ticks-=steps*90;
   const next=goal+Math.max(-3,Math.min(3,steps));
   settle(Math.max(Math.ceil(cursor)-4,Math.min(Math.floor(cursor)+4,next)));
  }
 },{passive:false});
 svg.addEventListener('keydown',e=>{
   const count=families.length;
   const actions={ArrowLeft:(picked+count-1)%count,ArrowDown:(picked+count-1)%count,
     ArrowRight:(picked+1)%count,ArrowUp:(picked+1)%count,Home:0,End:count-1,Enter:picked,' ':picked};
   if(e.altKey||e.ctrlKey||e.metaKey||!Object.hasOwn(actions,e.key))return;
   e.preventDefault();e.stopPropagation();settle(nearest(actions[e.key],cursor),true,true);
 });
 const observer=new ResizeObserver(draw);
 draw();observer.observe(root);
 return {select,position,reveal,destroy:()=>{cancelAnimationFrame(raf);observer.disconnect()}};
};
})();
