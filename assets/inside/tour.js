// Offer each cue once, when the visitor actually reaches its control.
(()=>{
 const tour=[
  ['ticket','.mv-tear:not([hidden])','撕下票根','Tear off the stub','轻点右侧票根，或按住向外拖。撕开后，自动进入选人区。','Tap the right end or drag it outwards. You’ll glide to the artists.'],
  ['company','#company-row','想和谁一起看？','Who’s coming with you?','横滑头像或展开全部。点头像邀请，再点取消。名额满了，先取消一位再换人。','Swipe the portraits or expand the row. Tap to invite or remove someone. If all seats are taken, free one first.'],
  ['start','#startVisit','准备出发','Ready to go?','选好同行者，点这里开始。想让系统帮你选，可以试试旁边的随机组合。','Tap here to begin with your guests, or use Surprise me for a new group.'],
  ['firstWork','#classical .follow-eye, #classical .leaf-intro [data-study="vermeer"]','第一幅画，从珍珠看起','Start with the pearl','点「近看」，镜头会带你靠近耳环。找找珍珠上最亮的白点，听同行者讲它为什么看起来是圆的。','Open the painting and follow the camera to the earring. Find its brightest fleck of white and hear how it makes the pearl look round.'],
  ['open','.follow-eye,.to-art .art-image','走近作品','Take a closer look','打开作品，同行者会依次带你看三处细节。','Open a work. Your companions will guide you through three details.'],
  ['decision','.jury-options','你是策展人','You’re the curator','选「展出」把《泉》收入你的展览。想试试别的摆法？盖章后点「去布置我的展览」。','Exhibit Fountain to collect it. Use the link below the stamp to arrange your show.'],
  ['theme','#motifs [data-tag="6"]','顺着一个词看展','Follow a thread','任选一个词展开关联词。点「返回」退一层，点带圆点的作品近看细节。','Pick a word to reveal related words. Go back one step or open a marked detail.'],
  ['color','.spectrum-chips','跟着颜色找作品','Follow a color','滑动色轮或点色块，再从这里选一种深浅。横滑下方作品可快速换画。','Spin the wheel or tap a color. Choose a shade here, then swipe through the matching works.'],
  ['table','#salon [data-topic] span','让他们聊起来','Start a conversation','点咖啡、信笺或手机，听听他们怎么说。打开线索匣，还能把作品细节拖给座上的艺术家。','Choose coffee, a letter or a phone to start a conversation. Open Clues to give a saved detail to a guest.'],
 ];
 const viewing=[
  ['detail','.showing .v-subject','跟着镜头看作品','Follow the guided tour','同行者讲完，镜头会自动移到下一处，最后回到全貌。点对话框里的暂停可以细看，也可以点上方的短线跳转。','The camera moves after each discussion and returns to the whole work at the end. Pause in the speech bubble or use the bars above to change stops.'],
  ['talk','.showing .foot-left','接着问下去','Join the discussion','打开对话，回看同行者的发言。点书签可以把喜欢的句子留在手记里。','Open the discussion to revisit comments. Bookmark a line to keep it in your journal.'],
  ['jury','.showing [data-jury]','留下这件作品','Keep this work','点这里选择展出，把作品和当前细节带到自己的展览。','Choose Exhibit to keep the work and this detail for your show.']
 ];
 const studio=[
  ['saveWork','.cv-jury .cv-buttons','收藏此刻的细节','Keep this detail','看过或收藏的作品都能带到会客厅。选择「展出」才会把它挂上展墙。','Use viewed or saved works as salon clues. Choose Exhibit to put this one on your wall.'],
  ['clue','.cv-strip','递出一条线索','Share a clue','把卡片拖到同行者头像上，或先点卡片再点头像。','Drag a card onto a guest, or tap a card and then a portrait.'],
  ['hang','.cv-exhibit:not(.hung) [data-hang]','安排展墙','Hang your show','拖动作品互换位置，或点选一件调整大小和高度。完成后点布展按钮。','Drag to swap works, or select one to adjust size and height. Install when ready.'],
  ['puzzle','.cv-tray','沿纹路拼合','Follow the seams','拖动碎片到图中，或先点碎片再点空位。留意断开的线条能否接上。','Drag a piece onto the image or tap a piece and its slot. Look for lines that continue across the cut.']
 ];
 const tip=document.createElement('div');
 tip.id='walk-tip';tip.hidden=true;tip.setAttribute('role','status');
 tip.innerHTML='<div class="lit"></div><article><strong></strong><p></p><footer><button type="button"></button><button type="button"></button></footer><svg viewBox="0 0 18 32" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 0V28" stroke-dasharray="4 3"/><path d="M2 21L9 29L16 21"/></svg></article>';
 const box=tip.querySelector('article'),lit=tip.firstChild,[skip,ok]=tip.querySelectorAll('button');
 let seen=read('walkTipsV2',{}),timer,current,step;
 let coverPrompt=null;
 function accept(){
  if(step){seen[step]=true;write('walkTipsV2',seen)}
 }
 function jump(key){
  if(drawer.open)drawer.close();
  if(inside.active)inside.leave(true);
  if(['wall','clues','play'].includes(key))return curator.open(key);
  if(key==='classical'){
   coverPrompt=null;
   delete seen.skip;
   for(const k of ['firstWork','detail','talk','jury'])delete seen[k];
   write('walkTipsV2',seen);
  }
  if(key==='journal')return journal();
  stopScroll();
  document.getElementById(key)?.scrollIntoView({behavior:'instant',block:'start'});
  wait();
 }
 function hide(){
  clearTimeout(timer);document.body.classList.remove('explaining-ticket');tip.hidden=true;current=null;step=null;
 }
 function wait(){
  hide();
  if(!seen.skip)timer=setTimeout(check,210);
 }
 function check(){
  if(scrollJob||inside.moving){timer=setTimeout(check,120);return}
  if(seen.skip||document.hidden||document.activeElement.matches('input,textarea,select'))return;
  const modal=document.querySelector('dialog[open]');
  if(modal&&modal.id!=='curator')return;
  const steps=modal?studio:document.querySelector('.visit-room.showing')?viewing:tour;
  for(const [id,selector,zh,en,z,e] of steps){
   if(seen[id])continue;
   if(id==='open'&&seen.firstWork)continue;
   if(id==='start'&&!seen.company)continue;
   for(const el of document.querySelectorAll(selector)){
    const r=el.getBoundingClientRect(),w=innerWidth,h=innerHeight;
    if(id==='open'&&coverPrompt&&coverPrompt!==el)continue;
    if(el.closest('.mv-observing'))continue;
    if(!r.width||!r.height||r.bottom<62||r.top>h-30||r.right<20||r.left>w-20)continue;
    if(el.checkVisibility&&!el.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;
    if(id==='firstWork'&&el.matches('.follow-eye')&&Number(getComputedStyle(el.parentElement).opacity)<.55)continue;
    const company=id==='company';
    const x=Math.max(10,r.left),y=Math.max(company?72:12,r.top),right=Math.min(w-10,r.right);
    let bottom=Math.min(h-12,r.bottom);
    if(company)bottom=Math.min(bottom,y+Math.min(260,h*.33));
    if(bottom-y<Math.min(company?70:140,r.height*.75)||right-x<Math.min(80,r.width*.65))continue;
    const cx=(x+right)/2,cy=(y+bottom)/2;
    const top=document.elementFromPoint(cx,cy);
    if(!company&&(!top||(!el.contains(top)&&!top.contains(el)&&!el.closest('.mv-flight'))))continue;
    (modal||document.body).append(tip);
    box.querySelector('strong').textContent=(company?'1 / 2　':id==='start'?'2 / 2　':'')+t(zh,en);
    box.querySelector('p').textContent=t(z,e);
    skip.textContent=t('跳过全部','Skip all');ok.textContent=id==='firstWork'?t('打开画作 →','Open painting →'):company?t('下一步 →','Next →'):t('知道了','Got it');
    tip.hidden=false;
    const bh=box.offsetHeight,bw=box.offsetWidth;
    if(company&&y<bh+54&&h-bottom<bh+54){
      bottom=h-bh-54;
      if(bottom<y+48){tip.hidden=true;continue}
    }
    const below=h-bottom>y;
    if((below?h-bottom:y)<bh+54){tip.hidden=true;continue}
    const left=Math.max(16,Math.min(w-bw-16,cx-bw/2));
    box.classList.toggle('below',below);
    box.style.setProperty('--tail',Math.max(12,Math.min(bw-12,cx-left))+'px');
    box.style.left=left+'px';box.style.top=(below?bottom+42:y-42-bh)+'px';
    Object.assign(lit.style,{left:x-6+'px',top:y-6+'px',width:right-x+12+'px',height:bottom-y+12+'px'});
    document.body.classList.toggle('explaining-ticket',id==='ticket');
    if(id==='open'||id==='firstWork')coverPrompt=el;
    current=el;step=id;return;
   }
  }
 }
 tip.onclick=e=>{
  e.stopPropagation();
  if(e.target===skip){seen.skip=true;write('walkTipsV2',seen);hide()}
  else if(e.target===ok){
   accept();
   if(step==='firstWork'){
    const target=current;
    hide();target.click();return;
   }
   if(step==='company')document.querySelector('#startVisit').scrollIntoView({block:'nearest',behavior:'instant'});
   wait();
  }
 };
 document.addEventListener('click',e=>{
  if(tip.contains(e.target))return;
  if(current?.contains(e.target))accept();
  if(e.target.closest('#classical [data-study="vermeer"]')){
   seen.firstWork=true;write('walkTipsV2',seen);
  }
  if(e.target.closest('[data-tour-guide]')){hide();guide();return}
  if(e.target.closest('[data-replay-tour]')){
   coverPrompt=null;seen={};write('walkTipsV2',seen);jump('artists');return;
  }
  const stop=e.target.closest('[data-tour-stop]');
  if(stop){
   if(stop.dataset.tourStop==='artists'){
    delete seen.skip;delete seen.company;delete seen.start;write('walkTipsV2',seen);
   }
   jump(stop.dataset.tourStop);return;
  }
  wait();
 },true);
 document.addEventListener('pointerdown',e=>{
  if(step==='detail'&&e.target.closest('.look')){accept();hide()}
 },true);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&current){e.stopPropagation();e.preventDefault();accept();hide()}
 },true);
 document.addEventListener('scroll',wait,{capture:true,passive:true});
 window.addEventListener('resize',wait);
 document.addEventListener('close',wait,true);
 // A drag may remove the ticket without firing a click.
 new MutationObserver(()=>{if(current&&!current.isConnected)wait()}).observe(document.querySelector('.mv-folio')||document.body,{childList:true});
 const context=new MutationObserver(records=>{
  if(records.some(r=>r.attributeName==='open'||r.oldValue?.split(' ').includes('in-gallery')!==document.documentElement.classList.contains('in-gallery')))wait();
 });
 context.observe(document.documentElement,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
 document.querySelectorAll('dialog').forEach(d=>context.observe(d,{attributes:true,attributeFilter:['open']}));
 // The roster may be laid out after navigation or a font load.
 new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)&&!current)wait();
 },{threshold:[0,.25,.5]}).observe(document.querySelector('#artists'));
 if(new URLSearchParams(location.search).get('tour')==='1'){
  seen={};write('walkTipsV2',seen);
  workshelf.catalog().then(()=>requestAnimationFrame(()=>jump('artists')));
 }else wait();
})();
