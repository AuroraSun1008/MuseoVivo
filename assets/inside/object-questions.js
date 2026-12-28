// Three prompts per work, in the order of its curated stops.
const objectQuestions={
  cma_149563:[
    ['试着用手背托住下巴，头一低，手上多了多少力？','Rest your chin on the back of your hand. How does the pressure change as you bow your head?'],
    ['从托腮的手沿手臂回到肩头，肩膀跟着往哪边拧？','Trace the arm from the chin to the shoulder. Which way does it twist the torso?'],
    ['手肘抵在哪一侧的膝上？如果换到同侧，背还要这样扭吗？','Which knee braces the elbow? Would the back still twist if the elbow rested on the nearer knee?']
  ],
  cma_172659:[
    ['顺着舞者低头的方向看，她要把脚抬多高才能看清脚底？','Follow the tilt of her head. How high must she lift her foot to see the sole?'],
    ['手脚相接围出一块空隙，假如手一松，这块空隙会怎样变？','Find the gap where hand meets foot. What would happen to it if she let go?'],
    ['从着地的脚往上看，身体向一侧倾，哪只手肘往另一侧伸？','Look up from the standing foot. Which elbow reaches against the lean of the body?']
  ],
  cma_108312:[
    ['从额头转到鬓角，宽阔的发绺在哪里变成细小的卷发？','Follow the hair from forehead to temple. Where do broad ridges give way to tiny curls?'],
    ['从颧骨滑向嘴角，脸颊的弧面在哪里凹了进去？','Trace the cheekbone toward the mouth. Where does the surface dip inward?'],
    ['比较肩头散开的衣褶和额前并拢的发绺，哪一处刻得更深？','Compare the spreading folds at the shoulder with the close ridges of hair. Which cuts run deeper?']
  ],
  cma_111811:[
    ['沿火焰环绕一圈，哪几只手几乎碰到环的内缘？','Trace the ring of flames. Which hands reach all the way to its inner edge?'],
    ['抬起的腿横过另一条腿，脚尖和头分别朝哪边偏？','Follow the leg that crosses in front. Which way do the toes reach and which way does the head turn?'],
    ['顺着支撑腿往下看，脚底和圆环之间还隔着谁？','Trace the supporting leg down. Who lies between the sole and the ring?']
  ],
  cma_147010:[
    ['头光从脸的哪一侧露得更多？你猜它离后脑有多远？','Where does more of the halo show? How far behind the head do you imagine it sits?'],
    ['从胸前一道衣褶往两侧追，哪里看得出衣服下面身体的起伏？','Trace a fold across the chest. Where can you sense the body curving beneath it?'],
    ['从衣摆往上看，哪几道衣褶把双腿拢成了一个整体？','How do the low sweeping folds near the hem gather the legs into one form?']
  ],
  met_544442:[
    ['遮住下方的狮身，只看端正的人面，你会猜身体是什么姿势？','Hide the lion’s body. What posture would you expect beneath this upright face?'],
    ['从头巾后缘沿脊背走，哪一段突然放平，让你看出狮子正伏着？','From the back of the headdress, where does the slope level out into a reclining lion’s back?'],
    ['两只前爪伸出胸口多远？离底座前沿还剩多少地方？','How far do the paws extend beyond the chest? How much stone remains before the front edge?']
  ],
  cma_137198:[
    ['沿罐肩往下走，狮首比圆鼓的罐腹向外多探出多少？','Follow the shoulder down. How far does the lion’s head project beyond the belly?'],
    ['比较正中和两侧的垂饰，哪一处开始随着罐腹转到背面？','Compare the central pendant motif with its neighbors. Where do they start curving out of sight?'],
    ['从大花往下看，到了罐身收窄的地方，纹带还能排下几层？','Look below the large flower. How many bands fit where the jar narrows toward its foot?']
  ],
  cma_123616:[
    ['沿龙首往下看，龙身和瓶颈之间的空隙哪里最宽？','Trace the dragon down from its head. Where is the gap beside the neck widest?'],
    ['龙耳下端接上瓶肩时，瓶身是怎样向外展开的？','How does the vase swell outward where the handles meet the shoulder?'],
    ['用手指比比圈足和瓶腹的宽度，最宽处离支点有多高？','Compare the width of the foot with the belly. How high above that foot is the widest point?']
  ],
  cma_145937:[
    ['顺着颈上的纹带往上看，瓶口下方哪里又鼓了起来？','Look up from the bands around the neck. Where does the vase swell again below the lip?'],
    ['两只锦鸡分落在瓶腹的弧面上，哪一只的尾羽先转出视线？','Which pheasant’s tail feathers disappear first around the curve of the belly?'],
    ['沿着花枝看向瓶底，枝叶在哪里随着瓶腹向里收？','Trace the flowering branch toward the foot. Where do the leaves curve under the belly?']
  ],
  cma_125978:[
    ['想象嘴唇碰到盏口，会先碰到金属包边还是陶胎？','As you sip, would your lips first meet the metal rim or the ceramic beneath?'],
    ['顺着一道兔毫细纹往下走，纹路和盏壁的斜度有什么关系？','Follow one fine streak down the bowl. How does its path relate to the slope of the wall?'],
    ['想象用手指从盏底托起它，小小的盏足能托住多宽的开口？','Imagine balancing the foot on your fingers. How far does the rim flare out beyond it?']
  ],
  cma_137127:[
    ['沿盘沿数几朵小花，它们之间的空隙能再放下一朵吗？','Count a few blossoms along the rim. Would another blossom fit between two of them?'],
    ['沿盘心的龙身绕一圈，哪一段浮雕看起来最高？','Follow the coiled dragon. Which part seems to stand highest above the dish?'],
    ['从盘心向外看，波纹从哪里开始顺着内壁向上爬？','Look outward from the center. Where do the waves begin climbing the wall of the dish?']
  ],
  cma_118084:[
    ['从短颈到宽肩，轮廓在哪里从接近竖直变成接近水平？','Between neck and shoulder, where does the profile turn from almost vertical to nearly level?'],
    ['顺着龙身追到瓶腹侧面，想看清下一段得把瓶子往哪边转？','Trace a dragon around the belly. Which way would you turn the vase to follow it farther?'],
    ['在瓶脚附近找一道卷浪，它的转弯和上方哪段龙身相似？','Find a curling wave near the foot. Which bend in the dragon above echoes it?']
  ],
  cma_132819:[
    ['从耳尖到胸前，马头向前探出了前蹄多远？','Trace the neck from ears to chest. How far does the head reach ahead of the front hooves?'],
    ['鞍座两头翘起，中间凹下去的地方正对马背的哪一段？','Between the raised ends of the saddle, what part of the back lies beneath the dip?'],
    ['比较前后蹄落地的位置，哪一对腿斜着伸向身下？','Compare where the hooves touch down. Which pair of legs slants under the body?']
  ],
  cma_152022:[
    ['胸口挺起，下巴微收，颈部在哪里折出这个俯身的角度？','The chest lifts and the chin dips. Where does the neck make that change of direction?'],
    ['手臂搭在膝头，臂弯和躯干之间围出了什么形状？','What shape opens between the torso and the arm resting on the raised knee?'],
    ['沿垂下的腿看到脚尖，它比另一侧的座沿又低了多少？','Follow the hanging leg to the toes. How far do they drop below the opposite edge of the seat?']
  ],
  cma_112857:[
    ['把倾斜的脸和竖起的琴架相比，她的脸离琴有多近？','Compare the tilt of the face with the upright harp. How close does she lean to the instrument?'],
    ['沿两条前臂往里看，双手在琴架两侧是怎样错开的？','Follow the forearms inward. How are the hands staggered on either side of the harp?'],
    ['琴架下端落在哪边的膝上？衣摆又朝哪边展开？','Which knee supports the harp, and where does the hem spread out beneath it?']
  ],
  cma_94676:[
    ['脸朝正前方，眼睑却微微垂下，你觉得视线会落在哪里？','The face looks straight ahead but the eyelids dip. Where might the gaze fall?'],
    ['沿一道衣褶斜着往上走，它在哪边肩头消失？另一肩是什么触感？','Trace a fold up to one shoulder. How might the other shoulder feel under your fingertips?'],
    ['双臂向里收，盘起的双腿向外展开，哪一部分让坐姿显得稳？','The arms draw inward as the folded legs widen. Which gives the seated figure its stability?']
  ],
  cma_161427:[
    ['顺着最高的尖角往下看，兽首本身有这些尖角高吗？','Trace the tallest spike down. Is the head itself as tall as the spikes above it?'],
    ['想象把两侧尖翼收拢，这只兽还会显得这么宽吗？','Imagine folding the pointed wings inward. How much width would the guardian lose?'],
    ['从宽肩沿前肢往下看，落在底座上的两爪隔得有多远？','Trace the forelegs down from the broad shoulders. How far apart are the paws on the base?']
  ],
  cma_142279:[
    ['从颧骨往下看到嘴角，面颊在哪里陷得最深？','From cheekbone to mouth, where is the hollow in the cheek deepest?'],
    ['双手叠在膝头，离下巴只剩多大一段空隙？','How little space remains between the chin and the hands folded over the knee?'],
    ['脚趾和身旁垂下的衣摆，哪一处更靠近座沿？','Which reaches nearer the edge of the seat, the toes or the hanging robe?']
  ],
  cma_138689:[
    ['想象伸手握住提梁，手指和方盖之间还剩多少空间？','Imagine gripping the handle. How much room is left between your fingers and the square lid?'],
    ['找出盖与器身的接缝，哪一道竖棱让它们显得连在一起？','Find the lid seam. Which upright ridge makes the two pieces look continuous?'],
    ['从凸棱两边各找一只鸟，哪几处像在照镜子？','Pick a bird on either side of the ridge. Which features mirror each other?']
  ],
  cma_140006:[
    ['挡住兽首上的小圆口，你还能看出它是件容器吗？','Cover the little opening on the head. Would you still recognize a container?'],
    ['沿花枝绕过鼓起的兽腹，你从哪里看出它能盛多少东西？','Follow the vines around the belly. What gives you a sense of how much it might hold?'],
    ['假如把兽腹盛满，四只脚分别撑在肚子的什么位置？','If you filled the belly, where would each of the four feet support the load?']
  ],
  cma_152837:[
    ['沿环顶找到龙首，张开的嘴把视线带向环内还是环外？','At the top of the ring, do the open jaws lead you into the circle or out of it?'],
    ['顺着一道斜槽走，它怎样绕到玉环背后，让玉像拧紧的绳？','Follow a groove as it curls out of sight. What makes the jade look like twisted cord?'],
    ['沿内弧描一圈，中央的空处比外圈少了哪一处突起？','Trace the inner curve. Which projection on the outer edge disappears from the opening?']
  ],
  cma_149130:[
    ['盘边的叶尖在哪里顺着圆弧转向，哪里又折回来？','Where do the leaf tips follow the rim and where do they turn back?'],
    ['看两片交叠的花瓣，哪一道深槽让你分清谁在上面？','Look at two overlapping petals. Which deep cut tells you which one lies on top?'],
    ['花枝挤到盘沿时，工匠把它弯进了哪两片叶子之间？','As the stem approaches the rim, between which leaves does it turn inward?']
  ],
  cma_121889:[
    ['想象从盒中取出圆形墨锭，哪一处空隙最方便下手？','Imagine lifting out the round ink cake. Where is there room for your fingers?'],
    ['把长条墨横过来想一想，旁边哪几锭就得跟着挪动？','If you turned the long ink cake sideways, which neighbors would have to move?'],
    ['盒盖上两条龙相向而立，盒里的两条龙又各自蜷成什么形状？','The dragons on the lid face one another. How does each dragon inside the box curl up?']
  ],
  cma_149146:[
    ['假如往中空的树干里倒酒，哪一段杯沿最先漫出来？','If you poured wine into this hollow log, where would it spill over first?'],
    ['把乘客当作一把尺子，这只杯子在他眼里有多大？','Use the passenger for scale. How large would the cup seem to him?'],
    ['树皮的沟壑一路爬上断枝，杯口两端的高度相差多少？','Trace the bark up the broken branch. How much higher is this end than the other lip?']
  ],
  pm_carlton:[
    ['把方框看成脑袋，下面哪块板就成了脖子？','If the square is a head, which piece below becomes its neck?'],
    ['把一本书靠在斜板上，书角会卡在哪个夹角里？','Lean a book against the sloping board. Where would its bottom corner settle?'],
    ['抽屉填住了下方的空当，拿掉它们，书架看起来还稳吗？','The drawers fill a low opening. How steady would the shelf look without them?']
  ],
  pm_super:[
    ['比较正中和两端的灯泡，它们分别朝哪个方向伸？','Compare the bulbs at the center and the ends. Which way does each point?'],
    ['把弧壳想成动物的脊背，那一排灯座又像什么？','If the curved shell were an animal’s back, what would the sockets become?'],
    ['轮子让灯能跟着人走，拖在后面的电线又像什么？','If the lamp rolled along beside you, what would the trailing cord remind you of?']
  ],
  pm_kettle:[
    ['试着想象握住弧形提手，手指离壶盖上的圆钮有多远？','Imagine gripping the arch. How much room separates your fingers from the lid knob?'],
    ['顺着壶嘴想象蒸汽的去路，小鸟为什么偏偏停在这里？','Follow the path of steam up the spout. Why perch a bird just here?'],
    ['从宽底往上看，壶身在哪里收得最窄？提手又从哪里伸出？','Trace the kettle up from its broad base. Where does it narrow and where does the handle start?']
  ],
  pm_piazza:[
    ['沿着拱门上方的檐口走，哪一段弧度让你感觉广场正围拢过来？','Trace the cornice above the arch. Where does its curve seem to wrap around you?'],
    ['想象朝拱门侧面走几步，门后的哪一部分会先被挡住？','Imagine stepping sideways. Which part beyond the arch would disappear first?'],
    ['顺着柱身往下看，哪些是实心的柱子，哪些是落进池里的水帘？','Follow the columns down. Which end on bases and which fall as water into the pool?']
  ],
  pm_staatsgalerie:[
    ['沿着扶手往上走，坡道在哪里转到石墙后面？','Follow the rail uphill. Where does the ramp slip behind the stone wall?'],
    ['比较一排石块和扶手的方向，坡道走多远才升高一层石块？','Compare the rail with a row of stones. How far does the ramp run to rise one course?'],
    ['抬头看墙顶的细管，它在转角处怎样重复了下方扶手的形状？','Look up to the narrow tube along the roof. How does it echo the handrail below?']
  ],
  pm_madison:[
    ['比较入口大拱门和旁边的窄窗，哪一处让你觉得自己更小？','Compare the entrance arch with the narrow windows beside it. Which makes you feel smaller?'],
    ['沿一列窄窗往上数，窗间的石条把多少层连在了一起？','Count up a column of narrow windows. How many stories does one strip of stone tie together?'],
    ['想象绕过楼角，一侧墙面慢慢展开，另一侧会怎样退去？','Imagine rounding the corner. As one façade opens out, how does the other recede?']
  ]
};
