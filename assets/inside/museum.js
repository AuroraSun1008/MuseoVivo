// Bilingual paraphrases of the linked institution records. Looking questions are our own.
// [record zh/en, three guided comparisons at the original stops or explicit x/y percentages]
const museumNotes={
vangogh:[
 '梵高住在法国圣雷米时，从窗外观察黎明前的天空。纽约现代艺术博物馆指出，左侧明亮的星是金星。这幅画把实地观察与想象结合起来，让夜景承载情绪，也是现代绘画探索主观表现的一个例子。',
 'In Saint-Rémy, Van Gogh watched the sky before dawn. MoMA identifies the brilliant light left of center as Venus. The view from his window became a starting point for invention, part of a turn in modern painting toward subjective expression.',
 ['比较两个旋涡的大小，目光在哪儿加速？','Compare the two curls. Where does your eye speed up?'],
 ['把柏树和教堂尖顶并排看，哪一条竖线更稳？','Compare the cypress and steeple. Which vertical feels steadier?'],
 ['同样是黄光，窗框和星晕怎样改变它的边界？','Compare the limits of yellow in the windows and the stars.']],
monet:[
 '芝加哥艺术博物馆将这幅 1906 年的作品放在莫奈反复描绘吉维尼池塘的系列中。1909 年，他在巴黎以水景系列展出睡莲作品。同一座花园给了他反复研究光线和倒影的机会。',
 'The Art Institute places this 1906 painting within Monet’s sustained study of his pond at Giverny. He exhibited water landscapes in Paris in 1909. Returning to one garden allowed repeated experiments with light and reflection.',
 ['找一找池岸。没有地平线，怎么判断水面远近？','Without a horizon, what tells you how far the water stretches?'],
 ['比较粉白与紫红，花怎样浮出水面？','Compare pink and violet. What lifts the flower above the pond?'],
 ['沿倒影往下，在哪片叶子上回到水面？','Follow the reflection down. Which pad returns you to the surface?']],
cassatt:[
 '美国国家美术馆介绍，卡萨特在信中提到印象派同行德加曾帮助她画这幅作品。馆方推测他可能参与了后方墙角的处理。孩子松散的坐姿也让我们看到卡萨特对儿童独立性情的关注。',
 'The National Gallery of Art notes that Cassatt acknowledged help from her fellow Impressionist Degas in a letter. He may have worked on the corner behind the chairs. Cassatt allowed the child a posture and mood of her own.',
 ['视线和手臂的方向怎样改变坐像的正式感？','How do her gaze and arms change the formality of the pose?'],
 ['用两把椅子作参照，比较小狗和女孩占据的空间。','Use the chairs to compare how the dog and girl occupy space.'],
 ['想象把墙角拉平，房间的纵深会变吗？','Imagine flattening the corner. What happens to depth?']],
leonardo:[
 '卢浮宫将画中人认作丽莎·盖拉尔迪尼。达·芬奇在杨木板上作画，借薄层罩染让明暗像烟雾一样衔接。这种文艺复兴时期的绘画处理称为晕涂法。',
 'The Louvre identifies the sitter as Lisa Gherardini. Leonardo painted on poplar. Thin glazes create smoky transitions between light and shade, a Renaissance technique known as sfumato.',
 ['嘴角的暗线在哪里融进脸颊？','Where does the line of the mouth dissolve into the cheek?'],
 ['对照桥拱与肩缘，哪一处的轮廓更清楚？','Compare the edges of the arches and shoulder. Which is clearer?'],
 ['顺着两只手的指尖走，视线如何回到画面中心？','Follow the fingers. How do they lead back to the center?']],
vermeer:[
 '莫瑞泰斯皇家美术馆把这件作品归为荷兰绘画中的 tronie，即着重表现神态和装束的人物习作。馆方指出，维米尔用上方的亮点和下方白领映出的柔光，让人看见一颗珍珠。',
 'The Mauritshuis classifies this as a tronie, a Dutch study of character and costume. Vermeer suggests the pearl through a sharp glint above and a soft reflection of the white collar below.',
 ['遮住下方的反光，只剩一个亮点时还像珍珠吗？','Hide the lower reflection. Does the remaining glint still look round?'],
 ['从眼睛看到下唇，哪一处亮光让你停下？','Move from eye to lip. Which glint holds you?'],
 ['沿蓝色由浅入深，头巾在哪里转向背面？','Follow the darkening blue. Where does the cloth turn away?']],
hokusai:[
 '大都会艺术博物馆指出，北斋借透视把富士山缩成浪弧下的小三角。江户时代的这幅木版画也让我们看到他的风景版画用色，传统靛蓝与舶来的普鲁士蓝都进入了他的调色范围。',
 'The Met points to Hokusai’s play with perspective. Mount Fuji shrinks to a triangle under the wave. His Edo-period landscape prints drew on both indigo and imported Prussian blue.',
 ['把小钩与整道浪弧比较，哪个动作重复了？','Compare each hook to the crest. What motion repeats?'],
 ['近浪和远山的三角形，哪一个看起来更大？','Which triangle looks larger, the near crest or distant peak?'],
 ['船上人的头与浪花相比有多大？','Compare the size of the boatmen’s heads with the foam.']],
arc_almond:[
 '梵高博物馆介绍，1890 年梵高把这幅画送给弟弟提奥和弟媳乔，庆祝他们的儿子出生。早春开放的杏花寄托着新生的寓意。梵高收藏的日本版画也给了他构图上的启发。',
 'The Van Gogh Museum describes this as a gift to his brother Theo and sister-in-law Jo on the birth of their son in 1890. Early almond flowers suggested new life. Van Gogh also drew on the Japanese prints he collected when composing the picture.',
 [55,89,'枝干入画','Truncated trunk','树干在画框外延伸，你觉得自己站在哪里？','The trunk runs beyond the frame. Where does that put you?'],
 [49,34,'枝间的蓝','Blue between branches','只看枝条围出的蓝色，空隙也有方向吗？','Follow the blue gaps alone. Do they suggest a direction?'],
 [74,20,'花簇','Flower clusters','沿细枝比较花朵的疏密，目光在哪里停顿？','Follow the blossom spacing. Where does the eye pause?']],
cma_140441:[
 '克利夫兰艺术博物馆将这页作品著录为明代沈周《虎丘十二景图》之一，作于 1490 年以后。册页每翻一页便能换一个视点，这里从停船的河道望向苏州虎丘。',
 'Cleveland dates this leaf from Shen Zhou’s Twelve Views of Tiger Hill to after 1490. The Ming album offers successive viewpoints. Here the view begins at a canal mooring in Suzhou.',
 [11,20,'远塔','Distant pagoda','比较塔和近树的高度，距离怎么显现？','Compare the pagoda with the nearer trees. How does distance appear?'],
 [62,52,'树丛','Tree groups','顺着墨色浓淡，分出前后几层树。','Separate the layers of trees by their ink tones.'],
 [59,90,'泊舟','Moored boat','船边留出的纸白，怎样让水面打开？','How does the bare paper around the boat open up the water?']],
cma_135836:[
 '克利夫兰艺术博物馆将巨然这幅绢本立轴视为北宋巨碑式山水的代表。画心高约 185 厘米，宽约 56 厘米。高而窄的幅面让观众的目光可以从山脚一路向上游走。',
 'Cleveland presents Juran’s ink hanging scroll as an example of monumental Northern Song landscape. Its painted silk measures about 185 by 56 cm. The tall format lets the gaze travel up from the foot of the mountain.',
 [50,39,'主峰','Peak','山脊在哪儿隐入淡墨？','Where does the ridge fade into lighter ink?'],
 [41,63,'山腰','Hillside','浓墨集中在哪里？','Where do the darker marks gather?'],
 [50,78,'山脚','Foothills','从山脚到峰顶，视线转了几次弯？','Count the turns your gaze makes on its ascent.']],
cma_149563:[
 '据克利夫兰艺术博物馆介绍，罗丹起初为雕塑大门《地狱之门》构思了这个人物，设想诗人但丁从高处俯视。单独看这件青铜雕塑时，原先朝向门下众人的视线也可能被读作内省。',
 'Cleveland traces Rodin’s figure to Dante above The Gates of Hell. Seen independently in bronze, the poet’s downward gaze over the scene below can also read as inward reflection.',
 [53,26,'下颌与手','Chin and hand','手在托住头，还是头在压着手？','Is the hand lifting the chin or the chin bearing down?'],
 [68,43,'肩与臂','Shoulder and arm','跟着亮面走，肩膀朝哪边转？','Follow the highlights. Which way does the shoulder turn?'],
 [31,62,'膝部','Knee','从膝盖往上看，身体的重量落在哪里？','Trace upward from the knee. Where does the weight settle?']],
cma_132819:[
 '馆方指出，这匹唐代陶马来自一组随葬的出行仪仗俑。绿、琥珀色和透明的浅釉与墓主人较高的社会地位有关。把它放回队列中，就能理解塑造马匹姿态的意义。',
 'Cleveland places this Tang horse in a procession of tomb figures. The green, amber and clear pale glazes signaled the occupant’s high status. Imagine this posture within a larger procession.',
 [31,31,'马颈','Neck','从耳尖沿马颈往下，哪一段最有张力？','Trace the neck from the ears. Where is tension strongest?'],
 [55,45,'鞍具','Saddle','鞍具的边缘怎样贴合马背的起伏？','How does the saddle follow the curve of the back?'],
 [59,82,'马蹄','Hooves','比较前后腿的角度，马像要迈步吗？','Compare the legs. Is a step imminent?']],
cma_137198:[
 '克利夫兰艺术博物馆将这只罐列为元代青花瓷的典型，特别提到器形、蓝色和纹样轮廓。肩部釉面有刻字，馆方据此推测它可能曾放在宫中的特定位置。',
 'Cleveland highlights the silhouette, blue and sharply outlined patterns of this Yuan jar. Marks scratched into the glaze at the shoulder suggest it may once have had an assigned place in a palace.',
 [24,44,'狮首','Lion mask','从罐口沿外缘往下看，狮首让罐肩的弧线在哪里拐了弯？','How does the mask interrupt the silhouette?'],
 [50,50,'腹部纹饰','Central motif','沿着花枝往两侧走，花纹怎样提示罐腹的弧度？','Follow the stems sideways. How do they reveal the curve of the belly?'],
 [50,75,'下腹纹带','Lower band','器身变窄时，纹样的间距怎么变？','How does spacing change as the body narrows?']],
cma_138689:[
 '馆方将这件方卣归为商代晚期的青铜礼器，用于盛酒。此类器物常将鸟与龙纹结合，这件却以少见的鸟纹装饰见长。细看不同纹带，能发现铸造时对秩序的把握。',
 'Cleveland identifies this late Shang bronze as a ritual wine vessel. Birds commonly appear alongside dragons on related vessels. The emphasis on birds here is unusual.',
 [49,11,'提梁','Handle','圆弧和方正的器身怎样互相衬托？','Compare the arc with the angular body.'],
 [50,39,'盖与身','Lid and body','哪一条横线区分了盖和身？','Which horizontal separates the lid from the body?'],
 [39,65,'鸟纹','Bird ornament','从凸出的棱向两边看，鸟纹怎样相互呼应？','Compare the birds on either side of the ridge.']],
cma_143278:[
 '馆方指出，围住画布的窄木条是蒙德里安亲自设计的原框，颜色与画面上的灰色一致。观看这幅 1927 年的抽象画时，画框也提供了理解作品边界的线索。',
 'Cleveland identifies the narrow wooden surround as Mondrian’s original frame, painted to match the gray in the composition. The frame itself becomes a clue to the boundaries of this 1927 abstraction.',
 [12,21,'红色与黑线','Red and black','黑线把红色分成两段，哪段看起来更重？','Which part of the divided red feels heavier?'],
 [43,90,'蓝色底边','Blue at the base','挡住蓝色，构图向哪里倾斜？','Cover the blue. Where does the balance tip?'],
 [93,51,'窄黄条','Narrow yellow','这条黄和左上角的红如何取得平衡？','How does this yellow balance the upper left red?']],
dada_fountain:[
 '费城艺术博物馆以历史照片和出版物回顾杜尚的《泉》如何在 1917 年引发争论。眼前是斯蒂格利茨拍摄的照片。讨论现成品时，也要分清当年的物件、它的影像和后来的复制品。',
 'The Philadelphia Museum of Art revisited the 1917 controversy through photographs and publications. Here we see Stieglitz’s photograph. Distinguish Duchamp’s readymade from its image and subsequent replicas.',
 [27,62,'署名','Signature','先遮住署名，再看一次，你怎样称呼这件东西？','Hide the signature. What would you call the object now?'],
 [48,30,'弧形阴影','Curved shadow','光线怎样改变你对瓷面体积的判断？','How does lighting describe the ceramic volume?'],
 [52,69,'底座','Support','留意底座，它怎样提示展览的语境？','What does the support imply about display?']],
pm_carlton:[
 '孟菲斯设计团体的官方产品档案将索特萨斯于 1981 年设计的 Carlton 视作团体打破设计惯例的代表。像人形一样的外轮廓，也让收纳家具带上了角色感。',
 'Memphis presents Sottsass’s 1981 Carlton as a challenge to conventions of good design. Its almost human silhouette gives a storage object the presence of a character.',
 [50,11,'顶部方框','Upper square','只看外轮廓，方框像人的哪个部位？','Read the silhouette as a figure. What does the square suggest?'],
 [27,41,'斜撑','Diagonal','斜线如何改变你放书的想象？','How do the diagonals change where you imagine placing books?'],
 [50,76,'抽屉','Drawers','遮住底部，书架还有重心吗？','Cover the base. Does the shelf still feel grounded?']],
met_436105:[
 '大都会艺术博物馆将大卫的《苏格拉底之死》放在法国大革命前夕的新古典主义背景中。画家把古代故事里的人物像浮雕一样沿横向展开，用手势串起信念与死亡的冲突。',
 'The Met situates David’s painting in Neoclassicism on the eve of the French Revolution. He stages the ancient story like a relief, linking the figures through gestures as Socrates faces death for his beliefs.',
 [68,36,'举起的手','Raised hand','手指的方向怎样冲破横向的人群？','How does the finger break the horizontal grouping?'],
 [51,45,'毒杯','Cup','两只手之间还差多远，时间仿佛停在哪一刻？','How far apart are the hands? What instant is suspended?'],
 [25,62,'床边的人','Figure by the bed','低头的姿势和举手形成怎样的对照？','Compare the bowed head with the raised hand.']]
};

