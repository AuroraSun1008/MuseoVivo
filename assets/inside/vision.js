const publicGuide=location.hostname==='aurorasun1008.github.io'?'https://museo-vivo-guide.aurorasun1008.workers.dev':'';
// Only send the selected work. Never capture UI, other works or the visitor's screen.
const vision=(()=>{
 'use strict';
 let configured=!!publicGuide;
 const grants=new Set();
 const ready=(document.documentElement.dataset.hosting==='static'||location.hostname.endsWith('.github.io'))?Promise.resolve():fetch('/api/guide-status',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(data=>{
   configured=data.configured===true;
 }).catch(()=>{});
 const personal=id=>id.startsWith('local_');
 const permitted=id=>configured&&(!personal(id)||grants.has(id));
 function allow(id){
   if(!personal(id)||permitted(id))return true;
   if(!configured||!inside.active||inside.id!==id)return false;
   if(!confirm(t('允许 OpenAI 解读这一件作品吗？会发送缩小的整图、所选局部和本次相关对话。刷新页面后需要重新授权。','Let OpenAI interpret this work? A reduced image, the selected detail and related conversation will be sent. Permission ends on reload.')))return false;
   grants.add(id);
   return true;
 }
 function statusText(id,th){
   if(personal(id)){
     if(th.error)return th.error;
     if(!grants.has(id))return t('仅在此浏览器中 · 尚未发送图片','Browser only · No image sent');
     if(!th.lines.length&&!th.guides?.[lang])return t('已允许解读此作品 · 提问时发送图片','Permission granted · Questions include this image');
   }
   if(publicGuide&&th.error)return th.error;
   if(publicGuide&&!th.busy&&!th.guideBusy?.[lang]&&!th.lines.length&&!th.guides?.[lang]&&permitted(id))return t('预写导览 · 提问时发送给 OpenAI','Written guide · Questions go to OpenAI');
   if(staticGallery)return t('预写导览 · 展示版','Written guide · Preview');
   if(th.guideBusy?.[lang]||th.busy)return permitted(id)&&!th.error?t('OpenAI · 正在解读','OpenAI · Looking closely'):t('本机模型生成中','Local model responding');
   const latest=th.lines.at(-1)?.provider||th.guides?.[lang]?.[0]?.provider;
   if(latest==='openai'&&!th.error)return t('OpenAI · 虚构演绎，可能有误','OpenAI · Imagined dialogue, may contain errors');
   if(personal(id)&&!grants.has(id))return t('本机解读 · 未向 OpenAI 发送图片','Local only · No image sent to OpenAI');
   if(latest==='written')return t('预写导览','Written guide');
   if(th.error||latest==='local')return t('本机解读 · 角色演绎','Local guide · Imagined dialogue');
   return permitted(id)?t('OpenAI · 虚构演绎，可能有误','OpenAI · Imagined dialogue, may contain errors'):
    live?t('本机解读 · 角色演绎，可能有误','Local guide · Imagined dialogue, may contain errors'):
    t('预写导览 · 暂时无法自由追问','Written guide · Free chat unavailable');
 }
 function jpeg(img,x,y,w,h,max){
   const scale=Math.min(1,max/Math.max(w,h)),canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   const ctx=canvas.getContext('2d',{alpha:false});
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.imageSmoothingQuality='high';ctx.drawImage(img,x,y,w,h,0,0,canvas.width,canvas.height);
   return canvas.toDataURL('image/jpeg',.9);
 }
 async function images(id,spot,objectKind){
   const img=document.querySelector('#work-'+id+' [data-flat-art]');
   if(!img)throw Error('missing');
   if(!img.complete||!img.naturalWidth)await img.decode();
   const W=img.naturalWidth,H=img.naturalHeight;
   const x=Math.max(0,Math.min(100,spot.x)),y=Math.max(0,Math.min(100,spot.y));
   // Include enough of a rim, joint or supporting edge to see its curvature.
   const size=Math.min(W,H,Math.max(72,Math.round((objectKind ? .30 : .16)*Math.min(W,H))));
   const X=W*x/100,Y=H*y/100;
   const left=Math.max(0,Math.min(W-size,X-size/2)),top=Math.max(0,Math.min(H-size,Y-size/2));
   return {coords:{x,y,cropX:100*(X-left)/size,cropY:100*(Y-top)/size},
     whole:jpeg(img,0,0,W,H,780),crop:jpeg(img,left,top,size,size,622)};
 }
 function notice(reason,id=''){
   if(personal(id)){
     if(reason==='rejected')return t('图像服务未接受这次请求，未生成点评。','The image service declined this request. No critique was generated.');
     if(reason==='quota'||reason==='busy')return t('图像解读暂达用量上限，请稍后再试。','Image analysis is at capacity. Try again later.');
     if(['object','repeated','incomplete'].includes(reason))return t('这次解读未通过内容检查。可以重试或改选局部。','This reading did not pass our checks. Retry or select another detail.');
     return t('暂时无法解读这张图片，请稍后重试。','Could not interpret this image. Please try again later.');
   }
   if(reason==='object')return t('已切换到本件作品的立体导赏。','Showing the guide to the physical work.');
   if(reason==='repeated')return t('这段与前一处重复了，改用本处导赏。','That reply repeated an earlier stop. Showing this detail’s written guide.');
   const label={quota:['暂达提问或预算上限','Question or budget limit reached'],credentials:['API 授权不可用','OpenAI authorization failed'],
    busy:['OpenAI 暂时繁忙','OpenAI is busy'],network:['OpenAI 连接中断','OpenAI connection interrupted'],
    rejected:['OpenAI 未接受这次请求','OpenAI declined this request']}[reason]||['OpenAI 暂不可用','OpenAI unavailable'];
   return l(label)+t('。本轮改用本机解读。','. Using the local guide for this turn.');
 }
 // Never copy questions, replies or uploads from another thread. Only recall
 // generated opening remarks for this work, group and language.
 function priorStops(id,language,speakers){
   return ART[id].spots.slice(0,3).flatMap((spot,n)=>{
     if(n===point[id])return [];
     const lines=threads.get(keyOf(id,n))?.guides?.[language]||[];
     return speakers.flatMap(speaker=>{
       const text=lines.find(line=>line.speaker===speaker)?.text;
       return text?[{speaker,text}]:[];
     });
   });
 }
 const normalize=text=>text.toLowerCase().replace(/[\s\p{P}]/gu,'');
 function repeated(before,after){
   const a=normalize(before),b=normalize(after);
   const length=/[一-龥]/.test(a)?9:30;
   return a===b||(a.length>=length&&a.slice(0,length)===b.slice(0,length));
 }
 async function lines(id,speakers,language,question='',history=[]){
   if(!permitted(id))throw Error('private');
   const drawing=id!=='salon',a=ART[id],spot=drawing?a.spots[point[id]]:null;
   const body={speakers,variation:drawing?(getThread(id).visit??artistDialogue.round(id)):artistDialogue.variation(id,!!question),lang:language?'en':'zh',kind:!drawing?'salon':personal(id)?'personal':'art',work:id,
     permission:personal(id)&&grants.has(id),intro:!question,duet:true,exchange:!question&&drawing&&speakers.length>1,question,history:history.filter(row=>!row.clueId?.startsWith('local_')&&(!personal(id)||row.provider==='openai'||row.speaker==='user')).slice(-14).map(({speaker,text})=>({speaker,text}))};
   const prior=drawing&&!question?priorStops(id,language,speakers):[];
   if(drawing&&!question){
     const previous=getThread(id).previous?.[language]||[];
     // Include the last reply, which often contains the conclusion. Keep
     // only generated openings, never a visitor's private follow-up.
     const thread=getThread(id);
     thread.pastGuides??={};
     const past=thread.pastGuides[language]??=[];
     if(previous.length&&past[0]!==previous){
       past.unshift(previous);
       past.splice(3);
     }
     prior.unshift(...past.flat().filter(row=>speakers.includes(row.speaker)));
     prior.splice(speakers.length*3);
   }
   if(drawing){
     body.free_point=point[id]===3;
     const objectKind=readingRoom.objectKind(a);
     body.route={stop:point[id],objectKind,
       focus:body.free_point?'':((body.variation?spot.label:spot.question)?.[language]||'').slice(0,160),
       earlier:prior.map(({speaker,text})=>({speaker,text:text.slice(0,100)}))};
     if(!objectKind&&body.free_point&&spot.sampleHex)body.sample_srgb=spot.sampleHex;
     body.label={title:a.title[language],artist:a.full[language],museum:a.museum[language],date:a.date[language],
        medium:a.medium||'',note:museumNotes[id]?.[language]||a.description?.[language]||'',detail:spot.label[language]};
     if(objectKind){
       // Keep institutional evidence distinct from our reading and from the
       // user's choice of a point. The photograph may show a different edition.
       const record=readingRoom.source(a);
       if(body.free_point){
         delete body.label.note;
         delete body.label.detail;
       }else{
         if(record){
           body.label.note=record.fact[language];
           body.label.source=record.source;
           body.label.interpretation=record.value[language];
         }
         body.label.observation=spot.observation[language];
       }
       if(!question)body.question=language?
         'Use the object record as context. Relate the selected feature to the whole physical work, its use, structure or space. Each guest should explain why it matters. Omit photographic color and background.':
         '依据这件作品的资料，从所选部位回到整个立体作品。结合各自的创作方法，解释结构、用途或空间关系为什么值得看。区分事实与解读，略过照片颜色和展墙。';
     }
     if(!objectKind&&!body.free_point&&spot.observation?.[language]){
       body.label.observation=spot.observation[language].slice(0,320);
     }
     if(personal(id)){
       // Personal filenames, author labels and local color heuristics stay in this browser.
       body.label={};
       delete body.route.focus;
       delete body.sample_srgb;
       if(body.intro)body.question='';
     }
     Object.assign(body,await images(id,spot,objectKind));
     if(!permitted(id))throw Error('private');
   }
   if(publicGuide){
     try{body.visitor=localStorage.museoVisitor ||= crypto.randomUUID()}catch{body.visitor='private'}
   }
   const response=await fetch(publicGuide+'/api/guide',{method:'POST',headers:{'Content-Type':'application/json'},
     signal:AbortSignal.timeout(35000),body:JSON.stringify(body)});
   const data=await response.json();
   if(!response.ok||data.provider!=='openai'||!Array.isArray(data.lines))throw Error(data.problem||'network');
   if(body.route?.objectKind&&body.intro&&[data.caption,...data.lines.map(row=>row.text)].some(value=>
     /画面|色块|画布|笔触|色面|浅蓝|灰调|配色|色彩对比|\b(?:brushstrokes?|palette|canvas|color fields?|pale blue|tonal contrast)\b/i.test(value||'')))throw Error('object');
   const order=body.exchange&&speakers.length===2&&data.lines.length===5?[...speakers,...speakers,speakers[0]]:
     body.exchange&&data.lines.length===speakers.length+1?[...speakers,speakers[0]]:speakers;
   if(data.lines.length!==order.length||data.lines.some((r,i)=>r.speaker!==order[i]||typeof r.text!=='string'||!r.text))throw Error('incomplete');
   // Do not pay for another attempt or let a repeated opening displace the
   // written stop. The caller falls back to the point-specific dialogue.
   if(data.lines.slice(0,speakers.length).some(line=>prior.some(previous=>
      previous.speaker===line.speaker&&repeated(previous.text,line.text))))throw Error('repeated');
   return data.lines.map(line=>({...line,provider:'openai',caption:data.caption||''}));
 }
 function disclosure(id){
  if((publicGuide||personal(id))&&id!=='salon'&&permitted(id))return `<button type="button" data-read-detail="${id}" class="allow-vision">${point[id]<2?t('AI 连讲 · 从这里讲到最后一处','AI tour from this stop onward'):t('请同行者解读这里 · AI','Interpret this detail · AI')}</button>`;
  if(!personal(id)||!configured||grants.has(id))return '';
  return `<button type="button" data-allow-vision="${id}" class="allow-vision">${t('允许 OpenAI 看这件作品','Let OpenAI see this work')}</button>`;
 }
 document.addEventListener('click',e=>{
   const detail=e.target.closest('[data-read-detail]')?.dataset.readDetail;
   if(detail){beginGuide(detail,true);return}
   const id=e.target.closest('[data-allow-vision]')?.dataset.allowVision;
   if(!id||!personal(id)||!inside.active||inside.id!==id)return;
   const th=getThread(id);
   if(th.busy||th.guideBusy?.[lang])return;
   if(!allow(id))return;
   document.querySelectorAll('[data-allow-vision="'+id+'"]').forEach(btn=>btn.hidden=true);
   if(!th.lines.length){delete th.guides?.[lang];beginGuide(id,true)}
   else toast(t('这件作品已获允许，下次提问时会附上局部。','Your next question will include this image and its detail.'));
   displayChat(id,true);
 });
 window.addEventListener('artdeleted',e=>grants.delete(e.detail.id));
 return {ready,lines,allow,statusText,disclosure,notice,permitted,personal,get configured(){return configured}};
})();
