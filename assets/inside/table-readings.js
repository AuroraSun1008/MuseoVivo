// Imagined table talk, written for Museo Vivo. These are not quotations.
// Each guest answers Coffee, Letter and Phone in topicData order, [zh, en].
const tableReadings = {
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
