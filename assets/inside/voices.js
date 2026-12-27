// Original, bilingual examples for a fixed detail. These are never sent as
// quotations, biographies, or the output of an API request.
const modernReadings=(()=>{
 'use strict';
 const samples={
   vermeer:{
    duchamp:['我把这两点白叫作「耳环」，你就替它接上了一圈边。现在改叫「两点白」，那圈边还在吗？','I call these two marks an earring and you obligingly supply a rim. Suppose I change the title to Two White Marks. Is the rim still there?'],
    warhol:['我想把这只耳环印十二次。第七张漏掉上面那点白。你大概会一直盯着第七张。','I’d print the earring twelve times. On number seven I’d leave off the top glint. I bet you’d keep looking at number seven.'],
    hoch:['我想把下边这片灰白剪下来，贴到嘴角。耳环少了一半，脸上却可能多出一个笑。','I’d snip out that pale crescent and paste it at the corner of her mouth. Half an earring gone, a hint of a smile gained.'],
    manray:['上面的白点一下就停了，下面的灰却慢慢散开。假如把一颗珠子放在感光纸上，你会先得到它挡住的光。这里恰好相反。','The upper glint stops short. The grey below slips away. A bead on photographic paper would give me the light it blocks. Here I get the light it returns.'],
    klee:['我的手指从亮点起步，往下跳了一小格，刚好落在那条灰色的弯线上。中间这一步，画家留给了我。','My finger sets off from the bright dot, skips a little way and lands on that grey curve. The painter left me one step to take on my own.'],
    okeeffe:['先用手围住下面这一弯灰，让它大到占满视野。现在慢慢放开手。它是在什么时候又变成耳环的？','Cup your hands around the lower curve. Let that grey fill your whole field of vision. Open your hands slowly. When does it become an earring again?'],
    sottsass:['要是把下面那一弯放大成一张椅子，我就想坐进去。上面那一点白，刚好能当一盏阅读灯。','Make that lower curve big enough for a chair and I’d settle right in. The little white mark above is just where I’d want a reading lamp.'],
    kruger:['我想给这点光配两行不同的字。先读「她戴着它」，再读「你想要它」。第二次，谁成了画面里的主角？','Try two captions for that glint. “She wears it.” Now, “You want it.” Who became the subject the second time?']
   },
   vangogh:{
    duchamp:['把这段卷曲的蓝单独框出来，挂到气象站，题名「风向图」。你会开始找方向。刚才在展厅里，你找的是什么？','Hang this curl of blue in a weather station and call it Wind Chart. You’d start hunting for a direction. What were you hunting for in the gallery?'],
    warhol:['这些短短的蓝笔道，远看都一样。我会把其中一笔放大，再印一排。这样一来，隔壁那一笔有多不一样就很显眼了。','From across the room those blue dashes look alike. I’d blow up one dash and print a whole row of it. Then you’d see just how different its neighbour is.'],
    hoch:['把右下的小漩涡剪下来，放到大漩涡的开头。谁跟着谁走，马上就颠倒了。','Cut out the little curl at lower right. Paste it ahead of the big one. All at once the follower is leading.'],
    manray:['试把深蓝想成挡光的纸片。沿着它的边看，那条浅色的带子一会儿被夹紧，一会儿又有光漏进来。','Imagine the deep blue as a paper mask. Follow its edge. The pale ribbon gets pinched, then a little more light leaks through.'],
    klee:['跟着那一道浅蓝走。大弯里能迈大步，右下的小弯却逼着你踮脚。画在原地，步子先变了。','Walk the pale blue line. Long strides around the wide bend, then little tiptoe steps in the tight curl below. Your feet have changed pace.'],
    okeeffe:['我会把取景框推到漩涡里面，直到看不见整个圈。现在蓝和白挤在一起，那一条缝有多宽？','I’d move in until the circle ran right off the edges. Where blue presses against white, how wide is the space between them now?'],
    sottsass:['把这条蓝白的带子铺在地上。我会在大弯里多停一会儿，走到收紧的地方，肩膀就跟着转了。','Put that blue and white ribbon underfoot. I’d linger in the broad bend. Where it narrows I can feel my shoulders turning.'],
    kruger:['说「我在看漩涡」，再说「漩涡把我卷了进去」。还是这段蓝，谁在支配谁却变了。','Say “I watch the spiral.” Now try “The spiral pulls me in.” Same blue. Who has the upper hand now?']
   },
   hokusai:{
    duchamp:['我想把这一排白钩挂在门口，下面写着「请挂外套」。有趣，浪花立刻显得结实多了。','I’d hang these white hooks by the door with a little sign asking for coats. Curious how much sturdier the spray looks already.'],
    warhol:['我认得这一小排白钩，连海都可以省掉了。一幅画被印过多少次，我们才会凭这么小的一块认出它？','I know that little row of hooks. You could leave out the ocean. How many times do we have to see a picture to know it by a piece this small?'],
    hoch:['我会把最小的一撮白沫剪下来，放大到和整道浪一样高。原本跟在后面的碎屑，突然也能扑向我们。','I’d cut out the tiniest fleck and enlarge it to the height of the wave. A scrap that trailed behind can suddenly come for us.'],
    manray:['白钩还连着浪头，旁边的白点却已经分开。假如把它们的剪影留在感光纸上，哪一道空隙最能让你感到水在散开？','Some hooks still cling to the crest. The little white flecks have broken free. If I took their silhouettes on photographic paper, which gap would tell you the water was coming apart?'],
    klee:['沿浪尖数一数。一个向下的弯，又一个，忽然跳出一颗白点。线走到这里，学会了跳。','Count along the crest. One downward curl, another, then a dot out in the blue. Somewhere along here the line learned to jump.'],
    okeeffe:['先把海面挡住，只留两只白钩。它们之间夹着的那片蓝也有了自己的尖端。再看看它朝哪边长。','Cover the sea and leave two white hooks. The blue between them has a pointed tip of its own. Which way does it grow?'],
    sottsass:['把这一段浪尖当成屋檐。从远处看它很轻巧。现在想象自己站在那些朝下的尖头底下，你会往哪边走？','Think of this crest as the edge of a roof. It looks so light from a distance. Stand under those downward points. Which way would you move?'],
    kruger:['给这排白钩配上「它要抓住你」。再把「你」换成「他们」。你站在岸上，还是已经到了浪底？','Give those white hooks the words “It’s coming for you.” Change “you” to “them.” Are you safely on shore now, or under the wave?']
   }
 };
 // The same scripted passages are available in the tour when AI is offline.
 for(const [work,lines] of Object.entries(samples))Object.assign(ART[work].spots[0].voices,lines);
 const ids=Object.keys(samples.vermeer);
 const labels={vermeer:['珍珠','Pearl'],vangogh:['星空','Sky'],hokusai:['浪尖','Wave']};
 let artist=ids[0],work='vermeer';
 const current=()=>({speaker:artist,text:l(samples[work][artist]),provider:'written'});
 const source=()=>({spot:'0',detail:ART[work].spots[0].label.slice()});
 function mount(){
   const el=$('#readings');
   if(!el)return;
   el.hidden=discipline!=='voices';
   $('#artists .portraits').hidden=!el.hidden;
   const note=$('#artists .fine');
   if(note){
     note.dataset.defaultNote??=note.textContent;
     note.textContent=el.hidden?note.dataset.defaultNote:t('点解读下方的姓名查看史料。试读和对话均为虚构。','Select the name below a reading for artist notes. All conversations are imagined.');
   }
   if(el.hidden)return;
   el.innerHTML=`<div class="readers" role="group" aria-label="${t('选择讲解人','Choose a voice')}">
    ${ids.map(id=>`<button data-reader="${id}" aria-pressed="${artist===id}" aria-label="${l(PEOPLE[id].full)}">${face(id)}<span>${l(PEOPLE[id].name)}</span></button>`).join('')}
    </div><div class="reading-spread">
      <div class="reading-piece">
        <div class="reading-detail"></div>
        <div class="change-detail" role="group" aria-label="${t('切换细节','Choose a detail')}">
         ${Object.keys(labels).map(id=>`<button data-sample="${id}" aria-pressed="${work===id}">${l(labels[id])}</button>`).join('')}
        </div>
      </div><div class="reading-words" aria-live="polite" aria-atomic="true"></div></div>`;
   compare();
 }
 function sync(){
   const button=$('#readings [data-invite-reader]');
   if(!button)return;
   const invited=chosen.includes(artist);
   button.setAttribute('aria-pressed',String(invited));
   button.textContent=invited?t('已邀请 ✓','Invited ✓'):t('＋ 邀请同行','＋ Invite');
 }
 function compare(){
   const el=$('#readings'),a=PEOPLE[artist],art=ART[work],spot=art.spots[0];
   $$('[data-reader]',el).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reader===artist)));
   $$('[data-sample]',el).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sample===work)));
   const target=$('.reading-detail',el);
   if(target.dataset.work!==work){
     target.dataset.work=work;
     // Allow for both edges when the panel is tall, especially above the wave.
     const anchor=work==='hokusai'?40:47;
     const fit=Math.ceil(100*art.ratio*Math.max(anchor/spot.y,(100-anchor)/(100-spot.y)));
     target.innerHTML=`<img src="${workSrc(work)}" alt="${l(art.title)} · ${l(spot.label)}" style="--x:${spot.x}%;--y:${spot.y}%;--anchor:${anchor}%;--fit:${fit}cqh;--zoom:${work==='vermeer'?360:215}%">`;
   }
   const show=$('.reading-words',el);
   show.innerHTML=`<div class="reader-body">${paintedGuest(artist)}</div>
    <div class="reading-source">${l(art.title)} &nbsp;·&nbsp; ${t('虚构试读','Imagined reading')}</div>
    <blockquote>${esc(current().text)}</blockquote>
    <button class="reader-bio" data-profile="${artist}">${l(a.full)} ${icon('link')} <em>${l(a.lens)}</em></button>
    <div class="reader-actions">
      <button data-invite-reader></button>
      <button class="save-line" data-save-reading>${icon('save')}<span>${t('收藏一句','Save a line')}</span></button>
      ${experience==='walk'?`<button data-open-reading>${t('近看','Look closer')} ${icon('zoom')}</button>`:''}
    </div>`;
   window.quoteJournal?.mark($('[data-save-reading]',show),work,current(),source());
   sync();
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('#readings button');if(!el)return;
   const d=el.dataset;
   if(d.reader){artist=d.reader;compare()}
   if(d.sample){work=d.sample;compare()}
   if('inviteReader' in d)tellArtist(artist);
   if('saveReading' in d)window.quoteJournal.pick(work,current(),[],source());
   if('openReading' in d){
     if(!chosen.includes(artist))tellArtist(artist);
     if(!chosen.includes(artist))return;
     point[work]=0;
     window.workshelf.catalog().then(rows=>window.workshelf.inspect(rows.find(m=>m.id===work)));
   }
 });
 return {ids,mount,sync,table:tableReadings};
})();