// Original short exchanges for the default pair, not museum text or quotations.
const openingTalk={
vermeer:['我沿着耳环画了一圈，走到暗处就找不到边了。','I tried tracing the pearl and lost its rim in the dark.','我倒先看到三个亮点，眼睛、嘴唇、耳环。只看一个，反而不像光了。','I see three glints, eye, lip and pearl. Isolate one and it hardly reads as light.','那我收回刚才那条线。是这几处白彼此照应，让人把圆补全了。','Then I can give up tracing. Those whites work together and the eye completes the circle.'],
vangogh:['这片天转得这么急，我倒想把下面的屋檐遮起来试试。','That sky turns so fast. I wonder what happens if we hide the roofs.','等等，先别遮。看那一排小黄窗，星星到了地上，就被框成了方块。','Wait. Look at the little yellow windows. The stars land and get boxed into squares.','这么看，同一抹黄在下面安静，在上面却散开了。屋檐得留下。','So the same yellow settles below and scatters above. Let’s keep the roofs.'],
monet:['我追着这一片蓝往远处走，怎么连岸也没找到？','I followed this blue into the distance. Where did the bank go?','你走远了，我还在数叶子呢。它们一片片横着排，水面就平了。','You went far. I stayed to count the pads. Their horizontal rows level the water.','对，只遮住几片叶子，蓝就深下去，像又能从里面望到天。','Yes, hide a few pads and the blue opens up into sky again.'],
leonardo:['我盯紧了嘴角，笑意反而淡了。','The harder I stare at the mouth, the fainter the smile.','你换个地方盯，看看眼睛。嘴角还留在余光里吧？','Look up at the eyes. Can you still sense the mouth at the edge of your vision?','又回来了。嘴角那一点暗慢慢散进了脸颊，难怪找不到一根固定它的线。','It’s back. The shadow fades into the cheek. There’s no single line pinning it down.'],
cassatt:['这椅子蓝得这么响，我差点没注意到她手臂有多松。','That blue is so loud I almost missed how loose her arm is.','你看另一把，同样的蓝框住一只蜷成团的小狗。','Another patch of the very same blue frames a dog curled into a ball.','难怪她显得这样自在。两把椅子放在一起，才看出她伸展得有多开。','Now I see how freely she stretches. It takes both chairs to show it.'],
hokusai:['浪尖像要扑下来了，我的眼睛却还在往上爬。','The wave is about to fall. Why is my eye still climbing?','因为小钩一个接一个。你把它们连起来，正好又是一道大浪。','One hook follows another. Link them and they make another wave.','顺着这道弧再往里看，富士山居然小得像片浪花。','Follow that arc inward. Fuji looks small enough to be foam.'],
arc_almond:['我总觉得树枝还要往画外长。你看，画框正好把它截断了。','It feels as if the branch keeps growing past that cut at the frame.','你顺着树枝走，我看的是它切出来的一块块蓝。每一块都不一样。','You follow branches. I see the blue shapes between them. No two are alike.','这么一看，哪怕没有花，那些蓝的宽窄变化也能把视线带到枝头。','Even without flowers, those narrowing patches of blue lead right to the tips.'],
cma_140441:['我一眼就看到了左边的塔。它这么细，为什么没淹在树里？','How does that slender tower on the left hold its own against the trees?','看树点有多密，再看看塔旁边，那里一下就空了。','See how the dots of foliage crowd together, then clear around the tower.','那片空白还真有分量。拿手挡掉一半，塔就往树丛里退了。','That blank space carries weight. Cover half of it and the tower sinks into the trees.'],
cma_149563:['我盯着托住下巴的手，自己肩膀都绷紧了。','Looking at that hand beneath the chin makes my shoulder tense.','我还看到肩、膝、手背上几处相似的亮斑。把它们连起来试试。','Try joining the glints on the shoulder, knee and hand.','绕了一圈又回到脸上。原来全身都在用力，脸却几乎藏进阴影里了。','I end up at the face again. The whole body strains while the face almost disappears in shadow.'],
cma_137198:['我还以为这圈纹样会一直绕下去，到了狮头这里偏偏凸出来了。','I expected the blue to circle the jar until this lion broke the outline.','可它两边各有一只，连打断的地方也在重复。','Yet there’s one on either side. Even the interruption repeats.','对，先是眼睛沿花纹走，到了这里，就想绕到罐子背后去了。','Exactly. First the pattern draws my eye along. Then I want to walk behind the jar.'],
cma_132819:['我看这匹马要动了，脖子往前探得这么远。','That reaching neck makes me think the horse is about to move.','可你看脚底，四条腿都收在一小块底板上。','Yet look underneath. Four legs gathered onto one little platform.','上下两股劲拧着，才有了将走未走的这一刻。','That pull between reaching and standing still catches a moment before a step.'],
cma_138689:['我先看到一道圆弧，下面却是方的。','My eye catches the arc before the angular body.','往下看，每层纹样又把方正的轮廓重复了一遍。','And each band below repeats the angular outline.','要是遮住提梁，器身就沉下去了。那道弧像是已经把重量提了起来。','Hide the handle and the body settles. The arc almost lifts its weight.'],
cma_143278:['这一大块红怎么没把画面拉到左边去？','Why doesn’t all that red pull the picture left?','先别管红，遮住右边那一小条黄试试。','Forget the red for a second. Hide the thin yellow on the right.','还真偏了。原来细细一条颜色，贴着边也能撑住这么大的红。','It tilts. A sliver at the edge can balance a whole field of red.'],
dada_fountain:['我差点把这当成一尊雕像。那一道阴影把白瓷托得多庄重。','That shadow makes the porcelain look almost monumental.','你说的是照片里的光吧？要是换个角度拍，它还这么庄重吗？','You mean the light in the photograph? What if the camera moved?','这倒有意思。我们在评杜尚选的东西，也在评摄影师让它怎么被看见。','Interesting. We’re judging both Duchamp’s choice and the photographer’s way of showing it.'],
pm_carlton:['那两道斜线真像举起来的胳膊。','Those diagonals look like raised arms.','再加上顶端的方脑袋，我都忘了要往哪里放书。','Add the square head and I forget where the books go.','我也差点忘了。等书摆上去，这个姿势还看得出来吗？','Me too. Would the pose survive a shelf full of books?']
};
// The first stop already has a dialogue above. At the two returns, look
// for a different unit of repetition and what it changes in the whole.
const echoes={
 vangogh:[
 ['我在柏树里又看见了天上的旋涡。试着只描树边的弯钩，短短几下，这棵树就像跟着天空一起转了。','I see the sky curling again in the cypress. Trace just the little hooks at its edge. How few it takes to set the tree spinning.'],
 ['把窗子当作星星来数。到了屋檐下，每个光点都被框住了。难怪同样闪着光，村子却能睡着。','Count the windows as stars. Under the eaves each light is boxed in. No wonder the village can glitter and still sleep.']],
 vermeer:[
 ['瞳孔里也藏了一粒亮点。来回看它和耳环，哪一个像在看你？两个小点一呼一应，脸就转过来了。','There’s another speck in the eye. Move between it and the pearl. Which one looks back? Two dots in dialogue turn a face toward us.'],
 ['头巾上能找到几处像耳环那样的小亮点？我找着找着，才发觉这大片安静的布让那一点光变得多孤单。','Can you find another pearl-sized glint in the turban? Looking for one made me feel how solitary the earring is beside that broad quiet fold.']],
 monet:[
 ['把粉色的小笔触一瓣一瓣数过去。在哪一刻，你忘了自己在数笔触，忽然看见一整朵花？','Count the pink touches one at a time. When do you forget the counting and suddenly see a flower?'],
 ['我想数倒影被叶子截断了几次。每截断一次，眼睛就从深水里浮上来一次。','I count the breaks the pads make in the reflection. With each interruption my eyes surface from the depths.']],
 cassatt:[
 ['看小狗缩成的圆，再看椅背的大弧。一个形状套进另一个，像是给它多围了一层窝。','Compare the curl of the dog with the sweep of the chair. One curve nests inside another, a second bed for the dog.'],
 ['沿着一把把椅背跳到墙角。那些弧线突然撞上一道直角，你有没有也停了一下？','Hop from chair back to chair back. Those curves come up against a corner. Did you stop there too?']],
 leonardo:[
 ['数一数桥孔。重复的小弧比手指还小，竟然让人想象得出那么远的一段路。','Count the arches. Curves smaller than a finger can make me imagine a very long road.'],
 ['我沿着指缝一条条往下看。手指都朝同一个方向吗？那一点错开，让我感觉一只手真的搭在另一只上。','Follow the gaps between the fingers. Do they all run the same way? A slight shift makes one hand settle on the other.']],
 hokusai:[
 ['试着在浪里再找一座小富士。形状这么像，一座站得住，另一座眼看就要碎了。','Find another little Fuji in the waves. Almost the same shape, yet one stands still and the other is about to break.'],
 ['把船上的背一个一个数过去。排得这么紧，人组成的弧线也像浪的一部分了。','Count the backs in the boat. Packed close, they make a curve that almost belongs to the wave.']],
 arc_almond:[
 ['先别数花，数枝条围出来的空隙。它们越分越小的地方，你能看出枝梢正往哪儿伸吗？','Count the gaps instead of the flowers. Where the gaps get smaller, can you tell which way the twigs reach?'],
 ['从一朵花跳到下一朵，试着每次走一样远。哪儿得连跳两步？那段距离让花簇一团团分了开来。','Hop from flower to flower in equal steps. Where do you need a double hop? That interval separates one cluster from another.']],
 cma_137198:[
 ['我沿花枝找下一个转弯。到罐腹两边，转弯挨得近了。假如把这圈纹样摊平，间隔还会这样吗？','I follow the stems from bend to bend. They crowd together near the sides. Would they keep those intervals if we unrolled the pattern?'],
 ['用指尖比一下纹带里一个小形有多宽，再挪到旁边。眼睛可以顺着它们绕一圈，手却会碰到一个收紧的罐底。','Measure a unit in the band with a fingertip and shift it sideways. The eye circles round while the hand would meet a narrowing foot.']],
 cma_149563:[
 ['我顺着肩、肘、腕找折角。每转一次，身体就往里收一点。试着把手臂伸直，刚才的紧张还在吗？','I follow the bends from shoulder to elbow to wrist. Each turn folds the body inward. Straighten the arm in your mind. Is the strain still there?'],
 ['把弯膝和弯肘一起看。两个折角靠得这么近，沉思就像把全身都折进去了。','Put bent knee beside bent elbow. The two angles come so close, it feels as if thought has folded the entire body into itself.']],
 cma_132819:[
 ['用眼睛描一遍鞍的弧，再描马背。两段弧在哪儿贴合，在哪儿分开？我靠这点距离感觉鞍的厚度。','Trace the saddle and then the back. Where do the curves meet and part? That gap gives me the thickness of the saddle.'],
 ['数蹄子的时候，顺便数一下腿之间的空当。要是把距离调成一模一样，这匹马还像要迈步吗？','Count the spaces between the legs as well as the hooves. Would an even spacing still suggest a step?']],
 cma_138689:[
 ['横纹这么多，试着挑出真正能把器物分开的那道缝。重复的线差点把开合的机关藏起来了。','Pick the seam that actually opens among all those bands. Repeated lines almost hide the opening.'],
 ['以凸棱为中心，左右各找一只鸟。要是只有一只，眼睛还会回到正中吗？','Find a bird on each side of the ridge. Would just one bird draw your eye back to the middle?']],
 cma_140441:[
 ['从树点最密处开始数，到哪儿就数不清了？我在那儿第一次看见整片树林。','Count the densest dots of foliage. Where I lose count is where I first see a forest.'],
 ['我把船当尺子，试着往旁边的空白再排几只。船这么小，一下就量出了水有多宽。','Use the boat as a unit. How many would fit across the blank paper? A tiny boat measures an expanse of water.']],
 cma_135836:[
 ['把山腰上挤在一起的墨迹和旁边的淡处比一比。遮掉这一团，山还压得住吗？','Compare the crowded marks halfway up with the paler passages. Cover that cluster. Does the mountain still carry its weight?'],
 ['从山脚开始数每一次转弯。弯越多，眼睛走的路就越长。','Count each turn from the foot of the mountain. Every bend lengthens the journey for the eye.']],
 cma_143278:[
 ['想象在上边重复一次这道蓝。上下都一样重，这块画面会不会反而失去方向？','Repeat that blue along the top in your mind. With equal weights above and below, would the picture lose its direction?'],
 ['把黄条的宽度往左量过去。要排多少条才够那片红？差得这么多，它们居然能互相牵住。','How many yellow strips would fill the red area? Such unequal parts can still hold each other in check.']],
 dada_fountain:[
 ['看弧形阴影怎样又描了一次外缘。我分不清是瓷器本身，还是这第二道轮廓，让它显得那么厚。','The shadow traces the rim again. How much of that thickness belongs to the porcelain and how much to its double?'],
 ['要是把同样的底座排成一行，每个都放一件《泉》，你会想到展厅还是商店？','Repeat that pedestal in a row with a Fountain on each. Are we in a gallery or a shop?']],
 pm_carlton:[
 ['我想把左边的斜撑翻到右边。对得上的地方像一双手臂，差一点的地方才让它有了姿势。','Flip a diagonal to the other side. Matching parts give it arms. A mismatch could give it a gesture.'],
 ['下面的横块要是也跟着上面倾斜，还能托住那张“脸”吗？','If the blocks below tilted like the upper ones, would that face still feel supported?']],
 met_436105:[
 ['我数的是杯边几根快碰到一起的手指。差那么一点，眼睛就一次次回去等它们碰上。','I count the fingers almost meeting by the cup. That tiny interval keeps me returning to wait for contact.'],
 ['找几颗低垂的头，再回去看那根举起的手指。向下的动作重复得越多，向上的那一下就越坚决。','Find the bowed heads, then return to the raised finger. Each downward gesture makes the one upward thrust more resolute.']]
};
// Each guest starts with a shape, tests a relationship, then steps back.
// Questions allow comparisons without claiming to identify unseen subjects.
const firstEcho={
 vermeer:['看耳环，再往上找眼睛和嘴唇的亮点。把三个点连起来，你的视线绕了一个多大的圈？','Join the glints on the earring, lips and eye. How far did three specks carry you?'],
 vangogh:['我会先数旋涡里的短笔。它们没连起来，隔着缝却能一起转。遮住几个试试，弧线在哪里断开？','Count the dashes in the swirl. They turn together across little gaps. Cover a few. Where does the curve break?'],
 monet:['我试着把叶片数成一排排。空出来的蓝也有了宽窄，像是叶子把水面一段段量了出来。','Count the pads in rows. The gaps of blue widen and narrow, as if the pads measured the surface.'],
 cassatt:['用椅背的弧框住女孩，再找下一把椅子。同一种弧线重复出现，才显出她的坐姿有多不规矩。','Frame the girl with the curve of the chair, then find another chair. Repeating that curve makes her pose look all the more unruly.'],
 leonardo:['我在嘴角找到一道很短的弧。再去眼角找，有没有一条弧线也藏得这么浅？','Look for a short arc at the mouth. Is there another just as faint at the corner of the eye?'],
 hokusai:['我想把浪尖的小钩放大。你看，连一个弯钩都在重复整道浪往下扑的动作。','Enlarge one of the little hooks of foam. Even a single hook repeats the downward sweep of the breaker.'],
 cma_137198:['把两个狮首连成一条线。两端都凸出来一点，眼睛就知道这只罐子在哪儿最宽了。','Link the two projecting masks. They make a pair of markers for the breadth of the jar.'],
 cma_149563:['让视线从托着下巴的手跳到肩和膝。把这几处隆起连起来，身体像是向哪儿折叠？','Hop from the supporting hand to shoulder and knee. Connect those projections. Which way does the body fold?'],
 cma_132819:['描一遍马颈的弧线，再找马背上的弧。哪一段弯得急，让你觉得它快动了？','Compare the curves of neck and back. Which turn feels sharp enough to set the horse in motion?'],
 cma_138689:['提梁画了一个大弧。试着在下面一层层方正的纹带里也找个弯，容易吗？','Start with the arc of the handle. How easy is it to find another curve among the angular bands?'],
 dada_fountain:['我想把署名复制到一排相同的瓷器上。每件都有同一个名字，你还会特别看这一件吗？','Repeat the signature on a row of identical objects. Would this one still hold your attention?'],
 pm_carlton:['顶部的小方框像个脑袋。要是复制成整整一排，它还像一个人吗？','The square at the top reads like a head. Would a row of those squares still look human?']
};
function remark(id,spot,n,speaker){
 const pair=openingTalk[id];
 if(speaker==='kusama'&&n<3){
  if(n===0&&firstEcho[id])return l(firstEcho[id]);
  if(n===0&&pair)return t(pair[2],pair[3]);
  if(echoes[id]?.[n-1])return l(echoes[id][n-1]);
 }
 if(n<3&&speaker===id&&closeStudies[id]?.[n])return l(closeStudies[id][n]);
 if(spot.voices?.[speaker])return l(spot.voices[speaker]);
 return '';
}
