// The paper sits on both sides of each figure. All coordinates are in the
// illustration's own 1402 × 1122 space, including on small screens.
(()=>{
  const paper='#fff3d8', ink='#161418';
  function layer(side,front,art) {
    const target=document.querySelector('.figure.'+side+' img');
    target.insertAdjacentHTML(front?'afterend':'beforebegin',
      `<svg class="paper-cut" aria-hidden="true" viewBox="0 0 1402 1122">${art}</svg>`);
  }
  // Bend both long sides of a checkerboard ribbon separately. An ivory
  // underprint keeps the seam between adjoining cells free of hairlines.
  function checks(start,end,columns) {
    const xy=(u,v)=>start(u).map((a,i)=>(a+(end(u)[i]-a)*v).toFixed(2)).join(',');
    const row=(u,v,d)=>Array.from({length:5},(_,i)=>xy(u+d*i/4,v));
    const tile=(u,v,w,h)=>'M'+[...row(u,v,w),...row(u+w,v+h,-w)].join('L')+'Z';
    let white='',black='';
    for(let i=0;i<columns;i++){
      white+=tile(i/columns,0,1/columns,1);
      for(let j=i%2;j<4;j+=2)black+=tile(i/columns,j/4,1/columns,.25);
    }
    return `<path d="${white}" fill="${paper}" stroke="${paper}" stroke-width="1.6"/><path d="${black}" fill="${ink}"/>`;
  }
  const wave=u=>Math.sin(u*6.5);
  layer('left',false,`
    <defs><pattern id="mv-cyan" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle r="8" cx="11" cy="11" fill="#79e1de"/></pattern></defs>
    <g class="dots"><circle cx="803" cy="199" r="205" fill="url(#mv-cyan)"/>
      <path d="M297 572L830 257 811 311 277 691Z" fill="#ff502d"/></g>
    <g class="cut-ink">${checks(u=>[80+717*u,263-96*wave(u)],u=>[70+737*u,456-115*wave(u)],17)}</g>`);
  layer('left',true,`
    <g class="check">${checks(u=>[82+795*u,835-253*u-83*wave(u)],u=>[130+692*u,1016-356*u-90*wave(u)],21)}</g>`);
  layer('right',false,`
    <defs><pattern id="mv-dots" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx="12" cy="12" r="8" fill="${ink}"/></pattern></defs>
    <g class="disc"><circle cx="640" cy="220" r="341" fill="#ffbf12"/>
      <path d="M640 -121A341 341 0 0 1 640 561Z" fill="url(#mv-dots)"/>
      <path d="M618 -149H658V254H618Z" fill="#ff4829"/></g>
    <g class="dots"><path d="M721 107L1328 -101 1392 53 802 264Z" fill="#fa492c"/>
      <circle fill="url(#mv-dots)" cx="991" cy="566" r="277"/></g>`);
  layer('right',true,`
    <g class="cut-ink"><path d="M941 402L1435 101 1453 255 1006 476Z" fill="${paper}"/>
      <path d="M941 402L1435 101 1453 255 1006 476Z" fill="url(#mv-dots)"/>
      <path d="M820 571L1358 278 1401 347 874 616Z" fill="#ff4327"/>
      <circle cx="1054" cy="467" r="95" fill="#ffc118"/></g>`);
})();
