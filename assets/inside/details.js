// Measurements are local to a decoded image. The voices below are
// scripted looking exercises, separate from the descriptions of sampled pixels.
(() => {
  'use strict';
  const cache=new WeakMap();
  const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
  const names=[
    ['黑色','black'],['深灰','dark gray'],['灰色','gray'],['浅灰','light gray'],['白色','white'],
    ['褐色','brown'],['米色','beige'],['玫红','rose pink'],['粉色','pink'],['红色','red'],['橙色','orange'],
    ['金黄','golden yellow'],['黄色','yellow'],['橄榄绿','olive green'],['绿色','green'],['蓝绿','teal'],
    ['青色','cyan'],['蓝色','blue'],['紫色','purple'],['灰蓝','blue-gray'],['灰绿','gray-green'],
    ['深蓝','deep blue'],['浅蓝','pale blue'],['深绿','dark green'],['浅绿','light green'],['暗红','dark red'],
    ['赭黄','ochre'],['透明处','transparent area']
  ];
  const transparent=names.length-1;
  function pigment(r,g,b) {
    const bright=Math.max(r,g,b), low=Math.min(r,g,b), chroma=bright-low;
    const light=(bright+low)*.5;
    if(bright<26||bright<47&&light<32)return 0;
    if(chroma<14||low>233)return light<75?1:light<156?2:light<224?3:4;
    let hue=bright===r?(g-b)/chroma:bright===g?2+(b-r)/chroma:4+(r-g)/chroma;
    hue=(hue*60+360)%360;
    if(light<55&&chroma<36)return hue<45||hue>340?5:1;
    if(chroma<30&&light>48&&light<212){
      if(hue>162&&hue<=256)return 19;
      if(hue>68&&hue<=162)return 20;
      if(hue>16&&hue<=68&&light>118)return 6;
      return light<75?1:light<156?2:3;
    }
    if(hue>=343||hue<12)return light<88?25:light>165?8:9;
    if(hue<45){
      if(light<103||r<160)return 5;
      if(light>181&&chroma<100)return 6;
      if(hue>36&&light>151)return 11;
      return hue>26&&chroma<164?26:10;
    }
    if(hue<68)return light<93?13:light>188&&chroma<82?6:hue<52?11:12;
    if(hue<165)return hue<83&&light<152?13:light<68?23:light>168?24:14;
    if(hue<192)return light<134?15:16;
    if(hue<255)return light<79?21:light>162?22:17;
    if(hue<315)return 18;
    return light>171?8:7;
  }

  function analyse(img) {
    const {naturalWidth:w,naturalHeight:h}=img;
    const key=[img.currentSrc||img.src,w,h].join('|');
    if(cache.get(img)?.key===key)return cache.get(img);
    if(!w||!h)throw new TypeError('Decode the image before sampling it.');
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,224/Math.max(w,h));
    const W=canvas.width=Math.max(12,Math.round(w*scale));
    const H=canvas.height=Math.max(12,Math.round(h*scale));
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.imageSmoothingQuality='medium';
    ctx.drawImage(img,0,0,W,H);
    const pix=ctx.getImageData(0,0,W,H).data;
    const n=W*H, colors=new Uint8Array(n), light=new Float32Array(n), edge=new Float32Array(n);
    let sum=0,area=0;
    for(let i=0;i<n;i++){
      const p=4*i,r=pix[p],g=pix[p+1],b=pix[p+2],a=pix[p+3]/255;
      colors[i]=a<.10?transparent:pigment(r,g,b);
      light[i]=.2126*r+.7152*g+.0722*b;
      sum+=light[i]*a;area+=a;
    }
    // Measure changes in both brightness and hue. Bound the contribution
    // of a single edge so a lone hot pixel cannot dominate a whole region.
    function change(i,j){
      const a=i*4,b=j*4;
      return Math.min(pix[a+3],pix[b+3])/255*Math.min(65,
        .6*Math.abs(light[i]-light[j])+.13*(Math.abs(pix[a]-pix[b])+Math.abs(pix[a+1]-pix[b+1])+Math.abs(pix[a+2]-pix[b+2])));
    }
    for(let i=0;i<n;i++){
      const dx=i%W?change(i-1,i):0,dy=i>=W?change(i-W,i):0;
      edge[i]=Math.hypot(dx,dy);
    }
    const aspect=clamp(Math.sqrt(w/h),.65,1.55);
    const rx=Math.max(1.5,W*.069/aspect),ry=Math.max(1.5,H*.069*aspect);
    function patch(x,y){
      const cx=x*(W-1),cy=y*(H-1),votes=new Float32Array(names.length);
      let mass=0,total=0,r=0,g=0,b=0,l=0,ll=0,texture=0;
      for(let v=Math.max(0,Math.floor(cy-ry));v<=Math.min(H-1,cy+ry);v++){
        for(let u=Math.max(0,Math.floor(cx-rx));u<=Math.min(W-1,cx+rx);u++){
          const d=((u-cx)/rx)**2+((v-cy)/ry)**2;
          if(d>1)continue;
          const j=v*W+u,p=4*j,k=1-.8*d,a=k*pix[p+3]/255;
          total+=k;
          if(colors[j]===transparent)continue;
          mass+=a;votes[colors[j]]+=a*(1.1-d);
          r+=a*pix[p];g+=a*pix[p+1];b+=a*pix[p+2];
          l+=a*light[j];ll+=a*light[j]**2;texture+=k*edge[j];
        }
      }
      // Name an actual locally frequent color, never the color obtained
      // by mixing the RGB values of two contrasting areas together.
      const modal=Math.max(...votes),color=mass?votes.indexOf(modal):transparent;
      const alpha=mass/total;
      mass=mass||1;
      r/=mass;g/=mass;b/=mass;l/=mass;
      return {x,y,color,alpha,r,g,b,l,chroma:Math.max(r,g,b)-Math.min(r,g,b),
        texture:texture/mass,contrast:Math.sqrt(Math.max(0,ll/mass-l*l))};
    }
    const result={key,aspect,patch,mean:sum/(area||1)};
    cache.set(img,result);
    return result;
  }

  const compass=[
    [1,0,'右边','to the right'],[-1,0,'左边','to the left'],[0,1,'下方','below'],[0,-1,'上方','above'],
    [1,1,'右下方','to the lower right'],[-1,1,'左下方','to the lower left'],
    [1,-1,'右上方','to the upper right'],[-1,-1,'左上方','to the upper left']
  ];
  const colorDistance=(a,b)=>Math.hypot(a.r-b.r,a.g-b.g,a.b-b.b)/Math.sqrt(3);
  const shapeDistance=(a,b,s)=>Math.hypot((a.x-b.x)*s,(a.y-b.y)/s);
  function surround(data,a){
    return compass.map(([dx,dy,zh,en])=>{
      const x=a.x+dx*.15/data.aspect,y=a.y+dy*.15*data.aspect;
      if(x<.035||y<.035||x>.965||y>.965)return null;
      const b=data.patch(x,y);
      const diff=colorDistance(a,b),dl=Math.abs(a.l-b.l);
      const change=Math.abs(a.texture-b.texture);
      return {b,zh,en,diff,dl,change,quality:(dx*dy ? .88 : 1)*b.alpha};
    }).filter(Boolean);
  }
  function neighbor(a,pairs,kind){
    let ref=null,best=-Infinity;
    for(const pair of pairs){
      const {b,diff,dl,change,quality}=pair;
      const value=kind===0?dl+.15*diff:kind===1?diff-.4*dl+(b.color!==a.color?13:0):change+.095*diff;
      const score=(value+2)*quality;
      if(score>best){best=score;ref=pair}
    }
    return ref;
  }
  // Favor a tonal break, then a color relationship, then a change in
  // fine detail. Distance and center bias work in image-space units.
  function select(data){
    const points=[];
    for(let i=0;i<=14;i++)for(let j=0;j<=12;j++){
      const a=data.patch(.13+.74*i/14,.14+.72*j/12);
      const pairs=surround(data,a);
      const refs=[0,1,2].map(k=>neighbor(a,pairs,k));
      const focus=Math.min(1,a.alpha*1.5);
      const texture=Math.min(1,a.texture/26);
      const contrast=Math.min(1,a.contrast/70);
      const salience=.18*texture+.15*contrast+.1*Math.min(1,Math.abs(data.mean-a.l)/115);
      const scores=[
        salience+.6*Math.min(1,refs[0].dl*refs[0].quality/150),
        salience*.53+.45*Math.min(1,a.chroma/119)+.4*Math.min(1,refs[1].diff*refs[1].quality/150),
        .48*texture+.34*contrast+.24*Math.min(1,refs[2].change*refs[2].quality/20)
      ];
      points.push({a,refs,scores:scores.map(v=>v*focus)});
    }
    const selected=[];
    for(const k of [0,1,2]){
      let best=-Infinity,choice;
      for(const p of points){
        const a=p.a;
        const center=1-Math.hypot(a.x-.5,a.y-.5);
        const dist=selected.length?Math.min(...selected.map(q=>shapeDistance(a,q.a,data.aspect))):.42;
        const spread=Math.min(1,dist/.4);
        const different=selected.every(q=>q.a.color!==a.color);
        const score=p.scores[k]*(.78+.22*center)+.18*center+.2*spread+.15*a.alpha+
          (different ? .066 : 0)-Math.max(0,.32-dist)*6;
        if(score>best){best=score;choice=p}
      }
      selected.push(choice);
    }
    return selected;
  }

  function position({x,y}){
    const col=x<.365?0:x>.635?2:1;
    const row=y<.365?0:y>.635?2:1;
    return [
      ['左上方','upper left'],['上方中央','top center'],['右上方','upper right'],
      ['左侧','left side'],['中央','center'],['右侧','right side'],
      ['左下方','lower left'],['下方中央','bottom center'],['右下方','lower right']
    ][row*3+col];
  }
  const title=s=>s[0].toUpperCase()+s.slice(1);
  function describe(a,ref,kind){
    const {b,zh:side,en:way,dl,diff,change}=ref;
    const [pos,place]=position(a),[c,hue]=names[a.color],[d,other]=names[b.color];
    const open=a.color===transparent,across=b.color===transparent;
    const match=c===d;
    const lighter=b.l>a.l;
    const finer=b.texture>a.texture;
    const tone=lighter?'lighter':'darker',shade=lighter?'更亮':'更暗';
    const edge=finer?'stronger':'subtler',marks=finer?'更明显':'更柔和';
    const textureChange=change>3&&change>Math.min(a.texture,b.texture)*.25;
    const colorChange=!match&&diff>=14;
    const detail=kind===2&&textureChange;
    const color=kind===1&&colorChange;
    const from=way==='above'||way==='below'?way:way+' of';
    const where='Near the '+place;
    let label=[c,title(hue)];
    let question,observation;
    if(open||across){
      label=[pos,title(place)];
      observation=open?[`画面${pos}的这个区域是透明的。`,`${where}, this part of the image is transparent.`]:
        [`画面${pos}能看到${c}，${side}有一块透明区域。`,`${where}, there is a transparent area ${from} this patch of ${hue}.`];
      question=['这里的底色会怎样改变你看到的画面？','How would a different background change what you see here?'];
    }else if(kind===1&&match){
      observation=[`画面${pos}有${c}。再往${side}看一点，还能找到相近的颜色。`,
        `${where}, look for ${hue}. A similar color appears a little ${way}.`];
      question=[`如果把这两处${c}连起来，你的视线会往哪里走？`,
        `If you joined those two areas of ${hue}, where would your eye go next?`];
    }else if(detail||(!colorChange&&dl<15&&textureChange)){
      label=['疏密之间','Fine detail'];
      observation=[`画面${pos}能看到${c}。往${side}看，细节之间的对比${marks}了。`,
        `${where}, look for ${hue}. A little ${way}, the contrast in the finer details is ${edge}.`];
      question=['视线在哪一边走得更慢？','Which side slows your eye down?'];
    }else if(color||(colorChange&&dl<16)){
      observation=[`在画面${pos}可以看到${c}，往${side}看一点，${d}就显眼了。`,
        `${where}, ${hue} stands out. A little ${way}, ${other} is more prominent.`];
      question=[`${c}和${d}，你先注意到哪一种？`,`Which catches your eye first, ${hue} or ${other}?`];
    }else if(dl>=9){
      label=kind===1?[c,title(hue)]:[lighter?'由暗到明':'由明到暗',lighter?'Into light':'Into shade'];
      observation=[`画面${pos}有${c}，${side}的区域比这里${shade}。`,
        `${where}, look for ${hue}. The area just ${way} is ${tone}.`];
      question=[`往${side}看，明暗在哪儿开始变了？`,`Look ${way}. Where does the light begin to change?`];
    }else{
      label=[pos,title(place)];
      observation=[`画面${pos}有${c}，${side}的明暗和这里很接近。`,
        `${where}, look for ${hue}. The area just ${way} is close in brightness.`];
      question=kind===0?['这片颜色让你的视线停下来了吗？','Does this color bring your eye to rest?']:
        kind===1?['只留一半，还会是同一种感觉吗？','What would change if you covered half of this area?']:
          ['如果只加一个小点，你会把它放在哪儿？','Where would you place one tiny dot?'];
    }
    const target=open?'这块空白':'这片'+c;
    const field=open?'this open space':'this patch of '+hue;
    const contrast=!open&&!across&&dl>=12;
    const both=!open&&!across&&colorChange;
    const textured=!open&&!across&&textureChange;
    const small=!open&&a.texture<5;
    // Only compare two patches when the sample supports the comparison.
    // A cut, a word, a print or a piece of furniture is a proposed experiment.
    const tonalStudy=kind===0&&contrast;
    const colourStudy=kind===1&&both;
    const surfaceStudy=kind===2&&textured;
    const mutedPair=colourStudy&&Math.max(a.chroma,b.chroma)<24;
    function modernReadings(){
      if(tonalStudy&&lighter)return {
        duchamp:[`我会给${side}那块亮处标上「出口」。${target}没动，怎么忽然成了通道？`,
          `I’d label the brighter patch ${way} EXIT. How did ${field} become a corridor without moving an inch?`],
        warhol:[`往${side}看，那儿${shade}。假如只用黑白两色把这里印在报纸上，你还认得出${target}吗？`,
          `It’s ${tone} ${way}. If I printed this in plain black and white on newsprint, would you still recognize ${field}?`],
        hoch:[`我会从${target}剪到${side}那块${shade}的地方。把两片纸调个位置，原来躲在暗处的那片会抢走版面吗？`,
          `I’d cut from ${field} into the ${tone} area ${way}. Swap the scraps. Could the darker piece take over the page?`],
        manray:[`${side}较亮的地方让我想拿一枚硬币压住相纸。灯从旁边照过来，硬币下的白会停在哪里？`,
          `The light ${way} makes me want to weigh down the paper with a coin. With the lamp off to one side, where would the white under the coin end?`],
        klee:[`我把${target}当成一粒种子。让它朝${side}较亮的地方发芽，第一根枝杈会在哪里分出来？`,
          `I’d plant a seed in ${field}. Let it grow toward the light ${way}. Where does the first branch fork off?`],
        okeeffe:[`我会把${target}一直放大，只留一小截${side}${shade}的地方。你还能判断自己离它有多远吗？`,
          `I’d enlarge ${field} until just a sliver of the ${tone} area ${way} remained. Could you still tell how far away you were?`],
        sottsass:[`我会把${target}做成柜门，让${side}那块${shade}的地方做柜子里面。拉开门，屋里会多出怎样的一点光？`,
          `I’d make ${field} a cupboard door and put the ${tone} patch ${way} inside. What light would enter the room when you opened it?`],
        kruger:[`在${side}较亮的地方印上「人人可见」。再看看${target}。这句承诺把谁算进了「人人」？`,
          `I’d print VISIBLE TO ALL in the brighter area ${way}. Look back at ${field}. Who counts as “all” in that promise?`]
      };
      if(tonalStudy)return {
        duchamp:[`我打算只在${side}那块${shade}的地方签名。我的签名管到哪儿为止，也管得着${target}吗？`,
          `I’d sign just the ${tone} patch ${way}. How far does my signature reach? Does it cover ${field} too?`],
        warhol:[`我想把${side}更暗的那块印得乌黑，再让${target}换上三种不同的颜色。你会觉得这是三件商品，还是一件？`,
          `I’d print the darker area ${way} in solid black and try ${field} in three different colors. One product or three?`],
        hoch:[`${side}那块更暗。我想把一张模特照从那里探进来半寸。她会像在做广告，还是在偷看我们？`,
          `It’s darker ${way}. I’d slip half an inch of a fashion photograph in there. Is the model selling something or spying on us?`],
        manray:[`${target}的${side}更暗。在黑白底片上，那一块反倒更亮。你还觉得光是从同一边来的吗？`,
          `It’s darker ${from} ${field}. A negative would make that patch lighter. Would the light still seem to come from the same side?`],
        klee:[`我让一根线从${target}出发，走到${side}${shade}的地方。你看它该踮起脚，还是重重地踩下去？`,
          `I’d send a line from ${field} to the ${tone} patch ${way}. Would it go on tiptoe or put its heel down hard?`],
        okeeffe:[`我想把${side}那片暗色一直推到画框外。失去了这道参照，${target}看起来会长大多少？`,
          `I’d push the dark area ${way} just outside the frame. How much larger does ${field} look without that reference?`],
        sottsass:[`往${side}看，颜色暗下去了。我想把那里留给一张矮凳。坐下以后，${target}会像墙，还是像窗？`,
          `I’d put a low stool in the darker area ${way}. Once you sit down, is ${field} a wall or a window?`],
        kruger:[`我会在${target}上写「我们」，在${side}${shade}的地方写「他们」。把两个词对调，谁看起来更有发言权？`,
          `I’d put WE on ${field} and THEY on the ${tone} area ${way}. Swap the words. Who seems to have more say?`]
      };
      if(mutedPair)return {
        duchamp:[`我想给${c}和${d}各做一块展签，再把展签互换。你会去找馆员，还是再看一眼这两种色调？`,
          `I’d make labels for the ${hue} and the ${other}, then switch them. Would you call the curator or look at the two tones again?`],
        warhol:[`我会把${c}和${d}印成一张报纸照片，明天再登一遍。第几次看到它，你开始只扫一眼？`,
          `I’d print the ${hue} and ${other} as a newspaper photo and run it again tomorrow. How many days before you barely glance at it?`],
        hoch:[`把${c}和${d}裁成两道窄条，中间夹一行报纸上的字。你会把它看成说明，还是图案？`,
          `Cut the ${hue} and the ${other} into strips. Sandwich a line of newsprint between them. Does it read as a caption or a pattern?`],
        manray:[`在放大机下，我会先遮住${target}，给${side}的${d}多一秒曝光。哪一处的轮廓会先沉进暗部？`,
          `Under the enlarger I’d mask ${field} and give the ${other} ${way} an extra second. Which contour would slip into darkness first?`],
        klee:[`从${c}走到${d}，我想在半路加一道台阶。你会把它画成越来越窄，还是越来越宽？`,
          `On the way from the ${hue} to the ${other} I’d add a flight of stairs. Should the steps grow narrower or wider?`],
        okeeffe:[`把${c}和${d}相遇的地方放到眼前，近到看不见外面的轮廓。你还需要知道它是什么吗？`,
          `Bring the ${hue} and the ${other} so close that the outer contour disappears. Do you still need a name for what you see?`],
        sottsass:[`用${c}和${d}交替铺一条走廊。走到尽头时，你想给门把手配什么颜色？`,
          `I’d alternate tiles of ${hue} and ${other} down a long hall. What color would you give the door handle at the end?`],
        kruger:[`把${c}和${d}拿来排两行字。一行写「允许」，一行写「禁止」。谁能用同一幅图对你下两道命令？`,
          `Set two lines in ${hue} and ${other}. One says PERMITTED, one says FORBIDDEN. Who gets to issue both orders in a single image?`]
      };
      if(colourStudy)return {
        duchamp:[`我给${target}取名叫「把手」。有趣，${side}那片${d}怎么忽然像是能被拉开了？`,
          `I’ll call ${field} “Handle.” Funny how that makes me want to pull open the patch of ${other} ${way}.`],
        warhol:[`我会把${c}和${d}分两版印。第二版故意错开一点，你先看见原来的形，还是漏出来的那条缝？`,
          `I’d print the ${hue} and ${other} on separate screens. Slip the second one a little. Do you see the shape first or the gap?`],
        hoch:[`我想把一小片${c}贴到${side}的${d}上，留一圈白纸边。遮掉多少，才会让你惦记底下那张图？`,
          `I’d paste a scrap of ${hue}, white margin and all, over the ${other} ${way}. How much can I cover before you miss the picture underneath?`],
        manray:[`我想用黑白相纸来接住${c}和${d}。要是洗出来成了同一种灰，你靠什么找回两者的分界？`,
          `I’d try printing the ${hue} and ${other} on black-and-white paper. If they came out the same gray, how would you find the boundary?`],
        klee:[`假如${c}占一拍，${side}的${d}占两拍，我会让一条线在第三拍末尾拐个弯。你的手指想在哪儿转向？`,
          `Give the ${hue} one beat and the ${other} ${way} two. I’d turn a corner at the end of the third beat. Where does your finger want to turn?`],
        okeeffe:[`让${c}铺满整面墙，再让${side}的${d}只露出指尖那么大。哪种颜色反倒更显眼了？`,
          `Let the ${hue} fill a wall, with only a fingertip of the ${other} showing ${way}. Which color commands more space now?`],
        sottsass:[`我拿${c}做搁板，拿${side}的${d}做背板。放上你每天用的那只杯子，哪种颜色会把它衬得像件宝贝？`,
          `I’d use the ${hue} for a shelf and the ${other} ${way} for its back. Which would make your everyday cup look like a treasure?`],
        kruger:[`试着把「你的」印在${c}上，把「我的」印在${side}的${d}上。你刚才站在谁的那一边？`,
          `Print YOURS on the ${hue} and MINE on the ${other} ${way}. Whose side did you just take?`]
      };
      if(surfaceStudy&&finer)return {
        duchamp:[`${side}的细节更分明。我偏要把这里叫作「正面」。一张标签能把精细的那面变成背面吗？`,
          `The finer marks stand out ${way}. I’ll call this part the front. Is a label enough to turn the other part into the back?`],
        warhol:[`${side}的细节更抢眼。我会把那块裁成一枚邮票，印上整版。哪一个小地方让你看出两张的差别？`,
          `More details catch the eye ${way}. I’d make that patch into a postage stamp and print a whole sheet. Where would you spot a misprint?`],
        hoch:[`我会在${side}细节最醒目的地方剪断，接上另一张照片。你会把接缝藏起来吗？`,
          `I’d cut into those sharper details ${way} and splice in a different photograph. Would you hide the join?`],
        manray:[`往${side}看，细小的对比${marks}了。假如这是一张直接在相纸上曝光的物影照片，你猜物件在哪儿紧贴着相纸，在哪儿翘了起来？`,
          `Fine contrasts get ${edge} ${way}. Imagine a photogram. Where might the object touch the paper, and where might it lift away?`],
        klee:[`走向${side}那些分明的细节时，我想把一步拆成三小步。你的手指走过这段路，要停几次？`,
          `I’d take three short steps toward those sharper marks ${way}. How many rests does your finger need?`],
        okeeffe:[`${side}的细节很容易把我引过去。我倒想停在${target}上，把它放大到视野里只剩这一点。你还会往旁边看吗？`,
          `The stronger marks ${way} pull me over. I’d stay with ${field} and enlarge it until it filled my view. Would your eyes still stray?`],
        sottsass:[`${side}的纹理更显眼。如果把它缩小，铺满一张餐桌，你的盘子会放在花纹上，还是靠近${target}？`,
          `The pattern is clearer ${way}. Shrink it onto a dining table. Would you set your plate on it or closer to ${field}?`],
        kruger:[`把一行大字压在${side}那些分明的细节上。谁有权挑出可以被盖掉的部分？`,
          `Lay a headline over the sharper marks ${way}. Who gets to decide which details are expendable?`]
      };
      if(surfaceStudy)return {
        duchamp:[`这里的纹理分明，${side}的柔和。配两只相同的框，只给一件标价。你会先研究哪件？`,
          `Crisp here, softer ${way}. I’d frame both patches alike and put a price on just one. Which would you study first?`],
        warhol:[`我会把${target}连印十张。看${side}渐渐淡掉的细节，假如是油墨快用完了，你会挑这一张吗？`,
          `I’d print ${field} ten times. See how the details soften ${way}? If that came from the ink running low, would you pick this copy?`],
        hoch:[`${side}的细节淡了，我会从这里撕下一小块贴过去。你觉得露在外面的白纸毛边，比原来的纹理更抢眼吗？`,
          `Details soften ${way}. I’d tear off this scrap and paste it there. Would the ragged white edge stand out more than the original marks?`],
        manray:[`${side}的细节柔和起来。我想在曝光时稍稍移动光源，让影子擦过${target}。你猜哪一头会留下重影？`,
          `Details soften ${way}. I’d move the lamp during exposure to sweep a shadow over ${field}. Where would you expect a double edge?`],
        klee:[`走到${side}，细处渐渐安静了。让一条线在这里歇上一拍，再起步时往哪儿拐？`,
          `The details grow quieter ${way}. Give a line a beat of rest here. Which way does it turn when it sets off again?`],
        okeeffe:[`从${target}往${side}看，细节的对比${marks}了。把变化最小的一段放大，你愿意在那里停多久？`,
          `The fine contrasts get ${edge} ${from} ${field}. Enlarge the quietest part of that stretch. How long would you stay there?`],
        sottsass:[`我想把这段纹理印在柜子上，让${side}逐渐变淡的部分绕过转角。你会在哪儿让它停下？`,
          `I’d print this on a cabinet and wrap the softer pattern ${way} around the corner. Where would you stop it?`],
        kruger:[`我会把「请仔细阅读」印在${side}那片细节变淡的地方。你得凑多近，才能看清是谁订的规矩？`,
          `I’d print READ CAREFULLY where the details fade ${way}. How close must you get to see who made the rules?`]
      };
      // Low contrast and transparency still get three distinct exercises.
      if(kind===0)return {
        duchamp:[`要是把${target}转过九十度，原先的上方还有什么资格叫上方？`,
          `Turn ${field} through a quarter turn. What right does the top have to go on calling itself the top?`],
        warhol:[`我想让${target}在同一张纸上出现十六次。第一张你看的是图，到了第十六张，你在找什么？`,
          `I’d print ${field} sixteen times on one sheet. You look at the image in the first one. What do you look for by the sixteenth?`],
        hoch:[`假如编辑只肯刊登画面${pos}这一小块，我倒想用被剪掉的碎片另拼一页。你先捡回哪一片？`,
          `Say an editor prints only this bit near the ${place}. I’d make another page out of the trimmings. Which scrap would you rescue first?`],
        manray:[`把${target}想象成一间暗房里唯一开着的小窗。手指从窗前掠过，相纸上能留下几根指头？`,
          `Imagine ${field} as the only open window in a darkroom. If a hand flashed across it, how many fingers would the paper catch?`],
        klee:[`我想在画面${pos}放两个点。一个点等着，另一个去散步。要绕多远，它们之间才有了故事？`,
          `I’d set two dots near the ${place}. One waits, the other wanders off. How far apart before there’s a story?`],
        okeeffe:[`把画面${pos}这一小块单独框起来。再把框往外推一点点。是什么让你一下认出了全貌？`,
          `Frame just this bit near the ${place}. Ease the frame outward a little. What gives the whole picture away?`],
        sottsass:[`我会把${target}竖起来当一面屏风。你会留多宽的缝，才听得见隔壁的人说话？`,
          `I’d stand ${field} up as a screen. How wide a gap would you leave for a conversation with the person on the other side?`],
        kruger:[`假如画面${pos}多了一句「请看这里」，你会照做吗？谁给了这句话指挥你目光的权力？`,
          `Suppose the words LOOK HERE appeared near the ${place}. Would you obey? Who gave those words authority over your eyes?`]
      };
      if(kind===1)return {
        duchamp:[`请在${target}里随便挑一点，给它编个馆藏号。是挑选的那一刻，还是登记的那一刻，它成了藏品？`,
          `Pick a speck in ${field} and give it a museum number. Did it join the collection when you picked it or when you filed it?`],
        warhol:[`把${target}印满一整排包装盒。我好奇，走到货架另一头，你还能认出是哪件作品吗？`,
          `I’d put ${field} on a whole row of cartons. Could you name the work from the far end of the aisle?`],
        hoch:[`拿${target}当一张杂志的封面。假如把标题剪下来贴回内页，谁还会被认作主角？`,
          `Take ${field} as a magazine cover. Cut the headline out and paste it inside. Who still gets to be the star?`],
        manray:[`想象${target}是一张感光纸。我把钥匙压在这里，开一下灯。等钥匙拿走，你先认出齿，还是孔？`,
          `Imagine ${field} is light-sensitive paper. I lay down a key and flash the light. Once I lift it, do you recognize the teeth first or the hole?`],
        klee:[`想象一条线慢慢绕着${target}走。只差一步就要合拢时停下，你的眼睛会替它走完吗？`,
          `Imagine a line wandering around ${field}. Stop it one step short of closing the loop. Will your eye finish the journey?`],
        okeeffe:[`我会让画框的四条边都切进${target}。拿掉周围的东西，你还能说出这一小块原来有多大吗？`,
          `I’d let all four sides of the frame cut into ${field}. Without its surroundings, how big would you say this little piece was?`],
        sottsass:[`我想借${target}做一块隔板，放在餐桌和书桌之间。坐到哪边，你还想看见它？`,
          `I’d put ${field} between a dining table and a desk as a divider. Which side would you want to see it from?`],
        kruger:[`我把「你」印在${target}中央。刚才你还在看一张图。现在是谁在向你说话？`,
          `I’d print YOU in the middle of ${field}. A moment ago you were looking at a picture. Who’s addressing you now?`]
      };
      return {
        duchamp:[`我想把${target}单独送展，题名就叫《画外》。你打算把展签挂在哪一边？`,
          `I’d exhibit ${field} on its own under the title Outside the Picture. Which side would you hang the label on?`],
        warhol:[`我想把${target}放到封面上，每个月只换封面上的日期。你会从第几期开始收藏？`,
          `I’d put ${field} on a cover and change only the date each month. Which issue would you start collecting?`],
        hoch:[`我想把${target}剪成一扇小窗，铺到一张合照上。谁能留在窗里，谁只剩下半张脸？`,
          `I’d cut a window in ${field} and lay it over a group portrait. Who fits inside? Who gets half a face?`],
        manray:[`我想在${target}上方悬一片玻璃，曝光时轻轻转动它。你会让哪一道反光留在相纸上？`,
          `I’d turn a piece of glass over ${field} during an exposure. Which glint would you let the paper keep?`],
        klee:[`借我${target}当一小节空谱吧。点一下，隔一下，再点两下。你会在哪里多停半拍？`,
          `Lend me ${field} as a bar of music. A dot, a rest, two dots. Where would you linger half a beat longer?`],
        okeeffe:[`用两根手指围住${target}，想象它有山那么高。哪一个细小的变化忽然有了距离？`,
          `Frame ${field} with two fingers and imagine it as tall as a mountain. Which tiny shift suddenly gives you a sense of distance?`],
        sottsass:[`把${target}从明信片那么大做到门那么高。什么时候，你会开始想象自己住进里面？`,
          `Take ${field} from postcard size to the height of a door. At what point do you start imagining living inside it?`],
        kruger:[`如果我用一道红条压住${target}，再写上「为你好」，你会先读那三个字，还是先想看被挡住的东西？`,
          `If I put a red bar over ${field} and wrote FOR YOUR BENEFIT, would you read the words first or try to see what they hid?`]
      };
    }
    const voices={
      vangogh:kind===0?[`我想在${target}上落一笔，先往${side}走，半路突然拐个弯。`,
        `I’d start a stroke here in ${field}, head ${way}, then make a sudden turn.`]:
        both?[`我会让${c}和${d}靠得再近一点，看看哪种颜色会先跳起来。`,
          `I’d push the ${hue} closer to the ${other} and see which one jumps first.`]:
          [`给我一管颜料，我想在${target}上试试短短的、急促的几笔。`,
           `Give me a tube of paint. I want to try a few quick, short strokes across ${field}.`],
      monet:contrast?[`先看${target}，再看${side}${shade}的地方。回过头，刚才那一块变了吗？`,
        `Look at ${field}, then at the ${tone} area ${way}. Has the first one changed when you look back?`]:
        both?[`眯起眼睛，让${c}和${d}靠近一点。你还能把它们分开吗？`,
          `Squint until the ${hue} and ${other} draw closer. Can you still tell them apart?`]:
          [`我倒想在傍晚再来看看${target}。换了光，它会显得暖些吗？`,
           `I’d like to see ${field} at dusk. Would it feel warmer then?`],
      cassatt:kind===0?[`我先看了画面的${pos}。你要是站在我旁边，我还想偷偷看看你的视线落在哪儿。`,
        `I looked toward the ${place} first. If you stood beside me, I’d steal a glance to see where you were looking.`]:
        [`试着把手放在${target}旁边。手指是想伸进画里，还是轻轻收回来？`,
         `Hold your hand beside ${field}. Do your fingers want to reach in or draw back?`],
      leonardo:textured?[`从${target}往${side}看，细小的变化${marks}了。退后一步，哪一边的细节先消失？`,
        `Look ${from} ${field}. The small contrasts are ${edge} there. Step back. Which details disappear first?`]:
        [`做个试验，遮住${target}的${side}。你对这里明暗的判断变了吗？`,
         `Try an experiment. Hide the area ${from} ${field}. Does that change how bright it looks?`],
      kusama:kind===2?[`我想从${target}开始铺圆点，一直铺到画框外面，铺到你我的袖子上。`,
        `I’d start the dots in ${field}, let them spill over the frame and carry on up our sleeves.`]:
        [`我想在${pos}放一颗圆点。第二颗要放得多近，第一颗才不会孤单？`,
         `I’d put one dot near the ${place}. How close should the second one be to keep it company?`],
      vermeer:contrast?[`${side}比这里${shade}。要是把两处画得一样亮，你的眼睛还会停在这里吗？`,
        `It’s ${tone} just ${way}. If the two areas were equally bright, would you still pause here?`]:
        [`在${target}上只添一点白，像针尖这么小。你觉得光会从哪里来？`,
         `Imagine a pinprick of white in ${field}. Where would you think the light came from?`],
      hokusai:kind===0?[`把${target}想成很远的地方。画里哪一处一下子离你近了？`,
        `Imagine ${field} is very far away. What suddenly seems closer to you?`]:
        [`用手掌把画框挪到${pos}。只刻下这么一小块，原来的气势还在吗？`,
         `Frame the ${place} with your hands. If I carved just that small print, would it keep the force of the whole?`],
      klimt:both?[`要在${c}和${d}之间嵌一条金线，我会先试最细的，细到只有侧过身才能看见。`,
        `I’d try a line of gold between the ${hue} and the ${other}, so fine you’d have to turn sideways to see it.`]:
        [`假如把${target}裁成一块衣料，你愿意给它绣上什么纹样？`,
         `If we made a piece of fabric out of ${field}, what pattern would you embroider on it?`],
      kahlo:kind===1&&!open?[`拍肖像时，你会挑一件${c}的衣服吗？我想听听你为什么挑它，或者避开它。`,
        `Would you wear ${hue} for your own portrait? I’d like to know why you chose it or why you wouldn’t.`]:
        [`${target}让我想起给自画像留的位置。如果画的是你，身边会放什么？`,
         `I could save ${field} for a self-portrait. If it were yours, what would you put beside you?`],
      mondrian:textured?[`打着拍子往${side}看，细节${marks}了。你的节拍会跟着变吗？`,
        `Tap a beat as you look ${way}. The small contrasts get ${edge}. Does your rhythm shift too?`]:
        [`我想把${target}分成两个不等的长方形。分界线放在哪里，画面才站得稳？`,
         `I’d split ${field} into two unequal rectangles. Where would you put the line to balance them?`],
      munch:contrast?[`从这里往${side}看，画面${shade}了。我仿佛听见一个音${lighter?'忽然升高':'慢慢沉了下去'}。`,
        `It gets ${tone} as I look ${way}. I can almost hear a note ${lighter?'rising suddenly':'sinking lower'}.`]:
        [`闭上眼睛再想想${target}。你是想靠近一点，还是跟它拉开距离？`,
         `Close your eyes and picture ${field}. Would you move closer or keep your distance?`],
      matisse:kind===2||small?[`我把${target}剪下来送你，剩下的空隙会像什么？`,
        `If I cut out ${field} and gave it to you, what would the gap look like?`]:
        [`借我一把剪刀。我想把${target}挪到另一边，看看整幅画会不会跟着动起来。`,
         `Lend me some scissors. I want to move ${field} to the other side and see if the whole picture stirs.`],
      rodin:kind===0&&contrast?[
        `从${target}往${side}看，那里${shade}。换我来塑，会先用拇指试一试。该往里按，还是往外推？`,
        `It’s ${tone} ${from} ${field}. If I were modeling this in clay, should my thumb press in or push out?`]:
        textured?[
          `从${target}往${side}看，细节的对比${marks}了。假如这是一块石头，你会把哪一边的凿痕留下来？`,
          `The small contrasts get ${edge} ${from} ${field}. If this were stone, where would you leave the chisel marks?`]:
          [`我想把${target}捏成浅浮雕。只许凸起一点点，哪一道边最先能接住光？`,
           `I’d model ${field} in shallow relief. If the surface rose just a fraction, which edge would catch the light first?`],
      claudel:kind===1&&both?[
        `我想让${c}和${d}跳支舞。要是${c}先倾过身去，${d}得退几步才能接住它？`,
        `Imagine the ${hue} and the ${other} dancing. If the ${hue} leaned in, how far would its partner step back to catch it?`]:
        contrast?[
          `${target}旁边，${side}${shade}。要是我把重心移到那儿，你觉得哪一边会先翘起来？`,
          `It’s ${tone} ${from} ${field}. If I shifted the weight over there, which side would lift off the ground first?`]:
          [`我想把${target}当成旋转时扬起的衣褶。人已经站住了，哪一道边还在转？`,
           `Imagine ${field} as fabric caught in a spin. The dancer has stopped. Which edge is still turning?`],
      moore:kind===0&&contrast?[
        `假如在${target}和${side}那块${shade}的地方之间开个洞，你想透过它看见什么？`,
        `I’d open a gap between ${field} and the ${tone} patch ${way}. What would you want to see through it?`]:
        both?[
          `把${c}和${d}想成两块石头。中间留多宽的缝，远看还像同一个身子？`,
          `Imagine the ${hue} and the ${other} as two stones. How far apart could they sit and still look like one body from a distance?`]:
          [`我想让${target}成为一个孔洞。假如你从旁边走过，哪一截远景会先从洞里消失？`,
           `Imagine ${field} as an opening in a sculpture. As you walk past, which bit of the view would slip out of sight first?`],
      shenzhou:kind===0&&contrast?[
        `从${target}走到${side}${shade}的地方，权当游山。若要歇脚题诗，你劝我停在哪儿？`,
        `Imagine a walk from ${field} to the ${tone} patch ${way}. Where along the way would you stop to write a poem?`]:
        kind===1&&both?[
          `我想沿着${c}走到${d}，当作一段山路。走到哪儿回头，刚才那片${c}最好看？`,
          `I’d take a hillside walk from the ${hue} to the ${other}. Where would you turn for the best view back?`]:
          [`借${target}作一段水路吧。若只在转弯处点几笔墨，你的眼睛能一路走到哪里？`,
           `Let’s take ${field} for a winding stream. If I marked only the bends in ink, how far could your eye follow it?`],
      shitao:kind===2&&textured?[
        `从${target}往${side}看，细处的对比${marks}了。我若甩几滴墨，你说该落在哪一头？`,
        `The fine contrasts get ${edge} ${from} ${field}. If I flicked a little ink off my brush, where should the drops land?`]:
        kind===0&&contrast?[
          `${target}的${side}${shade}。若只许我蘸一次墨，该先从哪边落笔？`,
          `It’s ${tone} ${from} ${field}. If I could dip my brush in ink just once, which side should I start on?`]:
          [`把${target}记在心里，转过身再画。你会放笔横扫过去，还是只落几粒墨点？`,
           `Hold ${field} in your mind and turn away. Would you paint it from memory with one sweep or a handful of ink dots?`],
      badashanren:kind===1&&both?[
        `我若把${d}那一处留白，${target}会显得轻一些，还是更沉？`,
        `If I left bare paper where the ${other} is, would ${field} feel lighter or heavier?`]:
        contrast?[
          `${target}的${side}${shade}。若在那里添一尾小鱼，这边会不会也成了水？`,
          `It’s ${tone} ${from} ${field}. If I put a little fish there, would this side turn into water too?`]:
          [`我只在${target}边上点一只鸟眼。它朝哪边看，才显得这片地方最空？`,
           `I’d dot in a bird’s eye at the edge of ${field}. Which way should it look to make the space feel emptiest?`],
      dongqichang:kind===2&&textured?[
        `${target}的${side}，细节的对比${marks}了。若换成皴笔，哪边宜用圆转的披麻皴，哪边宜用带棱角的折带皴？`,
        `Fine contrasts are ${edge} ${from} ${field}. I’d try two brushstrokes here. Which side wants soft curves and which wants sharp bends?`]:
        both?[
          `我想把${c}和${d}各写成一笔。先写${c}，收笔时往哪儿带，才接得上${d}？`,
        `I’d give the ${hue} and the ${other} one stroke each. Which way should the brush lift to carry us from one to the next?`]:
          [`试把${target}的边缘当字来写。手腕在哪里要顿一下，才折得出这一笔？`,
           `Try writing the edge of ${field} as if it were calligraphy. Where would your wrist pause before the brush turns?`],
      hamada:kind===1&&both?[
        `我想用${c}打底，再舀一勺${d}的釉浇上去。碗转到哪儿，你才舍得让两种釉碰头？`,
        `I’d glaze a bowl in ${hue}, then pour on a ladleful of ${other}. Where on the curve would you let the two glazes meet?`]:
        contrast?[
          `${target}的${side}${shade}。若把这两处放在一只碗里，哪一处更像积了厚厚一层釉？`,
          `It’s ${tone} ${from} ${field}. Imagine both patches inside a bowl. Where would you guess the glaze had pooled?`]:
          [`我想把${target}放到一只碗上。把碗转过四分之一圈，你还认得出刚才的形状吗？`,
           `I’d put ${field} on a bowl. Give the bowl a quarter turn. Would you still recognize the shape?`],
      ...modernReadings()
    };
    return {x:+(a.x*100).toFixed(2),y:+(a.y*100).toFixed(2),label,question,observation,voices};
  }
  window.samplePainting=img=>{
    const data=analyse(img),selected=select(data);
    const spots=selected.map(({a,refs},i)=>describe(a,refs[i],i));
    spots.forEach((spot,i)=>{
      if(spots.some((other,j)=>j!==i&&other.label[1]===spot.label[1])){
        const [zh,en]=position(selected[i].a);
        spot.label=[zh,title(en)];
        if(spots.some((other,j)=>j!==i&&other.label[1]===spot.label[1])){
          spot.label=[zh+' '+(i+1),title(en)+' '+(i+1)];
        }
      }
    });
    return spots;
  };
  window.spotAt=(img,xPercent,yPercent)=>{
    const pct=n=>Number.isFinite(+n)?clamp(+n/100):.5;
    const data=analyse(img),a=data.patch(pct(xPercent),pct(yPercent));
    const pairs=surround(data,a),ref=neighbor(a,pairs,1);
    return describe(a,ref,ref.change>8&&ref.dl<25?2:ref.dl>=35?0:1);
  };
})();

