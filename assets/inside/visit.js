// Flat work viewer. The stage never occupies space on the tour page.
const inside=(()=>{
'use strict';
let work='vangogh',on=false,view=null,step=0,mode='detail';
let W=0,H=0,artW=0,artH=0,frame=0,ignoreUntil=0,origin=null,swapping=false;
let cam={p:1,x:0,y:0};
let lastWheel=0,total=0,tapTimer=0;
const pointers=new Map(),screens=new Map();
const blocked=()=>!!document.querySelector('dialog[open]');
let queue=[],index=0,lastMessage='',timer=0,listen=true,paused=false,waiting=false,seenKey='',hasStarted=false;
let playback=0,interrupted=false,settleAt=0;
const $v=s=>view?.querySelector(s);
const within=(x,a,b)=>Math.min(b,Math.max(a,x));

const glyphs={
 back:'M14 5l-7 7 7 7M7 12h14', arrow:'M5 12h15m-6-6 6 6-6 6',
 prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
 eye:'M2 12C6 3 18 3 22 12C18 21 6 21 2 12Z M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 play:'M8 5l11 7-11 7Z',pause:'M8 5v14m8-14v14',
 ask:'M3 4h18v13H10l-5 4v-4H3Z M7 9h10M7 12h6',
 voice:'M3 9h4l5-4v14l-5-4H3Z M15.5 8a6 6 0 0 1 0 8 M18.5 5a10 10 0 0 1 0 14',
 close:'M6 6l12 12M18 6 6 18',fit:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5 M8 9h8v6H8Z',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',return:'M3 10l4-5m-4 5 5 3M3 10a9 9 0 1 1 1 7',

};
const g=k=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${glyphs[k]}"/></svg>`;
const btn=(act,label,body,cls='')=>`<button class="${cls}" data-view="${act}" aria-label="${label}" title="${label}">${body}</button>`;

const text=a=>esc(Array.isArray(a)?l(a):a||'');
const desc=a=>[text(a.full),text(a.date)].filter(Boolean).join(' · ');
const pins=(id,spots)=>spots.map((s,n)=>`<button class="pin" data-detail="${esc(id)}" data-n="${n}" aria-pressed="${point[id]===n}" aria-label="${text(s.label)}"><span>${text(s.label)}</span></button>`).join('');
const tabs=(id,spots)=>spots.map((s,n)=>`<button data-detail="${esc(id)}" data-n="${n}" aria-pressed="${point[id]===n}">${n===3?t('你选的点','Your spot'):text(s.label)}</button>`).join('');
function room(id){
 const a=ART[id],title=text(a.title),spot=a.spots[point[id]]||a.spots[0];
 return `<article class="visit-room" id="work-${esc(id)}" inert>
   <div class="look" tabindex="-1" role="region" aria-label="${title}">
     <div class="picture"></div>
     <div class="marks">${pins(id,a.spots)}</div>
   </div>
   <div class="studio-ui">
    <div class="v-title">${btn('exit',t('返回漫游','Back to tour'),g('back'),'glass')}
     <div><h2>${title}</h2><div>${desc(a)}</div></div>
    </div>
    <div class="v-subject">
     ${btn('back',t('上一个视角','Previous view'),g('prev'))}
     <div><span class="view-name"></span><div class="tick-bar"></div></div>
     ${btn('forward',t('下一个视角','Next view'),g('next'))}
    </div>
    <div class="v-tools">
     ${btn('plus',t('放大','Zoom in'),g('plus'))}
     ${btn('minus',t('缩小','Zoom out'),g('minus'))}
     <button data-jury="${esc(id)}" aria-pressed="false" aria-label="${t('收藏并选展','Save for my show')}" title="${t('收藏并选展','Save for my show')}"><span class="cv-add">${t('收藏','Save')}</span></button>
     ${btn('fit',t('完整原作','Whole work'),g('fit'))}
    </div>
    <div class="looking-tools" hidden></div>
    <div class="v-guide">
     <div class="voices"></div>
     <div class="bubble" hidden>
      <div class="bubble-top"><b class="who"></b>
       ${btn('voice',t('朗读讲解','Read aloud'),g('voice'))}
       ${btn('pause',t('暂停','Pause'),g('pause'))}
       <span class="turn-count"></span>
       ${btn('earlier',t('回看上一句','Previous comment'),g('prev'))}
       ${btn('more',t('下一句','Next comment'),g('next'))}
      </div>
      <p aria-live="polite" class="spoken"></p>
      <div class="voice-status" hidden>
       <span class="voice-stage" role="status"></span>
       <span class="voice-percent" aria-hidden="true"></span>
       <div class="voice-track" role="progressbar" aria-valuemin="0" aria-valuemax="100"></div>
      </div>
      <div class="reply-meta"><button data-view="explain" class="explain">${staticGallery?t('查看解读','Read notes'):t('讲简单点','Simpler')}</button><button class="explain deeper" data-view="deeper" hidden>${t("深入看","Go deeper")}</button>${sentenceButton()}<span class="reply-engine"></span><button class="explain critique" data-view="critique" hidden>${t('AI 连讲','AI tour')}</button></div>
      <div class="tail"></div>
     </div>
    </div>
    <div class="foot-left">
     ${btn('chat',staticGallery?t('看对话','Read the discussion'):t('发问或看对话','Ask or read the discussion'),g('ask')+`<span>${staticGallery?t('导览','Guide'):t('聊一聊','Talk to them')}</span>`,'glass ask-them')}
     ${btn('moreInfo',t('作品导赏','Art guide'),t('作品导赏','Art guide'),'glass museum-open')}
    </div>
    <div class="foot-right">
     ${btn('prev',t('上一件','Previous work'),g('prev'),'glass')}
     ${btn('next',t('下一件','Next work'),`<span>${t('下一件','Next work')}</span>`+g('arrow'),'glass next-work')}
    </div>
    <div class="view-nudge"></div>
   </div>
   ${btn('clean',t('隐藏或显示讲解','Hide or show guides'),g('eye'),'glass hide-ui')}
   ${btn('replay',t('重播导赏','Replay tour'),g('return')+t('重播导赏','Replay tour'),'glass replay-tour')}
   <div class="panel-shade" hidden data-view="dismiss"></div>
   <aside class="study paper" hidden aria-label="${t('作品对谈','Conversation')}">
    <div class="study-title"><h2>${t('作品对谈','In conversation')}</h2>${saveBtn(id)}${btn('dismiss',t('关闭','Close'),g('close'),'round')}</div>
    <div class="details">${tabs(id,a.spots)}</div>
    <p class="question">${text(spot.question)}</p>
    ${conversation(id)}
    <div class="bottom-line"><button class="sub-btn" data-change="walk">${t('更换同行者','Change guests')}</button>
     ${btn('dismiss',t('回到作品','Return to the work'),t('回到作品','Back to the work')+g('arrow'),'text-btn')}</div>

   </aside>
  </article>`;
}
function dims(){
 W=view.clientWidth;H=view.clientHeight;
 const img=$v('[data-flat-art]'),ratio=img?.naturalWidth/img?.naturalHeight||ART[work].ratio||1;
 // Base dimensions are in CSS pixels. One uniform scale preserves the original.
 artH=Math.min(H,W/ratio);artW=artH*ratio;
 if(img)img.style.width=artW+'px';
}
const fillScale=()=>Math.max(W/artW,H/artH);
const fit=()=>({p:Math.min(.94,Math.max(32,H-148)/artH),x:0,y:0});
const maxScale=()=>Math.max(6,Math.min(16,fillScale()*4));
function flat(p,x,y){
 const mx=Math.max(0,(artW*p-W)/2),my=Math.max(0,(artH*p-H)/2);
 // If a tapped detail was right on a frame edge, allow that initial
 // margin while dragging. Never jump to the frame on the first drag.
 const v=mode==='detail'?ART[work].spots[step].y/100:.5;
 const above=v<.1?Math.max(0,Math.min(H*.17,120)-v*artH*p):0;
 const below=v>.8?Math.max(0,H*.595-(1-v)*artH*p):0;
 return {p,x:within(x,-mx,mx),y:within(y,-my-below,my+above)};
}
function focusOn(n){
 const s=ART[work].spots[n],u=s.x/100,v=s.y/100;
 // A tighter crop near the lower edge keeps the chosen detail above
 // the speakers while the real painting still fills the screen.
 if(ART[work].objectKind){
   // Keep the profile and some of its support visible, even on a narrow phone.
   const p=Math.min(maxScale(),Math.max(1.48,Math.min(2.25,fillScale()*1.16)));
   return {p,x:within((.5-u)*artW*p,-artW*p*.43,artW*p*.43),
    y:(.5-v)*artH*p-H*.19};
 }
 const edge=Math.max(.595/Math.max(.01,1-v),.16/Math.max(.01,v));
 const p=Math.min(maxScale(),Math.max(fillScale()*(n===0?1.20:1.45),Math.min(3.4,edge)*H/artH));
 const targetY=H*(W<=680 ? .315 : .355);
 const c=flat(p,(.5-u)*artW*p,(.5-v)*artH*p+targetY-H/2);
 // A detail by the lower frame still needs to clear the speech balloon.
 const sy=H/2+c.y+(v-.5)*artH*p;
 c.y+=within(sy,Math.min(H*.16,120),H*.405)-sy;
 return c;
}
function put(c){
 if(!view)return;
 cam=c;
 const image=$v('[data-flat-art]');
 if(!image)return;
 image.style.transform=`translate(-50%,-50%) translate(${c.x}px,${c.y}px) scale(${c.p})`;
 const w=artW*c.p,h=artH*c.p;
 $v('.marks').hidden=mode!=='detail';
 $v('.marks').querySelectorAll('.pin').forEach((el,i)=>{
  const s=ART[work].spots[i];
  const x=W/2+c.x+(s.x/100-.5)*w,y=H/2+c.y+(s.y/100-.5)*h;
  el.hidden=x<12||x>W-12||y<(W<931?104:65)||y>H-65;
  el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
 });
}
function stop(){cancelAnimationFrame(frame);frame=0}
function glide(to,ms=690,delay=0){
 stop();
 if(motion.matches||!ms){put(to);return}
 const from=cam,start=performance.now()+delay;
 function run(now){
  if(!on)return;
  const k=within((now-start)/ms,0,1),t=k*k*(3-2*k);
  const c={};for(const a of ['p','x','y'])c[a]=from[a]+(to[a]-from[a])*t;
  put(c);
  if(k<1)frame=requestAnimationFrame(run);else frame=0;
 }
 frame=requestAnimationFrame(run);
}
function build(){
 view=document.getElementById('work-'+work);
 // Reopening a work resets the route, but explicit detail links keep their spot.
 const spots=ART[work].spots;
 $v('.marks').innerHTML=pins(work,spots);
 $v('.details').innerHTML=tabs(work,spots);
 $v('.question').textContent=l(spots[step].question);
 const img=new Image();
 img.setAttribute('data-flat-art',work);img.alt=l(ART[work].title);
 img.draggable=false;img.src=workSrc(work);
 $v('.picture').replaceChildren(img);
 view.inert=false;view.classList.add('showing');
 view.classList.toggle('quiet',mode==='whole');
 curator.sync();dims();cast();indicator();$v('.look').focus({preventScroll:true});
 const current=view;
 img.onload=()=>{
   if(!on||view!==current||img!==$v('.picture img'))return;
   if(!getThread(work).guideBusy?.[lang])displayChat(work);
   if(Math.abs(img.naturalWidth/img.naturalHeight-artW/artH)>.0001){
     stop();dims();put(mode==='whole'?fit():focusOn(step));
   }
 };
 img.onerror=()=>{if(on&&view===current)hint(t('无法显示这张图片','Unable to display this image'))};
}
function cast(){
 if(!on||!view||!view.isConnected)return;
 const selected=party(work);
 $v('.voices').style.setProperty('--guest-count',selected.length);
 $v('.voices').innerHTML=selected.map((s,i)=>`<button class="standing" data-actor="${s}" title="${l(PEOPLE[s].full)}" aria-label="${l(PEOPLE[s].full)}">${paintedGuest(s)}<span class="nameplate">${l(PEOPLE[s].name)}</span></button>`).join('');
 positionTail();
}
function positionTail(){
 const bubble=$v('.bubble'),actor=$v('.standing.talking');
 if(!bubble||bubble.hidden||!actor)return;
 const target=actor.offsetLeft+actor.offsetWidth/2;
 const left=within(target-bubble.offsetWidth/2,12,Math.max(12,W-bubble.offsetWidth-12));
 bubble.style.left=left+'px';bubble.style.setProperty('--tail',within(target-left,22,bubble.offsetWidth-22)+'px');
}

// The last slot is reused for each tap. Resolve the caption from the thread
// at these coordinates, then snapshot it for the journal before the next tap.
function spotInfo(id){
 const slot=point[id],spot=ART[id]?.spots?.[slot];
 if(!spot)return {spot:'',detail:['','']};
 if(slot!==3&&!vision.personal(id))return {spot:String(slot),detail:spot.label.slice()};
 const thread=getThread(id);
 const heading=value=>typeof value==='string'?value.trim():'';
 const title=lng=>heading(thread.guides?.[lng]?.[0]?.caption||thread.lines.find(row=>row.caption)?.caption);
 const opening=thread.lines.length?heading(thread.opening?.[0]?.caption):'';
 const fallback=opening||title(lang);
 return {
   spot:slot===3?'3/'+spot.x+'/'+spot.y:String(slot),
   detail:[opening||title(0)||fallback||spot.label[0],opening||title(1)||fallback||spot.label[1]]
 };
}
function indicator(){
 if(!view)return;
 const spots=ART[work].spots;
 $v('.view-name').textContent=mode==='whole'?t('原作全貌','Whole work'):l(spotInfo(work).detail);
 $v('.tick-bar').innerHTML=spots.map((s,i)=>`<button data-step="${i}" aria-label="${text(s.label)}" title="${text(s.label)}" aria-pressed="${step===i&&mode==='detail'}"></button>`).join('');
 $v('[data-view="fit"]').setAttribute('aria-pressed',String(mode==='whole'));
 view.classList.toggle('entire',mode==='whole');
}
let tipTimer;
function hint(msg){
 clearTimeout(tipTimer);
 const tip=$v('.view-nudge');tip.textContent=msg;tip.classList.add('visible');
 tipTimer=setTimeout(()=>tip.classList.remove('visible'),3300);
}
function stopReading(){
 playback++;
 clearTimeout(timer);
 readAloud.cancel();
}
function covered(){
 return document.hidden||blocked()||!!document.querySelector('#walk-tip:not([hidden])');
}
// Keep a single clock for the voices and camera. A stale audio completion
// must never move a newly selected work or an open transcript.
function voiceStatus(state, progress){
 const note=$v('.voice-status');
 if(!note)return;
 const stage=note.querySelector('.voice-stage'),track=note.querySelector('.voice-track');
 const percent=state==='download' && progress?.total>0
  ? Math.min(100,Math.floor(progress.loaded/progress.total*100)) : null;
 const label=!state?'':state==='download'?t('正在下载配音模型','Downloading voice model'):
  state==='init'?t('正在载入配音模型','Loading voice model'):
  state==='synth'?t('正在生成语音','Generating speech'):
  state==='clip'?t('正在加载录音','Loading recording'):t('正在准备配音','Preparing narration');
 // Announce phase changes only. The progress bar exposes the exact percentage.
 if(stage.textContent!==label){
  stage.textContent=label;
  track.setAttribute('aria-label',label);
 }
 note.querySelector('.voice-percent').textContent=percent===null?'':percent+'%';
 if(percent===null){
  track.removeAttribute('aria-valuenow');
  track.style.removeProperty('--download');
 }else{
  track.setAttribute('aria-valuenow',percent);
  track.style.setProperty('--download',percent+'%');
 }
 const hide=!state;
 if(note.hidden!==hide){
  note.hidden=hide;
  positionTail();
 }
}
function scheduleRead(){
 view?.querySelectorAll('.considering').forEach(el=>el.classList.remove('considering'));
 stopReading();
 if(!on||!view||covered()||paused||mode!=='detail'||view.classList.contains('quiet')||!$v('.study').hidden)return;
 const message=queue[index],token=playback;
 if(!message)return;
 const valid=()=>playback===token&&on&&!paused&&!covered();
 function advance(){
  if(!valid())return;
  if(index+1<queue.length){
    const actor=$v('[data-actor="'+queue[index+1].speaker+'"]');
    actor?.classList.add('considering');
    timer=setTimeout(()=>{
     if(!valid())return;
     actor?.classList.remove('considering');index++;showMessage();
    },460);
    return;
  }
  const th=getThread(work);
  if(th.guideBusy?.[lang]||th.busy){waiting=true;return}
  // A visitor's own question or inspection is a detour, not a tour stop.
  if(step===3||th.lines.length){
   paused=true;syncPlay();return;
  }
  const count=Math.min(3,ART[work].spots.length);
  if(step+1<count)select(step+1,false,true);
  else {
   whole();
   view.classList.add('tour-finished');
  }
 }
 function play(){
  if(!valid())return;
  const image=$v('[data-flat-art]');
  if(!image.complete){timer=setTimeout(play,250);return}
  if(!image.naturalWidth){pauseForInspection();return}
  const duration=within(message.text.length*(lang?66:176),4100,36000);
  if(!listen){timer=setTimeout(advance,duration);return}
  // The reader handles model loading, cancellation and the playback deadline.
  // Keep the visitor's listening preference even if one line fails.
  readAloud.speak(message.text,lang,error=>{
   if(!valid())return;
   if(error)hint(t('这句暂用字幕，下一句会继续朗读。','Captions for this line. Narration will resume.'));
   timer=setTimeout(advance,error?duration:680);
  },message.speaker,voiceStatus);
 }
 timer=setTimeout(play,Math.max(0,settleAt-performance.now()));
}
function checkCover(){
 if(!on)return;
 const now=covered();
 if(now===interrupted)return;
 interrupted=now;
 if(now)stopReading();else scheduleRead();
}
document.addEventListener('visibilitychange',checkCover);
document.addEventListener('DOMContentLoaded',()=>{
 const observer=new MutationObserver(checkCover);
 for(const el of document.querySelectorAll('dialog,#walk-tip')){
  observer.observe(el,{attributes:true,attributeFilter:['open','hidden']});
 }
});
function pauseForInspection(){
 if(paused||mode!=='detail')return;
 paused=true;stopReading();syncPlay();
}
function syncPlay(){
 $v('[data-view=voice]').setAttribute('aria-pressed',String(listen));
 const b=$v('[data-view=pause]');b.innerHTML=g(paused?'play':'pause');
 b.title=b.ariaLabel=paused?t('继续导赏','Resume tour'):t('暂停导赏','Pause tour');
 const voice=$v('[data-view=voice]');
 voice.title=voice.ariaLabel=listen?t('关闭朗读，保留字幕','Switch to captions'):t('朗读讲解','Read aloud');
}
function showMessage(){
 if(!view||!on)return;
 const th=getThread(work),msg=queue[index];
 if(mode==='detail'&&(step===3||vision.personal(work)))$v('.view-name').textContent=l(spotInfo(work).detail);
 let speaker=msg?.speaker||th.guideBusy?.[lang]||th.busy||party(work)[0];
 const personal=vision.personal(work)&&vision.configured;
 const invite=personal&&!msg&&!th.lines.length&&!th.guideBusy?.[lang]&&!th.busy;
 $v('.explain').hidden=!msg&&!invite;
 if(personal)$v('.explain').textContent=invite?t('本地导赏','Local guide'):t('讲简单点','Simpler');
 $v('.deeper').hidden=!msg||staticGallery;
 const offer=invite||!!(msg&&(personal||(publicGuide||artistDialogue.pearlPair(work,step,party(work)))&&vision.permitted(work))&&!th.lines.length&&!th.guides?.[lang]);
 const ai=$v('.critique');
 ai.hidden=!offer;
 if(offer)ai.textContent=personal?t('AI 看作品','Ask AI'):step<2?t('AI 连讲','AI tour'):t('AI 带看','AI guide');
 $v('.reply-engine').hidden=offer;
 $v('.save-line').hidden=!msg;
 if(msg)window.quoteJournal?.mark($v('.save-line'),work,msg);
 const text=invite?(th.error||t('点「AI 看作品」，听同行者一起讨论这个细节。也可以打开「聊一聊」，直接问你关心的问题。','Choose Ask AI to hear your guests discuss this detail, or open Talk to them to ask your own question.')):msg?.text||t('正在看这处细节…','Taking a closer look…');
 const bubble=$v('.bubble');bubble.hidden=false;
 $v('.who').textContent=invite?t('你的作品','Your artwork'):l(PEOPLE[speaker].name);
 $v('.spoken').textContent=text;$v('.spoken').scrollTop=0;
 const turns=th.guideBusy?.[lang]?Math.max(queue.length,party(work).length):Math.max(queue.length,1);
 $v('.turn-count').textContent=msg?(index+1)+' / '+turns:'';
 $v('[data-view=earlier]').hidden=queue.length<2;
 $v('[data-view=earlier]').disabled=index===0;
 $v('[data-view=more]').hidden=queue.length<2;
 const replay=index===queue.length-1;
 const nextButton=$v('[data-view=more]');
 nextButton.title=nextButton.ariaLabel=replay?t('重播讨论','Replay discussion'):t('下一句','Next comment');
 nextButton.innerHTML=replay?'↻':g('next');
 $v('.reply-engine').textContent=!msg?'':msg.provider==='openai'?'OpenAI':msg.provider==='local'?t('本机 AI','Local AI'):t('预写','Written');
 $v('.voices').querySelectorAll('.standing').forEach(el=>el.classList.toggle('talking',el.dataset.actor===speaker));
 syncPlay();positionTail();
 const key=seenKey+'/'+index+speaker+text;
 if(lastMessage!==key||waiting&&!th.guideBusy?.[lang]&&!th.busy){
  waiting=false;lastMessage=key;
  looking.present(view,work,step,msg);
  if(mode==='detail'&&msg?.cue&&(index>0||view.classList.contains('look-pearl'))){
   const target=focusOn(step);
   if(['close','doubt','cover'].includes(msg.cue)){
    const p=Math.min(maxScale(),Math.max(target.p,Math.min(W*.46,H*.28)/(.095*artW)));
    target.p=p;target.x=-.125*artW*p;target.y=-.05*artH*p-H*.165;
   }
   glide(target,680);
  }
  view.classList.toggle('look-pearl',!!msg?.cue);

  if(!motion.matches)bubble.animate([{opacity:0,transform:'translateY(15px) scale(.91)'},{opacity:1,transform:'translateY(-2px) scale(1.015)',offset:.78},{opacity:1,transform:'none'}],{duration:390,easing:'ease-out'});
  scheduleRead();
 }
}
function chat(id){
 if(!on||id!==work||!view?.isConnected||!hasStarted)return;
 const th=getThread(id),all=initialLines(id).concat(th.lines);
 const lastUser=all.map(m=>m.speaker).lastIndexOf('user');
 const next=all.slice(lastUser+1).filter(m=>m.speaker!=='user');
 const key=keyOf(id)+'/'+lang+'/'+lastUser;
 if(key!==seenKey){seenKey=key;index=0;lastMessage='';waiting=false}
 else if(waiting&&next.length>queue.length){index=Math.min(next.length-1,index+1);waiting=false}
 queue=next;index=within(index,0,Math.max(0,next.length-1));
 showMessage();
}
function begin(){
 hasStarted=true;seenKey='';lastMessage='';paused=false;index=0;queue=[];
 beginGuide(work);chat(work);
}
function quiet(hide){
 view.classList.toggle('quiet',hide);
 $v('[data-view=clean]').setAttribute('aria-pressed',String(hide));
 if(hide)stopReading();else{positionTail();scheduleRead()}
}
function showPanel(show){
 $v('.study').hidden=$v('.panel-shade').hidden=!show;
 if(show){
  stopReading();const box=$v('.transcript');box.scrollTop=box.scrollHeight;
  (staticGallery?box:$v('input')).focus({preventScroll:true});
 }else{$v('.look').focus({preventScroll:true});scheduleRead()}
}

function select(n,instant=false,automatic=false){
 if(!on||!view||!ART[work].spots[n])return;
 stopReading();clearTimeout(tapTimer);
 view.classList.remove('tour-finished','quiet');
 $v('[data-view=clean]').setAttribute('aria-pressed','false');
 const ms=instant?0:automatic?1150:680;
 settleAt=performance.now()+(motion.matches?0:ms);
 step=n;mode='detail';paused=false;
 seenKey='';lastMessage='';
 // Only carry AI forward from an active AI discussion. A written tour
 // stays free, and a quota failure breaks the chain without retrying.
 const followAI=automatic&&queue.some(line=>line.provider==='openai');
 if(point[work]!==n||n===3)detail(work,n,automatic,followAI);
 else chat(work);
 indicator();glide(focusOn(n),ms);
}
function whole(){
 if(mode==='whole'){select(point[work]);return}
 mode='whole';quiet(true);indicator();glide(fit());
 $v('.view-nudge').classList.remove('visible');
}
function inspect(x,y){
 const img=$v('[data-flat-art]'),a=ART[work];
 if(!img?.naturalWidth||!window.spotAt)return;
 const b=img.getBoundingClientRect();
 if(x<b.left||x>b.right||y<b.top||y>b.bottom)return;
 let spot;
 try{spot=readingRoom.tap(a,img,100*(x-b.left)/b.width,100*(y-b.top)/b.height)}
 catch{hint(t('这里暂时无法近看','Unable to inspect this spot'));return}
 // Preserve the three tour positions. The fourth tab follows the last tap.
 a.spots[3]=spot;
 $v('.marks').innerHTML=pins(work,a.spots);
 $v('.details').innerHTML=tabs(work,a.spots);

 select(3);
}
function lock(yes){
 document.documentElement.classList.toggle('in-gallery',yes);
 if(yes){
   for(const el of document.querySelectorAll('main > :not(#exhibit),#spine,#folioIndex')){
     screens.set(el,el.inert);el.inert=true;
   }
 }else{
   for(const [el,was] of screens)el.inert=was;
   screens.clear();
 }
}
function clean(){
 looking.clear();
 stop();stopReading();clearTimeout(tipTimer);clearTimeout(tapTimer);
 hasStarted=false;settleAt=0;interrupted=false;queue=[];
 pointers.clear();total=0;
 if(!view)return;
 view.inert=true;view.className='visit-room';
 $v('.study').hidden=$v('.panel-shade').hidden=true;
 $v('.picture').replaceChildren();$v('.voices').replaceChildren();
 $v('.bubble').hidden=true;$v('.view-nudge').classList.remove('visible');
 view=null;
}
function enter(key,start=0){
 if(!Object.hasOwn(ART,key)||!document.getElementById('work-'+key))return;
 if(on&&key===work&&view?.isConnected){select(start);return}
 if(!on){
   if(typeof stopScroll==='function')stopScroll();
   origin=document.activeElement;
   lock(true);
 }
 clean();on=true;work=key;mode='detail';
 listen=read('tourVoice',true);interrupted=covered();
 step=point[key]=within(start,0,ART[key].spots.length-1);
 artistDialogue.visit(key);
 if(looking.preview&&key==='vermeer')getThread(key,0).demo=artistDialogue.round(key);
 else looking.finishPreview();
 curator.viewed(key);
 build();put(fit());
 const current=view;
 requestAnimationFrame(()=>{
   if(!on||current!==view)return;
   const delay=step===0?1050:0;
   settleAt=performance.now()+(motion.matches?0:delay+820);
   glide(focusOn(step),820,delay);view.classList.add('arrived');begin();
   if(!motion.matches)hint(t('自动导赏 · 可随时暂停或点选细节','Guided tour · Pause or pick a detail anytime'));
 });
 ignoreUntil=performance.now()+(motion.matches?0:340);
}
function leave(immediate=false){
 if(!on)return;
 clean();on=false;lock(false);
 if(!immediate&&origin?.isConnected)origin.focus({preventScroll:true});
 origin=null;
 window.dispatchEvent(new CustomEvent('visit-end',{detail:{immediate}}));
}
function reconnect(){
 if(!on)return;
 if(!document.getElementById('work-'+work)){leave();return}
 const old=cam,panelOpen=view&&!$v('.study').hidden;
 clean();build();put(old);view.classList.add('arrived');begin();
 if(panelOpen)showPanel(true);
}
function scaled(mult,x,y,dx=0,dy=0){
 const p=within(cam.p*mult,fit().p,maxScale()),k=p/cam.p;
 return flat(p,(cam.x+W/2-x)*k+x-W/2+dx,(cam.y+H/2-y)*k+y-H/2+dy);
}
function zoom(mult,x=W/2,y=H/2){pauseForInspection();glide(scaled(mult,x,y),230)}
function previous(){if(step===0)leave();else select(step-1)}
function next(){if(step>=2)leave();else select(step+1)}
async function adjacent(dir){
 if(swapping)return;
 swapping=true;
 try{await workshelf.adjacent(work,dir)}
 finally{swapping=false}
}
function peek(){
 stopReading();

 const art=ART[work],s=art.spots[point[work]];
 const record=readingRoom.source(art),info=record?null:museumNotes[work],maker=art.creator||work;

 const label=work==='dada_fountain'?t('费城艺术博物馆','Philadelphia Museum of Art'):text(art.museum);
 const links={leonardo:'https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana',monet:'https://publications.artic.edu/renoir/reader/monet/section/135621'};
 const stops=art.spots.map((item,n)=>{
  const question=info?.[n+2]?.slice(-2)||item.question;
  return `<button class="museum-stop" aria-pressed="${n===step}" data-look-at="${n}">
   <span class="stop-preview"><img alt="" src="${esc(workSrc(work))}" style="object-position:${item.x}% ${item.y}%;transform-origin:${item.x}% ${item.y}%"></span>
   <span><b>${n===3?t('你选的点','Your spot'):text(item.label)}</b>${!info&&n<3?text(item.observation)+t('',' '):''}${text(question)}</span><span>↗</span></button>`;
 }).join('');
 panel(t('作品导赏','Art guide'),`<section class="museum-guide">
 <h3>${text(art.title)}</h3>${window.workshelf.badges(work)}<div class="cv-links"><button data-jury="${esc(work)}">${t('收藏并选展','Save for my show')} ↗</button></div><small>${desc(art)}${art.medium?' · '+esc(art.medium):''}</small>
 ${record?`<h4>${t('机构与设计方资料 · 摘要','Museum and design records · Summary')}</h4><p>${text(record.fact)}</p>
 <a class="work-link" href="${esc(record.url)}" target="_blank" rel="noreferrer">${esc(record.source)} ↗</a>`:''}
 ${info?`<h4>${work==='pm_carlton'?t('设计档案摘要','Design archive summary'):t('馆方资料摘要','Museum notes · paraphrased')}</h4><p>${esc(info[lang])}</p>`:''}
 ${art.link!==record?.url&&/^https:\/\//.test(art.link||'')?`<a class="work-link" href="${esc(art.link)}" target="_blank" rel="noreferrer">${info?label:t('作品来源','Source')+' · '+label} ↗</a>`:''}
 ${links[work]?`<a class="work-link" href="${links[work]}" target="_blank" rel="noreferrer">${t('馆方专文','Museum essay')} ↗</a>`:''}
 ${readingRoom.background(maker)}
 ${info||record?'':readingRoom.intro(art)}
 <h4>${t('画外 · 妙在哪里','Museo Vivo · What makes it work')}</h4>
 <p>${record?text(record.value):esc(readingRoom.insight(work,art,step))}</p>
 <h4>${t('画外 · 点选鉴赏点','Museo Vivo · Explore details')}</h4>
 ${!record&&!info&&art.description?.[lang]?`<p>${text(art.description)}</p>`:''}
 <small>${t('点选后放大细节，听同行者讨论。','Choose a detail to zoom in and hear your companions.')}</small>
 ${stops}
 ${artistDialogue.pearlPair(work,0,party(work))&&!getThread(work,0).lines.length?btn('pearl',t('听珍珠的五句对话','Hear the five-turn pearl dialogue'),t('重听 · 珍珠为什么是圆的？','Replay · What makes the pearl round?'),'text-btn'):''}
 ${artistDialogue.references(work,point[work],party(work))}
 <button class="text-btn" data-expand="${esc(work)}">${t('查看原图','View original')}${icon('zoom')}</button>
 <h4>${t('同行者 · 虚构对谈','Companions · Imagined dialogue')}</h4>
 <div class="cast">${party(work).map(id=>`<button class="cast-member" data-profile="${id}">${face(id)}${l(PEOPLE[id].name)}</button>`).join('')}</div>
 <p>${vision.statusText(work,getThread(work))}</p></section>`);
 drawer.scrollTop=0;
 drawer.querySelectorAll('[data-look-at]').forEach(b=>b.onclick=()=>{
  drawer.close();const n=Number(b.dataset.lookAt);
  select(n);
 });
}
function action(k){
 if(!on)return;
 switch(k){
  case 'exit':leave();break;
  case 'prev':adjacent(-1);break;
  case 'next':adjacent(1);break;
  case 'moreInfo':peek();break;
  case 'chat':showPanel(true);break;
  case 'sentence':{
   if(!queue[index]||!window.quoteJournal)break;
   stopReading();
   window.quoteJournal.pick(work,queue[index],getThread(work).lines);

   break;
  }
  case 'pearl':{
   drawer.close();
   const th=getThread(work,0);
   if(th.lines.length||th.guideBusy?.[lang])break;
   th.demo=th.visit;
   select(0);displayChat(work);break;
  }
  case 'critique':if(vision.allow(work))beginGuide(work,true);break;
  case 'deeper':
  case 'explain':{
   if(staticGallery){showPanel(true);break}
   if(vision.personal(work)&&!queue[index]){
    const th=getThread(work);th.localPreview=true;th.error='';displayChat(work);break;
   }
   const msg=queue[index];if(!msg)break;
   const name=l(PEOPLE[msg.speaker].name),q=msg.text.slice(0,204);
   const draft=k==='deeper'?t(name+'，请沿着刚才的观察再深入一步。能从作品里找另一处细节支持或挑战你的判断吗？也请解释这种处理对整件作品的意义。',name+', take that reading further. What other detail supports or challenges it, and why does that choice matter to the work as a whole?'):t(name+'，你刚才说「'+q+'」。能不能用更简单的话，就着我选的这个细节解释一下？',name+', when you said “'+q+'”, what did you mean? Could you point to one detail and put it in simpler words?');
   getThread(work).to=msg.speaker;
   $v('[data-audience]').value=msg.speaker;
   const field=$v('input');
   if(!field.value.trim()||getThread(work).quote===field.value){
    getThread(work).quote=draft;field.value=draft;field.dispatchEvent(new Event('input',{bubbles:true}));field.setSelectionRange(0,0);
   }
   showPanel(true);break;
  }
  case 'dismiss':showPanel(false);break;
  case 'clean':if(mode!=='detail')select(point[work]);else quiet(!view.classList.contains('quiet'));break;
  case 'plus':zoom(1.32);break;
  case 'minus':zoom(.76);break;

  case 'fit':whole();break;
  case 'replay':select(0);break;
  case 'back':previous();break;
  case 'forward':next();break;
  case 'voice':listen=!listen;write('tourVoice',listen);paused=false;syncPlay();scheduleRead();break;
  case 'pause':paused=!paused;syncPlay();scheduleRead();break;
  case 'earlier':if(index>0){paused=true;index--;lastMessage='';showMessage()}break;
  case 'more':if(queue.length){if(index===queue.length-1)paused=false;index=(index+1)%queue.length;lastMessage='';showMessage()}break;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-view],[data-actor],[data-step],.v-title>div');if(!el)return;
 if(el.dataset.view)action(el.dataset.view);
 else if(on&&el.dataset.actor){
  const i=queue.findIndex(m=>m.speaker===el.dataset.actor);
  if(i>=0){index=i;paused=!listen;lastMessage='';showMessage()}
  else if(getThread(work).busy||getThread(work).guideBusy?.[lang])toast(t('还在等这一位发言。','Waiting for this guest to speak.'));
  else{
   const th=getThread(work);th.to=el.dataset.actor;
   if(th.quote===th.draft)th.draft='';
   displayChat(work,true);showPanel(true);
  }
 }else if(on&&el.dataset.step!==undefined)select(+el.dataset.step);
 else if(on)select(point[work]);
});




// Scroll advances only while the viewer owns the pointer. Neither scrolling
// the tour nor reading a dialog can open or navigate a work.
window.addEventListener('wheel',e=>{
 if(!on||blocked()||e.metaKey||!$v('.study').hidden||e.target.closest('.study,.bubble,.transcript'))return;
 const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?H:1);
 if(e.cancelable)e.preventDefault();
 if(e.ctrlKey){pauseForInspection();stop();put(scaled(Math.exp(-dy*.008),e.clientX,e.clientY));return}
 if(Math.abs(e.deltaX)>Math.abs(dy)){pauseForInspection();stop();put(flat(cam.p,cam.x-e.deltaX,cam.y));return}
 const now=performance.now(),gap=now-lastWheel;
 lastWheel=now;
 if(now<ignoreUntil)return;
 if(gap>150||Math.sign(total)!==Math.sign(dy))total=0;
 total+=dy;
 if(Math.abs(total)<32)return;
 if(total>0)next();else previous();
 total=0;ignoreUntil=now+(motion.matches?260:710);
},{passive:false});
function gesture(){
 const [p,q]=pointers.values();
 return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,span:Math.max(1,Math.hypot(q.x-p.x,q.y-p.y))};
}
document.addEventListener('pointerdown',e=>{
 if(!on||blocked()||!e.target.closest('.look')||e.target.closest('button')||e.button!==0||pointers.size>=2)return;
 stop();clearTimeout(tapTimer);
 $v('.look').setPointerCapture(e.pointerId);
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,drag:false});
 if(pointers.size===2)for(const p of pointers.values())p.drag=true;
 view.classList.add('holding');$v('.view-nudge').classList.remove('visible');
});
document.addEventListener('pointermove',e=>{
 const p=pointers.get(e.pointerId);
 if(!on||!p||blocked())return;
 const multi=pointers.size===2,from=multi?gesture():null;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;
 p.x=e.clientX;p.y=e.clientY;
 if(multi){
   pauseForInspection();const to=gesture();
   put(scaled(to.span/from.span,from.x,from.y,to.x-from.x,to.y-from.y));
 }else{
   if(!p.drag&&Math.hypot(p.x-p.startX,p.y-p.startY)<5)return;
   pauseForInspection();p.drag=true;put(flat(cam.p,cam.x+dx,cam.y+dy));
 }
});
for(const ev of ['pointerup','pointercancel','lostpointercapture']){
 document.addEventListener(ev,e=>{
   const p=pointers.get(e.pointerId);
   if(!on||!p)return;
   pointers.delete(e.pointerId);
   if(!pointers.size)view.classList.remove('holding');
   if(ev!=='pointerup'||p.drag||blocked())return;
   const target=view;
   tapTimer=setTimeout(()=>{
     if(on&&view===target&&!blocked()&&$v('.study').hidden)inspect(e.clientX,e.clientY);
   },230);
 });
}
document.addEventListener('dblclick',e=>{
 if(!on||blocked()||!e.target.closest('.look')||e.target.closest('button'))return;
 clearTimeout(tapTimer);zoom(1.5,e.clientX,e.clientY);
});
document.addEventListener('keydown',e=>{
 if(!on||blocked())return;
 if(!$v('.study').hidden){
   if(e.key==='Escape'){showPanel(false);e.preventDefault()}return;
 }
 if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,[contenteditable]'))return;
 if(e.key==='Escape')leave();
 else if(e.key==='+'||e.key==='=')zoom(1.25);
 else if(e.key==='-')zoom(.8);
 else if(e.key==='PageDown'||e.key==='ArrowDown'||e.key==='ArrowRight')next();
 else if(e.key==='PageUp'||e.key==='ArrowUp'||e.key==='ArrowLeft')previous();
 else if(e.key.toLowerCase()==='h')action('clean');
 else if(e.key==='0')whole();
 else return;
 e.preventDefault();
});
window.addEventListener('resize',()=>{
 if(!on||!view)return;
 const oldW=W,oldH=H;dims();positionTail();
 if(W===oldW&&H===oldH)return;
 stop();put(mode==='whole'?fit():focusOn(step));
});
return {room,enter,guide:peek,leave,reconnect,cast,chat,detail:select,spotInfo,get moving(){return !!frame},get active(){return on},get id(){return work}};
})();

