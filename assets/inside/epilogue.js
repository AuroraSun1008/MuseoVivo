// An independent interlude keeps direct links and focus on the working table.
(() => {
  'use strict';
  const recap=document.getElementById('recap'),salon=document.getElementById('salon');
  if(!recap||!salon||document.querySelector('.mv-invitation'))return;

  const scene=document.createElement('section');
  scene.className='mv-invitation';
  scene.innerHTML=`
    <div class="mv-invite-pin">
      <div class="mv-dusk"></div>
      <div class="mv-invite-copy">
        <h2>An invitation</h2>
        <p>Which question followed you out of the gallery?</p>
      </div>
      <button class="mv-envelope" data-go="salon" aria-label="Join the conversation">
        <svg viewBox="0 0 512 344" aria-hidden="true">
          <defs>
            <linearGradient id="mv-linen" x2=".97" y2=".22">
              <stop stop-color="#ac6d34"/><stop offset=".06" stop-color="#d49d5c"/><stop offset=".22" stop-color="#ebc182"/>
              <stop offset=".74" stop-color="#f3d499"/><stop offset="1" stop-color="#d5a05e"/>
            </linearGradient>
            <linearGradient id="mv-flap" x1=".1" y1=".1" x2=".58" y2="1">
              <stop stop-color="#fce7b2"/><stop offset=".2" stop-color="#f5da9d"/><stop offset=".8" stop-color="#d9a259"/><stop offset="1" stop-color="#bd763a"/>
            </linearGradient>
            <linearGradient id="mv-fold" x1=".38" y1=".3" x2=".69" y2=".98">
              <stop stop-color="#e7b36c"/><stop offset=".55" stop-color="#f6d599"/><stop offset=".96" stop-color="#eab46e"/><stop offset="1" stop-color="#aa6e39"/>
            </linearGradient>
            <radialGradient id="mv-wax" cx=".35" cy=".17" r=".78">
              <stop stop-color="#fb7650"/><stop offset=".24" stop-color="#ca3720"/><stop offset=".75" stop-color="#8f170e"/><stop offset=".93" stop-color="#721009"/><stop offset="1" stop-color="#ab2e15"/>
            </radialGradient>
            <filter id="mv-fibres" color-interpolation-filters="sRGB" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence baseFrequency=".22 .32" numOctaves="3" type="fractalNoise" seed="381"/>
              <feColorMatrix type="saturate" values=".15"/>
              <feComposite in2="SourceGraphic" operator="arithmetic" k2=".35" k3="1" k4="-.18"/>
              <feComposite in2="SourceGraphic" operator="in"/>
            </filter>
            <filter id="mv-pressed" x="-32%" y="-32%" width="164%" height="174%">
              <feDropShadow dx="1" dy="6" stdDeviation="4" flood-color="#501809" flood-opacity=".68"/>
            </filter>
          </defs>
          <g filter="url(#mv-fibres)">
            <path fill="#673219" d="M14 23L496 19L501 328L495 334L14 332L11 329Z"/>
            <path fill="url(#mv-linen)" stroke="#e2af70" stroke-width="3" d="M13 17Q245 12 495 17L499 326Q253 322 12 329Z"/>
            <path fill="url(#mv-fold)" stroke="#a76435" stroke-width="2" d="M13 326L19 302L238 147L280 146L489 302L498 326Z"/>
            <path fill="none" stroke="#fff3c7" stroke-width="2" d="M18 308L190 185M342 196L488 304"/>
            <path fill="#693211" opacity=".44" d="M14 26L493 21L473 65L256 221L27 62Z"/>
            <path fill="url(#mv-flap)" stroke="#ffe8ac" stroke-width="2" d="M13 16Q231 12 495 16L479 52Q413 97 263 205Q254 212 247 206L29 52Z"/>
            <path d="M27 23H482L473 44L255 197L37 45ZM35 28H475L469 41L255 191L41 42Z" fill="none" stroke="#9c622d" stroke-width="1.5" opacity=".65"/>
            <path fill="#944e1c" opacity=".62" d="M191 56Q253 58 255 31Q258 58 320 56Q258 58 256 78Q252 57 191 56"/>
            <path fill="none" stroke="#a6652c" stroke-width="1.4" d="M183 54Q234 58 246 43M264 43Q277 58 328 54M227 318H30L41 292M295 318H482L473 294"/>
          </g>
          <g transform="translate(255 184)" filter="url(#mv-pressed)">
            <path fill="url(#mv-wax)" stroke="#6e150a" stroke-width="2" d="M0-61Q11-63 23-55Q34-53 40-45L53-34Q62-20 59-9Q67 6 57 19Q58 34 40 44Q30 58 18 56Q5 66-8 60Q-21 62-32 50Q-50 48-53 30Q-69 16-62 1Q-67-17-55-27Q-49-50-32-51Q-17-62 0-61"/>
            <circle r="46" fill="url(#mv-wax)" stroke="#821509" stroke-width="6"/>
            <circle r="43" fill="none" stroke="#f79656" stroke-width="2.4"/>
            <circle r="37" fill="none" stroke="#75200d" stroke-width="1.8" stroke-dasharray="1 4"/>
            <path d="M-5-53Q-38-53-50-26M-56-12Q-60 8-53 15M53 16Q44 44 15 52" fill="none" stroke="#fda268" stroke-width="3" stroke-linecap="round"/>
            <use href="#icon-mark" x="-25" y="-24" width="50" height="50" color="#6b100a"/>
            <use href="#icon-mark" x="-25" y="-26" width="50" height="50" color="#ffd898"/>
          </g>
        </svg>
      </button>
    </div>`;
  salon.before(scene);

  const root=document.documentElement;
  const copy=scene.querySelector('.mv-invite-copy'), letter=scene.querySelector('.mv-envelope');
  function language(){
    const zh=root.lang.startsWith('zh');
    copy.firstElementChild.textContent=zh?'一封邀约':'An invitation';
    copy.lastElementChild.textContent=zh?'走出展厅，哪个问题还留在你心里？':'Which question followed you out of the gallery?';
    letter.setAttribute('aria-label',zh?'入座，开始交谈':'Join the conversation');
  }
  language();
  new MutationObserver(language).observe(root,{attributes:true,attributeFilter:['lang']});

  const pin=scene.querySelector('.mv-invite-pin'), motion=matchMedia('(prefers-reduced-motion:reduce)');
  const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  const variable=(name,value)=>pin.style.setProperty('--mv-'+name,value.toFixed(4));
  let pending=false;
  function draw(){
    pending=false;
    const {top,bottom,height}=scene.getBoundingClientRect(), unit=pin.offsetHeight;
    const visible=unit>0&&top<innerHeight&&bottom>0;
    root.classList.toggle('mv-invite-top',visible&&top<68&&bottom>unit*.12);
    root.classList.toggle('mv-invite-foot',visible&&top<unit*.90);
    if(motion.matches){pin.removeAttribute('style');return}
    if(!visible)return;
    // The first unit reveals the arch from under the paper, then the
    // invitation rises past the lettering while the scene is pinned.
    const step=-top/unit, stay=(height-unit)/unit;
    const enter=ease(1+step), depart=ease((step-.03)/(stay+.22));
    const lift=ease((step+.69)/.74), settle=ease((step-.07)/(stay+.38));
    variable('cancel',Math.max(0,top)/unit);
    variable('in',enter);
    variable('out',depart);
    variable('lift',lift);
    variable('settle',settle);
    variable('title',1-ease((depart-.23)/.37));
    variable('caption',1-ease((depart-.49)/.33));
    variable('light',ease((step+1)/(stay+1.85)));
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
  // A native Tab jump can target the envelope's previous, off-screen pose.
  letter.addEventListener('focus',()=>{
    if(!letter.matches(':focus-visible'))return;
    requestAnimationFrame(()=>{
      if(document.activeElement!==letter)return;
      const top=scene.getBoundingClientRect().top;
      if(top>0||top < -pin.offsetHeight*.52){
        scrollBy({top:top+(motion.matches?0:pin.offsetHeight*.12),behavior:'instant'});
      }
      draw();
    });
  });
  addEventListener('resize',schedule,{passive:true});
  addEventListener('scroll',schedule,{passive:true});
  new ResizeObserver(schedule).observe(document.querySelector('main'));
  motion.addEventListener('change',schedule);
  draw();
})();
