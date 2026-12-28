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
 function insight(id,art,n){
  const local=n>0&&n<3&&(detailReadings[id]?.[n-1]||closeStudies[id]?.[n]);
  if(local)return l(local);
  if(lookingNotes[id]&&n<3)return l(lookingNotes[id]);
  const r=art.spots[n]?.reading;
  if(!r?.clear)return l(paths[kind(art)][0]);
  const {here,there,side,delta,edge,place}=r;
  if(n===2&&edge>3)return t(
   '从'+place[0]+'的'+here[0]+'朝'+side[0]+'看。细节对比强的一侧，眼睛容易逐个辨认，柔和的一侧则更容易一眼扫过。疏密就这样控制了我们看一幅作品的速度。',
   'Move from the '+here[1]+' near the '+place[1]+' toward the area '+side[1]+'. Stronger contrasts let you pick out individual marks while softer ones invite a quick sweep. That change of pace gives the work rhythm.');
  if(n===1&&here[0]!==there[0])return t(
   '暂时挡住'+side[0]+'的'+there[0]+'，再看'+place[0]+'的'+here[0]+'。如果它一下子没那么显眼了，刚才吸引你的就有两种颜色相互衬托的功劳。换一幅画，也可以用这个办法找出容易被忽略的配色。',
   'Cover the '+there[1]+' '+side[1]+' and look again at the '+here[1]+' near the '+place[1]+'. If it loses intensity, its neighbor was doing part of the work. Try this with a quiet supporting color in another picture.');
  if(delta>=15)return t(
   '从'+place[0]+'的'+here[0]+'往'+side[0]+'看，先眯眼再睁开。细节模糊后，明暗差大的交界仍容易看清，像给眼睛留了路标。再看全幅，注意这条路把你带向哪里。',
   'Squint at the '+here[1]+' near the '+place[1]+' and look '+side[1]+'. Strong changes in brightness survive when fine marks blur. They act like signposts. Open your eyes and follow that route across the work.');
  return t('眯眼比较'+place[0]+'的'+here[0]+'和'+side[0]+'那一片。亮度接近的地方容易连成一片。睁开眼，最先把它们分开的颜色或纹理，就是近看时才读得出的层次。',
   'Squint at the '+here[1]+' near the '+place[1]+' and its neighbor '+side[1]+'. Similar brightness can join them into one mass. Open your eyes to see which color or texture separates them again. That is a layer of detail visible up close.');
 }
 return {prepare,background,maker,intro,record,insight};
})();

