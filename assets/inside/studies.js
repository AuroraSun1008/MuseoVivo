// Point-specific looking prompts for the original six works, in spot order.
const closeStudies={
 vangogh:[
 ['我会先看蓝白短笔怎样一笔接一笔地转向，再把目光移到下面平直的屋檐。屋檐让眼睛停稳了。挡住村庄再看，旋涡还转得那么急吗？','I follow the short blue and white strokes as they turn, then rest my eyes on the level roofs. Hide the village. Does the sky still spin as fast without those steady lines?'],
 ['从树根看到树尖，再看教堂的尖顶。两处都往上指，只有柏树的边一直在摆动。它把天空里那股不安的节奏一路带到了地面。','Compare the tip of the cypress with the steeple. Both point up, but the tree keeps wavering along its edge. It carries the uneasy rhythm of the sky down to earth.'],
 ['把窗里的黄和星星的黄放在一起看。屋檐把光锁在方框里，星光却一圈圈往外推。同一种暖色在这里让夜显得有人居住，在上面却让天空动起来。','Compare the yellow windows with the stars. The roofs box the light in while the rings around the stars push it outward. The same warmth inhabits the village and agitates the sky.']],
 monet:[
 ['先遮住几片睡莲，只看这片蓝。它可以深得像天空。放开手，叶子平平地浮回来，蓝色也就有了水面的位置。你能在这两种深度之间来回看吗？','Hide the pads and look into the blue. It can seem as deep as the sky. Uncover them and their flat shapes give that blue a surface. Can you switch between those depths?'],
 ['我想让你比较花瓣上的粉白和下缘的紫红。眯眼时它们会合成一个亮点。睁眼后，花的厚度又从这两种颜色的距离里长出来。','Compare the pale pink with the red violet underneath. Squint and they merge into a point of light. Open your eyes and the distance between the colors gives the flower thickness.'],
 ['倒影往下走，叶片横着铺开。顺着两者交叉的地方看，你的眼睛一会儿沉进树影，一会儿回到水面。没有池岸，深度就靠这样的交错来判断。','Follow a descending reflection until it crosses a horizontal pad. The eye sinks into reflected branches and rises back to the pond. Without a bank, these crossings establish depth.']],
 cassatt:[
 ['顺着女孩的视线往下看，她没有和观众对视。宽大的扶手让胳膊显得格外松弛。我会再看一次那些空椅子，房间究竟是为谁的身体安排的？','Follow the girl’s gaze away from us. The broad armrest makes her arm look especially loose. Looking back at the empty chairs, whose body was this room arranged for?'],
 ['小狗缩成一团，女孩却把四肢摊开。两把蓝椅子像一对相同的框，让这两种休息的姿势一下子有了可比的尺度。','The dog curls tight while the girl spreads out. The blue chairs act like matching frames, giving us a measure for two very different ways of resting.'],
 ['从墙角往前看，椅背把笔直的空间一层层挡住。试着找一条能走到女孩身边的路。家具的遮挡也安排了你和她的距离。','Look forward from the corner. Chair backs interrupt the room in layers. Try to find a path to the girl. The furniture sets our distance from her.']],
 leonardo:[
 ['盯住嘴角，再把视线移到眼睛，让嘴角留在余光里。暗线在脸颊上慢慢散开，没有一条硬边固定笑意。那种用细微明暗过渡模糊边界的办法叫晕涂法。','Look at the mouth, then at the eyes with the mouth at the edge of your vision. The shadow dissolves into the cheek. That gradual softening of boundaries, called sfumato, leaves the smile unsettled.'],
 ['把桥拱的边和肩膀的边对照。远处轮廓的明暗差小了，眼睛就把它推向更深处。这种靠空气感提示距离的办法叫空气透视。','Compare the arches with the shoulder. Lower contrast pushes distant contours back. This way of suggesting distance through the intervening air is called atmospheric perspective.'],
 ['两只手的指尖朝不同方向延伸，目光顺着上面一只向右走，又被下面一只带回。看似安静的姿势，靠两股相反的方向维持平衡。','Follow the upper fingers right and the lower hand back left. Opposing directions quietly keep this resting pose in balance.']],
 vermeer:[
 ['先找耳饰上方的白点，再找底下那弯灰白。你能沿着边缘画出一个完整的圆吗？试着遮住下面那弯光，看看一颗圆润的珠子怎样退回成一个亮点。','Find the white dot and the pale crescent beneath it. Can you trace a continuous rim? Hide the lower reflection and watch a rounded pearl shrink to a point of light.'],
 ['从眼里的亮点看到下唇，再回到眼睛。两点光把视线留在眼和嘴之间，仿佛她刚转身，还没来得及说话。遮住唇上的亮点，这种停顿还在吗？','Travel from the glint in the eye to the lower lip and back. The lights hold us between looking and speaking. Hide the glint on the lip. Does the pause remain?'],
 ['沿额头上方的浅蓝看到耳边的深蓝。布的弧度由这一段明暗变化托住。眯眼略去细小的褶子，头部仍然显得圆。','Follow the pale blue over the forehead into the dark blue near the ear. The shift in light sustains the curve. Even when you squint away the folds, the head stays round.']],
 hokusai:[
 ['看浪尖白色的小钩，再退远看整个浪头。每个小钩都在重复大浪向下扣的动作。画面把同一个方向放大又缩小，浪还没落下，眼睛已经落了好几次。','Compare the white hooks with the whole crest. Each repeats the downward curl at a smaller scale. Before the wave falls, the eye has fallen several times.'],
 ['把远山和近处那道小浪峰对照，两个三角形竟差不多大。再看夹在中间的船，你才察觉，一座山在这里成了丈量浪高的尺子。','Compare the distant mountain and the nearer crest. The triangles look close in size. The boats between them turn a mountain into a measure of the wave.'],
 ['沿船舷数数压低的头，再看头顶那些碎浪。两排小形一道倾斜，船上的人仿佛已经被浪的节奏卷了进去。','Count the bowed heads along the gunwale, then look at the broken foam above. The repeated shapes draw the boatmen into the rhythm of the wave.']]
};
