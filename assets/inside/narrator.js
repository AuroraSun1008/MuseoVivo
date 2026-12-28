// Recorded guides and new replies share the same cast. No speechSynthesis or
// system voice fallback: installed voices vary across browsers and devices.
(() => {
  'use strict';
  // Invalidate all previous recordings together, including repeat visits on mobile.
  const release = 'cast28-v1';
  const root = typeof document.currentScript?.src === 'string'
    ? new URL('./', document.currentScript.src)
    : new URL('assets/inside/', location.href);
  const file = path => new URL(path + '?v=' + release,root).href;
  let cast, manifest, current, context, engine, busy, nextId = 0;
  let prepared = false;
  const recent = new Map();
  const notify = detail => window.dispatchEvent(new CustomEvent('gallery-reading',{detail}));

  async function load(path) {
    const res = await fetch(file(path));
    if (!res.ok) throw Error('Missing voice index');
    return res.json();
  }
  const ready = Promise.all([
    load('voice-cast.json').then(data => {cast = data}),
    load('../voices/manifest.json').then(data => {manifest = data}).catch(() => {manifest = {}})
  ]).catch(() => {});

  function key(lang, speaker, text) {
    let a = 2166136261, b = 0x9e3779b9;
    for (const byte of new TextEncoder().encode([lang,speaker,text.trim()].join('|'))) {
      a = Math.imul(a ^ byte,16777619) >>> 0;
      b = Math.imul(b ^ byte,16777619) >>> 0;
    }
    return a.toString(16).padStart(8,'0') + b.toString(16).padStart(8,'0');
  }

  function profile(speaker, lang) {
    if (!cast || !Object.hasOwn(cast,speaker)) return null;
    const {voice,speed} = cast[speaker];
    return {voice,speed:speed[lang === 0 ? 'zh' : 'en']};
  }

  function audio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!context || context.state === 'closed') context = new Audio();
    return context;
  }
  // Resume from an actual interaction, including on iOS, before a clip loads.
  function activate() {
    try {
      const ctx = audio();
      if (ctx.state !== 'running') ctx.resume().catch(()=>{});
    } catch { /* A captions-only device can still use the gallery. */ }
  }
  for (const name of ['pointerup','touchend','keydown','click']) {
    document.addEventListener(name,activate,{passive:true,capture:true});
  }

  function finish(job, error, cancelled = false) {
    if (job !== current) return;
    current = null;
    clearTimeout(job.timer);
    job.controller.abort();
    if (job.src) {
      job.src.onended = null;
      try {job.src.stop()} catch {}
      job.src.disconnect();
    }
    job.status?.('');
    if (job.playing) notify(false);
    if (!cancelled) job.done(error);
  }
  function cancel() { if (current) finish(current, false, true); }
  function limit(job,ms) {
    clearTimeout(job.timer);
    job.timer = setTimeout(()=>finish(job,true),ms);
  }

  function play(job,buffer) {
    return new Promise((resolve,reject)=>{
      if (current !== job) return resolve();
      const ctx = audio();
      if (ctx.state !== 'running') return reject(Error('Audio unavailable'));
      const src = job.src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(ctx.destination);
      src.onended = () => {
        src.disconnect();
        if (current === job) job.src = null;
        resolve();
      };
      limit(job,buffer.duration * 1000 + 10000);
      job.status?.('');
      if (!job.playing) {job.playing = true; notify(true)}
      src.start();
    });
  }

  // Only start the local speech engine for unrecorded lines. All text stays
  // inside the browser. Keep a small in-memory replay cache, never a journal.
  function resetEngine() {
    engine?.terminate();
    engine = null;
    prepared = false;
    if (busy) {
      clearTimeout(busy.timeout);
      busy.resolve(null);
      busy = null;
    }
  }
  function worker() {
    if (engine) return engine;
    const w = engine = new Worker(new URL('webvoice/voice-worker.js?v=voice-progress1',root).href);
    w.onerror = () => { if (w === engine) resetEngine(); };
    w.onmessage = ({data}) => {
      if (w !== engine || !busy || data.id !== busy.id) return;
      if (data.progress) {
        // Never show the next segment's preparation while the current one is audible.
        if (busy.job === current && !current.src) current.status?.(data.progress.stage, data.progress);
        return;
      }
      const {resolve,timeout} = busy;
      busy = null;
      clearTimeout(timeout);
      if (data.samples) prepared = true;
      resolve(data.samples || null);
    };
    return w;
  }
  async function synthesize(job,text,voice) {
    const cacheKey = [job.lang,job.speaker,voice.voice,voice.speed,text].join('|');
    if (recent.has(cacheKey)) return recent.get(cacheKey);
    // Do not queue stale slides behind a slow worker.
    if (busy) await busy.promise;
    if (current !== job) return null;
    const w = worker();
    const id = ++nextId;
    let resolve;
    const promise = new Promise(done=>{resolve=done});
    busy = {id,job,promise,resolve,timeout:setTimeout(resetEngine,95000)};
    w.postMessage({id,text,lang:job.lang,voice:voice.voice,speed:voice.speed,trackProgress:true});
    const samples = await promise;
    if (!samples || current !== job) return null;
    if (recent.size >= 12) recent.delete(recent.keys().next().value);
    recent.set(cacheKey,samples);
    return samples;
  }
  function chunks(text,lang) {
    const limit = lang === 'zh' ? 82 : 260;
    const first = lang === 'zh' ? 29 : 86;
    const result = [];
    let rest = text.trim();
    while (rest) {
      const max = result.length ? limit : first;
      let end = Math.min(max,rest.length);
      if (end < rest.length) {
        const s = rest.slice(0,end);
        for (const mark of [/[。？！!?]|\.(?=\s)/g,/[，；、：,;:]/g,/\s/g]) {
          const m = Array.from(s.matchAll(mark)).at(-1);
          if (m && m.index >= 5) {end=m.index+1;break}
        }
      }
      result.push(rest.slice(0,end).trim());
      rest = rest.slice(end).trimStart();
    }
    return result;
  }
  async function live(job,voice) {
    const segments = chunks(job.text,job.lang);
    let waiting = synthesize(job,segments[0],voice);
    for (let i=0;i<segments.length;i++) {
      if (current !== job) return;
      limit(job,100000);
      job.status?.(prepared ? 'synth' : 'model');
      const samples = await waiting;
      if (current !== job) return;
      if (!samples?.length) throw Error('No generated speech');
      const buffer = audio().createBuffer(1,samples.length,24000);
      buffer.copyToChannel(samples,0);
      if (i+1 < segments.length) waiting = synthesize(job,segments[i+1],voice).catch(()=>null);
      await play(job,buffer);
    }
  }
  async function read(job) {
    const ctx = audio();
    limit(job,14000);
    await Promise.all([ready,ctx.resume()]);
    if (current !== job) return;
    const voice = profile(job.speaker,job.lang === 'en' ? 1 : 0);
    if (!voice || !manifest || !job.text.trim()) throw Error('Missing cast or line');
    const name = manifest[key(job.lang, job.speaker, job.text)];
    if (name) {
      let clip;
      const pending = setTimeout(()=>{
        if (current === job) job.status?.('clip');
      }, 350);
      try {
        const res = await fetch(file('../voices/'+name),{signal:job.controller.signal});
        if (res.ok) clip = await ctx.decodeAudioData(await res.arrayBuffer());
      } catch { /* A broken recording can be read with the same actor locally. */ }
      finally { clearTimeout(pending); }
      if (current !== job) return;
      if (clip) return play(job,clip);
    }
    await live(job,voice);
  }
  function speak(text,language,done,speaker,status) {
    cancel();
    const job = current = {speaker,text,done,status,controller:new AbortController(),lang:language===0?'zh':'en'};
    read(job).then(()=>finish(job,false),()=>finish(job,true));
  }

  document.addEventListener('visibilitychange',()=>{
    if (!context || !current) return;
    if (document.hidden) context.suspend().catch(()=>{});
    else activate();
  });
  window.readAloud = {speak,cancel,profile,ready,available:()=>!!(window.AudioContext || window.webkitAudioContext)};
})();
