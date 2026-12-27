// Hue families are a browsing vocabulary. Only the pins and the displayed
// specimen values come from the reproductions (zero-based pixels, sRGB).
(()=>{
'use strict';
const colors=[
 ['红色系','Reds','D33632',[
  ['珊瑚红','Coral','F18C7D'],['朱红','Vermilion','E34629'],['绯红','Scarlet','CF2728'],
  ['胭脂红','Carmine','AC203C'],['砖红','Brick','9F4134'],['酒红','Wine','621E2A']]],
 ['橙色系','Oranges','EE7534',[
  ['杏色','Apricot','F6C398'],['桃橙','Peach','EB986E'],['柿橙','Persimmon','E96C31'],
  ['陶橙','Clay','C76241'],['铜色','Copper','A86038'],['栗色','Chestnut','68371F']]],
 ['金色系','Ochres','E9A536',[
  ['麦色','Wheat','EDD39F'],['蜂蜜金','Honey','EAB556'],['琥珀','Amber','D8901D'],
  ['赭黄','Ochre','B68037'],['驼色','Camel','A78857'],['褐金','Umber','725627']]],
 ['黄色系','Yellows','EAD24B',[
  ['奶油黄','Cream','F2E6B4'],['鹅黄','Primrose','F4E47E'],['柠黄','Lemon','DED836'],
  ['藤黄','Gamboge','E9C831'],['芥黄','Mustard','BB9F32'],['古金','Old gold','80702A']]],
 ['黄绿系','Olives','A5BE45',[
  ['嫩芽','Sprout','D0DB97'],['青柠','Lime','B6D341'],['柳绿','Willow','94A75E'],
  ['草绿','Grass','719347'],['橄榄绿','Olive','69772F'],['苔绿','Moss','444C22']]],
 ['绿色系','Greens','42A16B',[
  ['薄荷绿','Mint','B3E0BE'],['鼠尾草','Sage','98B598'],['翡翠绿','Jade','53A978'],
  ['翠绿','Emerald','199254'],['松绿','Pine','3A6847'],['森林绿','Forest','193E28']]],
 ['青色系','Teals','299D99',[
  ['水色','Aqua','B2DCD3'],['青瓷','Celadon','87B7A6'],['绿松石','Turquoise','49BAB0'],
  ['湖绿','Lagoon','26887F'],['孔雀青','Peacock','216E72'],['墨青','Petrol','143B40']]],
 ['天蓝系','Azures','56ACCF',[
  ['雾蓝','Mist','C0D9E2'],['天青','Sky','95C5DD'],['冰蓝','Ice','6BB9DC'],
  ['蔚蓝','Azure','3B91C0'],['灰蓝','Slate','50778B'],['深海蓝','Ocean','21485F']]],
 ['蓝色系','Blues','386CC4',[
  ['粉蓝','Powder','ACC3E6'],['矢车菊','Cornflower','7D9ED1'],['湖蓝','Lake','4078BA'],
  ['钴蓝','Cobalt','2559A8'],['青金蓝','Lapis','284D8F'],['藏蓝','Navy','183159']]],
 ['靛色系','Indigos','5446B2',[
  ['丁香蓝','Lilac','B0B3EC'],['长春花','Vinca','848AD7'],['群青','Ultramarine','4B55C2'],
  ['靛蓝','Indigo','453E99'],['暮蓝','Dusk','494C78'],['午夜蓝','Midnight','232346']]],
 ['紫色系','Purples','A359B1',[
  ['薰衣草','Lavender','DCC3E1'],['藤紫','Wisteria','B99ACE'],['紫罗兰','Violet','8F53B3'],
  ['兰紫','Orchid','AD549F'],['葡萄紫','Grape','673F71'],['茄紫','Aubergine','462642']]],
 ['玫红系','Pinks','D64E84',[
  ['樱粉','Blossom','F3C6D5'],['藕粉','Blush','DC9AAB'],['玫瑰粉','Rose','DA6989'],
  ['洋红','Magenta','CB347D'],['莓红','Berry','A8375C'],['桑椹红','Mulberry','672B45']]],
 ['黑白灰','Neutrals','98958E',[
  ['瓷白','Chalk','F7F6F1'],['银白','Silver','D1D0CB'],['鸽灰','Dove','A4A4A0'],
  ['岩灰','Stone','797975'],['炭灰','Charcoal','444541'],['墨黑','Ink','161615']]]
];
const boundaries=[12,33,46,68,103,157,191,211,231,259,318,348,360];
const tones=[
 ['all','全部色调','All tones',()=>true],
 ['light','浅色','Light',s=>s.L>=.73],
 ['deep','深色','Deep',s=>s.L<.46],
 ['vivid','鲜艳','Vivid',s=>s.C>=.115],
 ['muted','柔和','Muted',s=>s.C<.075]
];
// Hue bins in display sRGB, with perceptual lightness, chroma and distance
// evaluated in OKLab. Area helps rank prominent colors in broad families.
function swatch(hex,x,y,weight=0){
 const rgb=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255);
 const [r,g,b]=rgb,hi=Math.max(...rgb),range=hi-Math.min(...rgb);
 const h=range?((hi===r?(g-b)/range:hi===g?2+(b-r)/range:4+(r-g)/range)*60+360)%360:0;
 const family=range<.065?12:boundaries.findIndex(value=>h<value)%12;
 const [R,G,B]=rgb.map(n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));
 const l=Math.cbrt(.41222147*R+.53633254*G+.05144599*B),
       m=Math.cbrt(.21190350*R+.68069955*G+.10739696*B),
       s=Math.cbrt(.08830246*R+.28171884*G+.62997870*B);
 const L=.21045426*l+.79361779*m-.00407205*s,
       A=1.9779985*l-2.4285922*m+.4505937*s,
       B2=.02590404*l+.78277177*m-.80867577*s;
 return {hex,x,y,weight,family,L,A,B:B2,C:Math.hypot(A,B2)};
}
const distance=(p,q)=>Math.hypot(p.L-q.L,p.A-q.A,p.B-q.B);
const palettes=colors.map(([zh,en,value,items])=>({
 label:[zh,en],base:swatch('#'+value),
 shades:items.map(([z,e,h])=>({label:[z,e],...swatch('#'+h)}))
}));
const index=new Map();
const ready=fetch('assets/library/swatches.json').then(r=>r.json()).then(data=>{
 for(const [id,rows] of Object.entries(data))index.set(id,rows.map(row=>swatch(...row)));
}).catch(()=>{}); // If unavailable, the other rooms still load.
const initialHue=new URLSearchParams(location.search).get('hue');
const state={family:initialHue==='teal'?6:0,shade:-1,creator:'all',wing:'all',tone:'all',pick:null,work:''};
function findMatches(records){
 const {family,wing,shade,tone,pick}=state;
 const target=pick||palettes[family].shades[shade],ref=target||palettes[family].base;
 const test=tones.find(row=>row[0]===tone)[3];
 const result=[];
 for(const record of records){
  if(wing!=='all'&&record.section!==wing)continue;
  if(state.creator!=='all'&&record.creator!==state.creator)continue;
  const samples=pick?.id===record.id?[pick]:index.get(record.id);
  if(!samples?.length)continue;
  let best;
  for(const sample of samples){
   const d=distance(ref,sample),same=sample.family===family;
   const exact=same&&test(sample)&&(!target||d<=(pick ? .055 : .087));
   const vivid=family===12?0:sample.C;
   const score=exact&&!target ? .47*d-.4*Math.sqrt(sample.weight)-1.3*vivid :
     d+(same?0:.04)+(test(sample)?0:.16);
   if(!best||Number(exact)>Number(best.exact)||(exact===best.exact&&score<best.score))
     best={sample,score,exact,record};
  }
  // Open the teal family on the featured work only if its real sample matches.
  if(best.exact&&!target&&family===6&&record.id==='arc_almond')best.score-=1;
  result.push(best);
 }
 result.sort((a,b)=>Number(b.exact)-Number(a.exact)||a.score-b.score);
 const hits=result.filter(row=>row.exact).length;
 return {hits,rows:result.slice(0,Math.max(6,hits))};
}
const arrow=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(${d} 12 12)" d="M2 12h19m-7-7 7 7-7 7"/></svg>`;
const title=m=>t(m.titleZh||m.title,m.title),artist=m=>t(m.artistZh||m.artist,m.artist);
// The same set of strokes crosses the chapter boundary in both directions.
function crossing(){
 const colors=['#c94335','#ea763d','#efb64d','#d5ce65','#72aa78','#459ca7','#4268ad','#70458e'];
 const route='M1650 -80 C1230 480 840 20 360 345 Q40 550 -260 1000';
 return `<svg class="spectrum-crossing" aria-hidden="true" viewBox="0 0 1400 1000" preserveAspectRatio="none" fill="none">
  <defs><pattern id="sweep-paper" width="150" height="150" patternUnits="userSpaceOnUse">
    <image href="assets/inside/paper-grain.svg" width="150" height="150"/>
  </pattern></defs>
  ${colors.map((color,i)=>`<g transform="translate(${(i-3.5)*10} ${(i-3.5)*25})" style="stroke-dashoffset:calc(var(--travel) + ${[.022,.009,.012,-.015,-.022,-.016,-.005,.013][i]})">
   <path d="${route}" pathLength="1" stroke="${color}" stroke-width="29"/>
   <path d="${route}" pathLength="1" stroke="url(#sweep-paper)" stroke-width="29"/>
   <path d="${route}" pathLength="1" stroke="#ffefbf" stroke-width="1" transform="translate(4 11)" opacity=".6"/>
  </g>`).join('')}
 </svg>`;
}
const motion=window.galleryMotion;
let cleanup;
function mount(el,records,chapters){
 cleanup?.();
 if(!el)return;
 // A partial library must not leave a selector pointing at an empty room.
 records=records.filter(m=>index.get(m.id)?.length);
 if(!records.length){el.hidden=true;return}
 chapters=chapters.filter(c=>records.some(m=>m.section===c.key));
 if(!chapters.some(c=>c.key===state.wing))state.wing='all';
 el.hidden=false;
 const families=palettes.map(p=>({name:l(p.label),hex:p.base.hex}));
 const option=(key,name,active)=>`<option value="${key}" ${key===active?'selected':''}>${esc(name)}</option>`;
 const available=roster.filter(id=>records.some(m=>m.creator===id));
 if(!available.includes(state.creator))state.creator='all';
 const select=(id,label,values)=>`<label class="spectrum-select"><select aria-label="${label}" data-filter="${id}">${values}</select>${arrow(90)}</label>`;
 el.setAttribute('aria-labelledby','color-title');
 el.innerHTML=`
 <div class="color-sticky"><div class="color-stage">
  <div class="spectrum-heading">
   <h2 id="color-title">${t('跟着颜色<br>看画','Follow <em>a color</em>')}</h2>
   <div class="spectrum-filters">
    ${select('wing',t('按展厅筛选','Filter by gallery'),option('all',t('全部展厅','All galleries'),state.wing)+chapters.map(c=>option(c.key,l(c.name),state.wing)).join(''))}
    ${select('tone',t('按色调筛选','Filter by tone'),tones.map(([key,z,e])=>option(key,t(z,e),state.tone)).join(''))}
    ${select('creator',t('按艺术家筛选','Filter by artist'),option('all',t('全部艺术家','All artists'),state.creator)+available.map(id=>option(id,l(PEOPLE[id].name),state.creator)).join('')+option('archive',t('28 位艺术家的馆藏 ↗','Browse all 28 artists ↗')))}
    <button type="button" class="spectrum-neutral"><i></i>${t('黑白灰','Neutrals')}</button>
   </div>
  </div>
  <div class="spectrum-wheel"></div>
  <div class="spectrum-tools">
   <div class="spectrum-key">
    <div class="spectrum-status"><p role="status" aria-atomic="true"></p></div>
    <button type="button" class="spectrum-reset"></button>
   </div>
   <div class="spectrum-chips" role="group" aria-label="${t('细分色','Shades')}"></div>
  </div>
  <div class="spectrum-view">
   <div class="spectrum-frame">
    <button type="button" class="spectrum-pick" aria-label="${t('点画面取色','Sample a color from the artwork')}">
     <img loading="lazy" decoding="async" alt="" draggable="false"><i hidden></i>
    </button>
    <span class="spectrum-loupe" aria-hidden="true" hidden><canvas width="224" height="224"></canvas><span></span></span>
   </div>
   <div class="spectrum-caption">
    <button type="button" class="spectrum-open"><span></span>${arrow(-45)}</button>
    <button type="button" class="spectrum-code" aria-label="${t('复制取色值','Copy sample value')}"></button>
    <small></small>
   </div>
   <div class="spectrum-actions"><p class="spectrum-hint">
    <svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M13 6l5 5m-3-3 4.8-4.8a1.4 1.4 0 0 1 2 2L17 10M14 7 3 18l-1 4 4-1 11-11"/></svg>
    ${t('点画面取色，寻找同色作品','Pick a color to find similar works')}
   </p><button type="button" class="spectrum-ask">${staticGallery?t('看艺术家解读','Artist notes'):t('问问艺术家','Ask the artists')} ${arrow(-45)}</button></div>
  </div>
  <div class="spectrum-results">
   <div class="spectrum-steps">
     <button type="button" data-shift="-1" aria-label="${t('上一件','Previous work')}">${arrow(180)}</button>
     <span></span>
     <button type="button" data-shift="1" aria-label="${t('下一件','Next work')}">${arrow(0)}</button>
   </div>
   <div class="spectrum-rail" role="group" aria-label="${t('按颜色找到的作品','Works found by color')}"></div>
  </div>
 </div></div>${crossing()}`;
 const crossingArt=el.querySelector('.spectrum-crossing');
 const stage=el.querySelector('.color-stage');
 const get=cls=>stage.querySelector('.spectrum-'+cls);
 const rail=get('rail'),chips=get('chips'),frame=get('frame'),image=frame.querySelector('img'),pin=frame.querySelector('i');
 const key=get('key'),code=get('code'),open=get('open');
 const wheel=window.hueWheel(get('wheel'),families,i=>choose(i));
 let rows=[],current=0,coords,hits,spread=-1;
 const entrance=new Map();
 function run(node,frames,duration,delay=0){
  entrance.get(node)?.cancel();
  const a=node.animate(frames,{duration,delay,easing:'cubic-bezier(.21,.8,.26,1)',fill:'backwards'});
  entrance.set(node,a);
  a.onfinish=()=>entrance.delete(node);
 }
 function fanOut(){
  if(motion.matches)return;
  const hub=chips.getBoundingClientRect(),arc=get('wheel').getBoundingClientRect();
  const pt=wheel.position();
  const dx=pt?(arc.left+pt.x-hub.left-hub.width/2)*.74:0;
  const dy=pt?(arc.top+pt.y-hub.bottom)*.74:0;
  // The swatches travel as a closed deck, then open on a shared pin.
  Array.from(chips.children).forEach((button,i)=>{
   const tilt=(i-2.5)*25;
   run(button,[
    {transform:`translate(${dx}px,${dy}px) rotate(-42deg) scale(.32)`,opacity:0},
    {transform:'translate(0,0) rotate(-22deg) scale(.86)',opacity:1,offset:.32},
    {transform:`rotate(${tilt*1.07}deg)`,opacity:1,offset:.82},
    {transform:`rotate(${tilt}deg)`,opacity:1}],610,i*38);
  });
 }
 function deal(n,direction=0,rolling=false,slot=2){
   const count=Math.min(6,rows.length);
   const start=rolling&&rows.length>count?(n-slot+rows.length)%rows.length:
     spread>=0&&rail.querySelector('[data-match="'+n+'"]')?spread:Math.min(Math.floor(n/6)*6,rows.length-count);
   if(start===spread)return;
   spread=start;
  const old=new Map(Array.from(rail.children,b=>[+b.dataset.match,b]));
   const next=Array.from({length:count},(_,i)=>{
   const pos=(start+i)%rows.length;
   const {record:m,sample,exact}=rows[pos];
   if(rolling&&old.has(pos))return old.get(pos);
   const hint=title(m)+' · '+sample.hex+(exact?'':t(' · 近似色',' · Nearby color'));
   const template=document.createElement('template');
   template.innerHTML=`<button type="button" aria-pressed="false" data-match="${pos}"  style="--sample:${sample.hex}" aria-label="${esc(hint)}" title="${esc(hint)}" ${exact?'':'class="near"'}><img decoding="async" loading="lazy" src="${esc(m.thumb||m.image)}" alt=""></button>`;
   return template.content.firstElementChild;
  });
   for(const b of old.values())if(!next.includes(b)){entrance.get(b)?.cancel();entrance.delete(b);b.remove()}
   next.forEach((b,i)=>{if(rail.children[i]!==b)rail.insertBefore(b,rail.children[i]||null)});

   const deck=rail.getBoundingClientRect(),source=chips.getBoundingClientRect();
   for(const [i,b] of Array.from(rail.children).entries()){
    const k=i-(count-1)/2;
    if(rolling){
     entrance.get(b)?.cancel();entrance.delete(b);
     if(!motion.matches&&!old.has(+b.dataset.match)){
       b.style.setProperty('--k',k+direction);
       b.style.setProperty('--rise',(k+direction)**2);
       void b.offsetWidth;
     }
    }
    b.style.setProperty('--k',k);
    b.style.setProperty('--rise',k*k);
    if(rolling||motion.matches||!stage.classList.contains('color-visible'))continue;
    const dx=direction?deck.width*.25*direction:source.left+source.width/2-deck.left-deck.width/2;
    const dy=direction?10:source.bottom-deck.top-deck.height*.5;
    run(b,[
     {opacity:0,transform:`translate(${dx}px,${dy}px) rotate(-38deg) scale(.25)`},
     {opacity:1,offset:.48},
     {opacity:1,transform:'var(--place)'}],direction?355:640,(direction?0:150)+i*54);
   }
 }

 function choose(family,shade=-1,pick=null){
  Object.assign(state,{family,shade,pick,work:pick?.id||''});
  if(pick||(family===12&&state.tone==='vivid')){state.tone='all';stage.querySelector('[data-filter=tone]').value='all'}
  update();
  if(!pick&&shade<0)fanOut();
 }
 function showSample(){
  if(!image.naturalWidth||!image.complete)return;
  const {sample}=rows[current];
  coords={x:(sample.x+.5)/image.naturalWidth*100,y:(sample.y+.5)/image.naturalHeight*100,hex:sample.hex};
  pin.style.left=coords.x+'%';pin.style.top=coords.y+'%';pin.hidden=false;
  if(!motion.matches)pin.animate([{transform:'translate(-50%,-50%) scale(2.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:490,easing:'ease-out'});
 }
 image.onload=showSample;
 image.onerror=()=>toast(t('未能载入原图。请换一件作品。','Image unavailable. Try another work.'));
 function show(n,rolling=false){
  loupe.hidden=true;
  const direction=spread===-1?0:Math.sign(n-current);
  const slot=(current-spread+rows.length)%rows.length;
  current=((n%rows.length)+rows.length)%rows.length;
  deal(current,direction,rolling,slot);
  const {record:m,sample,exact}=rows[current];
  state.work=m.id;
  const label=title(m),by=artist(m);
  rail.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
  rail.children[(current-spread+rows.length)%rows.length].setAttribute('aria-pressed','true');
  code.style.setProperty('--sample',sample.hex);
  code.innerHTML=`<i></i>${sample.hex}`;
  code.title=t('复制取色值','Copy sample value');
  code.setAttribute('aria-label',code.title+' '+sample.hex);
  frame.dataset.near=String(!exact);
  frame.dataset.label=t('近似色','Nearest');
  for(const button of get('steps').querySelectorAll('button'))button.disabled=rows.length<2;
  get('steps').querySelector('span').textContent=`${current+1} / ${rows.length}`;
  // Keep the original title in a narrow label. The hover and accessible
  // name include the museum's parenthetical translation as well.
  open.querySelector('span').textContent=label.length>29?label.replace(/ \([^()]+\)$/,''):label;
  open.title=label+' · '+by;
  open.setAttribute('aria-label',label+' · '+t('近看取色点','Look closer at this spot'));
  const line=get('caption').querySelector('small');
  line.title=by+' · '+l(chapters.find(c=>c.key===m.section).name);
  line.textContent=line.title;
  image.alt=label;
  if(image.getAttribute('src')!==m.image){
    pin.hidden=true;coords=null;image.src=m.image;
    if(rolling){entrance.get(frame)?.cancel();entrance.delete(frame)}
    else if(!motion.matches&&stage.classList.contains('color-visible'))run(frame,[
      {opacity:.04,transform:'translateY(12%) rotate(-4deg) scale(.82)'},
      {opacity:1,transform:'translateY(0) rotate(0) scale(1)'}],510,45);
  }else showSample();
 }
 function update(){
  const {family,shade,pick}=state,pal=palettes[family],target=pick||pal.shades[shade];
  const familyName=families[family].name,caption=pick?pick.hex:target?l(target.label):familyName;
  stage.style.setProperty('--tint',(target||pal.base).hex);
  wheel.select(family);
  stage.querySelector('option[value=vivid]').disabled=family===12;
  get('neutral').setAttribute('aria-pressed',String(family===12));
  key.dataset.picked=String(!!pick);
  const reset=get('reset');
  reset.textContent=t('全部'+familyName,'All '+familyName.toLowerCase());
  reset.setAttribute('aria-pressed',String(!target));
  if(chips.dataset.family!==String(family)){
    chips.dataset.family=family;
    chips.innerHTML=pal.shades.map((s,i)=>`<button type="button" data-shade="${i}" style="--tilt:${(i-2.5)*25}deg;--paint:${s.hex};--ink:${s.L>.69?'#231811':'#fff8df'}" title="${l(s.label)}"><span><i></i><b>${l(s.label)}</b></span></button>`).join('');
  }
  for(const b of chips.children)b.setAttribute('aria-pressed',String(+b.dataset.shade===shade));
  ({rows,hits}=findMatches(records));
  const near=rows.length-hits;
  get('status').querySelector('p').innerHTML=`<strong>${esc(caption)}</strong><span>${t(hits+' 件匹配',hits+(hits===1?' match':' matches'))}${near?t(' · '+near+' 件近似',' · '+near+' nearby'):''}</span>`;
  for(const [node,anim] of entrance)if(!node.isConnected||node.parentNode===rail){anim.cancel();entrance.delete(node)}
  key.querySelector('strong').classList.toggle('long-name',!pick&&caption.length>6);
  spread=-1;
  show(Math.max(0,rows.findIndex(row=>row.record.id===state.work)));
 }
 for(const sel of stage.querySelectorAll('select'))sel.onchange=()=>{
   const filter=sel.dataset.filter;
   if(filter==='creator'&&sel.value==='archive'){
     sel.value=state.creator;window.finder.open('',state.creator);return;
   }
   state[filter]=sel.value;
   if(state.creator!=='all'&&state.wing!=='all'&&!records.some(m=>m.creator===state.creator&&m.section===state.wing)){
     const clear=filter==='wing'?'creator':'wing';
     stage.querySelector('[data-filter='+clear+']').value=state[clear]='all';
   }
   state.work='';update();
 };
 get('neutral').onclick=()=>choose(12);
 get('reset').onclick=()=>choose(state.family);
 chips.onclick=e=>{
  const b=e.target.closest('[data-shade]');
  if(b)choose(state.family,+b.dataset.shade===state.shade?-1:+b.dataset.shade);
 };
 // Follow the finger in card widths. Vertical gestures stay with the page.
 let drag=null,swipeUntil=0,wheelDelta=0,wheelAt=-Infinity;
 function advance(steps){
  if(!steps||rows.length<2)return;
  show(current+steps,true);
 }
 rail.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||rows.length<2)return;
  swipeUntil=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,steps:0,unit:Math.max(36,rail.clientWidth*.156),active:false};
 };
 rail.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(!drag.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
   if(Math.abs(dx)<Math.abs(dy)){drag=null;return}
   drag.active=true;
   rail.setPointerCapture(e.pointerId);
   rail.classList.add('dragging');
  }
  const travel=dx/drag.unit,steps=Math.round(travel);
  advance(steps-drag.steps);
  drag.steps=steps;
  if(!motion.matches)rail.style.translate=(steps-travel)*drag.unit+'px 0';
 };
 function finish(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(drag.active){
   swipeUntil=performance.now()+380;
   rail.classList.remove('dragging');rail.style.translate='';
  }
  drag=null;
 }
 rail.onpointerup=rail.onpointercancel=finish;
 rail.onlostpointercapture=e=>{if(e.target===rail)finish(e)};
 rail.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||rows.length<2||drag)return;
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if(!delta)return;
  e.preventDefault();
  const now=performance.now();
  if(now-wheelAt>160||wheelDelta*delta<0)wheelDelta=0;
  wheelAt=now;
  wheelDelta+=delta*(e.deltaMode===1?24:e.deltaMode===2?400:1);
  const steps=Math.trunc(wheelDelta/64);
  wheelDelta-=steps*64;
  advance(Math.max(-6,Math.min(6,steps)));
 },{passive:false});
 rail.onclick=e=>{
  if(performance.now()<swipeUntil&&e.detail)return;
  const b=e.target.closest('[data-match]');if(b)show(+b.dataset.match);
 };
 for(const b of stage.querySelectorAll('[data-shift]'))b.onclick=()=>advance(Number(b.dataset.shift));
 code.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(rows[current].sample.hex);
   toast(t('色值已复制','Color copied'));
  }catch{toast(rows[current].sample.hex)}
 };
 const loupe=get('loupe'),lens=loupe.querySelector('canvas').getContext('2d');
 const pixel=document.createElement('canvas');
 pixel.width=pixel.height=1;
 const ctx=pixel.getContext('2d',{willReadFrequently:true});
 function sampleAt(e){
  const b=image.getBoundingClientRect();
  const at=(f,size)=>Math.max(0,Math.min(size-1,Math.floor(f*size)));
  const x=at(e?(e.clientX-b.left)/b.width:.5,image.naturalWidth);
  const y=at(e?(e.clientY-b.top)/b.height:.5,image.naturalHeight);
  ctx.drawImage(image,x,y,1,1,0,0,1,1);
  const hex='#'+Array.from(ctx.getImageData(0,0,1,1).data.slice(0,3),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
  return {hex,x,y,scale:image.naturalWidth/b.width};
 }
 // A magnified preview for fine details like a ceramic motif. The lens
 // is offset from the pointer and never draws into the artwork itself.
 let preview=0;
 function hideLoupe(){
  cancelAnimationFrame(preview);loupe.hidden=true;
 }
 get('pick').onpointerdown=get('pick').onpointermove=e=>{
  if(!coords||(e.pointerType==='mouse'&&e.buttons)||motion.matches)return;
  cancelAnimationFrame(preview);
  preview=requestAnimationFrame(()=>{
   if(!image.complete||!image.naturalWidth||!image.isConnected)return;
   const b=frame.getBoundingClientRect(),{hex,x,y,scale}=sampleAt(e);
   const w=scale*38;
   lens.fillStyle='#101b17';lens.fillRect(0,0,224,224);
   lens.drawImage(image,x+.5-w/2,y+.5-w/2,w,w,0,0,224,224);
   loupe.hidden=false;
   const dx=e.clientX-b.left,dy=e.clientY-b.top;
   loupe.style.left=(dx+(dx>b.width-114?-78:78))+'px';
   loupe.style.top=Math.max(42,Math.min(b.height-45,dy-27))+'px';
   loupe.style.setProperty('--picked',hex);
   loupe.querySelector('span').textContent=hex;
  });
 };
 get('pick').onpointercancel=get('pick').onpointerleave=hideLoupe;
 get('pick').onclick=e=>{
  if(!image.complete||!image.naturalWidth)return;
  hideLoupe();
  let value;
  try{value=sampleAt(e.detail?e:null)}
  catch{toast(t('暂时无法读取该点的颜色。','Unable to sample this spot.'));return}
  const sample=swatch(value.hex,value.x,value.y);
  choose(sample.family,-1,{...sample,id:state.work});
 };
 get('ask').onclick=open.onclick=()=>{
  if(!coords){toast(t('原图正在载入','Loading the full image'));return}
  window.workshelf.inspect(rows[current].record,rows.map(row=>row.record),coords);
 };
 update();
 let raf=0,active=false,prev=-1,started=0,origin=0;
 const ramp=v=>Math.min(1,Math.max(0,v));
 function paint(){
   raf=0;
   const pos=el.getBoundingClientRect().top/Math.max(innerHeight,1);
   const target=ramp((.96-pos)/.91);
   // Fast index jumps can skip the entire scroll interval. Play just the
   // missing part, and give control to a new scroll immediately.
   if(prev<.1&&target>.87&&!motion.matches){started=performance.now();origin=pos}
   prev=target;
   if(Math.abs(pos-origin)>.035||motion.matches)started=0;
   let ratio=motion.matches?1:target;
   if(started){
    const u=ramp((performance.now()-started)/630);
    ratio*=1-(1-u)**2;
    if(u<1)draw();else started=0;
   }
   wheel.reveal(ratio);
   const sweep=ramp((ratio-.015)/.775);
   const crossingNow=sweep>0&&sweep<1;
   crossingArt.style.display=crossingNow?'block':'none';
   if(crossingNow){
    crossingArt.style.setProperty('--travel',String(1-2*sweep));
    crossingArt.style.opacity=String(Math.min(1,sweep*7,(1-sweep)*8));
   }
   stage.style.setProperty('--gather',String(1-ratio));
   stage.style.setProperty('--spread',String(ramp((ratio-.38)/.62)));
 }
 function draw(){if(!raf&&active)raf=requestAnimationFrame(paint)}
 const observer=new IntersectionObserver(([entry])=>{
   active=entry.isIntersecting;
   stage.classList.toggle('color-visible',active);
   if(!active){prev=-1;started=0}
   draw();
 });
 observer.observe(el);
 window.addEventListener('scroll',draw,{passive:true});
 window.addEventListener('resize',draw);
 motion.addEventListener('change',draw);
 cleanup=()=>{
   observer.disconnect();wheel.destroy();cancelAnimationFrame(raf);hideLoupe();
   for(const a of entrance.values())a.cancel();
   window.removeEventListener('scroll',draw);
   window.removeEventListener('resize',draw);
   motion.removeEventListener('change',draw);
 };
}
window.colorShow={ready,mount};
})();
