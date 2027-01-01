// Scroll studies live on the chapter covers only. Use the existing scene clock,
// including when a visitor scrubs backwards or changes the motion preference.
(() => {
  'use strict';
  const scenes = window.galleryScenes;
  if (!scenes) return;
  const { setup, move } = scenes;
  const ramp = (v,a,b) => {
    const u = Math.min(1,Math.max(0,(v-a)/(b-a)));
    return u*u*(3-2*u);
  };
  const put = (el,key,value) => el.style.setProperty('--mv-'+key,value.toFixed(4));

  function pond({field}) {
    const canvas = document.createElement('canvas');
    canvas.className = 'mv-reflections';
    canvas.setAttribute('aria-hidden','true');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    field.append(canvas);
    // Each mark returns to the same position when scrolling back up.
    const colors = ['#d5d991','#ecb4a1','#9dc8bd','#ffedc2','#78b1bf','#c7b0d7','#829c68'];
    const marks = Array.from({length:148},(_,i) => {
      const angle = i*2.4, radius = Math.sqrt((i%37)/37);
      return {
        x:[.37,.78,.61,.91][i%4] + .18*Math.cos(angle)*radius,
        y:[.36,.5,.57,.31][i%4] + .076*Math.sin(angle)*radius,
        dx:Math.sin(i*7)*.18,dy:Math.cos(i*11)*.3,
        w:4+13*(1+Math.sin(i*29)),color:colors[i%colors.length]
      };
    });
    let last;
    return (local,reduced) => {
      const u = reduced ? 1 : ramp(local,-.94,.04);
      if (u===last && (u===1 || u===0)) return;
      last = u;
      canvas.hidden = u===1 || u===0;
      if (canvas.hidden) return;
      const w = Math.min(Math.round(innerWidth*1.5),1340), h = Math.min(Math.round(innerHeight*1.5),1050);
      if (canvas.width!==w || canvas.height!==h) {
        canvas.width=w;canvas.height=h;
      } else ctx.clearRect(0,0,w,h);
      const opacity = ramp(u,0,.34)*(1-ramp(u,.7,1));
      for (const [i,m] of marks.entries()) {
        const f = 1-ramp(u,.03*(i%7),.98);
        const x = (m.x+m.dx*f)*w, y = (m.y+m.dy*f)*h;
        const len = m.w*(.46+w/1900), d = 1.3+len*.13;
        ctx.globalAlpha = opacity*(.37+.21*Math.sin(i+u*14));
        ctx.fillStyle=m.color;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+len*.65,y-d,x+len,y-d*.33);
        ctx.lineTo(x+len*.73,y+d*.27);
        ctx.lineTo(x+len*.82,y+d*.32);
        ctx.quadraticCurveTo(x+len*.11,y+d,x,y);
        ctx.fill();
      }
    };
  }

  function broadside({field}) {
    const paper = field.querySelector('.dada-broadside');
    if (!paper) return;
    const print = paper.querySelector('img');
    for (let i=0;i<3;i++) {
      const strip = print.cloneNode();
      strip.className='mv-slip';
      strip.setAttribute('aria-hidden','true');
      paper.append(strip);
    }
  }

  // Coordinates in the same reference frames as porcelain.js and atelier-light.js.
  function trace({el,sky,title,field},jar) {
    const label = jar ? t('循纹找狮首','Find the lions') : t('寻找支点','Trace the weight');
    const steps = jar ? [
      [50,35,t('沿肩看','At the shoulder'),t('从罐肩正中的青花线往右走。越靠近边缘，花纹看起来越挤。','Follow the blue band to the right. Notice how the pattern narrows as it turns away.')],
      [92,34,t('停在狮首','At the lion’s head'),t('到了这里，平贴器身的纹带被凸起的狮首打断。看它向外探出多远。','The band breaks here. Trace the projecting lion’s head against the space beside the jar.')],
      [9,35,t('对看两耳','Across the jar'),t('再找另一侧的狮首。试着遮住这对耳，器身最宽处看起来还在原来的位置吗？','Find the other lion. Cover both handles with your fingers. Where does the jar look widest now?')]
    ] : [
      [60,23,t('下巴与手背','Chin and hand'),t('看下巴压在手背上的地方。顺着手腕往下，哪一处接住了头的重量？','Look where the chin presses into the hand. Follow the wrist down. What carries the weight of the head?')],
      [53,43,t('手肘','The elbow'),t('沿前臂找到右肘。再往回看右肩，手臂横过了身体，肩也跟着转了过来。','Follow the forearm to the right elbow. Look back at the right shoulder. It turns forward as the arm crosses the body.')],
      [54,48,t('膝上的支点','The support'),t('右肘抵着左膝上方。试着摆出这个姿势，再把肘抬起一点，感觉肩背哪里绷紧了。','The right elbow rests just above the left knee. Imagine lifting it clear. What would the back and shoulders have to do?')]
    ];
    const start = document.createElement('button');
    const card = document.createElement('div');
    const mark = document.createElement('div');
    start.className='mv-trace-start';
    start.type='button';
    start.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>'+label;
    start.setAttribute('aria-controls',el.id+'-trace');
    start.setAttribute('aria-expanded','false');
    title.append(start);
    card.id=el.id+'-trace';
    card.className='mv-trace-card';
    card.hidden=true;
    card.setAttribute('role','group');
    card.setAttribute('aria-label',label);
    card.innerHTML='<div aria-live="polite" aria-atomic="true"><b></b><p></p></div>'+
      '<button type="button" class="mv-next"></button><button type="button" class="mv-close" aria-label="'+t('关闭观察','Close study')+'">×</button>';
    sky.append(card);
    mark.className='mv-trace-mark';
    mark.setAttribute('aria-hidden','true');
    mark.innerHTML='<i></i>';
    const next=card.querySelector('.mv-next');
    let index=-1;
    function close(restore=true) {
      if(index<0)return;
      index=-1;
      sky.classList.remove('mv-observing');
      start.setAttribute('aria-expanded','false');
      card.hidden=true;
      mark.remove();
      if(restore) start.focus({preventScroll:true});
    }
    function advance() {
      if(index===steps.length-1) return close();
      if(index===-1){
        const stage=field.querySelector(jar?'.kiln-stage':'.atelier-stage');
        if(!stage)return;
        // A study can start partway through a scroll transition.
        stopScroll();
        if(Math.abs(el.getBoundingClientRect().top)>1)
          el.scrollIntoView({block:'start',behavior:'instant'});
        stage.append(mark);
        sky.classList.add('mv-observing');
        start.setAttribute('aria-expanded','true');
        card.hidden=false;
      }
      const [x,y,heading,text]=steps[++index];
      mark.firstChild.style.left=x+'%';
      mark.firstChild.style.top=y+'%';
      card.querySelector('b').textContent='0'+(index+1)+' / 03　'+heading;
      card.querySelector('p').textContent=text;
      next.textContent=index===steps.length-1?t('看全貌','See the whole work'):t('下一处 →','Next detail →');
      next.focus({preventScroll:true});
    }
    start.addEventListener('click',advance);
    next.addEventListener('click',advance);
    card.querySelector('.mv-close').addEventListener('click',()=>close());
    sky.addEventListener('keydown',e=>{
      if(e.key==='Escape' && index>=0){e.stopPropagation();close()}
    });
    // A chapter jump can skip the final frame of this scene.
    new IntersectionObserver(([entry])=>{
      if(index>=0 && !entry.isIntersecting && (el.getBoundingClientRect().bottom<=0 || el.getBoundingClientRect().top>=innerHeight))close(false);
    }).observe(el);
    return local=>{if(local<-.35||local>.29)close(false)};
  }

  function study(entry) {
    switch (entry.el.id) {
      case 'impressionism':return pond(entry);
      case 'modernism':return (local,reduced)=>{
        put(entry.field,'lines',reduced?1:ramp(local,-.85,-.23));
        put(entry.field,'planes',reduced?1:ramp(local,-.64,-.04));
      };
      case 'dada':
        broadside(entry);
        return (local,reduced)=>put(entry.field,'offset',reduced?0:1-ramp(local,-.57,.01));
      case 'sculpture':
      case 'ceramics':{
        const jar=entry.el.id==='ceramics';
        const check=trace(entry,jar);
        return (local,reduced)=>{
          check(local);
          if(jar) put(entry.field,'band',reduced?0:ramp(local,-.69,-.04)*(1-ramp(local,.99,1.32)));
          else {
            put(entry.field,'light',reduced?1:ramp(local,-.87,-.26));
            put(entry.title,'title',reduced?1:ramp(local,-.36,-.02));
          }
        };
      }
    }
  }
  scenes.setup = zones => {
    setup(zones);
    for(const entry of zones) if(entry.sky) entry.coverStudy=study(entry);
  };
  scenes.move = (entry,local,top,height) => {
    move(entry,local,top,height);
    entry.coverStudy?.(local,window.galleryMotion.matches);
  };
})();
