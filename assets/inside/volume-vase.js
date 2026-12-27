// Wheel-thrown form and original underglaze ornament for Museo Vivo.
// Coordinates on the painted sheet follow distance along the curved wall.
(() => {
  'use strict';
  const TAU=Math.PI*2, W=3000, H=1800;
  const outer=[[.415,0]];
  function curve(points,n,x1,y1,x2,y2,x3,y3){
    const [x0,y0]=points[points.length-1];
    for(let i=1;i<=n;i++){
      const t=i/n,s=1-t,a=s*s*s,b=3*s*s*t,c=3*s*t*t,d=t*t*t;
      points.push([a*x0+b*x1+c*x2+d*x3,a*y0+b*y1+c*y2+d*y3]);
    }
  }
  const add=(...args)=>curve(outer,...args);
  // The raised foot, waist, high shoulder, short neck and turning lip.
  add(4,.427,0,.433,.004,.433,.015);
  add(4,.433,.024,.431,.047,.43,.052);
  add(4,.428,.061,.417,.059,.417,.068);
  add(6,.417,.082,.437,.092,.441,.105);
  add(9,.447,.129,.444,.197,.463,.254);
  add(21,.503,.439,.648,.864,.712,1.132);
  add(18,.751,1.294,.77,1.455,.77,1.567);
  add(14,.77,1.758,.709,1.881,.574,1.964);
  add(15,.462,2.033,.323,2.059,.244,2.092);
  add(8,.211,2.106,.195,2.138,.195,2.179);
  add(7,.195,2.234,.198,2.287,.217,2.314);
  add(5,.225,2.325,.245,2.331,.248,2.343);
  add(4,.252,2.355,.253,2.372,.251,2.383);
  add(5,.249,2.396,.243,2.4,.234,2.4);
  window.porcelainProfile=outer.map(p=>p.slice());
  const distance=[0];
  for(let i=1;i<outer.length;i++){
    distance.push(distance[i-1]+Math.hypot(outer[i][0]-outer[i-1][0],outer[i][1]-outer[i-1][1]));
  }
  const row=i=>H*(1-distance[i]/distance[distance.length-1]);
  function at(y){
    const i=outer.findIndex(p=>p[1]>=y);
    if(i<0)return 0;
    if(!i)return H;
    return row(i-1)+(row(i)-row(i-1))*(y-outer[i-1][1])/(outer[i][1]-outer[i-1][1]);
  }

  // Brushes in local coordinates. Washes run from pooled pigment to blue
  // water. Fine reserve lines show the light ceramic through the outlines.
  function paint(){
    const sheet=document.createElement('canvas');
    sheet.width=window.innerWidth<750?2048:3072;
    sheet.height=Math.round(sheet.width*H/W);
    const c=sheet.getContext('2d',{alpha:false});
    c.scale(sheet.width/W,sheet.height/H);
    const dark='#09285d', ink='#123c82', lapis='#2458a1', blue='#547fb8',
          water='#97b6d1', pale='#c1d6de', ground='#f5f4e9', white='#ecf2e9';
    let seed=1;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const vary=(a,b)=>a+(b-a)*rand();
    function wash(x,y,u,v,...colors){
      const g=c.createLinearGradient(x,y,u,v);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
      return g;
    }
    function draw(d,fill,stroke,width=2){
      const p=new Path2D(d);
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
    }
    const line=(d,col=ink,w=2)=>draw(d,null,col,w);
    function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
    function place(x,y,rot,sx,sy,fn){
      c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,sy);fn();c.restore();
    }
    function repeat(n,y,h,fn,offset=0){
      const w=W/n;
      for(let i=-1;i<=n;i++){
        // Repeating the same brush decisions at both sides closes the seam.
        const j=(i+n)%n;seed=76303+j*287+17*n;
        place((i+offset)*w,y,0,w/100,h/100,()=>fn(j));
      }
    }
    function ring(y,w,col=ink){
      c.fillStyle=col;c.fillRect(0,y-w/2,W,w);
    }
    function strings(y,dir=1){
      ring(y,3,dark);ring(y+dir*8,6,ink);ring(y+dir*16,2.2,lapis);
    }
    c.lineJoin='round';c.lineCap='round';
    c.fillStyle=wash(0,0,0,H,'#dfebea','#f7f8ef','#f7f6ee','#f9f8f0','#edf3ee','#e1ebe7');
    c.fillRect(0,0,W,H);

    function leaf(x,y,angle,len,broad=1,flip=1){
      place(x,y,angle,len/100,len/100*flip*broad,()=>{
        const light=rand()>.6;
        draw('M0 0 Q12 -6 25 -19 Q20 -13 22 -11 Q36 -30 55 -31 L48 -24 Q66 -33 79 -22 Q93 -15 106 -20 C92 -15 84 -5 72 0 L75 -5 Q63 11 44 12 L47 6 Q32 17 11 6 Z',
          wash(18,-24,56,13,light?blue:ink,light?pale:blue,light?blue:dark),dark,1.6);
        line('M3 0 Q27 0 48 -11 Q71 -23 96 -17',white,1.9);
        line('M8 1 Q27 3 53 -10 Q70 -18 81 -17',ink,1.1);
        for(let k=0;k<6;k++){
          const u=19+k*9,v=-1-2.8*k;
          line('M'+u+' '+v+' q3 -7 11 -12',light?ink:water,.85);
          line('M'+u+' '+(v+2)+' q10 2 18 -2',light?lapis:pale,1);
        }
        line('M16 7 Q38 19 52 7 M52 10 Q71 7 83 -8',ink,1.1);
      });
    }
    function scroll(x,y,angle,s,flip=1){
      place(x,y,angle,s,s*flip,()=>{
        line('M0 0 C30 -5 38 -60 86 -54 C154 -45 140 40 87 35 C48 31 55 -17 84 -17 C108 -17 110 10 94 10',ink,3.2);
        line('M28 -16 Q58 -59 92 -49',blue,1.6);
        dot(94,10,5.4,lapis);dot(92,9,1.6,white);
        draw('M19 -10 Q35 -33 33 -48 Q39 -57 51 -57 Q36 -35 19 -10',ink);
        draw('M123 17 Q129 6 137 2 Q153 -5 154 -17 Q154 6 123 17',lapis);
      });
    }
    function vine(d){
      line(d,dark,9);line(d,blue,5);line(d,ink,2);
    }
    // Peony petals are painted outside-in. Each petal has its own scallop,
    // folded margin, reserve and fine radial brush strokes.
    function petal(angle,len,width,light,lean){
      place(0,0,angle,width/100,len/100,()=>{
        c.transform(1,0,lean,1,0,0);
        const p='M-6 0 C-14 -24 -56 -43 -50 -75 Q-49 -91 -37 -91 Q-33 -107 -12 -99 Q-1 -113 12 -99 C21 -101 32 -102 38 -89 Q55 -85 49 -65 C45 -38 15 -23 8 0 Z';
        draw(p,wash(0,-100,0,-16,light?ground:pale,light?pale:blue,light?blue:lapis,dark),dark,1.85);
        line('M-47 -71 Q-43 -85 -33 -84 Q-26 -100 -10 -91 Q3 -104 12 -91 Q30 -100 36 -82 Q48 -80 46 -65',light?lapis:ink,1.45);
        line('M-48 -70 Q-41 -80 -33 -80 Q-28 -93 -12 -88 Q1 -97 12 -88 Q30 -93 35 -79',light?water:white,2);
        for(let j=-4;j<=4;j++){
          const v=j*9.5,t=vary(56,82)-Math.abs(j);
          line('M'+v*.16+' -22 Q'+v*.75+' -43 '+v+' -'+t,j%2?'#123883a8':'#f2f3e5ba',vary(.72,1.45));
        }
        draw('M-43 -49 Q-54 -76 -28 -74 Q-40 -67 -33 -54 L-23 -36 Q-32 -39 -43 -49',light?water:lapis,ink,1.15);
      });
    }
    function blossom(x,y,s,tilt){
      place(x,y,tilt,s,s*.87,()=>{
        for(const [n,r,w,turn] of [[10,179,142,.18],[8,127,116,.54],[6,79,96,.17]]){
          for(let j=0;j<n;j++){
            petal(TAU*j/n+turn+vary(-.09,.09),r*vary(.87,1.13),w*vary(.88,1.1),rand()>.53,vary(-.26,.23));
          }
          c.translate(2,-8);
        }
        dot(0,0,37,ink);
        for(let j=0;j<21;j++){
          const a=TAU*j/21,r=vary(30,49),u=Math.cos(a)*r,v=Math.sin(a)*r;
          line('M0 0 L'+u+' '+v,pale,1.55);dot(u,v,3.7,white);
        }
        dot(0,0,19,white);
        for(let i=0;i<7;i++)dot(12*Math.sin(i*2.4),12*Math.cos(i*2.4),4.1,dark);
      });
    }
    function bud(x,y,s,tilt){
      place(x,y,tilt,s,s,()=>{
        petal(.08,92,60,true,.14);
        petal(-.38,75,53,false,-.08);
        petal(.39,72,49,true,.04);
        draw('M0 13 Q-25 -6 -34 -45 Q-18 -33 -8 -21 L-3 -42 Q1 -29 5 -26 L33 -50 Q20 -10 0 13Z',ink,dark,1.8);
        line('M-28 -36 L0 1 L22 -31 M-1 -7 L-3 -31',pale,1.7);
      });
    }
    function sprays(layer){
      const top=at(1.69),bottom=at(.458);
      repeat(3,top,bottom-top,()=>{
        c.scale(.1,.125);
        if(layer===0){
          vine('M-105 552 C-62 776 197 806 287 654 C373 508 233 411 433 268');
          vine('M430 273 C632 111 740 297 684 482 C614 717 877 781 926 575');
          vine('M932 568 C808 368 1081 315 919 143');
          vine('M559 140 C620 225 751 215 819 126 Q868 96 912 138');
          vine('M271 679 C353 509 554 706 596 505');
          vine('M295 525 C201 373 69 458 120 243 Q130 159 233 123');
          scroll(113,318,-1.51,1.27,-1);
          scroll(275,650,2.86,1.32,1);
          scroll(681,486,-.26,1.3);
          scroll(472,657,.67,1.01,1);
          scroll(617,175,-1.36,.97);
          scroll(870,320,2.69,.88,1);
          scroll(241,390,-2.4,.91,1);
          scroll(78,461,-1.99,.94,-1);
          scroll(334,667,.68,.89,-1);
          scroll(252,461,2.79,.72,-1);
          scroll(314,107,-2.32,.71,-1);
          scroll(469,96,-.67,.85,1);
          scroll(725,585,.67,1.11,-1);
          scroll(21,172,-1.08,.76,-1);
          scroll(644,675,.41,.78,1);
          // Slender return strokes and leaf stems, including those that
          // continue across the join between adjacent sprays.
          line('M319 363 Q319 290 366 257 M299 532 Q280 455 231 446 M316 565 Q333 535 329 490 M289 540 Q299 565 275 620 M319 588 Q306 611 267 644 M264 700 Q315 649 355 661 M300 504 Q306 466 358 459',ink,4);
          line('M281 154 Q348 92 408 141 M472 148 Q476 113 450 71 M565 192 C595 99 619 122 641 175 M212 141 Q232 121 239 118 M110 306 Q109 374 153 409 M320 653 Q448 507 475 668 M582 546 Q602 509 589 495 M600 646 Q568 602 516 607',ink,4);
          line('M673 536 Q695 569 735 589 M674 554 Q683 603 702 612 M621 654 Q686 727 759 666 M1001 200 Q969 211 942 189 M949 258 Q957 260 937 297 M933 417 Q899 428 911 367 M888 124 Q847 147 838 100 M754 177 Q764 170 777 137 M158 162 Q161 170 185 148',ink,4);
          line('M860 436 Q904 372 907 342 M704 236 Q710 145 750 164 M585 585 Q583 656 661 684 M660 621 Q661 669 699 675 M115 451 Q37 487 11 422 M105 161 Q97 133 128 80 Q84 105 68 82 M698 400 Q713 380 699 337',lapis,3.2);
          for(const [x,y] of [[163,508],[407,489],[737,259],[574,700],[760,602],[302,138],[79,294],[45,178],[819,394]]){
            for(let i=0;i<6;i++){
              const r=rand()*21,a=rand()*TAU;
              dot(x+Math.sin(a)*r,y+Math.cos(a)*r,vary(1.7,4.2),rand()<.5?ink:blue);
            }
          }
          return;
        }
        if(layer===1){
          // Growth follows each bend of the vine. A few pale leaves turn
          // their backs, while the tips of the dark leaves overlap the next stem.
          for(const a of [
            [121,243,-1.05,159,.84,1],[170,154,-.6,145,1.02,-1],
            [114,330,.12,144,1.19,1],[149,405,2.84,121,1,-1],
            [298,517,3.29,162,1.19,1],[309,586,-.56,184,1.28,-1],
            [255,702,2.93,142,1.01,1],[269,684,.36,158,1.31,-1],
            [482,612,-2.01,153,.88,1],[508,608,-.85,128,1,-1],
            [590,530,-1.39,117,.72,1],[539,618,.83,152,.96,1],
            [686,472,-.67,166,1.18,-1],[699,347,.05,151,1.13,1],
            [665,536,1.49,140,1.02,-1],[742,671,.14,160,1.1,-1],
            [742,667,.71,109,.87,1],[904,417,-1.42,125,1,-1],
            [941,254,-2.89,130,1.18,-1],[937,207,.51,111,1,1],
            [761,169,-1.17,126,.94,-1],[842,112,2.02,116,.82,1],
            [392,129,-2.55,126,.83,-1],[510,146,-.71,147,.94,-1],
            [85,118,-.96,88,.82,1],[115,454,-2.64,113,.92,-1],
            [623,657,2.04,76,.8,-1],[391,624,2.35,75,.91,1],
            [678,575,-.21,98,.75,-1],[271,632,2.87,82,.76,1],
            [713,191,-.98,105,.92,-1]
          ])leaf(...a);
          return;
        }
        blossom(443,271,vary(.99,1.1),vary(-.5,.25));
        blossom(942,558,.86,vary(-.1,.75));
        bud(914,147,1.09,.28);
        bud(222,126,.88,.62);
        bud(594,520,.88,.42);
        bud(477,663,.84,2.84);
      });
    }
    sprays(0);sprays(1);sprays(2);

    // Ruyi heads follow the shoulder, rendered as reserves in a cobalt band.
    function cloud(){
      const shape='M-1 0 H101 V38 Q85 26 81 41 Q104 50 87 68 Q81 73 69 72 Q60 74 50 97 Q40 74 31 72 Q19 73 13 68 Q-4 50 19 41 Q15 26 -1 38Z';
      draw(shape,wash(0,0,0,98,ink,dark,lapis,ink));
      line('M0 44 Q8 37 14 39 Q-7 52 10 71 C25 84 33 65 50 101 C67 65 75 84 90 71 Q107 52 86 39 Q92 37 100 44',ink,1.4);
      for(let j=0;j<2;j++){
        place(j?100:0,0,0,j?-1:1,1,()=>{
          line('M50 86 Q42 66 28 66 C7 66 9 44 24 46 C35 47 32 59 26 57',white,1.8);
          draw('M48 68 Q39 51 27 41 Q10 25 4 30 C15 10 40 21 48 68Z',white);
          line('M14 25 Q26 22 38 42 Q26 33 23 33',ink,1.45);
          dot(31,16,2.3,pale);
        });
      }
      draw('M50 13 Q40 30 50 52 Q60 30 50 13',white);
      dot(50,68,3.5,white);
    }
    let y=at(2.005),end=at(1.736);
    strings(y-7,-1);
    repeat(14,y,end-y,cloud,.5);
    strings(at(1.715));
    // Upright lotus lappets above the foot and pendant petals at the neck.
    function lappet(){
      draw('M3 97 L4 39 Q5 26 31 19 Q44 15 50 1 Q56 15 69 19 Q95 26 96 39 L97 97Z',wash(0,0,0,99,ink,blue,dark),dark,2.1);
      draw('M12 95 V42 Q10 32 31 25 Q47 20 50 12 Q53 20 69 25 Q90 32 88 42 V95Z',white,dark,1.4);
      draw('M50 88 Q4 47 50 23 Q96 47 50 88',wash(0,25,0,89,ink,blue,ink));
      line('M50 84 V29 M35 44 L50 61 L65 44 M35 58 L50 74 L65 58',pale,1.7);
      for(const x of [23,77]){
        dot(x,76,4.6,ink);dot(x,86,2.4,lapis);dot(x,37,2.2,lapis);
      }
      line('M0 90 V12',ink,1.2);
    }
    y=at(.422);end=at(.16);strings(y-7,-1);
    repeat(20,y,end-y,lappet,.5);
    strings(end+1);ring(at(.091),4);ring(at(.048),4);ring(at(.025),5);
    ring(H-1.4,3,'#b88f62');
    y=at(2.13);end=at(2.304);
    repeat(12,y,end-y,lappet,.5);strings(y+5);ring(end-1,5);ring(end-8,2.5);
    ring(at(2.332),3);ring(at(2.363),8,dark);ring(at(2.382),3);
    // Key fret below the collar.
    const a=at(2.109)+8,b=at(2.005)-29;
    ring(a,2);ring(b,2);
    repeat(27,a,b-a,()=>line('M-6 82 H43 V22 H12 V58 H27 M43 22 H94 V82 H61 V46 H78',ink,6));
    // Pigment granulation: mottling at two scales and fine iron specks.
    const grain=document.createElement('canvas');grain.width=256;grain.height=155;
    const gc=grain.getContext('2d'),noise=gc.createImageData(256,155);
    for(let i=0;i<noise.data.length;i+=4){
      noise.data[i]=noise.data[i+1]=noise.data[i+2]=rand()*255;
      noise.data[i+3]=255;
    }
    gc.putImageData(noise,0,0);
    c.globalCompositeOperation='overlay';c.globalAlpha=.28;c.drawImage(grain,0,0,W,H);
    c.globalAlpha=.21;
    for(let i=0;i<9;i++)for(let j=0;j<9;j++)c.drawImage(grain,i*W/9,j*H/9,W/9,H/9);
    c.globalCompositeOperation='source-over';
    for(let i=0;i<7800;i++){
      c.globalAlpha=vary(.07,.24);
      dot(rand()*W,rand()*H,vary(.23,1.04),rand()<.26?'#895738':dark);
    }
    return sheet;
  }

  // Revolve a complete section, with a continuous normal through the lip
  // and a separate clay bottom inside the foot. UV origin is at the back.
  function body(T){
    const base=[[0,.067],[.28,.067],[.339,.064],[.362,.054],[.37,.038],[.371,.011],[.377,.002],[.384,0]];
    const path=base.concat(outer);
    const rim=path.length-1;
    const inner=(...p)=>curve(path,...p);
    inner(5,.206,2.4,.199,2.395,.197,2.381);
    inner(7,.192,2.333,.161,2.326,.161,2.179);
    inner(7,.161,2.113,.185,2.078,.231,2.061);
    inner(11,.315,2.029,.443,2,.555,1.932);
    inner(10,.667,1.864,.732,1.759,.732,1.566);
    inner(10,.732,1.45,.712,1.294,.672,1.132);
    inner(12,.608,.864,.463,.439,.421,.261);
    inner(8,.398,.161,.367,.127,.32,.125);
    path.push([0,.125]);
    const sections=128,pos=[],norm=[],uv=[],indices=[];
    function tangent(i,j){
      const x=path[j][0]-path[i][0],y=path[j][1]-path[i][1],d=Math.hypot(x,y)||1;
      return [x/d,y/d];
    }
    for(let i=0;i<path.length;i++){
      const [r,y]=path[i],lo=tangent(Math.max(0,i-1),i),hi=tangent(i,Math.min(i+1,path.length-1));
      const dx=lo[0]+hi[0],dy=lo[1]+hi[1],len=Math.hypot(dx,dy)||1;
      const v=i<base.length?0:i>rim?1:1-row(i-base.length)/H;
      for(let j=0;j<=sections;j++){
        const u=j/sections,phi=(u-.5)*TAU,s=Math.sin(phi),c=Math.cos(phi);
        pos.push(r*s,y,r*c);
        norm.push(dy*s/len,-dx/len,dy*c/len);
        // Barely perceptible wandering in the brushed lines, periodic at the seam.
        const dr=.00048*Math.sin(phi*11+v*23)+.00033*Math.sin(phi*21-v*53);
        uv.push(u,v+dr*Math.sin(Math.PI*v));
        if(i&&j){
          const n=i*(sections+1)+j,l=n-1,b=n-sections-1,a=b-1;
          if(path[i-1][0])indices.push(a,b,l);
          if(r)indices.push(b,n,l);
        }
      }
    }
    const g=new T.BufferGeometry();
    for(const [k,arr,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(arr,size));
    g.setIndex(indices);
    const start=(base.length*6-3)*sections,end=(rim*6-3)*sections;
    g.addGroup(0,start,1);g.addGroup(start,end-start,0);g.addGroup(end,indices.length-end,2);
    return g;
  }
  window.makePorcelain=function makePorcelain(THREE){
    const map=new THREE.CanvasTexture(paint());
    map.colorSpace=THREE.SRGBColorSpace;
    map.wrapS=THREE.RepeatWrapping;map.anisotropy=4;
    map.name='Cobalt peonies • underglaze';
    const glaze=new THREE.MeshPhysicalMaterial({map,roughness:.31,metalness:0,clearcoat:.52,clearcoatRoughness:.19,ior:1.49});
    const foot=new THREE.MeshStandardMaterial({color:0xd7bfa1,roughness:.75});
    const inside=new THREE.MeshPhysicalMaterial({color:0xe5eee6,roughness:.36,clearcoat:.28,clearcoatRoughness:.24,vertexColors:true});
    const geo=body(THREE),p=geo.getAttribute('position'),colors=[];
    for(let i=0;i<p.count;i++){
      const depth=Math.max(0,2.4-p.getY(i));
      const a=.034+.966*Math.exp(-6.9*depth);
      colors.push(a,a,a);
    }
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    const vessel=new THREE.Mesh(geo,[glaze,foot,inside]);vessel.name='Glazed meiping';
    vessel.castShadow=vessel.receiveShadow=true;
    const root=new THREE.Group();root.name='Porcelain';root.add(vessel);
    return root;
  };
})();
