// Interactive exhibition sheets. Only artwork records go into the close viewer.
(()=>{
 'use strict';
 const el=(tag,name,markup='')=>{
   const node=document.createElement(tag);
   node.className=name;
   if(markup)node.innerHTML=markup;
   return node;
 };
 const arrow=()=>'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 2v23m-9-9 9 9 9-9"/></svg>';
 const progress=(x,lo,hi)=>smooth((x-lo)/(hi-lo));
 function sheet(sky,action){
   const zone=sky.parentElement,field=sky.querySelector('.scene-field'),img=field.querySelector('.sky-art');
   const print=el('div','study-print'),wall=el('div','studio-wall');
   wall.setAttribute('aria-hidden','true');
   const surface=el('div','study-surface');
   print.append(img);surface.append(wall,print);field.replaceChildren(surface);
   const enter=el('button','try-study',action+arrow());
   const desk=el('div','studio-task');
   const back=el('button','back-study','<span aria-hidden="true">↑</span> '+t('回到展签','Back to label'));
   sky.append(enter,desk,back);
   const original=sky.querySelector('.sky-credit');
   let staticMode=false,draw=()=>{};
   function change(inside){
     if(motion.matches){
       staticMode=inside;move(0);
     }else{
       const start=zone.getBoundingClientRect().top+scrollY;
       scrollTo({top:start+(inside ? .79*innerHeight : 0),behavior:'smooth'});
     }
   }
   const firstControl=()=>desk.querySelector('button,input');
   let pendingFocus=null;
   enter.onclick=e=>{pendingFocus=e.detail===0?firstControl():null;change(true)};
   back.onclick=e=>{pendingFocus=e.detail===0?enter:null;change(false)};
   function move(local){
     const reduced=motion.matches;
     const p=reduced?(staticMode?1:0):progress(local,.05,.73);
     const q=reduced?p:progress(local,.35,.69);
     const a=reduced?1:progress(local,-.64,-.03);
     const leave=reduced?0:progress(local,1.22,1.50);
     const value=(name,n)=>sky.style.setProperty('--'+name,n.toFixed(4));
     value('unfold',p);value('studio',q);value('entering',a);value('closing',leave);
     const show=q>.65&&leave<.48;
     desk.inert=back.inert=!show;
     enter.inert=p>.55||a<.4;
     sky.classList.toggle('static-study',reduced&&staticMode);
     original.inert=reduced&&staticMode;
     if(pendingFocus && (pendingFocus===enter?!enter.inert:show)){
       pendingFocus.focus({preventScroll:true});
       pendingFocus=null;
     }
     draw(p,q,a,leave);
   }
   return {wall,print,desk,move,draw:fn=>{draw=fn}};
 }
 function grid(sky){
   const x=sheet(sky,t('试着移一条线','Move a line'));
   x.wall.innerHTML='<i class="red-strip"></i><i class="blueprint"></i><i class="yellow-strip"></i><i class="grid-rail"></i><i class="grid-anchor"></i>';
   x.print.insertAdjacentHTML('beforeend',`<div class="study-grid" aria-hidden="true">
     <i class="sg-red"></i><i class="sg-gold"></i><i class="sg-blue"></i><i class="sg-v"></i>
     <i class="sg-h"></i><i class="sg-side"></i><i class="sg-bottom"></i>
     <span class="shift-knob">↔</span>
   </div>`);
   const title=t('构成练习','Composition study');
   x.desk.innerHTML=`<label class="grab-grid"><input type="range" min="0" max="100" value="27" aria-label="${t('左右移动黑线','Move the vertical line')}"></label>
     <div class="grid-legend"><div><small>${title}</small>
     <p>${t('左右拖动黑线，感受红色与留白的轻重。','Slide the black line. When does the red outweigh the white?')}</p></div>
     <button class="grid-reset">${t('复位','Reset')} ↺</button></div>`;
   const line=x.desk.querySelector('input');
   let manual=null;
   function set(value){
     line.value=String(value);
     sky.style.setProperty('--rule',(.13+.63*value/100).toFixed(4));
   }
   line.oninput=()=>{manual=+line.value;set(manual)};
   x.desk.querySelector('button').onclick=()=>{manual=18;set(manual)};
   x.draw((p,q)=>{if(manual===null)set(Math.round(18+34*progress(q,.02,.995)))});
   return x;
 }
 function dada(sky){
   const x=sheet(sky,t('你会让它参展吗？','Would you show it?'));
   x.wall.innerHTML=`<div class="dada-broadside"><img loading="lazy" alt="" src="assets/library/nga_154076.jpg"></div>
     <span class="dada-type">Da<span>d</span>a</span><i class="torn-red"></i>`;
   x.print.insertAdjacentHTML('beforeend',`<span class="neg-label" aria-hidden="true">${t('斯蒂格利茨摄','A. Stieglitz')} &nbsp; / &nbsp; 1917</span><i class="tape"></i>`);
   const card=el('div','jury-card',`<div class="jury-city"><b>${t('纽约','New York')}</b><span>1917</span></div>
    <small>${t('你的策展选择','Your exhibition')}</small>
    <h3>${t('展出这件作品吗？','Would you show it?')}</h3>
    <div class="jury-options"><button aria-pressed="false">${t('展出','Exhibit')}</button>
     <button aria-pressed="false">${t('不展出','Decline')}</button>
     <span class="jury-stamp" aria-hidden="true"></span></div>
    <p aria-live="polite">${t('有人送来一件小便器，瓷面写着“R. Mutt”。这一行字，足以改变它的身份吗？','A urinal arrives signed “R. Mutt.” Is the signature enough to change what you see?')}</p>`);
   x.desk.append(card);
   const result=card.querySelector('p'),stamp=card.querySelector('.jury-stamp');
   const choices=[...card.querySelectorAll('button')];
   const hang=el('button','jury-hang',t('去布置我的展览 →','Arrange my exhibition →'));
   hang.dataset.studio='wall';hang.hidden=true;card.append(hang);
   card.refreshDecision=()=>{
     const i=curator.chosen('dada_fountain')?0:curator.declined('dada_fountain')?1:-1;
     hang.hidden=i!==0;
     if(i<0)return;
     choices.forEach(b=>b.setAttribute('aria-pressed',String(b===choices[i])));
     card.classList.toggle('declined',!!i);
     stamp.textContent=i?t('不展出','Declined'):t('展出','Accepted');
     result.textContent=i?t('1917 年，独立艺术家协会也没有展出《泉》。随后《盲人》刊登了这张照片。杂志能成为另一种展厅吗？','The Society of Independent Artists also kept Fountain off view in 1917. The Blind Man printed this photograph. Can a magazine be a gallery?'):
       t('1917 年，独立艺术家协会没有展出《泉》。你愿意展出的是瓷器本身、杜尚的选择，还是两者之间的争论？','The Society of Independent Artists kept Fountain off view in 1917. What would you exhibit today — the object, the choice or the dispute?');
   };
   if(typeof curator==='undefined')document.addEventListener('DOMContentLoaded',card.refreshDecision,{once:true});
   else card.refreshDecision();
   choices.forEach((button,i)=>button.onclick=()=>{
     curator.choose('dada_fountain',!i);
     if(!motion.matches)stamp.animate([{opacity:0,transform:'rotate(-19deg) scale(2.5)'},{opacity:1,transform:'rotate(-11deg) scale(.87)',offset:.74},{transform:'rotate(-11deg) scale(1)'}],{duration:320});
   });
   return x;
 }
 for(const [key,create] of [['gridStudy',grid],['dadaStudy',dada]]){
   let instance;
   window[key]={mount(sky){instance=create(sky);instance.move(-2)},move(y){instance?.move(y)}};
 }
})();
