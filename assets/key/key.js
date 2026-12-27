// A small self-contained 3D key. Render the actual geometry into a depth buffer,
// so the same ornament works in a local file or without hardware acceleration.
document.querySelectorAll('#keyCanvas').forEach(canvas => {
  'use strict';
  const button = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const surface = document.createElement('canvas'), paint = surface.getContext('2d');
  const halo = document.createElement('canvas'), glow = halo.getContext('2d');
  const {cos, sin, PI, hypot, min, max, round, floor, ceil, pow} = Math;
  const TAU=PI*2, clamp = t => min(1,max(0,t));
  const vertices = [], faces = [];

  // Parametric surfaces. Each vertex includes a smooth outward normal.
  function grid(rows, steps, point) {
    for (let i=0; i<=rows; i++) for (let j=0; j<=steps; j++) {
      const n = vertices.length/6;
      vertices.push(...point(i,j/steps));
      if (i && j) faces.push(n-steps-2,n-1,n, n-steps-2,n,n-steps-1);
    }
  }
  function turn(x,y,z,profile,steps=18) {
    grid(profile.length-1,steps,(i,u)=>{
      const [h,r] = profile[i], a = profile[max(0,i-1)], b = profile[min(profile.length-1,i+1)];
      const angle=u*TAU, c=cos(angle), s=sin(angle);
      const slope=Math.atan2(a[1]-b[1],b[0]-a[0]);
      return [x+r*c,y+h,z+r*s,c*cos(slope),sin(slope),s*cos(slope)];
    });
  }
  function bead(x,y,z,r,stretch=1) {
    turn(x,y,z,Array.from({length:9},(_,i)=>[-r*cos(i*PI/8)*stretch,r*sin(i*PI/8)]),12);
  }
  // Sweep a circular moulding along a cubic spline.
  function scroll(path, mirror=1, z=0) {
    const q=[];
    for (let i=0;i<path.length-1;i++) {
      const a=path[max(0,i-1)], b=path[i], c=path[i+1], d=path[min(path.length-1,i+2)];
      const count=ceil(hypot(c[0]-b[0],c[1]-b[1])/3)+1;
      for(let j=0;j<count;j++){
        const t=j/count;
        q.push(b.map((v,k)=>v+0.5*t*((c[k]-a[k])+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k])))));
      }
    }
    q.push(path[path.length-1]);
    grid(q.length-1,10,(i,u)=>{
      const [x,y,r]=q[i], a=q[max(0,i-1)], b=q[min(i+1,q.length-1)];
      const f=Math.atan2(b[0]-a[0],a[1]-b[1]), nx=cos(f)*cos(u*TAU), ny=sin(f)*cos(u*TAU), nz=sin(u*TAU);
      return [mirror*(x+r*nx),y+r*ny,z+r*nz,mirror*nx,ny,nz];
    });
  }
  // A carved quatrefoil bow, with openwork between the paired scrolls.
  for(const sign of [-1,1]) {
    scroll([[0,-75,2.6],[7,-72,2.6],[10,-66,2.2],[19,-63,2.5],[26,-57,3.4],
      [27,-49,3.3],[24,-43,2.5],[18,-40,2.1],[13,-42,1.8],[13,-46,1.7],[16,-47,1.2]],sign);
    scroll([[0,-21,3],[7,-26,2.4],[16,-29,2.3],[21,-34,2.6],[22,-42,2.1],
      [22,-49,1.5],[20,-53,1.25],[18,-54,0.8]],sign);
    scroll([[17,-63,1.4],[12,-59,1.5],[8,-52,1.5],[4,-50,1.7],[0,-50,2]],sign);
    scroll([[0,-35,2],[3,-40,1.3],[7,-40,1.4],[10,-36,1.45],[7,-33,1.4],[6,-35,1]],sign);
    scroll([[0,-45,1.7],[3,-46,1.6],[6,-43,1.5],[8,-40,1.1]],sign);
    bead(sign*16,-47,0,2.5);
    bead(sign*10,-65,0,3.1);
    bead(sign*17,-29,0,2.5);
    bead(sign*29,-53,0,2.4);
    bead(0,-50,sign*3.5,3.5,1.22);
    for(let i=0;i<4;i++) bead(sign*(4.6+i*3.2),-27.3-i*1.5,0,1.4);
  }
  turn(0,0,0,[[-81,0],[-78,3.6],[-76,3.8],[-74,2.6],[-72,2],[-69,0.8],[-66,1.6],
    [-64,3.3],[-62,2.6],[-61,1.2],[-57,1.1],[-54,4.4],[-51,6.1],[-48,5.6],
    [-45,3],[-42,1.7],[-34,1.3],[-31,2.8],[-29,2.4],[-26,4.2],[-23,5.8],
    [-21,5.8],[-20,3.7],[-19,3.7],[-18,6.8],[-16,6.8],[-15,4.2],
    [-13,4],[-9,5.7],[-7,5.6],[-4,3.3],[-3,5.1],[-1,5.1],[0,3.3],[2,3.2],
    [32,3],[35,3.2],[36,4.7],[38,4.7],[39,3.3],[41,3.2],[42,5.7],[44,5.7],
    [45,3.6],[47,3.4],[71,3.4],[73,4.5],[75,4.5],[76,3],[78,3.3],[81,0]],24);
  // Raised longitudinal fluting around the barrel.
  for(let i=0;i<8;i++) {
    const a=i*TAU/8;
    turn(3*cos(a),0,3*sin(a),[[2,0],[4,.48],[32,.44],[34,0]],6);
  }
  // A rounded bevel follows the outline of the bit, including its notches.
  function block(x,y,w,h,d){
    const rx=w/2, ry=h/2, rz=d/2;
    for(const [axis,a,b] of [[0,1,2],[1,2,0],[2,0,1]]) for(const s of [-1,1]){
      const r=[rx,ry,rz],steps=[-1,-.72,.72,1];
      grid(3,3,(i,u)=>{
        const pt=[0,0,0], N=[0,0,0];
        pt[axis]=s*r[axis];
        N[axis]=s;
        for(const [k,v] of [[a,steps[i]],[b,steps[round(u*3)]]]){
          pt[k]=Math.sign(v)*(r[k]-(Math.abs(v)<1?1.15:0));
          N[k]=Math.abs(v)===1?v:0;
        }
        const l=hypot(...N);
        return [x+pt[0]-N[0]*.33,y+pt[1]-N[1]*.33,pt[2]-N[2]*.33,...N.map(v=>v/l)];
      });
    }
  }
  block(-7,60,11.5,13,5.5);
  block(-9.5,52,19,7,6);
  block(-9.5,68,19,7,6);
  block(-19.5,50,5,10,6.5);
  block(-19.5,70,5,10,6.5);
  block(-15,60,8,4.3,5);
  bead(-8.5,60,0,4.3);
  const mesh=new Float32Array(vertices), tris=new Uint16Array(faces), screen=new Float32Array(mesh.length);

  // Gold studio reflections, looked up by view-space normal. Bright and
  // dark bands make the turned collars and the edge of the key readable.
  const metal=new Uint32Array(256*256);
  for(let j=0;j<256;j++) for(let i=0;i<256;i++){
    const x=(i-128)/127,y=(j-128)/127,z=Math.sqrt(max(0,1-x*x-y*y));
    const p=x*.9-y*.43, l=-.48*x-.65*y+.58*z;
    const soft=.31+.51*max(0,l)+.18*sin(9*p+2*y);
    const ridge=pow(max(0,1-Math.abs(p+.26)),15)*.95+pow(max(0,1-Math.abs(p-.68)),19);
    const high=pow(max(0,l),20)+.56*pow(1-z,3)+ridge;
    const shade=clamp(soft+high-.22*pow(max(0,1-Math.abs(p-.24)),7));
    const r=round(min(255,68+260*shade+high*100));
    const g=round(min(255,27+205*shade+high*110));
    const b=round(min(255,6+100*shade+high*196));
    metal[(j<<8)|i]=(255<<24)|(b<<16)|(g<<8)|r;
  }
  let W=0,H=0,scale,buffer,pixels,depth;
  function resize() {
    const w=canvas.clientWidth || 150, h=canvas.clientHeight || 180;
    const factor=min(440/max(w,h),max(2,devicePixelRatio||1));
    W=canvas.width=surface.width=max(1,round(w*factor));
    H=canvas.height=surface.height=max(1,round(h*factor));
    halo.width=round(W/3)||1; halo.height=round(H/3)||1;
    buffer=paint.createImageData(W,H); pixels=new Uint32Array(buffer.data.buffer);
    depth=new Float32Array(W*H);
    scale=min(H/182,W/137);
  }
  function triangle(a,b,c){
    const ax=screen[a], ay=screen[a+1], bx=screen[b], by=screen[b+1], cx=screen[c], cy=screen[c+1];
    const u=bx-ax,v=by-ay,w=cx-ax,h=cy-ay, det=u*h-v*w;
    if(Math.abs(det)<.0001)return;
    const left=max(0,ceil(min(ax,bx,cx))),right=min(W-1,floor(max(ax,bx,cx)));
    const top=max(0,ceil(min(ay,by,cy))),bottom=min(H-1,floor(max(ay,by,cy)));
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      const k=((x-ax)*h-(y-ay)*w)/det,t=((y-ay)*u-(x-ax)*v)/det,f=1-k-t;
      if(k<-.0001||t<-.0001||f<-.0001)continue;
      const n=y*W+x, z=f*screen[a+2]+k*screen[b+2]+t*screen[c+2];
      if(z<=depth[n])continue;
      depth[n]=z;
      const nx=round(128+f*screen[a+3]+k*screen[b+3]+t*screen[c+3]);
      const ny=round(128+f*screen[a+4]+k*screen[b+4]+t*screen[c+4]);
      pixels[n]=metal[(ny<<8)|nx];
    }
  }
  function draw(angle,light,time,flash){
    pixels.fill(0);depth.fill(-Infinity);
    const ca=cos(angle),sa=sin(angle), tilt=PI/6,ct=cos(tilt),st=sin(tilt);
    const lum=tilt-.38*light-.13*sin(time*.74), cl=cos(lum),sl=sin(lum);
    for(let i=0;i<mesh.length;i+=6){
      const x=mesh[i]*ca+mesh[i+2]*sa, y=mesh[i+1];
      const nx=mesh[i+3]*ca+mesh[i+5]*sa, ny=mesh[i+4];
      screen[i]=W/2+scale*(ct*x-st*y);
      screen[i+1]=H/2+scale*(st*x+ct*y);
      screen[i+2]=mesh[i+2]*ca-mesh[i]*sa;
      screen[i+3]=127*(cl*nx-sl*ny);
      screen[i+4]=127*(sl*nx+cl*ny);
    }
    for(let i=0;i<tris.length;i+=3)triangle(tris[i]*6,tris[i+1]*6,tris[i+2]*6);
    paint.putImageData(buffer,0,0);
    glow.clearRect(0,0,halo.width,halo.height);
    glow.drawImage(surface,0,0,halo.width,halo.height);
    ctx.clearRect(0,0,W,H);
    ctx.save();
    ctx.filter='blur('+scale*(4+light*2)+'px)';
    ctx.globalAlpha=.66+light*.28;
    ctx.drawImage(halo,0,0,W,H);
    ctx.restore();
    ctx.drawImage(surface,0,0);
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=.13+.19*light+flash*.22;
    ctx.drawImage(halo,0,0,W,H);
    ctx.restore();
    // Glints follow three fixed points on the rotating model.
    for(const [x,y,delay] of [[-10,-65,0],[0,-17,2.3],[-19,69,4.2]]){
      const pulse=pow(max(0,cos(time*1.8+delay)),22);
      const r=(.8+light*.8+flash)*pulse;
      if(r<.035) continue;
      ctx.save();
      ctx.translate(W/2+scale*(ct*x*ca-st*y),H/2+scale*(st*x*ca+ct*y));
      ctx.scale(scale*r,scale*r);ctx.rotate(.2);
      const g=ctx.createRadialGradient(0,0,0,0,0,15);
      g.addColorStop(0,'#ffffff');g.addColorStop(.25,'#ffdc8fac');g.addColorStop(1,'#fff0a000');
      ctx.fillStyle=g;ctx.fillRect(-15,-15,30,30);
      ctx.fillStyle='#fffef3';ctx.beginPath();
      ctx.moveTo(0,-13);for(let i=0;i<4;i++){ctx.quadraticCurveTo(.65,-.65,13,0);ctx.rotate(PI/2)}
      ctx.fill();ctx.restore();
    }
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true,over=false,focused=false,light=0,clock=0,spin=0,last=0,frame=0;
  function wake(){
    if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=0;
    if(!visible||document.hidden)return;
    const still=reduced.matches;
    if(!still&&now-last<31){wake();return;}
    const dt=min(.065,(now-last)/1000);
    last=now;
    const target=over||focused?1:0;
    if(still){light=target;spin=0;}
    else {clock+=dt;light+=(target-light)*min(1,dt*9);spin=max(0,spin-dt/.95);}
    const progress=clamp(Number(window.keyProgress)||0);
    const angle=still ? .2 : .18+clock*.58+progress*TAU-TAU*spin*spin*(3-2*spin);
    draw(angle,light,still?1:clock,sin(PI*spin));
    if(!still)wake();
  }
  button.addEventListener('pointerenter',()=>{over=true;wake()});
  button.addEventListener('pointerleave',()=>{over=false;wake()});
  button.addEventListener('focus',()=>{focused=true;wake()});
  button.addEventListener('blur',()=>{focused=false;wake()});
  button.addEventListener('click',()=>{spin=1;wake()});
  reduced.addEventListener('change',wake);
  document.addEventListener('visibilitychange',wake);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;wake();
  }).observe(canvas);
  if('ResizeObserver' in window)new ResizeObserver(()=>{resize();wake()}).observe(canvas);
  else window.addEventListener('resize',()=>{resize();wake()});
  resize();wake();
});
