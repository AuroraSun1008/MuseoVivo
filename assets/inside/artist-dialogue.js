// The archive contains paraphrases. Only the separately authored "move" copy is spoken.
// The AI service selects its own records using the same work, guest, stop and visit.
const artistDialogue=(()=>{
 'use strict';
 let library={},cases={};
 const load=name=>fetch('assets/inside/'+name).then(r=>r.ok?r.json():{}).catch(()=>({}));
 const ready=Promise.all([
  load('artist-library.json?v=studies1').then(data=>{library=data}),
  load('dialogue-cases.json?v=dialogue2').then(data=>{cases=data})
 ]); // Failure of a reference file must not block the written tour.
 const seed=key=>Array.from(key).reduce((n,c)=>(n*31+c.codePointAt(0))>>>0,0);
 const visiting=new Map();
 function visit(id){
  const counts=read('artistVisits',{});
  const value=counts?.[id],n=Number.isSafeInteger(value)&&value>=0?value:visiting.has(id)?visiting.get(id)+1:0;
  visiting.set(id,n%60000);
  write('artistVisits',{...counts,[id]:(n+1)%60000});
 }
 const round=id=>visiting.get(id)||0;
 function variation(id,question=false){
  const questions=question?Math.max(1,getThread(id).lines.filter(row=>row.speaker==='user').length):0;
  return (round(id)+questions)%65536;
 }
 function caseAt(id,n,pass){
  const options=cases[id]?.[n];
  return options?.[pass%options.length];
 }
 function angle(id,speaker,n,pass){
  const angles=library[speaker]?.angles;
  if(!angles)return;
  const selected=caseAt(id,n,pass)?.angles?.[speaker]??((seed(id+'|'+speaker)+pass+3*n)%angles.length);
  return angles[selected];
 }
 function move(id,speaker,n,pass){
  const selected=angle(id,speaker,n,pass);
  return selected?l(selected.move):'';
 }
 function references(id,n,guests){
  if(n===3||id.startsWith('local_'))return '';
  const pass=getThread(id).visit??round(id);
  const lesson=caseAt(id,n,pass);
  const link=(name,url)=>'<a class="work-link" target="_blank" rel="noreferrer" href="'+esc(url)+'">'+esc(name)+icon('link')+'</a>';
  const group=guests.map(speaker=>{
   const a=angle(id,speaker,n,pass);
   if(!a)return '';
   const [title,url]=library[speaker].sources[a.src];
   return '<h4>'+esc(l(PEOPLE[speaker].name))+' · '+esc(l(a.topic))+'</h4><p>'+esc(l(a.fact))+'</p>'+link(title,url);
  }).join('');
  if(!lesson&&!group)return '';
  const context=lesson?'<h4>'+t('作品资料与观察','Evidence and observation')+'</h4><p>'+esc(l(lesson.fact))+'</p>'+
   link(t('查看资料来源','Read the source'),lesson.source)+'<p><b>'+t('试着看','Try looking')+'</b>'+esc(l(lesson.question))+'</p>':'';
  return '<details class="entry discussion-notes"><summary>'+t('＋ 这一处怎么看 · 作品与创作资料','＋ Look closer · Works and studio practice')+'</summary>'+
   context+'<p>'+t('以下为创作资料转述。展厅对话为虚构。','Studio notes are paraphrased. Dialogue is fictional.')+'</p>'+group+'</details>';
 }
 function contrast(art,n,pass,language){
  if(n===3||!pass)return '';
  const other=art.spots[(n+(pass%2?1:2))%3];
  return other?.observation?.[language]?.slice(0,160)||'';
 }
 function profile(id){
  const record=library[id];
  if(!record)return '';
  const link=idx=>{
   const [name,url]=record.sources[idx];
   return '<a class="work-link" target="_blank" rel="noreferrer" href="'+esc(url)+'">'+esc(name)+icon('link')+'</a>';
  };
  const block=(title,value)=>'<h4>'+title+'</h4><p>'+esc(l(value))+'</p>';
  const cards=record.angles.map(a=>'<details class="entry"><summary>'+esc(l(a.topic))+icon('link')+'</summary><p>'+esc(l(a.fact))+'</p><p><b>'+t('可以这样看','Try this')+'</b>'+esc(l(a.method))+'</p>'+link(a.src)+'</details>');
  const extra=record.sources.map((_,i)=>i!==record.testimonySrc&&!record.angles.some(a=>a.src===i)?link(i):'').join('');
  return block(t('生平与转折','Life and turning points'),record.life)+
   block(t('创作理念与手法','Ideas and practice'),record.idea)+
   block(t('文献摘记 · 转述','From the record · Paraphrase'),record.testimony)+link(record.testimonySrc)+
   '<h4>'+t('从作品看方法','Four ways of looking')+'</h4>'+cards.join('')+
   (extra?'<h4>'+t('延伸阅读','Further reading')+'</h4>'+extra:'')+
   block(t('同行者的提问 · 虚构','An imagined question'),record.angles[0].move);
 }
 // These are full exchanges, not interchangeable speaker introductions.
 const pearl=[
   [
     [
       "画《卧室》时，我把椅子底下的影子省了，椅子就显得平了。这里连珠子的边都省了，怎么倒还是圆鼓鼓的？",
       "When I left out the shadows in The Bedroom, the chairs went flat. Here even the rim of the pearl is missing. How can it still look so round?"
     ],
     [
       "凑近点，我只看见一滴白和一弯灰。我把几百张航空邮签贴在一起，退远了，眼睛也会把一张张纸连成一片。",
       "Come closer. I see a drop of white and a curl of grey. When I put hundreds of airmail stickers together, my eyes join those scraps into a single patch as I step back."
     ],
     [
       "连成一片，怎么又会鼓起来呢？看那弯灰的右梢，越往上越淡。换我一笔描得一样重，怕就成了张圆纸片！",
       "But how does a patch swell up like that? Look how the grey fades as it curls up on the right. If I pressed just as hard all the way round, I’d end up with a paper disc!"
     ]
   ],
   [
     [
       "在纽南画织工，我总得看清手腕在哪儿使劲。这么大一颗珠子，我想找找，它往下坠的时候，拽着耳垂哪一点？",
       "Painting weavers in Nuenen, I’d look for the strain in a wrist. With a pearl this size I want to see just where its weight pulls on the earlobe."
     ],
     [
       "光想到它挂在身上，你就替她觉得沉了。我的《积聚第一号》也是，椅面都被软雕塑占了，腿还想弯下来坐。你遮住耳边那片暗处试试。",
       "You already feel the weight on your own ear. In my Accumulation No. 1 your knees still bend to sit even with the seat covered in soft sculptures. Try covering the shadow by her ear."
     ],
     [
       "这么看，它有点像浮着。把手移开，顺着亮点往上找，还是看不到钩子。原来是我自己把它挂到了耳朵上。",
       "Now it seems to float. Lift your hand and follow the glint upwards. Still no hook. I seem to have hung it on her ear myself."
     ]
   ],
   [
     [
       "撒种的动作我画过几十回，换块地，人的步子看着就不同了。咱们也换换这弯灰的邻居，遮掉白领子，它还像反光吗？",
       "I’ve painted that sweep of a sower’s arm dozens of times. Change the field and even his stride looks different. Let’s change what’s next to this grey crescent. Hide the collar. Does it still look like a reflection?"
     ],
     [
       "先把领子留着吧。我做《无限镜屋》时，水里映着灯，得来回看才分得清。咱们也试试，只遮住珠子上头那滴白呢？",
       "Leave the collar for a moment. In my mirror room the lights are reflected in water. You have to look back and forth to tell them apart. What if we cover only that white drop on the pearl?"
     ],
     [
       "这样一遮，那弯灰和领子倒像两道挨得很近的布边。松开手，白点一回来，我才觉得领子上的光映到珠子上去了。",
       "Now the grey arc and the collar look like two hems lying close together. Lift your hand. Only when that white dot returns do I see the light from the collar caught in the pearl."
     ]
   ],
   [
     [
       "我画《播种者》时，把太阳画得那么大，人就显小了。拿耳饰跟嘴唇比比，珠子要是缩小一半，我猜先抢眼的该是嘴唇。",
       "I made the sun so big in The Sower that the man looks tiny. Compare this jewel with her lips. Halve the size of the pearl and I’d bet the lips would catch your eye first."
     ],
     [
       "我摆过一地反光球，让人挑一颗买走。我就想挑最闪的那颗。你把耳饰遮去大半，单留下那粒亮白，还会选嘴唇吗？",
       "I once laid out a field of reflective balls and offered them for sale one by one. I’d pick the one with the sharpest glint. Hide most of the jewel but leave that speck of white. Still choosing the lips?"
     ],
     [
       "我这回可赌输了。下唇的亮点挨着粉红，那粒白却落在一大片深褐里。要让它安静点，恐怕还得把周围的暗也调浅些。",
       "Well, I’ve lost that bet. The glint on her lower lip sits against pink. That speck of white has a whole sweep of dark brown to itself. To quiet it down I’d have to lighten the shade around it too."
     ]
   ]
 ];
 function tour(id,spot,n,guests,written){
  if(!guests.length)return [];
  const pass=round(id);
  if(n===0&&guests.length===2&&guests[0]==='vangogh'&&guests[1]==='kusama'){
   if(id==='vermeer')return pearl[pass%pearl.length].map((pair,i)=>({speaker:guests[i%2],text:l(pair)}));
   if(!(pass%4)&&openingTalk[id])return [0,1,0].map((j,i)=>({speaker:guests[j],text:openingTalk[id][2*i+lang]}));
  }
  const evidence=spot.observation?l(spot.observation):'';
  const insight=readingRoom.insight(id,ART[id],n);
  const join=t('',' ');
  const rows=guests.map((speaker,i)=>{
   // Prefer an authored observation about this exact feature on first encounter.
   const original=!(pass%4)&&written(speaker,i);
   if(original)return {speaker,text:original};
   const prompt=move(id,speaker,n,pass)||written(speaker,i)||l(window.galleryStudies?.[speaker]||spot.question);
   if(i||!evidence||prompt===evidence)return {speaker,text:prompt};
   return {speaker,text:pass%4?prompt+join+evidence:evidence+join+prompt};
  });
  // Put a specific observation where an exchange would otherwise be all exercises.
  if(rows.length>1){
   const compare=contrast(ART[id],n,pass%4,lang);
   if(compare&&compare!==evidence){
    rows[1].text=pass%4===1?compare+join+rows[1].text:rows[1].text+join+compare;
   }else if(evidence&&!rows.some(r=>r.text.includes(evidence))&&!written(guests[1],1)){
    rows[1].text=evidence+join+rows[1].text;
   }
  }
  const end=pass%2&&spot.question&&l(spot.question)!==insight?l(spot.question):insight;
  if(end&&!rows.some(row=>row.text.includes(end))){
   if(rows.length===1)rows[0].text+=join+end;
   else rows.push({speaker:guests[0],text:end});
  }
  return rows;
 }
 return {ready,visit,round,variation,move,profile,tour,references};
})();
