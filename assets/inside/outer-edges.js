// Stationery and a curtain for the lobby and salon. None of these masks are
// applied to a work of art, a control, or a container with interactive content.
(() => {
  'use strict';
  const artists=document.getElementById('artists');
  const recap=document.getElementById('recap');
  const dusk=document.querySelector('.mv-invitation');
  const salon=document.getElementById('salon');
  if(!artists||!recap||!dusk||!salon)return;
  const svg=(w,h,content)=>'url("data:image/svg+xml,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'+content+'</svg>'
  )+'")';

  // Uneven, non-repeating profiles. The slower variations are the large
  // breaks in the sheet. The short ones suggest fibres along the edge.
  function tear(seed,length,knots,strength=1,vertical=false){
    let i=0;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
    const noise=[[63,13],[23,9],[7,6],[2,4],[1,3]].map(([stride,amplitude])=>{
      const v=Array.from({length:3+Math.ceil(length/stride)},rand);
      return x=>{
        const p=x/stride,j=Math.floor(p);
        return (v[j]+(v[j+1]-v[j])*(p-j))*amplitude;
      };
    });
    const points=[];
    for(let x=0;x<=length;x++){
      while(i<knots.length-2&&x>knots[i+1][0])i++;
      const [x0,y0]=knots[i],[x1,y1]=knots[i+1];
      const base=y0+(y1-y0)*(x-x0)/(x1-x0);
      const y=Math.round(base+strength*noise.reduce((v,f)=>v+f(x),0));
      points.push(vertical?y+','+x:x+','+y);
    }
    return points;
  }
  function deckle(seed,profile){
    const line=tear(seed,1440,profile).join(' ');
    return svg(1440,160,'<path d="M0 161L'+line+'V161Z"/>');
  }
  const sheet=deckle(387,[[0,91],[71,105],[123,102],[170,108],[265,87],[280,79],[337,75],[377,48],[456,32],[550,37],[579,54],[649,55],[720,64],[783,93],[853,104],[944,106],[990,123],[1092,119],[1150,95],[1246,92],[1297,65],[1360,59],[1440,25]]);
  const lining=deckle(92,[[0,63],[71,77],[160,95],[218,80],[246,60],[314,59],[380,45],[474,52],[543,83],[635,96],[716,80],[802,79],[865,62],[980,59],[1015,70],[1119,73],[1223,62],[1273,32],[1365,45],[1440,60]]);
  for(const el of [artists,recap,dusk,salon])el.style.setProperty('--edge-sheet',sheet);
  const tooth=svg(157,157,'<filter id="tooth"><feTurbulence type="fractalNoise" baseFrequency=".24 .64" seed="27" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values=".1"/></filter><path d="M0 0H157V157H0Z" filter="url(#tooth)" opacity=".62"/>');
  for(const el of [artists,dusk,salon]){
    el.style.setProperty('--edge-lining',lining);
    el.style.setProperty('--edge-grain',tooth);
  }

  // One corner mask connects the irregular top and side of the salon page.
  const top=tear(317,840,[[0,57],[87,71],[144,56],[210,40],[295,53],[375,77],[410,71],[457,72],[527,55],[600,59],[655,31],[725,26],[840,44]],.86);
  const side=tear(811,1100,[[0,54],[157,50],[224,23],[320,31],[389,18],[427,27],[503,33],[542,40],[633,38],[663,26],[739,34],[788,17],[862,20],[915,29],[941,28],[1030,47],[1100,36]],.56,true);
  const bottom=tear(128,840,[[0,1082],[225,1092],[330,1088],[477,1091],[607,1082],[721,1088],[840,1070]],.39);
  salon.style.setProperty('--edge-corner',svg(840,1100,'<clipPath id="side"><polygon points="'+side.join(' ')+' 840,1100 840,0"/></clipPath><polygon clip-path="url(#side)" points="'+top.concat(bottom.reverse()).join(' ')+'"/>'));

  // The loose hem passes over the night scene, behind the paper. Each fold
  // has its own taper instead of copying a wave across the viewport.
  const hem='M-10-22H1448V8C1308 33 1219 62 1101 92C1047 107 935 118 894 143C829 180 663 223 548 228C462 232 417 276 344 274Q285 272 230 306C172 329 100 305 53 325Q25 343-10 328Z';
  const folds=[
    ['M-8 17Q157 306 436 263Q184 355-8 109Z','#15060b',.87],
    ['M-5 15Q93 113 169 148Q62 123-5 88Z','#cb6842',.32],
    ['M28 36C98 160 163 162 243 186Q103 185 28 36Z','#f1a16f',.34],
    ['M-1 91Q127 244 320 260Q159 277-1 159Z','#c34b27',.56],
    ['M-5 130C110 247 170 254 303 277Q134 292-5 181Z','#220712',.87],
    ['M-2 201Q82 282 221 289Q129 318-2 246Z','#de6537',.33],
    ['M102 -15C198 131 253 251 480 258Q219 225 151-18Z','#f29063',.22],
    ['M184 -18C197 46 249 181 531 210Q308 145 265-15Z','#210713',.88],
    ['M190 36C274 217 437 253 635 216Q311 279 190 36Z','#c8492a',.72],
    ['M257 13C337 133 421 195 707 174Q376 165 333-8Z','#e67f58',.35],
    ['M335-8C521 345 1030 22 1101 14Q577 212 422-8Z','#220712',.82],
    ['M391 56C577 187 699 126 795 125Q535 205 391 56Z','#f69465',.34],
    ['M505 86Q651 137 1025 12Q668 177 505 86Z','#b84528',.59],
    ['M499 225C791 190 1011 47 1168 21Q741 212 499 225Z','#e48158',.38],
    ['M588 218Q866 84 1168 50Q823 129 588 218Z','#2e070e',.72],
    ['M850 149Q1114 62 1278 23Q1162 83 850 149Z','#e27746',.29]
  ];
  const fabric=svg(1440,350,
   '<defs><linearGradient id="nap" x2=".8" y2=".5"><stop stop-color="#220c0e"/><stop offset=".39" stop-color="#742421"/><stop offset=".56" stop-color="#490e12"/><stop offset=".68" stop-color="#822619"/><stop offset="1" stop-color="#230710"/></linearGradient>'+
   '<filter id="pile" x="-5%" y="-10%" width="110%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".022 .08" numOctaves="3" seed="21" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" xChannelSelector="R" yChannelSelector="G" scale="13"/><feGaussianBlur stdDeviation="3.8"/></filter></defs>'+
   '<path fill="url(#nap)" d="'+hem+'"/><g filter="url(#pile)">'+
   folds.map(([d,fill,o])=>'<path fill="'+fill+'" opacity="'+o+'" d="'+d+'"/>').join('')+'</g>'+
   '<g fill="none" stroke="#c88f53"><path transform="translate(0 -6)" d="'+hem+'" stroke-width="8" opacity=".36"/><path transform="translate(0 -9)" d="'+hem+'" stroke="#ffda95" stroke-width="2.6" stroke-dasharray="4 2" opacity=".85"/><path transform="translate(0 -15)" d="'+hem+'" stroke-width="1.6" opacity=".67"/></g>');
  salon.style.setProperty('--edge-velvet',fabric);
  salon.style.setProperty('--edge-hem',svg(1440,350,'<path d="'+hem+'"/>'));
  salon.classList.add('has-outer-edge');

  // Only move the sheet edges while their seams are actually in view.
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=n=>Math.min(1,Math.max(0,n));
  let frame=0;
  function draw(){
    frame=0;
    const h=innerHeight||1;
    const seam=dusk.getBoundingClientRect().top/h;
    const table=salon.getBoundingClientRect().top/h;
    if(seam<1.1&&seam>-.35){
      const depth=motion.matches?1:.24+.76*clamp((seam+.03)*3);
      for(const el of [recap,dusk])el.style.setProperty('--edge-depth',depth.toFixed(3));
    }
    if(table<1.5&&table>-.42){
      salon.style.setProperty('--edge-draw',motion.matches?'1':(.48+.52*clamp(table*1.72)).toFixed(3));
    }
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw)}
  // Neither scroll work nor box reads are needed in the long gallery itself.
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){
      addEventListener('scroll',queue,{passive:true});
      addEventListener('resize',queue);
      queue();
    }else{
      removeEventListener('scroll',queue);
      removeEventListener('resize',queue);
    }
  },{rootMargin:'65% 0px'}).observe(dusk);
  motion.addEventListener('change',queue);
  draw();
})();
