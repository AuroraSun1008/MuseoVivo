// A local commonplace book. Never add saved passages to a guide request.
window.quoteJournal=(()=>{
 'use strict';
 const key='quotes';
 const text=s=>typeof s==='string'?s:'';
 const pair=x=>Array.isArray(x)?[text(x[0]),text(x[1])]:[text(x),text(x)];
 const valid=q=>q&&roster.includes(q.artist)&&text(q.line).trim()&&text(q.reply).includes(q.line)
    &&text(q.work)&&['title','detail'].every(k=>Array.isArray(q[k])&&q[k].length===2&&q[k].every(s=>typeof s==='string'));
 function fromStore(){
   const raw=read(key,[]);
   return Array.isArray(raw)?raw.filter(valid):[];
 }
 let saved=fromStore(),temporary=false,choices=[],draft=null,question='';
 // Older entries only stored the bilingual label. New ones also identify
 // the point, so identical replies at different spots keep their own context.
 const sameSource=(a,b)=>a.work===b.work&&a.artist===b.artist&&
   (a.spot!=null&&b.spot!=null?a.spot===b.spot:a.detail.every((s,i)=>s===b.detail[i]));
 const current=q=>saved.find(s=>sameSource(q,s)&&q.line===s.line);
 const name=q=>l(PEOPLE[q.artist].full);
 const label=q=>[l(q.title),l(q.detail)].filter(Boolean).join(' · ');
 const source=q=>q.ai?t('AI 模拟解读','Imagined AI interpretation'):t('预写模拟解读','Scripted interpretation');
 const origins=new WeakMap();
 function mark(button,work,msg,pointInfo=inside.spotInfo(work)){
   origins.set(button,{work,artist:msg.speaker,reply:msg.text,...pointInfo});
   refreshMark(button);
 }
 function refreshMark(button){
   const origin=origins.get(button);
   if(!origin)return;
   const found=saved.some(q=>sameSource(q,origin)&&q.reply===origin.reply);
   button.classList.toggle('has-quote',found);
   button.title=found?t('已收藏本条回复中的句子','A line from this reply is saved'):t('收藏一句','Save a line');
 }
 function refreshBookmarks(){
   markBook();
   for(const b of $$('.save-line'))refreshMark(b);
 }
 const notice=()=>t('以下为模拟对话，并非艺术家原话。','These lines come from imagined conversations.');
 const privacy=()=>temporary?t('浏览器未能保存更改，请在离开前下载。','Changes are temporary. Download before leaving.'):t('仅保存在此浏览器。','Stored in this browser only.');
 const status=()=>'<div class="q-status" role="status" aria-live="polite"></div>';
 function announce(message){
   const region=$('.q-status',drawer);
   if(region)region.textContent=message;
 }
 function persist(){
   temporary=!write(key,saved);
   refreshBookmarks();
   for(const el of $$('.q-privacy',drawer))el.textContent=privacy();
 }
 function sentences(reply){
   let parts;
   try{
     const seg=new Intl.Segmenter(t('zh','en'),{granularity:'sentence'});
     parts=Array.from(seg.segment(reply),s=>s.segment);
   }catch{
     parts=reply.match(/.*?(?:[。？！!?…]+[”’」』）"']*|[.]+[”’"')]*(?=\s|$)|\n|$)/gu)||[reply];
   }
   // Keep original marks and whitespace inside each passage, including decimals
   // and closing quotation marks. Some engines treat "Dr." as a whole sentence.
   const lines=[];
   for(const s of parts){
     if(!s.trim())continue;
     if(/\b(?:Mr|Mrs|Ms|Dr|Prof|St|e\.g|i\.e)\.\s*$/i.test(lines.at(-1)))lines[lines.length-1]+=s;
     else lines.push(s);
   }
   return [...new Set(lines.map(s=>s.trim()).filter(Boolean))];
 }
 function byline(q){
   return `<div class="q-by">${face(q.artist)}<div><strong>${esc(name(q))}</strong>
     <small>${esc(label(q))}</small><small class="q-origin">${source(q)}</small></div></div>`;
 }
 function show(title,html,part){
   panel(title,html);drawer.classList.add('q-book',part);drawer.scrollTop=0;
   const heading=$('.dialog-title h2',drawer);heading.id='quote-title';heading.tabIndex=-1;
   drawer.setAttribute('aria-labelledby',heading.id);
   heading.focus({preventScroll:true});
 }
 function release(){
   choices=[];draft=null;question='';
   if(drawer.getAttribute('aria-labelledby')==='quote-title')drawer.removeAttribute('aria-labelledby');
 }
 drawer.addEventListener('close',()=>{if(!drawer.open)release()});
 function updateChoices(){
   for(const b of $$('[data-pick-line]',drawer)){
     const line=choices[+b.dataset.pickLine],found=current({...draft,line});
     b.setAttribute('aria-pressed',String(!!found));
     $('.q-ribbon',b).innerHTML=icon(found?'check':'save');
     b.title=found?t('已收藏','Saved'):t('收藏这句','Save this line');
   }
   const n=$('.q-total',drawer);if(n)n.textContent=saved.length;
 }
 function pick(id,msg,prior,pointInfo=inside.spotInfo(id)){
   if(!msg||!roster.includes(msg.speaker)||!text(msg.text).trim())return;
   const table=id==='salon',art=ART[id];
   const prompt=prior.slice().reverse().find(r=>r.speaker==='user');
   question=text(prompt?.text);
   draft={artist:msg.speaker,work:id,title:pair(table?nav.salon:art?.title),
     ...pointInfo,reply:msg.text,
     ai:msg.provider==='openai'||msg.provider==='local'};
   choices=sentences(msg.text);
   show(t('收藏一句','Save a line'),`
     ${byline(draft)}
     <p class="q-caption">${t('点选喜欢的句子，一并保留本条回复。','Choose a sentence to save it with this reply.')} <span class="q-privacy">${privacy()}</span></p>
     ${question?`<label class="q-opt"><input type="checkbox" id="q-include">${t('同时保存我的问题','Include my question')}</label>`:''}
     <div class="q-choices">${choices.map((line,i)=>`<button type="button" data-pick-line="${i}"><span>${esc(line)}</span><span class="q-ribbon"></span></button>`).join('')}</div>
     ${status()}
     <button class="q-jump" data-q-section="lines">${t('查看收藏句','View saved lines')} <span class="q-total"></span> ${arrow}</button>`,'q-pick');
   updateChoices();
 }
 function keep(index){
   if(!draft||!choices[index])return;
   const entry={...draft,line:choices[index]};
   if(current(entry)){announce(t('这句已经收进手记。','Already in your journal.'));return}
   if($('#q-include',drawer)?.checked)entry.question=question;
   saved.unshift(entry);persist();updateChoices();
   announce(temporary?privacy():t('已收藏到漫游手记。','Saved to your journal.'));
 }
 function context(q){
   const i=q.reply.indexOf(q.line);
   const before=q.reply.slice(0,i),after=q.reply.slice(i+q.line.length);
   return `<details class="q-context"><summary>${t('查看上下文','Read in context')}</summary>
     ${text(q.question)?`<p><b>${t('我','Me')}</b> ${esc(q.question)}</p>`:''}
     <p>${esc(before)}<mark>${esc(q.line)}</mark>${esc(after)}</p></details>`;
 }
 function item(q,i){
   return `<article class="q-leaf" data-q-row="${i}">
    ${byline(q)}
    <blockquote>${esc(q.line)}</blockquote>
    ${context(q)}
    <div class="q-actions">
     <button data-q-action="copy">${t('复制','Copy')}</button>
     <button data-q-action="download">${t('下载','Download')}</button>
     <button data-q-action="ask">${t('移除','Remove')}</button>
    </div>
    <div class="q-confirm" hidden>${t('从手记移除这句？','Remove this line?')}
     <button data-q-action="cancel">${t('保留','Keep')}</button>
     <button data-q-action="remove">${t('移除','Remove')}</button></div>
    <div class="q-feedback" role="status"></div>
   </article>`;
 }
 function page(){
   return `<p class="q-caption"><span class="q-privacy">${privacy()}</span> ${notice()}</p>${status()}`+
     (saved.length?`<button class="text-btn q-all" data-download-lines>${t('下载全部收藏句','Download all lines')} ${icon('down')}</button>
       <div class="q-pages">${saved.map(item).join('')}</div>`:
     `<div class="empty">${icon('save')}<p>${t('还没有收藏句。','No saved lines yet.')}</p>
      ${t('在作品气泡或围桌漫谈里点「收藏一句」，留下打动你的话。','Choose “Save a line” beside an artist’s reply in the gallery or at the table.')}</div>`+
       goBtn('collection',t('去看展','Visit the gallery')+arrow,'ts-button'));
 }
 function open(tab,entries){
   release();
   const lines=tab==='lines'||(tab!=='entries'&&(saved.length||!notes.length));
   show(t('漫游手记','My journal'),`<div class="q-tabs">
     <button data-q-section="lines" aria-pressed="${!!lines}">${t('收藏句','Saved lines')} <small>${saved.length}</small></button>
     <button data-q-section="entries" aria-pressed="${!lines}">${t('整段对话','Conversations')} <small>${notes.length}</small></button>
   </div>${lines?page():entries}`,lines?'q-lines':'q-entries');
 }
 function citation(q){
   return [q.line,'— '+name(q)+' · '+source(q),label(q)].join('\n');
 }
 function download(list){
   const content=['Museo Vivo',notice(),...list.map(q=>[citation(q),text(q.question)&&t('我的问题','My question')+'\n'+q.question,
     q.line!==q.reply.trim()&&t('完整回复','Full reply')+'\n'+q.reply].filter(Boolean).join('\n\n'))].join('\n\n');
   const href=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}));
   const a=document.createElement('a');a.href=href;a.download='Museo-Vivo-Lines.txt';
   drawer.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1800);
 }
 async function copy(q,row){
   const output=$('.q-feedback',row);
   try{
     await navigator.clipboard.writeText(citation(q));
     output.textContent=t('已复制原句及模拟解读说明。','Copied with the interpretation credit.');
   }catch{
     output.textContent=t('请手动复制选中的文字。','Copy the selected text below.');
     const area=document.createElement('textarea');area.readOnly=true;area.value=citation(q);
     area.setAttribute('aria-label',t('复制原句','Copy line'));output.append(area);area.focus();area.select();
   }
 }
 drawer.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;
   if(d.qSection){journal(d.qSection);return}
   if('pickLine' in d){keep(+d.pickLine);return}
   if('downloadLines' in d){download(saved);return}
   if(!d.qAction)return;
   const row=b.closest('[data-q-row]'),i=+row.dataset.qRow,q=saved[i];
   if(!q)return;
   if(d.qAction==='copy')copy(q,row);
   if(d.qAction==='download')download([q]);
   if(d.qAction==='ask'||d.qAction==='cancel'){
     const confirm=d.qAction==='ask';
     $('.q-actions',row).hidden=confirm;$('.q-confirm',row).hidden=!confirm;
     $(confirm?'[data-q-action=cancel]':'[data-q-action=ask]',row).focus({preventScroll:true});
   }
   if(d.qAction==='remove'){
     const y=drawer.scrollTop;
     saved.splice(i,1);persist();journal('lines');
     drawer.scrollTop=y;
     announce(temporary?privacy():t('已从手记移除。','Line removed.'));
   }
 });
 window.addEventListener('storage',e=>{
   if(temporary||(e.key!==null&&e.key!=='mv1-'+key))return;
   saved=fromStore();refreshBookmarks();
   if(!drawer.open)return;
   if(drawer.classList.contains('q-pick'))updateChoices();
   if(drawer.classList.contains('q-lines'))journal('lines');
   if(drawer.classList.contains('q-entries'))$('.q-tabs button small',drawer).textContent=saved.length;
 });
 return {get count(){return saved.length},pick,open,mark};
})();
markBook();
