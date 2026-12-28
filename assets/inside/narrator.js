(() => {
  'use strict';

  // Only use local installed voices for dynamic text.
  // Leaving voice unset can route text through a browser's network service.
  let synth;
  try { synth = window.speechSynthesis; } catch { /* speech disabled */ }
  const Utterance = window.SpeechSynthesisUtterance;
  const supported = !!(synth && Utterance && synth.getVoices && synth.speak && synth.cancel);
  let current = null;

  // Each artist keeps one character in speech: a preferred installed voice,
  // a rate and a pitch. Voices are picked by name when they are installed,
  // so the same speaker always sounds the same, and different speakers differ
  // even when a Mac has only a few voices for a language.
  const characters = {
    vangogh: { zh: ['Tingting', 0.98, 0.86], en: ['Daniel', 0.98, 0.9] },   // intense, quick to change
    monet: { zh: ['Tingting', 0.86, 0.92], en: ['Daniel', 0.86, 0.96] },    // unhurried, warm
    cassatt: { zh: ['Meijia', 1.0, 1.0], en: ['Samantha', 1.0, 1.0] },      // crisp, dry, exact
    leonardo: { zh: ['Sinji', 0.92, 1.02], en: ['Samantha', 0.9, 1.02] },   // curious, measured
    vermeer: { zh: ['Sinji', 0.84, 0.96], en: ['Daniel', 0.88, 1.0] },      // quiet, careful
    hokusai: { zh: ['Tingting', 1.08, 0.98], en: ['Kathy', 1.06, 1.0] },    // lively craftsman
    kusama: { zh: ['Meijia', 1.1, 1.14], en: ['Kathy', 1.08, 1.16] },       // playful, quick
    kahlo: { zh: ['Meijia', 0.96, 1.06], en: ['Samantha', 0.96, 1.06] },    // passionate, direct
  };
  const pool = {
    zh: ['Tingting', 'Meijia', 'Sinji'],
    en: ['Samantha', 'Daniel', 'Kathy'],
  };
  const tones = [[0.92, 0.95], [1.04, 1.08], [0.98, 1.16], [0.88, 1.0], [1.08, 0.94]];

  function profile(speaker, lang) {
    const key = lang === 0 ? 'zh' : 'en';
    const named = characters[speaker]?.[key];
    if (named) return { voice: named[0], rate: named[1], pitch: named[2] };
    // Speakers without a written character get a stable pick from the same pool.
    let hash = 7;
    for (const ch of String(speaker || '')) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const [rate, pitch] = tones[hash % tones.length];
    return { voice: pool[key][(hash >>> 4) % pool[key].length], rate, pitch };
  }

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

  // Pre-rendered Kokoro lines (tools/tts/prerender.py), keyed by a hash of
  // lang|speaker|text so the page never sends visitor text anywhere.
  let clip = null;
  let prerendered = {};
  let pending = true, request = 0;
  const manifest = fetch('assets/voices/manifest.json?v=3b03897b')
    .then(r => (r.ok ? r.json() : {}))
    .then(m => { prerendered = m || {}; })
    .catch(() => {})
    .finally(() => { pending = false; });
  function hash32(str, seed) {
    let h = seed >>> 0;
    for (const b of new TextEncoder().encode(str)) h = Math.imul(h ^ b, 16777619) >>> 0;
    return h.toString(16).padStart(8, '0');
  }
  function prerenderedFile(text, lang, speaker) {
    if (!speaker || typeof text !== 'string') return null;
    const s = (lang === 0 ? 'zh' : 'en') + '|' + speaker + '|' + text.trim();
    const k = hash32(s, 2166136261) + hash32(s, 0x9E3779B9);
    return prerendered[k] ? 'assets/voices/' + prerendered[k] : null;
  }

  function cancel() {
    request++;
    if (current) stop(current, false, true);
    if (clip) { clip.onended = clip.onerror = null; clip.pause(); clip = null; }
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
      const language = job.lang === 0 ? 'zh' : 'en';
      // Browsers may list a voice under its localised name (婷婷 for Tingting).
      const alias = { Tingting: '婷婷', Meijia: '美佳', Sinji: '善怡' };
      const wanted = job.profile && [job.profile.voice, alias[job.profile.voice]];
      const named = wanted && voices.find(v => wanted.includes(v.name)
        && (v.lang || '').replace(/_/g, '-').toLowerCase().split('-')[0] === language);
      job.voice = named || choose(job.lang, voices);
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
      utterance.rate = job.profile?.rate ?? 1;
      utterance.pitch = job.profile?.pitch ?? 1;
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

  function speak(text, lang, done, speaker) {
    cancel();
    // A slow first page load must not skip the recording or revive a cancelled line.
    if (pending && speaker) {
      const id = request;
      Promise.race([manifest, new Promise(resolve => setTimeout(resolve, 3200))])
        .then(() => { if (id === request) playLine(text, lang, done, speaker); });
      return;
    }
    playLine(text, lang, done, speaker);
  }

  function playLine(text, lang, done, speaker) {
    const file = prerenderedFile(text, lang, speaker);
    if (file) {
      const el = clip = new Audio(file);
      // If the file cannot play, fall back to the device voice for this line.
      const live = () => { if (clip !== el) return; clip = null; el.onended = el.onerror = null; speakLive(text, lang, done, speaker); };
      el.onended = () => { if (clip !== el) return; clip = null; done(false); };
      el.onerror = live;
      el.play().catch(live);
      return;
    }
    speakLive(text, lang, done, speaker);
  }

  function speakLive(text, lang, done, speaker) {
    const parts = typeof text === 'string' ? chunks(text, lang) : [];
    const job = current = { parts, lang, done, retries: 12, profile: profile(speaker, lang) };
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
  window.readAloud = { available, speak, cancel, profile };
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
 async function speak(text,language,done,speaker){
  cancel();
  if(native.available(language))return native.speak(text,language,done,speaker);
  const ctrl=controller=new AbortController();
  const voice=native.profile(speaker,language);
  try{
   const AC=window.AudioContext||window.webkitAudioContext;
   audio??=new AC();
   const unlock=audio.resume();
   const res=await fetch('/api/read',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text,lang:language?'en':'zh',voice:voice.voice,rate:voice.rate}),signal:ctrl.signal});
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
 window.readAloud={speak,cancel,available:native.available,profile:native.profile};
})();

// Both system speech and the local fallback share the same music envelope.
(() => {
 const reader=window.readAloud;
 const notify=detail=>window.dispatchEvent(new CustomEvent('gallery-reading',{detail}));
 let active=false;
 function finish(){
  if(active){active=false;notify(false)}
 }
 window.readAloud={...reader,
  cancel(){reader.cancel();finish()},
  speak(text,language,done,speaker){
   active=true;notify(true);
   return reader.speak(text,language,error=>{finish();done(error)},speaker);
  }
 };
})();
