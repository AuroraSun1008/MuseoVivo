// The same cutout stays in register with the two illustrated surroundings.
// No pixels or dimensions in the collection photograph itself are changed.
window.scaleStudy=(()=>{
 'use strict';
 let stage, frame=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const limit=v=>Math.max(0,Math.min(1,v));
 const ease=v=>v*v*(3-2*v);
 const ink='#15182e',pink='#ff806f',gold='#ffdc48',mint='#53cfad',milk='#fff7e2';
 const outline=[
  '372,24 510,22 510,65 373,66','373,64 389,65 389,128 373,134','503,64 510,65 511,132 503,132','373,128 511,126 511,134 504,157 382,159 373,135',
  '431,133 453,133 454,252 432,252',
  '284,158 306,158 324,179 325,252 284,252',
  '567,178 579,157 601,157 601,252 567,252',
  '284,249 601,248 601,271 584,281 303,281 284,272',
  '377,271 509,271 480,324 467,347 417,348 404,324',
  '308,462 443,272 580,462 551,462 443,311 336,462',
  '87,276 112,276 151,284 246,452 218,465 193,463',
  '649,450 744,281 780,272 803,272 697,462 673,462',
  '133,463 162,410 192,463','698,462 727,409 757,463',
  '52,431 109,424 109,462 52,462','787,423 841,429 841,461 787,461',
  '29,462 52,458 109,455 169,452 245,451 317,452 309,461 337,461 346,457 443,455 546,457 551,461 580,461 571,451 647,450 782,453 841,456 865,462 865,484 29,484',
  '397,483 492,483 457,518 433,519','433,483 455,483 456,618 433,618',
  '151,483 215,483 278,588 256,618 235,628',
  '680,483 739,483 656,628 628,617 617,588',
  '276,588 618,588 636,617 630,638 261,638 254,615',
  '61,603 118,568 172,656 118,696',
  '730,655 778,570 835,606 779,699',
  '110,699 255,615 261,638 121,717','635,615 786,704 775,722 630,638',
  '158,696 212,665 278,770 254,820 229,817',
  '684,671 738,702 663,823 639,821 622,772',
  '335,637 555,637 555,820 533,820 533,750 358,749 358,818 337,818',
  '358,748 379,748 402,773 396,815 358,817','518,749 533,749 533,817 496,816 493,774',
  '228,820 253,816 265,788 337,788 338,818 396,815 397,807 496,807 496,816 555,820 555,789 629,789 640,820 663,820 666,830 667,886 227,884'
 ].map(points=>'<polygon points="'+points+'"/>').join('');
 const layer=(cls,art)=>'<svg aria-hidden="true" class="ps-'+cls+'" viewBox="0 0 880 900" fill="'+ink+'">'+art+'</svg>';
 const defs='<svg width="0" height="0" aria-hidden="true"><defs>'+
   '<clipPath id="ps-contour" clipPathUnits="objectBoundingBox">'+outline.replaceAll('<polygon','<polygon transform="scale('+1/880+' '+1/900+')"')+'</clipPath>'+
   '<pattern id="ps-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="'+ink+'"/><circle cx="12" cy="12" r="2.4" fill="'+ink+'"/></pattern>'+
   '<pattern id="ps-stripes" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(36)"><rect width="8" height="19" fill="'+ink+'"/></pattern>'+
   '<pattern id="ps-pane" width="30" height="36" patternUnits="userSpaceOnUse"><path fill="'+ink+'" d="M3 3h13v22H3z"/><path fill="'+milk+'" d="M5 5h9v5H5z"/></pattern></defs></svg>';
 const ornaments=layer('shapes',`
  <circle cx="430" cy="378" r="367" fill="${gold}"/>
  <circle cx="103" cy="225" r="147" fill="url(#ps-dots)"/>
  <path d="M625 115l215 67-165 152z" fill="${mint}"/>
  <path d="M639 73l215 67-165 152z" fill="url(#ps-stripes)"/>
  <path d="M-115 74l38-30 38 40 38-30 38 40 38-30" fill="none" stroke="${ink}" stroke-width="13"/>
  <circle cx="829" cy="390" r="42" fill="#f25339"/><circle cx="791" cy="379" r="26" fill="none" stroke="${ink}" stroke-width="6"/>
  <path d="M80 307a207 207 0 1 0 0 414z" fill="#fa583f"/>
  <path d="M103 385a194 194 0 0 0 0 388" fill="url(#ps-stripes)"/>
  <path fill="none" stroke="${ink}" stroke-width="8" d="M910 144v48m-24-24h48M181 36v43m-21-21h43"/>
  <path d="M808 514l38-30 38 40 38-30 38 40 38-30" fill="none" stroke="${ink}" stroke-width="12"/>
 `);
 const furniture=layer('home',`
  <ellipse cx="444" cy="890" rx="417" ry="18" fill="${ink}" opacity=".27"/>
  <g stroke="${ink}" stroke-width="5">
   <path fill="none" d="M96 810 Q40 705-55 648 M95 810Q80 582 28 533 M94 818Q148 717 174 707"/>
   <path fill="${mint}" d="M66 672Q-39 614-4 493Q88 533 66 672ZM60 748Q-38 752-98 620Q5 620 60 748ZM111 791Q114 683 202 695Q195 770 111 791Z"/>
   <path d="M-53 663l110 81M15 543l51 129m47 113l55-60"/>
   <path fill="${milk}" d="M9 795H174Q158 894 93 894Q24 894 9 795Z"/>
   <path fill="url(#ps-dots)" d="M9 795H174Q158 894 93 894Q24 894 9 795Z"/>
   <path d="M811 889h154l-7-13H823Z"/><path stroke-width="10" d="M890 873V609"/>
   <circle cx="890" cy="682" r="29" fill="${gold}"/>
   <path d="M788 676l64-108h74l64 108z" fill="${pink}"/>
   <path d="M825 676l50-108M920 677l-17-109M890 555v13M944 677v57"/><circle cx="944" cy="737" r="8"/>
  </g>
 `);
 const books=layer('books',`<g stroke="${ink}" stroke-width="4">
    <path fill="${milk}" d="M253 451V338h24v113z"/><path d="M256 356h21m-21 9h21m-21 76h21"/>
    <path fill="${pink}" d="M277 451v-93h29v93z"/>
    <path fill="#5069e8" d="M308 348l27-10 34 95-27 10z" transform="translate(-5 0) rotate(32 326 396)"/>
    <path fill="${ink}" d="M511 576h100v12H511z"/><path fill="${milk}" d="M500 558h103v18H500z"/>
    <path fill="${pink}" d="M520 540h92v18h-92z"/>
    <path d="M530 520a22 22 0 1 1 44 0v18h-44z" fill="${mint}"/>
   </g>`);
 function tower(x,y,w,color,top){
   const h=920-y;
   return `<g transform="translate(${x},${y})" stroke="${ink}" stroke-width="4">
    <path fill="${ink}" d="M0 0L32 -19H${w+32}v${h}l-32 19H0z"/>
    ${top||''}<path fill="${color}" d="M0 0H${w}V${h}H0Z"/>
    <rect x="12" y="17" width="${w-24}" height="${h-40}" fill="url(#ps-pane)" stroke="none"/>
    <path d="M-6 0v-12h${w+12}V0Z" fill="${milk}"/>
   </g>`;
 }
 const blocks=layer('buildings',`
  <path d="M-1080 905V617h180V527h135v165h70V389h69V294h51v95h65v274h245V487h61V345h106v156h40v100h143v-145h92v-89h80v152h356V451h131V322h25V196h77v125h34v190h136V323h141v194h134V368h280v537Z" fill="#9098dd"/>
  ${tower(-570,555,234,pink)}
  ${tower(-328,305,189,milk,'<path d="M12-12v-93H177v93Z" fill="'+mint+'"/><circle cx="95" cy="-60" r="28" fill="'+gold+'"/><path d="M95 -81v21l11 16" fill="none"/>')}
  ${tower(-150,599,142,gold)}
  ${tower(-35,710,187,mint)}
  ${tower(711,714,148,milk)}
  ${tower(842,483,188,pink,'<path d="M0-12l94-134 94 134z" fill="'+milk+'"/><circle cx="94" cy="-58" r="26"/>')}
  ${tower(1050,297,167,mint)}
  ${tower(1155,641,215,gold)}
  <path fill="${milk}" d="M-464 135q8-37 56-30c6-82 110-83 130-16q68-6 70 46ZM769 132q11-40 55-36c19-73 109-70 131 7q35-2 48 29Z"/>
  <path fill="none" stroke="${ink}" stroke-width="5" d="M49 167q29 0 40 23q11-23 40-23M137 105q20 0 30 17q11-17 30-17"/>
 `);
 const glass=layer('glass',`
   <path fill="${ink}" d="M426 23l14-92 14 92Z"/><circle cx="440" cy="-67" r="9" fill="#f43930"/>
   <path stroke="${ink}" stroke-width="5" fill="${milk}" d="M380 129V30H503V129Z M362 455V343H523V455Z M282 590V483H616V590Z M376 804V738H512V804Z"/>
   <path fill="url(#ps-pane)" d="M390 116V36H493V116Z M370 446V355H512V446Z M296 584V502H601V584Z M389 800V750H499V800Z"/>
   <path fill="${ink}" d="M406 240v-82h74v82Z"/>
   <path fill="${mint}" d="M414 240v-74h26v74Zm34 0v-74h25v74Z"/>
   <path fill="#ea6f65" d="M361 456v-46l82-97 80 97v46Z"/>
   <circle cx="443" cy="407" r="32" fill="${milk}" stroke="${ink}" stroke-width="6"/>
   <path fill="none" stroke="${ink}" stroke-width="5" d="M443 385v22l17 9"/>
 `);
 const tree=(x,h)=>`<g transform="translate(${x} 899) scale(${h})" stroke="${ink}" stroke-width="5"><path fill="${mint}" d="M0-61C-59-61-51-177 0-205C48-177 59-61 0-61Z"/><path d="M0 0V-161M0-103l23-29M0-118l-20-22" fill="none"/></g>`;
 const people=(x,c,s)=>`<g transform="translate(${x} 902) scale(${s})"><path d="M-7-32l-7 32h7l7-22 5 22h8L5-33Z"/><circle cy="-62" r="8"/><path fill="${c}" stroke="${ink}" stroke-width="3" d="M-14-31l5-21H6l10 21Z"/></g>`;
 const street=layer('street',`
  ${tree(94,.86)}${tree(158,.55)}${tree(821,1)}${tree(1052,.7)}${tree(-164,1)}
  <path d="M-1800 901H2600" stroke="${ink}" stroke-width="6"/>
  ${people(249,pink,.82)}${people(283,gold,.62)}${people(724,milk,.75)}${people(745,mint,.82)}${people(-39,gold,.91)}
  <path fill="${ink}" d="M368 893v-66h141v66z"/><path fill="${gold}" d="M380 893v-54h53v54Zm63 0v-54h53v54Z"/>
  <path stroke="${ink}" stroke-width="4" d="M687 898V730h61"/><path d="M729 746a24 23 0 0 1 48 0z"/>
  <circle cx="754" cy="748" r="10" fill="${gold}"/>
 `);
 const taxi=layer('taxi',`
  <g transform="translate(287 893)" stroke="${ink}" stroke-width="5">
   <path fill="${gold}" d="M0 13V-17h27l22-33h63l24 32 24 7v24z"/>
   <path fill="${milk}" d="M123-18H42l15-24h44z"/><path d="M81-42v24M68-57h21"/>
   <circle cx="30" cy="12" r="14"/><circle cx="125" cy="12" r="14"/>
   <circle fill="${milk}" cx="30" cy="12" r="4"/><circle fill="${milk}" cx="125" cy="12" r="4"/>
   <path stroke-dasharray="7" d="M49-3h60"/>
  </g>`);
 const blimp=`<svg class="ps-blimp" aria-hidden="true" viewBox="0 0 410 160">
  <g fill="${milk}"><path d="M-40 58q8-23 35-18c6-41 64-43 69-8q28-3 39 26Z"/><path d="M312 151q9-33 54-27c2-39 63-44 78-7l22 34Z"/></g>
  <path stroke="${ink}" stroke-dasharray="5 6" fill="none" stroke-width="1.6" d="M-24 104C163 203 215-18 87 86C50 121 163 110 218 86"/>
  <g stroke="${ink}" stroke-width="2.3" transform="translate(229 82) rotate(-12)">
   <path d="M33 16h38l-5 16H41Z" fill="${gold}"/><path d="M-7 0l-8-20 31 9v22l-31 9Z" fill="${mint}"/>
   <ellipse cx="55" rx="58" ry="23" fill="${pink}"/><path d="M3-4Q52-28 109-3L109 3Q48 15 3 3Z" fill="${milk}"/>
   <path d="M37-18q23 12 0 36M57-18q23 12 0 36M77-16q23 12 0 31" fill="none"/>
   <path d="M45 27h4m4 0h4m4 0h4" stroke-width="4"/>
  </g></svg>`;
 const switcher=(v,label,d)=>`<button type="button" aria-pressed="${!v}" value="${v}"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true"><path d="${d}"/></svg>${label}</button>`;
 function mount(sky){
  if(stage?.sky===sky)return;
  cancelAnimationFrame(frame);
  const field=sky.querySelector('.scene-field'),art=field.querySelector('.sky-art');
  const title=sky.querySelector('h2 button');
  if(title && title.textContent==='Postmodernism')title.innerHTML='Post<wbr>modern<wbr>ism';
  const content=document.createElement('div');
  content.className='ps-space';
  content.innerHTML=defs+'<div class="ps-curtain"></div><div class="ps-ground"></div><div class="ps-asphalt"></div>'+blimp+'<div class="ps-model">'+ornaments+blocks+furniture+glass+
  '<div class="ps-object"></div>'+books+street+taxi+'</div><div class="ps-wedge"></div>';
  content.querySelector('.ps-object').append(art);
  field.prepend(content);
  const chooser=document.createElement('div');
  chooser.className='ps-chooser';
  chooser.setAttribute('role','group');
  chooser.setAttribute('aria-label',t('观察尺度','Viewing scale'));
  chooser.innerHTML=switcher(0,t('室内','Room'),'M3 21V8L12 2 21 8V21H3ZM9 21V13H15V21')+
   switcher(1,t('城市','City'),'M2 21V10H9V21ZM9 21V3H17V21ZM17 21V13H22V21ZM12 7H14M12 11H14M12 15H14');
  sky.append(chooser);
  stage={sky,chooser,controls:[...chooser.children],manual:null,city:0,last:null,local:0};
  chooser.addEventListener('click',e=>{
   const button=e.target.closest('button');
   if(!button||sky!==stage.sky)return;
   const from=stage.city,target=+button.value,start=performance.now();
   if(target===from && stage.manual===null)return;
   stage.manual=target;
   cancelAnimationFrame(frame);
   const run=now=>{
    const k=reduced.matches?1:limit((now-start)/610);
    render(from+(target-from)*ease(k));
    if(k<1&&sky.isConnected)frame=requestAnimationFrame(run);
    else if(!reduced.matches&&stage.auto===target)stage.manual=null;
   };
   run(start);
  });
  sky.classList.add('ps-ready');
  move(0);
 }
 function render(city){
  const {sky,local,controls,manual}=stage;
  stage.city=city;
  const selected=manual??Number(city>=.5);
  if(selected!==stage.last){
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    stage.last=selected;
  }
  sky.style.setProperty('--ps-city',city.toFixed(4));
  const drive=(city-1)*.82-.11+limit((local-.55)/.7)*.48;
  sky.style.setProperty('--ps-drive',drive.toFixed(4));
 }
 function move(local){
  if(!stage)return;
  const {sky,chooser}=stage;
  stage.local=reduced.matches?0:local;
  if(local>1.55||local<-.16||reduced.matches!==stage.reduce){
    stage.manual=null;
    stage.reduce=reduced.matches;
    cancelAnimationFrame(frame);
  }
  const shift=ease(limit((stage.local-.24)/.37));
  sky.style.setProperty('--ps-shift',shift.toFixed(4));
  const inside=stage.local>-.2&&stage.local<1.13;
  if(chooser.inert===inside){
    chooser.inert=!inside;
    sky.classList.toggle('ps-away',!inside);
  }
  // As soon as the scroll and the chosen view agree, hand control back.
  stage.auto=ease(limit((stage.local-.22)/.56));
  if(!reduced.matches&&stage.manual===stage.auto&&stage.city===stage.auto)stage.manual=null;
  if(stage.manual===null)render(stage.auto);
 }
 return {mount,move};
})();
