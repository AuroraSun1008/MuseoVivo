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
 function statusText(id,th){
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
 async function images(id,spot){
   const img=document.querySelector('#work-'+id+' [data-flat-art]');
   if(!img)throw Error('missing');
   if(!img.complete||!img.naturalWidth)await img.decode();
   const W=img.naturalWidth,H=img.naturalHeight;
   const x=Math.max(0,Math.min(100,spot.x)),y=Math.max(0,Math.min(100,spot.y));
   const size=Math.min(W,H,Math.max(72,Math.round(.16*Math.min(W,H))));
   const X=W*x/100,Y=H*y/100;
   const left=Math.max(0,Math.min(W-size,X-size/2)),top=Math.max(0,Math.min(H-size,Y-size/2));
   return {coords:{x,y,cropX:100*(X-left)/size,cropY:100*(Y-top)/size},
     whole:jpeg(img,0,0,W,H,780),crop:jpeg(img,left,top,size,size,622)};
 }
 function notice(reason){
   const label={quota:['暂达提问或预算上限','Question or budget limit reached'],credentials:['API 授权不可用','OpenAI authorization failed'],
    busy:['OpenAI 暂时繁忙','OpenAI is busy'],network:['OpenAI 连接中断','OpenAI connection interrupted'],
    rejected:['OpenAI 未接受这次请求','OpenAI declined this request']}[reason]||['OpenAI 暂不可用','OpenAI unavailable'];
   return l(label)+t('。本轮改用本机解读。','. Using the local guide for this turn.');
 }
 async function lines(id,speakers,language,question='',history=[]){
   if(!permitted(id))throw Error('private');
   const drawing=id!=='salon',a=ART[id],spot=drawing?a.spots[point[id]]:null;
   const body={speakers,lang:language?'en':'zh',kind:!drawing?'salon':personal(id)?'personal':'art',work:id,
     permission:personal(id)&&grants.has(id),intro:!question,exchange:!question&&drawing&&speakers.length>1,question,history:history.slice(-14).map(({speaker,text})=>({speaker,text}))};
   if(drawing){
     body.free_point=point[id]===3;
     if(body.free_point&&spot.sampleHex)body.sample_srgb=spot.sampleHex;
     body.label={title:a.title[language],artist:a.full[language],museum:a.museum[language],date:a.date[language],
        medium:a.medium||'',note:museumNotes[id]?.[language]||a.description?.[language]||'',detail:spot.label[language]};
     Object.assign(body,await images(id,spot));
   }
   if(publicGuide){
     try{body.visitor=localStorage.museoVisitor ||= crypto.randomUUID()}catch{body.visitor='private'}
   }
   const response=await fetch(publicGuide+'/api/guide',{method:'POST',headers:{'Content-Type':'application/json'},
     signal:AbortSignal.timeout(35000),body:JSON.stringify(body)});
   const data=await response.json();
   if(!response.ok||data.provider!=='openai'||!Array.isArray(data.lines))throw Error(data.problem||'network');
   const order=body.exchange&&data.lines.length===speakers.length+1?[...speakers,speakers[0]]:speakers;
   if(data.lines.length!==order.length||data.lines.some((r,i)=>r.speaker!==order[i]||typeof r.text!=='string'||!r.text))throw Error('incomplete');
   return data.lines.map(line=>({...line,provider:'openai',caption:data.caption||''}));
 }
 function disclosure(id){
  if(publicGuide&&id!=='salon'&&permitted(id))return `<button type="button" data-read-detail="${id}" class="allow-vision">${t('请同行者解读这里 · AI','Interpret this detail · AI')}</button>`;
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
   if(!confirm(t('本次页面停留期间，允许把这件作品的缩略图、选中局部、作品信息和相关对话发给 OpenAI 进行解读？刷新后需重新允许。','Send a reduced image of this work, the selected detail, its label and related messages to OpenAI for analysis? Permission expires when this page reloads.')))return;
   grants.add(id);
   document.querySelectorAll('[data-allow-vision="'+id+'"]').forEach(btn=>btn.hidden=true);
   if(!th.lines.length){delete th.guides?.[lang];beginGuide(id,true)}
   else toast(t('这件作品已获允许，下次提问时会附上局部。','Your next question will include this image and its detail.'));
   displayChat(id,true);
 });
 window.addEventListener('artdeleted',e=>grants.delete(e.detail.id));
 return {ready,lines,statusText,disclosure,notice,permitted,personal,get configured(){return configured}};
})();
