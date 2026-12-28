// Source facts concern the work's history. The pictured version and image
// credit belong to the catalogue. The interpretations and exchanges are ours.
Object.assign(window.objectSources ||= {}, {
 dada_wheel:{
  source:'MoMA · Marcel Duchamp’s Readymades',
  url:'https://www.moma.org/explore/inside_out/2016/01/15/marcel-duchamps-readymades-celebrating-the-centennial/',
  fact:['1913 年，杜尚在厨房凳的座面钻孔，把自行车前叉朝下装进去。他后来回忆，在工作室里看车轮旋转，像看壁炉里的火苗。最初的组合已经遗失。','In 1913 Duchamp drilled into a kitchen stool and inserted the bicycle fork upside down. He later likened watching the wheel spin in his studio to watching flames in a fireplace. That first assembly was lost.'],
  value:['车轮还可以转，却带不走人。凳子还承得住重量，却没地方坐了。杜尚只改变了两件成品的连接方式，就把赶路的动作变成了可以停下来看的一段时间。人们后来把这样的组合叫作“辅助现成品”。','The wheel can still turn but takes you nowhere. The stool still bears weight but leaves no seat. By changing how two manufactured things meet, Duchamp turned a means of travel into a way of spending time looking. This kind of combination came to be called an assisted readymade.']
 },
 dada_god:{
  source:'Philadelphia Museum of Art · God',
  url:'https://www.philamuseum.org/objects/51106',
  fact:['费城艺术博物馆的记录指出，这件组合把家用排水管的存水弯倒置，安装在木工用的锯切导槽上。这里展示的是大都会艺术博物馆所藏的摄影记录。','The Philadelphia Museum of Art describes an inverted plumbing trap mounted on a wooden miter box, a guide for making saw cuts. The view here is a photographic record from The Met.'],
  value:['水管平时藏在水槽下。在这里，它直立在另一件工具上，得到了一尊雕像才有的底座。试着分别用“排水管”和“上帝”称呼它，看看那个弯头何时开始像是一种姿态。','A trap usually hides under a sink. Set upright on another tool, it gains the pedestal of a statue. Try calling it “drainpipe” and then “God.” At what point does the bend start to look like a gesture?']
 },
 dada_cadeau:{
  source:'MoMA · Gift',
  url:'https://www.moma.org/collection/works/81212',
  fact:['据纽约现代艺术博物馆介绍，曼·雷在 1921 年巴黎个展开幕当天，把一排钉子粘在熨斗底面，取名《礼物》。馆藏为后来的复制品。','MoMA recounts that on the opening day of his Paris exhibition in 1921, Man Ray glued a row of tacks to a flatiron and called it Gift. MoMA holds a later replica.'],
  value:['你还认得把手，也知道怎样发力。正因熨衣服的动作太熟悉，钉尖会怎样扯住布料几乎不用演示。收到这份“礼物”的人，得在握住它和放下它之间犹豫一下。','The grip still fits a familiar action. You know the pressure of ironing so well that the snag of the tacks needs no demonstration. A recipient of this “gift” might hesitate between taking hold and letting go.']
 },
 dada_fountain:{
  source:'Philadelphia Museum of Art · Marcel Duchamp and the Fountain Scandal',
  url:'https://press.philamuseum.org/marcel-duchamp-and-the-fountain-scandal/',
  fact:['1917 年，一件署名 R. Mutt 的小便器被送到纽约独立艺术家协会标榜免评审的展览，却未获展出。原件已佚。这里看到的是斯蒂格利茨拍摄的记录。','In 1917 a urinal signed R. Mutt was submitted to the Society of Independent Artists’ unjuried exhibition in New York. It was not shown. The object was lost. This is Stieglitz’s photograph.'],
  value:['转过方向，凹槽便朝向观众。再加上署名和底座，熟悉的洁具开始要求你像看雕塑那样端详它。那场展览拒绝了它，也把谁有权决定什么能展出的问题摆了出来。','Turned toward us, the hollow invites inspection. The signature and pedestal ask us to give a fixture the attention we give sculpture. Its exclusion exposed a second question. Who gets to decide what can be shown?']
 }
});

