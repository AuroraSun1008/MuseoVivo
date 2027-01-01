// Imagined table talk, written for Museo Vivo. These are not quotations.
// Each guest answers Coffee, Letter and Phone in topicData order, [zh, en].
const tableReadings = {
  kusama: [
    ['我会数咖啡边上那圈小气泡。你看，挤在一起的几个已经变成小多边形了。今天就画它们。', 'I’d count the bubbles around the coffee. See how the crowded ones have grown little corners? I’d draw those today.'],
    ['画两件晾在风里的圆点衬衫。风一吹，袖子叠起来，你猜哪几个点原来是我的？', 'Two spotted shirts on a line. When the wind blows the sleeves together, can you tell which spots were mine?'],
    ['让它画满一整面墙的点。我会站到墙前，把最后几颗点接到自己身上。你能找到我的肩膀吗？', 'Let it cover the wall in dots. I’ll carry the last few onto my skin. Can you still find my shoulder?']
  ],
  vermeer: [
    ['我会把窗帘拉上，只留一指宽的缝。屋里这么多东西，今天轮到哪一样先亮起来？', 'I’d draw the curtains and leave a gap one finger wide. Which of the things in this room gets to shine first today?'],
    ['画一张清早的餐桌。半边还在暗处，靠窗那把椅子上，已经替你铺好了坐垫。', 'A breakfast table, half in shadow. On the chair by the window, someone has already set out your cushion.'],
    ['让它画一串珍珠。我来挑哪几颗只需点一下亮光，剩下的，留给眼睛慢慢串起来。', 'Let it paint a necklace. I’ll choose which pearls need just a speck of light and let your eye string the rest together.']
  ],
  kahlo: [
    ['我翻抽屉，找一件舍不得扔的东西。今天是只破耳环，把它戴上照照镜子，故事就来了。', 'I rummage for something I can’t throw away. Today it’s a broken earring. I put it on, look in the mirror, and there’s my story.'],
    ['我会画自己，头发里编着你鞋上的那根红带子。大家都说是花，你一眼就能认出来。', 'I’d paint myself with the red lace from your shoe braided into my hair. Everyone calls it a flower. You’d know.'],
    ['它把我两只耳朵上的耳环配成了一对。我得把其中一只换回来，借给妹妹那只还没还呢。', 'It gave me matching earrings. I’ll have to change one. My sister still hasn’t given back the one she borrowed.']
  ],
  hokusai: [
    ['把眼睛放低，贴着桌面看。窗外那么大一座山，居然能让一粒咖啡豆给挡住。', 'Get your eyes level with the table. Look at that enormous mountain outside. A single coffee bean can hide it.'],
    ['画两把伞，一把近得撑满了纸，另一把远得像个小点。近处那把，正往回走。', 'Two umbrellas. One fills the whole sheet, the other is a speck in the distance. The big one is turning back.'],
    ['请它画十艘海上的船。我想试试，把最近的船裁得只剩一支桨，海能宽出多少？', 'Give me ten boats at sea. If I crop the nearest one down to an oar, how much wider will the sea feel?']
  ],
  klimt: [
    ['我会从杯碟上借一朵花，沿着桌布绣一圈。到拐角时，是折一片花瓣，还是让它开到桌边去？', 'I’d borrow a flower from the saucer for the tablecloth border. At the corner, do I fold a petal or let it spill over?'],
    ['画两件花纹不同的外衣。顺着一枝金藤找下去，你才会发现它从我的袖口长进了你的。', 'Two coats with different patterns. Follow one gold vine closely and you’ll find it growing out of my cuff and into yours.'],
    ['它尽管铺满花纹。我得给手腕留一小块素净的地方，好让你看见两根手指轻轻搭在上面。', 'Let it fill the page with patterns. I’ll leave one wrist bare so you notice the two fingers resting on it.']
  ],
  mondrian: [
    ['我拿杯子、方糖和小碟排一排。勺子往右挪一点，空出来的桌面就多了一拍。', 'I line up the cup, sugar cube and saucer. Slide the spoon a little to the right and the empty space gains a beat.'],
    ['一块大红，一小块蓝，隔着一片白。你试着把蓝往外挪一点，红的那边就坐不住了。', 'A large red square, a little blue one, white between them. Nudge the blue away and the red starts to fidget.'],
    ['我会把它排好的方格贴上墙，站到门口再看。哪条线让我一路滑出画外，我就在哪里加个停顿。', 'I’d hang its grid and look from the doorway. Wherever a line sends me sailing off the edge, I’d put in a pause.']
  ],
  munch: [
    ['我去散步。回来只画一段路，看看今天的心情让它笔直地走，还是在门口绕了个弯。', 'I go for a walk and draw just the road afterwards. Did my mood take it straight home today or make it turn at the gate?'],
    ['画夜里回家的那条长街。尽头一扇窗还亮着，灯光在湿路面上一直伸到我脚边。', 'The long street home at night. One window is still lit, and its reflection on the wet road reaches all the way to my feet.'],
    ['让它画一片风平浪静的海。我想试试，岸边的线抖到什么程度，你才会跟着不安起来？', 'Let it paint a calm sea. How much of a tremor do I have to put in the shoreline before you start feeling uneasy?']
  ],
  matisse: [
    ['我会剪一张纸，闭着眼睛剪。睁眼时，落在膝盖上的那一半常常比手里的更有意思。', 'I cut paper with my eyes closed. When I open them, the bit in my lap is often more interesting than the one in my hand.'],
    ['画一张圆桌，给你留个位置。瞧，我把那块蓝往里剪了一道，刚好够你把椅子拉近。', 'A round table with a place for you. See that little cut into the blue? Just enough room to pull your chair in.'],
    ['把它的画印出来，借我一把剪刀。给这片叶子换三个地方，看看它在哪儿最像要迎风翻过来。', 'Print it out and lend me scissors. I’ll try this leaf in three places. Where does it look ready to turn over in the breeze?']
  ],
  rodin: [
    ['我把一小团泥握紧再松手。拿到窗边转一转，指缝挤出来的几道棱，倒像一截山脊。', 'I squeeze a lump of clay and turn it by the window. The ridges squeezed up between my fingers look like a mountain range.'],
    ['我画一只托着别人后脑勺的手。让光擦过手背，你就看得出哪根手指还在悄悄用力。', 'A hand cradling the back of someone’s head. Light grazing the knuckles tells you which finger is quietly doing the work.'],
    ['我想用泥把它画的脸捏出来，再绕到侧面看看。眉骨要伸多远，眼睛才会藏进阴影里？', 'I’d model that face in clay and walk around to the side. How far must the brow reach before the eyes slip into shadow?']
  ],
  claudel: [
    ['我会把椅子往后推一点，慢慢站起来。你猜，身体的重量是在哪一刻从椅子交给了脚？', 'I’d push my chair back a little and stand up slowly. When exactly does my weight pass from the seat to my feet?'],
    ['我画一对跳舞的人。她往后仰得那么远，你顺着他的手臂看过去，才明白她怎么敢。', 'I’d paint a dancing couple. She leans so far back. Follow the line of his arm and you’ll understand how she dares.'],
    ['我会照着它画的舞者站一站。脚跟刚一抬就要往左倒，看来得把肩膀往右转一点。', 'I’d try the dancer’s pose myself. The second my heel lifts I tip left. Perhaps that shoulder needs to turn a little to the right.']
  ],
  moore: [
    ['捡块有洞的石头，坐在公园里等。等到有人从洞里走过，石头忽然就成了一座大拱门。', 'I’d sit in the park with a stone that has a hole in it. Someone walks through and the stone becomes a monumental arch.'],
    ['我画一个抱孩子的人。胳膊弯里留一小片天，正好让孩子伸出手，够一够那朵云。', 'Someone holding a child. I’d leave a patch of sky in the crook of the arm, just enough for the child to reach for a cloud.'],
    ['把它的画竖在草地上，开个洞。你往旁边走两步，洞里那棵树就换成了远处的山。', 'I’d stand the picture in a field and cut an opening. Take two steps sideways and the tree inside gives way to distant hills.']
  ],
  shenzhou: [
    ['我走到桥头，坐下来等一句诗。若没等到，回家便画那座桥，把坐过的地方留给题字。', 'I sit by a bridge and wait for a line of verse. If none comes, I paint the bridge and leave my seat for the poem.'],
    ['我画一条小径，一直通到山里的屋子。岔路口题两个小字，免得你又走到隔壁山头去了。', 'A path to my house in the hills. I’d put two small words at the fork so you don’t end up on the next hill again.'],
    ['它画好了山路，我来走一遍。题诗该落在哪儿？总得让赶路的人有块坐下来读诗的石头。', 'Once it draws the path I’ll walk it. Where should the poem go? A traveller needs a rock to sit on and read.']
  ],
  shitao: [
    ['我会背过身去，一笔画出方才窗外的山。再回头，才晓得哪座峰在我心里长高了一截。', 'I turn away and paint the hills outside in one stroke. Looking back, I see which peak grew taller in my memory.'],
    ['画你撑船离岸时，竹篙在水里划出的那道弧。船早走远了，我的笔还舍不得提起来。', 'The curve your pole traced in the water as you pushed off. The boat is long gone and I still can’t lift my brush.'],
    ['请它画一场雨。我把画收起，等明天凭记忆再画。你猜我记住的是雨脚，还是屋檐下的人？', 'Let it paint a shower. I’ll put it away and paint from memory tomorrow. Will I remember the rain or the person under the eaves?']
  ],
  badashanren: [
    ['我点一粒墨，等它干。要是旁边再添一撇就成了只鸟，今天便到此为止。', 'I drop a bead of ink and wait. If one flick beside it makes a bird, that’ll do for today.'],
    ['两尾鱼，各在纸的一头。只让它们朝彼此看一眼，中间这一大片白，就有了来往。', 'Two fish at opposite ends of the paper. Let them glance at each other and something passes through all that white.'],
    ['它画了满塘的鱼。我想只留一尾，挪到纸角。你再看看，这口塘是不是大了许多？', 'It filled a pond with fish. I’d keep one and move it to a corner. How big does the pond look now?']
  ],
  dongqichang: [
    ['同一座小山，我画两回。一回让笔慢慢转，一回折得干脆。你说，哪一座走起来更费鞋？', 'I draw the same hill twice, once in slow curves and once with sharp turns. Which one would wear your shoes out faster?'],
    ['画一条溪绕过一块方石。石头的棱角都在，水到了跟前，自自然然转了个弯。', 'A brook winding around a square rock. The rock keeps every sharp corner. The water comes up to it and turns quite naturally.'],
    ['我把它画的山石临一遍。到了石角，手腕稍稍一顿，石头忽然就沉了。你也试试。', 'I’d copy its rocks with a brush. Pause the wrist just a little at a corner and the stone gains weight. Try it.']
  ],
  hamada: [
    ['我端起碗喝口水。哪一处碗沿贴着嘴最舒服？下一只碗，就从那一道弧开始。', 'I take a sip from a bowl. Which part of the rim feels best against my lip? That curve starts the next bowl.'],
    ['我会画两只常用的饭碗。你那只碗沿有个小缺口，每次摆桌，我都把它转到背面。', 'Our two rice bowls. Yours has a tiny chip in the rim. Every time I set the table I turn it away from you.'],
    ['让它画一条直线。我把这条线用釉浇在碗上，你来转碗，看看它绕过最鼓的地方会往哪儿流。', 'Let it draw a straight line. I’ll pour that line in glaze. Turn the bowl and watch where it runs over the widest curve.']
  ],
  duchamp: [
    ['我会把空杯子送回柜台，给它取名《借展期满》。明早来看看，谁又借走了它。', 'I’d return the empty cup to the counter and call it End of Loan. Tomorrow I’d come back to see who borrowed it.'],
    ['画一把钥匙，题名《敲门》。你有钥匙，我还是喜欢给你开门。', 'A painting of a key. I’d call it Knock. You have a key, but I still like opening the door for you.'],
    ['我想把它画的十张草图都退回去，只展出我按下“撤销”的那一刻。这一下该署谁的名？', 'I’d send back all ten sketches and exhibit the moment I pressed Undo. Whose signature goes on that?']
  ],
  warhol: [
    ['我会把同一个纸杯印成一排。第五只杯沿上留个口红印。你大概会替那一只编个故事。', 'I’d print a row of identical paper cups. A lipstick mark on the rim of the fifth one. I bet that’s the one you’d make up a story about.'],
    ['我会把你在自拍亭拍的那张照片印到油墨快用完。最后那张，几乎什么都看不见了。我一眼就认得你。', 'I’d print your photo booth picture until the ink ran thin. There’s hardly anything left on the last one. I still know it’s you.'],
    ['让它挑一张最漂亮的图。我会让你刷手机时一连遇见它五十次。到第几次你就懒得看了？我对那个数字挺好奇。', 'Let it pick the prettiest picture. I’d put it in your feed fifty times in a row. How many would you look at before you scrolled right past? I’d like that number.']
  ],
  hoch: [
    ['我会从宴会照片上剪下端咖啡的那只手，放大到一桌宾客都能坐在它掌心里。瞧，连桌子都省了。', 'I’d cut the hand serving coffee out of a banquet photograph. Enlarge it until all the guests can sit in its palm. There, we’ve saved ourselves a table.'],
    ['你剪一扇窗，我剪一扇窗。今晚把它们贴在同一幢房子上。用两枚图钉吧，明天我们还可以一起搬家。', 'You cut out a window and I’ll cut out another. Tonight we’ll put them on the same house. Let’s use two pins so we can move together tomorrow.'],
    ['我会请它画一场会议，再画一顿晚饭。看看谁两次都站在桌边。我想从家具目录里剪把椅子递过去。', 'I’d ask it for a meeting and then a dinner. Who’s left standing beside the table in both pictures? I’d snip a chair out of a furniture catalogue and offer it to them.']
  ],
  manray: [
    ['吃完早饭，我会把小勺和蕾丝杯垫带进暗房，摆在感光纸上。灯一闪，勺子就穿上了花边。', 'After breakfast I’d take my teaspoon and a lace doily into the darkroom. Lay them side by side on photographic paper. One flash and the spoon has a lace collar.'],
    ['我想画两只手投在墙上的影子。手还隔着一寸，影子已经握在一起了。', 'I’d paint the shadows of two hands on a wall. The hands are still an inch apart. The shadows are already holding on to each other.'],
    ['我会把它的画投到窗帘上，开窗让风进来。等画里的地平线被一道褶子折起来，我就按快门。', 'I’d project its picture onto the curtains and open the window to a breeze. I’d press the shutter the instant a fold put a kink in the horizon.']
  ],
  klee: [
    ['我拿铅笔沿着咖啡渍跑一圈。圆环断开的地方，给铅笔搭块跳板。猜猜它能跳多远？', 'I run a pencil around the coffee stain. Where the ring breaks, I give the pencil a little springboard. How far do you think it can jump?'],
    ['我想画两条线，一条走得快，一条走得慢。快的那条每走几步就绕个小圈，等慢的赶上来。', 'I’d draw two lines, one quick and one slow. Every few steps the quick one makes a little loop to let the slow one catch up.'],
    ['我会请它画一段楼梯，再用橡皮擦掉一级。接下来我得教画里那个小人怎么跳过去。', 'I’d ask it to draw a staircase, then rub out one step. Now I have to teach the little fellow in the picture how to jump.']
  ],
  okeeffe: [
    ['把杯子举高一点。透过杯把，我能看见一小块天。要把这片蓝画满一面墙，够我忙一天了。', 'Hold the cup up a little higher. Through the handle I can see a small piece of sky. Getting that blue to fill a wall would keep me busy all day.'],
    ['你在信里夹的那片叶子。我会把它画得比门还大。叶尖折了一点，那一小道折痕我也要画。', 'The leaf you tucked into your letter. I’d paint it bigger than a door. The tip got bent a little. I’d paint that small crease, too.'],
    ['我会把一朵花摆在它画的花旁边。往左挪两寸，花瓣之间就露出一弯白墙。今天我想画那一弯白。', 'I’d put a flower beside the one it painted. Two inches to the left and a crescent of white wall shows between the petals. Today I’d paint that white.']
  ],
  sottsass: [
    ['我会把杯子放在一摞厚书上。现在喝口咖啡都得站起来了。这么隆重的早餐，配得上一张什么样的桌子？', 'I’d set the cup on a tall stack of books. Now I have to stand up to take a sip. What kind of table would suit a breakfast this ceremonial?'],
    ['画一只长长的蓝托盘，两头各有一个黄把手。要把早餐端到阳台，我们得先商量好谁倒着走。', 'A very long blue tray with a yellow handle at each end. To get breakfast out onto the balcony we’d have to agree on which of us walks backwards.'],
    ['让它画一盏灯。我会用纸做个一样大的灯罩，挂在餐桌上。要是你得低下头才能看见我，这幅画可得改改。', 'Let it draw a lamp. I’d make a full-size paper shade and hang it over dinner. If you have to duck to see me, that drawing needs work.']
  ],
  kruger: [
    ['我会在咖啡广告上写一句“你该歇歇了”，把它转向柜台里忙着煮咖啡的人。现在这句话谁说了算？', 'I’d write “You deserve a break” on a coffee ad and turn it toward the person working behind the counter. Who gets to decide that now?'],
    ['我想画一支麦克风，朝向收信的人。“我爱你”这三个字里，我想听听“你”怎么说。', 'I’d paint a microphone pointing at the person who got the letter. Of the three words in “I love you,” I’d like to hear from “you.”'],
    ['有人说“这幅画是我们做的”。我会请他把“我们”里面的每个人都写上去。画布还够大吗？', 'Someone says, “We made this picture.” I’d ask them to write the name of everyone in that “we” across the picture. Is the canvas big enough?']
  ]
};