// Editorial interpretations, displayed apart from institutional summaries.
const lookingNotes={
 vangogh:['用手挡住村庄，再放开。屋顶的一排短直线像给眼睛找了个落脚处。有了这片安静的参照，天空里接连转弯的短笔才显得格外急。看静止的画怎样表现运动，可以先找它最稳的地方。','Cover the village, then reveal it. The short, straight rooflines give your eye a place to rest. Against them the turning strokes overhead feel faster. To see how a still picture moves, find its steadiest part.'],
 monet:['沿倒影往水里看，碰到一片浮叶时停一下。倒影把目光拉进深处，叶子又把它托回水面。莫奈省去了岸线，却让你在这两种距离之间来回切换。','Look down into a reflection until you meet a pad. The reflection pulls you into depth and the pad brings you back to the surface. Monet lets you switch distances without a shoreline.'],
 cassatt:['先看椅背围出的弧线，再看女孩摊开的手臂。宽大的椅子占去那么多地方，反而把她衬得小小的。她松下来的身体让人感觉是偶然撞见了这一刻。','Compare the sweep of the chairs with the girl’s sprawling arms. The generous space given to the upholstery makes her seem small. The relaxed pose makes the encounter feel unplanned.'],
 leonardo:['盯着嘴角，再把目光移到眼睛，留意余光里的笑容。嘴角的阴影渐渐融进脸颊，找不到一条线把表情钉死。轮廓越难确定，表情越有变化的余地。','Look at the mouth, then at the eyes. Notice the smile in your peripheral vision. Shadow fades into the cheek without a line fixing the expression, leaving room for it to change.'],
 vermeer:['试着沿耳环画一圈，你会在暗处丢掉它的边。上方一点亮白、下方一抹较弱的反光，已经足够让人补出一颗圆珠。精彩之处在于，画家连边都没有画满，你却能感到它的光泽和体积。','Trace the earring until its rim disappears. One bright glint above and a weaker reflection below let you complete a sphere. A remarkably small amount of paint describes both volume and sheen.'],
 hokusai:['遮住浪下的船，再放开。只看浪尖，白色的弯钩很像花纹。看见船身和船里的人，你才有了估量浪高的尺子。漂亮的花纹一下子变成了迫近的危险。','Hide the boats and the white hooks of foam can look ornamental. Reveal the crews and you have a human measure of the wave. The same beautiful pattern becomes a threat.'],
 arc_almond:['找一根在画边突然断掉的粗枝，顺着它看到最细的花梗。画框截断了树，却让你在脑中把它接到画外。几簇花也因此有了整棵树正在舒展的气势。','Follow a thick branch cut by the frame to a delicate blossom. Your eye continues the missing branch beyond the edge. A handful of flowers can suggest an entire tree opening out.'],
 cma_140441:['看塔周围的空处，再看船边的纸白。同样少落墨，靠着塔像远天，挨着船就成了水。山水画里，旁边画了什么，常常决定空白有多深。','Compare the gaps by the pagoda with the bare paper by the boat. One reads as distant sky, the other as water. A neighboring mark can give empty paper depth.'],
 cma_135836:['从山脚往上看，遇到山脊淡下去的地方，试着用目光接上下一段。若从底到顶一览无余，眼睛一瞬就走完了。这里的断续让你花时间去爬这座山。','Climb from the foot of the mountain. Each fading ridge makes you search for the next stretch. A continuous outline would take an instant to follow. These breaks make the climb take time.'],
 cma_149563:['自己试着用手托住下巴。再看雕像的手、肩和膝，你会发现头的重量牵动了全身。思考原本看不见，罗丹让它成了一种身体也要用力维持的状态。','Rest your chin on your hand. Follow the weight through the figure’s arm, shoulder and knee. Rodin makes an invisible act of thought feel like an effort sustained by the whole body.'],
 cma_132819:['先挡住腿，只看前探的马颈，再放开看蹄子怎样落地。上半身把你往前带，下面却有重量压住。这两股相反的力把将动未动的一刻留住了。','Hide the legs and follow the reach of the neck. Reveal the planted hooves. Forward pull meets downward weight, holding the horse on the verge of motion.'],
 cma_137198:['让视线沿着一圈青花走，走到突出的狮首停下。笔画带你绕着罐子看，凸起的部分又提醒你它有厚度。装饰在这里还帮你读出了器形。','Follow a band of blue until the projecting mask stops you. Painted lines carry you around the jar and relief brings you back to its thickness. Ornament helps you read the volume.'],
 cma_138689:['先用手遮住提梁，方直的器身像一块稳固的整体。放开后，弧线在上面圈出一块空处，也提示手该从哪里提起它。用途改变了整件器物看起来的轻重。','Hide the handle and the square body reads as a solid block. Its arc opens a space above and shows where a hand could lift it. Function changes the sense of weight.'],
 cma_143278:['先看最大的红块，再去找远处细小的分隔线。大块颜色用面积吸引你，细线靠切分空间把目光拉回来。两边并不一样，却能互相牵制，这叫不对称平衡。','Notice the large red area, then the thin divisions farther away. Red draws you by size. Lines pull you back by dividing space. Unequal parts can counterbalance each other. This is asymmetrical balance.'],
 dada_fountain:['先略过标题，看看照片里的光影怎样托出白瓷的曲面。再把它认作日用品。形状没变，你判断它的标准却可能从“好不好用”变成“谁决定它能进展厅”。这一步转换正是作品提出的问题。','First look at the photographed curves in light and shade. Then recognize the fixture. The shape stays put while the question shifts from how well it works to who decides what gets exhibited. That shift is the work’s challenge.'],
 pm_carlton:['想象把书放上斜板，再退远看那两条像手臂的斜线。同一个角度，近看影响书怎么靠，远看却让家具像有了姿态。实用和玩笑在同一处发生。','Imagine resting a book against a diagonal. Step back and the same slant looks like a raised arm. One angle both supports a book and gives the furniture a playful posture.'],
 met_436105:['看毒杯旁快要接触的两只手，再看向上指的那只手。杯子还没交出去，讲述却仍在继续。画家选在动作完成前停下，让死亡将至和信念未改同时可见。','Compare the almost touching hands at the cup with the finger pointing upward. The cup has yet to change hands, yet the argument continues. The suspended action holds approaching death and steady conviction together.']
};

