(() => {
  'use strict';
  const artists = document.getElementById('artists');
  const stage = document.querySelector('#lobby .stage');
  if (!artists || !stage || document.querySelector('.mv-flight')) return;
  const reduce = window.galleryMotion;
  const repeat = (n, f) => Array.from({length:n}, (_,i) => f(i)).join('');
  const node = document.createElement('div');
  node.className = 'mv-flight';
  node.hidden = true;


  // The aperture, sun and engraved ridges echo the landscape on the book jacket.
  const edge = 'M0 0H599a15 15 0 0 0 30 0H760' +
    repeat(20, ()=>'v3a4.9 4.9 0 0 0 0 9.8v3') +
    'H629a15 15 0 0 0-30 0H0' +
    repeat(20, ()=>'v-3a4.9 4.9 0 0 0 0-9.8v-3') + 'Z';
  const perforations = repeat(22,i=>'<circle cx="614" cy="'+(32+i*12)+'" r="2.35"/>');
  const rays = repeat(36,i=>'<path d="M140 125v-109" transform="rotate('+((i-18)*5)+' 140 153)"/>');
  const field = repeat(19,i=>'<path d="M22 '+(207+i*4)+'q46 -39 107 -12t121 -28"/>');
  const scrolls = repeat(10,i=>'<ellipse cx="132" cy="145" rx="113" ry="116" transform="rotate('+(i*18)+' 132 145)"/>');
  const smallMarks = repeat(12,i=>'<path d="M0 0l3 -6 3 6-3 6Z" transform="translate('+(36+i*19)+' 0)"/>');
  node.innerHTML = `<div class="mv-folio">
   <svg class="mv-slip" viewBox="0 0 760 316">
    <rect width="755" height="312" rx="2" fill="#154749"/>
    <g stroke="#ebbf78" fill="none">
     <rect x="12" y="12" width="731" height="288"/><rect x="16" y="16" width="723" height="280"/>
     <g transform="translate(0 8)" opacity=".75">${scrolls}</g>
     <g transform="translate(485 8)" opacity=".75">${scrolls}</g>
    </g>
    <path d="M557 0h49v359l-24-19-25 19Z" fill="#8b3827"/>
    <path d="M562 0v348l20-15 19 15V0" fill="none" stroke="#e2aa6d" stroke-width="2"/>
   </svg>
   <svg class="mv-gilt-paper" viewBox="0 0 760 316">
    <defs>
     <mask id="mv-punch"><path d="${edge}" fill="white"/><g fill="black">${perforations}</g></mask>
     <linearGradient id="mv-sheet" x2=".95" y2=".38">
      <stop stop-color="#e1c28e"/><stop offset=".22" stop-color="#fff1c9"/><stop offset=".65" stop-color="#fae9c0"/>
      <stop offset=".82" stop-color="#e9cb94"/><stop offset="1" stop-color="#f7e1b3"/>
     </linearGradient>
     <linearGradient id="mv-metal" x2=".91" y2=".36">
      <stop stop-color="#9a632b"/><stop offset=".34" stop-color="#f5d682"/><stop offset=".55" stop-color="#a46426"/><stop offset=".78" stop-color="#e2b86a"/><stop offset="1" stop-color="#995521"/>
     </linearGradient>
     <linearGradient id="mv-light">
      <stop stop-color="#4a1e0d" stop-opacity=".8"/><stop offset=".34" stop-color="#fffcdc" stop-opacity=".12"/>
      <stop offset=".49" stop-color="#fff" stop-opacity=".95"/><stop offset=".66" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".97" stop-color="#53200e" stop-opacity=".75"/>
     </linearGradient>
     <filter id="mv-fibres" x="0" y="0" width="1" height="1">
      <feTurbulence type="fractalNoise" baseFrequency=".41 .65" numOctaves="3" stitchTiles="stitch" seed="7"/>
      <feColorMatrix type="saturate" values="0"/>
     </filter>
     <clipPath id="mv-window"><path d="M51 256V142a89 89 0 0 1 178 0v114Z"/></clipPath>
     <g id="mv-corner" fill="none" stroke="#8f5229" stroke-width="1.7">
      <path d="M0 36Q0 0 36 0M0 21Q18 18 21 0M0 30Q19 26 26 14Q32 4 42 8"/>
      <path d="M5 5l9 1-8 8Z" fill="#8f5229"/>
     </g>
    </defs>
    <g mask="url(#mv-punch)">
     <rect width="760" height="316" fill="url(#mv-sheet)"/>
     <rect x="614" width="146" height="316" fill="#852c24"/>
     <rect x="18" y="16" width="575" height="284" fill="none" stroke="#833525" stroke-width="2"/>
     <rect x="24" y="22" width="563" height="272" stroke="#aa773d" fill="none"/>
     <use href="#mv-corner" x="24" y="22"/><use href="#mv-corner" transform="translate(587 22) scale(-1 1)"/>
     <use href="#mv-corner" transform="translate(24 294) scale(1 -1)"/><use href="#mv-corner" transform="translate(587 294) scale(-1)"/>
     <g clip-path="url(#mv-window)">
      <rect x="50" y="49" width="183" height="210" fill="#1c4747"/>
      <g stroke="#ffd48a" stroke-width=".92" opacity=".9">${rays}</g>
      <circle cx="140" cy="153" r="34" fill="url(#mv-metal)" stroke="#ffe4a1" stroke-width="2"/>
      <path d="M41 133L75 154L102 145L138 174L180 142L193 149L222 124L250 151V258H40Z" fill="#d19155"/>
      <path d="M43 167L77 151L112 178L150 188L186 159L210 160L239 149V268H39Z" fill="#f5d396"/>
      <path d="M37 167Q82 154 127 194T251 153V278H25Z" fill="#244742"/>
      <g fill="none" stroke="#e2af67" stroke-width="1.5">${field}</g>
      <path d="M19 209Q61 172 108 209T244 188V269H24Z" fill="#813225"/>
      <g fill="#ffde9a" transform="translate(1 231)">${smallMarks}</g>
     </g>
     <path d="M44 262V142a96 96 0 0 1 192 0v120ZM39 270h202M35 275h210" fill="none" stroke="#923d24" stroke-width="3"/>
     <path d="M48 258V142a92 92 0 0 1 184 0v116Z" fill="none" stroke="#a27134" stroke-width="2"/>
     <g color="#782d24">
      <text class="mv-print mv-en" x="411" y="82" font-size="22">INVITATION</text>
      <text class="mv-print mv-han" x="411" y="82" font-size="24">邀请函</text>
      <text class="mv-name" x="412" y="170" textLength="309" lengthAdjust="spacingAndGlyphs">Museo Vivo</text>
      <text class="mv-script mv-en" x="412" y="252">Art in Dialogue</text>
      <text class="mv-script mv-han" x="412" y="252" font-size="32">画外</text>
     </g>
     <g stroke="#aa6e28" fill="none" stroke-width="1.6">
      <path d="M269 196H391Q411 196 411 184Q411 196 433 196H554M276 201H390Q411 201 411 211Q411 201 431 201H548"/>
      <path d="M274 74h33m213 0h33M266 74l5 -4 5 4-5 4Z M552 74l5-4 5 4-5 4Z"/>
     </g>
     <path d="M411 183l4 10 11 4-11 3-4 11-4-11-10-3 10-4Z" fill="#893324"/>
     <g color="#ffe6a6">
      <rect x="630" y="16" width="112" height="284" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <rect x="635" y="21" width="102" height="274" fill="none" stroke="currentColor" opacity=".66"/>
      <use href="#icon-mark" x="655" y="36" width="62" height="62"/>
      <path d="M647 111H725" stroke="currentColor"/>
      <g transform="translate(686 201) rotate(-90)">
       <text class="mv-serial" x="0" y="-8">Nº 004218</text>
       <text class="mv-print" x="0" y="24" font-size="15">M · V</text>
      </g>
     </g>
     <rect width="760" height="316" filter="url(#mv-fibres)" opacity=".28" style="mix-blend-mode:multiply"/>
     <rect class="mv-foil" x="-115" width="1120" height="316" fill="url(#mv-light)"/>
    </g>
   </svg>
  </div>`;
  node.querySelectorAll('svg').forEach(svg=>svg.setAttribute('aria-hidden','true'));
  document.body.append(node);
  const paper = node.querySelector('.mv-folio');
  const key = document.getElementById('keyButton');
  const slip = node.querySelector('.mv-slip');
  const ticket = node.querySelector('.mv-gilt-paper');
  const ease = v => { const t = Math.max(0, Math.min(v, 1)); return t*t*(3-2*t); };
  let frame;
  function render() {
    frame = 0;
    const top = artists.getBoundingClientRect().top;
    const height = stage.offsetHeight;
    const p = 1-top/height;
    const fadeKey = ease(p/.19);
    key.style.setProperty('--key-visible',1-fadeKey);
    key.classList.toggle('spent',fadeKey>=.98);
    node.hidden = reduce.matches || p <= 0 || p >= .86;
    if (node.hidden) {
      if (artists.classList.contains('mv-turning')) {
        artists.classList.remove('mv-turning');
        artists.style.removeProperty('--mv-bend');
        artists.style.removeProperty('--mv-curl');
      }
      return;
    }
    artists.classList.add('mv-turning');
    const curl = Math.sin(p*Math.PI/.86);
    artists.style.setProperty('--mv-bend',1+.15*curl*Math.cos(6*p));
    artists.style.setProperty('--mv-curl',curl);
    const enter = ease(p/.39), exit = ease((p-.47)/.39);
    const small = innerWidth <= 850;
    const x = small ? 85-33*enter-21*exit : 86-29*enter-21*exit;
    const y = top-height*(.095+.05*(1-enter)-.04*exit);
    // The invitation opens from the moving key, using its real portrait/desktop layout.
    const rect = key.getBoundingClientRect();
    const join = ease(p/.35);
    const px = (rect.left+rect.width*.5)*(1-join) + (innerWidth*x/100)*join;
    const py = (rect.top+rect.height*.5)*(1-join) + y*join;
    const scale = .12+.88*enter-.71*exit;
    paper.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%) scale(${scale/2})`;
    paper.style.opacity = ease(p/.18)*(1-ease((p-.60)/.24));
    ticket.style.transform = `rotateZ(${-49+43*enter+26*exit}deg) rotateY(${56-62*enter-38*exit}deg) rotateX(${-45+50*enter+40*exit}deg)`;
    hit.hidden = p < .32 || p > .59;
    const lag = ease((p-.03)/.47)-ease((p-.49)/.30);
    slip.style.transform = `rotateZ(${-31+41*lag}deg) translate3d(${-9+11*lag}%,${17-15*lag}%,-120px) rotateX(${75-72*lag}deg)`;
  }
  const update = () => { if (!frame) frame = requestAnimationFrame(render); };
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  reduce.addEventListener('change',update);
  update();

  // Tear the stub off the ticket. A tap or a sideways drag starts the tear: the
  // paper keeps its left part, and a copy of the stub falls away along the seam.
  const seamAt = i => 80.8 + (i % 2 ? 0.9 : 0);
  const rows = 40;
  const seam = Array.from({length: rows + 1}, (_, i) => [seamAt(i), (i / rows) * 100]);
  const pct = pts => pts.map(([x, y]) => `${x}% ${y}%`).join(',');
  const keepPaper = `polygon(${pct([[0, 0], ...seam, [0, 100]])})`;
  const dropStub = `polygon(${pct([[seam[0][0], 0], [100, 0], [100, 100], ...seam.slice().reverse()])})`;
  const hit = document.createElement('button');
  hit.type = 'button';
  hit.className = 'mv-tear';
  hit.innerHTML = '<span class="stub-tip"><span class="mv-han">轻点或拖动，撕下票根</span><span class="mv-en">Tap or drag to tear off the stub</span> ↘</span>';
  paper.append(hit);
  let torn = false, start = null;
  function tear() {
    if (torn) return;
    torn = true;
    hit.remove();
    const base = ticket.style.transform;
    ticket.style.clipPath = keepPaper;
    stopScroll();
    if (reduce.matches) { go('artists'); return; }
    const piece = ticket.cloneNode(true);
    piece.removeAttribute('id');
    piece.setAttribute('aria-hidden', 'true');
    piece.classList.add('mv-stub-piece');
    piece.style.clipPath = dropStub;
    piece.style.transform = base;
    paper.append(piece);
    const fall=piece.animate([
      { transform: base, opacity: 1 },
      { transform: `${base} translate3d(16px,230px,0) rotate(24deg)`, opacity: 0 }
    ], { duration: 800, easing: 'cubic-bezier(.45,0,.75,.5)', fill: 'forwards' });
    fall.onfinish=()=>piece.remove();
    // Follow the torn edge into the guest list. A new gesture always wins.
    const cancel=new AbortController();
    const next=setTimeout(()=>{
      cancel.abort();
      if(inside.active||document.querySelector('dialog[open]'))return;
      cinematicScroll(scrollY+artists.getBoundingClientRect().top,920);
      artists.querySelectorAll('.guest:not([hidden]) .portrait').forEach((b,i)=>{
        if(i<6)b.animate([{opacity:0,transform:'translateY(32px) rotate(-4deg)'},{opacity:1,transform:'none'}],
          {duration:480,delay:420+i*58,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1)'});
      });
    },370);
    for(const event of ['wheel','pointerdown','keydown'])window.addEventListener(event,()=>{
      clearTimeout(next);cancel.abort();
    },{signal:cancel.signal,passive:true});
  }
  hit.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; });
  hit.addEventListener('pointercancel',()=>{start=null});
  hit.addEventListener('pointerup',()=>{start=null});
  hit.addEventListener('pointermove', e => {
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 28) tear();
  });
  hit.addEventListener('click', tear);

  // Observe confirmed changes only. A rejected invitation never gets a stamp.
  new MutationObserver(changes => {
    if (reduce.matches) return;
    for (const {target,oldValue} of changes) {
      if (!target.matches('[data-person]') || oldValue === target.getAttribute('aria-pressed')) continue;
      const tick = target.querySelector('.tick');
      if (!tick) continue;
      const adding = target.getAttribute('aria-pressed') === 'true';
      tick.querySelector('.mv-impression')?.remove();
      const stamp = document.createElement('span');
      stamp.setAttribute('aria-hidden','true');
      stamp.className = 'mv-impression' + (adding?'':' mv-withdraw');
      stamp.innerHTML = repeat(8,i=>'<i style="--a:'+(45*i)+'deg"></i>');
      tick.append(stamp);
      setTimeout(()=>stamp.remove(),550);
      tick.animate?.([
        {scale:1,rotate:'0deg'},
        {scale:adding?1.28:.74,rotate:adding?'-14deg':'16deg',offset:.34},
        {scale:1,rotate:'0deg'}
      ],{duration:360,easing:'cubic-bezier(.22,.65,.3,1)'});
    }
  }).observe(artists,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['aria-pressed']});
})();
