// Kokoro v1.0, 24 kHz mono. Only fixed asset URLs are fetched. Words stay in this worker.
'use strict';
(() => {
  const revision = '1939ad2a8e416c0acfeecc08a694d14ef25f2231';
  const modelHash = 'fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478';
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(self.location.hostname);
  const url = local ? new URL('model/model_quantized.onnx', self.location.href).href
    : 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/' + revision + '/onnx/model_quantized.onnx';
  // The file ID is fixed in voice-cast.json. Only numbered Kokoro speaker IDs are valid.
  const voiceID = /^z[mf]_[0-9]{3}$/;
  const vocab = {";": 1, ":": 2, ",": 3, ".": 4, "!": 5, "?": 6, "—": 9, "…": 10, "\"": 11, "(": 12, ")": 13, "“": 14, "”": 15, " ": 16, "̃": 17, "ʣ": 18, "ʥ": 19, "ʦ": 20, "ʨ": 21, "ᵝ": 22, "ꭧ": 23, "A": 24, "I": 25, "O": 31, "Q": 33, "S": 35, "T": 36, "W": 39, "Y": 41, "ᵊ": 42, "a": 43, "b": 44, "c": 45, "d": 46, "e": 47, "f": 48, "h": 50, "i": 51, "j": 52, "k": 53, "l": 54, "m": 55, "n": 56, "o": 57, "p": 58, "q": 59, "r": 60, "s": 61, "t": 62, "u": 63, "v": 64, "w": 65, "x": 66, "y": 67, "z": 68, "ɑ": 69, "ɐ": 70, "ɒ": 71, "æ": 72, "β": 75, "ɔ": 76, "ɕ": 77, "ç": 78, "ɖ": 80, "ð": 81, "ʤ": 82, "ə": 83, "ɚ": 85, "ɛ": 86, "ɜ": 87, "ɟ": 90, "ɡ": 92, "ɥ": 99, "ɨ": 101, "ɪ": 102, "ʝ": 103, "ɯ": 110, "ɰ": 111, "ŋ": 112, "ɳ": 113, "ɲ": 114, "ɴ": 115, "ø": 116, "ɸ": 118, "θ": 119, "œ": 120, "ɹ": 123, "ɾ": 125, "ɻ": 126, "ʁ": 128, "ɽ": 129, "ʂ": 130, "ʃ": 131, "ʈ": 132, "ʧ": 133, "ʊ": 135, "ʋ": 136, "ʌ": 138, "ɣ": 139, "ɤ": 140, "χ": 142, "ʎ": 143, "ʒ": 147, "ʔ": 148, "ˈ": 156, "ˌ": 157, "ː": 158, "ʰ": 162, "ʲ": 164, "↓": 169, "→": 171, "↗": 172, "↘": 173, "ᵻ": 177};
  const modelSize = 92361116;
  const packs = new Map();
  let session, chain = Promise.resolve();

  async function bytes(source, size, report) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 90000);
    try {
      const response = await fetch(source, {signal:ctrl.signal, credentials:'omit', referrerPolicy:'no-referrer'});
      if (!response.ok) throw Error('Voice asset HTTP ' + response.status);
      if (report && response.body?.getReader) {
        // The pinned model length is known even for CORS responses without Content-Length.
        const model = new Uint8Array(size);
        const reader = response.body.getReader();
        let loaded = 0, previous = -1;
        try {
          for (;;) {
            const {value, done} = await reader.read();
            if (done) break;
            if (loaded + value.byteLength > size) throw Error('Unexpected voice asset size');
            model.set(value, loaded);
            loaded += value.byteLength;
            const percent = Math.floor(loaded / size * 100);
            if (percent !== previous) {
              previous = percent;
              report({stage:'download', loaded, total:size});
            }
          }
        } finally { reader.releaseLock(); }
        if (loaded !== size) throw Error('Incomplete voice asset');
        return model.buffer;
      }
      const data = await response.arrayBuffer();
      if (data.byteLength !== size) throw Error('Incomplete voice asset');
      return data;
    } finally { clearTimeout(timer); }
  }
  async function verify(data) {
    if (!data || data.byteLength !== modelSize) return false;
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    return Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') === modelHash;
  }
  async function modelBytes(report) {
    let cache;
    try {
      cache = await caches.open('museovivo-kokoro-v1-q8');
      const entry = await cache.match(url);
      if (entry) {
        const data = await entry.arrayBuffer();
        if (await verify(data)) return data;
        await cache.delete(url);
      }
    } catch { /* A private tab may have no persistent cache. */ }
    const model = await bytes(url, modelSize, report);
    report?.({stage:'init'});
    if (!await verify(model)) throw Error('Invalid voice model');
    if (cache) {
      try { await cache.put(url, new Response(model)); } catch { /* Storage is optional. */ }
    }
    return model;
  }
  async function init(report) {
    if (!self.ort) importScripts('./vendor/ort.wasm.min.js');
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmPaths = new URL('vendor/', self.location.href).href;
    ort.env.logLevel = 'error';
    const model = await modelBytes(report);
    return ort.InferenceSession.create(new Uint8Array(model), {
      executionProviders:['wasm'], enableCpuMemArena:false, enableMemPattern:false
    });
  }
  function prepare(report) {
    return session ||= init(report).catch(e => { session = null; throw e; });
  }
  function loadPack(name) {
    if (!packs.has(name)) packs.set(name, bytes('./styles/' + name + '.bin', 510*256*4)
      .then(buffer => new Float32Array(buffer))
      .catch(e => { packs.delete(name); throw e; }));
    return packs.get(name);
  }
  async function phonemes({phones, text, lang}) {
    if (typeof phones === 'string') return phones;
    if (typeof text !== 'string' || !text.trim() || text.length > 2000) throw Error('Invalid speech text');
    if (lang === 'zh') {
      if (!self.phonemizeZH) importScripts('./zhphones.js');
      return self.phonemizeZH(text);
    }
    if (lang === 'en') {
      if (!self.phonemizeEN) importScripts('./enphones.js');
      return self.phonemizeEN(text, false);
    }
    throw Error('Invalid speech language');
  }
  function split(raw) {
    if (typeof raw !== 'string' || raw.length > 6000) throw Error('Invalid phones');
    // Use exactly the v1.0 alphabet. Keep tone arrows and stress markers intact.
    let s = Array.from(raw.replace(/\s+/gu, ' ')).filter(c => vocab[c] !== undefined).join('').trim();
    const parts = [];
    while (s) {
      let cut = Math.min(s.length, 500);
      if (cut < s.length) {
        for (const separators of ['.?!…',',;:—',' ', '↓→↘↗']) {
          let k = cut;
          while (k && !separators.includes(s[k - 1])) k--;
          if (k > 0) { cut = k; break; }
        }
      }
      const piece = s.slice(0, cut).trim();
      if (/[\p{L}]/u.test(piece)) parts.push(piece);
      s = s.slice(cut).trimStart();
    }
    if (!parts.length) throw Error('No pronounceable words');
    return parts;
  }
  async function generate(req, report) {
    const {voice,speed=1} = req;
    if (typeof voice !== 'string' || !voiceID.test(voice)) throw Error('Invalid actor voice');
    if (!Number.isFinite(speed) || speed < 0.6 || speed > 1.6) throw Error('Invalid voice speed');
    const chunks = split(await phonemes(req));
    const [engine, style] = await Promise.all([prepare(report),loadPack(voice)]);
    report?.({stage:'synth'});
    const audio = [];
    let length = 0;
    for (const ps of chunks) {
      const ids = BigInt64Array.from([0,...Array.from(ps, c=>vocab[c]),0], BigInt);
      const out = await engine.run({
        input_ids:new ort.Tensor('int64', ids, [1, ids.length]),
        style:new ort.Tensor('float32', style.slice((ps.length-1)*256,ps.length*256), [1,256]),
        speed:new ort.Tensor('float32', Float32Array.of(speed), [1])
      });
      const wave = out[engine.outputNames[0]].data;
      if (!(wave instanceof Float32Array) || !wave.length || !wave.every(Number.isFinite)) throw Error('Invalid audio');
      audio.push(wave);
      length += wave.length;
    }
    if (audio.length === 1) return audio[0];
    const samples = new Float32Array(length);
    let offset=0;
    for (const chunk of audio) { samples.set(chunk, offset); offset += chunk.length; }
    return samples;
  }
  self.onmessage = ({data}) => {
    // WASM inference is sequential even if multiple guests answer at once.
    chain = chain.then(async () => {
      const report = data.trackProgress ? progress => self.postMessage({id:data.id, progress}) : null;
      if (data.prepare) {
        await prepare(report);
        self.postMessage({ready:true});
        return;
      }
      const samples = await generate(data, report);
      self.postMessage({id:data.id, samples}, [samples.buffer]);
    }).catch(err => self.postMessage({id:data.id, error:String(err.message || 'Speech unavailable')}));
  };
})();
