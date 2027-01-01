// Decorative hand-offs only. Invitation, roster, clue library and chat own all actions.
(() => {
  'use strict';
  const motion = window.galleryMotion;
  const artists = document.getElementById('artists');
  if (!artists || !motion) return;
  const active = new Set();
  function play(node, frames, duration, delay = 0) {
    if (!node || !node.animate || motion.matches) return;
    const run = node.animate(frames, { duration, delay, fill: 'backwards', easing: 'ease-out' });
    active.add(run);
    run.onfinish = run.oncancel = () => active.delete(run);
    return run;
  }
  function stamp(node, delay) {
    play(node, [
      { transform:'scale(1.45) rotate(-12deg)', opacity:0 },
      { transform:'scale(.92) rotate(2deg)', opacity:1, offset:.48 },
      { transform:'scale(1.05) rotate(-1deg)', offset:.72 },
      { transform:'none' }
    ], 360, delay);
  }
  // Keep the original buttons, accessible names and removal behavior intact.
  let selected = null;
  function mountParty() {
    const list = document.getElementById('companions');
    if (!list || list.firstElementChild?.classList.contains('guest-party')) return;
    const heads = [...list.querySelectorAll('[data-drop]')];
    if (!heads.length) return;
    const party = document.createElement('span');
    party.className = 'guest-party';
    party.innerHTML = `<span class="guest-stub" aria-hidden="true">
      <svg viewBox="0 0 146 316" fill="currentColor">
        <rect x="16" y="16" width="114" height="284" stroke="currentColor" stroke-width="4" fill="none"/>
        <use href="#icon-mark" x="32" y="34" width="82" height="82"/>
        <path d="M32 128h82" stroke="currentColor" stroke-width="4"/>
        <text x="72" y="223" text-anchor="middle" transform="rotate(-90 72 214)" font-family="monospace" font-size="30">004218</text>
      </svg></span>`;
    party.append(...heads);
    list.append(party);
    let delay = 0;
    for (const head of heads) {
      if (selected && !selected.has(head.dataset.drop)) {
        stamp(head, delay);
        delay += 55;
      }
    }
    selected = new Set(heads.map(head => head.dataset.drop));
  }
  mountParty();
  new MutationObserver(records => {
    if (records.some(({target}) => target === artists || target.id === 'companions')) mountParty();
  }).observe(artists, {childList:true, subtree:true});

  const center = r => ({ x:r.left + r.width / 2, y:r.top + r.height / 2 });
  const mix = (a,b,t) => a + (b - a) * t;
  function pose(x,y,size,rotation) {
    return `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${rotation}deg) scale(${size})`;
  }
  // The destination is sticky, so follow its actual position during the guided scroll.
  function followStub(piece) {
    const stub = document.querySelector('#companions .guest-stub');
    if (motion.matches || !stub) return;
    const r = piece.querySelector('rect[x="630"]')?.getBoundingClientRect();
    if (!r?.height) return;
    const start = center(r);
    const copy = stub.cloneNode(true);
    copy.classList.add('guest-flying');
    copy.style.height = stub.offsetHeight + 'px';
    document.body.append(copy);
    piece.style.visibility = 'hidden';
    stub.classList.add('in-transit');
    const scale = r.height * 316 / 284 / stub.offsetHeight;
    const begin = performance.now();
    const stop = new AbortController();
    let frame;
    function finish() {
      cancelAnimationFrame(frame);
      stop.abort();
      copy.remove();
      stub.classList.remove('in-transit');
    }
    function tick(now) {
      if (!stub.isConnected || motion.matches || document.querySelector('dialog[open]')) return finish();
      const dest = center(stub.getBoundingClientRect());
      const t = Math.min(1, Math.max(0, (now - begin) / 1290));
      const u = t*t*(3-2*t);
      const arc = Math.sin(t*Math.PI);
      copy.style.transform = pose(
        mix(start.x,dest.x,u) + arc*Math.min(48,innerWidth*.035),
        mix(start.y,dest.y,u) + arc*Math.min(85,innerHeight*.095),
        mix(scale,1,1-(1-t)**2), mix(-6,0,t) + arc*29
      );
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        finish();
        play(stub, [{scale:'1.14'},{scale:'1'}],210);
      }
    }
    for (const type of ['wheel','pointerdown','keydown','resize']) {
      window.addEventListener(type, finish, {signal:stop.signal, passive:true});
    }
    tick(begin);
  }
  const folio = document.querySelector('.mv-folio');
  if (folio) {
    const tear = folio.querySelector('.mv-tear');
    const arrival = new MutationObserver(() => {
      if (tear.hidden || motion.matches || folio.parentElement.hidden) return;
      arrival.disconnect();
      tear.classList.add('guest-glint');
      setTimeout(() => tear.classList.remove('guest-glint'), 950);
    });
    if (tear) {
      // A direct jump can reveal the whole flight without toggling the tear button.
      for (const node of [tear, folio.parentElement]) {
        arrival.observe(node, {attributes:true, attributeFilter:['hidden']});
      }
    }
    const torn = new MutationObserver(() => {
      const piece = folio.querySelector('.mv-stub-piece');
      if (!piece) return;
      torn.disconnect();
      arrival.disconnect();
      followStub(piece);
    });
    torn.observe(folio, {childList:true});
  }

  // Record the print before curator.js replaces the source DOM. Only animate
  // a confirmed delivery, never a cancelled drag or a blocked/busy reply.
  const salon = document.getElementById('salon');
  const modal = document.getElementById('curator');
  if (!salon || !modal) return;
  const current = '[data-clue][aria-pressed="true"]';
  let handoff, pending;
  function clearPrint() {
    cancelAnimationFrame(pending);
    handoff?.remove();
    handoff = null;
    for (const animation of active) animation.cancel();
    active.clear();
  }
  motion.addEventListener('change', clearPrint);
  window.addEventListener('resize', clearPrint);
  for (const type of ['pointerdown','keydown','wheel']) {
    window.addEventListener(type, clearPrint, {capture:true, passive:true});
  }
  function acknowledge(guest, delay) {
    const name = guest.querySelector('.salon-name') || guest;
    play(name, [
      { boxShadow:'0 0 0 0 #f2c27700' },
      { boxShadow:'0 0 0 3px #ffdd8c, 0 0 13px 5px #f2c27766', offset:.26 },
      { boxShadow:'0 0 0 8px #f2c27700' }
    ], 480, delay);
    play(guest.querySelector('.face'), [
      { translate:'0 0' }, { translate:'0 6%', offset:.42 }, { translate:'0 0' }
    ], 390, delay);
  }
  function transfer(source, destination, guest, dragged) {
    const r = destination?.getBoundingClientRect();
    if (!r?.width || r.bottom < 0 || r.top > innerHeight || motion.matches) return;
    const desk = destination.matches('.salon-print');
    const reply = destination === guest;
    const start = center(source.rect), to = center(r);
    const scale = destination.offsetWidth / 100;
    const frames = [{
      transform:pose(start.x,start.y,Math.max(.52, Math.min(source.rect.width,150)/100),-5),
      opacity:.94
    }];
    let duration = 510;
    if (guest) {
      const seat = guest.getBoundingClientRect();
      const hand = center(seat);
      hand.x += seat.width * .22;
      hand.y += seat.height * (desk ? .32 : .27);
      duration = (dragged ? 300 : 530) + (desk ? 300 : 0);
      const receive = dragged ? .22 : reply ? .78 : .5;
      acknowledge(guest, duration * receive);
      frames.push({
        transform:pose(hand.x,hand.y,Math.min(.83, seat.width*.45/100),11),
        offset:receive, opacity:1
      });
    }
    frames.push({
      transform:pose(to.x,to.y,reply ? .28 : scale,desk ? -7 : 0),
      opacity:reply ? 0 : 1
    });
    if (!reply) play(destination,[{opacity:0},{opacity:1}],100,duration-85);
    if (desk) {
      play(destination.nextElementSibling, [
        { transform:'translateX(-82%) rotate(-7deg)', opacity:0 },
        { transform:'translateX(3%) rotate(8deg)', opacity:1, offset:.8 },
        { transform:'rotate(6deg)', opacity:1 }
      ],320,duration-130);
    }
    const photo = document.createElement('span');
    photo.className = 'guest-print';
    photo.setAttribute('aria-hidden','true');
    photo.append(source.image);
    (modal.contains(destination) ? modal : document.body).append(photo);
    handoff = photo;
    const run = play(photo,frames,duration);
    const release = () => {
      photo.remove();
      if (handoff === photo) handoff = null;
    };
    if (run) run.finished.then(release, release);
    else release();
  }
  function prepare(event) {
    if (motion.matches || !Element.prototype.animate) return;
    const host = event.target.closest('#curator,#salon');
    if (!host) return;
    const dragged = event.type === 'pointerup';
    const button = dragged ? host.querySelector('.cv-target[data-receive]') :
      event.target.closest('[data-receive],[data-curate="talk"],[data-curate="clues"]');
    if (!button) return;
    const file = button.dataset.curate === 'clues';
    const talk = button.dataset.curate === 'talk';
    const item = file ? host.querySelector('.cv-jury') :
      dragged ? event.target.closest('[data-clue]') :
      host === salon ? salon.querySelector('#salon-clues:not([hidden]) ' + current +
        ', .salon-study:not([hidden]) ' + current) : modal.querySelector(current);
    const image = item?.querySelector('img,svg');
    if (!image) return;
    const start = dragged ? document.querySelector('.cv-ghost') :
      file ? image : item.querySelector('span, .salon-print');
    if (!start) return;
    let rect = start.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) rect = button.getBoundingClientRect();
    const source = { rect, image:image.cloneNode(true) };
    source.image.removeAttribute('loading');
    source.image.removeAttribute('style');
    if (image.matches('img')) source.image.removeAttribute('class');
    const id = item.dataset.clue;
    const recipient = button.dataset.receive;
    clearPrint();
    pending = requestAnimationFrame(() => {
      if (file) {
        const focus = modal.querySelector('.cv-strip ' + current);
        if (modal.open && focus) transfer(source,focus.querySelector('span'));
      } else if (host === modal && !talk) {
        const guest = modal.querySelector('[data-receive][aria-pressed="true"]');
        if (modal.open && guest?.dataset.receive === recipient && guest !== button) {
          transfer(source,guest,guest,dragged);
        }
      } else if (!modal.open) {
        const print = salon.querySelector('.salon-study:not([hidden]) [data-clue]');
        const guest = salon.querySelector('#tableGuests .speaking');
        if (!guest || (!talk && guest.dataset.receive !== recipient)) return;
        if (print?.dataset.clue === id && (talk || item.getAttribute('aria-pressed') !== 'true')) {
          transfer(source,print.querySelector('.salon-print'),talk ? null : guest,dragged);
        } else if (!print && image.matches('svg') && !salon.querySelector('.awaiting-clue')) {
          // Archive-only entries carry their book icon to the guest, with no invented print.
          transfer(source,guest,guest,dragged);
        }
      }
    });
  }
  for (const type of ['click','pointerup']) {
    window.addEventListener(type, prepare, {capture:true, passive:true});
  }
})();
