// The visitor sees a quadrant of an ellipse. Keeping the hub just outside
// the canvas lets the paper fill a tall window as well as a wide one.
(()=>{
'use strict';
const order=[9,10,11,0,1,2,3,4,5,6,7,8];
const step=Math.PI/24,deg=180/Math.PI;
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
 let picked=0,progress=1,drag=null,last=-1,groups=[];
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
  const compact=W<670, tiny=W<480;
  outer=.976;inner=compact ? .778 : .819;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const dial=order.map((family,i)=>{
   const a=step*i,b=a+step,c=a+step/2;
   const {name,hex}=families[family];
   const path=sector(inner,outer,a,b);
   const p=point(c,(inner+outer)/2);
   const rotation=Math.atan2(-H*Math.cos(c),W*Math.sin(c))*deg;
   const length=.87*step*Math.hypot(H*Math.cos(c),W*Math.sin(c));
   const size=Math.min(22,Math.max(10.5,Math.min(W,H)*.019),length/(zh?3.6:(name.length*.56+.48)));
   const pale=[2,3,4].includes(family);
   const bands=[mix(hex,ink,.45),mix(hex,ink,.22),hex,mix(hex,paper,.31),mix(hex,paper,.58)];
   const limits=[0,.08,.195,.74,.89,1].map(x=>inner+(outer-inner)*x);
   const [fx,fy]=point(c,-.009);
   const off=point(c,0);
   return `<g class="hw-slot" style="--dx:${fx-off[0]}px;--dy:${fy-off[1]}px">
    <path class="hw-hit" data-hue="${family}" data-x="${p[0]}" data-y="${p[1]}" fill="${hex}" d="${path}"><title>${name}</title></path>
    <g class="hw-leaf">
     ${bands.map((color,n)=>`<path d="${sector(limits[n],limits[n+1]+.00035,a,b)}" fill="${color}"/>`).join('')}
     <path d="${path}" fill="url(#arc-paper)"/>
     <path class="hw-edge" d="${path}"/>
     <text x="0" y="0" transform="translate(${point(c,inner+(outer-inner)*.455)}) rotate(${rotation})" text-anchor="middle" dy=".335em" fill="${pale?'#271d0d':'#fffaea'}" font-size="${round(size)}">${tiny?(zh?name.replace(/色系$|系$/,''):name):name}</text>
     <path class="hw-corner" transform="translate(${point(c,inner)}) rotate(${rotation})" d="M-9 0 L0 11 L9 0Z" fill="#ffe6ae"/>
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
  svg.innerHTML=`<defs>
    <pattern id="arc-paper" width="152" height="152" patternUnits="userSpaceOnUse">
     <image width="152" height="152" href="assets/inside/paper-grain.svg"/>
    </pattern>
   </defs>
   <g class="hw-lines" fill="none" stroke="currentColor"><path d="${gold}"/><path d="${scale}"/></g>
   <g class="hw-stream" aria-hidden="true">${stream}</g>
   <g class="hw-rotor">${dial}</g>`;
  rotor=svg.querySelector('.hw-rotor');
  ribbon=svg.querySelector('.hw-stream');
  groups=[...rotor.children];
  if(drag!==null)drag=null;
  select(picked);reveal(progress);
 }
 function reveal(t){
  progress=t;
  if(!rotor)return;
  const a=(1-t)*93;
  const turn=angle=>`translate(${X} ${Y}) scale(${W} ${H}) rotate(${angle}) scale(${1/W} ${1/H}) translate(${-X} ${-Y})`;
  rotor.setAttribute('transform',t===1?'':turn(a));
  ribbon.setAttribute('transform',turn(a-9));
  ribbon.style.opacity=String(Math.min(1,t*10,(1-t)*8));
  rotor.style.opacity=String(Math.min(1,t*8));
  svg.querySelector('.hw-lines').style.opacity=String(t*.69);
 }
 function select(index){
  if(!families[index])return;
  picked=index;
  groups.forEach((g,j)=>g.classList.toggle('is-picked',order[j]===picked));
  svg.setAttribute('aria-valuenow',index+1);
  svg.setAttribute('aria-valuetext',families[index].name);
 }
 function pick(i,force=false){
  if(!families[i]||(!force&&i===picked))return;
  select(i);onPick(i);
 }
 function position(){
   const el=groups[order.indexOf(picked)]?.querySelector('.hw-hit');
   if(!el)return null;
   return {x:+el.dataset.x,y:+el.dataset.y};
 }
 svg.addEventListener('pointerdown',e=>{
  const target=e.target.closest('.hw-slot')?.querySelector('.hw-hit');
  if(!target||!e.isPrimary||e.button!==0||drag!==null)return;
  drag=e.pointerId;last=+target.dataset.hue;
  svg.focus({preventScroll:true});svg.setPointerCapture(drag);
  pick(last,true);
 });
 svg.addEventListener('pointermove',e=>{
  if(e.pointerId!==drag)return;
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(rotor.getScreenCTM().inverse());
  const x=(X-pt.x)/W,y=(Y-pt.y)/H;
  if(Math.hypot(x,y)<.42)return;
  const i=order[Math.min(11,Math.max(0,Math.floor(Math.atan2(y,x)/step)))];
  if(i!==last){last=i;pick(i)}
 });
 const end=e=>{if(e.pointerId===drag)drag=null};
 for(const name of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(name,end);
 svg.addEventListener('keydown',e=>{
   const count=families.length;
   const actions={ArrowLeft:(picked+count-1)%count,ArrowDown:(picked+count-1)%count,
     ArrowRight:(picked+1)%count,ArrowUp:(picked+1)%count,Home:0,End:count-1,Enter:picked,' ':picked};
   if(e.altKey||e.ctrlKey||e.metaKey||!Object.hasOwn(actions,e.key))return;
   e.preventDefault();e.stopPropagation();pick(actions[e.key],true);
 });
 const observer=new ResizeObserver(draw);
 draw();observer.observe(root);
 return {select,position,reveal,destroy:()=>observer.disconnect()};
};
})();
