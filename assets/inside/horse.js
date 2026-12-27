// A separate leather puppet and theatre, inspired by the Tang horse.
window.horseTheatre=(()=>{
 'use strict';
 const tau=Math.PI*2,mod=n=>n-Math.floor(n);
 let clip;
 // Pose keys are absolute angles from vertical for upper leg, lower leg and hoof.
 const fore=[[1.18,.82,.55],[.88,.65,.30],[.55,.39,.11],[.18,.10,-.04],[-.30,-.32,-.19],[-.62,-.91,-.81],[-.39,-1.36,-1.6],[.14,-1.67,-1.86],[.72,-1.69,-1.21],[1.13,-1.3,-1.17],[1.34,-.41,-1.15],[1.29,.57,.29]];
   const hind=[[-.82,-1.3,-.86],[-.49,-1.23,-.68],[.11,-1.16,.18],[.65,-.94,.82],[.97,-.53,1.08],[1.21,.05,.86],[1.29,.44,1.06],[.97,.03,.54],[.62,-.27,.2],[.32,-.59,-.18],[-.11,-.85,-.27],[-.52,-1.01,-.61]];
 // Each joint is pinned at the brass stud in its own piece. The opposite pin
 // supplies both the unstretched length and rest angle of the next bone.
 const parts=[
   [[78,622,180,384,189,652,131,963],[335,640,115,360,393,673,393,963],[488,776,180,225,620,807]],
   [[741,620,220,392,854,656,882,966],[1043,636,113,366,1099,675,1099,963],[1214,775,191,228,1350,808]]
 ];
 function puppet(c,hide,f){
   const bob=24*Math.sin(tau*f-.42)-17*Math.cos(2*tau*f);
   c.save();
   c.translate(1230,686+bob);
   c.rotate(.034*Math.sin(tau*f+.53));
   c.translate(-768,-660);
   const rods=[];
   function leg(rear,far){
     const step=mod(f+(far?.135:0))*12,i=Math.floor(step),keys=rear?hind:fore;
     let x=(rear?1083:393)+(far?13:0),y=rear?581:575;
     for(const [j,[l,t,w,h,ax,ay,bx=ax,by=ay]] of parts[+rear].entries()){
       const a=keys[i][j]+(keys[(i+1)%12][j]-keys[i][j])*(step-i);
       c.save();c.translate(x,y);c.rotate(a-Math.atan2(ax-bx,by-ay));
       c.drawImage(hide,l,t,w,h,l-ax,t-ay,w,h);
       c.restore();
       if(j===1&&!far)rods.push([x,y,rear?1470:68]);
       const len=Math.hypot(bx-ax,by-ay);
       x-=len*Math.sin(a);y+=len*Math.cos(a);
     }
   }
   leg(true,true);leg(false,true);
   c.globalCompositeOperation='source-atop';c.fillStyle='#2c09059e';
   c.fillRect(-220,-100,2048,1800);c.globalCompositeOperation='source-over';
   leg(true,false);leg(false,false);
   c.drawImage(hide,0,0,1536,620,0,0,1536,620);
   // A fixed support at the saddle and two thinner, articulated bamboo rods.
   // Their ends move on slower arcs beneath the sill of the stage.
   c.globalCompositeOperation='destination-over';
   rods.push([783,432,841]);
   for(const [j,[x,y,target]] of rods.entries()){
     c.beginPath();c.moveTo(x,y);c.lineTo(target+96*Math.sin(f*tau+j),2160);
     c.strokeStyle=j===2?'#290d06dc':'#3e1a0bc4';c.lineWidth=j===2?11:6;c.stroke();
     c.strokeStyle='#ebac6845';c.lineWidth=1.4;c.stroke();
   }
   c.restore();
 }
 function proscenium(w,h,dpr,photo){
   const base=document.createElement('canvas');
   base.width=Math.round(w*dpr);base.height=Math.round(h*dpr);
   const c=base.getContext('2d');c.scale(dpr,dpr);
   const mobile=w<=760||h<=455;
   const margin=mobile?0:Math.max(w*.12,128);
   const sw=w-margin,sh=Math.min(h*(mobile?.81:.91),sw*.91);
   const sx=margin,sy=(h*(mobile?.88:.947)-sh)/2;
   // A dark spill outside the footlights, with the silk kept clear for the rig.
   const light=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,h*.6);
   light.addColorStop(0,'#3d180b');light.addColorStop(.68,'#1d0804');light.addColorStop(1,'#100605');
   c.fillStyle=light;c.fillRect(0,0,w,h);
   c.drawImage(photo,sx,sy,sw,sh);
   const side=c.createLinearGradient(sx,0,sx+sw*.128,0);
   side.addColorStop(0,'#110503');side.addColorStop(1,'#11050300');
   c.fillStyle=side;c.fillRect(sx,sy,sw*.128,sh);
   for(const edge of [0,1]){
     const y=sy+edge*sh,dir=edge?-1:1;
     const g=c.createLinearGradient(0,y,0,y+dir*sh*.11);
     g.addColorStop(0,'#100605');g.addColorStop(1,'#10060500');
     c.fillStyle=g;c.fillRect(sx,y,sw,dir*sh*.11);
   }
   // Silk starts below the tassels and ends at the front lip of the stage.
   return {base,x:sx+sw*.122,y:sy+sh*.194,width:sw*.752,height:sh*.624};
 }
 function mount(sky){
   clip?.dispose();
   const theatre=document.createElement('div'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
   if(!ctx)return;
   theatre.className='horse-stage';theatre.setAttribute('aria-hidden','true');theatre.append(canvas);
   sky.querySelector('.scene-field').append(theatre);
   const play=document.createElement('div'),area=document.createElement('div');
   area.className='horse-frames';area.title=t('左右拖动，逐帧看马的步态','Drag sideways to study the stride');
   play.className='material-ui horse-control';
   const title=t('皮影习作','Shadow play');
   play.innerHTML=`<div class="caption"><em>${title}</em><small>${t('左右拖动看步态','Drag sideways to study the stride')}</small><small class="focus-hint">${t('上下拖动调虚实','Drag up or down to shift focus')}</small></div>
    <div class="horse-dial"><input type="range" min="0" max="23" value="0" aria-label="${t('步态帧','Stride frame')}"><output>01</output></div><button type="button"></button>`;
   play.inert=area.inert=true;
   sky.append(area,play);
   const button=play.querySelector('button'),input=play.querySelector('input'),out=play.querySelector('output');
   let running=false,base=0,gait=0,travel=0,grab,local=-5,w,h,bg,frame=0,time=0;
   const stop=new AbortController(),opt={signal:stop.signal};
   const rig=document.createElement('canvas'),rc=rig.getContext('2d');
   const photo=new Image(),hide=new Image();
   let space=0;
   photo.onload=hide.onload=schedule;
   photo.onerror=hide.onerror=()=>{theatre.hidden=true;play.remove();area.remove();running=false};
   const canRun=()=>local>.07&&local<2.12&&!document.hidden&&sky.isConnected&&!motion.matches&&!document.documentElement.classList.contains('in-gallery');
   function schedule(){
     if(canRun()&&!frame)frame=requestAnimationFrame(paint);
   }
   function toggle(value){
     running=value;
     const label=running?t('暂停','Pause'):t('让它跑起来','Gallop');
     button.innerHTML=`<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="${running?'M4 3h4v14H4zM12 3h4v14h-4z':'M4 2l14 8L4 18Z'}"/></svg>${label}`;
     schedule()
   }
   function resize(){
     w=sky.clientWidth;h=sky.clientHeight;if(!w||!h)return;
     const dpr=Math.min(devicePixelRatio||1,2,2048/Math.max(w,h));
     canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
     ctx.setTransform(dpr,0,0,dpr,0,0);bg=null;
     const k=Math.min(1,canvas.width/2050,canvas.height/1660);
     rig.width=Math.ceil(2460*k);rig.height=Math.ceil(1760*k);rc.setTransform(rig.width/2460,0,0,rig.height/1760,0,0);
     move(local)
   }
   function paint(now){
     frame=0;if(!canRun()||!w)return;
     if(running){
       if(time&&now-time<27){schedule();return}
       base+=Math.min(52,now-time)*.00091;gait=base+travel;schedule();
     }
     time=now;
     const pose=Math.floor(mod(gait)*24);
     input.value=String(pose);out.textContent=String(pose+1).padStart(2,'0');
     if(!photo.complete||!hide.complete||!photo.naturalWidth||!hide.naturalWidth)return;
     if(!bg)bg=proscenium(w,h,canvas.width/w,photo);
     const {x,y,width:W,height:H}=bg;
     ctx.drawImage(bg.base,0,0,w,h);
     const f=pose/24,reach=.5+.5*Math.sin(f*tau-.3),lift=clamp(.18*reach+space);
     const scale=Math.min(W/2580,H/1560)*(1+lift*.068);
     const rw=2460*scale,rh=1760*scale;
     const left=x+(W-rw)*.5+W*(.051*(1-smooth((local-.24)/.6))+.013*Math.sin(tau*f));
     const top=y+H*.49-700*scale;
     rc.clearRect(0,0,2460,1760);
     puppet(rc,hide,f);
     ctx.save();
     ctx.beginPath();ctx.rect(x,y,W,H);ctx.clip();
     // A moving point lamp behind the translucent leather. All silhouettes
     // are clipped at the bottom edge, so the apron stays in front of the rods.
     const lamp=ctx.createRadialGradient(x+W*(.47+.04*reach),y+H*.46,0,x+W*.5,y+H*.5,W*.62);
     lamp.addColorStop(0,'#fff4ac49');lamp.addColorStop(.52,'#ffd67306');lamp.addColorStop(1,'#77250439');
     ctx.fillStyle=lamp;ctx.fillRect(x,y,W,H);
     const dpr=canvas.width/w,soft=dpr*(.35+lift*2.2);
     ctx.globalCompositeOperation='multiply';
     ctx.filter=`brightness(.12) blur(${soft*2+1.4}px)`;
     ctx.globalAlpha=.27-lift*.1;
     ctx.drawImage(rig,left+W*(.004+.018*lift),top+H*(.005+.027*lift),rw,rh);
     ctx.filter=`brightness(.71) saturate(1.32) blur(${soft}px)`;
     ctx.globalAlpha=.965-lift*.065;
     ctx.drawImage(rig,left,top,rw,rh);
     ctx.restore();
     theatre.classList.add('lit');
   }
   function move(v){
     local=v;
     if(local>-1.56&&local<2.12&&!motion.matches&&!photo.src){
       photo.src='assets/inside/scenes/stage.webp';
       hide.src='assets/inside/scenes/leather.webp';
     }
     const reveal=motion.matches?0:smooth((local-.145)/.57);
     const radius=Math.hypot(.77*w,.59*h)*reveal;
     theatre.style.setProperty('--hx',(w/h>1?63:50)+'%');
     theatre.style.setProperty('--iris',radius.toFixed(2)+'px');
     const ui=smooth((local-.56)/.20)*(1-smooth((local-1.25)/.27));
     play.style.opacity=String(ui);play.inert=area.inert=motion.matches||ui<.1;
     travel=clamp((local-.15)/1.42)*2.35;
     gait=base+travel;schedule()
   }
   toggle(false);
   button.addEventListener('click',()=>toggle(!running));
   input.addEventListener('input',()=>{
     toggle(false);gait=+input.value/24+.00001;base=gait-travel;schedule()
   });
   area.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0)return;
     area.setPointerCapture(e.pointerId);grab={id:e.pointerId,x:e.clientX,y:e.clientY,space,base,moved:false,running};toggle(false)
   });
   area.addEventListener('pointermove',e=>{
     if(e.pointerId!==grab?.id)return;
     const dx=e.clientX-grab.x;
     const dy=e.clientY-grab.y;
     if(Math.hypot(dx,dy)<4&&!grab.moved)return;
     space=clamp(grab.space-dy/Math.min(200,.32*h));
     grab.moved=true;base=grab.base+dx/Math.min(w*.75,488);gait=base+travel;schedule()
   });
   area.addEventListener('pointerup',e=>{if(grab?.id===e.pointerId&&!grab.moved)toggle(!grab.running)});
   area.addEventListener('lostpointercapture',()=>grab=null);
   const observer=new ResizeObserver(resize),state=new MutationObserver(schedule);
   observer.observe(sky);state.observe(document.documentElement,{attributeFilter:['class']});
   document.addEventListener('visibilitychange',schedule,opt);
   clip={move,dispose(){photo.onload=hide.onload=photo.onerror=hide.onerror=null;cancelAnimationFrame(frame);observer.disconnect();state.disconnect();stop.abort()}};
   resize();
 }
 return {mount,move:p=>clip?.move(p)};
})();
