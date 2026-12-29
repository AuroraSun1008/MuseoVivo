// Fictional, not quotations. The methods are adapted from notes/looking-methods.md.
// Each line follows the observation for the actual stop, never a sampled pixel.
const objectVoices=(()=>{
 const views={
  mondrian:[
   ['我沿着这里比一条竖线。它偏出中心多少？再找找相反方向的分量，平衡有时恰好靠这点偏移。','I would drop a plumb line here. How far off center is it? Look for the weight on the other side that makes the offset work.'],
   ['我想把两侧的间隔调得一样宽。这样更整齐，可原来那一下停顿也跟着消失了。','I would try evening out the intervals on either side. That tidies the spacing but costs us a pause.'],
   ['我从这里往上找，看看重心和支点是不是正好对齐。两者错开一点，静止的形体就有了方向。','I look up from here to compare the center of weight with its support. A slight offset can give a still form direction.']],
  klee:[
   ['让手指从这里出发，沿外缘慢慢走。手腕第一次转弯的地方，形体也开始有了动作。','Let a finger travel along the outer edge from here. The first turn of your wrist sets the form in motion.'],
   ['跟到这里，我想让手指停一下。再出发时，是顺势滑过去，还是要绕个弯？两种走法，节拍差得很远。','I would pause a finger here. Does it glide on or have to take a detour? Listen for the change of pace.'],
   ['把刚走过的三个地方连成一个手势。最后这一段是把动作收住了，还是让你想重新走一遍？','Join our three stops in one gesture. Does this last stretch end it or send you round again?']],
  okeeffe:[
   ['我会凑近，直到眼里只剩这段弧度。退远后，你还能在整件作品里认出同样的起伏吗？','I would come close until only this turn remained. Can you find its swell again in the whole form?'],
   ['我想看看实体让给空气的地方。想象把这里的空隙放大到能走进去，最先碰到的是哪一面？','I wonder where the solid gives way to air. Enlarge that space until you can enter it. Which surface would you meet first?'],
   ['我从最小的转折退回去看。一处细节要占多大地方，才足以让你认出整个轮廓？','I step back from the smallest turn. How much of it does it take to recognize the entire silhouette?']],
  vangogh:[
   ['我会顺着这里的起伏用手比一下。手腕哪里要使劲，哪里的形就像绷着一股力。','I would follow this rise with my hand. The moment my wrist strains, I start to feel a force in the form.'],
   ['试着把手势放慢。刚才顺畅的地方到了这里要转向，我能从这一转里感到阻力。','Slow the gesture. I feel resistance where a smooth movement has to change course.'],
   ['离远一点，看看这股劲到了哪里才停。下面越稳当，上面的动势就越容易让人觉察。','Step back and look for the point where that force comes to rest. A steady lower mass can make movement above more palpable.']],
  monet:[
   ['我想换个位置再看。想象往旁边迈半步，贴得很近的两处轮廓还会叠在一起吗？','I would change my position. Imagine half a step sideways. Would those neighboring contours still overlap?'],
   ['我会追着表面的一处反光走。换个角度，它可能滑开，形体真正转弯的地方却还在。','I would follow a glint. From another angle it may slip away while the actual bend stays put.'],
   ['退到看不清表面细节的距离。还有哪一处前后错开，让你感觉到这东西有多厚？','Draw back until surface details blur. Which remaining overlap still tells you how thick this is?']],
  kusama:[
   ['从这里挑出最小的一个形，找找它第二次出现在哪儿。眼睛一开始数，就会沿着表面走。','Pick the smallest shape here and look for its second appearance. Counting sets your eye travelling over the surface.'],
   ['再找两处相似的起伏。这次我数它们之间的空隙，哪里忽然挤紧了，哪里就让人想凑近。','Find two similar rises. This time I count the gaps. Where they crowd together I want to get closer.'],
   ['假想这处形状一遍遍绕到背后。再停下来，找出它实际收住的边界，你会更清楚它有多大。','Imagine the shape repeating all the way around the back. Now find its actual limit. That boundary gives it scale.']],
  rodin:[
   ['想象手掌贴上这里，哪一处会先顶到掌心？我得先摸清它怎样向外占地方。','Imagine resting a palm here. What would press into it first? I want to feel the form pushing outward.'],
   ['把手掌从这一面翻向下一面。手腕要转过的角度，就能告诉你形体扭得有多紧。','Turn your palm from one plane to the next. Your wrist measures the twist in the mass.'],
   ['我从这里往回追重量。若少了下方的支撑，这个姿态能维持多久？','I trace the weight back from here. How long could the pose last without the support below?']],
  claudel:[
   ['我先找伸出去最远的地方。看看它和主体之间还隔着多远，就能感到那股牵引。','I look for the furthest reach. Measure the gap back to the main body to feel the pull.'],
   ['我会盯住两部分几乎碰上的地方。相隔一指和紧贴在一起，传来的力道会很不一样。','I watch where two parts come closest. A finger’s breadth and full contact carry quite different tensions.'],
   ['顺着这个角度把动作接下去。哪一处把它留住了？我想看那两股力怎样相持。','Continue the movement at this angle. Where is it held back? I want to see those forces meet.']],
  moore:[
   ['看看这里的空处。沿实体的边绕一圈，空气也有了一副轮廓。','Trace the solid edge around this space. The air acquires a silhouette of its own.'],
   ['我想象从侧面走过去，试着判断哪道缝会先合上。靠近和远离也能改变雕塑给人的分量。','I picture walking past the side. Which gap might close first? Distance changes the weight we feel.'],
   ['假如把这旁边的空处填实，哪一块会立刻显得笨重？我觉得空气分担了不少重量。','Fill in the space beside it in your mind. What would turn heavy at once? Air carries some of the weight.']],
  hamada:[
   ['先用两手在空中比出最宽的地方。手掌张开的距离，能让你感觉到它占了多少空间。','Shape the widest part in the air with both hands. Their span gives you a sense of the volume.'],
   ['沿这里往旁边走，感受表面怎样跟着形体转过去。哪一处得把手指弯起来才贴得住？','Move sideways along this surface. Where would your fingers have to curl to remain in contact?'],
   ['我想把重量放回它和下方接触的地方。比较最宽处和落脚处，稳当和轻巧可以同时出现。','Compare the widest span to the patch that bears it. Firm footing and lightness can coexist.']],
  duchamp:[
   ['先别读展签。只看这一处，你原本会用什么动词来形容自己对它做的事？','Leave the label aside. What verb comes to mind for something you might do with this?'],
   ['把这一部分在想象中拆下来，给它另找一个位置。它的身份能跟着一起搬走吗？','Detach this part in your mind and give it another place. Does its identity move with it?'],
   ['我想把展台撤掉试试。你还会把这里当成一个值得专程停下来的细节吗？','I would try taking away the display. Would you still make a special stop for this detail?']],
  leonardo:[
   ['我先量量这一段能在全长里放几次。比例能让我们隔着屏幕认识一件东西的构造。','How many times would this length fit into the whole? Ratios let us study construction even through a screen.'],
   ['想象从这里切一个横截面。哪一段会最厚？再检查外廓，找支持你猜想的依据。','Imagine a cross section here. Where would it be thickest? Test your guess against the outline.'],
   ['从这里往下垂一根假想的线。它落在支撑范围之内吗？这能帮我们判断它怎样保持平衡。','Drop an imaginary vertical from here. Does it land within the base? That is a first test of balance.']],
  cassatt:[
   ['我会先估一下，伸手能不能够到这里。想象靠近它，身体自然会摆成什么姿势？','I would estimate the reach to this point. How would your body settle as you approach it?'],
   ['试着跟着这道弯收一下手指。从身体的角度看，细小的转折也会决定接触是否舒服。','Curl your fingers with the bend. Even a small turn can decide how comfortable contact feels.'],
   ['我想知道身量小一些的人会从哪里仰望它。那时最先进入视线的会是哪儿？','Imagine someone smaller looking up at it. Which part would meet their eyes first?']],
  vermeer:[
   ['我先看这里哪一段边把后面的东西挡住了。单凭这点遮挡，就能把前后关系排出来。','Find the edge that blocks what lies behind. Even a slight overlap can order the planes in depth.'],
   ['试着把接触处和它投下的影子分开。影子可能移动，实体相接的位置却很具体。','Separate a contact from the shadow it casts. The shadow can move, but the point of contact is precise.'],
   ['把视线从近处移到最远的边。我会看中间还容得下多深的一段空间。','Move from the nearest edge to the furthest one. I would measure the space that fits between them.']],
  hokusai:[
   ['只沿外缘走一遍，找转得最急的一小截。我从那儿读出方向。','Travel the outline once. I read direction from its tightest turn.'],
   ['我会把这个弯和离它最近的一道弯相比。它们是接力往前走，还是把势头顶回来了？','Compare this turn with the nearest one. Do they pass movement along or turn it back?'],
   ['把整个轮廓缩到手掌那么大。看看这点起伏还留不留得住刚才的动势。','Shrink the silhouette to the size of a hand. Does this small rise preserve its momentum?']],
  klimt:[
   ['我在找表面细节开始服从外形的地方。贴着边沿走，能读到形体最缓的一次转弯。','I look for surface details that follow the shape. Follow the rim to catch the gentlest turn.'],
   ['我想摸清这里的起伏究竟在表层，还是整个体块也跟着弯了。','I want to know whether the relief stops at the surface or the entire mass bends with it.'],
   ['退后一点。等细小的纹理合成一整片，哪一处轮廓重新突出？','Step back until the little textures merge. Which contour comes forward again?']],
  kahlo:[
   ['我会把这里和自己身上一个关节相比。它让你想到哪里用力，哪里怕碰？','I compare this with a joint in my body. Where do you imagine effort or tenderness?'],
   ['想象身体贴近这一处。你会愿意靠上去，还是想躲开？找出让你有这种反应的形状。','Imagine bringing your body near. Would you lean in or shrink back? Find the shape behind that response.'],
   ['我会记下那块最想用手护住的地方。再看它和坚实的部分离得有多近。','I mark the part I most want to protect. See how close it lies to something sturdy.']],
  munch:[
   ['让肩膀顺着这个倾角动一下，你的身体是放松了，还是在抵抗？','Let your shoulders follow the tilt. Does your body relax or resist?'],
   ['我留意空间突然变窄的地方。想象从那里挤过去，身体的感受会改变你对形体的判断。','I notice where space narrows. Imagine squeezing through it and feel how your judgment changes.'],
   ['再走远一点看，还有哪一处让身体下意识绷紧？那股张力能传得很远。','Step further back. Does some part still make you tense up? Tension can carry a long way.']],
  matisse:[
   ['我想沿这里剪一张剪影。只留下外缘，哪个突出的小角还不能省？','Imagine cutting a silhouette here. Which projection could you least afford to lose?'],
   ['试着把旁边的空处也剪下来。它恰好能和实体拼合，两边都能看出形。','Cut out the adjacent space as well. It fits the solid exactly, giving both sides a shape.'],
   ['换到侧面重剪一次，你猜哪段会变窄？想象两张剪影之间隔着的厚度。','Imagine cutting again from the side. What narrows? Think of the thickness between the silhouettes.']],
  shenzhou:[
   ['我从这里起步，沿高低慢慢走，先找一个可以歇脚的平缓处。','I set out from here over the rises and dips, looking for a level place to rest.'],
   ['让目光绕过突起，再回头看一眼。原来挨得近的地方，走起来有多远？','Go around a projection and look back. How long a walk separates two nearby points?'],
   ['我退开些，把刚才走过的高低合在一起。哪一段最能让人感到整体的起伏？','I draw back to gather the rises and falls together. Which passage gives the whole its sweep?']],
  shitao:[
   ['我愿意一口气比完这道外缘。手势在哪里不得不停下来？','I would trace this edge in one breath. Where must the hand stop?'],
   ['手腕到了这里要换个角度。试试向外推和往里收，哪一个动作更像这处转折？','Turn your wrist here. Is this change closer to pushing out or drawing in?'],
   ['回到最初的地方，试着用一次手势把上下串起来。哪一段决定了全身的走向？','Return to the start and link top to bottom in one gesture. Which stretch sets the course?']],
  badashanren:[
   ['我看它占去多少地方，也看它给旁边留下多少空处。','I measure what it occupies against the space left beside it.'],
   ['这里若再伸出去一点，旁边的空处会缩成什么形状？','Let it extend a little further in your mind. What shape would the gap become?'],
   ['我想省掉一处突起试试。周围的空间一松，姿态还立得住吗？','Remove one projection in your mind. When the space loosens, does the pose hold?']],
  dongqichang:[
   ['我先把这段的高低分成几层，再看它们从哪一层开始错开。','I divide these heights into layers and look for the first shift between them.'],
   ['把两段相似的起伏隔开来看。长短换了，起势还相同吗？','Isolate two similar rises. When their lengths change, do they still begin the same way?'],
   ['我沿着最清楚的一道转折退回整体。远一点再看，先前分开的几层怎样重新连起来？','Follow a clear turn back to the whole. How do the layers rejoin at a distance?']],
  warhol:[
   ['我想摆一排完全相同的复制品。隔着几米，靠这处细节就能认出它吗？','I would line up identical copies. Several steps away, is this detail enough to identify one?'],
   ['假设一排复制品只在这里稍有差异。你会怎样从中挑出那一件？','Suppose a row of copies differed only here. How would you pick one out?'],
   ['假如这形状在商店橱窗里反复出现，你会先看它的用途，还是先认出它的样子？','If it kept appearing in shop windows, would you register its use or its profile first?']],
  hoch:[
   ['我先想象把这一段单独拿出来。离开周围的形体，它还能让你想起原来的整体吗？','Imagine this part on its own. Does it still call the whole to mind?'],
   ['我想顺着交界处拆开再拼一次。哪两处一错位，原来的关系就变了？','Separate the parts along this meeting edge. How little would you need to shift them to change their relationship?'],
   ['把上下两段对调看看。哪一处首先失去依靠，哪一处意外地能接上？','Exchange upper and lower parts in your mind. What loses support, and what unexpectedly fits?']],
  manray:[
   ['我会试着给这一段换一个用途。哪个突起或缺口最先让这个念头变得可行？','I would try giving this part another job. Which notch or projection makes that thought possible?'],
   ['假设把这里的软硬对调，原先的接触会有什么后果？','Imagine reversing the hardness of this surface. How would that change the consequences of contact?'],
   ['我想把它倒过来摆。换了落脚处，哪个熟悉的部分会立刻变得陌生？','I would turn it upside down. With a new footing, which familiar part becomes strange?']],
  sottsass:[
   ['我会从身体怎样靠近它开始看。你觉得它在招呼你伸手，还是提示你退开？','Start with how the body approaches. Does this shape invite a hand or ask you to step back?'],
   ['这里要是换成最省事的直角，会少掉什么表情？用处相近，姿态可以相差很远。','Replace this turn with a plain right angle. What expression goes missing? Similar functions can carry quite different attitudes.'],
   ['我想象在它旁边站一个人。有了身高做参照，它更像在指路，还是请人停下来？','Picture a person standing beside it. At that scale, does it direct you onwards or invite a pause?']],
  kruger:[
   ['请先别读名字。只看这里，你觉得谁能走近它，谁得保持距离？','Before reading the name, who seems invited to approach and who should keep a distance?'],
   ['假如旁边立一块“请勿触摸”的牌子，你最想碰的会变成哪一处？','Imagine a sign saying “Do not touch.” Where would you most want to put a finger now?'],
   ['读完展签再回来。哪个词改变了你对这个细节的判断？展厅里的文字也在安排我们怎么看。','Come back after reading the label. Which word changed your judgment of this detail? Gallery words direct our looking too.']]
 };

 // Close readings for this particular assemblage. Keep the joint, the
 // wheel's potential movement and the spectator's position distinct.
 const wheel={
  mondrian:[
   ['看轮轴下方那根直立的车叉。假想轮圈转起来，辐条一根接一根经过它。那根不动的直杆，倒像给旋转打拍子的节拍器。','Look at the upright fork below the axle. Imagine the wheel turning. One spoke after another passes the fixed fork. That still upright gives the spin a beat.'],
   ['我在凳面上找到一条水平线。车叉把它正好分在两边。要是往旁边挪一掌，即使轮子还没转，我也会担心它往一边倒。','The seat gives me a horizontal. The fork divides it down the middle. Shift it a handspan sideways and I would worry about a tilt before anything moved.'],
   ['凳脚往外分开，车叉却往中间收。试着遮住最下面那圈横撑，轮子在你眼里还架得那么稳吗？','The legs spread out while the fork gathers in. Hide the low crossbars. Does that wheel still seem as securely poised?']],
  klee:[
   ['我跟着一根辐条走到轮圈，以为能一路走远，结果兜一圈又回来了。车轮悬在半空，把前进变成了原地打转。','I follow a spoke to the rim expecting to travel, and end up back where I started. Lift the wheel off the road and travel becomes a loop.'],
   ['从轴心往下走，到凳面就得停。平时车叉把车轮和车架接起来，这次它却把一段旅程接在了一张凳子上。','Walk down from the axle and the seat stops you. A fork usually joins wheel to frame. Here it ties a whole journey to a stool.'],
   ['从一只凳脚顺着横撑走到另一只。路到这里有了起点和终点，上方的轮圈却可以一直走下去。','Trace a brace from foot to foot. This path has two ends. The rim overhead lets you keep going.']],
  okeeffe:[
   ['我想凑近看两根辐条之间那块窄缝。贴着轴心它几乎消失，到了轮圈却能望穿过去。这么大一只轮子，里面大半是空气。','I would get close to the wedge between two spokes. It almost vanishes at the hub and opens toward the rim. Most of this enormous wheel is air.'],
   ['先找轮圈和凳面之间那道小小的空隙。只隔这么一点，车轮便能自由转动。贴上去试想一下，整件作品会突然安静下来。','Look at the sliver between rim and seat. That little space makes a spin possible. Close it in your mind and the whole thing falls still.'],
   ['从凳脚间看过去，再往上看辐条间的空隙。下面的空处能容下一双脚，上面的空处却会随着轮子转动。','Look through the legs, then between the spokes. The space below could take a pair of feet. The spaces above could turn.']],
  kusama:[
   ['我数的是辐条之间的缝。越靠近轴心越密，退远一点，许多个小间隔就撑出一个大圆。','I count the gaps between spokes. They crowd the hub. From further away those little intervals make a single great circle.'],
   ['轮圈是一个圆，凳面又是一个圆。我会用手把一个圆立起来，再把另一个平放，两个熟悉的东西一下子都变得不太好用了。','The rim is a circle and so is the seat. Stand one upright and lay the other flat. Together they frustrate two familiar uses.'],
   ['盯住一只凳脚，想象一根辐条一圈圈回到它的上方。每次都回到同一处，你感到的变化只剩时间。','Watch one foot. Imagine a spoke returning above it on every turn. What keeps changing when it comes back to the same place is time.']],
  duchamp:[
   ['假如把整个轮子锁死，模样大致还在。你会不会觉得少了一点什么？能不能转，原来也能成为作品的一部分。','Lock the wheel. Its appearance hardly changes. Would something be missing? The possibility of spinning can be part of the work.'],
   ['有人问哪一件是雕塑。我想请你先找那个孔。车叉穿过凳面，两件成品从这儿起才有了共同的命运。','Which object is the sculpture? Start with the hole. Where the fork enters the stool, two manufactured things acquire a common fate.'],
   ['凳脚牢牢落地，轮子才哪儿也去不了。假如把车轮装回车上，你还肯花几分钟单看它转吗？','The feet stay put so the wheel goes nowhere. Would you spend minutes watching it spin if it were back on a bicycle?']]
 };
 const specific={
  dada_wheel:wheel,
  cma_149563:{
   rodin:[
    ['把下巴轻轻放在手背上，然后慢慢压下去。手腕先绷紧，肩膀也跟着动。你已经用自己的身体读到了这件雕塑。','Rest your chin lightly on your hand, then press. Your wrist stiffens and your shoulder moves. You have begun to read the sculpture with your own body.'],
    ['跟着托腮的手往上臂走。肩头朝前拧，背部却竭力撑住。这两股相反的劲，让一个坐姿迟迟不能松下来。','Trace the supporting hand back to the upper arm. The shoulder twists forward while the back braces. The seated figure cannot quite relax.'],
    ['把手肘从对侧膝头换到同侧试试。腰背立刻松了一截。这一点错位，让沉思成了一件费力的事。','Move the elbow to the knee on the same side. Your back eases at once. A small displacement makes thought an exertion.']],
   kusama:[
    ['从弯起的指节数到手背，再到压在上面的下巴。一连串很小的隆起，最后竟托住了整个头。','Count the rises from the knuckles over the hand to the chin. A chain of little projections holds up a head.'],
    ['我在肩头找到一个圆隆，又在弯起的手肘找到一个。把它们连起来看看，身体是不是越收越紧？','I see one swell at the shoulder and another at the bent elbow. Join them. How tightly does the body curl?'],
    ['膝、肘、下巴一层压一层。原来重复同一个弯曲的动作，可以让身体看上去越来越沉。','Knee, elbow and chin pile up. Bending a body again and again can make it feel heavier.']],
   claudel:[
    ['手和下巴挨得太紧了。我会想象移开这只手，头会顺着哪个方向落下去？那个方向就是你看不见的压力。','The hand and chin press so close. Remove the hand in your mind. The direction the head might fall tells you about the pressure you cannot see.'],
    ['我会沿手臂和胸口之间的窄缝往里看。肩膀再往前送一点，那块空处就快合上了。','Look into the narrow space between arm and chest. One more forward movement of the shoulder would almost close it.'],
    ['我想从侧面看膝头怎样顶住手肘。两处抵在一起，整个身子才停在这半弯的姿态上。','I would look from the side at the knee pushing back against the elbow. That contact arrests the whole body in mid-bend.']]
  },
  cma_137198:{
   hamada:[
    ['沿罐口往下比画。贴着罐肩走，手到了狮首就得抬一下。这个凸出的小形，先让手感到了罐子最宽的地方。','Follow the profile down from the mouth. Your hand has to lift at the mask. That little projection makes you feel the breadth of the shoulder.'],
    ['想象慢慢转动这只罐子，正中的纹饰转走，侧面的又来到面前。给圆器安排纹样，得让人从好几个方向都能开始看。','Turn the jar in your mind. A motif slips away and its neighbor comes forward. A round pot needs several places to begin looking.'],
    ['你看罐腹到圈足之间收得多快。用两手比一比这两个宽度的差，罐子的分量就有了落脚处。','See how quickly the belly draws in toward the foot. Compare the two spans with your hands to feel where the weight lands.']],
   kusama:[
    ['找找另一侧那只狮首。两次相似的凸起隔着整个罐身，眼睛从一个跳到另一个，就量过了一次罐子的宽度。','Find the other lion mask. My eye skips between two similar projections and measures the width of the jar.'],
    ['沿着这一圈垂饰往旁边数。越到侧面，看起来间隔越窄。把罐子想象着转一转，那些挤在一起的形就会重新舒展开。','Count the hanging motifs toward the side. The gaps seem to shrink. Turn the jar in your mind and they open again.'],
    ['我数完大花又回头数下面的纹带。罐腹收紧，重复的形也换了大小，眼睛跟着一点点慢下来。','After the large blossoms I count the bands below. The body narrows, the repeat changes scale, and my eye slows down.']]
  },
  dada_fountain:{
   duchamp:[
    ['先遮住瓷沿上的名字。一个可以成批出厂的物件，为什么偏偏在这里需要一份署名？','Cover the name on the lip. Why would something that can leave a factory by the dozen need a signature here?'],
    ['我想沿那几个孔想象一下水的去路。你认出了用途，再看它现在的朝向，使用它的念头还成立吗？','Imagine water finding its way through those holes. Given the present orientation, could you still put the thing to use?'],
    ['把展座换成一面能接水管的墙，判断的标准也跟着换了。摆放这件事，或许和署名一样有分量。','Exchange the pedestal for a wall with plumbing. Our standards change with it. Placement might count as much as a signature.']]
  },
  dada_cadeau:{
   manray:[
    ['看熨斗尖，手已经知道该怎样推了。沿着尖端往下看，是什么让这个熟练动作忽然变得危险？','At the pointed tip your hand already knows how to push. What makes that familiar action dangerous just below?'],
    ['钉子正好排在布料要经过的路上。想象一条折痕被它推过去，你会得到一排新的裂口。','The tacks sit precisely in the path of the fabric. Imagine pressing out one crease and getting a row of tears.'],
    ['我更在意那个完好的把手。要是连手都伸不进去，你大概就不会在脑海里把钉尖一路推过衬衫了。','The intact handle interests me. Without room for your hand you might never imagine dragging the tacks through a shirt.']]
  }
 };
 function line(id,spot,n,who,lead=true,pass=0){
  const close=n<3&&specific[id]?.[who]?.[n];
  if(close&&pass%4===0)return l(close);
  const i=n===3?spot.nearest??0:n;
  // Keep physical observations tied to their true location. Only rotate
  // the guest's spatial exercise, never borrow a painting or a different stop.
  const offset=close?(pass%4)-1:pass%3;
  const method=views[who]?.[(i+offset)%3];
  if(!method)return l(spot.question);
  if(!lead)return l(method);
  const anchor=l(spot.observation);
  return pass%3?l(method)+t('',' ')+anchor:anchor+t('',' ')+l(method);
 }
 function exchange(id,spot,n,guests){
  if(!guests.length)return [];
  const rows=guests.map((speaker,i)=>({speaker,text:line(id,spot,n,speaker,i===0,artistDialogue.round(id))}));
  const takeaway=readingRoom.insight(id,ART[id],n);
  if(rows.length===1)rows[0].text+=t('',' ')+takeaway;
  else rows.push({speaker:guests[0],text:takeaway});
  return rows;
 }
 return {line,exchange};
})();