// Second and third stops in the extended collection, in museumNotes order.
const detailReadings={
 arc_almond:[
  ['试着只看蓝色。两枝之间的蓝越收越尖，把视线引向枝梢。空隙也在替树枝指路。','Look only at the blue. A tapering gap between branches points toward a tip. Empty space directs your eye as surely as a branch.'],
  ['比较一朵花和一簇花。花密时视线停下辨认，稀时又顺枝滑走。开花的节奏就藏在距离里。','Compare one bloom with a cluster. Your eye pauses to sort out a crowd, then slips down a bare stretch. Spacing gives the flowering a rhythm.']],
 cma_140441:[
  ['眯起眼看树丛。浓墨聚成近处的重量，较淡的地方像隔着一层空气。纸面没有变厚，前后却分开了。','Squint at the trees. Dense ink takes on weight while paler marks suggest intervening air. Depth emerges on a flat sheet.'],
  ['遮住船，纸白很难量出远近。船一回来，水面有了可以估量的宽度。小东西也能决定大空间。','Hide the boat and the blank paper is hard to measure. Restore it and you can estimate the width of the water. A small thing sets the scale.']],
 cma_135836:[
  ['试着跳过山腰的深墨直看峰顶，再按原路慢慢走。浓墨给眼睛一个停脚处，山也像多了一程。','Skip the dark hillside and look straight at the peak. Then take the slower route. A dark resting place adds a stage to the climb.'],
  ['手指从山脚一路往上比画。每绕一次，走过的距离都比画幅的直线高度长一点。山的高也来自观看花的时间。','Trace the ascent. Every bend adds distance beyond the actual height of the sheet. Time spent looking contributes to the height you feel.']],
 cma_149563:[
  ['从肩膀沿手臂看向下巴，注意亮面怎样换方向。身体没有真的转动，几个朝向不同的面却让你感到它在扭。','Follow the arm from shoulder to chin. The lit planes change direction. The bronze stays still while the body seems to twist.'],
  ['把膝盖看成支点，再看上面压下来的身体。脚下有支撑，躯干仍向前倾，沉思就带上了肌肉的紧张感。','Read the knee as a support for the leaning torso. With the body braced yet pitched forward, thought takes on muscular tension.']],
 cma_132819:[
  ['比较鞍具的边和垂下的釉色。一条线交代东西安放在哪里，另一条让你感到重力。表面也有自己的动势。','Compare the edge of the saddle with the descending glaze. One fixes an object in place, the other lets you feel gravity. The surface has its own motion.'],
  ['只看蹄子接触地面的几处，再抬眼看马颈。底下越稳，向前探出的姿态越像是克制住的一步。','Look at the hoof contacts, then the neck. The steadier the footing looks, the more the forward reach feels like a step held back.']],
 cma_137198:[
  ['只看蓝线之间剩下的白。它们把密集的纹饰分成一组组，眼睛才有机会看清每一组怎么接下去。','Isolate the white between blue lines. It separates dense ornament into groups so the eye can follow how each leads to the next.'],
  ['沿下腹的一圈纹样看到侧边。照片里纹样越往边上越挤，正提示罐身转向了背面。平面的图案给了你立体的线索。','Follow the lower band sideways. Its apparent compression at the edge tells you the jar turns away. Flat decoration gives a clue to volume.']],
 cma_138689:[
  ['把盖与器身的接缝同纹带相比。它们都横着走，一条用于开合，一条组织装饰。用途也参与了图案的节奏。','Compare the lid seam with a horizontal band. One allows opening, the other organizes ornament. Function joins the visual rhythm.'],
  ['用手指沿凸棱划一下，再看左右鸟纹。凸棱像一条对折线，把繁密的形状整理成容易辨认的两半。','Trace the ridge between birds. Like a fold in paper, it organizes intricate forms into two legible halves.']],
 cma_143278:[
  ['挡住下方的蓝，再松手。那一点蓝把目光拉回画底，让大块红色不至于独占视线。小面积放对位置也有分量。','Hide the blue below. Uncover it and it pulls the eye down from the red. Position gives a small patch weight.'],
  ['把右边的黄条挪到红旁边试想一下。两色若挨着，眼睛不用走那么远。现在隔得开，整幅画都被这次来回带动了。','Imagine yellow beside red. Your eye would have less far to travel. Their separation sets the whole surface in motion.']],
 dada_fountain:[
  ['沿阴影的弧线看，瓷面像从平纸上鼓了出来。把它看成雕塑的那一刻，摄影师的布光也在参与判断。','Follow the curved shadow. Porcelain swells out of flat paper. If you begin to see sculpture, the photographer’s lighting has helped shape that judgment.'],
  ['想象拿走底座，物件就少了一个“请仔细看”的提示。陈列方式能先于作品的名字，改变你对它的期待。','Remove the support in your mind. One invitation to look closely disappears. Display can set expectations before a title does.']],
 pm_carlton:[
  ['顺斜板比画一本书会怎样靠住。斜线给书找了支点，又像抬起的胳膊。一个部件便兼顾了使用与表情。','Imagine a book leaning on a diagonal. It finds a support where you also see a raised arm. A single part offers both use and expression.'],
  ['挡住抽屉，再看上方伸出的斜线。放开后，底部紧凑的横块稳住了它们，上面才敢显得那么活泼。','Hide the drawers, then restore them. Compact horizontal blocks steady the splayed lines, letting the upper part look playful.']],
 met_436105:[
  ['盯住手和杯之间那条缝。只要它还在，你就在等动作完成。如此窄的空隙竟能让一幅静止的画产生时间感。','Watch the gap between hand and cup. While it remains open, you wait. A sliver of space makes a still image register time.'],
  ['先顺着低垂的头往下看，再顺着手指向上看。悲伤和坚持有了相反的方向，也就能同时出现在一幕里。','Follow a bowed head downward and the pointing finger upward. Grief and conviction take opposite directions and coexist in one scene.']]
};
