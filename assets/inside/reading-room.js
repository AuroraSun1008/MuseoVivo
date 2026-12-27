// Editorial viewing exercises. No claims about an unseen image or its maker's intent.
const readingRoom=(()=>{
 const paths={
  print:[
   ['把版画里的线和色面分开看。先找一段清楚的轮廓，再看颜色在哪里越过它，或停在它之前。','Read outlines and color separately. Find a contour, then see where a color stops short of it or crosses it.'],
   ['沿轮廓看，线的粗细在哪里改变？','Where does the width of a contour change?'],
   ['把相邻的色面分开看，哪一块显得更近？','Which of two neighboring color fields appears nearer?'],
   ['重复的形状到了画边，是收住还是继续向外？','Does a repeated shape stop at the frame or seem to run beyond it?']],
  ink:[
   ['把目光当成一条游览路线。顺着最浓的墨走到最淡的地方，注意视线怎样越过没有落笔的空处。','Travel from the darkest ink to the faintest wash. Notice how the eye crosses unmarked paper.'],
   ['哪一段墨色让空间突然变深？','Where does ink suggest a sudden change of depth?'],
   ['留白在这里隔开了什么，又连接了什么？','What does the empty space separate or connect?'],
   ['放慢看一段笔迹，哪里像提笔，哪里像按下？','Where does a stroke seem to lift or press down?']],
  volume:[
   ['先看外轮廓围出的空间，再看亮面如何转暗。照片只给出一个视角，可以试着区分形体的转折与灯光投下的影子。','Look at the space around the silhouette and the turn from light to dark. In this single view, distinguish a turning plane from a cast shadow.'],
   ['亮面在哪里转暗？你由此读出了怎样的体积？','Where does light turn to shadow and suggest volume?'],
   ['色调变化与形体的转折重合吗？','Do tonal shifts coincide with turns of the form?'],
   ['哪一处表面的起伏让你想绕到另一侧看？','Which surface makes you want to walk around to the other side?']],
  vessel:[
   ['先沿外缘辨认器形的收放，再看纹样或釉色如何回应弧度。注意把照片中的反光与器表装饰分开。','Trace the narrowing and widening profile. See how color or ornament responds to curvature, separating reflected light from decoration.'],
   ['明暗怎样提示器壁的弧度？','How does shading describe the curvature?'],
   ['颜色的边界顺着器形走，还是横穿过去？','Does the color boundary follow the form or cross it?'],
   ['表面细节在哪里变密？与器形的宽窄有关吗？','Where does ornament become denser as the profile changes?']],
  design:[
   ['在外形和用途之间来回看。先想象身体会怎样接近这件作品，再找一处让你改变判断的细节。','Move between appearance and use. Imagine approaching this object and find a detail that changes what you expect to do with it.'],
   ['只看轮廓，哪里承担重量？','Reading the silhouette alone, where is the weight carried?'],
   ['颜色有没有把本来相连的部分分开？','Does color separate parts that are physically connected?'],
   ['哪处连接最能透露尺度或用途？','Which junction best suggests scale or use?']],
  photo:[
   ['从取景开始，想一想画框截去了什么。再看看清楚和模糊的区域怎样决定你与对象的距离。','Begin with the crop. What falls outside it? Compare sharp and soft passages to gauge your distance from the subject.'],
   ['最亮处就是视觉中心吗？','Is the brightest area the focus?'],
   ['仅凭明暗，主体能从背景分离出来吗？','Does tone alone separate subject from background?'],
   ['清晰度在哪里改变了你的注意力？','Where does a shift in sharpness redirect attention?']],
  line:[
   ['追踪一段线的起止，再退回全幅。比较单线和密集的线群，看看平面上的痕迹怎样获得重量。','Follow a line from beginning to end. Step back to compare isolated and clustered marks and how they create weight.'],
   ['最暗处来自线的叠加还是整片深色？','Do overlapping lines or a solid tone create the darkest area?'],
   ['纸面本身的颜色参与了哪些形状？','Which shapes rely on the color of the support?'],
   ['线的间隔在哪里改变了观看速度？','Where does line spacing change the pace of looking?']],
  painting:[
   ['先退远看大块明暗，再靠近比较相邻颜色。最后回到全幅，看看近看时最醒目的细节还在不在视觉中心。','Step back for the large areas of light and shade, then compare neighboring colors up close. Is the most striking detail still the focus at a distance?'],
   ['眯起眼睛，哪一处明暗交界仍然醒目？','Which light and dark boundary survives a squint?'],
   ['遮住旁边一块颜色，这里的远近感会变吗？','Cover a neighboring color. Does this area change in depth?'],
   ['视线在哪些地方停顿？比较两处细节的疏密。','Where does the eye pause? Compare the density of two passages.']]
 };
 function kind(m){
  const s=m.section,v=m.medium||'';
  if(/photograph|gelatin silver|chromogenic|albumen/i.test(v))return 'photo';
  if(/etching|woodblock|woodcut|lithograph|screenprint|engraving|drypoint|aquatint/i.test(v))return 'print';
  if(/graphite|pencil|charcoal|crayon|chalk/i.test(v))return 'line';
  if(/oil on|acrylic on|tempera/i.test(v))return 'painting';
  if(/ink/i.test(v)||s==='china')return 'ink';
  if(s==='figures'||s==='sculpture'||/bronze|marble|plaster|sculpture/i.test(v))return 'volume';
  if(s==='ceramics'||/porcelain|glaze|stoneware|earthenware/i.test(v))return 'vessel';
  if(['postmodernism','treasures','dada'].includes(s)||/furniture|laminate/i.test(v))return 'design';
  return s==='japan'?'print':'painting';
 }
 function maker(m){
  if(PEOPLE[m.creator])return m.creator;
  const name=String(m.artist||'').split(' · ')[0].trim().toLowerCase();
  return roster.find(id=>PEOPLE[id].full[1].toLowerCase()===name);
 }
 function background(id){
  const a=biographies[id]||GUESTS[id];
  if(!a?.evidence)return '';
  const examples={vangogh:['《星月夜》','The Starry Night'],cassatt:['《蓝色扶手椅中的小女孩》','Little Girl in a Blue Armchair'],vermeer:['《戴珍珠耳环的少女》','Girl with a Pearl Earring'],hokusai:['《神奈川冲浪里》','The Great Wave']};
  const ref=examples[id];
  return `<details><summary>${t('认识作者','Meet the artist')} · ${esc(l(PEOPLE[id].name))}</summary><small>${esc(PEOPLE[id].years||'')}${ref?' · '+t('作品举例 ','Example ')+esc(l(ref)):''}</small><p>${esc(l(a.evidence))}</p><a class="work-link" href="${esc(a.url)}" target="_blank" rel="noreferrer">${esc(a.source)} ↗</a></details>`;
 }
 function prepare(m,img){
  const path=paths[kind(m)],spots=samplePainting(img);
  spots.forEach((s,i)=>{
   const {place,here,there,side,delta,edge,clear}=s.reading;
   const focus=[['明暗','Light'],['色调','Color'],['疏密','Density']][i];
   s.label=[place[0]+' · '+focus[0],focus[1]+' · '+place[1]];
   if(!clear){s.question=path[i+1];return}
   const cue=[
    delta<10?['这里和'+side[0]+'的明暗很接近，靠什么分辨两处？','The tones are close. What distinguishes this area from the one '+side[1]+'?']:
     ['从'+here[0]+'看向'+side[0]+'的'+there[0]+'，明暗是渐变还是突然切换？','Move from '+here[1]+' to the '+there[1]+' '+side[1]+'. Is the change gradual or abrupt?'],
    here[0]===there[0]?['同是'+here[0]+'，比较这里和'+side[0]+'，哪边更显眼？','Compare two passages of '+here[1]+'. Does this one or the one '+side[1]+' stand out?']:
     ['遮住'+side[0]+'的'+there[0]+'，这里的'+here[0]+'看起来有什么变化？','Hide the '+there[1]+' '+side[1]+'. What changes in the '+here[1]+' here?'],
    edge<2?['从这里看到'+side[0]+'，哪一段边缘最难分辨？','Look from here to the area '+side[1]+'. Which edge is hardest to see?']:
     ['从这里的'+here[0]+'移到'+side[0]+'，细节对比的变化让视线在哪里停下？','Move from this '+here[1]+' to the area '+side[1]+'. Where does changing contrast slow your eye?']
   ];
   s.question=cue[i];
  });
  return spots;
 }
 function intro(art){
  const [a,b,c]=art.spots;
  const first=a.reading,second=b.reading;
  const comparison=first.here[0]===second.here[0]?
   t('在'+first.place[0]+'和'+second.place[0]+'都能找到'+first.here[0]+'。试着让目光在两处来回，比较周围的明暗怎样改变同一种颜色的分量。','Compare the '+first.here[1]+' near the '+first.place[1]+' and the '+second.place[1]+'. Notice how the surrounding tones give the same color different weight.'):
   t('把目光从'+first.place[0]+'的'+first.here[0]+'移到'+second.place[0]+'的'+second.here[0]+'。退远一点，看哪一块颜色先融进背景，另一块又把目光引向哪里。','Move from the '+first.here[1]+' near the '+first.place[1]+' to the '+second.here[1]+' near the '+second.place[1]+'. Step back. Which area merges with its surroundings first, and where does the other lead?');
  return `<h4>${t('画外导赏 · 图像分析','Museo Vivo · Visual study')}</h4><p>${esc(l(paths[kind(art)][0]))}</p><p>${esc(first.clear&&second.clear?comparison:l(c.observation))}</p>`;
 }
 function record(m){
  const path=paths[kind(m)];
  const author=maker(m),study=window.galleryStudies[author];
  return `<details class="record-study"><summary>${t('作品导赏 · 3 个鉴赏点','Art guide · 3 prompts')}</summary>
    <small>${esc(m.medium||'')}</small><p>${t('本站没有这件作品的图像。请打开上方原始档案，对照以下问题观看。','Open the source above to view the work alongside these prompts. No image is hosted here.')}</p>
    ${(m.credits||[maker(m)]).map(background).join('')}
    <h4>${t('画外 · 观看线索','Museo Vivo · Looking prompts')}</h4><p>${esc(l(path[0]))}</p>
    <ol>${path.slice(1).map(q=>`<li>${esc(l(q))}</li>`).join('')}</ol>
    ${study?`<p><b>${t('换个角度看 · 画外','Another way to look · Museo Vivo')}</b><br>${esc(l(study))}</p>`:''}</details>`;
 }
 return {prepare,background,maker,intro,record};
})();
