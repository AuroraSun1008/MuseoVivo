// Side-by-side looking. Artwork references are resolved from the editorial catalogue,
// never from a URL, HTML or an artist name supplied by a generated line.
const looking=(()=>{
 'use strict';
 const query=new URLSearchParams(location.search);
 let demoOn=query.get('art')==='vermeer'&&query.get('duet')==='pearl';
 function finishPreview(){demoOn=false}
 window.addEventListener('visit-end',finishPreview);
 const entries=new Map(),byArtist=new Map(),failures=new Set();
 const load=file=>fetch('assets/inside/'+file+'.json?v=looking1').then(r=>r.ok?r.json():{}).catch(()=>({}));
 const rows=a=>[a,...(a.additional||[])];
 const validImage=s=>typeof s==='string'&&/^(assets\/|https:\/\/)/.test(s);
 let records={},studios={},questions={},visits={},available=false;
 const ready=Promise.all(['west','modern','volume'].map(async group=>{
  const book=await load('comparisons/'+group+'/index');
  for(const [id,set] of Object.entries(book)){
   byArtist.set(id,set.map((a,i)=>rows(a).map((item,j)=>{
    const key=id+'-'+i+'-'+j;
    const work={...item,key,artist:id,angle:i,image:validImage(item.image)?item.image:''};
    entries.set(key,work);
    return work;
   })));
  }
 }).concat(load('looking-notes').then(data=>{records=data.records||{};studios=data.studio||{};questions=data.questions||{};visits=data.visits||{}}))).then(()=>{available=true});
 const text=a=>Array.isArray(a)?l(a):a||'';
 const heading=id=>text(ART[id]?.title)||textFromCatalogue(id);
 function textFromCatalogue(id){
  const work=window.workshelf?.get(id);
  return work?t(work.titleZh||work.title,work.title):'';
 }
 function imageFor(id){
  return ART[id]?workSrc(id):window.workshelf?.get(id)?.image;
 }
 const button=(key,body,cls='')=>`<button type="button" class="${cls}" data-looking="${esc(key)}">${body}</button>`;
 const link=(url,label)=>/^https:\/\//.test(url)?`<a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(label)} ↗</a>`:'';
 const photo=(url,title,small=false)=>url&&!failures.has(url)?
   `<img alt="${esc(title)}" data-print src="${esc(url)}" referrerpolicy="no-referrer" decoding="async" ${small?'loading="lazy"':''}>`:'';
 function missing(img){
  failures.add(img.getAttribute('src'));
  img.replaceWith(Object.assign(document.createElement('span'),{className:'print-missing',textContent:t('查看馆方原图 ↗','View at source ↗')}));
 }
 document.addEventListener('error',e=>{if(e.target.matches?.('img[data-print]'))missing(e.target)},true);
 // Back up the four study cards with exact, credited titles from the local collection.
 const named=new Map();
 document.addEventListener('DOMContentLoaded',async()=>{
  const works=await window.workshelf?.library();
  if(!Array.isArray(works))return;
  const artists=new Map(Object.entries(PEOPLE).map(([key,artist])=>[norm(artist.full[1]),key]));
  for(const m of works){
   const artist=m.creator||artists.get(norm(m.artist));
   if(!artist||!m.image||!m.title||!validImage(m.image)||!/^https:\/\//.test(m.url)||m.id.startsWith('local_'))continue;
   const item={key:'library-'+m.id,artist,source:m.url,image:m.image,credit:m.museum,
    title:[m.titleZh||m.title,m.title],look:[m.descriptionZh||'',m.description||'']};
   entries.set(item.key,item);
   if(!named.has(artist))named.set(artist,[]);
   named.get(artist).push(item);
  }
 });
 const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").trim();
 function mentioned(row,phrase){
  return [...row.title,...(row.aliases||[])].some(raw=>{
   const name=norm(raw);
   if(!name)return false;
   if(phrase.includes('《'+name+'》')||phrase.includes('“'+name+'”'))return true;
   if(/[\u3400-\u9fff]/.test(name))return name.length>=4&&phrase.includes(name);
   if(name.length<7&&!phrase.includes('“'+name+'”')&&!phrase.includes('"'+name+'"'))return false;
   const i=phrase.indexOf(name);
   return i!==-1&&!/[a-z]/.test(phrase[i-1]||'')&&!/[a-z]/.test(phrase[i+name.length]||'');
  });
 }
 function matches(line){
  const list=byArtist.get(line?.speaker);
  if(!list||!line.text)return [];
  const phrase=norm(line.text),hits=[];
  for(const group of list){
   const named=group.filter(row=>mentioned(row,phrase));
   if(named.length)hits.push(...named);
  }
  // A structured index also covers references without a title, such as the airmail labels.
  if(Number.isInteger(line.comparison)&&list[line.comparison]&&!hits.some(row=>row.angle===line.comparison)){
   hits.unshift(list[line.comparison][0]);
  }
  if(!hits.length){
   for(const row of named.get(line.speaker)||[]){
    const quoted=row.title.some(t=>phrase.includes('《'+norm(t)+'》')||phrase.includes('“'+norm(t)+'”'));
    if(quoted)hits.push(row);
   }
   // Titles shared by several versions cannot identify a particular object.
   if(hits.length>1)return [];
  }
  hits.sort((a,b)=>Number(b.angle===line.comparison)-Number(a.angle===line.comparison));
  return hits.filter((row,i)=>hits.findIndex(r=>r.image===row.image&&r.source===row.source)===i);
 }
 function preview(row,id='',n=0,small=false){
  const title=text(row.title),label=row.related?t('相关作品','Related work'):t('对照看','Compare');
  const img=photo(row.image,title,small);
  if(!row.image)return `<a class="compare-inline" href="${esc(row.source)}" target="_blank" rel="noreferrer">${esc(title)} · ${t('馆方看原作','View at source')} ↗</a>`;
  const body=`${img}<span><small>${label} ↗</small><strong>${esc(title)}</strong></span>`;
  return button(['print',row.key,id,n].join(':'),body,small?'compare-inline':'compare-card');
 }
 function example(speaker,i,id='',n=0){
  return (byArtist.get(speaker)?.[i]||[]).map(row=>preview(row,id,n,true)).join('');
 }
 function inline(line,id='',n=0){
  if(!line||line.speaker==='user')return '';
  if(!available)return '';
  const target=id==='salon'?line.clueId||'':id;
  return matches(line).filter(row=>!target||row.image!==imageFor(target)).map(row=>preview(row,target,n,true)).join('');
 }
 // The four documented methods rotate separately for each speaker and each stop.
 // Personal experiments and physical objects keep their own existing methods.
 function conversation(id,n,party){
  if(n!==0||!party.length||!visits[id]||artistDialogue.pearlPair(id,n,party))return;
  const pass=artistDialogue.round(id)%4;
  // Preserve the existing group study of the wheel and spokes on the first visit.
  if(pass===0&&id==='dada_wheel'&&party.length>2)return;
  if(pass!==0&&(pass!==2||party.length<2))return;
  const [a,b,...others]=pass===2?party.slice().reverse():party;
  const lead=visits[id]?.[a];
  if(!lead?.reply||!lead.return)return;
  const row={speaker:a,text:text(lead.text),comparison:lead.comparison};
  if(!b)return [row];
  const exchange=pass===0&&artistDialogue.pearlPair(id,n,[a,b])?artistDialogue.pearlLines(0):
    [row,{speaker:b,text:text(lead.reply)},{speaker:a,text:text(lead.return)}];
  for(const speaker of others){
   const turn=visits[id][speaker];
   if(turn)exchange.push({speaker,text:text(turn.text),comparison:turn.comparison});
  }
  return exchange;
 }
 function written(id,n,party,lines){
  if(n>=3||!party.length||ART[id].custom||artistDialogue.pearlPair(id,n,party)||ART[id].objectKind)return lines;
  const pass=artistDialogue.round(id);

  const who=party[(pass+n)%party.length],angle=artistDialogue.choice(id,who,n,pass);
  const studio=studios[who]?.[angle]?.[Math.floor(pass/4)%2];
  if(!studio)return lines;
  const line=lines.find(m=>m.speaker===who);
  if(line){
   const move=artistDialogue.move(id,who,n,pass);
   if(move&&line.text.includes(move))Object.assign(line,{comparison:angle,text:line.text.replace(move,text(studio)+t('',' ')+move)});
  }
  return lines;
 }
 let active=null;
 function present(view,id,n,line){
  const root=view.querySelector('.looking-tools');
  if(!root)return;
  active={root,id,n,line};
  const render=()=>{
   if(active?.root!==root||active.line!==line||active.id!==id||active.n!==n)return;
   const list=matches(line).filter(row=>row.image!==imageFor(id));
   const request=line?.cue==='cover';
   root.innerHTML=list.map(row=>preview(row,id,n)).join('')+
     button('try:'+id+':'+n,(request?t('遮住灰弧试试','Cover the crescent'):t('自己试一试','Try looking'))+' ↗','looking-try')+
     (previous(id)?button('recall:'+id+':'+n,t('上次的发现','Last discovery')+' ↗','looking-last'):'');
   root.hidden=!line;
  };
  render();
  if(!available)ready.then(()=>{
   render();
   if(active?.root===root&&active.line===line)inside.chat(id);
  });
 }
 function clear(){
  if(active){active.root.replaceChildren();active.root.hidden=true}
  active=null;
 }
 const dialog=()=>document.getElementById('looking-room');
 const main=()=>dialog().querySelector('.looking-body');
 function open(eyebrow,title,body){
  const d=dialog();
  d.innerHTML=`<header><div><small>${eyebrow}</small><h2 id="looking-title">${esc(title)}</h2></div>${button('close','×','looking-close')}</header><div class="looking-body">${body}</div>`;
  d.querySelector('.looking-close').setAttribute('aria-label',t('回到对话','Back to the conversation'));
  if(!d.open)d.showModal();
  d.querySelector('.looking-close').focus({preventScroll:true});
 }
 function plate(url,title,credit,point=null,mask=false){
  const x=Math.min(94,Math.max(6,Number(point?.x)||50)),y=Math.min(94,Math.max(6,Number(point?.y)||50));
  return `<figure><div class="look-print${point?' is-near':''}" style="--px:${x}%;--py:${y}%;--factor:${mask?4.6:2.15}">
    <div class="look-sheet">${photo(url,title)}${mask?'<span class="look-mask" hidden></span>':''}</div>
    ${button('scale',point?t('看全貌','Whole work'):t('放大看','Zoom in'),'print-scale')}
   </div><figcaption><b>${esc(title)}</b>${credit}</figcaption></figure>`;
 }
 function original(id,n,mask=false,saved=null){
  const a=ART[id],m=window.workshelf?.get(id);
  return plate(imageFor(id),heading(id),esc(text(a?.full)||m?.artist||''),a?.spots[n]||saved,mask);
 }
 function compare(row,id,n){
  if(!row)return;
  const dual=id&&imageFor(id)&&imageFor(id)!==row.image;
  const owner=text(PEOPLE[row.artist].name),name=text(row.title);
  const ref=plate(row.image,name,esc(owner)+' · '+link(row.source,t('作品出处','Source')));
  open(dual?t('作品对照','Side by side'):t('创作参考','Studio reference'),owner+' · '+name,
    `<div class="look-pair ${dual?'':'single'}">${dual?original(id,n):''}${ref}</div>
    <p class="look-note">${row.related?t('相关作品 · ','Related example · '):''}${esc(text(row.look))}</p>
    <small class="look-credit">${esc(text(row.credit))} ${row.license?link(row.license,t('许可','License')):''} ${link(row.source,t('查看原作','View original'))}</small>`+
    (dual&&ART[id]?.spots[n]?button('try:'+id+':'+n,t('回到眼前这件，自己试一试','Try it on the work in front of you')+' →','look-next'):''));
 }
 const topics={
  pearl:[['遮住灰弧，只留上面那一点白。你觉得珍珠还圆吗？','Cover the grey arc, leaving the white glint. Does the pearl still feel round?'],
   ['还圆，亮点就够了','Yes, the glint is enough'],['变平了，灰弧很关键','Flatter without the arc'],
   ['只盯着那滴白。你能指给我看，珠子的下沿到哪儿为止吗？再移开遮挡，看看你刚才猜的边和灰弧离得有多远。','Look at the glint alone. Where exactly would you place the bottom of the pearl? Uncover it. How close was your guess to the grey arc?'],
   ['移开遮挡，再看两笔之间。那里的暗色从脖子一直延伸过来。灰弧一回来，你会把多少阴影算进珍珠里？','Uncover the arc and look between the marks. The darkness runs in from her neck. How much of that shadow do you now count as pearl?']],
  wheel:[['设想让轮子转起来。你先注意到什么？','Imagine spinning the wheel. What strikes you first?'],
   ['轮圈能动，却走不了','It spins but cannot travel'],['凳子稳住了轮子','The stool holds it still'],
   ['沿轮轴找到前叉，再往下找到凳面。轮子被抬离地面，转动还在，走路的用处却丢了。再看看凳子，还能坐吗？','Follow the axle to the fork and down to the seat. Lifted clear of the floor, the wheel keeps its rotation but loses its travel. Can you still sit down?'],
   ['试着把凳子想成普通的展台。再找找前叉穿过凳面的位置。把凳子抽走，作品还剩下几样原来的动作？','Think of the stool as an ordinary pedestal. Now find where the fork enters the seat. Remove the stool in your mind. What movements would remain?']],
  solid:[['从这个部位退到全貌，哪一种关系最值得再看？','Step back from this part. Which relationship would you explore next?'],
   ['形体怎样站稳','How it balances'],['身体怎样靠近它','How we approach it'],
   ['沿着它往下找，重量最后落在哪里？想象接触面缩小一半，你对它稳不稳的感觉会变吗？','Follow the weight down. Where does it come to rest? Imagine halving the area of contact. Does it feel as stable?'],
   ['设想向侧面跨一步。哪两处可能叠在一起？单凭这一面看不清的地方，先保留为问题。','Imagine stepping sideways. Which two parts might overlap? Leave what this view cannot show as an open question.']],
  flat:[['放大看一次，再看全貌。哪一点最让你意外？','Compare this detail to the whole work. What surprised you?'],
   ['近看的边界','The edge up close'],['它和远处的呼应','A connection at a distance'],
   ['沿着这一小段边慢慢走。哪里开始难以分清两边？回到全貌，这个过渡让什么更突出？','Follow a short edge. Where do its two sides become hard to distinguish? Which form stands out when you step back?'],
   ['找另一处形状或方向相似的地方。轮流遮住两处，哪一次最改变你的视线？','Find a similar shape or direction elsewhere. Cover them in turn. Which absence changes the path of your eye more?']]
 };
 const topic=(id,n)=>id==='vermeer'&&!n?'pearl':id==='dada_wheel'&&!n?'wheel':ART[id]?.objectKind?'solid':'flat';
 const answer=row=>text(topics[row.topic][1+row.choice]);
 function history(){
  const stored=read('lookingTrail',[]);
  return Array.isArray(stored)?stored.filter(r=>r&&/^[a-z0-9_]+$/.test(r.id)&&!r.id.startsWith('local_')&&
    Object.hasOwn(topics,r.topic)&&[0,1].includes(r.choice)&&[0,1,2].includes(r.n)).slice(0,40):[];
 }
 function previous(id){
  const solid=!!ART[id]?.objectKind;
  return history().find(row=>row.id!==id&&['wheel','solid'].includes(row.topic)===solid&&imageFor(row.id));
 }
 let experiment;
 function practice(id,n){
  const art=ART[id],spot=art?.spots[n];
  if(!spot)return;
  const kind=topic(id,n),question=topics[kind],mask=kind==='pearl';
  const lesson=artistDialogue.caseAt(id,n,artistDialogue.round(id));
  const record=lesson||records[id];
  const tip=lesson?.question||spot.observation||spot.question;
  const speaker=active?.id===id?active.line?.speaker:party(id)[0];
  experiment={id,n,topic:kind,speaker};
  const close=original(id,n,mask);
  const whole=plate(workSrc(id),t('全貌','Whole work'),esc(text(spot.label)));
  open(t('观察实验','Looking exercise'),heading(id)+' · '+text(spot.label),
   `<div class="look-pair exercise">${whole}${close}</div>
    ${mask?button('mask',t('遮住灰弧','Cover the grey crescent'),'look-mask-toggle'):''}
    <h3>${esc(text(question[0]))}</h3>
    <div class="look-options">${[0,1].map(i=>button('answer:'+i,esc(text(question[i+1])))).join('')}</div>
    <div class="look-result" aria-live="polite"></div>
    <details class="look-facts"><summary>${t('再看一眼 · 观察与资料','Take another look · Evidence')}</summary>
    <p>${esc(text(tip))}</p>${record?`<p>${esc(text(record.fact))}</p>${link(record.source,t('查阅馆方资料','Read the museum source'))}`:''}</details>`);
  if(mask)toggleCover(true);
 }
 function toggleCover(hidden){
  const strip=main().querySelector('.look-mask'),control=main().querySelector('.look-mask-toggle');
  if(!strip)return;
  strip.hidden=!hidden;
  control.setAttribute('aria-pressed',String(hidden));
  control.textContent=hidden?t('移开遮挡','Reveal the crescent'):t('遮住灰弧','Cover the grey crescent');
  if(hidden){
   const box=strip.closest('.look-print');
   box.classList.add('is-near');box.querySelector('.print-scale').textContent=t('看全貌','Whole work');
  }
 }
 function respond(i){
  const row=experiment,{id,n,speaker}=row;
  row.choice=i;
  toggleCover(false);
  main().querySelectorAll('.look-options button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
  const lab=topics[row.topic],duet=artistDialogue.pearlPair(id,n,party(id));
  const voice=duet?['vangogh','kusama'][i]:speaker;
  const pinned=byArtist.get(voice)?.[artistDialogue.choice(id,voice,n,artistDialogue.round(id))]?.[0];
  const relevant=row.topic==='flat'&&pinned?example(voice,pinned.angle,id,n):'';
  const canSave=n<3&&!id.startsWith('local_')&&!!window.workshelf?.get(id);
  const medium=ART[id].objectKind?'solid':'flat';
  const extra=(!duet&&questions[voice])?text(questions[voice][medium]):'';
  const output=main().querySelector('.look-result');
  output.innerHTML=`<b>${esc(text(PEOPLE[voice]?.name))} · ${t('虚构对话','Imagined reply')}</b>
   <p>${esc(text(lab[i+3]))}</p>${extra?`<p>${esc(extra)}</p>`:''}${relevant}
   ${canSave?button('remember',t('记入手记 · 仅本机','Save to journal · This browser only'),'look-next'):''}`;
  output.scrollIntoView({block:'nearest'});
 }
 function preserve(el){
  const row=experiment;
  if(!row||![0,1].includes(row.choice))return;
  const {x,y}=ART[row.id].spots[row.n];
  row.x=x;row.y=y;
  const saved=write('lookingTrail',[row,...history().filter(r=>r.id!==row.id||r.n!==row.n)].slice(0,40));
  el.textContent=saved?t('已记下 · 在下一件作品中对照','Saved · Compare at your next stop'):t('此浏览器无法保存','Storage unavailable');
  if(saved){el.disabled=true;refresh()}
 }
 function recall(id,n){
  const prev=previous(id);
  if(!prev)return;
  const again=prev.topic==='pearl'?
   t('上次，你试着遮住灰弧，观察眼睛如何补出珍珠的形状。这一次，沿着你面前这个局部走一圈。有哪一段也要靠你来补？','You tested how much of the pearl your eye supplies. Trace the new detail. Where, if anywhere, do you have to complete an edge?'):
   prev.topic==='wheel'?t('上次，你想象车轮在转。这次，找出作品最稳的一处，试着想象它失去支撑会怎样。','Last time you imagined a spinning wheel. Find the most stable part here. What would change without its support?'):
   text(topics[prev.topic][3+prev.choice]);
  open(t('带着上次的发现','From your journal'),answer(prev),
   `<div class="look-pair">${original(prev.id,prev.n,false,prev)}${original(id,n)}</div>
   <p class="look-note">${esc(again)}</p>`+
   button('try:'+id+':'+n,t('这件作品呢？','What about this work?')+' →','look-next'));
 }
 function journal(){
  const items=history();
  if(!items.length)return '';
  return `<details open class="entry look-history"><summary>${t('我的观察','My observations')} · ${items.length}</summary>
  ${items.map(row=>`<p>${esc(heading(row.id)||row.id)} · <b>${esc(answer(row))}</b></p>`).join('')}
  ${button('forget',t('清除这些观察','Clear observations'),'text-btn')}</details>`;
 }
 function salon(){
  const item=history().find(r=>imageFor(r.id));
  return item?button('memory',esc(t('从手记聊起','From my journal')+' · '+heading(item.id)+' ↗'),'look-memory'):'';
 }
 function refresh(){
  if(active?.root.isConnected){const {root,id,n,line}=active;present(root.closest('.visit-room'),id,n,line)}
  window.renderClueShelf?.();
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-looking]');
  if(!el)return;
  const [action,arg,id,n]=el.dataset.looking.split(':');
  switch(action){
   case 'print':compare(entries.get(arg),id,+n);break;
   case 'try':practice(arg,+id);break;
   case 'close':dialog().close();break;
   case 'mask':toggleCover(el.getAttribute('aria-pressed')!=='true');break;
   case 'answer':respond(+arg);break;
   case 'remember':preserve(el);break;
   case 'recall':recall(arg,+id);break;
   case 'forget':if(write('lookingTrail',[])){el.closest('.look-history').remove();refresh()}break;
   case 'memory':{
    const item=history().find(r=>imageFor(r.id));
    if(!item)break;
    const field=document.querySelector('[data-chat="salon"] input');
    if(!field)break;
    if(field.value.trim()){toast(t('已为你保留正在写的问题。','Your draft has been kept.'));field.focus();break}
    const title=heading(item.id);
    field.value=t('看《'+title+'》时，我记下了“'+answer(item)+'”。你会从哪里看出不同的结论？','Looking at '+title+', I noted “'+answer(item)+'”. Where might you see it differently?');
    field.dispatchEvent(new Event('input',{bubbles:true}));
    document.querySelector('[data-salon="clues"][aria-expanded=true]')?.click();
    field.focus();break;
   }
   case 'scale':{
    const fig=el.closest('.look-print'),near=fig.classList.toggle('is-near');
    if(fig.querySelector('.look-mask'))toggleCover(false);
    el.textContent=near?t('看全貌','Whole work'):t('放大看','Zoom in');
    break;
   }
  }
 });
 document.addEventListener('DOMContentLoaded',()=>{
  const d=dialog();
  d.addEventListener('close',()=>{if(!d.open){experiment=null;d.replaceChildren()}});
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
 });
 return {ready,finishPreview,get preview(){return demoOn},example,matches,inline,conversation,written,present,clear,journal,salon};
})();
