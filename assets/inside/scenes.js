// All staging is confined to the covers and the edges of the page.
// The close viewer, downloads, loupe and guide always resolve the original record.
window.galleryScenes=(()=>{
 'use strict';
 const art=['velvet','lilies','olive','ridge','foam','marble','ruyi','flower','bronze'];
 const exit=['cloud','lilies','olive','ridge','foam','silk','ruyi','flower','bronze'];
 const colours=[
  [65,37,40,72,67,37,21,37,32,10],
  [64,56,18,22,32,56,75,61,28,16],
  [75,71,47,53,50,18,13,41,29,54],
  [78,63,72,59,39,47,34,27,12,46],
  [41,10,24,58,81,55,66,37,23,11],
  [31,45,58,52,21,36,41,67,69,47],
  [65,48,61,52,32,12,35,45,32,62],
  [22,16,39,51,26,30,53,65,73,51],
  [74,53,60,47,59,27,14,23,42,53],
  [65,60,54,37,18,38,44,68,58,34],
  [21,24,43,72,68,48,30,22,41,30],
  [32,53,50,61,48,40,23,15,24,52]
 ];
 // Keep a large, directed sweep with tiny irregular breaks along its edge.
 // The static masks are used when the visitor prefers reduced motion.
 const masks=new Map();
 function contour(index,back=false){
  const key=index+(back?'b':'');
  if(masks.has(key))return masks.get(key);
  const ys=colours[index],n=720;
  let seed=1783*(index+2)+(back?208:0);
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5);
  const breaks=[4,2.3,1.3,.9].map((a,i)=>{
    const stride=[26,9,3,1][i],bins=Array.from({length:2+Math.ceil(n/stride)},rand);
    return x=>{const v=x/stride,j=Math.floor(v);return (bins[j]+(bins[j+1]-bins[j])*(v-j))*a};
  });
  const get=j=>ys[Math.min(ys.length-1,Math.max(j,0))];
  const points=[];
  for(let x=0;x<=n;x++){
   const v=(back?n-x:x)/n*(ys.length-1),i=Math.floor(v),t=v-i;
   const a=get(i-1),b=get(i),c=get(i+1),d=get(i+2);
   const y=b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
   const fibre=breaks.reduce((sum,f)=>sum+f(x),0);
   points.push(x+','+(y+fibre*(back?1.35:.55)).toFixed(1));
  }
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 100" preserveAspectRatio="none"><polygon points="0,101 '+points.join(' ')+' 720,101"/></svg>';
  const mask='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';masks.set(key,mask);return mask;
 }
 function sprite(name,kind){
  const img=new Image();
  img.className=kind+' cut-'+name;img.alt='';img.decoding='async';img.draggable=false;
  img.setAttribute('aria-hidden','true');
  img.src='assets/inside/scenes/'+name+'.webp';
  return img;
 }
 function box(className){
   const el=document.createElement('div');el.className=className;return el;
 }
 // Five frames on the existing 3 × 2 sheet, then the original painting.
 // Skip the near-duplicate in slot 4 without changing the registration.
 const portraitFrames=[0,1,2,3,5];
 const stops=[0,.21,.42,.62,.83,1];
 const turnStart=.012,turnEnd=.406;
 let sheet;
 function mountPortrait(sky,field,img){
  const face=box('turner');
  const celA=box('turn-frame'),celB=box('turn-frame');
  const edge=box('turn-cels');
  edge.append(celA,celB);edge.setAttribute('aria-hidden','true');
  face.append(img,edge);field.prepend(face);
  function loadTurn(){
   if(motion.matches)return;
   sheet??=new Image();
   if(!sheet.src)sheet.src='assets/inside/scenes/glance.webp';
   sheet.decode().then(()=>{if(face.isConnected)face.classList.add('ready')}).catch(()=>{});
  }
  if(motion.matches)motion.addEventListener('change',loadTurn,{once:true});else loadTurn();
  const link=document.createElement('button');
  link.type='button';link.className='turn-link';
  link.innerHTML='<span class="glimpse">'+icon('down')+'<span></span></span><span class="turn-track" aria-hidden="true"><i></i></span>';
  sky.append(link);
  const label=link.querySelector('.glimpse span');
  let endpoint;
  link.addEventListener('click',()=>{
    if(motion.matches)return;
    const top=sky.parentElement.getBoundingClientRect().top+scrollY;
    window.scrollTo({top:top+(endpoint?0:innerHeight*(turnEnd+.026)),behavior:'smooth'});
  });
  const show=(el,n)=>{
    if(el.dataset.cel===String(n))return;
    el.dataset.cel=n;
    el.style.backgroundPosition=(n%3)*50+'% '+(n>=3?100:0)+'%';
  };
  let last=-1;
  return progress=>{
    if(progress===last)return;
    last=progress;
    const atEnd=progress>=.999;
    if(endpoint!==atEnd){
      endpoint=atEnd;
      label.textContent=atEnd?t('再看一次回眸','Replay the turn'):t('向下滚动，让她回眸','Scroll to turn her gaze');
      link.classList.toggle('rewind',atEnd);
    }
    let i=0;
    const lastFrame=portraitFrames.length-1;
    while(i<lastFrame&&progress>=stops[i+1])i++;
    const m=clamp((progress-stops[i])/(stops[i+1]-stops[i]));
    // Two registered painted cels. No pixel displacement or mesh distortion.
    show(celA,portraitFrames[i]);show(celB,portraitFrames[Math.min(lastFrame,i+1)]);
    celB.style.opacity=i===lastFrame?'0':String(smooth(clamp((m-.18)/.74)));
    edge.style.opacity=i===lastFrame?String(1-smooth(m)):'1';
    sky.style.setProperty('--turn',progress.toFixed(4));
    sky.classList.toggle('at-painting',atEnd);
  };
 }
 function mount({el,sky,leaf}){
  const i=+el.dataset.order;
  if(!sky){
   el.style.setProperty('--crest',contour(el.id==='motifs'?9:10));
   return;
  }
  el.style.setProperty('--crest',contour(i));
  leaf.style.setProperty('--sheet',contour((i+3)%9,true));
  const field=box('scene-field');
  const img=sky.querySelector('.sky-art'),ink=sky.querySelector('.sky-ink');
  sky.prepend(field);
  field.append(img,ink);
  // These chapters bring their own paper elements into the spread.
  if(!art[i]){
    const border=box('leaf-crown');
    border.setAttribute('aria-hidden','true');
    leaf.prepend(box('leaf-stock'),border);
    return;
  }
  const top=sprite(art[i],'incoming');
  const bottom=sprite(exit[i],'outgoing');
  const border=box('leaf-crown');
  border.setAttribute('aria-hidden','true');
  border.append(bottom);leaf.prepend(box('leaf-stock'),border);
  field.after(top);
  if(i===0){
    const curtain=box('theatre');
    top.before(curtain);curtain.append(top);
    const cloud=sprite('cloud','sky-bank');field.insertBefore(cloud,ink);
    const portrait=mountPortrait(sky,field,img);
    return portrait;
  }
 }
 function setup(zones){
   document.getElementById('recap').style.setProperty('--crest',contour(11));
   for(const entry of zones){
     if(entry.el.id==='volume')continue;
     entry.turn=mount(entry);
     if(!entry.sky)continue;
     const s=entry.sky;
     entry.title=s.querySelector('.hero-letter');
     entry.object=s.querySelector('.floating-object');
     entry.field=s.querySelector('.scene-field');
     entry.collar=entry.leaf.querySelector('.leaf-crown');
     const [,,x,y]=ranges[+entry.el.dataset.order];
     if(!entry.turn)entry.field.querySelector('.sky-art').style.transformOrigin=x+'% '+y+'%';
     entry.effect=({
       impressionism:window.pondMotion,modern:window.starMotion,china:window.inkScroll,
       japan:window.skiffMotion,sculpture:window.atelierLight,figures:window.horseTheatre,
       ceramics:window.porcelainMotion,treasures:window.bronzePrint,
       modernism:window.gridStudy,dada:window.dadaStudy,postmodernism:window.scaleStudy
     })[entry.el.id];
     entry.effect?.mount(s);
     if(['impressionism','modern'].includes(entry.el.id))entry.visitor=coverVisitors.mount(s,entry.el.id==='impressionism');
   }
 }
 // A moving silhouette across the width of the page. Each section has its
 // own origin, and the next surface comes through before it reaches the top.
 const trim=(x,d)=>+(x.toFixed(d));
 const profiles=new Map();
 function makeProfile(number){
   if(profiles.has(number))return profiles.get(number);
   const N=204,points=[],knots=colours[number%colours.length],phase=(number+1)*2.81;
   const from=[.2,.78,.16,.83,.1,.72,.38,.82,.4,.64,.16,.87][number%12];
   for(let j=0;j<=N;j++){
     const x=j/N,k=x*(knots.length-1),a=Math.floor(k);
     const base=knots[a]+((knots[a+1]??knots[a])-knots[a])*smooth(k-a);
     const grain=Math.sin(x*676+phase)*.008+Math.sin(x*172-phase)*.007+Math.cos(x*78+phase)*.014;
     points.push({u:trim(x*100,2)+'%',delay:Math.abs(x-from)/Math.max(from,1-from),height:(1-base/100),grain,
       trace:Math.sin(x*10.75+phase)*.092,x});
   }
   profiles.set(number,points);
   return points;
 }
 function climb(seed,t){
   const v=clamp(t);
   return makeProfile(seed).map(({u,delay,height,grain,trace,x})=>{
     const band=1-smooth((Math.abs(v*1.18-delay)-.10)/.45);
     const iris=smooth((v*1.53-delay*.88+.15)/.74);
     const heightAtX=.05+height*.18+(.31+.162*height)*iris+.296*band+trace*(.4+.6*iris)+.073*Math.sin(x*13+v*5+seed);
     // Preserve fibre even at the tallest crest. Hard clamping flattens the top.
     const amount=clamp((heightAtX>.81?.81+.15*Math.tanh((heightAtX-.81)/.15):heightAtX)+grain);
     return {u,amount};
   });
 }
 function cut(points,offset,span,units='%',floor='100%'){
   return 'polygon(0 '+floor+','+points.map(({u,amount})=>u+' '+trim(offset-span*amount,2)+units).join(',')+',100% '+floor+')';
 }
 const set=(el,k,n)=>{const v=n.toFixed(4);if(el.style.getPropertyValue(k)!==v)el.style.setProperty(k,v)};
 const ranges=[
   // Scale on arrival, final scale, centre of interest in the reproduction.
   [1.06,1.75,44,43],[1.35,1.79,53,53],[1.28,1.93,58,41],
   [1.55,1.04,59,52],[1.08,1.77,40,46],[1.66,1.035,54,29],
   [1.13,1.68,34,36],[1.62,1.04,54,44],[1.08,1.90,55,34],
   [1,1,50,50],[1,1,50,50],[1,1,50,50]
 ];
 function edge(seed,pin,H){
   const crest=climb(seed,(1.29-pin/H)/1.12);
   return cut(crest,pin,Math.min(H*.29,innerWidth*.38,360),'px');
 }
 function paperSeam(el,seed,top){
   if(top>1.58||top<-.55||motion.matches)return;
   el.style.setProperty('--climb',cut(climb(seed,(1.3-top)/1.27),100,98));
 }
 function move(entry,local,top,H){
   const {el,sky,leaf,turn,collar}=entry;
   const i=+el.dataset.order,reduce=motion.matches;
   const arrival=reduce?1:smooth(1+local/1.08);
   const pull=reduce?0:smooth((local+.21)/.82);
   const turnPhase=reduce?1:clamp((local-turnStart)/(turnEnd-turnStart));
   const page=reduce?.5:smooth((1.4-top)/1.54);
   const s=sky.style;
   set(sky,'--arrival',arrival);
   set(sky,'--pull',pull);
   set(collar,'--roll-in',page);
   if(turn)turn(turnPhase);
   entry.effect?.move(local,H);
   // Pin the incoming picture under the previous sheet. The paper moves past
   // a stationary scene while the cut travels laterally through the image.
   const pin=reduce?0:Math.max(0,-local*H);
   if(pin>0&&pin<H*1.56){
     const shape=edge(i,pin,H);
     s.setProperty('--expose',shape);
     s.setProperty('--pin',(-pin).toFixed(1)+'px');
   }else{
     s.removeProperty('--expose');s.removeProperty('--pin');
   }
   if(!reduce&&top>-.4&&top<1.55){
     const path=climb(i+3,(1.36-top)/1.24);
     leaf.style.setProperty('--shape',cut(path,100,96));
     leaf.style.setProperty('--shadow-line',cut(climb(i+1,(1.36-top)/1.18),100,100));
   }
   const [from,to]=ranges[i];
   const push=reduce?0:smooth((local-.01)/1.06);
   const dive=reduce?0:turn?smooth((local-turnEnd)/.54):smooth((local-.67)/.84);
   const titleRun=(i===3||i>=5)?.625:.82;
   const journey=reduce?0:(turn?clamp((local-.33)/.42):clamp(local/titleRun));
   const textOut=reduce?0:smooth((journey-.22)/.6);
   const intro=reduce?1:smooth(1+local*1.42);
   const middle=to<1.08?from-.13:1;
   const zoom=reduce?1:from+(middle-from)*arrival+(to-middle)*push;
   set(sky,'--sky-scale',zoom);
   entry.visitor?.move(local,zoom);
   set(sky,'--dive',dive);
   set(sky,'--push',push);
   set(sky,'--visible',intro*(1-textOut));
   s.setProperty('--rise',trim((1-intro)*37-smooth(journey)*(turn?27:39),2)+'svh');
   const spent=!reduce&&journey>.82;
   sky.classList.toggle('spent',spent);
   entry.title.inert=spent;
   if(!art[i])return;
   // Instruments rise from below and travel *past* the camera, on a
   // different curve from the background. No timers, autoplay or inertia.
   const fly=reduce?.3:turn?clamp((local-.36)/.58):clamp((local+.19)/1.18);
   const arc=smooth(fly),cross=Math.sin(arc*Math.PI);
   const pitch=[-29,86,-72,-39,32,137,-72,92,-69][i];
   const drift=turn?(-2+cross*26-arc*16):(-[0,47,31,48,32,46,38,42,36][i]*arc+7*cross);
   s.setProperty('--drift-x',trim(reduce?0:drift,2)+'vw');
   s.setProperty('--roll',trim(reduce?0:pitch*(arc-.17),2)+'deg');
   s.setProperty('--sail',trim(reduce?0:(turn?41:22)-arc*(turn?113:97),2)+'svh');
   s.setProperty('--twist',trim(reduce?0:Math.sin(fly*5.5-2)*49,2)+'deg');
   set(sky,'--depth',reduce?.8:(turn?.26:.63)+.92*fly+3.21*fly**3);
   set(sky,'--object-alpha',reduce?(turn?0:1):smooth(fly/.21)*(1-smooth((fly-.67)/.3)));
   entry.object.inert=spent||fly<.095||fly>.95||(reduce&&!!turn);
 }
 return {setup,move,paperSeam,edge};
})();

