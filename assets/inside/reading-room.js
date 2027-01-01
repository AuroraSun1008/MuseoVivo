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
 // Coordinates are percentages of the uncropped museum image. These works use
 // points on the object itself rather than peaks of contrast in the backdrop.
 const routes={
  cma_172659:[[33,17,'侧倾的头','Tilted head','低头的方向把视线引向脚底。','The dipped head directs the eye to the sole.'],[29,50,'手与脚','Hand and foot','手抓住抬高的脚，手臂和腿在身体一侧围出空隙。','Hand and lifted foot meet to frame a gap beside the torso.'],[47,86,'支撑脚','Standing foot','整个向外伸展的身体只靠一只脚落地。','The spreading gesture balances on a single foot.']],
  cma_108312:[[49,20,'发辫','Braids','发丝被分成有规律的凸条，像一道拱框。','The hair forms an arch of regular ridges.'],[54,44,'脸颊','Cheek','发际以下，脸颊用一片平缓的弧面过渡到嘴角。','Below the hairline a broad curve leads from cheek to mouth.'],[30,76,'肩部衣褶','Drapery','衣褶在肩上展开，呼应上方紧密的发纹。','The folds fan out in a looser echo of the hair.']],
  cma_111811:[[48,19,'外环','Outer ring','外圈把向各处伸展的动作收在一起。','The outer ring gathers the radiating gestures.'],[38,56,'横抬的腿','Raised leg','横过身体的腿把重心推向一边。','The leg crossing the body shifts its apparent center.'],[50,82,'脚下支点','Point of support','直立的那条腿把整圈动势引到一个支点上。','The standing leg channels the circular motion into one support.']],
  cma_147010:[[46,24,'头光','Halo','头后的一圈弧线把面孔从躯干中托出来。','The arc behind the head sets the face apart from the torso.'],[51,50,'袈裟','Robe','胸前一层层弧线随着身体起伏。','Nested folds trace the volume of the chest.'],[51,79,'衣摆','Hem','下垂的衣褶在脚边收束，立姿也稳了下来。','The hanging folds converge near the feet and steady the stance.']],
  met_544442:[[49,36,'人面','Human face','直立的人面与伏卧的兽身方向不同。','The upright face contrasts with the reclining animal body.'],[65,55,'脊背','Back','从颈部向后，轮廓逐渐转平。','The profile levels out behind the neck.'],[31,66,'前爪','Forepaws','一对前爪伸到平台边，延长了伏卧的姿势。','Paired paws extend the reclining pose to the edge of the platform.']],
  cma_123616:[[33,22,'龙耳','Dragon handle','龙身弯向瓶颈，在两旁留出窄长的空隙。','Each curling dragon frames a narrow gap beside the neck.'],[72,53,'瓶肩','Shoulder','瓶颈在耳根下方突然向外舒展。','The neck swells abruptly below the handles.'],[42,90,'圈足','Foot','饱满的瓶腹往下收成窄足。','The rounded belly narrows to a small foot.']],
  cma_145937:[[48,25,'瓶颈','Neck','横向纹带把细长的颈部分成几段。','Horizontal bands divide the slender neck.'],[35,66,'锦鸡','Pheasants','锦鸡占据瓶腹最宽处，长尾顺着弧面转开。','The pheasants spread over the widest curve of the vessel.'],[61,84,'底部花枝','Flowers at the foot','密集的枝叶把视线从鸟身带回瓶底。','Clusters of leaves lead the eye down from the birds.']],
  cma_125978:[[51,41,'碗沿','Rim','开口呈扁椭圆，薄薄的包边让人读出碗口的厚度。','A thin bound edge traces the shallow ellipse of the mouth.'],[41,58,'兔毫纹','Hare’s fur streaks','细纹从口沿向下汇聚，显出斜壁的方向。','Fine streaks converge down the sloping wall.'],[49,80,'碗足','Foot','上宽下窄的碗壁停在一个小小的足上。','The flaring wall rests on a narrow foot.']],
  cma_137127:[[49,11,'盘沿','Rim','一圈间隔均匀的小纹样给圆盘定下节奏。','Evenly spaced motifs set a rhythm around the rim.'],[49,49,'盘龙','Coiled dragon','龙身以起伏的浮雕盘踞中央。','The dragon coils in relief across the center.'],[70,68,'内壁','Inner wall','龙身与盘沿之间留出一圈较空的弧面。','An open curve separates the dragon from the rim.']],
  cma_118084:[[50,22,'短颈','Short neck','窄口和短颈使下面的宽肩显得格外饱满。','The short narrow neck makes the shoulders look full.'],[48,44,'龙身','Dragon','龙身横穿弧面，视线随它绕向两侧。','The dragon carries the eye around the curved body.'],[54,85,'浪纹','Waves','浪头沿底缘起伏，在窄处接住上面的动势。','Waves pick up the movement at the narrower base.']],
  cma_152022:[[53,23,'微俯的面孔','Lowered face','略微低下的脸和挺起的胸口形成转折。','The bowed face meets an upright chest.'],[20,44,'手臂与膝','Arm and knee','一臂斜搭在屈起的膝头。','One arm rests on the raised knee.'],[76,70,'下垂的腿','Lower leg','另一条腿顺着座沿垂下，左右很不对称。','The other leg drops over the seat in an uneven pose.']],
  cma_112857:[[56,30,'仰面','Raised face','面部略向上抬，和弯曲的手臂相呼应。','The lifted face echoes the curve of the arms.'],[44,43,'琴与手','Harp and hands','竖起的琴身把两只手的动作连成一线。','The upright harp links the movements of the hands.'],[49,75,'膝与衣摆','Knees and hem','衣摆在膝旁向外展开，托住上身的动作。','The flaring hem steadies the action above.']],
  cma_94676:[[50,24,'面部','Face','面部正对前方，眼睑微微低垂。','The face looks forward with lowered eyelids.'],[53,52,'衣褶','Folds','一排斜褶打破正面的对称。','Slanting folds interrupt the frontal symmetry.'],[49,77,'双臂','Arms','双臂从两侧向盘腿中央合拢。','The arms draw inward over the crossed legs.']],
  cma_161427:[[52,24,'尖角','Horns','尖长的角向头顶外侧散开。','Long points fan out above the head.'],[32,52,'侧翼','Wings','两侧的尖角把轮廓向外撑开。','The pointed sides broaden the silhouette.'],[53,81,'前肢','Forelegs','一对向下的直线把张开的造型压回地面。','Two descending lines anchor the spreading form.']],
  cma_142279:[[49,22,'面颊','Cheeks','两侧脸颊瘦削，颧骨显得突出。','Hollow cheeks make the cheekbones prominent.'],[54,40,'双手','Hands','手指交叠在高高拢起的膝上。','The hands overlap on a raised knee.'],[50,75,'足与座','Foot and seat','脚掌着地，下垂的小腿把头和座连在一起。','The lower leg links the head to the seat.']],
  cma_140006:[[72,38,'昂首','Raised head','头从躯干的轮廓里向上探出。','The head rises above the line of the body.'],[50,53,'兽身','Body','兽腹同时给器物留出了容纳东西的空间。','The animal’s belly doubles as a container.'],[52,77,'四足','Legs','细短的腿让盛器有了站立的姿态。','Short legs make the vessel appear to stand.']],
  cma_152837:[[39,30,'龙首','Dragon head','龙首偏出圆环，使目光先在这里停顿。','The projecting head interrupts the ring.'],[68,49,'绞丝纹','Fluting','细密斜纹沿着环身盘绕。','Closely spaced grooves wind around the ring.'],[48,82,'内弧','Inner arc','内缘把中间的空处围成清楚的形状。','The inner arc gives the opening a definite shape.']],
  cma_149130:[[49,27,'花叶','Foliage','卷起的叶片顺着盘缘转弯。','Curling leaves turn with the rim.'],[53,56,'牡丹','Peony','花瓣层层相叠，刻出的沟槽区分出前后。','Cut channels separate overlapping petals in depth.'],[33,75,'花与边','Border','花枝靠近边框时弯回盘内。','Stems turn back inward near the border.']],
  cma_121889:[[24,51,'墨锭','Ink cakes','形状各异的墨锭在方框里各有位置。','Different silhouettes have individual places in the box.'],[39,37,'长条墨','Long ink cake','竖长的一块和旁边的小块错开排列。','A tall piece offsets shorter neighboring forms.'],[73,51,'盒盖','Lid','盖上的成对纹饰和盒内自由排列的墨锭形成对照。','Paired motifs on the lid contrast with the varied arrangement inside.']],
  cma_149146:[[34,70,'筏头','Front of raft','低矮的前端露出可以盛放东西的凹处。','A hollow opens at the low front of the raft.'],[49,53,'人物','Figure','小小的人物把手中能握住的杯子变成一处场景。','A small figure turns a handheld cup into a scene.'],[71,39,'上翘处','Raised end','一端高高翘起，改变了通常对杯口的预期。','One end rises far above the expected line of the rim.']],
  pm_super:[[48,26,'灯泡','Bulbs','灯泡像一排尖刺沿弧面伸出。','Bulbs project like spines along an arc.'],[55,59,'弧壳','Curved shell','弧形外壳把这些分散的灯泡连成一个整体。','A curved shell gathers the separate bulbs into one body.'],[74,80,'轮子','Wheels','轮子让一盏灯有了玩具车的姿态。','Wheels give a lamp the stance of a toy car.']],
  pm_kettle:[[41,13,'提手','Handle','拱形提手给手指留出空间。','The arch leaves space for fingers.'],[81,42,'壶嘴','Spout','小鸟停在细长的壶嘴尽头。','A tiny bird perches at the tip of the spout.'],[44,85,'壶底','Base','水壶向下展开，宽底与上面的轻巧提手互相衬托。','The flaring base contrasts with the fine handle.']],
  pm_piazza:[[46,29,'檐口','Cornice','一层层横线随着广场的弧度转弯。','Horizontal bands turn with the curve of the plaza.'],[48,53,'拱门','Arch','透过拱门能看到更远的一层空间。','The arch frames a deeper space.'],[24,70,'立柱','Columns','一列细柱把步行的距离分成小段。','Slender columns mark intervals along a walk.']],
  pm_staatsgalerie:[[25,69,'坡道','Ramp','坡道把视线斜着带进建筑。','A ramp carries the eye into the building.'],[62,51,'石墙','Wall','一层层横砌的石块给斜坡提供参照。','Courses of stone register the slope.'],[81,24,'屋顶边缘','Roofline','轻巧的折线从厚重的墙顶探出。','A fine angular line projects above the heavy wall.']],
  pm_madison:[[47,75,'基座','Base','下层大块实墙托住上方密集的窗格。','Broad lower walls support a grid of windows.'],[61,45,'窗列','Windows','重复的窄窗把楼层连成一列列竖线。','Repeated narrow windows draw verticals across the floors.'],[43,25,'转角','Corner','仰望时两侧墙面往上收拢，楼的高度格外突出。','The façades converge in this upward view, accentuating height.']]
 };
 const objectPaths={
  volume:[
   ['先只看剪影，顺着轮廓找一处伸出的形，再看它下方如何承住重量。最后想象自己绕到侧面，哪些空隙会消失？','Read the silhouette first, then trace a projection to its support. Imagine stepping to one side. Which gaps might disappear?'],
   ['沿轮廓走一圈，哪里让你想转身去看另一面？','Trace the silhouette. Where are you tempted to walk around it?'],
   ['想象从侧面看，哪两层会分开？','Which planes might separate in a side view?'],
   ['把视线移回全貌，这里的重量由哪里承住？','Step back. Where does this weight find support?']],
  vessel:[
   ['先用手指比画器形的收放，再看纹样怎样绕过表面。最后想象用手托起它，体积与手感有何关系？','Trace the widening and narrowing profile. See how decoration wraps around it, then imagine holding that volume in your hands.'],
   ['如果只看轮廓，你会在哪里放慢速度？','Where would your finger slow down along the profile?'],
   ['沿着表面看到边缘，什么地方暗示它还在往后转？','Follow the surface to its edge. What suggests that it turns away?'],
   ['想象把它放在掌心，哪里会最先感觉到它的重量？','Imagine cupping this in your hand. Where would you feel its weight first?']],
  design:[
   ['从自己与物件的关系看起。先猜用途，再辨认连接方式，最后找一个改变预期的细节。','Start with your relationship to the object. Guess its purpose, trace the connections and find a detail that upsets your expectations.'],
   ['只看外形，你想到什么熟悉的东西？','What familiar form does the outline suggest?'],
   ['假如移走这一部分，还能按原来的方式使用它吗？','Could you use it in the same way without this part?'],
   ['退后看，这个细节怎样改变了你最初的判断？','Step back. How does this detail change your first impression?']],
  building:[
   ['把自己放进照片，想象从街上走近。先找行进方向，再观察墙体怎样围出空间，最后仰望建筑的轮廓。','Imagine approaching from the street. Trace your path, notice how the walls enclose space, then look up at the silhouette.'],
   ['如果沿这里走近，视线会先被带往哪里？','If you approached here, where would your eye travel first?'],
   ['这一段怎样让你感觉到身体和建筑的尺度差异？','What gives you a sense of your size next to the building?'],
   ['退到街对面，这一段还会引起你注意吗？','Would this passage still stand out from across the street?']]
 };
 function objectKind(m){
  if(!m)return '';
  if(typeof m.objectKind==='string')return m.objectKind;
  if(m.section==='figures'||m.section==='sculpture')return 'volume';
  if(m.section==='ceramics'||['cma_138689','cma_140006','cma_149146'].includes(m.id))return 'vessel';
  if(['treasures','postmodernism'].includes(m.section)||readyMadeStops[m.id])return 'design';
  return objectMedium(m);
 }
 function source(m){
  return Object.hasOwn(window.objectSources,m.id)?window.objectSources[m.id]:null;
 }
 // Never transfer the coordinates or edition of one photograph to another.
 function externalStops(m){
  if(m.id||!m.url||objectKind(m)!=='design')return;
  const id=m.creator==='duchamp'?({'Bicycle Wheel':'dada_wheel',Fountain:'dada_fountain'})[m.title]:
   m.creator==='manray'&&/^(?:Gift|Cadeau)$/i.test(m.title)?'dada_cadeau':null;
  return readyMadeStops[id];
 }
 function pathFor(m){
  const external=externalStops(m);
  if(external)return [['留意两件事：物件原先怎样使用，进入展厅又改变了什么？','Compare the ordinary use of the object with what happens to it on display.'],...external.map(row=>row.slice(-2))];
  if(['pm_piazza','pm_staatsgalerie','pm_madison'].includes(m.id))return objectPaths.building;
  return objectPaths[objectKind(m)]||paths[kind(m)];
 }
 // For previously curated stops the existing tuples hold questions, not observations.
 const objectObservations={
  cma_149563:[
   ['下巴抵住手背，手腕承接着头的重量。','The chin presses on the back of the hand, loading the wrist.'],
   ['从肩膀斜下去的手臂横过胸前。','The arm crosses the chest on its way down from the shoulder.'],
   ['手肘落在对侧的膝头，身体随之扭转。','The elbow meets the opposite knee, twisting the torso.']],
  cma_132819:[
   ['从耳尖到颈背，短促的转折接着一道长弧。','A sharp turn behind the ears gives way to a long sweep down the neck.'],
   ['鞍具贴住马背，又从两侧垂下。','The saddle follows the back and falls to either side.'],
   ['把四蹄落地的位置连起来，再看头颈伸出多远。','Link the hoof contacts and compare the reach of the neck.']],
  cma_137198:[
   ['两侧狮首从罐肩向外突起，把圆润的轮廓撑开。','Two masks project from the shoulders, extending the rounded profile.'],
   ['花枝顺着鼓起的罐腹转到两侧。','Flowering stems wrap around the swell of the jar.'],
   ['下腹向足部收拢，纹带也绕着器身拐弯。','As the body narrows toward the foot, the band of ornament wraps around the curve.']],
  cma_138689:[
   ['弧形提梁与下方的方身之间留出一段空隙。','The arched handle leaves a gap above the square body.'],
   ['盖口的接缝顺着横向纹带走。','The lid joint runs alongside the bands of ornament.'],
   ['凸棱从两边的鸟纹之间向外突起。','A raised ridge projects between the birds.']],
  pm_carlton:[
   ['最上面的方框悬在两侧张开的斜板之间。','The upper square sits between two spreading diagonals.'],
   ['隔板斜着伸出去，让书可以倚靠。','The sloping dividers offer books a place to lean.'],
   ['紧凑的抽屉稳稳地压在下部。','A compact pair of drawers anchors the lower part.']]
 };
 function objectSpots(m){
  const id=m.id,path=pathFor(m),editorial=museumNotes[id]?.slice(2);
  const ready=readyMadeStops[id];
  if(ready)return ready.map(([x,y,z,e,a,b,q,r])=>({x,y,label:[z,e],observation:[a,b],question:[q,r],voices:{}}));
  const route=routes[id]||sculptureRoutes[id]?.map(([x,y,key])=>[x,y,...features[key]])||editorial;
  if(route)return route.map(([x,y,z,e,a,b],i)=>{
   const [,,next,nextEn]=route[(i+1)%route.length];
   const question=objectQuestions[id]?.[i]||[
    ['从「'+z+'」看向「'+next+'」，两处朝向相同吗？','Compare the '+e.toLowerCase()+' with the '+nextEn.toLowerCase()+'. Do they face the same way?'],
    ['想象从侧面看，「'+z+'」和「'+next+'」之间的距离会怎样变？','Imagine a step sideways. How might the gap between the '+e.toLowerCase()+' and the '+nextEn.toLowerCase()+' change?'],
    ['把「'+z+'」和「'+next+'」连起来，作品的姿态向哪边偏？','Trace from the '+e.toLowerCase()+' to the '+nextEn.toLowerCase()+'. Which way does the form lean?']
   ][i];
   const observation=editorial?objectObservations[id][i]:[a,b];
   return {x,y,label:[z,e],question,observation,voices:{}};
  });
  // A newly uploaded object has no verified parts. Offer a viewing exercise
  // rather than assigning it anatomical details from another work.
  return [[50,27,'上部','Upper area'],[56,50,'中段','Middle'],[45,75,'下部','Lower area']].map(([x,y,z,e],i)=>({
    x,y,label:[z,e],observation:[['把目光从这里移向外轮廓。','Follow the form toward the outline.'],['从这里往左右两侧看。','Compare the forms to either side.'],['比较这里和上方的形体。','Compare this area with the form above.']][i],question:path[i+1],voices:{}
  }));
 }
 function tap(m,img,x,y){
  if(!objectKind(m))return window.spotAt(img,x,y);
  x=Math.round(Math.min(100,Math.max(0,x))*10)/10;
  y=Math.round(Math.min(100,Math.max(0,y))*10)/10;
  const spots=m.spots?.slice(0,3)||objectSpots(m),ratio=m.ratio||1;
  const distance=s=>Math.hypot((s.x-x)*ratio,s.y-y);
  const near=spots.reduce((a,b)=>distance(a)<distance(b)?a:b);
  const [z,e]=near.label,nearest=spots.indexOf(near);
  if(distance(near)<6){
   const next=spots[(spots.indexOf(near)+1)%spots.length].label;
   return {x,y,nearest,label:near.label,voices:{},observation:near.observation,
    question:['试着从「'+z+'」移向「'+next[0]+'」，中间哪一处让视线转弯？','Look from “'+e+'” toward “'+next[1]+'”. Where does your eye change direction?']};
  }
  const dx=(near.x-x)*ratio,dy=near.y-y;
  const [dir,to]=Math.abs(dx)>Math.abs(dy)?(dx>0?['向右','right']:['向左','left']):(dy>0?['向下','down']:['向上','up']);
  return {x,y,nearest,label:['对照 · '+z,'Compare · '+e],voices:{},
   observation:['从你选的位置'+dir+'看，找到「'+z+'」。'+near.observation[0],'Look '+to+' from your spot toward “'+e+'”. '+near.observation[1]],
   question:['从你选的地方往「'+z+'」看，两处怎样在整体里连起来？','Look from your spot toward “'+e+'”. How do they connect in the whole work?']};
 }
 // The archive contains several casts and studies of the same features.
 // Reuse a looking exercise only where it fits the actual pose in this view.
 const features={
  head:['头部','Head','把头的朝向和肩线放在一起看，想象颈部怎样转动。','Compare the head with the line of the shoulders to feel the turn of the neck.'],
  hair:['发际','Hairline','沿发际描出一条弧线，注意起伏的发束怎样衬托额头。','Follow the hairline to see how the locks frame the forehead.'],
  brow:['眉弓','Brow','从突出的眉弓向眼窝里看，很小的一段距离就有明显的进退。','Look from the projecting brow into the eye socket. Depth changes quickly here.'],
  eyes:['眼睛','Eyes','把两眼想象成一条线，用它判断头部倾斜的角度。','Join the eyes with an imaginary line to gauge the tilt of the head.'],
  cheek:['面颊','Cheek','沿颧骨向下看，找出面颊转向侧面的位置。','Trace the cheekbone down to where the face turns away.'],
  nose:['鼻梁','Nose','比较鼻梁两侧，面孔的朝向在这里最容易辨认。','Compare the two sides of the nose to read the direction of the face.'],
  mouth:['嘴角','Mouth','把嘴角的走向和眼睑相比，试着读出表情。','Compare the corners of the lips with the eyelids to read the expression.'],
  chin:['下巴','Chin','下颌的弧线让面部在下方收束。','The jaw gathers the planes of the face into a curve.'],
  beard:['胡须','Beard','胡须的起伏把下半张脸向下延伸。','The uneven masses of the beard extend the lower face.'],
  neck:['颈部','Neck','脖颈是头部和躯干之间的转轴。试着按这个角度转头。','The neck is a pivot. Try turning your own head to match.'],
  shoulder:['肩部','Shoulder','沿肩头绕一圈，看上臂和躯干在什么地方分开。','Follow the shoulder around to where arm and torso separate.'],
  chest:['胸口','Chest','沿胸前的起伏找出身体的正面，再看头是否朝着同一方向。','Find the front of the chest and compare its direction with the head.'],
  arm:['手臂','Arm','把手臂的方向延长，想象动作接下来往哪里走。','Extend the line of the arm to imagine the next gesture.'],
  elbow:['肘部','Elbow','弯曲的手臂在这里换了方向，注意弯折处围出的形。','Notice the space enclosed as the arm changes direction.'],
  hands:['手部','Hands','目光沿着双臂汇到手上，动作在这里收拢。','Follow the arms toward the hands where the gesture gathers.'],
  folds:['衣褶','Folds','顺着衣褶寻找被遮住的身体，猜一猜它下面的姿势。','Use the folds to infer the posture of the hidden body.'],
  hem:['下摆','Hem','衣摆靠近地面，把身体的重量引向下方。','The hem draws the weight of the body toward the ground.'],
  trunk:['躯干','Torso','把肩膀和胯部各连成一条线，试着顺着两条线扭转身体。','Draw lines across the shoulders and hips and try matching their twist.'],
  knee:['膝部','Knee','沿膝盖上下的两段看，腿在这里改变了方向。','Compare the leg above and below the knee to read its change of direction.'],
  leg:['腿部','Leg','沿腿的走向往下找，判断身体的重量往哪里落。','Trace the leg downward to see where the weight settles.'],
  feet:['脚下','Footing','只看脚与地面接触的位置，判断身体是站稳了还是要迈步。','Use the foot contacts alone to decide how securely the figure stands.'],
  rest:['底座','Base','用手挡住底座再松开，比较形体的稳定感。','Cover the base, then reveal it to test how securely the form sits.'],
  cut:['截面','Cutoff','从形体突然中断的地方接着想象，补出没有出现的部分。','Mentally continue the shape beyond its abrupt cutoff.'],
  gap:['间隙','Gap','把两段轮廓之间的空处看成一个形，试着把它描出来。','Trace the empty space between the contours as a shape in its own right.'],
  join:['相接处','Contact','紧挨的形体共用一段轮廓，换个方向看也许就分开了。','Adjacent forms share a contour that might separate from another angle.'],
  pair:['相靠的头','Paired heads','两个头靠在一起，把视线引到彼此之间。','Two close heads direct attention into the space between them.'],
  flight:['抬高的腿','Lifted legs','腿脚指向上方，打乱了身体通常直立的方向。','Upturned legs reverse the usual orientation of a standing body.'],
  block:['石块','Block','石块的宽度压过下方的肩膀，让重量一眼就能看见。','A block wider than the shoulders makes the load palpable.'],
  rock:['岩块','Rock','粗砺的石块保留了大体积，衬得旁边的身体更细小。','The rough mass of stone makes the adjacent figure seem smaller.'],
  border:['边框','Frame','沿外缘走一圈，看看人物怎样适应有限的浮雕空间。','Follow the rim to see how the figure fits within the relief.'],
  ankle:['踝部','Ankle','由脚背追到脚踝，试着想象腿部向上延伸的角度。','Trace the instep to the ankle and imagine the rising leg.'],
  toes:['脚趾','Toes','并排的小形顺着脚面展开，能看出长短的差别。','The row of small forms varies in length across the foot.'],
  heel:['脚跟','Heel','脚跟厚实的弧面与前端分开的脚趾形成对照。','The single rounded heel contrasts with the divided toes.'],
  palm:['掌心','Palm','托举的掌心把上方的重量汇到下方的手腕。','The cupped palm channels the load down toward the wrist.'],
  fingertip:['指尖','Fingertip','指尖在轮廓上伸出来，提示手掌弯曲的方向。','A projecting fingertip gives the direction of the curved hand.']
 };
 const sculptureRoutes={
  aic_64916:[[43,13,'head'],[47,36,'trunk'],[71,75,'leg']],
  aic_11320:[[65,17,'head'],[42,37,'trunk'],[63,58,'knee']],
  aic_719:[[52,13,'head'],[49,57,'hands'],[31,83,'hem']],
  aic_16963:[[56,18,'head'],[44,28,'elbow'],[53,65,'knee']],
  aic_6727:[[60,12,'head'],[45,30,'arm'],[27,83,'feet']],
  aic_69852:[[44,15,'cut'],[47,36,'trunk'],[50,75,'gap']],
  aic_11321:[[56,16,'block'],[24,37,'head'],[79,72,'leg']],
  aic_13600:[[42,28,'brow'],[36,42,'mouth'],[48,73,'rest']],
  aic_8961:[[48,30,'eyes'],[46,57,'neck'],[25,76,'folds']],
  aic_96210:[[56,29,'pair'],[52,45,'join'],[61,67,'leg']],
  aic_8964:[[48,36,'brow'],[45,46,'nose'],[39,62,'beard']],
  cma_98627:[[44,16,'head'],[76,32,'elbow'],[46,85,'feet']],
  cma_100824:[[51,33,'eyes'],[64,51,'mouth'],[41,73,'neck']],
  cma_136514:[[53,23,'flight'],[62,48,'join'],[25,72,'rock']],
  cma_146868:[[52,27,'head'],[71,48,'shoulder'],[44,70,'arm']],
  cma_119748:[[43,24,'hair'],[45,42,'nose'],[43,57,'beard']],
  cma_98103:[[49,13,'head'],[47,39,'folds'],[50,60,'hands']],
  cma_124871:[[48,24,'pair'],[30,48,'knee'],[61,64,'join']],
  cma_119747:[[46,27,'brow'],[46,45,'beard'],[50,77,'rest']],
  cma_146869:[[75,40,'elbow'],[58,51,'join'],[39,65,'knee']],
  cma_161644:[[48,15,'border'],[51,31,'arm'],[51,53,'trunk']],
  cma_98128:[[50,24,'pair'],[44,38,'join'],[51,73,'rock']],
  cma_124872:[[61,33,'hair'],[36,47,'cheek'],[46,67,'neck']],
  cma_97730:[[56,39,'ankle'],[71,63,'heel'],[28,78,'toes']],
  cma_136519:[[46,30,'brow'],[49,53,'nose'],[47,74,'mouth']],
  cma_136517:[[48,27,'eyes'],[35,38,'cheek'],[47,77,'rest']],
  cma_136516:[[67,24,'head'],[46,47,'join'],[51,77,'rest']],
  cma_125870:[[34,37,'hair'],[50,54,'brow'],[53,73,'mouth']],
  cma_136515:[[49,26,'hair'],[46,52,'eyes'],[49,75,'mouth']],
  cma_149287:[[21,39,'border'],[44,38,'join'],[68,63,'knee']],
  cma_119745:[[42,25,'rock'],[68,42,'fingertip'],[48,58,'palm']],
  cma_97647:[[48,19,'cut'],[49,41,'knee'],[50,71,'leg']],
  cma_138882:[[50,24,'pair'],[50,47,'join'],[49,83,'rest']],
  cma_146870:[[44,32,'eyes'],[49,53,'neck'],[52,75,'rest']],
  cma_123214:[[55,12,'border'],[50,35,'join'],[44,63,'leg']],
  cma_171646:[[49,31,'brow'],[49,44,'beard'],[50,82,'rest']],
  aic_265059:[[48,35,'eyes'],[50,49,'chin'],[67,68,'folds']],
  arc_pp227301:[[41,28,'brow'],[29,40,'nose'],[32,65,'beard']]
 };

 function kind(m){
  const s=m.section,v=m.medium||'';
  if(/photograph|gelatin silver|chromogenic|albumen/i.test(v))return 'photo';
  if(/etching|woodblock|woodcut|lithograph|screenprint|engraving|drypoint|aquatint/i.test(v))return 'print';
  if(/graphite|pencil|charcoal|crayon|chalk/i.test(v))return 'line';
  if(/oil on|acrylic on|tempera/i.test(v))return 'painting';
  if(/ink/i.test(v)||s==='china')return 'ink';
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
  if(objectKind(m))return objectSpots(m);
  const path=paths[kind(m)],spots=samplePainting(img);
  spots.forEach((s,i)=>{
   const {place,here,there,side,delta,edge,clear,relative,axis}=s.reading;
   const focus=[['视觉重心','Focus'],['空间层次','Depth'],['线条与节奏','Rhythm']][i];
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
   if(i===0&&Math.abs(relative)>25){
    const brighter=relative>0;
    s.observation=[place[0]+'这一带比全幅的平均明暗'+(brighter?'亮':'暗')+'。试着眯眼看，哪些部分会和它连成一块？',
     'This area near the '+place[1]+' is '+(brighter?'lighter':'darker')+' than the image on average. Squint. What merges with it?'];
   }
   if(i===1&&['ink','line','photo','print'].includes(kind(m)))s.question=path[2];
   if(i===2){
    const horizontal=axis>0;
    if(Math.abs(axis)>.16&&edge>2){
     s.observation=[place[0]+'这一小片，'+(horizontal?'横':'竖')+'向的边缘更明显。沿着它们移动，在哪里得换方向？',
      'Near the '+place[1]+', '+(horizontal?'horizontal':'vertical')+' edges stand out. Follow them. Where do you need to turn?'];
    }
    s.question=path[3];
   }
  });
  return spots;
 }
 function intro(art){
  const [a,b,c]=art.spots;
  if(objectKind(art))return `<h4>${t('画外导赏 · 形体与空间','Museo Vivo · Form and space')}</h4><p>${esc(l(pathFor(art)[0]))}</p>`;
  const first=a.reading,second=b.reading;
  const comparison=first.here[0]===second.here[0]?
   t('在'+first.place[0]+'和'+second.place[0]+'都能找到'+first.here[0]+'。试着让目光在两处来回，比较周围的明暗怎样改变同一种颜色的分量。','Compare the '+first.here[1]+' near the '+first.place[1]+' and the '+second.place[1]+'. Notice how the surrounding tones give the same color different weight.'):
   t('把目光从'+first.place[0]+'的'+first.here[0]+'移到'+second.place[0]+'的'+second.here[0]+'。退远一点，看哪一块颜色先融进背景，另一块又把目光引向哪里。','Move from the '+first.here[1]+' near the '+first.place[1]+' to the '+second.here[1]+' near the '+second.place[1]+'. Step back. Which area merges with its surroundings first, and where does the other lead?');
  return `<h4>${t('画外导赏 · 图像分析','Museo Vivo · Visual study')}</h4><p>${esc(l(paths[kind(art)][0]))}</p><p>${esc(first.clear&&second.clear?comparison:l(c.observation))}</p>`;
 }
 function record(m){
  const path=pathFor(m);
  const author=maker(m),study=!objectKind(m)&&window.galleryStudies[author];
  return `<details class="record-study"><summary>${t('作品导赏 · 3 个鉴赏点','Art guide · 3 prompts')}</summary>
    <small>${esc(m.medium||'')}</small><p>${t('本站没有这件作品的图像。请打开上方原始档案，对照以下问题观看。','Open the source above to view the work alongside these prompts. No image is hosted here.')}</p>
    ${(m.credits||[maker(m)]).map(background).join('')}
    <h4>${t('画外 · 观看线索','Museo Vivo · Looking prompts')}</h4><p>${esc(l(path[0]))}</p>
    <ol>${path.slice(1).map(q=>`<li>${esc(l(q))}</li>`).join('')}</ol>
    ${study?`<p><b>${t('换个角度看 · 画外','Another way to look · Museo Vivo')}</b><br>${esc(l(study))}</p>`:''}</details>`;
 }
 function insight(id,art,n){
  if(objectKind(art)){
   const record=source(art);
   if(n===3||!record)return l(art.spots[n].question);
   if(id==='dada_wheel')return l([
    ['杜尚说过，看它转动让他想到壁炉里的火苗。再看看车叉，正是有了这个静止的参照，我们才看得出每一转。','Duchamp compared watching it turn to watching flames. Look back at the fork. Its stillness makes each revolution visible.'],
    ['想象把车叉拔出来，各自的用途就回来了。杜尚最小的改动，恰好发生在让两件日用品都换了身份的地方。','Imagine lifting out the fork. Each object gets its use back. The smallest intervention changes the identity of both.'],
    ['凳子原来让人坐下歇脚，车轮带人出发。现在，一个稳稳站住，一个只能原地转。我们倒成了可以绕着它走的人。','A stool lets you rest, a wheel lets you leave. Now one stands still and the other turns in place. We are the ones free to walk around them.']
   ][n]);
   return l(n===0?record.fact:n===1?art.spots[n].question:record.value);
  }

  const local=n>0&&n<3&&(detailReadings[id]?.[n-1]||closeStudies[id]?.[n]);
  if(local)return l(local);
  if(lookingNotes[id]&&n<3)return l(lookingNotes[id]);
  const r=art.spots[n]?.reading;
  if(!r?.clear)return l(art.spots[n].question);
  const {here,there,side,delta,edge,place}=r;
  if(n===2&&edge<=3)return t('从'+place[0]+'慢慢退回全幅。如果近看时的小痕迹先消失，记住最后还看得清的那条边。它决定了远看时形状能不能立住。','Step back from the '+place[1]+'. As small marks fade, notice which edge survives. That is what holds this shape together at a distance.');
  if(n===2)return t(
   '从'+place[0]+'的'+here[0]+'朝'+side[0]+'看。细节对比强的一侧，眼睛容易逐个辨认，柔和的一侧则更容易一眼扫过。疏密就这样控制了我们看一幅作品的速度。',
   'Move from the '+here[1]+' near the '+place[1]+' toward the area '+side[1]+'. Stronger contrasts let you pick out individual marks while softer ones invite a quick sweep. That change of pace gives the work rhythm.');
  if(n===1&&(here[0]===there[0]||kind(art)!=='painting'))return t('比较'+place[0]+'和它'+side[0]+'的两处边缘。清楚的一边常常显得离我们更近。假如把它们处理得一样清晰，前后关系还看得出来吗？','Compare the edge near the '+place[1]+' with another '+side[1]+'. A sharper edge often feels nearer. Would you still sense the distance if both were equally clear?');
  if(n===1)return t(
   '暂时挡住'+side[0]+'的'+there[0]+'，再看'+place[0]+'的'+here[0]+'。如果它一下子没那么显眼了，刚才吸引你的就有两种颜色相互衬托的功劳。换一幅画，也可以用这个办法找出容易被忽略的配色。',
   'Cover the '+there[1]+' '+side[1]+' and look again at the '+here[1]+' near the '+place[1]+'. If it loses intensity, its neighbor was doing part of the work. Try this with a quiet supporting color in another picture.');
  if(delta>=15)return t(
   '从'+place[0]+'的'+here[0]+'往'+side[0]+'看，先眯眼再睁开。细节模糊后，明暗差大的交界仍容易看清，像给眼睛留了路标。再看全幅，注意这条路把你带向哪里。',
   'Squint at the '+here[1]+' near the '+place[1]+' and look '+side[1]+'. Strong changes in brightness survive when fine marks blur. They act like signposts. Open your eyes and follow that route across the work.');
  return t('眯眼比较'+place[0]+'的'+here[0]+'和'+side[0]+'那一片。亮度接近的地方容易连成一片。睁开眼，最先把它们分开的颜色或纹理，就是近看时才读得出的层次。',
   'Squint at the '+here[1]+' near the '+place[1]+' and its neighbor '+side[1]+'. Similar brightness can join them into one mass. Open your eyes to see which color or texture separates them again. That is a layer of detail visible up close.');
 }
 return {prepare,background,maker,intro,record,insight,objectKind,tap,source};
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
  ['顺着鞍具的下沿看，它横跨在前腿和后腿之间。马颈斜向前探，鞍具却把视线稳在背上，让人想到它还能承受骑手的重量。','Trace the lower edge of the saddle between the legs. The neck reaches forward while the saddle steadies the back, inviting you to imagine the weight of a rider.'],
  ['只看蹄子接触地面的几处，再抬眼看马颈。底下越稳，向前探出的姿态越像是克制住的一步。','Look at the hoof contacts, then the neck. The steadier the footing looks, the more the forward reach feels like a step held back.']],
 cma_137198:[
  ['正面的花纹舒展开，两侧的纹样却像被挤窄了。顺着它们想象看不见的另一面，罐腹的圆度就出来了。','The ornament spreads out at the front and appears squeezed at the sides. Follow it around the unseen back to sense the roundness of the jar.'],
  ['把下腹的一圈纹样遮住，再放开。横向的分界把宽腹和窄足分开，让眼睛读出器身收紧的过程。','Hide the lower band, then uncover it. The horizontal division separates the wide belly from the narrow foot and makes the taper easier to follow.']],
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
