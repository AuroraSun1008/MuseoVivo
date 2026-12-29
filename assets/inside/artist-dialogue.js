// The archive contains paraphrases. Only the separately authored "move" copy is spoken.
// The AI service selects its own records using the same work, guest, stop and visit.
const artistDialogue=(()=>{
 'use strict';
 let library={};
 const ready=fetch('assets/inside/artist-library.json?v=studies1')
  .then(response=>{if(!response.ok)throw Error();return response.json()})
  .then(rows=>{library=rows}).catch(()=>{}); // The original written tour works offline.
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
 function move(id,speaker,n,pass){
  const angles=library[speaker]?.angles;
  if(!angles)return '';
  const selected=angles[(seed(id+'|'+speaker)+pass+3*n)%angles.length];
  return l(selected.move);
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
   ['耳环底下那道弯，灰扑扑的。我本来舍不得让最亮的那一笔旁边这么暗。','That arc under the earring is so dim. I’d hesitate to put it beside my brightest stroke.'],
   ['往下看看领子。再回到那道弯，这回我在小小的珠子里看见了一整条衣领。','Look down at the collar, then back at the arc. Now I see a whole collar inside that tiny bead.'],
   ['这么一比，那点灰有了来处，珠子也从暗处鼓起来了。','That gives the grey a source. The bead swells out of the dark.']
  ],[
   ['我试着把这点白和衣领一起看。衣领长得多，目光偏偏会折回来。','I put that speck of white beside the long collar. The collar is so much bigger, yet my eye doubles back.'],
   ['耳边的空当留得好大。目光从衣领跳到这儿，中间隔了一段黑，我能感觉到那一跳有多远。','There is so much room by her ear. I feel the size of the jump across the dark from collar to pearl.'],
   ['怪不得这一小点能把那么长一条斜线稳稳接住。','So a tiny dab can hold its own against that long diagonal.']
  ],[
   ['我以为画个圆，手得跟着绕一圈。这里我只能学他点一下，再在下面扫一下。','To make a circle I’d turn my wrist. Here all I can copy is a dab and a short sweep below.'],
   ['手停了，我的眼睛还在绕。试着从那道弯的末端往上走，哪一段是你自己接起来的？','Your hand stops but my eye keeps circling. Travel up from the end of the arc. Which part did you join up yourself?'],
   ['我刚才一直想找那条边。现在连下巴旁边的暗处，我也想照这个办法再看一遍。','I kept hunting for that edge. Now I want to try the same thing in the dark beside her chin.']
  ]
 ];
 function tour(id,spot,n,guests,written){
  if(!guests.length)return [];
  const pass=round(id);
  if(!(pass%4)&&openingTalk[id]&&n===0&&guests.length===2&&guests[0]==='vangogh'&&guests[1]==='kusama'){
   return [0,1,0].map((j,i)=>({speaker:guests[j],text:openingTalk[id][2*i+lang]}));
  }
  if(pass&&id==='vermeer'&&n===0&&guests.length===2&&guests[0]==='vangogh'&&guests[1]==='kusama'&&pass%4){
   return pearl[pass%4-1].map((pair,i)=>({speaker:guests[i%2],text:l(pair)}));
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
 return {ready,visit,round,variation,move,profile,tour,contrast};
})();