// [x, y, Chinese and English feature, observation, question]. Coordinates
// refer to this particular reproduction, never to another museum's edition.
const readyMadeStops={
 dada_wheel:[
  [51,29,'轮轴与辐条','Hub and spokes','辐条从轴心伸向轮圈，车叉却从轴心垂直落下。','Spokes radiate to the rim while the fork drops straight from the hub.','假想轮圈转过半圈。哪一部分还停在原处？','Imagine half a turn of the rim. Which part stays still?'],
  [51,57,'车叉与凳面','Fork and seat','车叉倒插在座面正中，凳子承住了车轮。','The inverted fork meets the center of the seat. The stool now carries the wheel.','坐下和骑走，哪一个动作还能完成？','Could you still sit down or ride away?'],
  [37,82,'凳脚与地面','Feet and floor','凳脚向外张开，轮圈的最低处却悬在座面之上。','The legs splay outward. Even the lowest point of the wheel clears the seat.','车轮离开地面后，旋转还剩下什么用处？','Once the wheel leaves the ground, what is a spin good for?']
 ],
 dada_god:[
  [46,30,'倒置的弯管','Inverted trap','倒置的弯管把原本兜住水的低处翻到了上面。','Inverting the trap turns the low point that held water into the highest bend.','顺着弯管走，水还能停在哪里？','Follow the bend. Where could water still collect?'],
  [26,67,'朝外的接头','Projecting fitting','一段接头迎面伸出，另一段在它身后转弯。','A fitting projects toward us in front of a second bend.','想象往旁边迈一步，哪两段会分开？','Imagine stepping sideways. Which sections might separate?'],
  [66,89,'管脚与木座','Pipe and base','立管落在木座上，另一侧的弯管悬了起来。','An upright section meets the wooden base while the bend hangs clear.','去掉底座，它还像一座纪念碑吗？','Without this plinth, would it still suggest a monument?']
 ],
 dada_cadeau:[
  [43,23,'熨斗尖端','Point of the iron','尖端向前收窄，仍像能探进衣领的折角。','The narrow tip still seems made for the corner of a collar.','看见这个尖端，你的手会下意识地往哪里推？','Which way would your hand push that point?'],
  [41,55,'底面的钉尖','Tacks on the sole','钉尖排在本该整面贴住布料的地方。','A line of points stands where the flat sole should meet the cloth.','想象从这里推过去，最先碰到衣料的是什么？','Imagine a stroke. What touches the fabric first?'],
  [74,48,'把手的空隙','Grip and gap','把手还留着容手指穿过的空隙，底下的钉子却改变了用力的后果。','There is room for fingers in the grip. The tacks change the consequence of pressing down.','如果把手也拆掉，这件作品带来的不安还一样吗？','Would removing the handle make this any less unsettling?']
 ],
 dada_fountain:[
  [24,62,'瓷沿上的署名','Signed lip','署名挨着瓷沿，转过方向的器物有了一个正面。','The inscription sits along the lip, giving this turned fixture a front.','先略过署名，再读一次，谁在为这件东西署名？','Pass over the inscription and then read it. Who signs a manufactured thing?'],
  [52,51,'凹腔与孔洞','Basin and holes','宽阔的凹腔朝着观众，几个小孔还保留着排水的线索。','The hollow opens toward us. The little holes still suggest drainage.','顺着凹面走到孔洞，原有用途在哪里显露出来？','Follow the hollow to the holes. What gives its old use away?'],
  [53,77,'器沿与展座','Lip and plinth','器沿伸出展座，凸出的部分悬在座外。','The lip projects beyond its plinth and hangs free.','同一件东西放回墙上，你还会停下来绕着它看吗？','Put it back against a wall. Would you stop to walk around it?']
 ]
};
