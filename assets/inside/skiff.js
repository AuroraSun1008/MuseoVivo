// A folded paper skiff on the chapter cover. The print underneath is untouched.
window.skiffMotion=(()=>{
  'use strict';
  const tau=Math.PI*2,clip=n=>Math.max(0,Math.min(1,n));
  const ease=x=>{const t=clip(x);return t*t*(3-2*t)};
  const reduced=window.galleryMotion;
  function rng(seed){
    return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  }
  function canvas(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    el.setAttribute('aria-hidden','true');return el;
  }
  // A pair of small, tileable printing blocks and visible paper fibres.
  let papers;
  function blocks(){
    if(papers)return papers;
    const grain=canvas(448,448),wave=canvas(144,72),hemp=canvas(96,166);
    const g=grain.getContext('2d'),w=wave.getContext('2d'),h=hemp.getContext('2d');
    const r=rng(92407),pixels=g.createImageData(448,448);
    for(let i=0;i<pixels.data.length;i+=4){
      const n=r();
      pixels.data[i]=n<.55?63:255;pixels.data[i+1]=n<.55?47:252;
      pixels.data[i+2]=n<.55?21:246;pixels.data[i+3]=r()*42;
    }
    g.putImageData(pixels,0,0);
    for(let i=0;i<2100;i++){
      const x=r()*448,y=r()*448,s=r()*14+1;
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.4,y+r()*5,x+s,y+r()*9-3);
      g.strokeStyle=r()>.49?'#815f3438':'#ffffef92';g.lineWidth=.5+r()*1.1;g.stroke();
    }
    // Seigaiha — nested semicircles on the turned-back lower margin.
    for(let j=0;j<4;j++)for(let i=-1;i<2;i++){
      const x=144*i+72*(j%2),y=36*j;
      for(let a=73;a>3;a-=7){
        w.beginPath();w.arc(x,y,a,Math.PI,tau);
        w.fillStyle=a%2?'#153966':'#ecedda';w.fill();
      }
    }
    // Asanoha — triangular subdivisions in indigo on the inner fold.
    h.strokeStyle='#d7ece1ba';h.lineWidth=1.6;
    for(let i=-1;i<2;i++)for(let j=-1;j<3;j++){
      const x=i*96+48*(j&1),y=j*83;
      for(const s of [-1,1]){
        h.beginPath();h.moveTo(x,y);h.lineTo(x+96,y);h.lineTo(x+48,y+83*s);
        h.lineTo(x,y);h.lineTo(x+48,y+27.66*s);h.lineTo(x+96,y);
        h.moveTo(x+48,y+27.66*s);h.lineTo(x+48,y+83*s);h.stroke();
      }
    }
    papers={grain,wave,hemp};return papers;
  }

  // Points are in folded-sheet space. Projecting the individual planes allows
  // a change of viewpoint to reveal the two wells, the ridge and the seams.
  function makePaper(el){
    const c=el.getContext('2d');
    const {grain,wave,hemp}=blocks();
    const fibre=c.createPattern(grain,'repeat'),sea=c.createPattern(wave,'repeat'),star=c.createPattern(hemp,'repeat');
    function path(p){
      c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    }
    function stroke(p,color,width){
      c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
    function wash([x,y],[u,v],...colors){
      const g=c.createLinearGradient(x,y,u,v);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
    }
    // Map a rectangular print onto a facet's two local axes.
    function block(a,b,d,width,height,paint){
      c.save();
      c.transform((b[0]-a[0])/width,(b[1]-a[1])/width,(d[0]-a[0])/height,(d[1]-a[1])/height,...a);
      paint();c.restore();
    }
    function facet(p,fill,inside){
      c.save();path(p);c.fillStyle=fill;c.fill();c.strokeStyle='#916c41';c.lineWidth=1.5;c.stroke();
      c.clip();if(inside)inside();
      c.fillStyle=fibre;c.fillRect(-550,-375,1100,750);
      path(p);c.strokeStyle='#fffce29c';c.lineWidth=4;c.stroke();c.restore();
    }
    function seal(){
      c.save();c.translate(222,36);c.rotate(-.065);
      c.strokeStyle='#b72b17';c.lineJoin='round';c.lineWidth=4.6;
      c.strokeRect(0,0,74,73);c.fillStyle='#c33a21';c.fillRect(4,4,66,65);
      // Original seal with a reserve sun and three breaking waves.
      c.fillStyle='#ffe9be';c.beginPath();c.arc(46,22,10.2,0,tau);c.fill();
      for(let i=0;i<3;i++){
        c.strokeStyle='#ffedc9';c.lineWidth=3.9;c.beginPath();c.moveTo(10,35+i*12);
        c.bezierCurveTo(28,8+i*12,42,59+i*10,64,31+i*12);c.stroke();
      }
      const r=rng(340);
      for(let i=0;i<56;i++)c.fillRect(r()*74,r()*73,1+r()*2,1+r()*2);
      c.restore();
    }
    return (yaw,pitch)=>{
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
      const P=(x,y,z=0)=>[x*cy-z*sy,y*cp+sp*(x*sy+z*cy)];
      c.setTransform(el.width/1100,0,0,el.height/750,el.width*.5,el.height*.5);
      c.clearRect(-550,-375,1100,750);c.lineJoin='round';c.lineCap='round';
      const l=P(-500,-32),r=P(500,-32),footL=P(-291,249),footR=P(291,249),
            apex=P(0,-312),fold=P(-6,160,143),aft=P(0,93,-202),rail=P(0,94,202),
            keel=P(0,263,76),a=P(-314,99,0),b=P(314,99,0);
      // Inner lining and recesses.
      facet([l,aft,r,footR,footL],wash(aft,keel,'#b9b8a3','#526072','#092444'));
      for(const [tip,base,crease] of [[l,a,footL],[r,b,footR]]){
        facet([tip,aft,base,crease],wash(tip,aft,'#e4cfaa','#c4ae82','#31383d'));
        stroke([tip,aft],'#fff8df',4.5);
        stroke([tip,aft],'#284469',1.5);
      }
      facet([a,apex,fold],wash(a,fold,'#e5cc9f','#fff7db','#fffef4'),()=>{
        stroke([apex,P(-108,114,75)],'#a47b471c',3);
        stroke([apex,P(-111,114,75)],'#ffffff9e',3);
        stroke([P(-208,-38,47),fold],'#c4a57450',2);
        stroke([P(-206,-39,47),fold],'#fff',2);
      });
      facet([fold,apex,b],wash(fold,b,'#486d84','#204d78','#0c3257'),()=>{
        block(fold,b,apex,332,-487,()=>{
          c.fillStyle=star;c.fillRect(-40,-515,440,555);
          c.fillStyle='#f3ebce';c.fillRect(7,-515,5,535);
        });
        stroke([apex,b],'#f0dfba',13);
        stroke([apex,b],'#183754',6);
      });
      stroke([apex,fold],'#fff9e6',4.3);
      // Two halves of the outer hull with a narrow printed hem and a folded
      // corner. The crease catches light from opposite sides as the boat turns.
      for(const [tip,base,sgn] of [[l,footL,-1],[r,footR,1]]){
        const sunny=sgn<0;
        const first=wash(tip,rail,...(sunny?['#fffde9','#faedca','#e2cca1']:['#f4ebcd','#e5d2ab','#c1a884']));
        facet([tip,base,keel,rail],first,()=>{
          block(rail,tip,keel,500,168,()=>{
            c.fillStyle='#122f58';c.fillRect(-12,4,550,7);
            c.fillStyle='#406884';c.fillRect(-12,15,548,2.5);
          });
          block(keel,base,rail,316,-168,()=>{
            c.fillStyle=sea;c.fillRect(-30,-57,560,98);
            c.fillStyle='#103b66';c.fillRect(-30,-64,560,5);
            c.fillStyle='#bc8e43';c.fillRect(-30,-71,560,2);
          });
          if(!sunny)block(rail,tip,keel,500,168,seal);
          const corner=P(304*sgn,16,78);
          const ridge=P(308*sgn,19,78);
          stroke([corner,base],'#90673666',2.5);
          stroke([ridge,base],'#fffef8c2',2.5);
          const f=wash(tip,base,'#fffbe522','#fff5c945','#9d74365c');
          path([tip,base,corner]);c.fillStyle=f;c.fill();
          stroke([tip,keel],'#8a6b4029',3);
          stroke([[tip[0],tip[1]-2],[keel[0],keel[1]-2]],'#ffffec88',2);
        });
        stroke([tip,rail],'#fffde8',4);
        stroke([base,keel],'#d8b987',3);
      }
      stroke([rail,keel],'#8d6f4f8a',2.7);
      stroke([[rail[0]-2,rail[1]],[keel[0]-2,keel[1]]],'#fffbda',2.8);
    };
  }
  let active;
  function mount(sky){
    active?.destroy();active=null;
    if(!sky)return;
    const controller=new AbortController(),opt={signal:controller.signal};
    const prior=sky.querySelector('.floating-object');
    const priorDisplay=prior?.style.display;
    if(prior)prior.style.display='none';
    const stage=document.createElement('div'),boat=document.createElement('button');
    stage.className='folded-skiff';
    stage.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1';
    const spray=canvas(1,1),ctx=spray.getContext('2d'),paper=canvas(990,675),paint=makePaper(paper);
    spray.style.cssText='display:block;width:100%;height:100%;position:absolute;inset:0;pointer-events:none';
    paper.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
    boat.type='button';
    boat.ariaLabel=document.documentElement.lang.startsWith('zh')?'轻点纸船，溅起浪花':'Tap the paper boat to make a splash';
    boat.style.cssText='display:block;pointer-events:auto;position:absolute;left:0;top:0;aspect-ratio:22/15;transform-origin:center;cursor:pointer;touch-action:pan-y pinch-zoom;filter:drop-shadow(0 11px 12px #071b2f58) drop-shadow(0 2px 1px #071b2f46)';
    boat.append(paper);stage.append(spray,boat);sky.append(stage);
    const ink=['#0b97f1','#0ad4ff','#34f4ff','#98ffff','#fffde8'];
    const particles=[],rand=rng(857);
    let W=0,H=0,px=1,bx=0,by=0,size=0,turn=0,local=0,seen=false,raf=0;
    let pointer=null,tilt=0,hover=0,pop=-5000,extra=false,lastPaint='',lastFrame=0;
    function resize(){
      const w=sky.clientWidth,h=sky.clientHeight;
      if(w===W&&h===H)return;
      W=w;H=h;px=Math.min(1.6,window.devicePixelRatio||1,1800/Math.max(1,W,H));
      spray.width=Math.round(W*px);spray.height=Math.round(H*px);
      ctx.setTransform(px,0,0,px,0,0);lastPaint='';
    }
    function splash(x,y,amount,v=1){
      for(let i=0;i<amount;i++){
        const duration=280+rand()*530,angle=-Math.PI*.5+(rand()-.5)*2.4,speed=(30+rand()*92)*v;
        particles.push({x,y,dx:Math.cos(angle)*speed,dy:Math.sin(angle)*speed,
          t:performance.now(),life:duration,d:1+rand()*3.8,col:Math.floor(rand()*5),star:rand()>.9});
      }
      if(particles.length>108)particles.splice(0,particles.length-108);
      schedule();
    }
    function pixel(x,y,d,col,star=false,w=1){
      const a=Math.round(x),b=Math.round(y),s=Math.max(1,Math.round(d));
      ctx.fillStyle=ink[col];
      if(star){
        ctx.fillRect(a-s,b,3*s,s);ctx.fillRect(a,b-s,s,3*s);
        ctx.fillStyle='#fffee4';ctx.fillRect(a,b,s,s);
      }else ctx.fillRect(a,b,s*w,s);
    }
    function wake(x,y,roll,w,t,high){
      const s=Math.min(7,Math.max(2.6,w*.013)),r=rng(401);
      const co=Math.cos(roll),sn=Math.sin(roll);
      const ox=x+w*(.205*co-.207*sn),oy=y+w*(.205*sn+.207*co);
      const push=high?1:.74;
      // Stair-stepped blocks follow two countercurves, with spray breaking
      // into detached square droplets away from the waterline.
      for(let j=0;j<3;j++){
        const n=(j===0?1.56:j===1?.97:.57)*w/s;
        for(let i=0;i<n;i++){
          const f=i/n,offset=f*i/n,travel=i*s;
          const yy=oy+travel*Math.sin(roll*.47)-w*Math.sin(f*6.4+t*2-j*.62)*(.036+.092*f)*push+w*(j-1)*.041;
          const xx=ox+travel;
          ctx.globalAlpha=(1-f*.79)*.97;
          if(r()>.08+offset*.89){
            pixel(xx,Math.round(yy/s)*s,s,0,false,2);
            pixel(xx,Math.round(yy/s)*s-s,s,j?2:3,false,2);
            if(r()>.51)pixel(xx,Math.round(yy/s)*s-2*s,s,4);
          }
          if(r()>.6)pixel(xx,yy-w*r()*(high?.36:.22),s*(.35+r()*.7),Math.floor(1+r()*4),r()>.88);
        }
      }
      for(let i=0;i<47;i++){
        const f=r(),dx=w*(f*.67-.39);
        const dy=w*(.226-f*(1-f)*.13-(r()-.63)*f*.23);
        pixel(x+co*dx-sn*dy,y+sn*dx+co*dy,s*(.45+r()*.7),Math.floor(1+r()*4),r()>.95);
      }
      ctx.globalAlpha=1;
    }
    function render(time){
      raf=0;
      if(!seen||!sky.isConnected||document.hidden)return;
      if(!W||!H)resize();
      const fixed=reduced.matches,mobile=W/H<.97;
      const p=fixed?0:local;
      const opacity=fixed?1:ease((p+.21)/.28)*(1-ease((p-.92)/.28));
      stage.style.opacity=String(opacity);
      stage.inert=opacity<.13;
      if(!opacity){particles.length=0;stage.hidden=true;return}
      stage.hidden=false;
      const dt=Math.max(1,Math.min(64,time-lastFrame));lastFrame=time;
      if(fixed)hover=tilt=0;
      else hover+=(tilt-hover)*(1-Math.exp(-dt/74));
      const age=fixed?2:clip((time-pop)/910);
      const hop=age<1?Math.sin(age*Math.PI)*Math.exp(-age*1.8):0;
      const run=ease((p-.16)/1.09),lift=ease((p-.13)/.57),drop=ease((p-.64)/.62);
      const first=fixed?0:1-ease((p+.19)/.32);
      const reach=mobile?.70:.77;
      const x=reach-(mobile?.43:.49)*run-.65*ease((p-.78)/.4);
      const y=(mobile?.737:.694)+.16*first-.331*lift+.40*drop;
      const w=Math.min(W*(mobile?.43:.255),H*.405)*(1+.95*lift+.33*drop-.53*first);
      const roll=.138+.27*Math.sin(run*6.5)-.38*drop+hover*.142+hop*.39;
      const yaw=-.23+.61*Math.sin(run*5.3)+hover*.23;
      const pitch=.21+.18*Math.sin(run*6.9)+hop*.21;
      bx=W*x;by=H*y-w*(hop*.235+Math.abs(hover)*.027);turn=roll;size=w;
      boat.style.width=w+'px';
      boat.style.transform='translate3d('+bx+'px,'+by+'px,0) translate(-50%,-50%) rotate('+roll+'rad)';
      const key=yaw.toFixed(3)+':'+pitch.toFixed(3);
      if(key!==lastPaint){paint(yaw,pitch);lastPaint=key}
      ctx.clearRect(0,0,W,H);
      wake(bx,by,turn,size,run,extra||hop>.12||Math.abs(hover)>.28);
      for(let i=particles.length-1;i>=0;i--){
        const a=particles[i],z=(time-a.t)/a.life;
        if(z>=1||fixed){particles.splice(i,1);continue}
        ctx.globalAlpha=1-ease((z-.5)*2);
        pixel(a.x+z*a.dx,a.y+z*a.dy+z*z*137,a.d*(1-z*.48),a.col,a.star);
      }
      ctx.globalAlpha=1;
      if(!fixed&&(particles.length||Math.abs(hover-tilt)>.003||age<1))schedule();
    }
    function schedule(){
      if(seen&&!raf&&!document.hidden)raf=requestAnimationFrame(render);
    }
    function cancel(){
      cancelAnimationFrame(raf);raf=0;particles.length=0;
      pointer=null;hover=tilt=0;pop=-5000;
    }
    const observer=new IntersectionObserver(entries=>{
      seen=entries[entries.length-1].isIntersecting;
      if(seen){resize();schedule()}else cancel();
    });
    observer.observe(sky);
    const box=new ResizeObserver(()=>{if(seen){resize();schedule()}});box.observe(sky);
    function reset(){cancel();schedule()}
    reduced.addEventListener('change',reset,opt);
    document.addEventListener('visibilitychange',reset,opt);
    function respondToPoint(e){
      if(!seen||reduced.matches||!size||stage.hidden||e.target.closest('a,button')&&!boat.contains(e.target))return;
      const rect=stage.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
      const dx=(x-bx)/size,dy=(y-by)/size,dist=Math.hypot(dx,dy);
      tilt=clip(1.22-dist)*Math.max(-1,Math.min(1,dx*2.6));
      if(dist<1.45&&(!pointer||Math.hypot(pointer.x-x,pointer.y-y)>6)){
        splash(x,y,3,dist<.48?.78:.39);pointer={x,y};
      }
      schedule();
    }
    sky.addEventListener('pointerdown',respondToPoint,{...opt,passive:true});
    sky.addEventListener('pointermove',respondToPoint,{...opt,passive:true});
    sky.addEventListener('pointerleave',()=>{tilt=0;pointer=null;schedule()},opt);
    boat.addEventListener('click',()=>{
      if(reduced.matches){extra=!extra;schedule();return}
      pop=performance.now();
      for(const side of [-1,1]){
        const x=size*.25*side,y=size*.21;
        splash(bx+Math.cos(turn)*x-Math.sin(turn)*y,by+Math.sin(turn)*x+Math.cos(turn)*y,41,1.55);
      }
    },opt);
    active={
      move(value){if(value!==local){local=value;schedule()}},
      destroy(){cancel();observer.disconnect();box.disconnect();controller.abort();stage.remove();if(prior)prior.style.display=priorDisplay}
    };
  }
  return {mount,move(local,H){active?.move(local)}};
})();
