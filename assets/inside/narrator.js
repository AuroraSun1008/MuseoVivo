(() => {
  'use strict';

  // The same installed reading voice is used for every artist in a language.
  // Leaving voice unset can route text through a browser's network service.
  let synth;
  try { synth = window.speechSynthesis; } catch { /* speech disabled */ }
  const Utterance = window.SpeechSynthesisUtterance;
  const supported = !!(synth && Utterance && synth.getVoices && synth.speak && synth.cancel);
  let current = null;

  function installed() {
    if (!supported) return [];
    try { return synth.getVoices().filter(v => v.localService === true); }
    catch { return []; }
  }

  function choose(lang, voices) {
    const language = lang === 0 ? 'zh' : 'en';
    let best = null, score = -1;
    for (const voice of voices) {
      const tag = (voice.lang || '').replace(/_/g, '-').toLowerCase();
      if (tag.split('-')[0] !== language) continue;
      // Avoid the novelty and sound-effect voices bundled with some systems.
      if (/^(agnes novelty|albert|bad news|bahh|bells|boing|bubbles|cellos?|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i.test(voice.name)) continue;
      const preferred = /^(zh-(cn|hans|sg)|en-(us|gb))\b/.test(tag);
      const rank = (preferred ? 4 : 0) + (voice.default ? 2 : 0) + (/premium|enhanced/i.test(voice.name) ? 1 : 0);
      if (rank > score) { best = voice; score = rank; }
    }
    return best;
  }

  function available(lang = /^zh/i.test(document.documentElement.lang) ? 0 : 1) {
    return !!choose(lang, installed());
  }

  // Short chunks avoid long-utterance stalls. Keep natural punctuation when possible.
  function chunks(text, lang) {
    const result = [], limit = lang === 0 ? 42 : 128;
    const chars = Array.from(text.trim().replace(/\s+/g, ' '));
    let start = 0;
    while (start < chars.length) {
      let end = Math.min(chars.length, start + limit);
      if (end < chars.length) {
        let space = 0;
        for (let i = end; i > start + limit / 3; i--) {
          if (/[。！？；，、.!?;,]/.test(chars[i - 1])) { end = i; space = 0; break; }
          if (!space && chars[i] === ' ') space = i;
        }
        if (space) end = space;
      }
      const part = chars.slice(start, end).join('').trim();
      if (part) result.push(part);
      start = end;
    }
    return result;
  }

  function detach(job) {
    clearTimeout(job.timer);
    if (job.utterance) {
      job.utterance.onstart = job.utterance.onend = job.utterance.onerror = null;
      job.utterance = null;
    }
  }

  function stop(job, error, silent = false) {
    if (job !== current) return;
    current = null;
    const speaking = !!job.utterance;
    detach(job);
    // Invalidate the job before cancel(), which can dispatch an error synchronously.
    if (speaking) {
      try { synth.cancel(); } catch { /* already stopped */ }
    }
    if (job.paused) {
      try { synth.resume(); } catch { /* release our pause if possible */ }
    }
    if (!silent && typeof job.done === 'function') job.done(error);
  }

  function cancel() {
    if (current) stop(current, false, true);
  }

  function watch(job, ms) {
    clearTimeout(job.timer);
    job.remaining = ms;
    if (document.hidden) return;
    job.deadline = Date.now() + ms;
    job.timer = setTimeout(() => stop(job, true), ms);
  }

  function next(job) {
    if (current !== job || document.hidden) return;
    if (!job.parts.length) { stop(job, false); return; }
    if (!job.voice) {
      const voices = installed();
      job.voice = choose(job.lang, voices);
      if (!job.voice) {
        // Chromium may populate the voice list asynchronously on first use.
        if (!voices.length && job.retries-- > 0) {
          job.timer = setTimeout(() => next(job), 150);
        } else {
          stop(job, true);
        }
        return;
      }
    }
    try {
      const part = job.parts.shift();
      const utterance = new Utterance(part);
      job.utterance = utterance;
      utterance.lang = job.voice.lang.replace(/_/g, '-');
      utterance.voice = job.voice;
      utterance.rate = 1;
      utterance.pitch = 1;
      const valid = () => current === job && job.utterance === utterance;
      utterance.onstart = () => {
        if (valid()) watch(job, Math.min(30000, 6000 + part.length * (job.lang === 0 ? 520 : 165)));
      };
      utterance.onerror = () => { if (valid()) stop(job, true); };
      utterance.onend = () => {
        if (!valid()) return;
        detach(job);
        next(job);
      };
      watch(job, 10000);
      if (synth.paused) synth.resume();
      // Stay on the click stack for the first utterance, especially on Safari.
      synth.speak(utterance);
    } catch { stop(job, true); }
  }

  function speak(text, lang, done) {
    cancel();
    const parts = typeof text === 'string' ? chunks(text, lang) : [];
    const job = current = { parts, lang, done, retries: 12 };
    if (!supported || !parts.length) {
      job.timer = setTimeout(() => stop(job, true), 0);
      return;
    }
    next(job);
  }

  document.addEventListener('visibilitychange', () => {
    const job = current;
    if (!job || !supported || (!job.utterance && !job.parts.length && !job.voice)) return;
    clearTimeout(job.timer);
    if (document.hidden) {
      if (!job.utterance || job.paused) return;
      job.remaining = Math.max(1000, job.deadline - Date.now());
      job.paused = true;
      try { synth.pause(); } catch { stop(job, true); }
    } else {
      if (job.paused) {
        job.paused = false;
        try { synth.resume(); } catch { stop(job, true); return; }
      }
      if (job !== current) return;
      if (job.utterance) watch(job, job.remaining);
      else next(job);
    }
  });

  installed(); // Prime lazy voice lists before the visitor presses Play.
  window.readAloud = { available, speak, cancel };
})();

// On this Mac, the same system voices can be read by the local gallery server
// even when a browser's voice list is empty. No network TTS provider is used.
(() => {
 const native=window.readAloud;
 if(location.hostname!=='127.0.0.1'&&location.hostname!=='localhost')return;
 let track,controller,audio;
 const suspension=()=>{if(!track||!audio)return; if(document.hidden)audio.suspend().catch(()=>{});else audio.resume().catch(()=>{})};
 document.addEventListener('visibilitychange',suspension);
 function cancel(){
  native.cancel();
  controller?.abort();controller=null;
  if(track){track.onended=null;track.stop();track.disconnect();track=null}
 }
 async function speak(text,language,done){
  cancel();
  if(native.available(language))return native.speak(text,language,done);
  const ctrl=controller=new AbortController();
  try{
   const AC=window.AudioContext||window.webkitAudioContext;
   audio??=new AC();
   const unlock=audio.resume();
   const res=await fetch('/api/read',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text,lang:language?'en':'zh'}),signal:ctrl.signal});
   if(!res.ok)throw Error();
   const decoded=await audio.decodeAudioData(await res.arrayBuffer());await unlock;
   if(ctrl.signal.aborted)return;
   const src=track=audio.createBufferSource();src.buffer=decoded;
   src.connect(audio.destination);
   src.onended=()=>{if(src===track){src.disconnect();track=null;done(false)}};
   if(document.hidden)suspension();
   src.start();
  }catch{if(!ctrl.signal.aborted)done(true)}
 }
 window.readAloud={speak,cancel,available:native.available};
})();
