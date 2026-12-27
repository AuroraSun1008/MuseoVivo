// The exhibition stages each cover separately from the close viewer.
(()=>{
'use strict';
const root=document.documentElement, index=$('#folioIndex'), book=$('#collection');
const groupsByWork={leonardo:['classical','louvre'],vermeer:['classical','mauritshuis'],monet:['impressionism','aic'],cassatt:['impressionism','nga'],vangogh:['modern','moma'],hokusai:['japan','met']};
const list=new Map(), readTitle=m=>esc(t(m.titleZh||m.title,m.title)), readArtist=m=>esc(t(m.artistZh||m.artist,m.artist));
const labels={cma:'克利夫兰艺术博物馆',aic:'芝加哥艺术博物馆',met:'纽约大都会艺术博物馆',personal:'我的收藏'};
const zhDate=value=>({
 'Late 12th–early 13th century':'12 世纪末至 13 世纪初','11th century':'11 世纪','early 1830s':'1830 年代初',
 'after 1490':'1490 年后','1884–86, border 1888–89':'1884–86 年，画边绘于 1888–89 年',
 'ca. 1473–1458 BCE':'约公元前 1473–1458 年'
}[value]||value.replace(/^ca?\. /,'约 ').replace(/ CE$/,' 年'));
const readDate=m=>esc(t(m.dateZh||zhDate(m.date),m.date));
const base=originals.map(id=>{
 const a=ART[id], [section,source]=groupsByWork[id];
 return {id,section,source,dateZh:a.date[0],description:a.spots[0].observation[1],descriptionZh:a.spots[0].observation[0],title:a.title[1],titleZh:a.title[0],artist:a.full[1],artistZh:a.full[0],date:a.date[1],museum:a.museum[1],museumZh:a.museum[0],url:a.link,image:workSrc(id),thumb:workSrc(id),ratio:a.ratio};
});
// Stable art-direction IDs. The scene, layout, swatches and guests all use
// c.i, independently of the chapter's current position in the visit.
const subjects=[
 ['classical',['欧洲古典绘画','Old Masters'],['一束光，让你看见谁？','Who steps into the light?'],['从窗边到舞台','From window to stage'],['vermeer','met_437881','leonardo','cma_144966','cma_148758','met_436105'],'50% 27%'],
 ['impressionism',['印象派','Impressionism'],['一阵风过，水面还会是同一种颜色吗？','How long does a color last?'],['在光变之前','Before the light changes'],['monet','aic_16571','aic_20684','aic_14655','cassatt','aic_61603'],'54% 47%'],
 ['modern',['印象派之后','After Impressionism'],['假如，蓝色也有自己的节奏。','What if blue had a pulse?'],['颜色的距离','A little distance'],['vangogh','aic_28560','aic_111436','cma_126769','aic_61128','aic_27992'],'50% 37%'],
 ['china',['中国绘画','Chinese painting'],['在落笔和留白之间，走一段山路。','Where does the path disappear?'],['卷中山水','A walk through ink'],['cma_140441','cma_135836','cma_159727','cma_149791','cma_149183','cma_159726'],'45% 56%'],
 ['japan',['日本版画','Japanese prints'],['一瞬的浪，一刀一线地刻下来。','How do you carve a wave?'],['江户的天气','Weather over Edo'],['hokusai','cma_111654','aic_87008','cma_103244','cma_111688','cma_111675'],'50% 48%'],
 ['sculpture',['雕塑','Sculpture'],['静止的身体，下一刻会怎样动？','What happens just before a gesture?'],['身体的重量','The weight of a body'],['cma_149563','cma_172659','cma_108312','cma_147010','cma_111811','met_544442'],'52% 27%'],
 ['figures',['中国造像与陶俑','Chinese figures'],['四蹄落地之前，先看马颈的弧线。','Where does a gallop begin?'],['俑与像','Figures in clay and wood'],['cma_132819','cma_152022','cma_112857','cma_94676','cma_161427','cma_142279'],'50% 38%'],
 ['ceramics',['中国陶瓷','Chinese ceramics'],['沿着器身看，釉色在哪里变深？','Where does the glaze pool?'],['窑火与釉色','Out of the kiln'],['cma_137198','cma_123616','cma_145937','cma_125978','cma_137127','cma_118084'],'52% 39%'],
 ['treasures',['中国器物','Chinese objects'],['手指会先碰到哪一处纹路？','What would your fingers find first?'],['铜、玉与漆','Bronze, jade and lacquer'],['cma_138689','cma_140006','cma_152837','cma_149130','cma_121889','cma_149146'],'48% 39%'],
 ['modernism',['现代主义','Modernism'],['一条线能改变多少重量？','How much can a line weigh?'],['画面如何取得平衡','A question of balance'],[],'50% 50%'],
 ['dada',['达达与现成品','Dada & readymades'],['谁说它能进展厅？','Who gets to call it art?'],['把日常用品搬进展厅','An object out of place'],[],'50% 50%'],
 ['postmodernism',['后现代主义','Postmodernism'],['书架，还是天际线？','A shelf or a skyline?'],['从书架到城市','From shelf to city'],[],'50% 50%']
].map(([key,name,line,sub,ids,focus],i)=>({key,name,line,sub,ids,focus,i}));
// Interludes are stops on the page, but have no chapter number or art record.
const itinerary=['classical','impressionism','motifs','modern','modernism','dada','postmodernism','china','japan','volume','ceramics','sculpture','figures','treasures','color-room'];
const chapters=itinerary.map(key=>subjects.find(c=>c.key===key)).filter(Boolean);
const folio=c=>roman[chapters.indexOf(c)];
const recommendations=[
 ['vermeer','leonardo','claudel'],['monet','cassatt','shitao'],['vangogh','kusama','matisse'],
 ['shenzhou','shitao','dongqichang'],['hokusai','badashanren','monet'],['rodin','claudel','moore'],
 ['claudel','hamada','rodin'],['hamada','shitao','vermeer'],['moore','badashanren','klimt'],
 ['mondrian','klee','okeeffe'],['duchamp','hoch','manray'],['sottsass','warhol','kruger']
];
const themes=[
 ['目光','gaze','leonardo vermeer cma_111675',19,16,1.14],
 ['水面','water','monet hokusai cma_140441 cma_103244',52,7,.86],
 ['静物','still-life','aic_111436 aic_28560 cma_715339 pm_kettle',79,12,.82],
 ['手势','gesture','met_436105 met_437881 cma_111811 cma_172659',38,27,1.28],
 ['群像','crowds','aic_27992 aic_61128 met_436105',88,34,.95],
 ['雨','rain','aic_20684 cma_103244 aic_87008',6,42,.95],
 ['午夜蓝','midnight-blue','vangogh vermeer aic_61128',54,45,1.96],
 ['童年','childhood','cassatt aic_14655 cma_144966',23,53,.88],
 ['舞蹈','dance','aic_61603 cma_172659 cma_111811 cma_138684',76,61,1.28],
 ['花','flowers','monet cma_159726 aic_14655 cma_149130',36,69,1.42],
 ['山岚','mountains','cma_135836 cma_149791 cma_111654 aic_87008',8,81,.82],
 ['面孔','faces','cma_108312 cma_111675 cma_111688 vermeer',87,85,.91],
 ['动物','animals','cma_149183 cma_126769 met_544442 cma_132819',56,88,1.06],
 ['树影','trees','cma_159727 aic_27992 cma_149791',67,25,.82],
 ['室内','interiors','aic_28560 met_437881 cassatt pm_carlton',57,65,.78],
 ['浮世绘','ukiyo-e','hokusai cma_111654 cma_111688 cma_111675',26,92,.76]
];
let tour=[],sequence=[],zones=[],progress=[],bookmark='',selected=6,loaded=false,request=0,activeZone='';
const get=id=>list.get(id);
const volumes=['catalog','modernism','dada','dadaExtra','postmodernism'];
// Extra reproductions appear in search and color, never in the numbered walk.
const readVolume=name=>fetch('assets/library/'+name+'.json').then(r=>r.json()).catch(()=>[]);
const extra=Promise.all(['vangogh','western-archive','asian-archive'].map(readVolume));
let library=[];
const catalog=Promise.all(volumes.map(readVolume)).then(async books=>{
 await window.colorShow?.ready;
 for(const m of [...base,...books.flat()])list.set(m.id,m);
 // The additional catalogues are already in their curatorial order.
 for(const m of books.slice(1).flat())subjects.find(c=>c.key===m.section)?.ids.push(m.id);
 tour=chapters.flatMap(c=>c.ids.map(get).filter(Boolean));
 const names=new Map(roster.map(id=>[PEOPLE[id].full[1].replaceAll("’","'"),id]));
 for(const m of tour)m.creator=originals.includes(m.id)?m.id:names.get(m.artist.split(' · ')[0].replaceAll("’","'"));
 library=tour.slice();
 for(const m of (await extra).flat()){
   if(list.has(m.id)||!m.image)continue;
   list.set(m.id,m);library.push(m);
 }
 const vocabulary={
   modern:['现代艺术','modern art','post-impressionism','后印象派'],
   modernism:['现代艺术','modern art','modernist'],
   dada:['达达主义','现成品艺术','Dadaism','readymade','ready-made','found object','观念艺术','conceptual art'],
   postmodernism:['后现代','postmodern','post-modernism','design','设计']
 };
 for(const m of library)m.keywords=[...(m.keywords||[]),...(vocabulary[m.section]||[]),
   ...themes.filter(row=>row[2].split(' ').includes(m.id)).flatMap(r=>r.slice(0,2))];
 loaded=true;
 return tour;
});
const byId=id=>document.getElementById(id);
const relic=(i,extra='')=>`<span aria-hidden="true" class="mv-prop prop-${i} ${extra}"></span>`;
const ref=m=>m.url?`<a class="at-museum" href="${esc(m.url)}" target="_blank" rel="noreferrer">${esc(t(m.museumZh||labels[m.source]||m.museum,m.museum))}${icon('link')}</a>`:'';
function item(m,i,compact=false){
 const ratio=m.ratio||m.width/m.height;
 return `<figure class="plate p${i}" style="--aspect:${ratio||1}">
  <button class="to-art" data-study="${m.id}">
   <span class="art-image"><img loading="lazy" decoding="async" src="${esc(m.thumb)}" ${!compact&&m.thumb!==m.image?`srcset="${esc(m.thumb)} 460w, ${esc(m.image)} ${m.width}w" sizes="(max-width: 570px) 90vw, 37vw"`:''} alt="${readTitle(m)}"><span class="over-art">${icon('zoom')}${t('近看','Look closer')}</span></span>
   <span class="art-label">${readTitle(m)}</span>
   <span class="art-credit">${readArtist(m)}${compact?'':' · '+readDate(m)}</span>
  </button>${compact?'':ref(m)}
 </figure>`;
}
function rail(){
 const group=name=>`<small>${name}</small>`;
 const row=(id,name,n,extra='')=>`<button class="folio-link ${extra}" data-jump="${id}"><span>${name}</span><i>${n}</i></button>`;
 const labels={
   modern:t('印象派之后','After Impressionism'),dada:t('达达与现成品','Dada & readymades'),
   ceramics:t('中国陶瓷','Ceramics'),sculpture:t('世界雕塑','World sculpture'),
   figures:t('中国造像','Chinese figures'),treasures:t('中国器物','Objects')
 };
 const groups={classical:t('绘画','Painting'),modernism:t('艺术观念','Ideas & objects'),china:t('水墨与版画','Ink & prints'),volume:t('形与材质','Form & material')};
 const links=itinerary.map(key=>{
   const heading=groups[key]?group(groups[key]):'';
   if(key==='volume')return heading+row(key,t('从线到形','Line to form'),'◒');
   const chapter=chapters.find(c=>c.key===key);
   if(!chapter||!chapter.ids.some(get))return '';
   return heading+row(key,labels[key]||l(chapter.name),folio(chapter));
 }).join('');
 index.innerHTML=`<button class="folio-switch" aria-expanded="false"></button><div class="folio-links">
   <button class="home-mark" data-go="lobby">${t('艺术<br>对谈','Art <em>in</em><br>Dialogue')}</button>
   <div class="folio-rows">
   ${links}
   ${group(t('自由探索','Explore'))}
   ${row('motifs',t('主题词墙','By theme'),'✳')}
   ${row('color-room',t('色彩实验','By color'),'◐')}
   <button class="folio-link other" data-change="walk"><span>${t('更换同行者','Change company')}</span>${icon('link')}</button>
   <button class="folio-link other" data-go="recap"><span>${t('回顾与会客厅','Recap & talk')}</span>${icon('down')}</button>
   </div>
  </div>`;
 index.ariaLabel=t('展览目录','Exhibition index');
}
function introduction(key){
 const passage={
   modernism:t('从蒙德里安的一条黑线出发。在他的画里，线分开了几种颜色。到了克利的《走钢丝的人》，同样细细的一条线承住了一个人的体重。再找找布朗夏尔的《静物》，你能拼出一张完整的桌子吗？',
    'Follow one black line. In Mondrian it separates two colours. In Klee’s Tightrope Walker a line carries the weight of a body. Now try piecing together the tabletop in Blanchard’s Still Life. Where would you put its edge?'),
   dada:t('杜尚把日常物品选作艺术品，称它们为现成品。看看他倒置的自行车轮，再看曼·雷给熨斗加上的一排钉子。一个物件失去原来的用处以后，谁来决定它的新身份？',
    'Duchamp called ordinary objects he chose as art “readymades.” Look at the bicycle wheel turned upside down, then at the row of tacks Man Ray added to an iron. Once an object loses its usual job, who decides what it becomes?'),
   postmodernism:t('后现代设计喜欢借来熟悉的形状，换个尺度，开个玩笑。水烧开，壶嘴上的小鸟会叫。抬头看纽约的那座高楼，楼顶像不像一件古典家具的顶饰？',
    'Postmodern designers played with familiar shapes and surprising changes of scale. A bird on a kettle whistles when the water boils. Look up at the New York tower. Could that roof have come from the top of a cabinet?')
 }[key];
 return passage?`<p class="study-intro">${esc(passage)}</p>`:'';
}
function photoCredits(all){
 const entries=all.filter(m=>m.credit);
 if(!entries.length)return '';
 const link=(url,text)=>`<a target="_blank" rel="noreferrer" href="${esc(url)}">${esc(text)} ↗</a>`;
 return `<details class="study-credits"><summary>${t('摄影与授权','Photography & licences')}</summary>
  <p>${t('照片来自维基共享资源。预览图经缩放，开篇以书架轮廓拼贴插画，近看可查看完整照片。','Photographs via Wikimedia Commons. Previews are resized. The opening collage combines the bookcase silhouette with illustrations. Open a work for the complete photograph.')}</p>
  <ul>${entries.map(m=>`<li>${readTitle(m)} · ${link(m.credit.url,m.credit.by)} · ${link(m.credit.terms,m.credit.license)}</li>`).join('')}</ul></details>`;
}
function notesFor(all){
 return `<div class="field-notes"><div class="note-intro"><h4>${t('观画札记','Looking notes')}</h4><span>${t('展开条目，读一处细节。','Open a title for a detail to look for.')}</span></div>
 <div class="note-list">${all.map((m,i)=>`<details id="notes-${m.id}"><summary><i>0${i+1}</i><span>${readTitle(m)}</span></summary>
  <div><p>${esc(t(m.descriptionZh,m.description))}</p><button data-study="${m.id}" class="paper-link">${t('走近看','Look closer')} ${icon('zoom')}</button>
  ${ref(m)}</div></details>`).join('')}</div></div>`;
}
function wing(c,next){
 const {key,name,line,sub,ids,focus,i}=c, all=ids.map(get).filter(Boolean);
 if(!all.length)return '';
 const lead=all[0];
 const [a,b,d,e,f]=all.slice(1).map((m,n)=>item(m,n+1));
 const layout=[
  [[a,b,d],[e,f]], [[a,b],[d,e,f]], [[a,b],[d,e],[f]], [[a,b,d],[e,f]], [[a,b],[d,e,f]], [[a,b,d],[e,f]],
  [[a,b],[d,e,f]], [[a,b],[d,e,f]], [[a,b,d],[e,f]],
  [[a,b],[d,e],[f]], [[a,b,d],[e,f]], [[a,b],[d,e,f]]
 ][i];
 const slug=esc(l(name)),party=recommendations[i];
 const expertNames=party.map(id=>l(PEOPLE[id].name)).join(t('、',', '));
 return `<section class="wing w${i}" id="${key}" data-order="${i}" data-wing="${key}" aria-label="${slug}">
   <div class="held">
    <img class="sky-art" src="${lead.image}" loading="${i===0?'eager':'lazy'}" decoding="async" style="object-position:${focus}" alt="${readTitle(lead)}">
    <div class="sky-ink"></div>
    <div class="hero-letter">
     <i>${folio(c)}</i>
     <h2><button data-study="${lead.id}">${slug}</button></h2>
     <p>${esc(l(line))}</p>
     <button class="follow-eye" data-study="${lead.id}">${icon('zoom')}${t('近看','Look closer')}<span>${readTitle(lead)}</span></button>
    </div>
    <button class="floating-object" data-study="${lead.id}" aria-label="${t('近看','Look closer')} · ${readTitle(lead)}">${relic(i)}</button>
    <button class="sky-credit" data-study="${lead.id}">${key==='dada'?t('马塞尔·杜尚','Marcel Duchamp'):readArtist(lead)}<br><em>${readTitle(lead)}, ${readDate(lead)}</em> ${icon('link')}</button>
   </div>
   <div class="leaf">
    <div class="leaf-intro">
     <div><span class="folio-count">${folio(c)} &nbsp; / &nbsp; ${slug}</span><h3>${esc(l(sub))}</h3></div>
     <button class="paper-link" data-study="${lead.id}">${t('重看开篇作品','Revisit the opening work')} ${icon('link')}</button>
    </div>
    ${introduction(key)}
    <div class="special-guests">
     <div class="expert-art">${party.map(id=>`<button data-profile="${id}" title="${l(PEOPLE[id].full)}" aria-label="${l(PEOPLE[id].full)}">${face(id)}</button>`).join('')}</div>
     <div><small>${t('本章推荐同行者','Suggested for this chapter')}</small><strong>${expertNames}</strong></div>
     <button class="paper-link" data-trio="${i}">${t('邀请这三位看开篇作品','View the opening work with them')} ${icon('arrow')}</button>
    </div>
    ${layout.map((row,j)=>`<div class="plate-row r${j}">${row.filter(Boolean).join('')}</div>`).join('')}
    ${notesFor(all)}
    ${photoCredits(all)}
    <div class="leaf-foot"><button data-find class="paper-link">${t('探索馆藏','Search the collections')} ${icon('link')}</button><button class="paper-link" data-jump="${next}">${t('下一节','Next')}${icon('down')}</button></div>
   </div>
  </section>`;
}
function motifPanel(){
 return `<section class="break-section" data-wing="motifs" id="motifs">
   <div class="motif-lead"><h2>${t('从一个词出发','Follow a thread')}</h2>
   <p>${t('点一个词，看看它把哪些作品串在了一起。','Pick a word to find works that share a detail.')}</p></div>
   <div class="word-field">${themes.map(([zh,en,_,x,y,size],i)=>`<button data-tag="${i}" aria-pressed="${i===selected}" style="--px:${x}%;--py:${y}%;--size:${size};--drift:${Math.round((x-48)*.55)}vw;--wave:${(y-45)/1.4}vh"><span>/${t(zh,en)}</span></button>`).join('')}</div>
   <div class="thread-works" id="thread-results" aria-live="polite"></div>
 </section>`;
}
function thread(i){
 selected=i;
 const [zh,en,ids]=themes[i], rows=ids.split(' ').map(get).filter(Boolean);
 $$('#motifs [data-tag]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tag===i)));
 $('#thread-results').innerHTML=`<div><h3>/${t(zh,en)}</h3><button data-jump="motifs" class="paper-link">${t('换一个词','Another word')}${icon('up')}</button></div>
 <div class="thread-line">${rows.map((m,n)=>item(m,n,true)).join('')}</div>`;
}



function render(){
 if(!loaded)return;
 const openNotes=$$(".field-notes details[open]").map(el=>el.id);
 rail();
 book.innerHTML=itinerary.map((key,n)=>{
   if(key==='motifs')return motifPanel();
   if(key==='color-room')return '<section class="break-section" data-wing="color-room" id="color-room"></section>';
   if(key==='volume')return volumeStudy.copy();
   return wing(chapters.find(c=>c.key===key),itinerary[n+1]||'recap');
 }).join('');
 for(const id of openNotes)if(byId(id))byId(id).open=true;
 thread(selected);
 window.colorShow?.mount($('#color-room'),library,chapters);
 zones=$$('[data-wing]',book);
 progress=zones.map(el=>({el,sky:$('.held',el),leaf:$('.leaf',el),words:$('.word-field',el)}));
 galleryScenes.setup(progress);
 volumeStudy.mount(byId('volume'));
 for(const {el,leaf} of progress){
   const parent=leaf||el;
   parent.reveals=[...parent.querySelectorAll('.plate-row .plate,.leaf-intro,.motif-lead')];
 }
 activeZone='';
 if(tour.length!==chapters.length*6)book.insertAdjacentHTML('afterbegin',`<p class="tour-error">${t('展览目录未能完整加载。刷新后重试。','The tour could not load fully. Refresh to try again.')}</p>`);
}
const number=n=>n.toFixed(4);
// Measure the untransformed position in the paper. Reverse scrolling
// retracts the same sheet or plate at precisely the same position.
function revealPage(parent,top,H){
 if(motion.matches||top>H*1.14)return;
 const positions=parent.reveals.map(node=>top+node.offsetTop);
 parent.reveals.forEach((node,i)=>{
   const delay=node.classList.contains('plate')?(i%3)*.043:0;
   const a=smooth((1.07-positions[i]/H-delay)/.39);
   if(a===node.entered)return;
   node.entered=a;
   node.style.setProperty('--wait',number(1-a));
 });
}
function paint(){
 const within=active==='collection';
 root.classList.toggle('in-collection',within);
 if(!zones.length)return;
 const H=innerHeight;
 let here=zones[0], light=false, dark=false;
 for(const entry of progress){
  const {el,sky,leaf,words}=entry;
  const r=el.getBoundingClientRect();
  if(r.top<=H*.27)here=el;
  if(r.top>=H*1.55||r.bottom<0){
   if(entry.present){
    entry.present=false;
    entry.effect?.move(-r.top/H,H);
    entry.visitor?.move(-r.top/H,1);
    if(sky){
      sky.style.removeProperty('--pin');sky.style.removeProperty('--expose');
    }else if(el.id==='volume'){
      el.style.removeProperty('--opening');el.style.removeProperty('--offset');
    }
   }
   continue;
  }
  entry.present=true;
  const local=-r.top/H;
  if(sky){
   const shade=leaf.getBoundingClientRect();
   galleryScenes.move(entry,local,shade.top/H,H);
   revealPage(leaf,shade.top,H);
   if(shade.top<=53&&shade.bottom>=53){
    light=!el.matches('.w2,.w5,.w8');dark=!light;
    root.style.setProperty('--leaf-glow',getComputedStyle(el).getPropertyValue('--stock'));
   }
  }
  if(el.id==='volume')volumeStudy.update(r,H);
  else if(!sky)galleryScenes.paperSeam(el,words?9:10,-local);
  if(words){
   const box=words.getBoundingClientRect();
   revealPage(el,r.top,H);
   words.style.setProperty('--spread',number(motion.matches?0:1-smooth((H-box.top)/(H*.75))));
   if(r.top<=45&&r.bottom>=45){light=true;root.style.setProperty('--leaf-glow','#e8e6d7')}
  }
 }
 const last=byId('recap');
 galleryScenes.paperSeam(last,11,last.getBoundingClientRect().top/H);
 root.classList.toggle('leaf-top',within&&light);
 root.classList.toggle('leaf-dark',within&&dark);
 if(!within){index.classList.remove('expanded');return}
 const motifs=byId('motifs').getBoundingClientRect();
 index.classList.toggle('paper-side',motifs.bottom>H*.65&&motifs.top<H*.65);
 index.classList.toggle('paper-cap',motifs.bottom>100&&motifs.top<=100);
 const key=here.id;
 if(activeZone!==key){
  activeZone=key;
  const link=$('[data-jump="'+key+'"]',index);
  $$('[data-jump]',index).forEach(b=>b===link?b.setAttribute('aria-current','location'):b.removeAttribute('aria-current'));
  const rows=link.parentElement;
  if(rows.scrollHeight>rows.clientHeight&&!index.classList.contains('expanded')){
   const box=rows.getBoundingClientRect(),pos=link.getBoundingClientRect();
   if(pos.top<box.top)rows.scrollTop+=pos.top-box.top-22;
   else if(pos.bottom>box.bottom)rows.scrollTop+=pos.bottom-box.bottom+8;
  }
  $('.folio-switch',index).innerHTML=icon('menu')+esc($('span',link).textContent);
 }
}
function jumpTo(id){
 if(!byId(id))return;
 if(inside.active)inside.leave(true);
 const close=Math.abs(byId(id).getBoundingClientRect().top)<innerHeight*2.75;
 if(!motion.matches&&!close)byId(id).animate([{opacity:.28},{opacity:1}],{duration:480,easing:'ease-out'});
 go(id);
}
function toggleIndex(yes){
 index.classList.toggle('expanded',yes);
 $('.folio-switch',index)?.setAttribute('aria-expanded',String(yes));
}
let tracking=0;
function respondToPoint(e){
 if(motion.matches||tracking)return;
 tracking=requestAnimationFrame(()=>{
  tracking=0;
  const field=e.target.closest('.word-field');
  if(field)for(const btn of $$('button',field)){
   const r=btn.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
   const amt=clamp(1-Math.hypot(dx,dy)/165);
   btn.style.setProperty('--pull',`translate(${number(dx*amt*.38)}px,${number(dy*amt*.38)}px)`);
  }
  const hero=e.target.closest('.held');
  if(hero)hero.style.setProperty('--tilt',`rotateY(${(e.clientX/innerWidth-.5)*35}deg) rotateX(${(.5-e.clientY/innerHeight)*25}deg)`);
 });
}
    book.addEventListener('pointerdown',respondToPoint,{passive:true});
    book.addEventListener('pointermove',respondToPoint,{passive:true});
book.addEventListener('pointerout',e=>{
 const left=e.target.closest('.word-field');
 if(left&&!left.contains(e.relatedTarget))$$('button',left).forEach(b=>b.style.removeProperty('--pull'));
});
function attach(m,img){
 const id=m.id;
 if(ART[id])return;
 const source=m.source==='personal'?'My collection':m.museum;
 const stops=museumNotes[id]?.slice(2);
 const spots=stops?stops.map(([x,y,zh,en,q,r])=>({...spotAt(img,x,y),label:[zh,en],question:[q,r]})):readingRoom.prepare(m,img);
 ART[id]={custom:true,section:m.section,creator:readingRoom.maker(m),image:m.image,link:/^https:\/\//.test(m.url)?m.url:'',
  title:[m.titleZh||m.title,m.title],full:[m.artistZh||m.artist||'作者未填',m.artist||'Artist unknown'],
  medium:m.medium||'',date:[m.dateZh||(m.date?zhDate(m.date):''),m.date||''],museum:[m.museumZh||labels[m.source]||source,source],
  description:[m.descriptionZh||m.description||'',m.description||''],ratio:img.naturalWidth/img.naturalHeight,focus:'50% 50%',spots};
 list.set(id,m);
 artists.push(id);point[id]=0;
 $('#exhibit').insertAdjacentHTML('beforeend',room(id));
 displayChat(id);mode();
}
async function inspect(m,route=tour,sample=null,guide=false){
 if(!m||!(/^(?:[a-z]+|(?:aic|met|cma)_\d+|local_[a-z0-9]+)$/.test(m.id)||
   (get(m.id)===m&&/^(?:pm|dada|nga|arc)_[a-z0-9]+$/.test(m.id))))return;
 const token=++request, modal=$('#finder[open]'), wasInside=inside.active;
 const error=modal?.querySelector('.open-failed');
 if(error)error.textContent='';
 const loading=setTimeout(()=>{
   if(token!==request)return;
   root.classList.add('taking-look');
   if(error)error.textContent=t('正在打开原图…','Opening the image…');
 },220);
 try{
  if(!ART[m.id]||sample){
   const img=new Image(); img.src=m.image;
   await img.decode();
   if(token!==request||(modal&&!modal.open)||(wasInside&&!inside.active))return;
   attach(m,img);
   if(sample){
    ART[m.id].spots[3]={...window.spotAt(img,sample.x,sample.y),sampleHex:sample.hex};
    point[m.id]=3;
   }
  }
  if(modal)window.finder.close();
  if(drawer.open)drawer.close();
  sequence=route.slice();
  inside.enter(m.id);
  if(guide)requestAnimationFrame(()=>{if(inside.active&&inside.id===m.id)inside.guide()});
 }catch(err){
  const msg=t('暂时无法打开这件作品，请重试或查看馆方页面。','Image unavailable. Retry or visit the museum record.');
  if(error)error.textContent=msg;else toast(msg);
  console.error(err);
 }finally{
  clearTimeout(loading);
  if(token===request)root.classList.remove('taking-look');
 }
}
async function adjacent(id,dir){
 const rows=sequence.some(r=>r.id===id)?sequence:tour;
 if(rows.length<=1){inside.leave();return}
 const i=rows.findIndex(r=>r.id===id);
 await inspect(rows[(i+dir+rows.length)%rows.length],rows);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(index.classList.contains('expanded')&&!e.target.closest('.folio-switch'))toggleIndex(false);
 if(!b)return;
 const d=b.dataset;
 if(b.classList.contains('folio-switch')){toggleIndex(!index.classList.contains('expanded'));return}
 if('find'in d||'bring'in d){
   if(drawer.open)drawer.close();
   if('find'in d)window.finder.open();else window.personalArt.choose();
 }else if('trio' in d){
   const i=Number(d.trio), suggested=recommendations[i];
   if(!suggested)return;
   groups.walk.splice(0,groups.walk.length,...suggested);
   discipline='all';setMode('walk');updateSelection();refreshChats();
   inspect(get(subjects[i].ids[0]),tour);
 }else if('jump'in d){jumpTo(d.jump)}
 else if('study'in d){
   const chosen=b.closest('.thread-line')?themes[selected][2].split(' ').map(get).filter(Boolean):tour;
   inspect(get(d.study),chosen);
 }else if('tag'in d){
   thread(+d.tag);
   const el=$('#thread-results');
   el.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'});
 }else if(d.change==='walk'&&index.contains(b))bookmark=activeZone;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleIndex(false);request++;root.classList.remove('taking-look')}});
window.addEventListener('artimport',async({detail:m})=>{
 list.set(m.id,m);
 await inspect(m,await window.personalArt.list().catch(()=>[m]));
});
window.addEventListener('artdeleted',({detail:m})=>{
 const id=m.id;
 if(!id?.startsWith('local_'))return;
 if(inside.active&&inside.id===id)inside.leave();
 sequence=sequence.filter(a=>a.id!==id);
 list.delete(id);
 if(ART[id]){
  delete ART[id];delete point[id];artists.splice(artists.indexOf(id),1);byId('work-'+id)?.remove();
  for(const k of threads.keys())if(k.startsWith(id+'/'))threads.delete(k);
  tourLog.delete(id);recap();
 }
});
window.workshelf={catalog:()=>catalog,library:()=>catalog.then(()=>library),linkOnly:()=>extra.then(books=>books.flat().filter(m=>!m.image)),render,paint,inspect,adjacent,
 anchor:()=>active==='collection'?byId(activeZone):null,
 resume:()=>{if(!bookmark)return false;const key=bookmark;bookmark='';jumpTo(key);return true},
 thumb:id=>get(id)?.thumb||(/^(aic|met)_\d+$/.test(id)?'/api/collection-image?size=thumb&id='+id:'')};
window.personalArt.list().then(rows=>rows.forEach(m=>list.set(m.id,m))).catch(()=>{});
catalog.then(()=>{
 render();measure();
 const query=new URLSearchParams(location.search);
 const hash=location.hash.slice(1);
 if(['collection','artists',...itinerary].includes(hash))byId(hash)?.scrollIntoView({behavior:'instant'});
 // WebKit can finish laying out earlier gallery captions after the first
 // hash jump. Let that settle without pulling a scrolling visitor back.
 if(hash==='color-room'){
   const target=byId(hash), events=new AbortController();
   let destination=scrollY;
   const guard=new ResizeObserver(()=>{
    if(!target.isConnected||Math.abs(scrollY-destination)>1){release();return}
    if(Math.abs(target.getBoundingClientRect().top)>1){
     target.scrollIntoView({behavior:'instant'});
     destination=scrollY;
    }
   });
   const release=()=>{guard.disconnect();events.abort()};
   for(const type of ['pointerdown','touchstart','keydown','wheel'])
    window.addEventListener(type,release,{passive:true,signal:events.signal});
   guard.observe(document.querySelector('main'));
   setTimeout(release,1700);
 }
 if(hash==='artists'&&Object.hasOwn(disciplines,query.get('practice')))$('[data-discipline="'+query.get('practice')+'"]').click();
 if(query.has('find')||query.has('creator'))window.finder.open(query.get('find')==='1'?'':query.get('find'),query.get('creator')||'all');
 if(query.has('upload'))window.personalArt.choose();
 if(query.has('inside')&&hash==='exhibit'){byId('modern')?.scrollIntoView({behavior:'instant'});inspect(get('vangogh'))}
 if(query.has('art'))inspect(get(query.get('art')));
});
})();
