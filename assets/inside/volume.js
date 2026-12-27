// One visitor-controlled interlude, independent of the collection and the image viewer.
window.volumeStudy=(()=>{
 'use strict';
 const tau=2*Math.PI, lerp=(a,b,t)=>a+(b-a)*t;
 const span=(a,b,p)=>smooth((p-a)/(b-a));
 const base=new URL('.',document.currentScript.src);
 let stage,host,canvas,renderer,pending,failed=false,progress=-1,angle=0,drag,observer,lastSize='';
 const copy=()=>`<section id="volume" data-wing="volume" aria-label="${t('从线到形','From line to form')}">
   <div class="volume-pin">
    <div class="atelier" aria-hidden="true"></div>
    <div class="volume-render"></div>
    <div class="volume-copy">
     <h2>${t('从线到形','From line <br>to form')}</h2>
     <p>${t('转一转，线条就有了另一面。','What lies on the other side of a line?')}</p>
    </div>
    <div class="hand-turn" aria-label="${t('旋转瓷瓶','Rotate the vase')}" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"></div>
    <div class="volume-bottom">
      <div class="volume-caption"><span>${t('青花梅瓶习作','A porcelain study')}</span>
       <small>${t('原创三维演示','Original 3D study')}</small></div>
      <div class="volume-track"><i></i></div>
      <button data-jump="ceramics">${t('走进中国陶瓷','On to Chinese ceramics')} ${icon('down')}</button>
    </div>
    <div class="spin-hint" aria-hidden="true">${t('左右拖动旋转','Drag to turn')}</div>
    <img class="stage-silk" src="assets/inside/scenes/silk.webp" loading="lazy" alt="">
   </div>
  </section>`;
 function surface(w,h,fn){
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=c.getContext('2d');
   let seed=93119;
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   fn(ctx,w,h,rand);return c;
 }
 function draft(){
   // The construction lines are drawn from the same radius/height data as the mesh.
   return surface(1035,1440,(c,w,h,rnd)=>{
     const paper=c.createRadialGradient(379,480,10,458,558,1024);
     paper.addColorStop(0,'#fff7df');paper.addColorStop(.69,'#ede0bd');paper.addColorStop(1,'#c6a56e');
     c.fillStyle=paper;c.fillRect(0,0,w,h);
     for(let i=0;i<68000;i++){
       c.fillStyle=rnd()>.52?'rgba(106,72,34,.09)':'rgba(255,250,212,.35)';
       c.fillRect(w*rnd(),h*rnd(),2+rnd()*4,.5+rnd()*1.5);
     }
     const pen='#354766',quiet='#947a52',X=w/2,Y=720+2.4*225;
     const coords=window.porcelainProfile;
     const line=(x,y,r,s,ink=quiet,weight=1.3)=>{
       c.beginPath();c.moveTo(x,y);c.lineTo(r,s);c.lineWidth=weight;c.strokeStyle=ink;c.stroke();
     };
     c.strokeStyle=quiet;c.lineWidth=2;c.strokeRect(35,35,w-70,h-70);
     c.lineWidth=1;c.strokeRect(43,43,w-86,h-86);
     c.setLineDash([14,6,2,5]);line(X,88,X,h-92,pen,2);c.setLineDash([]);
     const seg=(f=1)=>{c.beginPath();for(const [r,y] of coords)c.lineTo(X+f*r*450,Y-y*450)};
     for(const f of [-1,1]){
       seg(f);c.lineWidth=5;c.strokeStyle=pen;c.stroke();
       seg(f*.967);c.lineWidth=1;c.stroke();
     }
     for(const h of [0,.061,.16,.27,.355,1.515,1.72,1.94,2.12,2.34,2.399]){
       const [r,y]=coords.find(v=>v[1]>=h),radius=r*450;
       const y0=Y-y*450;line(95,y0,w-95,y0,'#a58860',1.35);
       c.beginPath();c.ellipse(X,y0,radius,radius*.095,0,0,tau);c.lineWidth=1.85;c.strokeStyle=pen;c.stroke();
     }
     for(let a=1;a<coords.length;a+=1){
       const [r,y]=coords[a],u=X+450*r,v=Y-450*y;
       const len=(.52+.38*Math.sin(y*4))*(.82+rnd()*.36)*r*300;
       line(u-5,v,u-len,v+len*.24,pen,1.4);
       line(X-r*450+7,v,X-r*421+7,v+4,pen,1.55);
     }
     // Measuring compass arcs meet the axis at the shoulder and the foot.
     c.strokeStyle=quiet;c.lineWidth=1.5;
     for(const [r,b,e] of [[365,-2.94,.18],[269,.42,2.78],[128,-3,-.42]]){
       c.beginPath();c.arc(X,606,r,b,e);c.stroke();
     }
     for(let j=0;j<8;j++){
       const x=X+259*Math.cos(j*Math.PI/4),y=606+259*Math.sin(j*Math.PI/4);
       line(x-6,y,x+6,y,quiet,2);line(x,y-6,x,y+6,quiet,2);
     }
     line(112,111,112,h-122);line(w-109,111,w-109,h-122);
     for(let j=0;j<107;j++){
       const y=123+j*11.2;
       line(112,y,112+(j%5?9:25),y,quiet,1.25);
     }
     c.fillStyle='#463b29';c.font='italic 40px Georgia';c.fillText('Fig.  1',78,111);
     c.font='italic 33px Georgia';c.fillText('A',X+16,107);c.fillText('B',X+16,h-76);
     c.beginPath();c.arc(w-119,h-104,44,0,tau);c.lineWidth=2;c.strokeStyle='#913c20';c.stroke();
     c.fillStyle='#913c20';c.font='italic 31px Georgia';c.fillText('MV',w-144,h-95);
   });
 }
 function build(T){
   const gl=new T.WebGLRenderer({alpha:true,antialias:true,canvas,powerPreference:'low-power'});
   gl.setClearColor(0,0);
   const scene=new T.Scene();
   const camera=new T.PerspectiveCamera(32,1,.08,64);
   const vase=makePorcelain(T);scene.add(vase);
   // The glaze descends from the lip to the foot before the body opens.
   gl.localClippingEnabled=true;
   const inkPlane=new T.Plane(new T.Vector3(0,1,0),-2.41);
   vase.traverse(obj=>{
     if(!obj.isMesh)return;
     for(const mat of [obj.material].flat())mat.clippingPlanes=[inkPlane];
   });
   const tex=c=>{const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m};
   // A pair of high studio windows for the reflection in the glaze.
   const env=tex(surface(512,256,(c,w,h)=>{
     const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c7c9c9');g.addColorStop(.46,'#594d3f');
     g.addColorStop(.54,'#120f0a');g.addColorStop(1,'#5e4731');c.fillStyle=g;c.fillRect(0,0,w,h);
     c.fillStyle='#fff9eb';
     for(let i=0;i<3;i++)for(let j=0;j<2;j++)c.fillRect(53+i*17,52+j*35,15,33);
     c.fillRect(328,44,12,72);c.fillRect(344,44,12,72);
   }));
   env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
   scene.add(new T.HemisphereLight(0xfff9ee,0xd2b28c,.66));
   function light(color,k,x,y,z){
     const source=new T.DirectionalLight(color,k);source.position.set(x,y,z);scene.add(source);
   }
   light(0xffedd5,2.07,-4,6,5);light(0xd7e6ff,1.07,4,3,-4);light(0xffe6bc,.55,-1,1,-6);
   const sheet=new T.Mesh(new T.PlaneGeometry(2.30,3.2),new T.MeshBasicMaterial({
      map:tex(draft()),side:T.DoubleSide,toneMapped:false,transparent:true
   }));
   scene.add(sheet);
   const base=new T.Group();scene.add(base);
   const grain=tex(surface(1024,512,(c,w,h,r)=>{
     c.fillStyle='#663525';c.fillRect(0,0,w,h);
     for(let i=0;i<2600;i++){
       const y=r()*h; c.beginPath();
       c.strokeStyle=r()>.38?'rgba(21,7,3,.12)':'rgba(200,126,70,.14)';
       c.lineWidth=r()*2.2;c.moveTo(0,y);
       for(let x=0;x<=w;x+=9)c.lineTo(x,y+6*Math.sin(x/103+y*.03)+3*Math.sin(x/45)+r()*1.7);
       c.stroke();
     }
   }));
   const wood=new T.MeshStandardMaterial({color:0xc69878,roughness:.43,map:grain});
   const brass=new T.MeshStandardMaterial({color:0xdfb069,roughness:.29,metalness:.7});
   const black=new T.MeshStandardMaterial({color:0x241a16,roughness:.38});
   const top=new T.MeshStandardMaterial({color:0x613f2b,map:grain,roughness:.41});
   function ring(r0,r1,y,thickness,surface){
     const segment=new T.Mesh(new T.CylinderGeometry(r0,r1,thickness,128),surface);
     segment.position.y=y-thickness/2;base.add(segment);
   }
   ring(.968,.985,0,.037,top);ring(.992,.992,-.037,.017,brass);
   ring(.989,.927,-.054,.075,wood);ring(.932,.946,-.129,.018,brass);
   ring(.936,.905,-.147,.04,black);ring(.893,.893,-.187,.162,wood);
   ring(.928,.93,-.349,.033,black);ring(.934,1.014,-.382,.088,wood);
   ring(1.02,1.02,-.47,.015,brass);ring(1.03,1.046,-.485,.058,black);
   ring(2.68,2.68,-.543,.09,wood);ring(2.698,2.696,-.633,.022,brass);
   ring(2.695,2.58,-.655,.187,black);ring(1.13,.79,-.842,.83,wood);
   const flutes=new T.InstancedMesh(new T.CylinderGeometry(.018,.018,.15,6),brass,96);
   for(let i=0;i<96;i++){
     const a=tau*i/96;
     flutes.setMatrixAt(i,new T.Matrix4().makeTranslation(Math.sin(a)*.893,-.266,Math.cos(a)*.893));
   }
   base.add(flutes);
   const shade=tex(surface(128,128,c=>{
     const g=c.createRadialGradient(64,64,0,64,64,64);
     g.addColorStop(0,'#080200f0');g.addColorStop(.45,'#090200ce');g.addColorStop(1,'#08010000');
     c.fillStyle=g;c.fillRect(0,0,128,128);
   }));
   function shadow(size,y){
     const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}));
     m.rotation.x=-Math.PI/2;m.position.y=y;base.add(m);return m;
   }
   const contact=shadow(1.66,.004);shadow(3.15,-.54);
   function resize(w,h){
     gl.setPixelRatio(Math.min(devicePixelRatio||1,2,2100/Math.max(w,h)));gl.setSize(w,h,false);
     camera.aspect=w/h;camera.updateProjectionMatrix();
   }
   function draw(p,rot,w,h){
     const open=span(.02,.163,p),lift=span(.25,.47,p),push=span(.05,.51,p);
     const pass=span(.38,.89,p),land=span(.48,.85,p),end=span(.86,1,p);
     const phone=w/h<.84||(w<=760&&w/h<1.25);
     // The camera moves closer, orbits around the object, then rises to
     // reveal the mouth and the tabletop. Lens shift leaves room for the title.
     const a=-.06*(1-open)+1.06*pass+.095*end;
     const radius=7.35-2.23*push+2.35*pass+.49*end;
     const tilt=.008+.065*open+.24*pass+.09*Math.sin(Math.PI*pass);
     const target=1.15-.08*push-.33*pass;
     const shift=phone?0:lerp(.195+.024*span(.02,.21,p),.145,pass)-.065*Math.sin(Math.PI*pass);
     camera.setViewOffset(w,h,-w*shift,phone?-h*(.053+.02*pass):0,w,h);
     const d=radius*(phone?Math.max(1.41,.685*h/w):1);
     camera.position.set(Math.sin(a)*d*Math.cos(tilt),target+d*Math.sin(tilt),Math.cos(a)*d*Math.cos(tilt));
     camera.lookAt(0,target,0);
     const sweep=span(.22,.63,p);
     sheet.position.set(-sweep*3.8,1.2-.98*sweep,-.02-.55*lift-2.6*sweep);
     sheet.rotation.set(.06*(1-open)-.97*sweep,-.36*(1-open)-1.6*sweep, -.126*(1-open)+.83*sweep);
     sheet.material.opacity=1-span(.63,.999,sweep);
     sheet.visible=sweep<.998;
     vase.visible=p>.145;
     inkPlane.constant=-2.41+2.45*span(.145,.267,p);
     vase.scale.z=.003+.997*lift;
     vase.rotation.set(-.13*Math.sin(Math.PI*lift),(-tau*.818*span(.33,.928,p))+rot*lift,.17*Math.sin(Math.PI*lift));
     vase.position.set(0,.12*Math.sin(Math.PI*lift),0);
     base.visible=p>.46;
     base.position.y=-4.23*(1-land);
     contact.material.opacity=land;
     contact.scale.setScalar(1+(1-land)*.4);
     gl.render(scene,camera);
   }
   return {resize,draw};
 }


 function redraw(){
   if(!renderer||!host)return;
   const w=host.clientWidth,h=host.clientHeight;
   if(!w||!h)return;
   const size=w+'x'+h+'@'+devicePixelRatio;
   if(size!==lastSize){renderer.resize(w,h);lastSize=size}
   renderer.draw(Math.max(progress,0),angle,w,h);
 }
 function controls(){
   const knob=stage.querySelector('.hand-turn');
   const on=!!renderer&&progress>=.42&&!stage.classList.contains('fallback');
   knob.inert=!on;
   stage.classList.toggle('turnable',on);
   knob.setAttribute('aria-valuenow',String(Math.round((angle/tau%1+1)*360)%360));
 }
 function warm(){
   if(renderer||pending||failed)return;
   pending=import(new URL('../vendor/three.module.min.js',base).href).then(T=>{
     canvas=document.createElement('canvas');
     canvas.setAttribute('aria-hidden','true');
     host.append(canvas);
     renderer=build(T);
     canvas.addEventListener('webglcontextlost',()=>{stage.classList.add('fallback');controls()});
     canvas.addEventListener('webglcontextrestored',()=>{
       stage.classList.remove('fallback');lastSize='';redraw();controls();
     });
     redraw();stage.classList.add('ready');controls();
   }).catch(e=>{
     console.warn('Porcelain study switched to still view.',e.message);
     failed=true;renderer=null;stage.classList.add('fallback');controls();
   });
 }
 function mount(el){
   observer?.disconnect();drag=null;
   stage=el;host=stage.querySelector('.volume-render');progress=-1;
   if(renderer){host.append(canvas);stage.classList.add('ready')}
   else if(failed)stage.classList.add('fallback');
   else {
     observer=new IntersectionObserver(([entry])=>{
       if(entry.isIntersecting){observer.disconnect();warm()}
     },{rootMargin:'125% 0px'});
     observer.observe(el);
   }
   const knob=stage.querySelector('.hand-turn');
   knob.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0||knob.inert)return;
     knob.setPointerCapture(e.pointerId);
     drag={x:e.clientX,base:angle,id:e.pointerId};
   });
   knob.addEventListener('pointermove',e=>{
     if(drag?.id!==e.pointerId)return;
     angle=drag.base+(e.clientX-drag.x)*4.6/knob.clientWidth;
     redraw();controls();
   });
   knob.addEventListener('lostpointercapture',()=>drag=null);
   knob.addEventListener('keydown',e=>{
     if(!['Home','End','ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();e.stopPropagation();
     if(e.key==='Home')angle=0;
     else if(e.key==='End')angle=tau*359/360;
     else angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/12;
     redraw();controls();
   });
   controls();
 }
 function update(r,H){
   const p=motion.matches?1:clamp(-r.top/Math.max(1,r.height-H));
   if(!renderer&&r.top<H*1.2)warm();
   const entering=!motion.matches&&r.top>0;
   if(entering||stage.style.getPropertyValue('--offset')){
     stage.style.setProperty('--offset',(entering?-r.top:0).toFixed(1)+'px');
     stage.style.setProperty('--opening',entering?galleryScenes.edge(7,r.top,H):'none');
   }
   if(progress===p&&lastSize===host.clientWidth+'x'+host.clientHeight+'@'+devicePixelRatio)return;
   progress=p;
   const set=(key,x)=>stage.style.setProperty(key,x.toFixed(4));
   set('--p',p);
   set('--mid',span(.215,.457,p)*(1-span(.65,.94,p)));
   set('--recede',span(.109,.255,p)*(1-span(.71,.94,p)));
   set('--fly',span(.285,.765,p));
   controls();redraw();
 }
 return {copy,mount,update};
})();
