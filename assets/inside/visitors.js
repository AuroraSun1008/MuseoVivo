// Two tiny digital visitors. All coordinates are local to a cover. A visit
// to the viewer or a change of chapter pauses both the path and its clock.
window.coverVisitors=(()=>{
 'use strict';
 const visitors=new Map(),tau=2*Math.PI;
 const fish=[
   '          rr     yy',
   ' ww      rwwr  yrw',
   ' www    wwwrrrwrrww',
   '  rwyywwrrrwwwwwwrow',
   '   rrwrrrwwwwrrwwrrrw',
   '   rywrrwwryyrrrwyrrw',
   '  ywy ywwwwwrrwwwwow',
   ' yww    yyywwwyyrry',
   ' ww      ywwy   rr',
   '          ry'
 ];
 const pigment={r:'#ff623a',w:'#fff3d8',o:'#1c202c',y:'#fdaf54'};
 function mount(sky,pond){
   visitors.get(pond)?.dispose();
   const screen=document.createElement('canvas'),c=screen.getContext('2d');
   if(!c)return;
   screen.className='pixel-guest';screen.setAttribute('aria-hidden','true');
   sky.querySelector('.hero-letter').before(screen);
   const hint=document.createElement('button');
   hint.type='button';hint.className='make-mark';
   const label=()=>hint.textContent=pond?t('点水唤鱼','Call the koi'):nodes.length?t('清除连线','Clear the stars'):t('点亮星座','Connect the stars');
   const nodes=[],particles=[];
   label();sky.append(hint);
   let w,h,q,now=0,frame=0,prev=0,p=0,z=1,seen=false,target;
   let x=.47,y=.782,angle=-.32;
   const root=document.documentElement;
   const control=new AbortController(),opt={signal:control.signal};
   function size(){
     w=sky.clientWidth;h=sky.clientHeight;
     const d=Math.min(1.6,devicePixelRatio||1,1720/Math.max(w,h));
     screen.width=w*d;screen.height=h*d;c.setTransform(d,0,0,d,0,0);
     q=Math.max(2,Math.min(5,Math.round(.0032*w)));
   }
   function dust(x,y,count){
     for(let i=0;i<count;i++){
       const a=Math.random()*tau,v=Math.random()*105+23;
       particles.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v-22,t:now,life:.38+.63*Math.random()});
     }
     if(particles.length>90)particles.splice(0,particles.length-90);
   }
   function mark(u,v){
     dust(u*w,v*h,20);
     if(pond)target={u,v,t:now};
     else {
       nodes.push({x:(u-.58)/z,y:(v-.41)/z,t:now});
       if(nodes.length>12)nodes.shift();
       label();
     }
   }
   sky.addEventListener('click',e=>{
     if(!seen||motion.matches||e.target.closest('button,a'))return;
     const r=sky.getBoundingClientRect();
     mark((e.clientX-r.left)/w,(e.clientY-r.top)/h);
   },opt);
   hint.addEventListener('click',()=>{
     if(pond){
       const u=x>.57?.3:.75,v=y>.59?.33:.72;
       mark(u,v);window.pondMotion?.drop(u,v);
     }else if(nodes.length){nodes.length=0;label()}
     else for(const [u,v] of [[.34,.25],[.48,.19],[.57,.293],[.7,.23],[.78,.29]])mark(u,v);
   },opt);
   function swim(dt){
     const aim=target&&now-target.t<2.15;
     const u=aim?target.u:.57+.203*Math.sin(.62*now+4*p);
     const v=aim?target.v:.776-.068*Math.sin(1.16*now+5*p)-.35*smooth((p-.1)/.92);
     const dx=(u-x)*w,dy=(v-y)*h,dist=Math.hypot(dx,dy);
     const delta=Math.atan2(dy,dx)-angle;
     if(dist>q*3)angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*6.5));
     const stride=Math.min(w*(aim?.65:.29),Math.max(11,dist*(aim?3.1:1.75)))*dt;
     x+=Math.cos(angle)*stride/w;y+=Math.sin(angle)*stride/h;
     if(dist<q*3&&aim)target=null;
     const k=q*(1+.4*smooth(p));
     c.save();c.translate(x*w,y*h);c.rotate(angle);
     const speed=(aim?13:7)*now;
     for(let i=0;i<21;i++){
       const bend=(1-i/21)**2.7;
       const offset=Math.round(bend*3.3*Math.sin(speed+i*.32));
       for(let j=0;j<fish.length;j++){
         const col=pigment[fish[j][i]];if(!col)continue;
         c.fillStyle=col;c.fillRect((i-11)*k,(j-5+offset)*k,k+.44,k+.44);
       }
     }
     c.restore();
     for(let i=0;i<9;i++){
       const t=(now*.81+i/9)%1;
       c.fillStyle=i%3?'#90e8ec':'#fffbe6';c.globalAlpha=(1-t)*.69;
       c.fillRect(x*w-Math.cos(angle)*k*(12+20*t),y*h-Math.sin(angle)*k*(12+20*t)+k*(Math.cos(i*8+t*4)*2-t*6),k*.78,k*.78);
     }
     c.globalAlpha=1;
   }
   function star(x,y,s){
     c.fillStyle='#ffbd3d';c.fillRect(x-1.5*s,y-1.5*s,3*s,3*s);
     c.fillStyle='#fff18c';c.fillRect(x-.5*s,y-4.5*s,s,9*s);c.fillRect(x-3.5*s,y-.5*s,s*7,s);
     c.fillStyle='white';c.fillRect(x-.5*s,y-1.5*s,s,3*s);c.fillRect(x-1.5*s,y-.5*s,s*3,s);
   }
   function chart(){
     // The user's points track the same zoom and transform origin as the sky.
     c.lineWidth=1.2;c.strokeStyle='#fff2aece';let prev;
     for(const node of nodes){
       const x=w*(.58+node.x*z),y=h*(.41+node.y*z),f=smooth((now-node.t)/.35);
       if(prev){
         c.beginPath();c.moveTo(...prev);c.lineTo(prev[0]+(x-prev[0])*f,prev[1]+(y-prev[1])*f);c.stroke();
       }
       star(x,y,q*(.85+.22*Math.cos(now*3+node.x*19)+.55*(1-f)));prev=[x,y];
     }
     const trail=(now*.093+p*.72+.16)%1;
     if(trail>.68||nodes.length)return;
     const x=w*(.955-trail),y=h*(.115+trail*.57-trail*trail*.18);
     for(let i=1;i<32;i++){
       const d=i*q*1.39,yp=y-.43*d+q*(Math.sin(i*14+now*6)*.13*i);
       c.globalAlpha=(1-i/32)**2;c.fillStyle=i%3?'#fff39d':'#ffb62f';
       c.fillRect(x+d,Math.round(yp/q)*q,q*1.5,q);
     }
     c.globalAlpha=1;star(x,y,q*1.44);
   }
   function active(){
     return seen&&p>-.5&&p<1.78&&sky.isConnected&&!motion.matches&&!document.hidden&&!root.classList.contains('in-gallery');
   }
   function tick(t){
     frame=0;if(!active())return;frame=requestAnimationFrame(tick);
     if(t-prev<29)return;
     const dt=Math.min(.064,(t-prev)/1000);prev=t;now+=dt;
     c.clearRect(0,0,w,h);
     if(pond)swim(dt);else chart();
     for(let i=particles.length-1;i>=0;i--){
       const b=particles[i],age=now-b.t;
       if(age>b.life){particles.splice(i,1);continue}
       c.globalAlpha=1-age/b.life;c.fillStyle=i%2?'#fffdd8':pond?'#a2f4fc':'#ffcd39';
       c.fillRect(b.x+b.dx*age,b.y+b.dy*age+65*age*age,q,q);
     }
     c.globalAlpha=1;
   }
   function update(){
     if(active()){if(!frame)frame=requestAnimationFrame(tick)}
     else{cancelAnimationFrame(frame);frame=prev=0}
   }
   const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;update()});
   const ro=new ResizeObserver(size),mo=new MutationObserver(update);
   size();io.observe(sky);ro.observe(sky);mo.observe(root,{attributeFilter:['class']});
   motion.addEventListener('change',update,opt);document.addEventListener('visibilitychange',update,opt);
   const visitor={move(local,zoom){
     p=local;z=zoom;
     const a=smooth((local+.44)/.41)*(1-smooth((local-1.09)/.57));
     screen.style.opacity=a;hint.style.opacity=a;hint.inert=a<.24;update();
   },dispose(){control.abort();io.disconnect();ro.disconnect();mo.disconnect();cancelAnimationFrame(frame)}};
   visitors.set(pond,visitor);
   return visitor;
 }
 return {mount};
})();
