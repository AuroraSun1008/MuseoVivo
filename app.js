'use strict';
const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => [...root.querySelectorAll(s)];
const staticHost=document.documentElement.dataset.hosting==='static'||location.hostname.endsWith('.github.io');
const staticGallery=staticHost&&!publicGuide;
const originals = Object.keys(ART);
const artists = originals.slice();
const workSrc = id => ART[id]?.image || 'assets/art/'+id+'.jpg';
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const PEOPLE={...ART,...GUESTS};
const roster=['vangogh','kusama','vermeer','monet','kahlo',...modernReadings.ids,
 'hokusai','cassatt','klimt','leonardo','mondrian','munch','matisse',
 'rodin','claudel','moore','shenzhou','shitao','badashanren','dongqichang','hamada'].filter(id=>PEOPLE[id]);
const disciplines={all:['全部','All'],voices:['同处异见','Compare voices'],modernism:['现代主义','Modernism'],
 dada:['达达','Dada'],pop:['波普','Pop'],postmodernism:['后现代主义','Postmodernism'],
 paint:['绘画与版画','Painting & prints'],ink:['中国书画','Chinese ink'],sculpture:['雕塑','Sculpture'],ceramics:['陶艺','Ceramics']};
let discipline='all';
function inDiscipline(id,key=discipline){
 if(key==='all')return true;
 if(key==='voices')return modernReadings.ids.includes(id);
 if(key==='modernism'&&['mondrian','matisse','munch'].includes(id))return true;
 if(key==='paint'&&['klee','okeeffe','warhol'].includes(id))return true;
 return (PEOPLE[id].discipline||'paint')===key;
}

