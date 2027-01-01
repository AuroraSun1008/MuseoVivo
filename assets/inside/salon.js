// The salon performs the same thread that is saved to the journal. There is
// only one transcript, even when a group of replies arrives in a single call.
const salonRoom=(()=>{
 'use strict';
 const root=document.getElementById('salon');
 const find=s=>root.querySelector(s);
 let thread,opening,round=-1,cursor=-1,timer=0,paused=false,dismissed=false;
 const paths={
  people:'M15 20v-2a6 6 0 0 0-12 0v2 M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 0 0 7 M16 4a3.5 3.5 0 0 1 0 6.5 M17 13q5 1 5 7',
  clues:'M5 5h16v14H5z M2 8v14h16 M5 16l5-6 5 5 2-2 4 4 M17 8h.1',
  pause:'M8 5v14M16 5v14',play:'M7 4v16l12-8Z',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
  replay:'M3 5v6h6M3 11a9 9 0 1 1 1 6',
  frame:'M3 4h18v16H3z M7 8h10v8H7z'
 };
 const glyph=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
 const control=(name,label,k=name)=>`<button type="button" data-turn="${name}" title="${label}" aria-label="${label}">${glyph(k)}</button>`;
 function history(log){
  return `<dialog id="salon-history" aria-labelledby="salon-log-title">
    <header><h3 id="salon-log-title">${t('对话记录','Conversation history')}</h3>
    ${saveBtn('salon')}<button data-salon="return" aria-label="${t('回到会客厅','Back to the salon')}">${icon('cross')}</button></header>
    ${log}
    <footer><button id="clearChat">${t('另起话题','New conversation')}</button>
    ${goBtn('lobby',t('回到序厅','Back to lobby')+icon('up'))}</footer>
  </dialog>`;
 }
 function render(){
  stop();
  root.setAttribute('aria-label',t('会客厅','The salon'));
  root.innerHTML=`<div class="salon-interior" data-chat="salon">
   <div class="salon-scenery" aria-hidden="true"><i></i><i></i></div>
   <div class="salon-heading">
    <h2>${t('会客厅','The Salon')}</h2>
    <p>${t('点点桌上的物件，听听大家怎么说。','Choose an object on the table to start a conversation.')}</p>
   </div>
   <div id="tableGuests"></div>
   <div class="salon-speech" hidden>
    <div class="salon-question"></div>
    <div class="salon-slip">
     <div class="salon-by"><b></b><span class="salon-quote"></span>
       ${control('prev',t('上一句','Previous remark'))}
       <small></small>
       ${control('next',t('下一句','Next remark'))}
       ${control('pause',t('暂停','Pause'))}
       <button type="button" data-salon="dismiss" aria-label="${t('收起发言','Hide speech')}">${icon('cross')}</button>
     </div>
     <div class="salon-line" aria-live="polite"><p class="salon-words"></p></div>
    </div>
   </div>
   <div class="salon-props">
    ${topicData.map((d,i)=>`<button type="button" data-topic="${i}" aria-label="${l(d.label)} · ${l(d.q)}">
      <i aria-hidden="true"></i><span>${icon('star')}${l(d.label)}</span>
     </button>`).join('')}
   </div>
   <div class="salon-study" hidden></div>
   <div id="salon-clues" hidden></div>
   <div class="salon-tools">
     <button type="button" data-salon="clues" aria-expanded="false" aria-controls="salon-clues">${glyph('clues')}${t('线索匣','Clues')}<small></small></button>
     <button data-change="table">${glyph('people')}${t('换人','Change guests')}</button>
     ${conversation('salon')}
     <button type="button" data-salon="history" aria-haspopup="dialog">${icon('book')}${t('对话记录','History')}</button>
     <button data-studio="wall">${glyph('frame')}${t('我的展览','My show')}</button>
   </div>
  </div>`;
  const log=find('#salon-history');
  log.onclose=schedule;
  log.onclick=e=>{
   if(e.target.closest('[data-salon="return"],#clearChat,[data-go]'))log.close();
   if(e.target!==log)return;
   const r=log.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)log.close();
  };
  const prompt=find('.salon-heading p'),intro=prompt.textContent;
  for(const btn of root.querySelectorAll('[data-topic]')){
   btn.onpointerenter=e=>{if(e.pointerType==='mouse')prompt.textContent=l(topicData[+btn.dataset.topic].q)};
   btn.onfocus=()=>{if(btn.matches(':focus-visible'))prompt.textContent=l(topicData[+btn.dataset.topic].q)};
   btn.onpointerleave=btn.onblur=()=>{prompt.textContent=intro};
  }
 }
 function seat(){
  const cast=find('#tableGuests');
  cast.dataset.count=groups.table.length;
  cast.classList.toggle('pour',served);
  cast.innerHTML=groups.table.map((id,i)=>`<button data-profile="${id}" class="salon-guest" style="--order:${i}" aria-label="${l(PEOPLE[id].full)}" title="${l(PEOPLE[id].full)}">
   <span class="salon-chair">${paintedGuest(id)}</span><span class="salon-name">${l(PEOPLE[id].name)}</span>
   <span class="served" aria-hidden="true"></span></button>`).join('');
 }
 function clueCount(count){
  const n=find('[data-salon="clues"] small');
  if(n)n.textContent=count||'';
  if(thread&&find('.salon-study [data-clue]'))table();
 }
 function clues(show){
  find('#salon-clues').hidden=!show;
  find('[data-salon="clues"]').setAttribute('aria-expanded',String(show));
  table();
  root.dispatchEvent(new Event('close-clues'));
  schedule();
 }
 // Lay two prints on the table, rather than squeezing an image into the speech.
 function table(){
  const surface=find('.salon-study'),line=thread?.lines[cursor];
  const open=!find('#salon-clues').hidden;
  const id=!dismissed&&!thread?.busy&&line?.clueId;
  const work=id&&curator.get(id),item=work?.image&&curator.clue(id);
  find('.salon-props').hidden=open||!!item;
  surface.hidden=open||!item;
  if(!item){surface.replaceChildren();return}
  if(surface.querySelector('[data-clue]')?.dataset.clue===id)return;
  const name=t(work.titleZh||work.title,work.title);
  surface.innerHTML=`<button type="button" data-clue="${esc(id)}" aria-pressed="false" aria-label="${esc(name)}">
   <img class="salon-print" draggable="false" alt="">
   <span class="salon-detail"><img draggable="false" alt=""></span></button>
   <div><b>${esc(item.label?l(item.label):name)}</b>
    <p>${t('拖给另一位艺术家，听听不同的看法。','Pass the prints to another guest for a second look.')}</p>
    <button data-salon="dismiss">${t('收起作品','Put away')}${icon('cross')}</button></div>`;
  const [whole,detail]=surface.querySelectorAll('img');
  whole.src=work.thumb||work.image;detail.src=work.image||work.thumb;
  // With object-fit:cover, an object-position of x%,y% places that source
  // point at the same proportion of the box. Bring it to the centre.
  const x=item.x??50,y=item.cy??50;
  detail.style.objectPosition=detail.style.transformOrigin=x+'% '+y+'%';
  detail.style.translate=(50-x)+'% '+(50-y)+'%';
 }
 function anchor(){
  const bubble=find('.salon-speech'),actor=find('.salon-guest.speaking');
  if(!bubble||bubble.hidden||!actor)return;
  const bounds=root.getBoundingClientRect(),r=actor.getBoundingClientRect();
  const center=r.left+r.width/2-bounds.left,w=bubble.offsetWidth;
  const left=Math.max(12,Math.min(center-w/2,bounds.width-w-12));
  bubble.style.left=left+'px';
  bubble.style.setProperty('--tail',(center-left)+'px');
 }
 const first=()=>round+1;
 function stop(){clearTimeout(timer);timer=0}
 function canAdvance(){
  if(dismissed||paused||!thread||thread.busy||cursor<first()||cursor>=thread.lines.length-1||
     document.hidden||document.querySelector('dialog[open],#walk-tip:not([hidden])')||!find('#salon-clues')?.hidden)return false;
  const r=root.getBoundingClientRect();
  return r.height>0&&Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>=.35*Math.min(innerHeight,r.height);
 }
 function schedule(){
  if(!canAdvance())return stop();
  // Repeated layout or onboarding notifications must not restart the reading time.
  if(timer)return;
  const line=thread.lines[cursor];
  const duration=Math.min(36000,Math.max(4700,line.text.length*(lang?64:183)+900));
  timer=setTimeout(()=>{timer=0;if(canAdvance()){cursor++;show()}},duration);
 }
 function show(){
  stop();
  const lines=thread.lines,line=lines[cursor],busy=thread.busy;
  const actor=busy||line?.speaker,open=!!actor&&!dismissed;
  markSpeaker('salon',open?actor:null);
  const panel=find('.salon-speech');
  panel.hidden=!open;
  find('.salon-heading').hidden=open;
  table();
  if(!open)return;
  const question=find('.salon-question');
  question.textContent=line?.clueId?t('从你递来的线索说起','A detail you shared'):lines[round]?.text||'';
  question.hidden=!question.textContent;
  find('.salon-by b').textContent=l(PEOPLE[actor].name);
  const words=find('.salon-words');
  words.textContent=busy?t('正在想…','Thinking…'):line.text;
  if(!busy)words.insertAdjacentHTML('beforeend',looking.inline(line,'salon'));
  find('.salon-line').scrollTop=0;
  const quote=find('.salon-quote');
  quote.innerHTML=busy?'':sentenceButton(cursor);
  if(!busy)window.quoteJournal?.mark(quote.firstChild,'salon',line);
  const count=lines.length-first(),last=cursor===lines.length-1;
  find('.salon-by small').textContent=(cursor-round)+' / '+count;
  for(const el of root.querySelectorAll('.salon-by small,[data-turn]'))el.hidden=!!busy||count<2;
  find('[data-turn=prev]').disabled=cursor<=first();
  const next=find('[data-turn=next]');
  next.title=next.ariaLabel=last?t('重播本轮','Replay exchange'):t('下一句','Next remark');
  next.innerHTML=glyph(last?'replay':'next');
  const pause=find('[data-turn=pause]');
  pause.hidden=last||!!busy||count<2;
  pause.title=pause.ariaLabel=paused?t('继续','Resume'):t('暂停','Pause');
  pause.innerHTML=glyph(paused?'play':'pause');
  anchor();
  if(!motion.matches)panel.animate([{opacity:.32,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:270});
  schedule();
 }
 function update(th){
  // A saved clue is a separate turn even when no visitor message preceded it.
  const last=th.lines.at(-1);
  const start=last?.clueId?th.lines.length-2:th.lines.findLastIndex(row=>row.speaker==='user');
  if(thread!==th||round!==start||opening!==th.lines[start+1]){
   if(find('.salon-study [aria-pressed="true"]'))root.dispatchEvent(new Event('close-clues'));
   thread=th;round=start;cursor=first();opening=th.lines[cursor];paused=dismissed=false;
  }
  show();
  for(const b of root.querySelectorAll('[data-topic]'))b.disabled=!!th.busy;
  if(th.error&&!th.busy&&!th.lines.length)find('.notice').textContent=th.error;
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const k=b.dataset.salon,turn=b.dataset.turn;
  if(k==='history'){
   const log=find('#salon-history');log.showModal();
   const list=find('.transcript');list.scrollTop=list.scrollHeight;stop();
  }else if(k==='dismiss'){
   root.dispatchEvent(new Event('close-clues'));
   dismissed=true;show();
  }
  else if(k==='clues')clues(find('#salon-clues').hidden);
  else if(turn){
   if(turn==='pause')paused=!paused;
   if(turn==='prev'){paused=true;cursor=Math.max(first(),cursor-1)}
   if(turn==='next'){
    if(cursor===thread.lines.length-1){cursor=first();paused=false}
    else cursor++;
   }
   show();
  }
 });
 root.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;
  if(!find('#salon-clues').hidden){clues(false);find('[data-salon="clues"]').focus()}
  else {dismissed=true;show()}
 });
 new IntersectionObserver(schedule,{threshold:[0,.35,.75]}).observe(root);
 window.addEventListener('resize',()=>{anchor();schedule()});
 document.addEventListener('visibilitychange',schedule);
 document.addEventListener('close',schedule,true);
 document.addEventListener('DOMContentLoaded',()=>{
  const observer=new MutationObserver(schedule);
  for(const el of document.querySelectorAll('dialog,#walk-tip'))observer.observe(el,{attributes:true,attributeFilter:['open','hidden']});
 });
 return {render,seat,history,update,clueCount,closeClues:()=>clues(false)};
})();
