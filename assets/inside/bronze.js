// A digital rubbing made locally from contours in the Fangyou photograph.
// This is an interpretive print, never a source image for the close viewer.
window.bronzePrint=(()=>{
 'use strict';
 // Only the paper caption changes language. Keep the ink and the visitor's
 // choice to start over when the exhibition is rebuilt.
 let instance,plates,manual,auto=true;
 const PW=1050,PH=1392;
 const bitmap=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 function randomNumbers(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
 // The handle and the side rings have open centres.
 const outline=new Path2D('M106 213Q79 65 231 66Q411 54 399 184L391 285L394 320Q435 361 401 384L408 396L415 420L424 450L419 476L405 478L398 519L406 533L377 597L365 597L347 617L359 679Q356 691 158 686L154 644L165 617L148 600L139 600Q114 554 102 502L95 489L104 483L95 444L88 423L99 417L110 399L111 385Q71 355 115 322L117 295ZM129 239L137 233L139 216L191 158L199 168L236 168L236 151L228 151Q230 110 256 110Q276 108 280 152L267 153L268 167L310 169L314 156L356 201L360 214L375 231Q386 148 343 116Q322 87 243 87Q82 79 129 239ZM110 351L114 333L120 355L129 356L124 375Q109 365 110 351ZM392 340L395 349L394 360L388 367L382 356ZM134 245L142 252L142 291L137 302ZM369 246L374 242L375 297L369 294Z');
 function tools(img){
   if(plates)return plates;
   const w=1064,h=1492,source=bitmap(w,h),ctx=source.getContext('2d',{willReadFrequently:true});
   ctx.scale(2,2);ctx.clip(outline,'evenodd');ctx.drawImage(img,0,0,532,746);
   const pixel=ctx.getImageData(0,0,w,h),d=pixel.data,shade=new Uint8Array(w*h);
   const noise=randomNumbers(7813);
   for(let j=0;j<shade.length;j++)shade[j]=.25*d[4*j]+.59*d[4*j+1]+.16*d[4*j+2];
   if(!d[(745*w+520)*4+3])throw Error('Empty impression');
   // Local contrast under two different fibre lengths brings out the raised
   // lines. Texture and negative spaces stay aligned with the photograph.
   for(let j=w*10;j<shade.length-w*10;j++){
     if(!d[4*j+3])continue;
     let slope=0,weight=0;
     for(const i of [3,8]){
       const b=i*w;
       slope+=Math.abs(shade[j+i]-shade[j-i])+Math.abs(shade[j+b]-shade[j-b]);
       weight+=(shade[j+i]+shade[j-i]+shade[j+b]+shade[j-b])*.25;
     }
     const high=shade[j]-weight*.5;
     const y=clamp(.41+(shade[j]-77)*.0025+high*.012+slope*.0011);
     const density=clamp((y-.45)*4.7+.42+(noise()-.5)*.95);
     d[j*4]=23;d[j*4+1]=38;d[j*4+2]=35;d[j*4+3]*=density;
   }
   const transfer=bitmap(w,h);
   transfer.getContext('2d').putImageData(pixel,0,0);
   const ink=bitmap(PW,PH);
   ink.getContext('2d').drawImage(transfer,87,60,876,1229);
   plates={source,ink};
   return plates
 }
 function stock(){
   const paper=bitmap(PW,PH),c=paper.getContext('2d'),noise=randomNumbers(1247);
   const grad=c.createRadialGradient(544,531,56,620,770,1000);
   grad.addColorStop(0,'#fff9dc');grad.addColorStop(.74,'#eedfbb');grad.addColorStop(1,'#c8a778');
   c.fillStyle=grad;c.fillRect(0,0,PW,PH);
   for(let i=0;i<117000;i++){
     c.fillStyle=i%3?'#714a290d':'#fffad34a';
     c.fillRect(noise()*PW,noise()*PH,1+5*noise(),.32+2.6*noise())
   }
   c.lineWidth=1.8;c.strokeStyle='#83694c';
   c.strokeRect(37,37,PW-74,PH-74);c.strokeRect(45,45,PW-90,PH-90);
   for(const [x,y,a] of [[46,46,0],[1004,46,1],[1004,1346,2],[46,1346,3]]){
     c.save();c.translate(x,y);c.rotate(a*Math.PI/2);
     c.stroke(new Path2D('M0 66H16V16H66V33H31V66H46V47H80V0M0 80H80V62H62V80'));c.restore()
   }
   c.fillStyle='#252a23';c.font='59px "Songti SC",serif';c.textAlign='center';
   for(const [i,k] of [...'方卣'].entries())c.fillText(k,884,221+74*i);
   c.fillStyle='#a43a25';c.fillRect(847,341,74,77);c.strokeStyle='#fff1d0';c.strokeRect(853,347,62,65);
   c.font='44px "Songti SC",serif';c.fillStyle='#ffeed3';c.fillText('商',884,395);
   c.fillStyle='#29271e';c.font='italic 500 45px Georgia,serif';c.textAlign='left';
   c.fillText(t('青铜方卣','Fangyou'),111,1233);
   c.font='24px "Instrument Sans","PingFang SC",sans-serif';
   c.fillText(t('画外  ·  数字拓印习作','Museo Vivo  ·  Digital rubbing'),111,1280);
   c.textAlign='right';c.font='21px "Instrument Sans","PingFang SC",sans-serif';
   c.fillText(t('克利夫兰艺术博物馆  ·  1963.103','The Cleveland Museum of Art  ·  1963.103'),PW-110,1280);
   return paper;
 }
 function pad(){
   const tip=bitmap(220,220),c=tip.getContext('2d'),noise=randomNumbers(911);
   const g=c.createRadialGradient(110,110,4,110,110,105);
   g.addColorStop(0,'black');g.addColorStop(.63,'#000d');g.addColorStop(1,'#0000');
   c.fillStyle=g;c.fillRect(0,0,220,220);
   c.globalCompositeOperation='destination-out';
   for(let i=0;i<3100;i++){
     c.fillStyle='rgba(0,0,0,'+(.7*noise())+')';c.fillRect(noise()*220,noise()*220,noise()*5,noise()*6);
   }
   return tip
 }
 function mount(sky){
   instance?.dispose();
   const field=sky.querySelector('.scene-field'),img=field.querySelector('.sky-art');
   const front=document.createElement('div'),surface=document.createElement('div'),ui=document.createElement('div');
   front.className='rub-stage';surface.className='rubbing-surface';ui.className='material-ui print-tools';
   const desk=document.createElement('div');
   desk.className='print-desk';
   const page=bitmap(PW,PH),art=bitmap(PW,PH),mask=bitmap(PW/2,PH/2);
   manual??=bitmap(PW/2,PH/2);
   const c=page.getContext('2d',{alpha:false}),press=art.getContext('2d'),wet=mask.getContext('2d'),hand=manual.getContext('2d');
   const pointer=document.createElement('i');
   pointer.className='ink-pad';pointer.setAttribute('aria-hidden','true');
   page.setAttribute('role','img');page.setAttribute('aria-label',t('商代方卣数字拓片','Digital rubbing of the Shang fangyou'));
   surface.append(page,pointer);surface.inert=ui.inert=true;
   ui.innerHTML=`<div class="caption"><em>${t('拓下鸟纹','A pair of birds')}</em><small>${t('在纸上涂抹，找出两只相对的鸟','Rub the paper to reveal the facing birds')}</small></div>
     <button type="button" data-reset>${t('重拓','Start over')}</button>
     <button type="button" data-finish>${t('拓满','Fill in')}</button>
     <button type="button" data-save>${t('保存拓片','Save print')}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg></button>`;
   if(matchMedia('(pointer:coarse)').matches){
     ui.querySelector('small').textContent=t('纸上涂抹找双鸟，纸外滑动翻页','Rub to find both birds. Swipe outside to scroll.');
   }
   field.append(front);desk.append(surface,ui);sky.append(desk);
   let ready=false,destroyed=false,pending=false,pressing,base,tip,score=-1,local=-6,last,job=0;
   const done=ui.querySelector('[data-finish]'),save=ui.querySelector('[data-save]');
   function print(){
     job=0;if(destroyed||!ready)return;
     wet.clearRect(0,0,mask.width,mask.height);
     if(auto){
       // A reversible series of overlapping daubs, leaving a pause for a hand.
       for(let n=0;n<score;n++){
         const t=n/107,a=t*31.9-.3;
         const x=264+179*Math.cos(a)*Math.sqrt(t),y=334+366*Math.sin(a)*Math.sqrt(t);
         wet.drawImage(tip,x-83,y-88,166,182)
       }
       if(score>95){wet.globalAlpha=smooth((score-95)/12);wet.fillRect(0,0,mask.width,mask.height);wet.globalAlpha=1}
     }
     wet.drawImage(manual,0,0);
     press.globalCompositeOperation='source-over';press.clearRect(0,0,PW,PH);press.drawImage(plates.ink,0,0);
     press.globalCompositeOperation='destination-in';press.drawImage(mask,0,0,PW,PH);
     c.drawImage(base,0,0);c.drawImage(art,0,0);
   }
   function request(){if(!job)job=requestAnimationFrame(print)}
   function reveal(u,v){
     hand.drawImage(tip,u-64,v-65,128,130);request()
   }
   function point(e){
     const r=surface.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     pointer.style.left=x*100+'%';pointer.style.top=y*100+'%';
     if(e.pointerId!==pressing)return;
     const u=x*mask.width,v=y*mask.height;
     if(last){
       const count=Math.ceil(Math.hypot(u-last[0],v-last[1])/20);
       for(let i=1;i<count;i++)reveal(last[0]+(u-last[0])*i/count,last[1]+(v-last[1])*i/count)
     }
     reveal(u,v);last=[u,v]
   }
   surface.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0||!ready||surface.inert)return;
     // Pick up the exact impression on display when the visitor takes over.
     if(auto){
       if(job){cancelAnimationFrame(job);print()}
       hand.drawImage(mask,0,0);auto=false;
     }
     pressing=e.pointerId;surface.setPointerCapture(pressing);surface.classList.add('pressing');point(e)
   });
   surface.addEventListener('pointermove',point);
   surface.addEventListener('lostpointercapture',()=>{last=null;pressing=null;surface.classList.remove('pressing')});
   ui.querySelector('[data-reset]').onclick=()=>{
     auto=false;hand.clearRect(0,0,mask.width,mask.height);request()
   };
   done.onclick=()=>{auto=false;hand.fillRect(0,0,mask.width,mask.height);request()};
   save.onclick=()=>{
     if(!ready)return;
     if(job){cancelAnimationFrame(job);print()}
     const a=document.createElement('a');
     a.href=page.toDataURL('image/png');a.download='Museo-Vivo-Fangyou.png';
     document.body.append(a);a.click();a.remove();
   };
   async function prepare(){
     if(pending||ready||destroyed)return;
     // A lazy image can still change source on entry in WebKit, aborting
     // decode(). Resume on load even if the reader never scrolls again.
     if(!img.complete||!img.naturalWidth){
       if(img.loading==='lazy')img.loading='eager';
       return
     }
     pending=true;
     try{
       await img.decode();
       if(destroyed)return;
       const {source,ink}=tools(img);
       const form=bitmap(source.width,source.height),ground=bitmap(PW,PH);
       form.className='fangyou';ground.className='birds';
       for(const [el,src] of [[form,source],[ground,ink]]){
         el.getContext('2d').drawImage(src,0,0);el.setAttribute('aria-hidden','true');front.append(el)
       }
       base=stock();tip=pad();ready=true;sky.classList.add('brass-ready');move(local)
     }catch{pending=false}
   }
   function move(v){
     local=v;
     if(local< -1.4||local>2.8)return;
     if(!ready){prepare();return}
     const still=motion.matches;
     const a=still?0:smooth((v-.16)/.64);
     const opacity=still?1:smooth((v-.48)/.24)*(1-smooth((v-1.58)/.24));
     sky.style.setProperty('--etch',a.toFixed(4));
     sky.style.setProperty('--rub',opacity.toFixed(4));
     // Keep native scrolling until the tilted paper lies flush with its hit area.
     surface.inert=ui.inert=!still&&(v<.8||opacity<.65);
     const next=!auto?0:still?12:Math.round(12*smooth((v-.51)/.31)+95*smooth((v-1.06)/.424));
     if(next!==score){score=next;request()}
   }
   const loaded=()=>move(local);
   img.addEventListener('load',loaded);
   instance={move,dispose(){destroyed=true;img.removeEventListener('load',loaded);cancelAnimationFrame(job)}};
 }
 return {mount,move:v=>instance?.move(v)};
})();