const chapters=[['艺术家','The artists'],['结伴看展','Gallery walk'],['围桌漫谈','Table talk'],['漫游手记','My journal']];
const nav = {lobby:['序厅','Lobby'],artists:['艺术家','Artists'],collection:['展览目录','Gallery walk'],motifs:['主题词墙','Explore by theme'],recap:['回顾','Recap'],salon:['会客厅','Table talk']};
const icon = (name,extra='') => `<svg class="ic ${extra}" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
const arrow = icon('arrow','arrow');
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const read = (key,fallback) => {try{return JSON.parse(localStorage.getItem('mv1-'+key)) ?? fallback}catch{return fallback}};
const write = (key,value) => {try{localStorage.setItem('mv1-'+key,JSON.stringify(value));return true}catch{return false}};
// One choice controls the canvas loops, scroll choreography and CSS together.
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
const motion=window.galleryMotion=new EventTarget();
let fullMotion=read('fullMotion',false);
const originalQueries=new Map();
function syncMotion(stylesOnly=false){
 const override=fullMotion&&systemMotion.matches;
 motion.matches=systemMotion.matches&&!override;
 if(override){
  for(const sheet of document.styleSheets){
   let rules;try{rules=sheet.cssRules}catch{continue}
   for(const rule of rules){
    if(!rule.media||!rule.media.mediaText.includes('prefers-reduced-motion'))continue;
    originalQueries.set(rule,rule.media.mediaText);
    rule.media.mediaText=rule.media.mediaText.replace(/\(prefers-reduced-motion:\s*reduce\)/g,'(max-width: 0px)').replace(/\(prefers-reduced-motion:\s*no-preference\)/g,'(min-width: 0px)');
   }
  }
 }else{
  for(const [rule,query] of originalQueries)rule.media.mediaText=query;
  originalQueries.clear();
 }
 if(!stylesOnly)motion.dispatchEvent(new Event('change'));
}
syncMotion();
// WebKit may run deferred scripts before all linked sheets are readable.
function finishMotionStyles(){
 if(!fullMotion||!systemMotion.matches)return;
 const count=originalQueries.size;
 syncMotion(true);
 if(originalQueries.size!==count)measure();
}
document.addEventListener('DOMContentLoaded',finishMotionStyles,{once:true});
window.addEventListener('load',finishMotionStyles,{once:true});
systemMotion.addEventListener('change',()=>{syncMotion();updateHeader();measure();schedule()});
let lang = read('lang',1)===0 ? 0 : 1;
const t = (zh,en) => lang ? en : zh;
const l = x => x[lang];
let experience='walk';
function restore(kind,base,max){
 const ids=[...new Set(read(kind,base))].filter(id=>roster.includes(id));
 return ids.length&&ids.length<=max ? ids : base;
}
const groups={walk:restore('walk',['vangogh','kusama'],5),table:restore('table',['cassatt','monet'],3)};
let chosen=groups.walk;
function party(id){
 if(id==='vermeer'&&looking.preview)return ['vangogh','kusama'];
 return id==='salon'?groups.table:groups.walk;
}
let tourLog=new Map(),rosterReturn='',sketched=false,served=false,lockEffect=false;
const selectedCount=()=>experience==='walk'?5:3;

let notes=read('notes',[]), live=false, active='lobby', currentArt='', toastTimer;
const point=Object.fromEntries(artists.map(k=>[k,0]));
const threads=new Map();
const drawer=$('#drawer'), viewer=$('#viewer');
const goBtn = (id,txt,cls='') => `<button data-go="${id}" class="${cls}">${txt}</button>`;
const face = id => `<span class="face ${id}" aria-hidden="true"></span>`;
const sound=$('#sound'), ambience=$('#ambience');
const topicData=[
  {label:['咖啡','Coffee'],q:['没有灵感的日子，你会做什么？','What do you do on a day without inspiration?'],answers:[
    ['我会把杯子移到一块蓝布上。先把白和蓝放在一起，等那两种颜色吵起来，再决定画什么。','I’d put the cup on blue cloth. Once blue and white start arguing, I know what to paint.'],
    ['我会坐到咖啡凉掉。桌上的光斑从杯沿爬到把手，这一小段时间就够我画了。','I’d wait for the coffee to cool. By then the sun will have travelled from the rim to the handle.'],
    ['把杯子转半圈就好。你看，刚才还亮着的那道边，现在藏进影子里了。','Turn the cup halfway round. See how that thin bright edge hides in the shade now?'],
    ['我会画蒸汽。试试看，怎样用一根不动的线，留下正在消失的东西？','I’d sketch the steam. How can a still line record something in the act of disappearing?']
  ]},
  {label:['信笺','Letter'],q:['如果只能用一幅画表达爱，你会画什么？','If you could paint just one thing to say “I love you”, what would it be?'],answers:[
    ['我想画两把挨得很近的空椅子。把一把画成柠檬黄，另一把涂上深蓝，让它们一直有话说。','Two empty chairs, close together. One lemon yellow, one deep blue, so they always have something to say.'],
    ['我会画同一扇窗，从清晨画到傍晚。愿意一遍遍看一个人，大概就是我理解的爱。','One window, from dawn to dusk. Love, I think, is wanting to look again and again.'],
    ['一封刚刚展开的信。一个人读到第二行，嘴角动了那么一点，信的内容留给你猜。','A letter just unfolded. At the second line, a tiny movement of the lips. I’ll leave the words to you.'],
    ['两只手，一只伸出去，另一只刚要握住它。留一丝空隙，你就会想象它们接触时的温度。','Two hands just short of touching. Leave a gap, and you can almost feel the warmth between them.']
  ]},
  {label:['手机','Phone'],q:['如果 AI 也会画画，画家还需要做什么？','If AI can paint, what is left for a painter to do?'],answers:[
    ['我想知道它为什么要画这一棵树。若它给我一千片麦田，我还是会选那片让我停下脚步的。','I want to know why it chose that one tree. Give me a thousand fields and I’d still pick the one that made me stop.'],
    ['它可以给我许多日落。我想带它去池边等一等，看看今天最后一点光落在哪里。','It can offer a thousand sunsets. I’d take it to the pond to see where the very last light falls today.'],
    ['我会请它画一屋子的东西，然后一件一件拿走，直到看画的人听得见屋里的安静。','I’d ask it to furnish a whole room, then take things away until the visitor could hear the silence.'],
    ['我想让它画出十种飞行器，再挑一种做出来。纸上的翅膀和空气里的翅膀，差别就有趣在这里。','I’d ask it for ten flying machines and build one. The difference between wings on paper and wings in air fascinates me.']
  ]}
];
function toast(message){
 const el=$('#toast');el.textContent=message;el.classList.add('on');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),2900);
}
function markBook(){
 $('#book').toggleAttribute('data-filled',notes.length>0||!!window.quoteJournal?.count);
 $('#book').title=$('#book').ariaLabel=t('漫游手记','My journal');
}
function updateHeader(){
 $('#nav').innerHTML=Object.entries(nav).map(([id,label])=>goBtn(id,l(label))).join('');
 $('.brand span').textContent=t('画外','Museo Vivo');
 $('#language').innerHTML=t('<span>中</span> / <span>EN</span>','<span>EN</span> / <span>中</span>');$('#language').ariaLabel=t('Switch to English','切换到中文');
 $('#menu').ariaLabel=t('菜单','Menu');
 $('#discover').ariaLabel=$('#discover span').textContent=t('搜索馆藏','Find art');
 $('#bring').ariaLabel=$('#bring span').textContent=t('上传作品','Upload');
 indexPage();
 
 $('#visit-label').textContent=sketched?t('返回油画','Return to color'):t('切换画风','See the sketch');
 $('#about-label').textContent=t('关于展览','About');
 $('#guide-label').textContent=t('新手引导','Quick tour');
 $('.scroll').removeAttribute('data-go');$('.scroll').onclick=()=>chapter(0);$('.scroll').ariaLabel=t('向下滚动','Scroll to explore');
 $('#nav').ariaLabel=t('展览导览','Tour');
 document.documentElement.lang=t('zh-CN','en');
 document.title=t('画外 · Museo Vivo','Museo Vivo · A gallery in conversation');
 markBook();updateSound();
}
function indexPage(){
 const entries=chapters.map((label,i)=>`<button data-chapter="${i}"><span>${l(label)}</span><span>${roman[i]}</span></button>`).join('');
 $('.chapter-list').innerHTML=entries;
 $('#spine').innerHTML=`<button class="home-mark" data-go="lobby">Art <em>in</em><br>Dialogue</button><div>${entries}</div>`;
 $('#intro').innerHTML=t('二十八位艺术家，十二个展厅。<br>想和谁一起看展？','28 artists. 12 chapters.<br>Whose eyes will you borrow?');
 $('#scroll-label').textContent=t('向下滚动','Scroll to explore');
 $('#playMotion').textContent=motion.matches?t('▶ 开启全站动效','▶ Enable motion'):t('▶ 播放开场','▶ Play intro');
 $('#playMotion').classList.toggle('offer',motion.matches);
 $('#threshold').textContent=l(chapters[0]);
 $('#subheading').textContent=t('同一件作品，\n二十八种看法。','Twenty-eight ways to see the same work.');
 $('#selectHere').innerHTML=t('选择同行者','Choose your company')+icon('down');
 $('#keyButton span').textContent=t('随机相遇','Surprise me');
 $('#palette').ariaLabel=t('切换油画与素描','Switch between paint and sketch');
 $('#laurel').ariaLabel=t('跟随珍珠进入西方古典绘画','Follow the pearl to Old Masters');
}
function chapter(i){
 if(i===3){journal();return}
 if(i===1){setMode('walk');go('collection');return}
 if(i===2)setMode('table');
 if(i===0&&rosterReturn)setMode(experience);
 if(i===0&&scrollY<floor&&!motion.matches&&innerWidth<=850)return playConnection();
 if(scrollY<floor&&!motion.matches)cinematicScroll(i===0?floor*1.63:$('#artists').getBoundingClientRect().top+scrollY,i===0?2180:2260);
 else go('artists');
}
function setMode(kind,position=''){
 experience=kind;chosen=groups[kind];rosterReturn=position;
 people();measure();
}
function people(){
 $('#artists').innerHTML=`<div class="selection">
 <div class="select-top">
  <div class="choose-title"><h2>${t('邀请同行者','Choose your company')}</h2><p class="sub" id="select-hint"></p></div>
  <div class="switches">
   <button data-mode="walk" aria-pressed="${experience==='walk'}">${l(chapters[1])}</button>
   <button data-mode="table" aria-pressed="${experience==='table'}">${l(chapters[2])}</button>
  </div>
 </div>
 <div class="by-practice" role="group" aria-label="${t('按创作领域筛选','Filter artists by practice')}">
  ${Object.entries(disciplines).map(([key,labels])=>`<button data-discipline="${key}" aria-pressed="${key===discipline}">${l(labels)} <sup>${roster.filter(id=>inDiscipline(id,key)).length}</sup></button>`).join('')}
 </div>
 <div id="readings" hidden></div>
 <div class="company-controls">
  <button id="company-prev" aria-label="${t('上一组艺术家','Previous artists')}">←</button>
  <button id="company-next" aria-label="${t('下一组艺术家','Next artists')}">→</button>
  <button class="tour-help" data-tour-stop="artists">ⓘ ${t('新手引导','Quick tour')}</button>
  <button data-tour-guide class="tour-help tour-index-link">${t('功能索引','Index')}</button>
  <button id="company-mode" aria-controls="company-row"></button>
 </div>
 <div class="portraits" id="company-row">${roster.map(id=>{
   const a=PEOPLE[id];
   return `<div class="guest" ${inDiscipline(id)?'':'hidden'}><button class="portrait" data-person="${id}" aria-pressed="${chosen.includes(id)}">
    <span class="arch">${face(id)}<span class="greeting">${a.greeting}</span><span class="tick">${icon('check')}</span></span>
    <strong>${l(a.name)}</strong></button>
    <button class="profile" data-profile="${id}" aria-label="${l(a.full)} · ${t('人物与史料','Artist notes')}">${l(a.lens)} ${icon('link')}</button></div>`
  }).join('')}</div>
 <div class="choice"><div id="companions"></div><button id="mix" class="text-btn">${icon('star')}${t('随机组合','Surprise me')}</button>
  <button id="startVisit" class="ts-button">${rosterReturn?t('返回现场','Return to visit'):experience==='walk'?t('开始看展','Start the walk'):t('入座聊天','Take a seat')}${arrow}</button>
 </div><p class="fine">${t('点艺术家名字下的链接查看史料。角色对话均为虚构。','Follow the links beneath each name for artist notes. All conversations are imagined.')}</p>
 </div>`;
 modernReadings.mount();
 mountCompany();
 updateSelection();
}
function updateSelection(){
 const n=selectedCount();
 $('#select-hint').textContent=t(`选 1 至 ${n} 位艺术家 · 已邀请 ${chosen.length} 位`,`Invite up to ${n} artists.  ${chosen.length} of ${n} seats taken.`);
 $$('[data-person]').forEach(b=>b.setAttribute('aria-pressed',String(chosen.includes(b.dataset.person))));
 $('#companions').innerHTML=chosen.map(id=>`<button class="chosen-head" data-drop="${id}" aria-label="${t('移除','Remove')} ${l(PEOPLE[id].name)}" title="${l(PEOPLE[id].name)}">${face(id)}<span>×</span></button>`).join('');
 modernReadings.sync();
 write(experience,chosen);
}
function tellArtist(id){
 const i=chosen.indexOf(id);
 if(i!==-1){
  if(chosen.length===1){toast(t('再邀请一位，才能替换最后一人。','Invite someone else before removing your last guest.'));return}
  chosen.splice(i,1);
 }else{
  if(chosen.length>=selectedCount()){toast(t('满座了，先取消一位邀请。','All seats are taken. Remove a guest to make room.'));return}
  chosen.push(id);
 }
 updateSelection();refreshChats();
}
function randomGroup(){
 const options=roster.filter(inDiscipline),ids=[];if(!options.length)return;
 for(let i=0;i<selectedCount()&&options.length;i++)ids.push(options.splice(Math.floor(Math.random()*options.length),1)[0]);
 chosen.splice(0,chosen.length,...ids);updateSelection();refreshChats();
 $$('.portrait[aria-pressed=true] .tick').forEach((el,i)=>{if(!motion.matches)el.animate([{transform:'scale(0)'},{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:420,delay:i*55})});
}
function drawGuests(){
 const cast=kind=>groups[kind].map(id=>`<button class="cast-member" data-profile="${id}" title="${l(PEOPLE[id].full)}">${face(id)}<span>${l(PEOPLE[id].name)}</span></button>`).join('');
 $$('.cast').forEach(el=>el.innerHTML=cast('walk'));
 salonRoom.seat();
 window.renderClueShelf?.();
}
function markSpeaker(id,speaker){
 const target=id==='salon'?'#tableGuests':`[data-cast="${id}"]`;
 $$(target).forEach(el=>$$('[data-profile]',el).forEach(p=>p.classList.toggle('speaking',p.dataset.profile===speaker)));
}
function pour(){
 served=!served;
 $('#tableGuests').classList.toggle('pour',served);
 if(!served)return;
 $$('.served').forEach((el,i)=>{
  if(motion.matches)return;
  const a=$('#salon [data-topic="0"]').getBoundingClientRect(),b=el.getBoundingClientRect();
  const x=a.left+a.width*.48-b.left,y=a.top+a.height*.46-b.top;
  el.animate([{transform:`translate(${x}px,${y}px) scale(1.6) rotate(14deg)`,opacity:0},{opacity:1,transform:`translate(${x*.5}px,${y*.38-60}px) rotate(-15deg)`,offset:.55},{transform:'none',opacity:1}],{duration:840,delay:i*130,fill:'backwards',easing:'ease-in-out'});
 });
}


function room(id,i){
 return inside.room(id,i);
}
function saveBtn(id){
 const label=t('整段对话存入手记','Save conversation to journal');
 return `<button data-save="${id}" class="save round" aria-label="${label}" title="${label}">${icon('save')}</button>`;
}
function sentenceButton(index){
 const label=t('收藏一句','Save a line');
 return `<button type="button" class="save-line" ${index===undefined?'data-view="sentence"':'data-sentence="'+index+'"'} aria-label="${label}" title="${label}">${icon('save')}<span>${label}</span></button>`;
}
function conversation(id){
 const log='<div class="transcript" tabindex="0" role="log" aria-live="polite"></div>';
 return `<div class="dialogue" ${id==='salon'?'':'data-chat="'+id+'"'}>
  ${id==='salon'?salonRoom.history(log):log}
  <div class="cloud-option">${vision.disclosure(id)}</div>
  <label class="reply-to">${t('提问对象','Ask')}<select aria-label="${t('提问对象','Ask whom?')}" data-audience="${id}"></select></label>
  <form class="ask" data-ask="${id}">
   <input maxlength="360" autocomplete="off" name="question" aria-label="${t('你的问题','Your question')}" placeholder="${t('你想问点什么？','Ask a question…')}">
   <button aria-label="${t('发送','Send')}">${icon('up')}</button>
  </form><div class="notice"></div>
 </div>`;
}
function render(){
 updateHeader();people();
 $('#exhibit').innerHTML=artists.map(room).join('');
 window.workshelf?.render();
 salonRoom.render();refreshChats();recap();measure();inside.reconnect();
}
function keyOf(id,n=point[id]??0){const spot=n===3?ART[id]?.spots[3]:null;return [id,n,...(spot?[spot.x,spot.y]:[]),...party(id)].join('/')}
function getThread(id,n=point[id]??0){
 const k=keyOf(id,n);
 if(!threads.has(k)) threads.set(k,{lines:[],busy:false,draft:'',error:''});
 const th=threads.get(k),visit=artistDialogue.round(id);
 // Preserve a visitor's actual conversation, including its original opening.
 // Reuse an untouched AI opening only during this visit.
 if(th.visit!==visit&&!th.lines.length&&!th.busy&&!Object.values(th.guideBusy||{}).some(Boolean)){
  if(th.guides){th.previous=th.guides;delete th.guides}
  th.visit=visit;
 }
 return th;
}
function detailPrompt(id){
 const th=getThread(id),caption=(th.lines.length&&th.opening?.[0]?.caption)||th.guides?.[lang]?.[0]?.caption||th.lines.find(row=>row.caption)?.caption;
 if(vision.personal(id)&&vision.configured&&!caption&&!th.localPreview)return t('你最想听他们聊哪一处？','What would you like to explore?');
 return (ART[id].custom||point[id]===3)&&caption?caption:l(ART[id].spots[point[id]].question);
}
function initialLines(id){
 if(id==='salon') return [];
 const th=getThread(id);
 if(th.opening&&th.lines.length)return th.opening;
 if(th.demo!==undefined&&th.demo===th.visit&&artistDialogue.pearlPair(id,point[id],party(id)))return artistDialogue.pearlLines(0);
 if(th.guides?.[lang])return th.guides[lang];
 if(vision.personal(id)&&vision.configured&&!th.localPreview)return [];
 const s=ART[id].spots[point[id]];
 const discussion=looking.conversation(id,point[id],party(id));
 if(discussion)return discussion;
 if(ART[id].objectKind)return objectVoices.exchange(id,s,point[id],party(id));
 const guests=party(id);
 const rows=artistDialogue.tour(id,s,point[id],guests,speaker=>remark(id,s,point[id],speaker));
 return looking.written(id,point[id],guests,rows);
}
function lineHtml(line,idx,id){
 const user=line.speaker==='user';
 return `<div class="line ${user?'user':''}" style="--i:${idx}">${user?'':face(line.speaker)}
 <div>${user?(line.to?`<b>${t('问','To')} ${l(PEOPLE[line.to].name)}</b>`:''):`<div class="line-by"><b>${l(PEOPLE[line.speaker].name)}</b>${sentenceButton(idx)}</div>`}
 <p>${esc(line.text)}</p>${looking.inline(line,id,point[id]??0)}</div></div>`;
}
function mode(){
 $$('[data-chat]').forEach(box=>{
  const id=box.dataset.chat;
  $('.notice',box).textContent=vision.statusText(id,getThread(id));
  if(vision.personal(id))$('.cloud-option',box).innerHTML=vision.disclosure(id);
 });
}
function displayChat(id,scrollEnd=false){
 const th=getThread(id),box=$(`[data-chat="${id}"]`),log=$('.transcript',box);
 const lines=initialLines(id).concat(th.lines);
 const waiting=th.guideBusy?.[lang];
 if(publicGuide||vision.personal(id)){
  const option=$('.cloud-option',box);
  option.innerHTML=vision.disclosure(id);
  option.hidden=vision.permitted(id)&&!!(th.lines.length||waiting||th.guides?.[lang]);
 }
 if(id!=='salon')$('.question',box.closest('.study')).textContent=detailPrompt(id);
 $('.notice',box).textContent=vision.statusText(id,th);
 const empty=vision.personal(id)?`<div class="empty">${t('选一个局部，或直接提问。比如，哪处细节最能改变你对整件作品的看法？','Choose a detail or ask a question. Which detail most changes how you see the whole work?')}</div>`:`<div class="empty">${icon('star')}<p>${t('同行者都已入座。','Everyone is here.')}</p>${t('从桌上挑一件东西，开启谈话。','Choose something on the table to start a conversation.')}</div>`;
 log.innerHTML=(lines.length ? lines.map((line,i)=>lineHtml(line,i,id)).join('') : (id==='salon'?empty:''))
  +(th.busy||waiting?`<div class="typing">${l(PEOPLE[th.busy||waiting].name)} ${t('正在想','is thinking')}<span>···</span></div>`:'')
  +(th.error?`<p class="error">${esc(th.error)}</p>`:'');
 for(const b of $$('[data-sentence]',log))window.quoteJournal?.mark(b,id,lines[+b.dataset.sentence]);
 const who=$('select[data-audience]',box);
 who.innerHTML=`<option value="">${t('所有同行者','Everyone')}</option>`+party(id).map(name=>`<option value="${name}">${l(PEOPLE[name].full)}</option>`).join('');
 who.value=th.to||'';who.disabled=!!th.busy;
 who.parentElement.hidden=party(id).length<2||staticGallery;
 $('form',box).hidden=staticGallery;
 const input=$('input',box);input.value=th.draft;input.disabled=!!th.busy;
 $('form button',box).disabled=!!(th.busy||waiting);
 if(scrollEnd||th.lines.length) log.scrollTop=log.scrollHeight;
 else log.scrollTop=0;
 const save=$(`[data-save="${id}"]`);save.disabled=!!(th.busy||waiting||!lines.length);
 save.classList.toggle('saved',notes.some(n=>n.token===token(id)));
 if(id==='salon'){$('#clearChat').disabled=!!th.busy;salonRoom.update(th)}else inside.chat(id);
}
function refreshChats(){
 drawGuests();inside.cast();
 [...artists,'salon'].forEach(id=>displayChat(id));
 mode();
}
async function status(){
 if(staticHost||!/^https?:$/.test(location.protocol))return;
 try{live=(await (await fetch('/api/status',{cache:'no-store'})).json()).ready===true}catch{live=false}
 await vision.ready;mode();startNear();
}

function detail(id,n,automatic=false,followAI=false){
 const study=$('#work-'+id);point[id]=n;
 if(!automatic&&inside.active&&inside.id===id){curator.viewed(id);window.renderClueShelf()}
 const s=ART[id].spots[n];$('.question',study).textContent=l(s.question);
 $$('[data-detail]',study).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===n)));
 displayChat(id);
 if(!automatic||followAI)beginGuide(id,followAI);
}

function topic(n){
 const th=getThread('salon');
 if(th.busy){toast(t('等对方说完再问吧。','Please wait for the reply.'));return}
 if(n===0&&!served)pour();
 // A prop opens a written exchange. A visitor's unsent question stays put.
 submit('salon',topicData[n]);
}
function contextFor(id,language){
 const a=ART[id];
 if(!a?.custom&&point[id]!==3)return {work:id==='salon'?null:id};
 const g=a.spots[point[id]];
 return {work:null,study:{id,objectKind:readingRoom.objectKind(a),title:a.title[language],author:a.full[language],date:a.date[language],
   medium:a.medium||'',source:a.museum[language],observation:g.observation?.[language]||g.label[language],
   note:readingRoom.source(a)?.fact[language]||a.description?.[language]||''}};
}
async function submit(id,scripted=null){
 const th=getThread(id),prompt=scripted?l(scripted.q):th.draft.trim();
 if(th.busy||!prompt){if(!prompt)$(`[data-chat="${id}"] input`).focus();return}
 if(th.guideBusy?.[lang])return;
 if(vision.personal(id)&&vision.configured&&!vision.allow(id))return;
 const selected=party(id).includes(th.to)?[th.to]:party(id).slice(),language=lang,topic=topicData.find(d=>l(d.q)===prompt);
 const titles=initialLines(id),k=keyOf(id),context=contextFor(id,language);
 const detailName=id==='salon'?'':ART[id].spots[point[id]].label[language];
 const update=()=>{if((id==='salon'||ART[id])&&keyOf(id)===k)displayChat(id,true)};
 if(!scripted)th.draft='';
 th.error='';
 if(!th.lines.length)th.opening=titles.slice();
 th.lines.push({speaker:'user',text:prompt,to:th.to||''});
 const start=th.lines.length;
 if(!scripted&&vision.permitted(id)){
  th.busy=selected[0];update();
  try{
   const answers=await vision.lines(id,selected,language,prompt,titles.concat(th.lines.slice(0,-1)));
   th.lines.push(...answers);
  }catch(e){
   th.error=vision.notice(e.message,id);
   if(vision.personal(id)){
    th.lines.pop();th.draft=prompt;th.busy=false;
    if(ART[id]&&inside.active&&inside.id===id&&keyOf(id)===k)toast(th.error);
    update();return;
   }
   toast(th.error);
  }
  if(th.lines.length>start){
   th.busy=false;update();if(ART[id])capture(id,th,k);return;
  }
 }
 for(const person of selected){
  if(!scripted){th.busy=person;update()}
  let text='',provider='local';
  if(!scripted&&live){
   try{
    const history=titles.concat(th.lines).slice(-8);
    const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({artist:person,...context,variation:artistDialogue.variation(id,true),stop:point[id]??0,history,question:prompt,detail:detailName,followup:true,lang:language?'en':'zh'}),
      signal:AbortSignal.timeout(24000)});
    if(response.ok)text=(await response.json()).text;
   }catch{}
  }
  if(!text&&topic){
   provider='written';
   text=(modernReadings.table[person]?.[topicData.indexOf(topic)]||topic.answers[originals.indexOf(person)]||GUESTS[person]?.reading||biographies[person].reading)[language];
   if(!scripted)th.error=['本轮为预写对话。','This is a scripted exchange.'][language];
  }
  if(!text){
   th.error=['未能连接本机 AI。可先点画中细节或会客厅的物件，体验预写对话。','Local AI unavailable. Select a painting detail or a salon object for a scripted exchange.'][language];
   if(th.lines.length===start){th.lines.pop();th.draft=prompt}
   status();break;
  }
  th.lines.push({speaker:person,text,provider});
 }
 th.busy=false;update();if(id!=='salon')capture(id,th,k);
}


function token(id){return keyOf(id)+'/'+JSON.stringify(initialLines(id)).length+'/'+lang+'/'+JSON.stringify(getThread(id).lines).length+'/'+(getThread(id).lines.at(-1)?.text||'')}
function save(id){
 const tag=token(id);
 if(notes.some(n=>n.token===tag)){journal('entries');return}
 const th=getThread(id);
 if(th.busy)return;
 const obj={id,token:tag,title:id==='salon'?l(nav.salon):l(ART[id].title),question:id==='salon'?'':detailPrompt(id),
  lines:initialLines(id).concat(th.lines).map(m=>({name:m.speaker==='user'?t('我','Me'):l(PEOPLE[m.speaker].name),text:m.text}))};
 if(!obj.lines.length)return;
 notes.unshift(obj);
 const stored=write('notes',notes);
 markBook();$(`[data-save="${id}"]`).classList.add('saved');
 toast(stored?t('已收进右上角的漫游手记。','Saved to your journal.'):t('仅在本页暂存，请及时下载。','Saved for this session only. Download to keep.'));
}
function dialogTitle(title){
 return `<div class="dialog-title"><h2>${title}</h2><button class="round" data-close aria-label="${t('关闭','Close')}">${icon('cross')}</button></div>`;
}
function panel(title,html){
 drawer.className='paper';drawer.innerHTML=dialogTitle(title)+html;
 if(!drawer.open)drawer.showModal();
}
function journal(tab){
 if(!tab&&looking.journal())tab="entries";
 const entries=looking.journal()+(notes.length?
 `<p>${t('仅保存在当前浏览器。','Saved only in this browser.')} ${t('对白均为虚构。','Conversations are fictional.')}</p><button class="text-btn export">${t('下载全部对话','Download conversations')}${icon('down')}</button>`+
 notes.map((n,i)=>`<details class="entry" ${i===0?'open':''}>
 <summary><img src="${esc(n.id==='salon'?'assets/scene/salon.webp':window.workshelf?.thumb(n.id)||'assets/scene/emblem.svg')}" alt=""><span>${esc(n.title)}<small>${esc(n.question||n.lines[0].text)}</small></span></summary>
 ${n.lines.map(m=>`<p><b>${esc(m.name)}</b> ${esc(m.text)}</p>`).join('')}
 <button class="sub-btn" data-remove="${i}">${t('移除这条手记','Remove entry')}</button></details>`).join('')
 :`<div class="empty">${icon('save')}<p>${t('还没有保存整段对话。','No saved conversations yet.')}</p>${t('在作品或会客厅旁点书签，就能留下那段对话。','Select a bookmark beside a work or in the salon to keep a conversation.')}</div>${goBtn('collection',t('去看展','Visit the gallery')+arrow,'ts-button')}`);
 if(window.quoteJournal)return window.quoteJournal.open(tab,entries);
 panel(t('漫游手记','My journal'),entries);
}
function download(){
 const txt=[t('画外 · Museo Vivo','Museo Vivo'),t('以下是虚构对白，非艺术家原话。','Fictional conversations, not historical quotations.'),'',
 ...notes.map(n=>[n.title,n.question,...n.lines.map(m=>m.name+'  '+m.text)].join('\n'))].join('\n\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF',txt],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='Museo-Vivo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function about(){
 panel(l(['关于展览','About']),`<h3>Museo Vivo</h3><p>${t('两个人站在同一件作品前，会先看到相同的东西吗？选几位同行者，点一点画里的光、树和影子，再把自己的问题带到桌边。','What will two artists notice first when standing in front of the same work? Invite a few companions, explore the details and bring your questions to the table.')}</p>
 <p>${t('角色形象为原创插画。对白依据创作方法虚构，可能有误，请以馆藏记录为准。','Each artist is illustrated for this exhibition. Their imagined remarks draw on their practice and may contain errors. Check the museum record for facts.')}</p>
 <p>${staticGallery?t('此展示版提供预写导览。上传的图片、手记与收藏保存在当前浏览器。','This edition offers written guides. Uploads, notes and saved lines stay in this browser.'):t('启用 OpenAI 后，请求解读或追问时会把缩小的全图、局部、作品信息和相关对话发送给 OpenAI。会客厅仅发送文字。个人上传的作品需逐件同意。若服务不可用，展览会使用本机模型或预写导览。','When OpenAI is enabled, requesting an interpretation or asking a question sends the reduced image, a crop, its label and related messages to OpenAI. Table talk sends text only. Your uploads require permission for each work. A local model or written guide is available as a fallback.')}</p>
 <button class="text-btn" data-find>${t('浏览全部馆藏','Browse the collection')}${arrow}</button>
 <h4>${t('原始六件展品','The original six')}</h4>${originals.map(id=>`<a class="work-link" href="${ART[id].link}" target="_blank" rel="noreferrer">${l(ART[id].title)}<small>${l(ART[id].museum)}</small>${icon('link')}</a>`).join('')}
 <p class="fine">${t('独立互动实验。展品使用公版图像，序厅和会客厅场景由 AI 生成。','An independent gallery experiment with public domain art and AI-generated scenery.')}</p>`);
}
function guide(){
 const steps=[
  [t('从序厅进入','Begin in the lobby'),t('选「艺术家」浏览全部同行者，或选「结伴看展」挑几位一起逛展。','Choose The artists to browse everyone, or Gallery walk to pick a few companions for a tour.')],
  [t('在作品前停下','Stop in front of a work'),t('打开作品后，镜头会跟着同行者的讲解自动放大三处细节，再退回全貌。点暂停可以多看一会儿，点画面可自由探索。','Open a work for a guided tour of three details and a return to the whole. Pause to linger or tap the image to explore on your own.')],
  [t('向他们提问','Ask them'),t('写下你的问题；也可以用「我是什么意思？」引用一句话继续追问。','Type a question, or use What do you mean? to quote a line and follow up.')],
  [t('听他们说话','Listen'),t('同行者会依次解说。点喇叭可切换为只看字幕。选「AI 连讲」后，余下的鉴赏点也会请求 AI 解读，额度不足时自动用预写导赏。','Companions take turns speaking. Use the speaker for captions only. AI tour requests live readings for the remaining stops, with written notes if the quota runs out.')],
  [t('留下一句','Keep a line'),t('点书签保存一句话或整段对话，之后在「漫游手记」里阅读、复制或下载。','Use a bookmark to keep a line or a whole conversation, then read, copy or download it in My journal.')],
  [t('找到其他作品','Find other works'),t('按关键词或颜色找馆藏，也可以上传自己的作品。点「AI 看作品」授权后，可和同行者讨论构图、身体、欲望或观看关系。','Search by keyword or colour, or upload your own art. Choose Ask AI and allow access to discuss form, the body, desire or the viewer’s gaze.')],
  [t('做自己的展览','Curate your show'),t('看过详情或收藏的作品都可以在会客厅递给同行者。想把作品挂到自己的展墙上，点「收藏」再选「展出」。','Share viewed or saved works with guests in the salon. To put a work on your own wall, choose Save and then Exhibit.')],
  [t('拼合工坊','Puzzle studio'),t('按纹饰与轮廓拼合六块碎片，读解锁的手记。','Join six fragments along the patterns and contours to unlock a note.')],
  [t('围坐漫谈','Table talk'),t('请一至三位艺术家入座。点桌上物件开启话题，打开线索匣递出作品细节，也可以直接提问。点「对话记录」回看和收藏。','Seat up to three artists. Pick a tabletop object, share a detail from Clues or ask a question. Open History to revisit and save the exchange.')]
 ];
 panel(t('新手引导','Quick tour'),`<button class="ts-button" data-replay-tour>${t('从选择艺术家开始','Start with the artists')} →</button>
 <h3 class="tour-heading">${t('功能索引','Feature index')}</h3>
 <div class="tour-index">${[['artists','选择艺术家','Artists'],['collection','结伴看展','Gallery walk'],['classical','第一幅画怎么欣赏','First painting tour'],['motifs','主题词墙','Word wall'],['color-room','色彩实验','By color'],['salon','围桌漫谈','Table talk'],['clues','会客厅线索','Salon clues'],['wall','个人策展','My exhibition'],['play','拼合工坊','Puzzle studio'],['journal','漫游手记','My journal']].map(([key,z,e])=>`<button data-tour-stop="${key}">${t(z,e)} ↗</button>`).join('')}</div>
 <h3 class="tour-heading">${t('操作说明','How to use')}</h3><ol class="guide-steps">${steps.map(([h,b])=>`<li><h3>${h}</h3><p>${b}</p></li>`).join('')}</ol>
 <p class="fine">${t('对白均为虚构，并非艺术家原话。','Conversations are fictional, not quotations from the artists.')}</p>`);
}
function enlarge(id){
 viewer.innerHTML=`<div class="magnify"><img src="${esc(workSrc(id))}" alt="${esc(l(ART[id].title))}"></div>
 <button class="round" data-close aria-label="${t('关闭','Close')}">${icon('cross')}</button>
 <div class="zoom-tools"><button data-factor="0.75" aria-label="${t('缩小','Zoom out')}">−</button><button data-factor="0" aria-label="${t('复位','Reset')}">100%</button><button data-factor="1.4" aria-label="${t('放大','Zoom in')}">+</button></div>`;
 viewer.ariaLabel=l(ART[id].title);viewer.showModal();
 const wrap=$('.magnify'),img=$('img',wrap),reset=$('[data-factor="0"]');
 let z=1,x=0,y=0,dist=0;const pts=new Map();
 const renderZoom=()=>{
  const lim=(v,k)=>Math.max(-k,Math.min(k,v));
  const dx=Math.max(0,(img.offsetWidth*z-wrap.clientWidth)/2);
  const dy=Math.max(0,(img.offsetHeight*z-wrap.clientHeight)/2);
  x=lim(x,dx);y=lim(y,dy);
  img.style.transform=`translate(${x}px,${y}px) scale(${z})`;reset.textContent=Math.round(z*100)+'%';
 };
 function zoom(f,px=0,py=0){
  const old=z;z=f?Math.max(1,Math.min(6,z*f)):1;
  x=px+(x-px)*z/old;y=py+(y-py)*z/old;renderZoom();
 }
 $$('[data-factor]',viewer).forEach(el=>el.onclick=()=>zoom(+el.dataset.factor));
 wrap.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0018),e.clientX-innerWidth/2,e.clientY-innerHeight/2)};
 wrap.ondblclick=e=>zoom(z>1?0:2,e.clientX-innerWidth/2,e.clientY-innerHeight/2);
 const distance=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 wrap.onpointerdown=e=>{wrap.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);if(pts.size===2)dist=distance()};
 wrap.onpointermove=e=>{
  const prev=pts.get(e.pointerId);if(!prev)return;pts.set(e.pointerId,e);
  if(pts.size===2){const d=distance();if(dist>0)zoom(d/dist);dist=d}
  else{x+=e.x-prev.x;y+=e.y-prev.y;renderZoom()}
 };
 wrap.onpointerup=wrap.onpointercancel=e=>pts.delete(e.pointerId);
}
// Route music through a gain node on mobile Safari, where element volume is fixed.
let musicContext,musicGain,readingNow=false,releaseMusic;
function mixMusic(){
 const level=readingNow ? .10 : .52;
 if(!musicGain){ambience.volume=level;return}
 const gain=musicGain.gain, now=musicContext.currentTime;
 gain.cancelScheduledValues(now);
 gain.setTargetAtTime(level,now,readingNow ? .06 : .45);
}
window.addEventListener('gallery-reading',event=>{
 clearTimeout(releaseMusic);
 if(event.detail){readingNow=true;mixMusic()}
 else releaseMusic=setTimeout(()=>{readingNow=false;mixMusic()},1350);
});
function updateSound(){
 const on=!ambience.paused;
 sound.setAttribute('aria-pressed',String(on));
 sound.title=sound.ariaLabel=on?t('关闭背景音乐','Pause music'):t('开启背景音乐','Play music');
}
ambience.addEventListener('play',updateSound);
ambience.addEventListener('pause',updateSound);
let musicWanted=true,attempt=0;
ambience.src='assets/scene/gallery-light.mp3';
async function startMusic(gesture=false){
 const token=++attempt;
 const AC=window.AudioContext||window.webkitAudioContext;
 if(gesture&&AC&&!musicContext){
  try{
   musicContext=new AC();
   const node=musicContext.createGain();
   node.gain.value=0;
   node.connect(musicContext.destination);
   musicContext.createMediaElementSource(ambience).connect(node);
   musicGain=node;
   ambience.volume=1;
  }catch{musicContext?.close().catch(()=>{});musicContext=null}
 }
 mixMusic();
 try{
  await Promise.all([musicContext?.resume(),ambience.play()]);
 }catch(error){
  if(token!==attempt)return;
  if(error.name!=='AbortError'&&error.name!=='NotAllowedError'&&gesture)
   toast(t('暂时无法播放背景音乐。','Music could not play in this browser.'));
 }
 updateSound();
}
sound.onclick=()=>{
 if(!ambience.paused){musicWanted=false;attempt++;ambience.pause();updateSound();return}
 musicWanted=true;startMusic(true);
};
function unlockMusic(e){
 if(!musicWanted||sound.contains(e.target)||e.repeat)return;
 if(ambience.paused||musicContext?.state==='suspended')startMusic(true);
}
for(const event of ['click','touchend','keydown'])document.addEventListener(event,unlockMusic,{capture:true,passive:true});
startMusic();
const clamp=n=>Math.min(1,Math.max(0,n));
let areas=[],floor=0,frame=0;
function measure(){
 areas=$$('#lobby,#artists,#collection,#recap,#salon').map(el=>({el,top:el.getBoundingClientRect().top+scrollY}));
 floor=$('.stage').offsetHeight;mapIndex();
 paint();
}
function paint(){
 frame=0;
 let y=scrollY;
 const act=areas.filter(a=>a.top<=y+floor*.12).at(-1)?.el||$('#lobby');
 active=act.id||act.parentElement.id;
 const section=active;
 const onPaper=act.matches('.paper');
 $('#header').classList.toggle('dark',onPaper);
 const mark=(el,v)=>v?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current');
 $$('#nav button').forEach(el=>mark(el,el.dataset.go===section));
 currentArt=inside.active?inside.id:'';
 const p=clamp(y/(floor*.75));
 $('#lobby').style.setProperty('--progress',motion.matches?0:p.toFixed(3));
 sp.classList.toggle('foot-ink',!!areas.filter(a=>a.top<=y+floor*.91).at(-1)?.el.matches('.paper'));
 stageEffect(y);
 window.workshelf?.paint();
}
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
function go(id){
 if(drawer.open)drawer.close();
 if(id==='exhibit')id='collection';
 if(id.startsWith('work-')){const key=id.slice(5);if(ART[key])inside.enter(key);return}
 if(id==='collection'&&window.workshelf?.resume())return;
 if(inside.active)inside.leave(true);
 const target=document.getElementById(id);if(!target)return;
 if(drawer.open)drawer.close();
 let top=target.getBoundingClientRect().top+scrollY;
 const delta=Math.abs(top-scrollY);
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 const instant=motion.matches||delta>floor*2.75||id==='recap'||id==='salon';
 window.scrollTo({top,behavior:instant?'instant':'smooth'});
 // WebKit can discard a jump just after focus returns from a dialog.
 if(instant)requestAnimationFrame(()=>{
  if(document.activeElement!==target||inside.active)return;
  const r=target.getBoundingClientRect();
  if(r.top>=innerHeight||r.bottom<=0)target.scrollIntoView({block:'start',behavior:'instant'});
 });
}
function setLang(){
 const at=window.workshelf?.anchor()||document.getElementById(active)||$('#lobby'),dy=at.getBoundingClientRect().top;
 lang=1-lang;write('lang',lang);render();
 const dst=document.getElementById(at.id);
 if(dst)window.scrollBy(0,dst.getBoundingClientRect().top-dy);
}
function showMenu(){
 panel(t('展览导览','Tour'),Object.entries(nav).map(([id,label])=>goBtn(id,l(label)+arrow,'menu-item')).join('')+
 `<button class="menu-item" data-tour-guide>${t("新手引导与功能索引","Quick tour & index")}${arrow}</button><button class="menu-item" data-studio="wall">${t('我的展览','My exhibition')}${arrow}</button><button class="menu-item" data-studio="clues">${t('会客厅线索','Salon clues')}${arrow}</button><button class="menu-item" data-studio="play">${t('拼合工坊','Puzzle studio')}${arrow}</button>${systemMotion.matches?'<button class="menu-item" id="motionSetting">'+(fullMotion?t('恢复系统减弱动效','Use reduced motion'):t('开启全站动效','Enable motion'))+'</button>':''}<button class="menu-item" data-about>${t('关于展览','About')}${icon('link')}</button>`);
}
$('#menu').onclick=showMenu;
function setFullMotion(enabled){
 fullMotion=enabled;write('fullMotion',enabled);
 syncMotion();updateHeader();measure();schedule();
}
drawer.addEventListener('click',e=>{
 if(e.target.closest('#motionSetting')){drawer.close();setFullMotion(!fullMotion)}
});
$('#playMotion').onclick=()=>{
 if(motion.matches)setFullMotion(true);
 playConnection();
};
$('#about').onclick=about;$('#guide').onclick=guide;$('#book').onclick=journal;$('#language').onclick=setLang;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.go)go(d.go);
 else if(d.profile)showProfile(d.profile,b.closest('#artists')!==null);
 else if(d.person)tellArtist(d.person);
 else if(d.detail)inside.detail(+d.n);
 else if(d.expand)enlarge(d.expand);
 else if(d.save)save(d.save);
 else if('sentence' in d){
  const id=b.closest('[data-chat]').dataset.chat;
  const lines=initialLines(id).concat(getThread(id).lines);
  window.quoteJournal?.pick(id,lines[+d.sentence],lines.slice(0,+d.sentence));
 }
 else if('topic' in d)topic(+d.topic);
 else if('close' in d)b.closest('dialog').close();
 else if('about' in d)about();
 else if(b.classList.contains('export'))download();
 else if('remove' in d){notes.splice(+d.remove,1);write('notes',notes);markBook();refreshChats();journal('entries')}
 else if(b.id==='clearChat'){
  const th=getThread('salon');if(!th.lines.length){th.draft='';th.error='';displayChat('salon');return}
  panel(t('另起话题？','New conversation?'),`<p>${t('未保存的会客厅对话会被清除。','Unsaved messages in this salon conversation will be lost.')}</p><button class="ts-button" id="confirmClear">${t('开始新对话','Start fresh')}</button>`);
 }else if(b.id==='confirmClear'){threads.delete(keyOf('salon'));displayChat('salon');drawer.close()}
});
document.addEventListener('change',e=>{if(e.target.matches('[data-audience]'))getThread(e.target.dataset.audience).to=e.target.value});
document.addEventListener('input',e=>{const form=e.target.closest('[data-ask]');if(form)getThread(form.dataset.ask).draft=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.ask)submit(e.target.dataset.ask)});

drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close()});
document.addEventListener('keydown',e=>{
 if(drawer.open||viewer.open||e.target.matches('input')||!currentArt||inside.active)return;
 const ix=originals.indexOf(currentArt);
 if(e.key==='ArrowRight')changeWork(artists[ix+1]||'recap');
 if(e.key==='ArrowLeft')ix?changeWork(artists[ix-1]):go('artists');
});
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',measure);
motion.addEventListener('change',measure);

// Museum references are separate from the fictional speech in the gallery.
const biographies={
 vangogh:{source:'MoMA',url:'https://www.moma.org/collection/works/79802',
 evidence:['在圣雷米写给弟弟提奥的信里，梵高提到日出前窗外那颗异常明亮的晨星。画中的村庄则经过了他的想象。','Writing to his brother Theo from Saint-Rémy, Vincent described an unusually large morning star before sunrise. In the painting, he added a village to the view.'],
 reading:['我会请你沿着一笔蓝色走，看看它在哪里停下来，再问你那一刻是什么感觉。','I’ll ask you to trace a blue stroke until it stops. How does your eye feel when it gets there?']},
 monet:{source:'Art Institute of Chicago',url:'https://publications.artic.edu/node/135598',
 evidence:['1890 年 10 月，莫奈写信给古斯塔夫·热弗鲁瓦，感叹在画麦垛的系列时，落日比画笔更快。','In October 1890, Monet told Gustave Geffroy that on the grainstack series he could hardly paint fast enough to keep pace with the setting sun.'],
 reading:['我们能在这里多站一分钟吗？我想看刚才那块绿色，旁边添一抹粉红之后，还像不像原来的绿。','Could we stay another minute? I want to see if that green still looks the same next to a patch of pink.']},
 cassatt:{source:'Smithsonian · Archives of American Art',url:'https://www.aaa.si.edu/collections/items/detail/mary-cassatt-letter-to-ambroise-vollard-14775',
 evidence:['卡萨特写给画商安布鲁瓦兹·沃拉尔的信提到，德加也参与了这幅蓝色扶手椅画作的创作。一个看似随意的姿势，背后有画家之间反复的观察与讨论。','In a letter to the dealer Ambroise Vollard, Cassatt recalled Edgar Degas helping with the background of Little Girl in a Blue Armchair. The extent of his contribution remains open to interpretation.'],
 reading:['等模特忘了有人在看，再看看她的手肘落在哪里。这时，一把椅子就能告诉你她等了多久。','Wait until the sitter forgets we’re watching. Look at her elbow. A chair can tell you how long she’s been waiting.']},
 leonardo:{source:'Victoria and Albert Museum',url:'https://www.vam.ac.uk/articles/leonardo-da-vincis-notebooks',
 evidence:['达·芬奇的福斯特手稿中，观察笔记和机械草图在纸上并置。水如何移动，怎样被提升到更高处，也成了他用画笔研究的问题。','Leonardo’s Forster notebooks bring handwritten observations and mechanical designs together. He used drawings to investigate how water flows and how it might be lifted.'],
 reading:['先看嘴角，再看眼睛。你的视线只移动了一点点，那抹微笑有没有变化？','Look at the corners of the mouth, then at the eyes. A small experiment. Did the smile change?']}
};
function showProfile(id,fromRoster){
 const a=PEOPLE[id],b=biographies[id]||GUESTS[id];
 panel(t('人物与史料','Artist notes'),`<div class="bio">${b.voice?paintedGuest(id):face(id)}<h3>${l(a.full)}</h3>${a.years}</div>
 <button type="button" id="find-artist" class="work-link">${t('查看馆藏作品','Explore works')} ${icon('link')}</button>
 <div id="artist-study"><h4>${t('档案线索','From the archive')}</h4><p>${l(b.evidence)}</p>
 <a class="work-link" href="${b.url}" target="_blank" rel="noreferrer">${b.source} ${icon('link')}</a>
 ${b.practice?`<h4>${t('一起看其他作品','Looking at other works')}</h4><p>${l(b.practice)}</p>`:''}
 <h4>${t('角色口吻示例 · 虚构','An imagined voice')}</h4><p>${l(b.reading)}</p></div>
 <button class="ts-button" id="invite">${!fromRoster||chosen.includes(id)?t('已邀请，返回','Back to the group'):t('邀请同行','Invite to the tour')}${arrow}</button>`);
 const section=$('#artist-study');
 Promise.all([artistDialogue.ready,looking.ready]).then(()=>{
  const html=artistDialogue.profile(id);
  if(section.isConnected&&html)section.innerHTML=html;
 });
 $('#find-artist').onclick=()=>{drawer.close();window.finder.open('',id)};
 $('#invite').onclick=()=>{drawer.close();if(fromRoster&&!chosen.includes(id))tellArtist(id)};
}
function startNear(){
 if((live||vision.configured)&&inside.active)beginGuide(inside.id);
}
async function beginGuide(id,manual=false){
 if(!manual&&(publicGuide||artistDialogue.pearlPair(id,point[id],party(id))))return;
 if(manual)delete getThread(id).demo;
 await vision.ready;
 if(!ART[id]||!inside.active||inside.id!==id)return;
 const th=getThread(id),lng=lang,key=keyOf(id),speakers=party(id).slice(),s=ART[id].spots[point[id]];
 th.guides??={};th.guideBusy??={};
 if(th.guides[lng]||th.busy||th.guideBusy[lng]||th.lines.length)return;
 const visible=()=>ART[id]&&lng===lang&&keyOf(id)===key;
 const refresh=()=>{if(visible())displayChat(id,true)};
 if(vision.permitted(id)){
  delete th.localPreview;th.guideBusy[lng]=speakers[0];th.guides[lng]=[];th.error='';refresh();
  // Skip transient views while flipping between works or details.
  await new Promise(resolve=>setTimeout(resolve,point[id]===3?360:1350));
  if(!visible()||!inside.active||inside.id!==id){
   delete th.guides[lng];th.guideBusy[lng]=false;refresh();return;
  }
  try{th.guides[lng]=await vision.lines(id,speakers,lng)}
  catch(e){
   delete th.guides[lng];th.error=vision.notice(e.message,id);
   if(visible()&&inside.active&&inside.id===id)toast(th.error);
  }finally{
   th.guideBusy[lng]=false;refresh();if(visible())capture(id,th,key);
  }
  return;
 }
 if(!live||ART[id].custom||point[id]===3){capture(id,th,key);return}
 const lines=th.guides[lng]=[];
 for(const artist of speakers){
  th.guideBusy[lng]=artist;refresh();
  try{
   const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(21000),
     body:JSON.stringify({artist,work:id,variation:artistDialogue.variation(id),stop:point[id],history:lines,question:s.question[lng],detail:s.label[lng],lang:lng?'en':'zh'})});
   if(!response.ok)throw Error();
   const {text}=await response.json();if(!text)throw Error();
   lines.push({speaker:artist,text,provider:'local'});
  }catch{
   delete th.guides[lng];
   th.error=['本轮为预写导览。','This exchange uses the written guide.'][lng];
   break;
  }
 }
 th.guideBusy[lng]=false;refresh();if(visible())capture(id,th,key);
}
function capture(id,th,k){
 if(!ART[id]||th!==getThread(id)||k!==keyOf(id)||th.guideBusy?.[lang]||th.busy)return;
 const lines=initialLines(id).concat(th.lines);
 if(!lines.length)return;
 const note={id,spot:point[id],title:l(ART[id].title),question:detailPrompt(id),token:token(id),lines:lines.map(m=>({name:m.speaker==='user'?t('我','Me'):l(PEOPLE[m.speaker].name),text:m.text}))};
 tourLog.set(id,note);recap();
}
function recap(){
 const cards=[...tourLog.values()];
 $('#recap').innerHTML=`<div class="recollection"><h2>${t('漫游回顾','Your gallery walk')}</h2>
 <p class="sub">${t('每件作品前的最后一段对话。','The last conversation about each work.')}</p>
 <div class="proofs">${cards.map(({id,title,question,lines,token},idx)=>`<div class="proof">
  <button class="proof-art" data-go="work-${id}"><img src="${esc(workSrc(id))}" alt=""><b>${esc(title)}</b></button>
  <p>${esc(question)}</p><div class="excerpt">${lines.map(m=>`<p><b>${esc(m.name)}</b> ${esc(m.text)}</p>`).join('')}</div>
  <button class="text-btn" data-keep="${idx}">${icon(notes.some(n=>n.token===token)?'check':'save')}${t('保存','Keep')}</button></div>`).join('')||goBtn('collection',t('去看展','Explore the collection')+arrow,'text-btn')}</div>
 <div class="choice"><button class="text-btn" data-studio="wall">${t('我的展览','My exhibition')}${arrow}</button><button class="ts-button" data-change="table">${t('去会客厅','Join the table')}${arrow}</button><button class="text-btn" data-chapter="3">${icon('book')}${l(chapters[3])}</button></div></div>`;
}
function keep(i){
 const note=[...tourLog.values()][i];
 if(!note)return;
 if(!notes.some(n=>n.token===note.token)){
  notes.unshift(note);write('notes',notes);markBook();recap();toast(t('已保存到手记','Saved to your journal'));
 }else journal('entries');
}
function changeWork(id){
 if(id==='recap')go('recap');else inside.enter(id);
}
function sketch(){
 sketched=!sketched;
 $('#lobby').classList.toggle('etch',sketched);
 $('#visit-label').textContent=sketched?t('返回油画','Return to color'):t('切换画风','See the sketch');
}
let scrollJob=0;
function stopScroll(){cancelAnimationFrame(scrollJob);scrollJob=0}
function playConnection(){
 stopScroll();
 const origin=scrollY,start=performance.now();
 function tick(now){
  const elapsed=now-start;
  const approach=smooth(elapsed/1360),tip=smooth((elapsed-1570)/500),exit=smooth((elapsed-2190)/970);
  scrollTo(0,origin*(1-approach)+floor*(.88*approach+.18*tip+.57*exit));
  scrollJob=elapsed<3160?requestAnimationFrame(tick):0;
 }
 scrollJob=requestAnimationFrame(tick);
}
function cinematicScroll(top,ms){
 if(motion.matches)return go('artists');
 stopScroll();
 const start=performance.now(),from=scrollY;
 function step(now){
  const p=clamp((now-start)/ms);
  window.scrollTo(0,from+(top-from)*(p*p*(3-2*p)));
  scrollJob=p<1?requestAnimationFrame(step):0;
 }
 scrollJob=requestAnimationFrame(step);
}
for(const evt of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(evt,stopScroll,{passive:true});
$('#palette').onclick=sketch;
$('.visit').onclick=sketch;
$('#laurel').onclick=()=>go('classical');
$('#keyButton').onclick=()=>{
 randomGroup();$('#keyButton').classList.add('unlock');
 setTimeout(()=>{go('artists');$('#keyButton').classList.remove('unlock')},motion.matches?0:450);
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('chapter'in d)chapter(+d.chapter);
 if(d.mode)setMode(d.mode);
 if(d.drop)tellArtist(d.drop);
 if(d.discipline){
   discipline=d.discipline;
   $$('[data-discipline]').forEach(el=>el.setAttribute('aria-pressed',el===b?'true':'false'));
   $$('.guest [data-person]').forEach(el=>el.closest('.guest').hidden=!inDiscipline(el.dataset.person));
   modernReadings.mount();
   $('#company-row').resetGroup();
   measure();
 }
 if(d.change){
  const kind=d.change;setMode(kind,b.closest('#recap')?'salon':kind==='walk'?(inside.active?'work-'+inside.id:'collection'):'salon');
  go('artists');
 }
 if(d.next)changeWork(d.next);
 if('keep'in d)keep(+d.keep);
 if(b.id==='mix')randomGroup();
 if(b.id==='startVisit'){
  const target=rosterReturn||(experience==='walk'?'collection':'salon');
  rosterReturn='';go(target);
 }
});
const smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
let edges=[],lastY=-1,wipe=0;
const sp=$('#spine'),stage=$('.stage'),door=$('.door');
const silhouettes=$$('.stage .figure'),brass=$('#keyButton');
let viewX=.5,viewY=.5,irisX=0,irisY=0;
function mapIndex(){
 edges=[$('.hero-copy h1'),...$$('.chapter-list button')].map((el,i)=>{
  el.style.transform='none';
  const dst=i?$$('#spine div button')[i-1]:$('.home-mark');
  const a=el.getBoundingClientRect(),b=dst.getBoundingClientRect();
  return {el,dx:b.left-a.left,dy:b.top-a.top,scale:Math.min(b.width/a.width,b.height/a.height)};
 });
 lastY=-1;
}
const rim=Array.from({length:226},(_,i)=>{const a=i*Math.PI*2/226;return [Math.cos(a),Math.sin(a),1+Math.sin(7*a)*.048+Math.sin(a*19)*.032+Math.sin(a*39)*.01+Math.random()*.041]});
function stageEffect(y){
 if(!edges.length)return;
 const unit=y/floor,w=innerWidth,h=floor;
 const short=motion.matches;
 const z=short?1:smooth((unit-.035)/.47),meet=smooth((unit-.28)/.62);
 
 const arrive=smooth((unit-.94)/.50);
 sp.classList.toggle('opened',short||unit>.575);
 sp.classList.toggle('ink',$('#header').classList.contains('dark')&&!$('#header').classList.contains('half'));
 sp.classList.toggle("at-table",active==="salon");
 sp.inert=!(short||unit>.575);
 const topNav=$('#header');
 topNav.classList.toggle('reading',unit>.6);
 if(y===lastY)return;
 lastY=y;
 // Keep the index in one piece as it docks along the left edge.
 const compact=w<=850;
 for(const {el,dx,dy,scale} of edges){
  const phase=short||compact?0:smooth((unit-(el.tagName==='BUTTON'?.018:0))/.49);
  el.style.transform=`translate3d(${phase*dx}px,${phase*dy}px,0) scale(${1+phase*(scale-1)})`;
  el.style.opacity=short?'1':compact?String(1-smooth(unit/.28)):unit>.575?'0':'1';
 }
 const cross=compact||short?0:smooth(unit/.27)*(1-smooth((unit-.58)/.29));
 stage.style.setProperty('--index-shade',cross);
 const trace=smooth((unit-.715)/.25);
 const lit=short?0:smooth((unit-.72)/.12)*(1-smooth((unit-.90)/.17));
 silhouettes.forEach(el=>el.classList.toggle('rim',lit>0));
 stage.style.setProperty('--ray-start',(85-trace*129)+'%');
 stage.style.setProperty('--lit',lit);
 stage.style.setProperty('--key-lit',short?0:smooth((unit-1.16)/.125));
 // Hold the brush tip in frame until the glint leaves it, even in portrait.
 viewX=w<=h?.393+.297*smooth((unit-1.14)/.36):.5;
 viewY=.18+.32*smooth((unit-1.14)/.36);
 stage.style.setProperty('--view-x',viewX*100+'%');
 stage.style.setProperty('--view-y',viewY*100+'%');
 const p=short?0:meet;
 stage.style.setProperty('--z',short?0:z);
 stage.style.setProperty('--meet',p);
 stage.style.setProperty('--second',short?0:arrive);
 $('.hero-copy').inert=!short&&unit>(compact?.245:.575);
 $('.hero-bottom').inert=!short&&unit>.32;
 $('#playMotion').hidden=!short&&unit>.26;
 $('#playMotion').style.opacity=short?'1':1-smooth(unit/.26);
 $('.reveal-title').inert=$('#keyButton').inert=!short&&unit<1.24;
 const tx=short?0:clamp((unit-1.24)/.50);
 stage.style.setProperty('--travel',tx);
 window.keyProgress=tx;
 wipe=short?0:clamp((unit-.88)/.57);
 const pull=smooth((unit-.88)/.18)*(1-smooth((unit-1.08)/.28));
 irisX=w*(.50-.09*pull);irisY=h*(.465-.15*pull);
 if(wipe<=0||wipe>=1){door.style.clipPath='none';door.style.visibility=wipe?'visible':'hidden'}
 else{
  door.style.visibility='visible';
  const r=Math.hypot(w,h)*.59*wipe;
  door.style.clipPath='polygon('+rim.map(([x,y,a])=>`${(irisX+x*r*a).toFixed(1)}px ${(irisY+y*r*a).toFixed(1)}px`).join(',')+')';
 }
}
// A single trail ties the two paintings to the key. Every point is reversible on scroll.
function drawBurst(w,h,time){
 const p=scrollY/floor;
 if(p<.72||p>1.36)return;
 const X=w*.5,Y=h*.465,d=Math.hypot(w,h),radius=d*.59*wipe;
 const peak=Math.sin(wipe*Math.PI);
 ctx.save();ctx.globalCompositeOperation='lighter';
 if(peak>0){
  ctx.beginPath();
  for(const [x,y,k] of rim)ctx.lineTo(irisX+x*radius*k,irisY+y*radius*k);
  ctx.closePath();ctx.strokeStyle='rgba(255,243,210,'+peak+')';ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle='rgba(255,245,201,'+peak*.85+')';
  for(let i=0;i<rim.length;i++){
   const [x,y,k]=rim[i],r=k*radius+Math.sin(i*77+time*.001)*16;
   ctx.fillRect(irisX+x*r,irisY+y*r,1+i%2,1+i%2);
  }
 }
 const box=door.firstElementChild.getBoundingClientRect(),key=brass.getBoundingClientRect();
 const fit=Math.max(box.width/1672,box.height/941);
 const penX=box.left+box.width*viewX+(700-1672*viewX)*fit;
 const penY=box.top+box.height*viewY+(226-941*viewY)*fit;
 const endX=key.left+key.width*.5,endY=key.top+key.height*.5;
 const where=q=>{
  const first=smooth((q-.881)/.166),next=smooth((q-1.07)/.15);
  return [X+(penX-X)*first+(endX-penX)*next,
   Y+(penY-Y)*first+(endY-penY)*next-4*next*(1-next)*Math.min(80,h*.085)];
 };
 const light=smooth((p-.73)/.155)*(1-smooth((p-1.21)/.15));
 if(light>0){
  const [lx,ly]=where(p);
  const size=Math.min(320,d*(.039+.119*(1-smooth((p-.894)/.132))))*light;
  const glow=ctx.createRadialGradient(lx,ly,0,lx,ly,size);
  glow.addColorStop(0,'white');glow.addColorStop(.066,'#fffadc');glow.addColorStop(.29,'#ffd49773');glow.addColorStop(1,'#ffe8be00');
  ctx.fillStyle=glow;ctx.fillRect(lx-size,ly-size,2*size,2*size);
  for(let i=0;i<25;i++){
   ctx.globalAlpha=(1-i/25)*light;ctx.strokeStyle='#ffe2ac';ctx.lineWidth=2-i/14;
   ctx.beginPath();ctx.moveTo(...where(p-i*.004));ctx.lineTo(...where(p-(i+1)*.004));ctx.stroke();
  }
  ctx.globalAlpha=light;
  const r=(18+Math.sin(time*.003)*2)*light;
  ctx.translate(lx,ly);ctx.fillStyle='#fff8c8';ctx.beginPath();ctx.moveTo(0,-r*1.6);
  for(let i=0;i<4;i++){ctx.quadraticCurveTo(1,-1,r,0);ctx.rotate(Math.PI/2)}
  ctx.fill();
 }
 ctx.restore();
}


render();status();let checks=0;const pollReady=setInterval(()=>{if(live||++checks>8)clearInterval(pollReady);else status()},3000);
new ResizeObserver(measure).observe($('main'));
document.fonts.ready.then(measure);

// The landscape, foreground and title have independent scroll depths.
const sky=$('#lobby'),canvas=$('#dust'),ctx=canvas.getContext('2d');
const motes=Array.from({length:66},()=>[Math.random(),Math.random(),Math.random()]);
let mouseX=0,mouseY=0,x=0,y=0,loop=0;
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'&&scrollY>floor)return;
 mouseX=e.clientX/innerWidth*2-1;mouseY=e.clientY/innerHeight*2-1;
},{passive:true});
// An aperture in a dark drawing board reveals the landscape before the figures arrive.
sky.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'){mouseX=e.clientX/innerWidth*2-1;mouseY=e.clientY/floor*2-1}
},{passive:true});
for(const type of ['pointerup','pointercancel'])sky.addEventListener(type,e=>{
 if(e.pointerType==='touch')mouseX=mouseY=0;
},{passive:true});
// Portrait opening starts at the point of contact and unfolds into the index.
let opening=innerWidth<=850&&innerHeight>innerWidth&&!location.hash&&scrollY===0;
let openAt;
function openingPose(time){
 if(!opening)return;
 const phase=clamp((time-openAt-1150)/1440);
 if(scrollY>0||phase===1||innerWidth>850||motion.matches){
  opening=false;

  const copy=$('.hero-copy');copy.style.visibility='';copy.style.opacity='';
  lastY=-1;stageEffect(scrollY);
  return;
 }
 const approach=smooth((time-openAt)/870)*(1-smooth(phase));
 stage.style.setProperty('--meet',approach);
 const copy=$('.hero-copy');
 copy.style.visibility=phase<.34?'hidden':'';
 copy.style.opacity=smooth((phase-.34)/.66);
 const peak=smooth((time-openAt-620)/290)*(1-smooth((time-openAt-1110)/410));
 stage.style.setProperty('--lit',peak*.8);
 stage.style.setProperty('--ray-start',(85-129*smooth((time-openAt-620)/700))+'%');
 silhouettes.forEach(el=>el.classList.toggle('rim',peak>0));
 if(peak>0){
  const X=canvas.width/2,Y=canvas.height*.465,R=canvas.width*.29*peak;
  const glow=ctx.createRadialGradient(X,Y,0,X,Y,R);
  glow.addColorStop(0,'#fff');glow.addColorStop(.12,'#fff2b9');glow.addColorStop(1,'#ffe8be00');
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=glow;
  ctx.fillRect(X-R,Y-R,R*2,R*2);ctx.restore();
 }
}
function drawOpening(w,h,time){
 openAt??=time;
 const u=clamp((time-openAt)/1140);
 if(u>=1||scrollY>10){openAt=-2000;return}
 const k=smooth(u),R=Math.hypot(w,h)*(.016+.63*k);
 ctx.save();ctx.translate(w*.5,h*.49);ctx.beginPath();ctx.rect(-w,-h,w*2,h*2);
 const trace=()=>{
  for(let i=0;i<rim.length;i++){const [x,y,r]=rim[i],d=(1+(r-1)*.54)*R;
   if(i)ctx.lineTo(x*d,y*d*.896);else ctx.moveTo(x*d,y*d*.896)}
  ctx.closePath();
 };
 trace();ctx.fillStyle='#080a09';ctx.fill('evenodd');
 ctx.beginPath();trace();ctx.strokeStyle='#ffd39b';ctx.lineWidth=1.7;ctx.shadowColor='#ffb75c';ctx.shadowBlur=14;ctx.stroke();
 ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,248,223,.19)';ctx.lineWidth=.7;
 ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(w,0);ctx.moveTo(0,-h);ctx.lineTo(0,h);ctx.stroke();
 for(let i=1;i<=3;i++){ctx.beginPath();ctx.ellipse(0,0,w*i*.19,w*i*.136,-.2,0,Math.PI*2);ctx.stroke()}
 ctx.restore();
}
function draw(time){
 loop=0;
 if(opening&&(scrollY>0||motion.matches))openingPose(time);
 if(motion.matches || document.hidden || scrollY>sky.offsetHeight)return;
 x+=(mouseX-x)*.048;y+=(mouseY-y)*.048;
 sky.style.setProperty('--mx',x.toFixed(3));sky.style.setProperty('--my',y.toFixed(3));
 if(canvas.width!==innerWidth||canvas.height!==floor){canvas.width=innerWidth;canvas.height=floor}
 const w=canvas.width,h=canvas.height,t=time*.00025;
 ctx.clearRect(0,0,w,h);
 drawOpening(w,h,time);openingPose(time);drawBurst(w,h,time);
 for(const [a,b,r] of motes){
  ctx.fillStyle=`rgba(255,239,177,${(.38+.32*Math.sin(t*4+r*77))*r})`;
  ctx.beginPath();ctx.arc(a*w+9*Math.sin(b*31+t)+x*14*r,((b*3+3-t*(r+.35)*.02)%1+1)%1*h,r*1.6+.2,0,2*Math.PI);ctx.fill();
 }
 loop=requestAnimationFrame(draw);
}
const wake=()=>{if(!loop)loop=requestAnimationFrame(draw)};
window.addEventListener('scroll',wake,{passive:true});
document.addEventListener('visibilitychange',wake);
motion.addEventListener('change',()=>{ctx.clearRect(0,0,canvas.width,canvas.height);wake()});
wake();

