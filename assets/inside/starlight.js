// Motion study for the Modern art cover. Coordinates refer to the 1920 × 1520
// reproduction. Only moving paint is composited over the original <img>.
window.starMotion=(()=>{
  'use strict';
  const W=1920,H=1520,step=4,cols=W/step,rows=H/step;
  const reduce=window.galleryMotion;
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  let map,instance;

  // The two curls, the return current under them, and the wind above the hills.
  // Each point is [x,y,half-width] in painting coordinates. Kernels overlap
  // along the tangent so adjacent strands can turn at different rates.
  function makeField(){
    const n=cols*rows,dx=new Float32Array(n),dy=new Float32Array(n),weight=new Float32Array(n);
    const result=new Uint8Array(n*4);
    function stroke(speed,path){
      for(let j=1;j<path.length;j++){
        const [ax,ay,aw]=path[j-1],[bx,by,bw]=path[j];
        const length=Math.hypot(bx-ax,by-ay),count=Math.ceil(length/15);
        const vx=speed*(bx-ax)/length,vy=speed*(by-ay)/length;
        for(let k=0;k<count;k++){
          const t=(k+.5)/count,cx=ax+(bx-ax)*t,cy=ay+(by-ay)*t,r=aw+(bw-aw)*t;
          const endX=Math.min(cols,(cx+r)/step),endY=Math.min(rows,(cy+r)/step);
          for(let y=Math.max(0,Math.floor((cy-r)/step));y<endY;y++){
            const b=((y+.5)*step-cy)/r;
            for(let x=Math.max(0,Math.floor((cx-r)/step));x<endX;x++){
              const a=((x+.5)*step-cx)/r,f=1-a*a-b*b;
              if(f<=0)continue;
              const w=f*f*length/(count*r),i=y*cols+x;
              dx[i]+=w*vx;dy[i]+=w*vy;weight[i]+=w;
            }
          }
        }
      }
    }
    stroke(.53,[[10,112,92],[236,167,92],[513,128,84],[777,175,88],[966,120,109],[1135,2,96]]);
    stroke(.67,[[12,239,131],[161,344,143],[295,390,144],[467,348,120],[652,231,102],[852,180,80]]);
    stroke(1.06,[[14,209,112],[91,344,143],[200,431,155],[348,464,160],[465,441,151],[634,335,145],[760,285,138],[897,287,140],[1028,329,142],[1114,424,135],[1116,508,128],[1066,555,103],[1004,557,79],[972,525,58],[978,488,43]]);
    stroke(.71,[[40,455,143],[198,553,144],[355,571,128],[534,507,130],[669,417,70],[739,382,60]]);
    stroke(.87,[[1112,216,98],[1209,306,110],[1256,439,106],[1233,550,92],[1147,613,84],[1056,640,78],[958,605,84],[905,546,68],[869,453,57]]);
    stroke(1,[[873,445,51],[809,487,91],[791,556,136],[824,644,138],[914,710,130],[1029,732,142],[1141,692,115],[1259,617,99],[1358,617,95],[1418,668,91],[1423,735,94],[1373,790,83],[1298,786,67],[1262,752,58],[1268,709,47],[1307,690,42]]);
    stroke(.64,[[496,817,95],[593,689,109],[704,560,70],[713,671,89],[817,757,97],[918,812,123],[1077,823,100],[1191,760,90]]);
    stroke(.76,[[1518,4,198],[1415,130,157],[1456,281,112],[1512,436,135],[1641,531,122],[1810,542,102],[1914,513,79]]);
    stroke(.59,[[1286,415,76],[1389,492,93],[1480,547,117],[1520,652,96],[1486,755,75]]);
    stroke(.85,[[534,1004,87],[741,960,108],[955,925,116],[1144,882,121],[1325,868,98],[1491,821,98],[1654,721,120],[1804,641,108],[1912,611,91]]);
    stroke(.52,[[17,553,84],[95,609,88],[245,621,96],[395,596,89],[536,551,96]]);

    // Anchored eyes of the two vortices, a stationary crescent with a moving
    // halo, and stars whose centres brighten independently of their rings.
    const orbits=[
      [981,509,111,.95,0],[1309,724,111,.87,0],[1735,271,306,-.93,1],
      [205,68,121,.71,1],[445,53,63,-.48,1],[662,61,97,.63,1],
      [789,100,61,-.5,1],[1172,132,133,.75,1],[452,266,91,-.68,1],
      [1357,355,111,-.69,1],[626,496,74,.58,1],[681,807,163,.89,1],
      [256,725,87,-.59,1],[86,686,59,.42,1]
    ];
    // Cypress silhouettes and lower skyline are held still, including the
    // church spire. Coordinates interpolate the irregular edges at each row.
    const tree=[[0,372,372],[75,361,385],[143,341,404],[300,333,393],[406,338,414],
      [460,335,443],[502,275,443],[607,270,444],[685,279,470],[824,262,490],[878,262,530],[1008,237,622],[1130,212,755],[1520,0,960]];
    let section=1;
    for(let y=0;y<rows;y++){
      const py=(y+.5)*step;
      if(py>1120)break;
      while(py>tree[section][0])section++;
      const a=tree[section-1],b=tree[section],t=(py-a[0])/(b[0]-a[0]);
      const left=a[1]+(b[1]-a[1])*t,right=a[2]+(b[2]-a[2])*t;
      for(let x=0;x<cols;x++){
        const px=(x+.5)*step,i=y*cols+x,den=Math.max(.53,weight[i]);
        let vx=dx[i]/den,vy=dy[i]/den,glow=0,phase=0;
        for(let j=0;j<orbits.length;j++){
          const [cx,cy,r,s,star]=orbits[j],u=px-cx,v=py-cy,d2=u*u+v*v;
          if(d2>=r*r)continue;
          const d=Math.sqrt(d2),f=d/r,k=ease((1-f)/.36);
          const ring=j===2?ease((f-.38)/.22):ease(f/.55);
          const spin=k*s*ring/Math.max(1,d);
          vx=vx*(1-k)-v*spin;vy=vy*(1-k)+u*spin;
          glow=star*ease(1-f);phase=j*.178%1;
        }
        let mask=ease(Math.min(px-18,W-20-px,py-4)/46);
        if(py>50)mask*=ease(Math.max(left-px,px-right)/31);
        if(py>921)mask*=ease(Math.max(Math.abs(px-1086)-11,966-py)/46);
        const j=i*4;
        result[j]=Math.round(128+vx*mask*116);
        result[j+1]=Math.round(128+vy*mask*116);
        result[j+2]=Math.round(glow*mask*255);
        result[j+3]=Math.round(phase*255);
      }
    }
    // Neutral velocity below the horizon, including the village.
    for(let j=1120/step*cols*4;j<result.length;j+=4)result[j]=result[j+1]=128;
    return result;
  }

  const vertex=`
    attribute vec2 position;
    varying vec2 uv;
    void main(){
      gl_Position=vec4(position,0.,1.);
      uv=vec2(.5+.5*position.x,.5-.5*position.y);
    }`;
  const fragment=`
    precision highp float;
    varying vec2 uv;
    uniform sampler2D art,flow;
    uniform float clock;
    uniform vec3 touch;
    const vec2 size=vec2(1920.,1520.);
    vec2 velocity(vec2 q){return (texture2D(flow,q).rg*255.-128.)/116.;}
    // Midpoint integration follows the bend of a brushstroke.
    vec3 advect(float phase,vec2 v,float distance){
      vec2 offset=(phase-.5)*distance/size;
      return texture2D(art,uv-offset*velocity(uv-v*offset*.5)).rgb;
    }
    void main(){
      vec4 field=texture2D(flow,uv);
      vec2 v=(field.rg*255.-128.)/116.;
      float speed=length(v);
      float alpha=max(smoothstep(.035,.42,speed),field.b);
      if(alpha<.004){gl_FragColor=vec4(0.);return;}
      vec2 delta=(uv-touch.xy)*size;
      float stir=touch.z*exp(-dot(delta,delta)/28200.);
      float wave=sin(uv.y*19.+uv.x*7.)*.09+sin(uv.x*16.-uv.y*8.)*.08;
      float p=fract(clock*.56+wave+.14*stir);
      float q=fract(p+.5);
      float distance=78.+12.*sin(clock*.83+wave*15.)+stir*18.;
      float w=smoothstep(.04,.48,abs(p-.5));
      vec3 paint=mix(advect(p,v,distance),advect(q,v,distance),w);
      float gleam=sin(clock*2.36+field.a*6.283+field.b*2.);
      paint+=field.b*(.053+.084*gleam)*vec3(1.,.89,.54);
      gl_FragColor=vec4(paint,alpha);
    }`;

  function renderer(canvas,img){
    const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,depth:false,antialias:false,powerPreference:'low-power'});
    if(!gl)return;
    const program=gl.createProgram();
    function attach(type,code){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER,vertex);attach(gl.FRAGMENT_SHADER,fragment);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'position');
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    function texture(unit,name,...args){
      const target=gl.TEXTURE_2D;
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(target,gl.createTexture());
      gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(target,0,gl.RGBA,...args);
      gl.uniform1i(gl.getUniformLocation(program,name),unit);
    }
    texture(0,'art',gl.RGBA,gl.UNSIGNED_BYTE,img);
    if(gl.getError()!==gl.NO_ERROR)throw Error('Unable to upload sky texture');
    texture(1,'flow',cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,map??=makeField());
    // Portrait screens show only a narrow slice of the reproduction.
    // No fragment work is needed on the cropped sides or below the hills.
    gl.enable(gl.SCISSOR_TEST);
    const timer=gl.getUniformLocation(program,'clock'),touch=gl.getUniformLocation(program,'touch');
    return {
      crop(px,py){
        const w=img.clientWidth,h=img.clientHeight,scale=Math.max(w/W,h/H);
        if(!scale)return;
        const left=Math.max(0,Math.floor((W-w/scale)*px)-4);
        const top=Math.max(0,Math.floor((H-h/scale)*py)-4);
        const right=Math.min(W,Math.ceil(left+w/scale)+8);
        const bottom=Math.min(1120,Math.ceil(top+h/scale)+8);
        gl.scissor(left,H-bottom,right-left,Math.max(0,bottom-top));
      },
      draw(time,x,y,strength){
        gl.uniform1f(timer,time);gl.uniform3f(touch,x,y,strength);
        gl.drawArrays(gl.TRIANGLES,0,3);
      },
      destroy(){gl.getExtension('WEBGL_lose_context')?.loseContext()}
    };
  }

  function mount(sky){
    instance?.destroy();
    instance=null;
    const img=sky?.querySelector('.scene-field > img.sky-art');
    if(!img)return;
    const canvas=document.createElement('canvas');
    canvas.className='star-current';
    canvas.setAttribute('aria-hidden','true');
    canvas.width=W;canvas.height=H;
    canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover;transform:scale(var(--sky-scale,1));opacity:0;transition:opacity .5s ease';
    let ready=false,visible=false,disposed=false,engine,raf=0,prev=0,time=0,local=-9,boost=0;
    let x=-1,y=-1,strength=0,px=.5,py=.37;
    const control=new AbortController(),opts={passive:true,signal:control.signal};
    function align(){
      const position=getComputedStyle(img).objectPosition;
      canvas.style.objectPosition=position;
      const ratios=position.split(/\s+/).map(s=>parseFloat(s)/100);
      if(ratios.length===2&&ratios.every(Number.isFinite))[px,py]=ratios;
      canvas.style.transformOrigin=img.style.transformOrigin || '58% 41%';
      engine?.crop(px,py);
    }
    function canDraw(){
      return visible && ready && !disposed && !reduce.matches && !document.hidden &&
        sky.isConnected && local>-1.15 && local<2.06 && !document.documentElement.classList.contains('in-gallery');
    }
    function tick(now){
      raf=0;
      if(!canDraw()){prev=0;return}
      if(!engine){
        try {engine=renderer(canvas,img)}catch{engine=null}
        if(!engine){ready=false;return}
        align();
        img.after(canvas);
      }
      raf=requestAnimationFrame(tick);
      if(prev && now-prev<29)return;
      const dt=prev?Math.min(.075,(now-prev)/1000):0;
      prev=now;
      time+=dt*(1+boost);
      boost*=Math.exp(-dt*2.7);
      strength*=Math.exp(-dt*2);
      engine.draw(time,x,y,strength);
      if(canvas.style.opacity!=='1')canvas.style.opacity='1';
    }
    function resume(){
      if(canDraw()&&!raf)raf=requestAnimationFrame(tick);
      if(reduce.matches)canvas.style.opacity='0';
    }
    function move(next){
      if(Math.abs(local-next)<.45)boost=Math.min(2.45,boost+Math.abs(next-local)*6);
      local=next;resume();
    }
    const observer=new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      if(visible)local=-sky.parentElement.getBoundingClientRect().top/innerHeight;
      resume();
    });
    observer.observe(img.parentElement);
    const resize=new ResizeObserver(align);
    resize.observe(img);
    async function loaded(){
      if(disposed||!img.naturalWidth)return;
      try {await img.decode()}catch{return}
      if(disposed)return;
      ready=true;resume();
    }
    if(img.complete)loaded();else img.addEventListener('load',loaded,opts);
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();ready=false;canvas.style.opacity='0';
    },opts);
    canvas.addEventListener('webglcontextrestored',()=>{engine=null;loaded()},opts);
    function respondToPoint(e){
      if(!engine||!canDraw())return;
      const r=canvas.getBoundingClientRect(),scale=Math.max(r.width/W,r.height/H);
      x=(e.clientX-r.left-(r.width-W*scale)*px)/(W*scale);
      y=(e.clientY-r.top-(r.height-H*scale)*py)/(H*scale);
      strength=Math.min(1,strength+(e.pointerType==='touch'?.8:.16));
    }
    sky.addEventListener('pointerdown',respondToPoint,opts);
    sky.addEventListener('pointermove',respondToPoint,opts);
    document.addEventListener('visibilitychange',resume,opts);
    reduce.addEventListener('change',resume,opts);
    const active=new MutationObserver(resume);
    active.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    instance={move,destroy(){
      disposed=true;control.abort();observer.disconnect();active.disconnect();resize.disconnect();
      cancelAnimationFrame(raf);canvas.remove();engine?.destroy();
    }};
  }
  return {mount,move(local,H){if(H>0)instance?.move(local)}};
})();
