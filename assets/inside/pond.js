// Only the Impressionism jacket uses this layer. Its real <img> is also the
// unmodified fallback for reduced motion, lost contexts and delayed decoding.
window.pondMotion=(()=>{
 'use strict';
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 // Centres and half-spans measured on a 1000-wide proof of the 1686×1619 scan.
 // Seed, travel. Overlapping lobes with the same seed form one raft of leaves.
 const rafts=[
  [475,76,182,42,3,2],[615,91,216,49,3,2],[58,65,150,68,7,2],
  [712,234,267,53,4,4],[952,248,105,36,4,4],
  [650,379,152,51,9,5],[849,394,225,81,9,5],
  [951,532,176,73,2,5],[49,632,132,119,1,6],[109,688,183,109,1,6],
  [32,797,128,119,1,6],[322,751,184,77,5,5],[465,682,119,35,7,4],
  [562,732,96,56,11,7],[708,725,92,53,6,6],[535,795,74,33,5,6],
  [827,813,176,64,4,7],[479,861,72,34,7,6],[289,831,60,31,8,5]
 ];
 // The coarse vertex grid holds the almost rigid leaves. Fine ripples are
 // evaluated per pixel so a small travelling crest survives a deep zoom.
 const vertex=`
 attribute vec2 pos;
 uniform vec4 crop;
 uniform float time,travel;
 varying vec2 uv;
 varying vec3 raft;
 void lily(vec4 oval,float seed,float span){
   vec2 q=(uv-oval.xy)/oval.zw;
   float weight=1.-smoothstep(.38,1.21,dot(q,q));
   float phase=seed+time*(.41+.065*mod(seed,4.))+travel*2.06;
   vec2 drift=span*vec2(sin(phase)+.23*cos(seed+phase*1.72),.39*cos(phase*1.46));
   raft.xy=mix(raft.xy,drift,weight);
   raft.z=max(raft.z,weight);
 }
 void main(){
   gl_Position=vec4(pos*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
   uv=crop.xy+crop.zw*pos;
   raft=vec3(0.);
   ${rafts.map(([x,y,w,h,s,a])=>'lily(vec4('+[x,y,w,h].map(k=>k+'.').join(',')+'),'+s+'.,'+a+'.);').join('\n')}
 }`;
 const fragment=`
 precision highp float;
 uniform sampler2D pond;
 uniform float time,travel;
 uniform vec2 dim;
 uniform vec4 drops[6];
 varying vec2 uv;
 varying vec3 raft;
 void main(){
   float t=time+travel*2.7;
   float depth=.51+.64*uv.y/dim.y;
   vec2 p=uv*vec2(.031,.118);
   float breeze=sin(p.x*.77-p.y*.31+t*.72);
   float swell=sin(p.y*.61+p.x*.43+breeze-t*.85);
   float riffle=sin(p.y*1.92+sin(p.x*.67+t*.37)*2.1+p.x*.24+t*1.21);
   float glitter=sin(p.x*1.22+p.y*3.9+riffle*1.65-t*1.94);
   float openWater=1.-raft.z;
   vec2 flow=vec2(1.35*swell+.69*riffle,.67*breeze+.57*swell+.32*glitter);
   flow*=depth*openWater;
   float shine=0.,dip=0.;
   // Each wake travels on a flattened plane with a soft front, two trailing
   // crests and a short highlight. Compress the far side of the ellipse.
   for(int i=0;i<6;i++){
     vec4 d=drops[i];
     if(d.w<.001)continue;
     vec2 v=uv-d.xy;
     float slope=.27+.19*d.y/dim.y;
     v.y/=slope;
     float r=length(v);
     float dist=r-d.z;
     if(dist< -80. || dist>26.)continue;
     vec2 dir=v/max(1.,r);
     float off=dist+riffle*1.08+swell*.85+breeze*1.25+glitter*.56;
     float packet=smoothstep(-66.,-10.,off)*(1.-smoothstep(0.,17.,off));
     float wave=sin(off*.334+.0004*off*off);
     float amp=packet*d.w*smoothstep(0.,16.,r);
     float h=amp*wave;
     flow+=dir*vec2(5.35,2.85)*h*(.10+.90*openWater);
     // Broken bands of sky on the facets of the ripple, strongest opposite
     // the light. Keep some of the painter's irregular, short marks.
     float fleck=sin(p.x*3.4+p.y*6.4+glitter*1.17+t*1.25);
     float glint=clamp(.56+.19*dir.x-.18*dir.y+.30*glitter+.26*fleck+.15*swell,.04,1.3);
     float rim=pow(max(0.,wave),6.);
     shine+=amp*(.058*wave+.71*rim*glint*glint);
     dip+=max(-h,0.)*(.14+.07*glint);
   }
   vec2 sampleAt=uv-raft.xy+flow;
   vec3 paint=texture2D(pond,sampleAt/dim).rgb;
   float light=clamp(shine,0.,.78);
   float tint=pow(max(.0,glitter*.46+riffle*.32+swell*.22),8.);
   paint*=1.-clamp(dip,0.,.52)*openWater;
   paint+=((.033*riffle+.028*swell)*paint+.11*tint*vec3(.66,.85,1.))*openWater;
   paint=mix(paint,vec3(.94,.98,.89),light*openWater);
   gl_FragColor=vec4(paint,1.);
 }`;
 function renderer(canvas,img,gl){
  const program=gl.createProgram();
  function compile(type,source){
   const shader=gl.createShader(type);
   gl.shaderSource(shader,source);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER,vertex);compile(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc=k=>gl.getUniformLocation(program,k);
  const t=loc('time'),s=loc('travel'),d=loc('drops[0]'),area=loc('crop');
  gl.uniform2f(loc('dim'),1000,1000*img.naturalHeight/img.naturalWidth);
  const tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  // WebKit may expose dimensions while lazy JPEG pixels are still pending.
  // Stage the decoded pixels once. Leave the original visible on any failure.
  const copy=document.createElement('canvas');
  copy.width=img.naturalWidth;copy.height=img.naturalHeight;
  const ctx=copy.getContext('2d');ctx.drawImage(img,0,0);
  if(!ctx.getImageData(copy.width>>1,copy.height>>1,1,1).data[3])throw Error('Waiting for pixels');
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,copy);
  copy.width=copy.height=0;
  if(gl.getError()!==gl.NO_ERROR)throw Error('Unable to upload pond texture');
  const grid=[],N=82;
  for(let y=0;y<N;y++){
   if(y)grid.push(0,y/N);
   for(let x=0;x<=N;x++)grid.push(x/N,y/N,x/N,(y+1)/N);
   if(y<N-1)grid.push(1,(y+1)/N);
  }
  const buffer=gl.createBuffer(),a=gl.getAttribLocation(program,'pos');
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(grid),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  return (clock,travel,crop,events)=>{
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.uniform1f(t,clock);gl.uniform1f(s,travel);
   gl.uniform4fv(area,crop);gl.uniform4fv(d,events);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,grid.length/2);
  };
 }
 const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
 let dispose,advance,drop;
 function mount(sky){
  dispose?.();advance=null;
  const img=sky?.querySelector('.scene-field img.sky-art');
  if(!img)return;
  const canvas=document.createElement('canvas');
  canvas.className='pond-surface';canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none;transform:scale(var(--sky-scale,1))';
  img.after(canvas);
  const crop=new Float32Array(4),events=new Float32Array(24),drops=[];
  let gl,render,failed=false,seen=false,frame=0,prev=0,clock=0,local=0;
  let lastX=0,lastY=0,lastTap=-5,breeze=0,beat=0,range=-1,first=true;
  const add=(x,y,energy,age=0)=>{
   if(drops.length===6)drops.shift();
   drops.push({x,y,born:clock-age,energy});
  };
  drop=(u,v)=>{
   if(!render||!active())return;
   const r=img.getBoundingClientRect(),box=sky.getBoundingClientRect();
   add(crop[0]+crop[2]*(box.left+u*box.width-r.left)/r.width,crop[1]+crop[3]*(box.top+v*box.height-r.top)/r.height,1.47);
  };
  function splash(e){
   if(!active()||!render||e.target.closest('button,a,input'))return;
   const down=e.type==='pointerdown';
   const distance=Math.hypot(e.clientX-lastX,e.clientY-lastY);
   if(!down&&(clock-lastTap<.21||distance<32))return;
   const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   if(x<0||y<0||x>1||y>1)return;
   // A mouse click can be preceded by a move to the same pixel.
   if(down&&distance<6&&clock-lastTap<.16&&drops[drops.length-1]?.born===lastTap)drops.pop();
   lastTap=clock;lastX=e.clientX;lastY=e.clientY;
   add(crop[0]+crop[2]*x,crop[1]+crop[3]*y,down?1.56:.85);
  }
  function fit(){
   if(!img.naturalWidth)return;
   const w=img.clientWidth,h=img.clientHeight;
   if(!w||!h)return;
   // Recreate object-fit:cover and the picture's actual object-position.
   const [x,y]=getComputedStyle(img).objectPosition.split(' ').map(p=>parseFloat(p)/100);
   const height=1000*img.naturalHeight/img.naturalWidth;
   const scale=Math.max(w/1000,h/height);
   crop.set([(1000-w/scale)*x,(height-h/scale)*y,w/scale,h/scale]);
   canvas.style.transformOrigin=img.style.transformOrigin||'center';
   const ratio=Math.min(devicePixelRatio||1,Math.sqrt(1800000/(w*h)),1.9);
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  const root=document.documentElement;
  const active=()=>!failed&&seen&&local<2.12&&local> -1.42&&!quiet.matches&&!document.hidden&&!root.classList.contains('in-gallery')&&img.isConnected;
  function start(){
   gl=canvas.getContext('webgl',{antialias:false,depth:false,alpha:false,powerPreference:'low-power'});
   if(!gl)throw Error('WebGL unavailable');
   render=renderer(canvas,img,gl);fit();
   add(698,542,1.17,.81);add(372,348,.86,.39);
  }
  function tick(now){
   frame=0;
   if(!active())return;
   if(prev&&now-prev<31){frame=requestAnimationFrame(tick);return}
   const dt=prev?Math.min((now-prev)*.001,.09):.016;
   clock+=dt;prev=now;
   if(!render){
    try{start()}catch{dispose();return}
   }
   if(clock>1.75+beat*2.09){
    const [x,y]=[[519,583],[718,313],[429,443],[654,566],[307,498],[574,324]][beat++%6];
    add(x,y,.96);
   }
   breeze+=(local-breeze)*(1-Math.exp(-5*dt));
   events.fill(0);
   for(let i=0;i<drops.length;i++){
    const o=drops[i],age=clock-o.born;
    const size=age*(103-9*age),energy=o.energy*clamp(age*7)*clamp(1-age/3.17);
    if(energy>0)events.set([o.x,o.y,size,energy],i*4);
   }
   render(clock,breeze,crop,events);
   if(first){canvas.style.display='block';first=false}
   frame=requestAnimationFrame(tick);
  }
  let decoded=false,waiting=false;
  function update(){
   if(active()&&img.complete&&img.naturalWidth&&!decoded&&!waiting){
    waiting=true;
    img.decode().then(()=>{decoded=true;update()}).catch(clear);
   }
   if(active()&&decoded){
    if(!frame)frame=requestAnimationFrame(tick);
   }else{
    cancelAnimationFrame(frame);frame=prev=0;
    if(quiet.matches){canvas.style.display='none';first=true}
   }
  }
  advance=(position,H)=>{
   if(!Number.isFinite(position)||H<=0)return;
   local=position;
   if(active()){
    const band=local<-.07?0:local<.28?1:local<.64?2:local<.95?3:4;
    if(range>=0&&band!==range){
     const [x,y]=[[423,463],[655,523],[511,444],[665,488],[560,328]][band];
     add(x,y,1.24);
    }
    range=band;
   }
   update();
  };
  const io=new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;update()});
  const ro=new ResizeObserver(()=>{if(render)fit();update()});
  const mo=new MutationObserver(update);
  io.observe(img.parentElement);ro.observe(img);mo.observe(root,{attributeFilter:['class']});
  quiet.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
  img.addEventListener('load',update);
  sky.addEventListener('pointerdown',splash,{passive:true});
  sky.addEventListener('pointermove',splash,{passive:true});
  function clear(){
   if(failed)return;
   failed=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();mo.disconnect();
   quiet.removeEventListener('change',update);
   document.removeEventListener('visibilitychange',update);
   img.removeEventListener('load',update);
   sky.removeEventListener('pointerdown',splash);
   sky.removeEventListener('pointermove',splash);
   canvas.removeEventListener('webglcontextlost',clear);
   if(gl&&!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext();
   canvas.remove();dispose=null;advance=null;drop=null;
  }
  canvas.addEventListener('webglcontextlost',clear);
  dispose=clear;
 }
 return {mount,drop:(u,v)=>drop?.(u,v),move:(local,H)=>advance?.(local,H)};
})();
