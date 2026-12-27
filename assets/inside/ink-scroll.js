// The visitor's mark belongs to the mount, never to the album leaf.
window.inkScroll=(()=>{
 'use strict';
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const limit=x=>Math.max(0,Math.min(1,x));
 const ease=x=>(x=limit(x),x*x*(3-2*x));
 const bitmap=(w,h,content)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+content+'</svg>')+'")';
 const grain=bitmap(155,155,'<filter id="g"><feTurbulence baseFrequency=".61 .24" type="fractalNoise" numOctaves="3" seed="11" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><path fill="#fff" d="M0 0H155V155H0Z" filter="url(#g)"/>');
 const weave=bitmap(72,64,'<g fill="none" stroke="#51351a" stroke-width="1.4" opacity=".72"><path d="M0 32L36 0 72 32 36 64ZM8 32L36 7 64 32 36 57Z"/><path d="M36 16Q47 29 36 32Q25 29 36 16ZM36 48Q47 35 36 32Q25 35 36 48ZM17 32Q32 20 36 32Q32 44 17 32ZM55 32Q40 20 36 32Q40 44 55 32Z"/><path d="M0 21L23 0M49 0L72 21M0 43L23 64M49 64L72 43" stroke="#ffe6ac" stroke-width="2"/><circle r="4" cx="36" cy="32" fill="#f2d494"/></g>');
 const chop=`<svg aria-hidden="true" viewBox="0 0 51 56" xmlns="http://www.w3.org/2000/svg">
   <path fill="#c54126" d="M2 2L17 .5 42 1 48 0 50 9 49 22 50 42 49 54 37 55 18 54 3 55 1 39 2 20 1 11Z"/>
   <g stroke="#f6e1ba" stroke-linejoin="round" stroke-linecap="square" fill="none">
    <path stroke-width="1.2" d="M4 4H47L46 51 5 52ZM26 5V50"/>
    <path stroke-width="2.7" d="M8 9H22M10 15H20V34H10ZM15 15V34M10 25H20M8 39V46H22V39M31 9V27H35V14M34 17H37V32Q37 41 30 46M31 33L35 37M41 9V46M41 23L44 30"/>
   </g><path fill="#d54e29" d="M3 14L7 12V17L2 18M41 38L45 36V40L41 39M20 6H23L21 10M4 43L9 44 4 45Z"/>
  </svg>`;
 const vertex=`attribute vec2 a;varying vec2 uv;
 void main(){uv=a;gl_Position=vec4(2.*a.x-1.,1.-2.*a.y,0.,1.);}`;
 // No geometric displacement. Capillary fronts follow the brush marks of the
 // actual scan. The far slope, trees, roof tiles and mooring have distinct clocks.
 const fragment=`
 precision highp float;
 uniform sampler2D art,grain;
 uniform float phase;
 uniform vec4 spots[7];
 varying vec2 uv;
 vec3 fibres(vec2 q){return texture2D(grain,q/256.).rgb-.5;}
 float oval(vec2 v,vec2 r){return length((uv-v)/r);}
 void main(){
   vec3 original=texture2D(art,uv).rgb;
   vec2 p=uv*vec2(1000.,786.);
   vec3 n1=fibres(p*.017),n2=fibres(p*.051),n3=fibres(p*.14),n4=fibres(p*.45);
   vec3 n=n1*.52+n2*.31+n3*.19+n4*.13;
   vec3 dry=fibres(vec2(p.x*.084,p.y*1.86+n2.x*2.6+17.*n1.y));
   float tooth=n.x+.16*dry.y;
   float grit=fibres(p*1.27).y;
   float pigment=clamp((.805-dot(original,vec3(.25,.59,.16)))*1.67,0.,1.);
   float peak=.032+.245*oval(vec2(.889,.105),vec2(.18,.27));
   float tree=.286+.192*oval(vec2(.818,.565),vec2(.215,.15));
   float ridge=.410+.228*oval(vec2(.529,.11),vec2(.237,.148));
   float pine=.620+.175*oval(vec2(.457,.554),vec2(.116,.221));
   float roof=.728+.151*oval(vec2(.519,.348),vec2(.24,.196));
   float pier=.779+.122*oval(vec2(.616,.831),vec2(.26,.086));
   float gate=.796+.125*oval(vec2(.299,.49),vec2(.208,.182));
   float tower=1.018+.14*oval(vec2(.118,.21),vec2(.153,.2));
   float bank=.915+.118*oval(vec2(.134,.69),vec2(.142,.23));
   float arrive=min(min(min(peak,tree),min(ridge,pine)),min(min(roof,pier),min(gate,min(tower,bank))));
   arrive=min(arrive,.693+.662*(1.-uv.x));
   arrive=max(arrive,.058+1.20*(1.-uv.x)-.071*smoothstep(.73,.9,uv.x));
   float water=0.,tide=0.,spill=0.;
   for(int i=0;i<7;i++){
     vec4 s=spots[i];
     if(s.w==0.)continue;
     vec2 delta=p-s.xy;
     float spread=length(delta*vec2(.9,1.08));
     float radius=171.*(1.-exp(-s.z*2.75));
     float front=radius*(1.+1.01*tooth+.119*grit)-spread;
     float wet=smoothstep(-14.,23.,front)*s.w;
     spill=max(spill,wet);
     water+=wet*(.46+1.22*n.y+.12*dry.x);
     tide+=max(0.,1.-abs(front-3.)/13.)*s.w;
   }
   // Resolve the paper fibres through three layers: damp spreading pigment,
   // broken strokes at the receding edge, then the untouched dry reproduction.
   float level=phase-arrive+.138*tooth+.054*n.z+.023*grit+.069*pigment;
   float exposed=max(spill,smoothstep(-.027,.129,level+dry.y*.091));
   float soft=smoothstep(-.148,.065,level+n.z*.054);
   float wick=soft*(1.-exposed);
   float lip=1.-smoothstep(.0,.029,abs(level+.037));
   vec3 paper=vec3(.838,.793,.706)+(.045*grit+.053*n.y+.033*dry.x+.013*n1.z);
   vec2 f=.0033*vec2(1.,1.27);
   vec3 soak=(texture2D(art,uv+f).rgb+texture2D(art,uv-f).rgb+
              texture2D(art,uv+vec2(f.x,-f.y)).rgb+texture2D(art,uv+vec2(-f.x,f.y)).rgb)*.25;
   vec3 tint=vec3(.117,.121,.103);
   vec3 base=mix(paper,soak,min(.80,soft*.80));
   base=mix(base,tint,clamp((.34+pigment*.49+n.z*.56)*wick+lip*.14,0.,.72));
   vec3 paint=mix(base,original,exposed);
   float pool=clamp(water*(.42+.67*pigment)+.15*tide,0.,.76);
   paint=mix(paint,tint,pool);
   gl_FragColor=vec4(paint,1.);
 }`;
 function painting(gl,img){
   const prog=gl.createProgram();
   function compile(type,code){
     const sh=gl.createShader(type);
     gl.shaderSource(sh,code);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
     gl.attachShader(prog,sh);gl.deleteShader(sh);
   }
   compile(gl.VERTEX_SHADER,vertex);compile(gl.FRAGMENT_SHADER,fragment);
   gl.linkProgram(prog);
   if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
   gl.useProgram(prog);
   const attr=gl.getAttribLocation(prog,'a'),loc=k=>gl.getUniformLocation(prog,k);
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,0,1,1,0,1,1]),gl.STATIC_DRAW);
   gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
   gl.uniform1i(loc('art'),0);
   let seed=187221;
   const tex=new Uint8Array(256*256*4);
   for(let i=0;i<tex.length;i++)tex[i]=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>24;
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,tex);
   gl.uniform1i(loc('grain'),1);
   const ink=loc('phase'),points=loc('spots[0]');
   return (phase,spots)=>{
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    gl.uniform1f(ink,phase);gl.uniform4fv(points,spots);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
   };
 }
 let remove,move;
 function mount(sky){
  remove?.();
  const field=sky?.querySelector('.scene-field'),img=field?.querySelector('.sky-art');
  if(!img)return;
  const roll=document.createElement('div');
  roll.className='ix-roll';roll.setAttribute('aria-hidden','true');
  const ends='<i class="ix-knob"></i><i class="ix-knob"></i>';
  roll.innerHTML=`
    <div class="ix-shadow"></div>
    <div class="ix-stock">
     <div class="ix-mat"></div>
     <div class="ix-title" lang="zh-Hant">虎丘十二景</div>
     <div class="ix-pad">${chop}</div>
     <div class="ix-plate"><canvas></canvas><b></b><b></b><b></b></div>
    </div>
    <div class="ix-dowel ix-right">${ends}</div><div class="ix-dowel">${ends}</div>`;
  sky.style.setProperty('--ix-grain',grain);
  sky.style.setProperty('--ix-weave',weave);
  sky.classList.add('ix-ready');field.append(roll);
  const plate=roll.querySelector('.ix-plate'),paper=img.cloneNode(false),canvas=plate.querySelector('canvas');
  paper.removeAttribute('class');paper.removeAttribute('style');paper.alt='';
  plate.prepend(paper);
  const corners=[...plate.querySelectorAll('b')];
  const stamp=document.createElement('button');
  stamp.className='ix-seal';stamp.hidden=true;stamp.type='button';stamp.setAttribute('aria-pressed','false');
  stamp.innerHTML=chop+'<span>'+t('钤一方印','Leave a seal')+'</span>';
  // An equivalent of brushing across the scroll for keyboard users.
  const touch=document.createElement('button');
  touch.className='ix-touch';touch.hidden=true;touch.type='button';
  touch.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 1Q10 5 7 9C-3 23 27 23 17 9Q14 5 12 1ZM3 18C-7 25 31 25 21 18M8 13Q8 16 11 16"/></svg><span>'+t('点墨晕染','Spread the ink')+'</span>';
  sky.append(touch,stamp);
  touch.onclick=()=>drop(836-385*ease(local),448+93*Math.sin(local*13),1.37);
  stamp.onclick=()=>{
   const on=sky.classList.toggle('has-seal');
   stamp.setAttribute('aria-pressed',String(on));
   stamp.lastElementChild.textContent=on?t('收起印记','Lift the seal'):t('钤一方印','Leave a seal');
   if(on&&!quiet.matches)roll.querySelector('.ix-pad svg').animate([
    {opacity:0,transform:'translateY(-8px) scale(1.4) rotate(7deg)'},
    {opacity:.97,offset:.35,transform:'scale(.91) rotate(-4deg)'},{opacity:1,transform:'rotate(-4deg)'}
   ],{duration:430,easing:'ease-out'});
  };
  const root=document.documentElement;
  let seen=false,frame=0,last=0,local=-1,current=.1,target=.1,gl,draw,failed=false;
  let lastTime=0,lastX=-100,lastY=-100;
  const puddles=[],spots=new Float32Array(28);
  function available(){
   return seen&&local> -1.42&&local<2.71&&!quiet.matches&&!document.hidden&&!root.classList.contains('in-gallery')&&sky.isConnected;
  }
  function fit(){
   const width=Math.min(img.naturalWidth||2300,Math.round(plate.clientWidth*Math.min(2.7,devicePixelRatio*1.45)),1390);
   if(!width||canvas.width===width)return;
   canvas.width=width;canvas.height=Math.round(width*1808/2300);
  }
  function stage(){
   const phone=innerWidth<=760&&innerHeight>515;
   const done=quiet.matches?1:ease((local+.04)/1.15);
   const arrive=ease((local+.48)/.56),dive=Math.sin(Math.PI*done);
   const fold=.013+(.64+.076*(1-arrive))*(1-done);
   let mag=1.09-.09*done+.066*dive;
   let x=55.55+2.75*done,y=50.05-.85*done;
   let angle=-4.55+3.8*done,skew=-1.6+1.3*done;
   if(phone){
    mag=1.49-.49*done+.79*dive;x=24+26*done;y=65-16*done;
    angle=-9.6+8.1*done;skew=1.6*(1-done);
   }
   if(quiet.matches){
    mag=phone?1:.57;x=phone?50:77.4;y=phone?61:50;
   }
   const prop=(key,value,unit='')=>sky.style.setProperty('--ix-'+key,value.toFixed(4)+unit);
   prop('x',x,'%');prop('y',y,'%');prop('mag',mag);
   prop('angle',angle,'deg');prop('skew',skew,'deg');
   prop('fold',100*fold,'%');prop('turn',fold*976,'px');
   const leaving=!quiet.matches&&local>1.60;
   sky.classList.toggle('ix-leaving',leaving);
   stamp.hidden=done<.962||leaving;
   touch.hidden=failed||done>=.962||local<.08;
   target=.08+arrive*.138+Math.pow(limit((local+.012)/1.2),1.38)*1.38;
  }
  function tick(now){
   frame=0;
   if(!available()||failed)return;
   if(!draw){
    try{
     fit();
     gl=canvas.getContext('webgl',{antialias:false,alpha:false,depth:false,powerPreference:'low-power'});
     if(!gl||img.naturalWidth>gl.getParameter(gl.MAX_TEXTURE_SIZE))throw Error('Unsupported surface');
     draw=painting(gl,img);
    }catch{fallback();return}
   }
   const dt=last?Math.min(.1,(now-last)*.001):.024;
   last=now;
   current+=(target-current)*(1-Math.exp(-dt*6.6));
   if(Math.abs(current-target)<.002)current=target;
   while(puddles.length&&now-puddles[0].start>2440)puddles.shift();
   spots.fill(0);
   puddles.forEach(({x,y,start,size},i)=>{
     const age=Math.max(.001,(now-start)*.001);
     spots.set([x,y,age,size*(1-ease((age-.14)/2.3))],i*4);
   });
   draw(current,spots);
   // At rest the high-resolution <img> takes over without the GPU surface.
   canvas.hidden=current>=1.54&&!puddles.length;
   if(current!==target||puddles.length)frame=requestAnimationFrame(tick);
   else last=0;
  }
  function queue(){
   if(!available()||!img.complete||!img.naturalWidth||failed){
    cancelAnimationFrame(frame);frame=last=0;return;
   }
   if(!frame)frame=requestAnimationFrame(tick);
  }
  function fallback(){
   failed=true;touch.hidden=true;canvas.remove();cancelAnimationFrame(frame);
   if(gl&&!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  // Invert the actual affine transform, including the roll's angle and skew.
  // Pointer events stay with the existing controls and native scrolling.
  function bleed(e){
   if(!available()||!draw||failed||e.target.closest('button,input,a'))return;
   const now=performance.now(),press=e.type==='pointerdown';
   if(!press&&(now-lastTime<68||Math.hypot(e.clientX-lastX,e.clientY-lastY)<14))return;
   const [o,a,b]=corners.map(c=>c.getBoundingClientRect());
   const ax=a.left-o.left,ay=a.top-o.top,bx=b.left-o.left,by=b.top-o.top;
   const dx=e.clientX-o.left,dy=e.clientY-o.top,det=ax*by-ay*bx;
   if(!det)return;
   const u=(dx*by-dy*bx)/det,v=(ax*dy-ay*dx)/det;
   if(u<0||u>1||v<0||v>1)return;
   lastTime=now;lastX=e.clientX;lastY=e.clientY;
   drop(u*1000,v*786,press?1.25:.58);
  }
  function drop(x,y,size){
   if(puddles.length>=7)puddles.shift();
   puddles.push({x,y,start:performance.now()-24,size});
   queue();
  }
  function resize(){stage();fit();queue()}
  function preference(){puddles.length=0;resize()}
  const io=new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;queue()});
  const ro=new ResizeObserver(resize);
  const mo=new MutationObserver(queue);
  io.observe(field);ro.observe(plate);mo.observe(root,{attributeFilter:['class']});
  canvas.addEventListener('webglcontextlost',fallback);
  img.addEventListener('load',resize);
  quiet.addEventListener('change',preference);
  document.addEventListener('visibilitychange',queue);
  sky.addEventListener('pointerdown',bleed,{passive:true});
  sky.addEventListener('pointermove',bleed,{passive:true});
  move=(value,H)=>{
   if(!Number.isFinite(value)||H<=0)return;
   local=value;stage();queue();
  };
  remove=()=>{
   io.disconnect();ro.disconnect();mo.disconnect();
   canvas.removeEventListener('webglcontextlost',fallback);
   img.removeEventListener('load',resize);
   quiet.removeEventListener('change',preference);
   document.removeEventListener('visibilitychange',queue);
   sky.removeEventListener('pointerdown',bleed);sky.removeEventListener('pointermove',bleed);
   sky.classList.remove('ix-ready','has-seal','ix-leaving');stamp.remove();touch.remove();
   fallback();roll.remove();move=null;remove=null;
  };
  stage();
 }
 return {mount,move:(local,H)=>move?.(local,H)};
})();
