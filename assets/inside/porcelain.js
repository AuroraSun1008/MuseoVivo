// A scroll study of the decoration on CMA 1962.154. All coordinates below
// belong to the museum photograph. The full-size viewer still uses that file.
window.porcelainMotion=(()=>{
  'use strict';
  const X=396,Y=336,W=1500,H=1640,S=4,N=W/S,M=H/S;
  const reduce=window.galleryMotion;
  const ease=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
  const ramp=(v,a,b)=>ease((v-a)/(b-a));
  let current,atlas;

  // Trace the jar itself, including the two projecting lion heads. Keep the
  // real silhouette, handles, rim and foot throughout the firing sequence.
  const silhouette=`
      M829 379 C831 369 1060 354 1150 355 C1287 355 1442 360 1450 374
      L1451 449 Q1452 459 1428 479 C1408 513 1402 553 1410 575
      Q1437 587 1436 602 L1437 624 Q1534 739 1655 819
      C1690 812 1700 787 1745 798 Q1770 802 1780 810 Q1817 807 1815 822
      Q1856 816 1848 855 Q1881 884 1862 902 Q1883 935 1838 959
      Q1815 982 1795 997 L1793 1016
      C1817 1108 1795 1190 1760 1300 C1730 1401 1672 1500 1631 1580
      C1582 1674 1514 1775 1506 1864
      C1482 1979 863 1985 805 1870
      C786 1790 718 1677 647 1540 C608 1465 567 1370 543 1300
      C505 1200 476 1123 508 1012
      Q500 997 464 988 Q419 973 429 939 Q415 902 441 886
      Q432 869 447 863 Q440 830 486 840 Q489 815 524 824
      Q574 796 641 829 Q769 736 848 637 L849 607
      Q843 596 874 578 Q885 505 835 462 Z`;

  // A real image, independent of both the 2D upload canvas and the GL surface.
  // WebKit can reclaim either drawing buffer after visiting another gallery.
  function printOf(image){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox',`${X} ${Y} ${W} ${H}`);
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('kiln-photo');
    svg.innerHTML=`<defs><clipPath id="kiln-silhouette"><path d="${silhouette}"/></clipPath></defs>
      <image width="2300" height="2166" clip-path="url(#kiln-silhouette)" preserveAspectRatio="none"/>`;
    svg.querySelector('image').setAttribute('href',image.currentSrc||image.src);
    return svg;
  }

  function vessel(image,canvas){
    const photo=document.createElement('canvas');
    photo.width=canvas.width;photo.height=canvas.height;
    const ctx=photo.getContext('2d');
    if(!ctx)return null;
    ctx.scale(photo.width/W,photo.height/H);
    ctx.translate(-X,-Y);
    ctx.clip(new Path2D(silhouette));
    ctx.drawImage(image,0,0,2300,2166);
    return photo;
  }

  // A discovery time for every patch of glaze. Timing travels along each
  // vine by arc length. Petals open from their own centres and stagger by angle.
  function growth(){
    const field=new Float32Array(N*M).fill(1);
    function stamp(x,y,rx,ry,time,span,petals=0,offset=0){
      const l=Math.max(0,Math.floor((x-rx-X)/S)),r=Math.min(N,Math.ceil((x+rx-X)/S));
      const t=Math.max(0,Math.floor((y-ry-Y)/S)),b=Math.min(M,Math.ceil((y+ry-Y)/S));
      for(let j=t;j<b;j++)for(let i=l;i<r;i++){
        const u=(X+(i+.5)*S-x)/rx,v=(Y+(j+.5)*S-y)/ry,d2=u*u+v*v;
        if(d2>1)continue;
        const d=Math.sqrt(d2),a=petals?Math.atan2(v,u)+offset:0;
        const edge=petals?1-.16*Math.cos(petals*a+d*2.3)+.13*Math.sin(a*3):1;
        const ix=j*N+i;
        field[ix]=Math.min(field[ix],time+span*d*edge);
      }
    }
    function vine(start,end,radius,coords){
      const lengths=[0];
      for(let k=2;k<coords.length;k+=2)
        lengths.push(lengths.at(-1)+Math.hypot(coords[k]-coords[k-2],coords[k+1]-coords[k-1]));
      const rate=(end-start)/lengths.at(-1);
      for(let k=1;k<lengths.length;k++){
        const i=k*2,a=coords[i-2],b=coords[i-1],dist=lengths[k]-lengths[k-1],count=Math.ceil(dist/8);
        for(let j=0;j<=count;j++){
          const f=j/count;
          stamp(a+(coords[i]-a)*f,b+(coords[i+1]-b)*f,radius,radius,start+(lengths[k-1]+f*dist)*rate,.082);
        }
      }
    }
    function both(start,end,r,coords){
      vine(start,end,r,coords);
      vine(start+.017,end+.014,r,coords.map((v,i)=>i%2?v:2280-v));
    }
    function blossom(x,y,r,h,t,n=8,span=.112){
      stamp(x,y,r,h,t,span,n,x*.078);
    }

    // Peony scroll, starting at the fork just left of the main flower.
    vine(.015,.132,86,[801,1602,813,1520,815,1433,873,1380,958,1352,1086,1339,1220,1348,1334,1368,1415,1425]);
    vine(.025,.155,87,[802,1606,748,1614,646,1588,598,1492,575,1397,615,1316,704,1358,771,1434,810,1511]);
    vine(.036,.105,76,[801,1603,868,1594,938,1617,1016,1652,1080,1655]);
    vine(.075,.143,71,[1434,1418,1415,1527,1362,1625,1268,1655,1166,1647,1110,1562]);
    vine(.125,.206,86,[1421,1425,1466,1529,1552,1590,1648,1554,1742,1367,1665,1320,1594,1375]);
    blossom(1117,1539,263,197,.124,10,.158);
    blossom(668,1472,107,186,.118,9);
    blossom(1665,1467,116,190,.189,9);
    for(const [i,x] of [700,849,954,1320,1495,1604].entries())
      blossom(x,1373,77,76,.045+i*.023,5,.081);

    // Petal lappets and running spiral around the foot.
    both(.184,.29,59,[1140,1714,930,1699,791,1674,691,1632]);
    for(const [i,x] of [1145,948,1331,819,1467].entries()){
      const d=Math.abs(x-1145);
      vine(.229+i*.019,.308+i*.016,112,[x,1747-d*.16,x,1942-d*.12]);
    }

    // Three scalloped reserves, curls first, then the birds and flowers.
    both(.292,.469,68,[1140,1290,1104,1257,1029,1235,1010,1180,966,1197,915,1167,931,1103,883,1076,881,1006,926,957,985,936,1027,978,1045,932,985,915,866,906,774,901,715,912,703,959,766,943]);
    both(.339,.478,68,[604,1244,611,1207,657,1186,695,1172,727,1122,706,1098,757,1084,810,1026,790,961,760,952]);
    both(.395,.482,69,[607,1225,552,1170,543,1104,529,1041,578,946,624,888]);
    both(.355,.487,69,[1147,1251,1046,1183,991,1088,947,1024,1031,992,1136,950]);
    blossom(1165,1115,182,142,.448,11,.10);
    for(const [i,x] of [1030,1264,950,1344,608,1630,700,1697].entries())
      blossom(x,i<2?1125:i<4?1026:i%2?1060:1079,i<4?99:153,149,.394+i*.013,7);
    blossom(524,903,149,127,.46,6);
    blossom(1758,898,155,124,.507,6);

    // Lotus stems at the shoulder and their curling leaves.
    vine(.525,.714,61,[678,819,770,761,875,711,969,766,1014,802,1110,826,1204,790,1289,795,1327,747,1336,685,1418,656,1597,806]);
    vine(.566,.705,58,[824,841,951,837,991,800,964,766,1045,736,1105,680,1217,680,1315,713]);
    vine(.59,.731,48,[1008,845,1130,853,1271,836,1440,846,1410,775,1546,827]);
    for(const [i,x] of [867,1197,1446].entries())blossom(x,766,112,87,.581+i*.041,10,.104);
    for(const x of [805,927,1042,1140,1274,1360,1501])
      blossom(x,685,90,71,.614+(x-805)*.000099,5,.087);

    // Wave band, then individual spirals of the fret at the lip.
    both(.692,.794,61,[1140,635,1003,636,888,620,826,605]);
    vine(.735,.843,82,[873,563,924,514,1011,561,1094,541,1140,524,1195,566,1310,522,1417,536]);
    for(const [i,x] of [839,857,889,927,979,1040,1102,1167,1242,1304,1356,1392,1422,1445].entries()){
      const w=16+17*Math.cos((x-1142)*.005);
      vine(.794+i*.0075,.861+i*.0075,21,[x,433,x+w*.52,434,x+w*.4,421,x-w*.49,421,x-w*.55,449,x+w*.87,449,x+w*.79,407,x-w,407,x-w,458]);
    }

    const bytes=new Uint8Array(N*M*4);
    // Measured radius of the silhouette, used for the glaze and reflected light.
    const outline=[[336,307],[459,306],[495,273],[570,264],[606,296],[633,296],
      [820,508],[922,609],[1031,646],[1100,655],[1245,628],[1450,555],[1630,463],
      [1780,390],[1870,352],[1976,345]];
    let segment=1,seed=233;
    for(let j=0;j<M;j++){
      const y=Y+(j+.5)*S;
      while(y>outline[segment][0])segment++;
      const a=outline[segment-1],b=outline[segment];
      const radius=a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);
      for(let i=0;i<N;i++){
        const x=X+(i+.5)*S,ix=j*N+i;
        const side=Math.max(-1,Math.min(1,(x-1144)/radius));
        const h=y+side*side*Math.max(0,y-578)*.06;
        const drift=.036*Math.cos(x*.016+y*.021)+.019*Math.sin(y*.048-x*.036);
        const fill=h>1690?.41:h>1320?.32:h>1290?.287:h>897?.618:h>856?.608:h>650?.791:h>490?.893:.958;
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        bytes[ix*4]=Math.min(248,Math.round(Math.min(field[ix],fill+drift)*255));
        bytes[ix*4+1]=Math.round(127.5+side*127.5);
        bytes[ix*4+2]=seed>>>24;
        bytes[ix*4+3]=255;
      }
    }
    // Let ink wick a little past the end of each stroke, so a curl can
    // continue softly into neighbouring details without a rectangular edge.
    for(let j=4*N;j<bytes.length;j+=4)
      bytes[j]=Math.min(bytes[j],bytes[j-4]+3,bytes[j-4*N]+3);
    for(let j=bytes.length-4*N-4;j>=0;j-=4)
      bytes[j]=Math.min(bytes[j],bytes[j+4]+3,bytes[j+4*N]+3);
    return bytes;
  }

  const vertex=`
    attribute vec2 point;
    varying vec2 uv;
    void main(){
      gl_Position=vec4(point,0.,1.);
      uv=vec2(.5+.5*point.x,.5-.5*point.y);
    }`;
  const fragment=`
    precision highp float;
    varying vec2 uv;
    uniform sampler2D art,marks;
    uniform float progress,beam,flash;
    uniform vec3 drops[4];
    float bell(float x){return exp(-x*x);}
    void main(){
      vec4 photo=texture2D(art,uv);
      if(photo.a<.005){gl_FragColor=vec4(0.);return;}
      vec2 p=uv*vec2(1500.,1640.)+vec2(396.,336.);
      vec3 data=texture2D(marks,uv).rgb;
      float nx=data.g*2.-1.;
      float y=p.y+nx*nx*max(0.,p.y-578.)*.06;
      float front=sqrt(max(0.,1.-nx*nx));
      float rough=data.b-.5;
      // Rounded shoulder, neck mouldings, foot and softbox reflections.
      float light=.63+.37*front-.057*nx-.09*smoothstep(1050.,1700.,y)
        -.12*bell((y-516.)/56.)-.094*bell((y-482.)/15.)
        +.1*bell((y-608.)/15.)-.075*bell((y-628.)/9.)
        +.051*bell((y-663.)/52.)+.039*bell((y-878.)/14.)
        -.083*bell((y-1734.)/135.)-.11*bell((y-1954.)/20.);
      float shine=.076*bell((nx-.045)/.22)+.095*bell((nx+.74)/.064)+.065*bell((nx-.8)/.11);
      vec3 white=vec3(.938,.94,.886)*light+vec3(.77,.9,1.)*shine+rough*.012;
      float ear=smoothstep(470.,524.,abs(p.x-1142.))*(1.-smoothstep(828.,1080.,p.y));
      float value=dot(photo.rgb,vec3(.27,.59,.14));
      white*=mix(1.,.43+value*1.1,ear);
      float preserve=max(1.-smoothstep(391.,405.,p.y),smoothstep(1937.,1951.,y));
      white=mix(white,photo.rgb,preserve);
      // The blue does not drift. Every revealed motif uses the corresponding
      // pixel in the museum photograph, including wear, reflections and cracks.
      float delay=data.r+rough*.011;
      float wet=progress-delay;
      float glint=0.;
      for(int j=0;j<4;j++){
        vec3 d=drops[j];
        if(d.z>0.){
          vec2 q=uv-d.xy;
          float dist=length(q)*(1.+.079*cos(9.*atan(q.y,q.x)+length(q)*22.));
          float pool=.23*(1.-exp(-d.z*2.7));
          wet=max(wet,pool-dist-abs(data.r-.42)*.06);
          glint+=bell((pool-dist)*56.)*exp(-d.z*1.8);
        }
      }
      float scatter=smoothstep(-.014,.036,wet);
      float ink=smoothstep(.004,.064,photo.b-photo.r+max(.0,.30-value)*.4);
      // Separate the pigment from the unpainted ground. The glaze cools
      // smoothly, while only the blue paint follows the botanical paths.
      float kiln=.78*(1.-uv.y)+.046;
      float fired=smoothstep(kiln,kiln+.186,progress);
      vec3 paint=mix(white,photo.rgb,mix(fired,scatter,ink));
      paint+=vec3(-.043,.052,.13)*ink*bell((wet-.013)*53.);
      float streak=bell((nx-beam)/.115)*(.25+.75*bell((y-955.)/410.));
      paint+=vec3(.93,.94,1.)*(glint*.23+flash*streak*.21);
      gl_FragColor=vec4(progress>1.02&&flash<.005?photo.rgb:paint,photo.a);
    }`;

  function glaze(canvas,photo){
    const gl=canvas.getContext('webgl',{alpha:true,preserveDrawingBuffer:true,antialias:false,premultipliedAlpha:false,depth:false,powerPreference:'low-power'});
    if(!gl)return;
    const program=gl.createProgram();
    function add(type,src){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    add(gl.VERTEX_SHADER,vertex);add(gl.FRAGMENT_SHADER,fragment);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'point'),u=k=>gl.getUniformLocation(program,k);
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    function sample(unit,name,...data){
      const target=gl.TEXTURE_2D;
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(target,gl.createTexture());
      gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(target,0,gl.RGBA,...data);
      gl.uniform1i(u(name),unit);
    }
    sample(0,'art',gl.RGBA,gl.UNSIGNED_BYTE,photo);
    sample(1,'marks',N,M,0,gl.RGBA,gl.UNSIGNED_BYTE,atlas??=growth());
    const progress=u('progress'),beam=u('beam'),flash=u('flash'),drops=u('drops[0]');
    return {
      draw(value,x,light,spots){
        gl.uniform1f(progress,value);gl.uniform1f(beam,x);gl.uniform1f(flash,light);
        gl.uniform3fv(drops,spots);
        gl.drawArrays(gl.TRIANGLES,0,3);
      },
      destroy(){gl.getExtension('WEBGL_lose_context')?.loseContext()}
    };
  }

  function mount(sky){
    current?.destroy();
    current=null;
    const image=sky?.querySelector('.scene-field > img.sky-art');
    if(!image)return;
    const field=image.parentElement;
    const stage=document.createElement('div');
    const button=document.createElement('button');
    const hint=document.createElement('button');
    const layer=document.createElement('canvas');
    // Match the upload texture to the smaller phone framebuffer.
    const ratio=innerWidth<=760?.7:1;
    layer.width=W*ratio;layer.height=H*ratio;
    stage.className='kiln-stage';
    button.className='kiln-jar';
    hint.className='kiln-hint';
    button.type=hint.type='button';
    button.setAttribute('aria-label',t('在釉面点染青花','Paint a detail on the glaze'));
    hint.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">'+
      Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+' 16 16)" d="M16 14Q10 7 16 2Q22 7 16 14Z"/>').join('')+
      '</g><circle cx="16" cy="16" r="2.3" fill="currentColor"/></svg><span>'+t('点染青花','Tap to add blue')+'</span>';
    layer.setAttribute('aria-hidden','true');
    const controller=new AbortController(),options={signal:controller.signal};
    let active=false,dead=false,renderer,initialized=false,failed=false,frame=0,last=0;
    let goal=-2,at=-2,aim=0,light=0,place=0,force=true;
    const pools=new Float32Array(12);
    function visible(){
      return active&&goal<2.79&&goal>-1.55&&!document.hidden&&sky.isConnected&&!dead&&
        !document.documentElement.classList.contains('in-gallery');
    }
    function request(){
      if(visible()&&!frame&&image.complete&&image.naturalWidth)frame=requestAnimationFrame(paint);
    }
    function prepare(){
      if(!stage.isConnected){
        stage.append(printOf(image),layer,button);field.append(stage,hint);
        sky.classList.add('kiln');
      }
      if(!renderer&&!reduce.matches&&!failed){
        let texture;
        try{
          texture=vessel(image,layer);
          if(texture)renderer=glaze(layer,texture);
        }catch{renderer=null}
        finally{if(texture)texture.width=texture.height=0}
        failed=!renderer;
      }
      const still=reduce.matches||!renderer;
      layer.hidden=still;
      button.disabled=still;
      sky.classList.toggle('kiln-still',still);
    }
    function paint(now){
      frame=0;
      if(!visible())return;
      if(!initialized){prepare();initialized=true}
      const dt=last?Math.min(.065,(now-last)/1000):0;
      last=now;
      if(reduce.matches)at=0;
      else if(force)at=goal;
      else at+=Math.sign(goal-at)*Math.min(Math.abs(goal-at)*(1-Math.exp(-dt*12)),dt*2.15);
      if(Math.abs(goal-at)<.001)at=goal;
      force=false;
      const centre=ramp(at,.12,.61);
      const close=ramp(at,.15,.62)*(1-ramp(at,.82,1.31));
      const offset=close*(ramp(at,.51,.94)*3-.8);
      const set=(name,value)=>sky.style.setProperty('--jar-'+name,value.toFixed(4));
      set('centre',centre);set('close',close);set('offset',offset);
      sky.classList.toggle('jar-near',centre>.18);
      if(!renderer||reduce.matches){
        if(!reduce.matches&&Math.abs(at-goal)>.0001)request();
        else last=0;
        return;
      }
      const progress=Math.min(1.06,Math.max(-.04,(at-.057)/1.187));
      let busy=false;
      for(let i=2;i<pools.length;i+=3){
        if(pools[i]>0&&pools[i]<3.1){pools[i]+=dt;busy=true}
      }
      if(progress<=-.017&&goal<at-.01)pools.fill(0);
      const sheen=ramp(at,1.08,1.2)*(1-ramp(at,1.3,1.42));
      const beam=-1.2+2.4*ramp(at,1.08,1.42);
      light*=Math.exp(-dt*3.75);
      const flash=Math.max(light,sheen*.75);
      layer.hidden=progress>1.02&&flash<.005&&!busy;
      if(!layer.hidden)renderer.draw(progress,light>sheen?aim:beam,flash,pools);
      hint.hidden=at<-.18||at>1.19;
      if(busy||light>.004||Math.abs(at-goal)>.0001)request();
      else last=0;
    }
    function move(value){
      if(value===goal)return;
      const prior=goal;
      goal=value;
      if(Math.abs(goal-prior)>.85||prior<-.75||goal>2.8||goal<-.85||prior>2.8){
        pools.fill(0);force=true;
      }
      request();
    }
    function drop(x,y){
      const i=(place++%4)*3;
      pools[i]=x;pools[i+1]=y;pools[i+2]=.01;
      aim=(x-.5)*2;light=1;
      request();
    }
    const flowers=[[.48,.73],[.53,.26],[.53,.47],[.8,.43],[.2,.44],[.55,.115]];
    function detail(){drop(...flowers[place%flowers.length])}
    hint.addEventListener('click',detail,options);
    button.addEventListener('click',event=>{
      if(!event.detail)return detail();
      const r=button.getBoundingClientRect();
      drop((event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height);
    },options);
    function respondToPoint(event){
      if(!renderer||reduce.matches)return;
      const r=button.getBoundingClientRect();
      aim=(event.clientX-r.left)/r.width*2-1;
      light=Math.max(.31,light);request();
    }
    button.addEventListener('pointerdown',respondToPoint,options);
    button.addEventListener('pointermove',respondToPoint,options);
    layer.addEventListener('webglcontextlost',e=>{
      e.preventDefault();layer.hidden=true;renderer=null;failed=true;initialized=false;request();
    },options);
    layer.addEventListener('webglcontextrestored',()=>{
      initialized=false;failed=false;force=true;request();
    },options);
    const view=new IntersectionObserver(entries=>{
      active=entries.at(-1).isIntersecting;
      if(active){
        const top=sky.parentElement.getBoundingClientRect().top;
        goal=-top/innerHeight;force=true;request();
      }else{last=0;light=0}
    },{rootMargin:'220px 0px'});
    view.observe(field);
    const viewer=new MutationObserver(()=>{if(!initialized||last||Math.abs(at-goal)>.001)request()});
    viewer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    image.addEventListener('load',request,options);
    document.addEventListener('visibilitychange',request,options);
    reduce.addEventListener('change',()=>{initialized=false;force=true;pools.fill(0);request()},options);
    current={move,destroy(){
      dead=true;
      controller.abort();view.disconnect();viewer.disconnect();cancelAnimationFrame(frame);
      renderer?.destroy();stage.remove();hint.remove();
      sky.classList.remove('kiln','kiln-still','jar-near');
      for(const key of ['centre','close','offset'])sky.style.removeProperty('--jar-'+key);
    }};
  }
  return {mount,move(local,height){if(height>0)current?.move(local)}};
})();
