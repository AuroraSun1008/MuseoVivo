// Only identifiers, detail text, positions and local preferences are saved. Never persist photo URLs.
const curator=(()=>{
 const modal=document.createElement('dialog');
 modal.id='curator';document.body.append(modal);
 const defaults={items:[],title:'',layout:3,paint:0,installed:false,solved:[],declined:[]};
 const state={...defaults,...read('curator',{})};
 const library=createClueLibrary(state,shelf);
 const get=library.get;
 const clue=id=>library.rows().find(row=>row.id===id);
 const title=m=>esc(t(m.titleZh||m.title,m.title));
 const save=()=>{if(!write('curator',state))toast(t('本次改动仅在本页有效','Changes kept for this page only'))};
 const chosen=id=>state.items.find(a=>a.id===id);
 const button=(cmd,label,pressed)=>`<button data-curate="${cmd}" ${pressed==null?'':'aria-pressed="'+!!pressed+'"'}>${label}</button>`;
 const palette=[['松石','Pine'],['赤陶','Clay'],['灰泥','Plaster']];
 const pieces=['cma_137198','cma_138689','cma_149563','cma_132819'];
 let focus='',tab='',guest='',query='',puzzle=0,held=null;
 function choose(id,yes){
  const m=get(id)||ART[id];if(!m)return;
  const spot=ART[id]?.spots[point[id]||0];
  const old=chosen(id);
  if(yes){
   const item=old||{id,size:90,y:0};
   if(spot)Object.assign(item,{x:spot.x,cy:spot.y,label:spot.label,observation:spot.observation,n:point[id]||0});
   if(!spot&&!old){
    const anchor=museumNotes[id]?.[2];
    if(Number.isFinite(anchor?.[0]))Object.assign(item,{x:anchor[0],cy:anchor[1],label:anchor.slice(2,4),n:0});
    if(id==='dada_fountain')Object.assign(item,{x:36,cy:78,label:['署名','Signature'],observation:['瓷面上的署名和日期让日用品有了作品的身份线索。','A signature and date mark the porcelain like a signed artwork.']});
   }
   if(!old)state.items.push(item);
   if(spot)library.remember(id,true);
   state.declined=state.declined.filter(i=>i!==id);
   focus=id;
  }else{
   state.items=state.items.filter(i=>i.id!==id);
   if(!state.declined.includes(id))state.declined.push(id);
   focus=state.items[0]?.id||'';
  }
  state.installed=false;save();sync();
 }
 function sync(){
  shelf();
  for(const b of $$('[data-jury]'))b.setAttribute('aria-pressed',String(!!chosen(b.dataset.jury)));
  for(const card of $$('.jury-card'))card.refreshDecision?.();
 }
 function entries(){return state.items.filter(a=>get(a.id))}
 const action=(id,yes)=>button((yes?'yes:':'no:')+id,yes?t('展出','Exhibit'):t('不展出','Decline'),yes?chosen(id):state.declined.includes(id));
 function jury(id){
  const m=get(id);
  return `<div class="cv-jury"><img src="${esc(m.image)}" alt=""><div><small>${t('你的策展选择','Your selection')}</small><h2>${title(m)}</h2>
  <p>${t('看过或收藏的作品都能带到会客厅。选择「展出」才会加入我的展览。','Viewed and saved works are available in the salon. Choose Exhibit to add this one to your show.')}</p>
  <div class="cv-buttons">${action(id,true)}${action(id,false)}</div>
  <p role="status">${chosen(id)?t('已入选 · 可在展墙调整位置','Selected · Arrange it on your wall'):state.declined.includes(id)?t('未入选 · 随时可以重选','Declined · You can reconsider'):''}</p>
  <div class="cv-buttons">${clue(id)?button('clues',t('递给同行者','Share a clue')):''}${chosen(id)?button('wall',t('去布展 →','Arrange my show →')):''}</div>
  ${pieces.includes(id)?button('play:'+id,t('拼合这件作品 ↗','Piece it together ↗')):''}</div></div>`;
 }
 function wall(){
  const rows=entries(),item=rows.find(x=>x.id===focus)||rows[0],show=state.installed;
  if(!item)return empty();
  focus=item.id;
  const i=rows.indexOf(item);
  return `<section class="cv-exhibit paint${state.paint} ${show?'hung':''}">
   <header>${show?`<h2>${esc(state.title||t('我的展览','My exhibition'))}</h2>${button('edit',t('重新布展','Edit show'))}`:
    `<input aria-label="${t('展名','Show title')}" value="${esc(state.title)}" maxlength="48" placeholder="${t('为展览取名','Name your show')}">
    <div class="cv-buttons">${[1,2,3].map((n,j)=>button('layout:'+n,[t('独幅','Solo'),t('对照','Pairs'),t('联展','Salon')][j],state.layout===n)).join('')}${palette.map((p,j)=>button('paint:'+j,l(p),state.paint===j)).join('')}</div>`}</header>
   ${show?`<div class="cv-visit"><div>${groups.walk.map(k=>face(k)).join('')}</div>${button('visit',t('邀请同行者逛我的展 →','Walk my show with guests →'))}</div>`:''}
   <div class="cv-wall"  style="--cols:${state.layout}">${rows.map((r,j)=>{
    const m=get(r.id);
    return `<button data-curate="${show?'look':'select'}:${r.id}" ${show?'':'data-hang="'+r.id+'" aria-pressed="'+(focus===r.id)+'"'}><span><img src="${esc(m.image)}" alt="" style="max-width:${r.size}%;max-height:${r.size}%;transform:translateY(${r.y}%)"></span>
     <small>${String(j+1).padStart(2,'0')}　${title(m)}</small></button>`
   }).join('')}</div>
   ${show?'':`<footer><p>${t('拖动作品交换位置，或点选后用箭头移动。','Drag to swap works or select one and use the arrows.')}</p>
    <div class="cv-buttons">${button('prev','←')}${i+1} / ${rows.length}${button('next','→')}
    <label>${t('大小','Size')}<input type="range" min="48" max="100" value="${item.size}" data-adjust="size"></label>
    <label>${t('高度','Height')}<input type="range" min="-10" max="10" value="${-item.y}" data-adjust="y"></label>
    ${button('remove',t('撤下','Remove'))}${button('install',t('完成布展 ↗','Install show ↗'))}</div></footer>`}
   </section>`;
 }
 function empty(){return `<div class="cv-empty"><h2>${t('第一件作品，选哪件？','What goes up first?')}</h2><p>${t('点作品旁的「收藏」，或从这里开始。','Tap Save beside a work, or start here.')}</p><div class="cv-samples">${['vermeer','cma_137198','vangogh','dada_fountain'].map(id=>`<button data-curate="jury:${id}"><img src="${esc(get(id).thumb)}" alt="">${title(get(id))}</button>`).join('')}</div></div>`}
 function clues(){
  const all=library.rows();
  if(!all.length)return `<div class="cv-empty"><h2>${t('想和艺术家聊哪件作品？','What would you like to discuss?')}</h2>
    <p>${t('点开详情或收藏作品，回到这里就能选。不展出也可以聊。','Open or save a work to bring it here, even if you leave it out of your show.')}</p>
    ${button('browse',t('去看作品 →','Explore works →'))}</div>`;
  return `<section class="cv-clues"><h2>${t('把线索交给谁？','Who gets the clue?')}</h2>
   <p>${t('看过和收藏的作品都在这里。把作品拖给同行者，或先点作品再点头像。','Drag a viewed or saved work to a guest, or tap a work and then a portrait.')}</p>
   ${all.length>6?`<input type="search" class="cv-search" aria-label="${t('查找线索','Find a clue')}" placeholder="${t('搜索作品名或作者','Search by work or artist')}" value="${esc(query)}">`:''}
   <div class="cv-results">${clueResults(all)}</div>
   ${button('wall',t('去布展 →','Arrange my show →'))}</section>`;
 }
 function clueResults(all){
  const term=query.trim().toLowerCase();
  const rows=term?all.filter(a=>{
   const m=get(a.id);
   return [m.title,m.titleZh,m.artist,m.artistZh,...(PEOPLE[m.creator]?.full||[])].some(x=>typeof x==='string'&&x.toLowerCase().includes(term));
  }):all;
  if(!rows.length)return `<p role="status">${t('没找到匹配的作品，试试其他名字。','No matches. Try another title or artist.')}</p>`;
  const item=rows.find(a=>a.id===focus)||rows[0];focus=item.id;
  const m=get(focus),who=groups.table.includes(guest)?guest:null;
  const subject=title(m)+(item.label?' · '+esc(l(item.label)):m.archive?
   ` · <a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${t('馆方档案','Museum record')} ↗</a>`:'');
  return `<div class="cv-strip">${rows.map(a=>`<button data-curate="clue:${esc(a.id)}" data-clue="${esc(a.id)}" aria-pressed="${a.id===focus}" title="${title(get(a.id))}"><span style="--x:${a.x??50}%;--y:${a.cy??50}%">${cluePicture(get(a.id))}</span>${title(get(a.id))}</button>`).join('')}</div>
   ${rows.length>2?`<div class="cv-buttons">${button('clue:'+rows[(rows.indexOf(item)+rows.length-1)%rows.length].id,t('← 上一张','← Previous'))}<small>${rows.indexOf(item)+1} / ${rows.length}</small>${button('clue:'+rows[(rows.indexOf(item)+1)%rows.length].id,t('下一张 →','Next →'))}</div>`:''}
   <div class="cv-people">${groups.table.map(k=>`<button data-curate="give:${k}" data-receive="${k}" aria-pressed="${k===who}">${face(k)}${l(PEOPLE[k].name)}</button>`).join('')}</div>
   <div class="cv-reply" aria-live="polite">${who?`<small>${l(PEOPLE[who].name)}　/　${subject} · ${t('虚构对谈','Imagined dialogue')}</small>
   <p>${esc(respond(item,who))}</p>
   ${button('talk',t('带去会客厅追问 ↗','Continue at the table ↗'))}`:subject}</div>`;
 }
 function revealClue(){
  modal.querySelector('[aria-pressed=true][data-clue]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 }
 function render(){
  const [page,id]=tab.split(':');
  if(page!=='clues')query='';
  modal.innerHTML=`<div class="cv-nav"><div class="cv-buttons">${button('wall',t('我的展览','My show')+' · '+entries().length,page==='wall')}${button('clues',t('会客厅线索','Clues'),page==='clues')}${button('play',t('拼合工坊','Puzzles'),page==='play')}</div>${button('close','×')}</div>
  <div class="cv-body">${page==='jury'?jury(id):page==='clues'?clues():page==='play'?play():wall()}</div>`;
  modal.querySelector('[data-curate="close"]').ariaLabel=t('关闭','Close');
  if(modal.open)revealClue();
 }
 async function open(page){
  await library.ready;
  query='';
  if(page.startsWith('jury:')){
   focus=page.slice(5);
   if(!get(focus))return;
   if(ART[focus]){library.remember(focus,true);shelf()}
  }else if(page==='clues')focus=armed||library.rows()[0]?.id||'';
  if(drawer.open)drawer.close();
  tab=page;guest='';render();
  if(!modal.open)modal.showModal();
  revealClue();
 }
 function swap(a,b){
  const i=state.items.indexOf(chosen(a)),j=state.items.indexOf(chosen(b));
  if(i<0||j<0)return;
  [state.items[i],state.items[j]]=[state.items[j],state.items[i]];focus=a;save();render();
 }
 modal.oninput=e=>{
  if(e.target.matches('.cv-search')){
   query=e.target.value;guest='';
   modal.querySelector('.cv-results').innerHTML=clueResults(library.rows());
   revealClue();
   return;
  }
  const prop=e.target.dataset.adjust;
  if(prop){
   const row=chosen(focus),img=modal.querySelector('[data-hang][aria-pressed=true] img');
   if(prop==='size'){row.size=+e.target.value;img.style.maxWidth=img.style.maxHeight=row.size+'%'}
   else{row.y=-e.target.value;img.style.transform='translateY('+row.y+'%)'}
  }else state.title=e.target.value;
  save();
 };
 // Keep the full row scrollable so any work can be handed to a guest directly.
 let armed='';
 function cluePicture(m){
  const src=m.thumb||m.image;
  return src?'<img loading="lazy" draggable="false" src="'+esc(src)+'" alt="">':icon('book');
 }
 function shelf(){
  const slot=document.getElementById('salon-clues');
  if(!slot)return;
  const rows=library.rows();
  if(!rows.some(r=>r.id===armed))armed='';
  const offset=slot.querySelector('.clue-rail')?.scrollLeft||0;
  const head=rows[0]?.id||'';
  const reset=slot.dataset.first!==head;
  slot.dataset.first=head;
  slot.innerHTML=`<div class="shelf-title"><button data-studio="clues">${t('我的线索','My clues')} · ${rows.length} ↗</button>
  <button data-studio="wall">${t('我的展览','My show')} ↗</button><button data-studio="play">${t('拼合工坊','Puzzles')} ↗</button></div>
  ${rows.length?`<div class="shelf-cards">
   ${rows.length>2?`<button data-page="-1" aria-label="${t('上一组作品','Previous works')}">←</button>`:''}
   <div class="clue-rail">${rows.map(a=>{
    const m=get(a.id);
    const detail=a.label?esc(l(a.label)):m.archive?t('馆方档案','Museum record'):esc(t(m.artistZh||m.artist||'',m.artist||''));
    return `<button data-clue="${esc(a.id)}" title="${title(m)}"><span>${cluePicture(m)}</span><div><b>${title(m)}</b><small>${detail}</small></div></button>`;
   }).join('')}</div>
   ${rows.length>2?`<button data-page="1" aria-label="${t('下一组作品','Next works')}">→</button>`:''}</div>`:''}
  ${looking.salon()}<p aria-live="polite"></p>`;
  const rail=slot.querySelector('.clue-rail');
  if(rail&&!reset)rail.scrollLeft=offset;
  salonRoom.clueCount(rows.length);
  updateSelectionHint();
 }
 function updateSelectionHint(){
  const slot=document.getElementById('salon-clues');
  const text=slot?.querySelector('p');
  if(!text)return;
  const m=armed&&get(armed);
  for(const b of $$('#salon [data-clue]'))b.setAttribute('aria-pressed',String(b.dataset.clue===armed));
  for(const avatar of $$('#tableGuests [data-profile]')){
   avatar.dataset.receive=avatar.dataset.profile;
   avatar.classList.toggle('awaiting-clue',!!m);
  }
  text.textContent=m?t('已选《'+(m.titleZh||m.title)+'》，点一位艺术家的头像。','Selected “'+m.title+'”. Tap a guest to share.'):
   slot.querySelector('.clue-rail')?t('看过或收藏的作品都在这里。拖给艺术家，或先点作品再点头像。','Viewed and saved works. Drag one to a guest or tap a work, then a portrait.'):
   t('点开作品详情或收藏作品，就能在这里选它和艺术家聊聊。','Open or save a work to discuss it with a guest here.');
 }
 window.renderClueShelf=shelf;

 document.getElementById('salon').addEventListener('close-clues',()=>{
  if(armed){armed='';updateSelectionHint()}
 });
 function respond(a,who){
  const m=get(a.id),spot=a.n===3?null:ART[a.id]?.spots[a.n||0];
  const pass=getThread('salon').lines.filter(row=>row.clueId===a.id&&row.speaker===who).length;
  const name=t(m.titleZh||m.title,m.title);
  // Rebuild a saved clue from the current route. Old saves can contain a photograph's sampled color.
  if(readingRoom.objectKind(m)){
   const spots=readingRoom.prepare(m),n=a.n||0;
   const spot=n===3?readingRoom.tap({...m,spots},null,a.x,a.cy):spots[n];
   if(spot)return t('《'+name+'》','“'+name+'” ')+objectVoices.line(a.id,spot,n,who,true,pass);
  }
  const detail=a.label?l(a.label):'';
  const intro=t('《'+name+'》','“'+name+'” ')+(detail?t('里的'+detail,' · '+detail):'');
  const original=!m.archive&&spot&&pass%4===0&&remark(a.id,spot,a.n||0,who);
  const evidence=a.observation?l(a.observation):spot?.observation?l(spot.observation):'';
  const prompt=artistDialogue.move(a.id,who,a.n||0,pass)||l(window.galleryStudies[who]||PEOPLE[who].reading);
  const cue=m.archive?t('打开馆方档案，对照','Check the museum record for '):'';
  return cue+intro+t('。','. ')+(original||[evidence,prompt].filter(Boolean).join(t('',' ')));
 }
 function deliver(id,who){
  const a=clue(id),th=getThread('salon');
  if(!a||!groups.table.includes(who))return;
  if(th.busy){toast(t('等同行者说完再递线索。','Please wait for the reply.'));return}
  th.to=who;th.error='';
  th.lines.push({speaker:who,text:respond(a,who),provider:'written',clueId:id});
  armed='';focus=id;updateSelectionHint();salonRoom.closeClues();displayChat('salon',true);
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('#salon [data-clue],#salon-clues [data-page],#tableGuests [data-receive]');
  if(!b)return;
  if(b.dataset.receive){
   if(armed){e.stopPropagation();deliver(armed,b.dataset.receive)}
   return;
  }
  if(b.dataset.page){
   const rail=b.parentElement.querySelector('.clue-rail');
   const step=rail.children[2].offsetLeft-rail.firstElementChild.offsetLeft;
   const last=rail.scrollWidth-rail.clientWidth,dir=Number(b.dataset.page);
   const left=dir>0&&rail.scrollLeft>=last-1?0:dir<0&&rail.scrollLeft<=1?last:rail.scrollLeft+dir*step;
   rail.scrollTo({left,behavior:motion.matches?'instant':'smooth'});
   return;
  }
  armed=armed===b.dataset.clue?'':b.dataset.clue;
  updateSelectionHint();
 },true);
 async function tourShow(){
  const route=entries().map(a=>get(a.id));
  if(!route.length)return;
  modal.close();
  await workshelf.inspect(route[0],route);
  if(!inside.active)return;
  toast(route.length>1?t('同行者已入场。点「下一件」按展墙顺序参观。','Your guests are here. Next work follows your hanging order.'):t('点作品细节，听同行者解读。','Tap a detail to hear your guests.'));
  window.addEventListener('visit-end',e=>{
   if(!e.detail.immediate&&!modal.open)open('wall');
  },{once:true});
 }
 function give(id,key){focus=id;guest=key;render()}
 function talk(){
  const a=clue(focus),m=get(focus),th=getThread('salon');
  if(!a||!m)return;
  if(th.busy){toast(t('请稍等，同行者还在回答。','Please wait for the reply.'));return}
  const name=t(m.titleZh||m.title,m.title);
  const last=th.lines.at(-1);
  if(last?.speaker!==guest||last.clueId!==a.id)deliver(focus,guest);
  th.to=guest;
  if(!th.draft||th.draft===th.clueDraft)th.draft=th.clueDraft=chosen(focus)?t('我想展出《'+name+'》。','I want to show “'+name+'”. ')+(a.label?t('我选的细节是','My detail is ')+l(a.label)+t('。','. '):'')+t('从你的角度，旁边适合放怎样的作品？为什么？','What would you hang beside it, and why?'):
   t('再看《'+name+'》，你会带我留意哪一处？为什么？','What would you look at next in “'+name+'”, and why?');
  modal.close();go('salon');displayChat('salon');
  const input=$('#salon input');input.value=th.draft;input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();
 }
 // Cuts in image percentages follow the photographed bands, joint lines and folds.
 const patterns=[
  [460/433,[[0,37],[29,39],[50,41],[72,39],[100,36]],[[0,56],[23,58],[50,61],[77,58],[100,56]],[[50,0],[50,29],[46,34],[50,41]],[[50,41],[38,44],[41,55],[50,61]],[[50,61],[62,65],[60,73],[50,78],[50,100]],
   ['青花 · 纹带','Cobalt bands'],['沿罐肩的弧线看，花叶在狮首上方收住，腹部垂下的纹样把视线引向下一圈。平面的蓝线也能交代器身的收放。','The shoulder curves above the masks. Hanging motifs carry your eye to the next band. Blue lines describe the swelling body.']],
  [328/460,[[0,31],[25,31],[49,32],[72,31],[100,31]],[[0,55],[21,55],[49,56],[78,55],[100,55]],[[47,0],[48,15],[49,32]],[[49,32],[49,44],[52,45],[52,52],[49,56]],[[49,56],[50,81],[47,100]],
   ['方卣 · 对称','Bronze symmetry'],['盖沿和器肩分出横向的层次，正中凸棱又把鸟纹分向左右。繁密的装饰靠这两种方向变得有秩序。','The rim and shoulder divide the vessel horizontally. A raised ridge pairs the birds on either side, giving dense decoration an order.']],
  [309/460,[[0,22],[33,23],[56,33],[65,35],[100,35]],[[0,58],[26,52],[48,56],[61,49],[100,55]],[[51,0],[44,21],[56,33]],[[56,33],[61,34],[54,51],[48,56]],[[48,56],[41,68],[46,81],[46,100]],
   ['思想者 · 转折','Turning planes'],['从下巴沿着支撑的手臂看到膝盖。躯干向前，肩膀却在转动。罗丹把思考时的用力传到了全身。','Trace the support from chin to arm to knee. The torso leans as the shoulders turn. Rodin lets the effort of thought travel through the body.']],
  [460/434,[[0,32],[35,47],[49,36],[66,37],[100,43]],[[0,55],[39,57],[50,56],[65,54],[100,55]],[[50,0],[47,25],[49,36]],[[49,36],[49,47],[50,56]],[[50,56],[54,74],[51,100]],
   ['陶马 · 鞍带','Saddle lines'],['顺着胸前斜带看到鞍面，再看四蹄。斜线让目光往前跑，落地的蹄子又把它稳住，像马正要动身。','Follow the sloping strap to the saddle, then look down. The diagonal urges the eye forward while grounded hooves hold it still.']]
 ];
 let filled=[],order=[],hint=false;
 function reset(i){
  puzzle=i;held=null;filled=[];hint=false;
  order=[0,1,2,3,4,5];
  for(let j=5;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]}
 }
 function play(){
  if(!order.length)reset(puzzle);
  const id=pieces[puzzle],m=get(id),[ratio,a,b,u,v,w,name,note]=patterns[puzzle];
  const rows=[[[0,0],u[0],u[0],u[0],[100,0]],a,b,[[0,100],w.at(-1),w.at(-1),w.at(-1),[100,100]]];
  const shapes=[u,v,w].flatMap((mid,j)=>{
   const top=rows[j],bottom=rows[j+1];
   return [[...top.slice(0,2),...mid,bottom[1],bottom[0]],[...top.slice(3),bottom[4],bottom[3],...mid.slice().reverse()]];
  });
  const picture=`<image href="${esc(m.image)}" width="100" height="100" preserveAspectRatio="none"/>`;
  function cut(i,key){
   const clip='cv-'+key+i;
   return `<clipPath id="${clip}"><polygon points="${shapes[i].join(' ')}"/></clipPath><g clip-path="url(#${clip})" pointer-events="none">${picture}</g>`;
  }
  const done=filled.length===6;
  return `<section class="cv-game"><div class="cv-buttons">${patterns.map((p,j)=>button('pattern:'+j,l(p[6])+(state.solved.includes(pieces[j])?' ✓':''),j===puzzle)).join('')}</div>
   <div class="cv-play"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="--ratio:${ratio}" aria-label="${l(name)}">
    <g opacity="${done ? 1 : hint ? .66 : .13}">${picture}</g>
    ${done?'':shapes.map((s,i)=>filled.includes(i)?cut(i,'wall'):`<polygon points="${s.join(' ')}" data-slot="${i}" tabindex="0" role="button" aria-label="${t('拼入位置','Place in slot')} ${i+1}"/>`).join('')}</svg>
   <div><small>${filled.length} / 6</small><h2>${l(name)}</h2>
   ${done?`<article aria-live="polite"><b>${t('解锁 · 纹样手记','Unlocked · Looking note')}</b><p>${l(note)}</p>${button('yes:'+id,chosen(id)?t('已展出 ✓','Selected ✓'):t('收入我的展览','Add to my show'))}</article>`:
   `<p role="status">${t('沿纹路找接缝。把碎片拖进图中，或点碎片再点位置。','Follow the seams. Drag a piece into place or tap a piece and its slot.')}</p>
    ${state.solved.includes(id)?`<details><summary>${t('重读纹样手记','Read unlocked note')}</summary><p>${l(note)}</p></details>`:''}
    <div class="cv-tray">${order.map((i,j)=>{
     const xs=shapes[i].map(p=>p[0]),ys=shapes[i].map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
     return `<button aria-label="${t('碎片','Piece')} ${j+1}" data-piece="${i}" ${filled.includes(i)?'disabled':''} aria-pressed="${held===i}"><svg viewBox="${x} ${y} ${Math.max(...xs)-x} ${Math.max(...ys)-y}" preserveAspectRatio="none">${cut(i,'tray')}</svg></button>`
    }).join('')}</div>${button('hint',t('对照原图','Hint'),hint)}`}
   ${button('reset',t('重新打乱','Shuffle'))}</div></div></section>`;
 }
 function place(i){
  if(held!==i){
   modal.querySelector('[role=status]').textContent=held===null?t('先选一块碎片。','Choose a piece first.'):t('还没接上。看看边缘的方向，再试一次。','Check the direction of the edges and try again.');
   return;
  }
  filled.push(i);held=null;
  if(filled.length===6&&!state.solved.includes(pieces[puzzle])){state.solved.push(pieces[puzzle]);save()}
  render();
 }
 modal.onkeydown=e=>{
  if(e.target.matches('[data-slot]')&&['Enter',' '].includes(e.key)){e.preventDefault();place(+e.target.dataset.slot)}
 };
 modal.onclick=e=>{
  const part=e.target.closest('[data-piece]'),slot=e.target.closest('[data-slot]');
  if(part){held=+part.dataset.piece;modal.querySelectorAll('[data-piece]').forEach(b=>b.setAttribute('aria-pressed',b===part));return}
  if(slot){place(+slot.dataset.slot);return}
  const cmd=e.target.closest('[data-curate]')?.dataset.curate;if(!cmd)return;
  const [key,id]=cmd.split(':');
  switch(key){
   case 'close':modal.close();return;
   case 'browse':modal.close();go('collection');return;
   case 'jury':case 'wall':case 'clues':tab=cmd;guest='';break;
   case 'play':tab='play';if(id)reset(pieces.indexOf(id));break;
   case 'pattern':reset(+id);break;
   case 'reset':reset(puzzle);break;
   case 'hint':hint=!hint;break;
   case 'yes':case 'no':choose(id,key==='yes');break;
   case 'select':case 'clue':focus=id;guest='';break;
   case 'give':give(focus,id);return;
   case 'talk':talk();return;
   case 'prev':case 'next':{
    const ids=entries().map(a=>a.id);
    swap(focus,ids[(ids.indexOf(focus)+(key==='prev'?-1:1)+ids.length)%ids.length]);return;
   }
   case 'layout':case 'paint':state[key]=+id;save();break;
   case 'install':case 'edit':state.installed=key==='install';save();break;
   case 'remove':choose(focus,false);break;
   case 'visit':tourShow();return;
   case 'look':modal.close();workshelf.inspect(get(id),entries().map(a=>get(a.id)));return;
  }
  render();
 };
 // Pointer capture keeps touch drags intact as they cross the source boundary.
 let drag=null;
 function grab(e){
  const el=e.target.closest('[data-hang],[data-piece]:enabled,[data-clue]');
  if(!el||drag||e.button!==0)return;
  drag={host:el.closest('dialog')||document.body,el,x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(e.pointerId);
 };
 function move(e){
  if(!drag||drag.id!==e.pointerId)return;
  const {x,y,el}=drag;
  if(!drag.ghost&&Math.hypot(x-e.clientX,y-e.clientY)<6)return;
  if(!drag.ghost){
   const ghost=drag.ghost=document.createElement('div');ghost.className='cv-ghost';
   const pic=el.querySelector('img,svg').cloneNode(true);
   ghost.append(pic);drag.host.append(ghost);
  }
  drag.ghost.style.transform=`translate(${e.clientX-42}px,${e.clientY-48}px)`;
  const to=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-receive],[data-slot],[data-hang]');
  drag.to?.classList.remove('cv-target');drag.to=to;to?.classList.add('cv-target');
 };
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  const {ghost,to,el,host}=drag;drag=null;
  ghost?.remove();to?.classList.remove('cv-target');
  if(!ghost||e.type!=='pointerup')return;
  // Pointer capture can send a click back to the source after the drop.
  // Intercept it before the document listener can arm that work again.
  const prevent=ev=>{
   if(ev.detail&&(el.contains(ev.target)||to?.contains(ev.target))){
    ev.stopImmediatePropagation();ev.preventDefault();
   }
  };
  const clear=()=>window.removeEventListener('click',prevent,true);
  window.addEventListener('click',prevent,{capture:true,once:true});
  window.addEventListener('pointerdown',clear,{capture:true,once:true});
  setTimeout(clear,400);
  if(!to)return;
  if(el.dataset.hang&&to.dataset.hang)swap(el.dataset.hang,to.dataset.hang);
  if(el.dataset.clue&&to.dataset.receive)(host===modal?give:deliver)(el.dataset.clue,to.dataset.receive);
  if(el.dataset.piece&&to.dataset.slot){held=+el.dataset.piece;place(+to.dataset.slot)}
 }
 for(const area of [modal,document.querySelector('#salon')]){
  area.addEventListener('pointerdown',grab);
  area.addEventListener('pointermove',move);
  area.addEventListener('pointerup',release);
  area.addEventListener('pointercancel',release);
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-studio],[data-jury]');
  if(b)open(b.dataset.studio||'jury:'+b.dataset.jury);
 });
 window.addEventListener('artdeleted',({detail})=>{
  library.remove(detail.id);state.items=state.items.filter(a=>a.id!==detail.id);save();shelf();
 });
 return {open,choose,chosen,sync,clue,get,archive:library.archive,viewed:library.remember,declined:id=>state.declined.includes(id)};
})();
