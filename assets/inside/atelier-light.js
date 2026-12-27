// A photographic lighting study for the sculpture cover only. All coordinates
// below belong to the 1546 × 2300 Cleveland Museum photograph of The Thinker.
// The display shader shades a stationary cutout, never the viewer's image.
window.atelierLight=(()=>{
 'use strict';
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
 const smooth=x=>{const p=clamp(x);return p*p*(3-2*p)};
 const make=(name,cls)=>{const el=document.createElement(name);el.className=cls;return el};
 function canvas(w,h){
   const el=document.createElement('canvas');el.width=w;el.height=h;return el;
 }
 const silhouette='M700 398L702 369 711 332Q727 260 765 245Q770 240 797 237Q856 219 937 245Q1000 262 1015 345Q1054 409 1044 462L1090 477 1142 508Q1165 534 1168 565L1175 674C1177 731 1138 740 1162 823L1168 856 1167 891 1177 1017 1177 1116 1143 1154Q1129 1194 1058 1247Q1067 1284 1046 1324L1049 1446Q1085 1438 1082 1509L1088 1544 1103 1580Q1106 1642 1087 1678L1103 1744 1104 1812 1120 1852 1137 1861 1125 1879 1150 1944 1170 1989 1186 2055 1208 2087 1220 2118 1237 2125 1238 2148Q1087 2217 600 2220Q546 2221 444 2202L355 2196 350 2125 373 2007 392 1900 399 1798 392 1780 399 1766C349 1660 322 1621 318 1572L303 1441Q299 1388 280 1343Q275 1309 329 1237L370 1207 407 1136 421 1088 446 1046 471 956 462 896Q440 874 438 788L427 699Q424 638 454 602L487 559Q525 487 585 484L661 452 690 435 688 400Q689 394 700 398Z M1005 959Q1004 1029 968 1090L963 1110 969 1117Q991 1082 1018 1048L1021 1008Z';
 function crop(img){
   const el=canvas(1024,2048),c=el.getContext('2d');
   c.translate(-252,-192);
   const outline=new Path2D(silhouette);
   c.save();c.clip(outline,'evenodd');c.drawImage(img,0,0,1546,2300);c.restore();
   // Trim the few photographic edge pixels that include the old pale wall.
   c.globalCompositeOperation='destination-out';c.lineWidth=5;c.stroke(outline);
   return el;
 }

 // Broad surface orientation, independently painted for each overlapping mass.
 // This is an impression of the relief in this view, not a measured 3D scan.
 function surface(photo){
   const w=384,h=w*2,scale=w/1024;
   const el=canvas(w,h),c=el.getContext('2d',{willReadFrequently:true});
   const nx=new Float32Array(w*h),ny=new Float32Array(w*h);
   const volume=(x,y,a,b,angle,weight=1)=>{
     const t=angle*Math.PI/180,s=Math.sin(t),co=Math.cos(t),r=Math.ceil(Math.max(a,b)*scale);
     const X=(x-252)*scale,Y=(y-192)*scale;
     for(let j=Math.max(0,Math.floor(Y-r));j<Math.min(h,Y+r);j++){
       for(let i=Math.max(0,Math.floor(X-r));i<Math.min(w,X+r);i++){
         const u=((i-X)*co+(j-Y)*s)/(a*scale),v=((j-Y)*co-(i-X)*s)/(b*scale),d=u*u+v*v;
         if(d>=1)continue;
         const k=weight*smooth((1-d)*3.6),id=j*w+i;
         nx[id]+=k*(u*co-v*s-nx[id]);ny[id]+=k*(v*co+u*s-ny[id]);
       }
     }
   };
   // Rock, torso, thighs and legs.
   volume(757,1794,525,645,-7);
   volume(616,892,277,448,-13);
   volume(780,598,391,173,-4,.85);
   volume(501,1298,253,196,-31);
   volume(429,1315,164,160,21);
   volume(430,1576,144,301,-15);
   volume(517,1869,111,273,-22);
   volume(570,2095,134,137,-17);
   volume(887,1305,207,290,15);
   volume(927,1579,133,383,18);
   volume(857,1888,96,218,16);
   volume(849,2041,137,93,-22);
   // Shoulders, upper arms, forearms, wrist, individual fingers.
   volume(1052,611,146,176,-9);
   volume(1083,848,108,274,-9);
   volume(1008,1141,105,251,49);
   volume(890,1312,100,165,47);
   for(let i=0;i<4;i++)volume(792+41*i,1381,27,98,24,.86);
   volume(563,657,158,177,22);
   volume(648,855,141,337,-39);
   volume(840,1051,144,136,7);
   volume(915,934,96,254,20);
   volume(919,721,120,93,36);
   volume(812,719,44,117,-72,.9);
   // Skull, cheek planes, brow, nose, and chin.
   volume(859,393,188,182,8);
   volume(850,507,149,150,19,.72);
   volume(804,533,81,91,-25,.75);
   volume(939,515,54,80,26,.7);
   volume(850,447,145,44,7,.66);
   volume(898,561,28,72,10,.84);
   volume(818,609,63,39,-9,.65);
   // Filter the photographic grain into a smaller relief field. Keep the
   // silhouette's coverage in its own channel for grazing edge reflections.
   c.filter='blur(3px)';c.drawImage(photo,0,0,w,h);
   const map=c.getImageData(0,0,w,h),p=map.data;
   for(let j=0;j<p.length;j+=4){
     p[j+2]=Math.round(.22*p[j]+.70*p[j+1]+.08*p[j+2]);
     p[j]=128+nx[j/4]*126;p[j+1]=128+ny[j/4]*126;
   }
   c.putImageData(map,0,0);return el;
 }
 const vertex='attribute vec2 xy;varying vec2 uv;void main(){uv=vec2(xy.x,-xy.y)*.5+.5;gl_Position=vec4(xy,0.,1.);}';
 const fragment=`
 precision highp float;
 varying vec2 uv;
 uniform sampler2D bronze;
 uniform sampler2D relief;
 uniform vec3 lamp;
 float gray(vec3 c){return dot(c,vec3(.22,.7,.08));}
 float tone(vec2 p){return gray(texture2D(bronze,p).rgb);}
 void main(){
   vec4 base=texture2D(bronze,uv);
   if(base.a<.01)discard;
   vec4 f=texture2D(relief,uv);
   vec2 dx=vec2(.0052,0.),dy=vec2(0.,.0026);
   vec4 l=texture2D(relief,uv-dx),r=texture2D(relief,uv+dx);
   vec4 u=texture2D(relief,uv-dy),d=texture2D(relief,uv+dy);
   vec2 edge=vec2(l.a-r.a,u.a-d.a);
   vec2 slope=vec2(l.b-r.b,u.b-d.b);
   vec2 grain=vec2(tone(uv-dx*.35)-tone(uv+dx*.35),tone(uv-dy*.35)-tone(uv+dy*.35));
   vec2 macro=(f.rg-.502)*2.;
   vec2 normal=mix(macro,normalize(edge+.00001),1.-smoothstep(.48,1.,f.a));
   float z=sqrt(max(.055,1.-dot(normal,normal)));
   vec3 n=normalize(vec3(normal+slope*1.27+grain*.49,z));
   float t=lamp.x, power=lamp.z;
   float sun=t*1.44;
   vec3 light=normalize(vec3(sin(sun),-.62+lamp.y*.45,cos(sun)*.82));
   vec3 halfV=normalize(light+vec3(0.,0.,1.));
   float diffuse=max(dot(n,light)*.85+.15,0.);
   float spec=max(dot(n,halfV),0.);
   float rim=1.-smoothstep(.62,1.,f.a);
   float facing=max(dot(n.xy,light.xy),0.);
   float y=gray(base.rgb);
   float cavity=smoothstep(.035,.40,f.b);
   vec3 gold=vec3(1.,.68,.39),ice=vec3(.43,.75,1.);
   vec3 key=mix(gold,ice,smoothstep(-.4,.55,t));
   vec3 bounce=mix(ice,gold,smoothstep(-.8,.5,t));
   vec3 metal=clamp((base.rgb+.04)/(y+.04),.48,1.53);
   vec3 albedo=metal*vec3(.96,.89,.77);
   float detail=clamp((y+.1)/(f.b+.1),.46,1.7);
   vec3 ambient=vec3(.018,.02,.021)+base.rgb*.155;
   vec3 keyLight=key*albedo*(.07+.46*cavity+.20*y)*diffuse;
   vec3 fill=bounce*albedo*max(-n.x*light.x,0.)*(.028+.16*cavity);
   float reflection=pow(spec,11.)*.24+pow(spec,49.)*.43;
   vec3 shine=mix(key,vec3(1.),.32)*reflection*(.07+.87*cavity);
   vec3 studio=key*rim*(.04+.40*facing)+bounce*pow(1.-n.z,3.)*.063;
   vec3 col=ambient+fill+studio+power*((keyLight+shine)*detail+base.rgb*(.12+diffuse*.29));
   vec3 peak=max(vec3(0.),col-.73);
   col=min(col,vec3(.73))+.27*(1.-exp(-peak*3.7));
   gl_FragColor=vec4(col,base.a);
 }`;
 function projector(photo,target){
   const gl=target.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false,powerPreference:'low-power'});
   if(!gl)return;
   const program=gl.createProgram();
   for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
     const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
     if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
     gl.attachShader(program,shader);gl.deleteShader(shader);
   }
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);
   const pos=gl.getAttribLocation(program,'xy'),buf=gl.createBuffer();
   gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
   const maps=[];
   for(const [i,name,img] of [[0,'bronze',photo],[1,'relief',surface(photo)]]){
     const tex=gl.createTexture();maps.push(tex);
     gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
     if(!i)gl.generateMipmap(gl.TEXTURE_2D);
     gl.uniform1i(gl.getUniformLocation(program,name),i);
   }
   const light=gl.getUniformLocation(program,'lamp');
   return {
     draw(x,y,strength){
       gl.uniform3f(light,x,y,strength);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
     },
     release(){maps.forEach(m=>gl.deleteTexture(m));gl.deleteBuffer(buf);gl.deleteProgram(program)}
   };
 }

 // A small bank of directionally lit plates for devices without WebGL.
 function plates(photo,target){
   const c=target.getContext('2d'),field=surface(photo),w=field.width,h=field.height;
   const temp=canvas(w,h).getContext('2d');
   temp.drawImage(photo,0,0,w,h);
   const data=temp.getImageData(0,0,w,h).data,n=field.getContext('2d').getImageData(0,0,w,h).data;
   const samples=[-1,-.5,0,.5,1].map(t=>{
     const el=canvas(w,h),ctx=el.getContext('2d'),pixels=ctx.createImageData(w,h),p=pixels.data;
     const sun=t*1.36,L=Math.sin(sun),Z=Math.cos(sun);
     for(let i=0;i<n.length;i+=4){
       if(!data[i+3])continue;
       const u=(n[i]-128)/126,v=(n[i+1]-128)/126,z=Math.sqrt(Math.max(.04,1-u*u-v*v));
       const lit=clamp(u*L-v*.4+z*Z),white=Math.pow(lit,8)*54;
       const diffuse=.23+lit*1.43;
       p[i]=data[i]*diffuse*(1-t*.35)+white;p[i+1]=data[i+1]*diffuse+white;
       p[i+2]=data[i+2]*diffuse*(1+t*.4)+white;p[i+3]=data[i+3];
     }
     ctx.putImageData(pixels,0,0);return el;
   });
   return {draw(x,y,strength){
     const v=(x+1)*2,j=Math.min(3,Math.floor(v));
     c.clearRect(0,0,target.width,target.height);
     c.globalCompositeOperation='lighter';
     for(const k of [j,j+1]){
       c.globalAlpha=(1-Math.abs(v-k))*clamp(.5+.4*strength-.07*y);
       c.drawImage(samples[k],0,0,target.width,target.height);
     }
   },release(){}};
 }

 let current;
 function mount(sky){
   current?.destroy();current=null;
   if(!sky)return;
   const img=sky.querySelector('.sky-art'),field=sky.querySelector('.scene-field');
   if(!img||!field)return;
   const ctrl=new AbortController(),opt={signal:ctrl.signal};
   const stage=make('div','atelier-stage'),panel=make('label','atelier-arc');
   const input=make('input','atelier-range');
   const label=t('左右移光','Move the light');
   const marks=Array.from({length:31},(_,i)=>{
     const x=15+i*8,y=9+.00126*(x-135)**2;
     return '<path d="M'+x+' '+y+'v'+(i%5?3:7)+'"/>';
   }).join('');
   panel.innerHTML='<span>'+label+'</span><svg viewBox="0 0 270 48" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width=".85" opacity=".73">'+marks+'</g><path d="M15 39 Q135 3 255 39" stroke="currentColor" opacity=".55"/><g class="lamp-bead"><circle r="9" stroke="currentColor"/><circle r="4.8" fill="currentColor"/></g><circle cy="39" cx="6" r="3" fill="#ffc384"/><circle cy="39" cx="264" r="3" fill="#abdafa"/></svg>';
   input.type='range';input.min='-80';input.max='80';input.step='1';input.setAttribute('aria-label',label);
   panel.append(input);sky.append(panel);
   const knob=panel.querySelector('.lamp-bead');
   field.append(stage);stage.setAttribute('aria-hidden','true');
   const floor=make('div','atelier-ground');stage.append(floor);
   let seen=false,dead=false,started=false,device=null,frame=0,local=0;
   let x=-.73,y=-.1,xTo=x,yTo=y,user=false,drag,stamp=0,dirty=true;
   function value(){
     if(user)return;
     if(motion.matches){xTo=-.65;yTo=-.1;return}
     const a=smooth((local+.05)/1.27);
     xTo=-.78+1.62*a;yTo=-.12-.44*Math.sin(Math.PI*a);
   }
   function schedule(){
     if(!frame&&seen&&!document.hidden&&!dead)frame=requestAnimationFrame(render);
   }
   function render(now){
     frame=0;if(dead||!seen||document.hidden)return;
     const dt=clamp(now-stamp,1,70);stamp=now;
     const mix=motion.matches||drag!==undefined||!user?1:1-Math.exp(-dt/70);
     x+=(xTo-x)*mix;y+=(yTo-y)*mix;
     const close=motion.matches?0:smooth((local-.01)/1.25);
     const strength=.98+close*.22-y*.19+.08*Math.cos(x*Math.PI);
     if(dirty){
       dirty=false;
       sky.style.setProperty('--approach',close.toFixed(4));
       const show=motion.matches?1:(1-smooth((local-1.22)/.33))*smooth((local+.52)/.5);
       panel.style.opacity=show.toFixed(3);panel.inert=show<.16;
     }
     input.value=String(Math.round(x*80));
     const val=+input.value;
     input.setAttribute('aria-valuetext',val===0?t('正面','Front'):Math.abs(val)+'° '+(val<0?t('左侧暖光','warm light from the left'):t('右侧冷光','cool light from the right')));
     knob.setAttribute('transform','translate('+(135+x*120)+' '+(21+18*x*x)+')');
     sky.style.setProperty('--lamp',x.toFixed(3));
     sky.style.setProperty('--power',strength.toFixed(3));
     device?.draw(x,y,strength);
     if(Math.abs(x-xTo)+Math.abs(y-yTo)>.001)schedule();
   }
   function bind(target){
     stage.append(target);sky.classList.add('atelier-ready');
     target.addEventListener('webglcontextlost',e=>{
       e.preventDefault();if(dead)return;
       swap(true);target.remove();
     },opt);
     schedule();
   }
   function swap(cpu=false){
     const w=innerWidth<720?480:Math.min(854,Math.ceil(innerHeight*.85));
     let target=canvas(w,w*2);
     const photo=crop(img);
     if(!cpu){
       try{device=projector(photo,target)}catch{device=null}
     }
     if(!device||cpu){target=canvas(490,980);device=plates(photo,target)}
     bind(target);
   }
   async function load(){
     if(started||dead)return;
     started=true;
     try{
       await img.decode();
       if(!dead)swap();
     }catch{if(!dead){started=false;panel.hidden=true}}
   }
   function manual(xx,yy){
     xTo=clamp(xx,-1,1);yTo=clamp(yy,-.95,.95);user=true;schedule();
   }
   input.addEventListener('input',()=>{
     manual(+input.value/80,-.1);
     // Keep key-repeat and the native drag handle in sync with the arc.
     x=xTo;y=yTo;
   },opt);
   input.addEventListener('keydown',()=>{user=true},opt);
   function sweep(e){
     const r=sky.getBoundingClientRect();
     const left=r.width>960?r.width*.16:0;
     manual(((e.clientX-r.left-left)/(r.width-left)-.5)*2.22,((e.clientY-r.top)/r.height-.5)*2);
   }
   sky.addEventListener('pointerdown',e=>{
     if(e.button!==0||e.target.closest('button,a,input,label')||!seen||drag!==undefined)return;
     drag=e.pointerId;sky.setPointerCapture(drag);sweep(e);
   },opt);
   sky.addEventListener('pointermove',e=>{
     if(!seen||e.target.closest('button,a,input,label'))return;
     if(e.pointerId===drag||(e.pointerType==='mouse'&&!motion.matches&&drag===undefined))sweep(e);
   },{...opt,passive:true});
   sky.addEventListener('lostpointercapture',e=>{if(e.pointerId===drag)drag=undefined},opt);
   const observer=new IntersectionObserver(records=>{
     const r=records[records.length-1];seen=r.isIntersecting;
     if(seen){load();schedule()}
     else{cancelAnimationFrame(frame);frame=0}
   });
   observer.observe(sky);
   const preload=new IntersectionObserver(records=>{
     if(records.some(e=>e.isIntersecting)){load();preload.disconnect()}
   },{rootMargin:'65% 0px'});
   preload.observe(sky);
   document.addEventListener('visibilitychange',schedule,opt);
   motion.addEventListener('change',()=>{dirty=true;value();schedule()},opt);
   current={
     move(p){
       if(local===p)return;
       if(Math.abs(local-p)>.0004&&drag===undefined&&document.activeElement!==input&&!motion.matches)user=false;
       local=p;dirty=true;value();schedule();
     },
     destroy(){
       dead=true;cancelAnimationFrame(frame);ctrl.abort();observer.disconnect();preload.disconnect();
       device?.release();stage.remove();panel.remove();sky.classList.remove('atelier-ready');
     }
   };
   value();
 }
 return {mount,move(local,H){current?.move(local)}};
})();
