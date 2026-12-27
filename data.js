// These lines are fictional responses to details in the paintings, not quotations.
// Coordinates refer to the full, uncropped images in assets/art. See notes/credits.md.
const ART = {
  vangogh: {
    name: ['梵高', 'Van Gogh'],
    full: ['文森特·梵高', 'Vincent van Gogh'],
    years: '1853 – 1890',
    greeting: 'Goedendag!',
    lens: ['旋转的笔触', 'Swirling strokes'],
    title: ['星月夜', 'The Starry Night'],
    date: ['1889 年', '1889'],
    museum: ['纽约现代艺术博物馆', 'MoMA, New York'],
    link: 'https://www.moma.org/collection/works/79802',
    ratio: 1920 / 1520,
    focus: '50% 34%',
    spots: [
      {
        x: 51, y: 35,
        label: ['天空的漩涡', 'Swirling sky'],
        question: ['为什么天空在转？', 'Why does the sky spin?'],
        observation: ['一道蓝白相间的宽带在天空中央打了个旋，右下方又卷出一个更小的圈。', 'A broad band of blue and white curls at the centre of the sky, with a smaller curl to its lower right.'],
        voices: {
          vangogh: ['看那一笔淡蓝，跑到一半就断了。下一笔赶紧接上，我的眼睛也跟着跑。', 'See that streak of pale blue break off? The next stroke races to catch up. My eyes go running after it.'],
          monet: ['我倒觉得像水。往右下看，还有个小漩涡，像船桨刚从水里提起来。', 'It feels like water to me. See the little eddy down to the right? As if an oar just lifted out.'],
          cassatt: ['可我想问，下面那几排小房子里的人要是抬起头，能看见咱们这么大一片天吗？', 'I wonder how much sky the people in those little houses see when they look up. As much as we do?'],
          leonardo: ['用手指沿着亮线走一圈。奇怪，明明绕回来了，出口却在右边。', 'Trace the bright band with your finger. How curious. It doubles back, yet you come out on the right.']
        }
      },
      {
        x: 20, y: 48,
        label: ['柏树', 'Cypress'],
        question: ['这棵树像不像一簇火？', 'Does that tree look like a flame?'],
        observation: ['画面左侧的柏树从底边一直伸到星星之间，树尖向左微微弯曲。', 'A dark cypress rises from the lower edge on the left, its tip bending slightly to the left among the stars.'],
        voices: {
          vangogh: ['像啊，一簇深绿色的火。你看它最细的那个尖，差一点就要舔到画框了。', 'Yes, a deep green flame. Look how close its thinnest tip comes to licking the frame.'],
          monet: ['眯眼看，它几乎黑了。再走近些，里面还藏着一道道褐色和绿。', 'Squint and it looks almost black. Come closer and there are trails of brown and green inside.'],
          cassatt: ['咱们离这棵树真近，近得我得仰起头看。要是站在村子里，它怕只有手指那么高。', 'We’re so close to that tree I have to tip my head back. From the village it might be no taller than a finger.'],
          leonardo: ['有两样东西在往上长。树尖一路扭着，右边的教堂尖顶却直得像根针。', 'Two things reach up here. The treetop twists all the way up, while the spire to its right is straight as a needle.']
        }
      },
      {
        x: 73.5, y: 82.5,
        label: ['夜里的窗', 'Lit windows'],
        question: ['这么晚了，谁还醒着？', 'Who’s still awake at this hour?'],
        observation: ['教堂右边有几扇黄窗，两扇并排亮在同一栋房子的深色屋檐下。', 'Several windows glow yellow to the right of the church, two side by side beneath a single dark roof.'],
        voices: {
          vangogh: ['我想敲敲那扇亮黄的窗。只用这么一小点暖色，就让我想走进村子了。', 'I want to tap on that yellow window. One little speck of warmth and I’m ready to walk into the village.'],
          monet: ['把窗里的黄和天上的黄比一比。同样是亮光，怎么到了地上就安静了？', 'Compare the yellow in the windows with the yellow up above. How did the light grow so quiet on its way down?'],
          cassatt: ['有两扇亮窗紧挨着，我真想知道，隔着那一道墙的人，是不是也在等彼此熄灯？', 'Those two windows are so close. I wonder if the people on either side of that wall are each waiting for the other to turn in.'],
          leonardo: ['从小窗往上数，经过屋顶、树丛、山脊才到星星。几寸画布就走了这么远。', 'Count the layers from the window to the stars. Roof, trees, ridge. Quite a journey in a few inches of canvas.']
        }
      }
    ]
  },
  monet: {
    name: ['莫奈', 'Monet'],
    full: ['克劳德·莫奈', 'Claude Monet'],
    years: '1840 – 1926',
    greeting: 'Bonjour !',
    lens: ['水面的光', 'Light on water'],
    title: ['睡莲', 'Water Lilies'],
    date: ['1906 年', '1906'],
    museum: ['芝加哥艺术博物馆', 'Art Institute of Chicago'],
    link: 'https://www.artic.edu/artworks/16568/water-lilies',
    ratio: 1686 / 1619,
    focus: '52% 66%',
    spots: [
      {
        x: 34, y: 56,
        label: ['一片蓝', 'A patch of blue'],
        question: ['我在低头看水，还是抬头看天？', 'Am I looking down at water or up at sky?'],
        observation: ['蓝色水面在画面中间连成一片，四条边上都看不到池岸。', 'A stretch of blue water opens in the middle, with no bank visible at any of the four edges.'],
        voices: {
          vangogh: ['我差点一头栽进这片蓝里。幸好左下角伸进来几片叶子，给我垫了脚。', 'I nearly fell into that blue. Luckily a few leaves came in from the lower left to give me a foothold.'],
          monet: ['我喜欢你犹豫的那一刻。把四条边都找一遍，哪儿都不见岸，天就落到脚下了。', 'I like that moment of doubt. Search all four edges. With no bank in sight, the sky falls at your feet.'],
          cassatt: ['试试从孩子的身高看这片水。要是看不见岸边，恐怕我也得牵着谁的手才敢往前走。', 'Try looking at the water from a child’s height. With no bank in sight, I’d want a hand to hold before I took another step.'],
          leonardo: ['拿手挡住下边那排圆叶。最能告诉你水面有多平的，原来是这几个扁圆。', 'Hide the row of leaves below. Those little flattened circles were telling you just how level the water is.']
        }
      },
      {
        x: 59.5, y: 75.5,
        label: ['粉色睡莲', 'Pink water lily'],
        question: ['几笔就能开出一朵花吗？', 'How many strokes does a flower take?'],
        observation: ['这朵花上缘是粉白色，下面紧挨着一小块紫红色。', 'The flower has a pink and white top with a small patch of reddish purple just beneath it.'],
        voices: {
          vangogh: ['我会把最厚的那笔白留到最后。瞧，花瓣尖上那一点，亮得我想伸手碰一碰。', 'I’d save the thickest dab of white for last. That bright tip of a petal makes me want to reach out and touch it.'],
          monet: ['靠近看，花瓣还没数清就散成了一堆粉和白。退两步呢，花又开好了。', 'Up close, the petals turn to pink and white before you can count them. Two steps back and the flower opens again.'],
          cassatt: ['哪朵离你最近？我伸手会先去够中间这朵。再看一眼，左边那朵好像还要近些。', 'Which flower is closest? I’d reach for the middle one first. On second thought, the one to its left seems nearer.'],
          leonardo: ['看看它旁边的叶子，都平躺着。花只要往上挑几笔，就能站得比谁都高。', 'Look at the leaves beside it, all lying flat. A few upward flicks and the flower stands taller than its neighbours.']
        }
      },
      {
        x: 41, y: 34,
        label: ['水中树影', 'Reflected branches'],
        question: ['你看得见池边的树吗？', 'Can you see the trees beside the pond?'],
        observation: ['深绿色的倒影从画面上方向下延伸，边缘渐渐融进蓝色水面。', 'A dark green reflection reaches down from above, its edges fading into the blue water.'],
        voices: {
          vangogh: ['我找到了！顺着那道深绿一直往下，它就像一截树枝，快伸到画中央了。', 'Found one! Follow that dark green down. It reaches almost to the middle of the painting like a branch.'],
          monet: ['我爱看树影的尽头。越往下，绿里透出的蓝越多，最后连枝头也找不到了。', 'I love the end of the reflection. More blue slips through the green as you go down, until the branch tip disappears.'],
          cassatt: ['我想坐在那棵树底下。画里只给我们看了一截倒影，我却已经在岸上找起座位来了。', 'I’d sit under that tree. All we get is a scrap of its reflection, and here I am already looking for a seat on the bank.'],
          leonardo: ['树影往下垂，莲叶往两边铺。看看两种方向碰头的地方，谁盖住了谁？', 'The reflections hang down. The leaves spread sideways. Where those directions meet, which one covers the other?']
        }
      }
    ]
  },
  cassatt: {
    name: ['卡萨特', 'Cassatt'],
    full: ['玛丽·卡萨特', 'Mary Cassatt'],
    years: '1844 – 1926',
    greeting: 'Hello!',
    lens: ['不经意的姿态', 'Unguarded gestures'],
    title: ['蓝色扶手椅中的小女孩', 'Little Girl in a Blue Armchair'],
    date: ['1878 年', '1878'],
    museum: ['美国国家美术馆', 'National Gallery of Art, Washington'],
    link: 'https://www.nga.gov/artworks/61368-little-girl-blue-armchair',
    ratio: 2000 / 1340,
    focus: '74% 35%',
    spots: [
      {
        x: 70.5, y: 26,
        label: ['女孩的神情', 'The girl’s expression'],
        question: ['她是困了，还是等得不耐烦了？', 'Sleepy, or tired of waiting?'],
        observation: ['女孩的视线朝左下方，一只手垫在脑后，另一条胳膊搭在扶手上。', 'The girl looks down to the left with one hand behind her head and the other arm draped over the armrest.'],
        voices: {
          vangogh: ['我猜她快要抗议了。满屋子这么多蓝，我一眼就瞧见她抿紧的那点红。', 'I think she’s about to object. In a room full of blue, my eye goes straight to that dash of red on her pursed lips.'],
          monet: ['你看她半边脸都陷进阴影里了。要是我也靠在那儿，听着小狗打呼，怕是早睡着了。', 'One side of her face has slipped into shadow. I’d be fast asleep by now, tucked in there with a dog snoring nearby.'],
          cassatt: ['瞧那只垫在脑后的手。换你在这把椅子上坐半天，愿意一直端端正正吗？', 'Look at the hand tucked behind her head. If you’d been in that chair all afternoon, would you still sit up straight?'],
          leonardo: ['她的胳膊往上抬，眼睛却往左下角瞧。沿着那道目光猜猜，什么吸引了她？', 'Her elbow points up, but her eyes turn down to the left. Follow her gaze. What might have caught her attention?']
        }
      },
      {
        x: 16.5, y: 46,
        label: ['打盹的小狗', 'The sleeping dog'],
        question: ['这只小狗，少了它会怎样？', 'What if we took the dog out?'],
        observation: ['小狗蜷在左边的蓝椅子上，眼睛闭着，两只尖耳朵却竖了起来。', 'The dog curls up in the blue chair on the left with its eyes closed and both pointed ears upright.'],
        voices: {
          vangogh: ['把它挡一下，整间屋子都往右倒了！小小一团黑，居然能抵住那么大一块白裙子。', 'Cover it and the whole room tips to the right! That little bundle of black balances an enormous white dress.'],
          monet: ['我怕连这把椅子也要看丢了。蓝底上的小花一朵挨一朵，到了它身边才歇口气。', 'I’d lose the chair too. Those little flowers hurry across the blue and only pause when they reach the dog.'],
          cassatt: ['小狗叫巴蒂斯特。它能独占一把椅子，心安理得地打个盹，怎么没人催它坐好呢？', 'The dog’s name is Baptiste. He gets a whole chair to himself and a nap. How come nobody tells him to sit up straight?'],
          leonardo: ['小狗蜷成一团，女孩却把四肢摊开。两把椅子差不多，歇脚的办法可差得远了。', 'The dog curls up while the girl stretches out. Two similar armchairs, two very different solutions to the problem of resting.']
        }
      },
      {
        x: 30.5, y: 17,
        label: ['房间的转角', 'The far corner'],
        question: ['那两把空椅子之间，墙怎么拐弯了？', 'Why does the wall turn between the empty seats?'],
        observation: ['两张空座椅之间露出一截墙角，右边的窗光比左侧的墙面亮。', 'A corner appears between the empty seats, with a bright window to its right and a dimmer wall to its left.'],
        voices: {
          vangogh: ['我刚才只顾着看花布。原来这块褐色的地板留了条路，能从小狗身边一路走进去。', 'I got distracted by the flowers. That strip of brown floor leaves a path right past the dog and into the room.'],
          monet: ['看转角右边那道亮光。往左挪一点，墙就灰了，我好像知道该坐哪儿晒太阳了。', 'See the light just to the right of the corner? Move left and the wall goes grey. I know where I’d sit for a little sun.'],
          cassatt: ['德加帮我画过这幅画。你觉得他动过这里吗？墙一拐弯，后排两把椅子就像在对坐。', 'Degas helped me with this painting. Do you think he worked here? That turn makes the two seats in back almost face each other.'],
          leonardo: ['顺着后面长沙发的下沿往左找。地板越走越窄，到了墙角，屋子好像又深了几步。', 'Follow the lower edge of the sofa to the left. The floor narrows toward the corner and the room gains a few steps in depth.']
        }
      }
    ]
  },
  leonardo: {
    name: ['达·芬奇', 'Leonardo'],
    full: ['列奥纳多·达·芬奇', 'Leonardo da Vinci'],
    years: '1452 – 1519',
    greeting: 'Buongiorno!',
    lens: ['柔和的轮廓', 'Soft contours'],
    title: ['蒙娜丽莎', 'Mona Lisa'],
    date: ['1503–1519 年', '1503–1519'],
    museum: ['巴黎卢浮宫', 'Musée du Louvre, Paris'],
    link: 'https://collections.louvre.fr/en/ark:/53355/cl010062370',
    ratio: 1920 / 2861,
    focus: '50% 25%',
    spots: [
      {
        x: 45, y: 31,
        label: ['嘴角', 'The smile'],
        question: ['她到底有没有在笑？', 'Is she smiling?'],
        observation: ['两唇间的暗线在嘴角微微上扬，逐渐和脸颊的阴影融在一起。', 'The dark line between the lips rises a little at the corners and merges into the shadows of the cheeks.'],
        voices: {
          vangogh: ['我投笑一票。顺着合起的双唇往右走，末尾那一点，分明偷偷翘起来了。', 'I vote yes. Follow her closed lips to the right. There’s a little upward curl trying to sneak past us.'],
          monet: ['我刚才还拿得准呢。退到远处看一眼，再凑近看嘴角，笑意好像变了。', 'I was sure a moment ago. Step back, then come close to the corner of her mouth. The smile seems to change.'],
          cassatt: ['我想让她歇一歇。要是这么多人围着问我笑没笑，我大概也会把嘴角抿起来。', 'I’d give her a moment. With so many people asking if I was smiling, I’d probably press my lips together too.'],
          leonardo: ['先看她的眼睛，再看她的嘴。嘴角的线到了哪儿就消失了？我想听听你的答案。', 'Look at her eyes first, then her mouth. Where exactly does the line of her smile disappear? I’d love to hear your answer.']
        }
      },
      {
        x: 85, y: 46,
        label: ['远处的桥', 'The distant bridge'],
        question: ['有人注意到她身后那座桥吗？', 'Did anyone notice the bridge behind her?'],
        observation: ['画面右侧，越过她的肩头，可以看到一座带有几个小拱洞的桥。', 'Just beyond her shoulder on the right is a bridge with several small arches.'],
        voices: {
          vangogh: ['我先被左边那条土路勾走了。绕过她再看，右边竟然还有座小桥等着我。', 'The dirt road on the left caught me first. Come around the other side of her and there’s a little bridge waiting.'],
          monet: ['桥身还有点暖，后面的山已经蓝了。再多添一点雾，我怕连桥洞都看不清了。', 'There’s still warmth in the bridge, but the hills beyond have gone blue. A little more mist and we’d lose the arches.'],
          cassatt: ['我得从她肩膀上方探头才能看见桥。隔得这么远，倒显得她就坐在咱们跟前。', 'I have to peek over her shoulder to see that bridge. It’s so far away that she seems to be sitting right here with us.'],
          leonardo: ['试着数一数那几个桥洞。等你想象一个人从桥上走过，就知道这地方有多远了。', 'Try counting the arches. Now picture a person walking across the bridge. That gives you a sense of the distance.']
        }
      },
      {
        x: 41, y: 81,
        label: ['交叠的手', 'Resting hands'],
        question: ['把脸遮住，双手还会说话吗？', 'Cover her face. What do the hands say?'],
        observation: ['上面那只手的手指向画面右下方伸展，下方那只手的指尖则朝左。', 'The fingers of the upper hand extend down to the right while the fingertips of the lower hand point left.'],
        voices: {
          vangogh: ['我看她坐得挺自在。上面那只手，手指一根根松开，连小指也有自己的位置。', 'She looks at ease to me. The fingers of the upper hand fall apart so gently. Even the little finger has room.'],
          monet: ['我看见一片暖光，落在手背，又滑进袖子的褶里。像太阳刚刚照到那里。', 'I see a pool of warmth on the back of her hand slipping into the folds of her sleeve. As if the sun just reached her.'],
          cassatt: ['试试像她这样把一只手搭在另一只手上。我的肩膀跟着松了，你的呢？', 'Try resting one hand on the other the way she does. My shoulders just relaxed. Did yours?'],
          leonardo: ['你也摆摆这个姿势。一只手朝右，另一只朝左，两条胳膊刚好围出一个三角。', 'Try her pose. One hand goes right, the other left. Now follow both arms up to her head. There’s your triangle.']
        }
      }
    ]
  },
  vermeer: {
    name: ['维米尔', 'Vermeer'],
    full: ['约翰内斯·维米尔', 'Johannes Vermeer'],
    years: '1632 – 1675',
    greeting: 'Welkom!',
    lens: ['微弱的反光', 'Reflected light'],
    title: ['戴珍珠耳环的少女', 'Girl with a Pearl Earring'],
    date: ['约 1665 年', 'c. 1665'],
    museum: ['海牙莫瑞泰斯皇家美术馆', 'Mauritshuis, The Hague'],
    link: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring',
    ratio: 1920 / 2273,
    focus: '50% 40%',
    spots: [
      {
        x: 62.5, y: 55,
        label: ['耳边的珍珠', 'The pearl'],
        question: ['你能画出这颗珍珠的边吗？', 'Can you trace the edge of the pearl?'],
        observation: ['耳饰上方有一小点亮白，下面有一弯灰白，周围看不到完整的轮廓线。', 'A bright dot and a pale grey crescent mark the earring, with no continuous outline around them.'],
        voices: {
          vangogh: ['我忍不住想给它绕一圈深蓝。可真加上那一圈，它还会这么轻轻地晃吗？', 'I’m tempted to draw a dark blue ring around it. But with that ring, would it still sway so lightly?'],
          monet: ['我看见了两个白。上头的白像阳光，底下的白倒像从衣领上借来的。', 'I see two whites. The upper one looks like sunlight, the lower one borrowed from her collar.'],
          cassatt: ['我在想它有多重。把耳边这一点光挡住，她的头好像就转得更快了。', 'I wonder how much it weighs. Cover that glint by her ear and her head seems to turn a little faster.'],
          leonardo: ['我倒想找挂钩。从耳垂一路往下，连一根细线都找不到，它却挂得好好的。', 'I’m looking for the hook. Follow the earlobe down. There’s no trace of a wire, yet the pearl hangs perfectly.']
        }
      },
      {
        x: 46.5, y: 39.5,
        label: ['回眸', 'A backward glance'],
        question: ['她刚听见谁叫她？', 'Who just called her name?'],
        observation: ['她把脸转向画外，双唇微张，眼睛和下唇上都能看到亮点。', 'Her face turns towards the viewer, her lips slightly parted, with specks of light in her eyes and on her lower lip.'],
        voices: {
          vangogh: ['我差点应了一声。她眼睛已经转过来了，肩膀却还朝着另一边。', 'I nearly answered. Her eyes have already turned this way, but her shoulder is still pointing away.'],
          monet: ['也许只是窗边亮了一下？看她两边眼睛里，都藏着一小点白光。', 'Perhaps it was just a flash by a window. There’s a tiny glint of white in each eye.'],
          cassatt: ['说不定是她在叫我们呢。你看，嘴唇已经分开一条细缝，像是刚要说话。', 'Perhaps she’s the one calling us. See that narrow gap between her lips? She seems just about to speak.'],
          leonardo: ['顺着她的视线往画外找找。你站的这个位置，倒很像刚刚叫住她的人。', 'Follow her gaze out of the painting. Where you’re standing seems just right for the person who called her.']
        }
      },
      {
        x: 58, y: 27,
        label: ['蓝头巾', 'Blue turban'],
        question: ['同一块布，怎么有这么多种蓝？', 'How can one cloth hold so many blues?'],
        observation: ['贴着额头的头巾呈浅蓝色，越靠近耳朵，蓝色越深。', 'The cloth is pale blue above the forehead and darkens towards the ear.'],
        voices: {
          vangogh: ['我想把上头那抹黄挪开试试。黄和蓝紧紧挨在一块儿，两边都亮了起来。', 'I’d like to move that yellow away for a moment. Pressed close together, the yellow and the blue both light up.'],
          monet: ['从额头往耳后走一趟吧。刚才还像晴天，才走了几寸，天色就深了。', 'Take a walk from her forehead to her ear. A clear sky to start with, and only inches later it’s nearly dusk.'],
          cassatt: ['顺着蓝色看下去，衣领旁还垂着一截浅蓝。她一转身，它会不会擦过肩膀？', 'Follow the blue down to the pale ends hanging by her collar. When she turns, do they brush against her shoulder?'],
          leonardo: ['找找最深的蓝在哪里。光绕不过头的另一侧，我们却能凭这片暗色猜出弧度。', 'Find the deepest blue. The light can’t reach around her head, yet the shadow tells us how it curves.']
        }
      }
    ]
  },
  hokusai: {
    name: ['北斋', 'Hokusai'],
    full: ['葛饰北斋', 'Katsushika Hokusai'],
    years: '1760 – 1849',
    greeting: 'こんにちは！',
    lens: ['起伏的线条', 'Rhythmic lines'],
    title: ['神奈川冲浪里', 'The Great Wave off Kanagawa'],
    date: ['约 1830–1832 年', 'c. 1830–32'],
    museum: ['纽约大都会艺术博物馆', 'The Met, New York'],
    link: 'https://www.metmuseum.org/art/collection/search/45434',
    ratio: 3859 / 2594,
    focus: '47% 47%',
    spots: [
      {
        x: 47, y: 24,
        label: ['浪尖', 'The crest'],
        question: ['浪花怎么长出了爪子？', 'How did the wave grow claws?'],
        observation: ['大浪的白色边缘分成许多朝下弯的小钩，深蓝色的浪身上散着白点。', 'The white rim of the wave splits into small downward hooks, with white flecks scattered over the deep blue.'],
        voices: {
          vangogh: ['我恨不得把手缩回袖子里。那些蓝线到了最白的地方，忽然全都弯成了钩子！', 'I want to pull my hands inside my sleeves. All those blue lines turn to hooks just where the foam is whitest!'],
          monet: ['我倒在看散出去的白点。再过一眨眼，这一大团浪花恐怕也要碎成水珠了。', 'I’m watching the flecks of spray. One more blink and all that foam might break into droplets too.'],
          cassatt: ['你用手学学那个姿势。五指张开，再把指尖往下一弯，像不像正要抓住一条船？', 'Try that pose with your hand. Spread your fingers, then curl the tips down. Ready to snatch a boat?'],
          leonardo: ['我挑了最小的一朵浪花，沿着它走了一遍。奇妙，拐的弯跟整道大浪一样。', 'I traced one of the smallest curls of foam. Remarkable how it takes the same turn as the entire wave.']
        }
      },
      {
        x: 63.5, y: 68,
        label: ['富士山', 'Mount Fuji'],
        question: ['你第一眼认出哪座是山了吗？', 'Which peak did you take for the mountain?'],
        observation: ['远处的富士山位于浪弧下方，左前方还有一道轮廓相似的白色浪峰。', 'Mount Fuji sits beneath the arc of the wave, with a similarly shaped white peak of water to its left in the foreground.'],
        voices: {
          vangogh: ['我认错了，左下那座白山竟然会卷花边！往右看，真正的雪顶还没它高。', 'I picked the wrong one. My white mountain on the left has frills! Look right. The real snowy peak sits even lower.'],
          monet: ['那一小片雪几乎跟浪花一个颜色。幸好背后有道灰天，山顶才露了出来。', 'That scrap of snow is almost the colour of the foam. Thank goodness for the band of grey sky that brings out the summit.'],
          cassatt: ['我得从船头往上抬一点眼睛才看见山。试想坐进船里，下一刻还能看得见它吗？', 'I had to look just above the bow to find the mountain. Sit down in that boat. Will you still see it a moment from now?'],
          leonardo: ['拿指尖盖住富士山。突然不知道浪到底有多高了吧？最小的山峰竟成了一把尺。', 'Cover Fuji with a fingertip. Hard to tell how high the wave is now, isn’t it? The smallest peak gives us a ruler.']
        }
      },
      {
        x: 83, y: 62,
        label: ['船上的人', 'The boatmen'],
        question: ['浪还没落下，他们在做什么？', 'What are they doing before the wave breaks?'],
        observation: ['右边长船上的人穿着蓝衣，身体压低，几颗头沿着向上倾斜的船舷排开。', 'On the right, figures in blue crouch low, their heads in a row along the rising side of the boat.'],
        voices: {
          vangogh: ['我差点把一排脑袋当成了小水珠。认出那几件蓝衣服以后，浪声好像立刻大了。', 'I almost took that row of heads for drops of spray. Once I spotted the blue coats, the sea sounded twice as loud.'],
          monet: ['船上的蓝跟水里的蓝快连起来了。我得顺着那一长条暖黄，才能认清船在哪儿。', 'The blue of their coats almost runs into the sea. I have to follow that long strip of warm yellow to find the boat.'],
          cassatt: ['瞧，他们谁也没抬头。看着那一排缩起来的肩膀，我才发现自己也屏住了气。', 'Look, nobody’s lifting their head. Seeing that row of hunched shoulders, I’ve just realised I’m holding my breath too.'],
          leonardo: ['从右边那排人沿着船舷往下滑，刚好滑进浪谷。你猜船的另一头要翘多高？', 'Follow the gunwale down from the crew on the right. It takes you straight into the trough. How high will the other end rise?']
        }
      }
    ]
  }
};

const GUESTS = {
  "kusama": {
    "name": ["草间弥生", "Kusama"],
    "full": ["草间弥生", "Yayoi Kusama"],
    "years": "1929 – 2026",
    "greeting": "こんにちは！",
    "lens": ["重复的圆点", "Repeating dots"],
    "source": "Smithsonian · Hirshhorn Museum",
    "url": "https://hirshhorn.si.edu/exhibitions/yayoi-kusama-infinity-mirrors/",
    "evidence": ["草间弥生的装置《消融屋》（2002）起初是一间全白的客厅。她把彩色圆点贴纸交给观众，让他们一点一点地把整个房间变了颜色。", "Yayoi Kusama’s The Obliteration Room (2002) begins as an entirely white living room. Visitors gradually transform it with colored dot stickers, one dot at a time."],
    "reading": ["假如我给你一颗圆点，你会把它贴在画里的哪儿，让旁边那一颗不再孤单？", "If I gave you a dot, where in this painting would you put it to keep another dot company?"]
  },
  "vermeer": {
    "name": ["维米尔", "Vermeer"],
    "full": ["约翰内斯·维米尔", "Johannes Vermeer"],
    "years": "1632 – 1675",
    "greeting": "Goedendag!",
    "lens": ["光与留白", "Light and empty space"],
    "source": "Rijksmuseum",
    "url": "https://www.rijksmuseum.nl/en/press/press-releases/rijksmuseum-reveals-major-discoveries-on-vermeer-s-painting-the-milkmaid",
    "evidence": ["《倒牛奶的女仆》里，女子身后的墙上曾挂着几把陶壶。荷兰国立博物馆的扫描显示，维米尔用黑色勾出了壶和挂架，后来又亲手把它们涂掉了。", "Scans of The Milkmaid revealed a rack of jugs on the wall behind the woman’s head. Vermeer sketched the rack and jugs in black, then painted over them."],
    "reading": ["用手挡住画里最亮的那一点，房间里像是几点钟了？", "Cover the brightest spot with your hand. What time of day does it feel like in here now?"]
  },
  "hokusai": {
    "name": ["葛饰北斋", "Hokusai"],
    "full": ["葛饰北斋", "Katsushika Hokusai"],
    "years": "1760 – 1849",
    "greeting": "やあ！",
    "lens": ["远近与尺度", "Near and far"],
    "source": "The Metropolitan Museum of Art",
    "url": "https://www.metmuseum.org/art/collection/search/39799",
    "evidence": ["《神奈川冲浪里》是《富岳三十六景》中的一幅。北斋把富士山放得极远，整座山缩成一个小三角，恰好嵌在卷起的浪头下。", "The Great Wave belongs to Hokusai’s Thirty-six Views of Mount Fuji. He set the mountain so far back that it fits neatly into the curl of the wave as a tiny triangle."],
    "reading": ["把一根手指横在远山上，眼前这道浪好像变大了，还是变小了？", "Hide the distant mountain with one finger. Does the wave in front of you grow or shrink?"]
  },
  "klimt": {
    "name": ["克里姆特", "Klimt"],
    "full": ["古斯塔夫·克里姆特", "Gustav Klimt"],
    "years": "1862 – 1918",
    "greeting": "Grüß Gott!",
    "lens": ["金箔与纹样", "Gold and pattern"],
    "source": "Belvedere · Vienna (PDF)",
    "url": "https://www.belvedere.at/sites/default/files/2025-11/PM_WienerModerne_EN.pdf#page=8",
    "evidence": ["《吻》里的两件长袍都饰有金箔。维也纳美景宫的材料记录还列出了银和铂，克里姆特把它们也用在了这对恋人身上。", "Klimt laid gold leaf on both robes in The Kiss. The Belvedere’s materials list reveals two more metals in the figures themselves, silver and platinum."],
    "reading": ["先别看他们的脸，只看衣服上的花纹，你能找出两个人在哪里相拥吗？", "Look only at the patterns on their clothes. Can you tell where the two bodies meet?"]
  },
  "kahlo": {
    "name": ["弗里达", "Kahlo"],
    "full": ["弗里达·卡洛", "Frida Kahlo"],
    "years": "1907 – 1954",
    "greeting": "¡Hola!",
    "lens": ["自画像里的线索", "Clues in a self-portrait"],
    "source": "Museo Frida Kahlo",
    "url": "https://www.museofridakahlo.org.mx/frida/?lang=en",
    "evidence": ["弗里达卧床休养时，母亲请人在床的上方装了一面镜子，父母还为她定做了能躺着画画的画架。1926 年，她把第一幅自画像送给了当时的恋人亚历杭德罗。", "While Kahlo was confined to bed, her mother had a mirror fitted above her and her parents commissioned an easel she could use lying down. Her first self-portrait, painted in 1926, was a gift for her boyfriend Alejandro."],
    "reading": ["要是今天轮到你画自己，你会从这幅画里借走哪样东西，放在脸旁边？", "If you painted yourself today, what would you borrow from this picture to put beside your face?"]
  },
  "mondrian": {
    "name": ["蒙德里安", "Mondrian"],
    "full": ["皮特·蒙德里安", "Piet Mondrian"],
    "years": "1872 – 1944",
    "greeting": "Hallo!",
    "lens": ["色块的节拍", "Rhythm in color"],
    "source": "MoMA",
    "url": "https://www.moma.org/collection/works/78682",
    "evidence": ["1940 年抵达纽约的第一晚，蒙德里安就听到了布吉乌吉乐。在《百老汇布吉乌吉》里，他舍去了惯用的黑色，把长线拆成一小段一小段跳动的色块。", "Mondrian heard boogie-woogie on his first night in New York in 1940. In Broadway Boogie Woogie, he dropped the black from his usual palette and broke long bars into a syncopated sequence of colored blocks."],
    "reading": ["手指跟着这一排色块敲敲看，在哪儿你会忍不住多停半拍？", "Tap your way along this row of colors. Where do you want to hold the beat a little longer?"]
  },
  "munch": {
    "name": ["蒙克", "Munch"],
    "full": ["爱德华·蒙克", "Edvard Munch"],
    "years": "1863 – 1944",
    "greeting": "Hei!",
    "lens": ["风景里的情绪", "Feeling in a landscape"],
    "source": "MUNCH · Oslo",
    "url": "https://www.munch.no/en/The-Scream/video-munchs-text-about-the-scream/",
    "evidence": ["《呐喊》先以一首诗的形式出现在蒙克 1892 年的日记里。落日把天空染得血红，两个朋友继续往前走，他却停下脚步，感到整个自然都在呐喊。", "The Scream first took shape as a poem in Munch’s diary in 1892. Under a blood-red sky, his two friends walked on while he stopped, sensing a cry running through nature."],
    "reading": ["把画里的人都遮住，你还听得见那一声吗？", "Cover the people in the picture. Can you still hear the cry?"]
  },
  "matisse": {
    "name": ["马蒂斯", "Matisse"],
    "full": ["亨利·马蒂斯", "Henri Matisse"],
    "years": "1869 – 1954",
    "greeting": "Bonjour !",
    "lens": ["剪出的形状", "Cut-out shapes"],
    "source": "MoMA",
    "url": "https://www.moma.org/collection/works/79462",
    "evidence": ["1952 年夏天，马蒂斯嫌戛纳的泳池太晒，回家就给自己做了一个。他从涂成群青色的纸上剪出跳水者、泳客和海洋生物，把它们钉在环绕餐厅的白纸带上。", "In the summer of 1952, the heat drove Matisse home from a pool in Cannes, so he made one of his own. He cut divers, swimmers and sea creatures from paper painted ultramarine and pinned them to a strip of white paper around his dining room."],
    "reading": ["假如我把这块蓝色剪下来送给你，留在我手里的白纸像什么？", "If I cut out this patch of blue and gave it to you, what shape would you see in the white paper I kept?"]
  }
};
