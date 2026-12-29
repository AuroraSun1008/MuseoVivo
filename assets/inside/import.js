// Personal works live entirely in this browser. Keep original image bytes in
// IndexedDB and issue fresh blob URLs for each page session.
(() => {
  'use strict';
  const store = 'works';
  const urls = new Map();
  let currentDB;
  function database() {
    if (!currentDB) {
      currentDB = new Promise((resolve,reject) => {
        const request = indexedDB.open('museo-vivo-personal',1);
        request.onupgradeneeded = () => request.result.createObjectStore(store,{keyPath:'id'});
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          db.onversionchange = () => { db.close(); currentDB = null; };
          db.onclose = () => { currentDB = null; };
          resolve(db);
        };
      }).catch(error => { currentDB = null; throw error; });
    }
    return currentDB;
  }
  async function transact(mode,operation) {
    const db = await database();
    return new Promise((resolve,reject) => {
      const tx = db.transaction(store,mode);
      const request = operation(tx.objectStore(store));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error || request.error);
    });
  }
  function forget(id) {
    const url = urls.get(id);
    if (url) URL.revokeObjectURL(url);
    urls.delete(id);
  }
  function record(item) {
    const {id,title,artist,width,height} = item;
    if (!urls.has(id)) urls.set(id,URL.createObjectURL(item.blob || new Blob([item.bytes], {type:item.mime})));
    const url = urls.get(id);
    return {
      id,title,artist,objectKind:['volume','design','vessel',''].includes(item.objectKind)?item.objectKind:undefined,date:'',museum:t('我的收藏','My collection'),source:'personal',
      url:'',image:url,thumb:url,medium:'',description:'',width,height,ratio:width/height
    };
  }
  async function list() {
    const items = await transact('readonly',s=>s.getAll());
    return items.sort((a,b)=>b.created-a.created).map(record);
  }
  async function remove(id) {
    if (typeof id!=='string' || !/^local_[a-z0-9]+$/.test(id)) return false;
    await transact('readwrite',s=>s.delete(id));
    forget(id);
    return true;
  }
  function newId() {
    const bytes = crypto.getRandomValues(new Uint8Array(12));
    return 'local_'+Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
  }

  // Check the signature before giving a file to the browser's raster decoder.
  // A renamed SVG or HTML document cannot become an active blob URL.
  async function raster(file) {
    const bytes = new Uint8Array(await file.slice(0,36).arrayBuffer());
    const header = String.fromCharCode(...bytes);
    let type = '';
    if (header.startsWith('\xff\xd8\xff')) type = 'image/jpeg';
    else if (header.startsWith('\x89PNG\r\n\x1a\n')) type = 'image/png';
    else if (header.startsWith('RIFF') && header.slice(8,12)==='WEBP') type = 'image/webp';
    else if (header.slice(4,8)==='ftyp' && /avif|avis/.test(header.slice(8))) type = 'image/avif';
    if (!type) throw new Error('Unsupported image');
    return file.slice(0,file.size,type);
  }

  const dialog = document.createElement('dialog');
  dialog.id = 'upload';
  dialog.setAttribute('aria-labelledby','upload-heading');
  document.body.append(dialog);
  const svg = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  const cross = svg('M5 5l14 14M5 19L19 5');
  const upload = svg('M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6');
  const arrow = svg('M2 12h19m-7-7 7 7-7 7');
  const vault = svg('M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3');
  let attempt = 0, preview = '', next = null, saving = false;
  const get = selector => dialog.querySelector(selector);
  function clearPreview() {
    attempt++;
    if (preview) URL.revokeObjectURL(preview);
    preview = '';
    next = null;
  }
  function reset() {
    clearPreview();
    dialog.replaceChildren();
  }
  dialog.addEventListener('close',()=>{ if (!dialog.open) reset(); });
  dialog.addEventListener('keydown',e=>{
    e.stopPropagation();
    // Only close the top dialog even when several share a native close watcher.
    if (e.key==='Escape' && !e.isComposing) {
      e.preventDefault();
      if (!saving) dialog.close();
    }
  });
  dialog.addEventListener('cancel',e=>{ if (saving) e.preventDefault(); });
  dialog.addEventListener('click',e=>{
    if (e.target===dialog && !saving) {
      const r = dialog.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    }
  });
  function message(text) {
    const error = get('[role=alert]');
    error.textContent = text;
    error.hidden = !text;
  }
  async function prepare(files) {
    if (saving || !files.length) return;
    const token = ++attempt;
    if (files.length!==1) {
      message(t('请每次选择一张图片。','Choose one image at a time.'));
      get('.import-drop').removeAttribute('aria-busy');
      get('[type=submit]').disabled = !next;
      return;
    }
    const file = files[0];
    const save = get('[type=submit]'), drop = get('.import-drop');
    message('');
    save.disabled = true;
    drop.setAttribute('aria-busy','true');
    let url = '';
    try {
      const blob = await raster(file);
      url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      img.alt = '';
      await img.decode();
      if (token!==attempt || !dialog.open) return;
      if (!img.naturalWidth || !img.naturalHeight) throw new Error('Invalid dimensions');
      if (preview) URL.revokeObjectURL(preview);
      preview = url;
      url = '';
      const fileTitle = file.name.replace(/\.[^.]+$/,'').trim().slice(0,150);
      const title = get('[name=title]');
      if (!title.value.trim() || title.value===next?.fileTitle) title.value=fileTitle;
      next = {blob,width:img.naturalWidth,height:img.naturalHeight,fileTitle};
      get('.import-image').replaceChildren(img);
      drop.classList.add('populated');
      drop.setAttribute('aria-label',t('更换图片','Change image'));
      get('.import-change').textContent = t('更换图片','Change image');
      get('.import-ready').textContent = t('已选中图片','Selected image')+' · '+next.width+' × '+next.height;
    } catch {
      if (token===attempt && dialog.open) {
        message(t('无法打开这张图片，请选择 JPG、PNG、WebP 或 AVIF 文件。','Couldn’t open this image. Choose a JPG, PNG, WebP or AVIF file.'));
      }
    } finally {
      if (url) URL.revokeObjectURL(url);
      if (token===attempt) {
        drop.removeAttribute('aria-busy');
        save.disabled = !next;
      }
    }
  }
  async function submit(e) {
    e.preventDefault();
    const save = get('[type=submit]');
    if (!next || saving || save.disabled) return;
    const item = {
      id:newId(),created:Date.now(),blob:next.blob,width:next.width,height:next.height,
      title:get('[name=title]').value.trim() || next.fileTitle || t('无题','Untitled'),
      artist:get('[name=artist]').value.trim(),
      objectKind:get('[name=objectKind]').value
    };
    saving = true;
    message('');
    dialog.setAttribute('aria-busy','true');
    const fields = get('fieldset');
    fields.disabled = true;
    const label = get('.import-submit span');
    label.textContent = t('保存中…','Saving…');
    try {
      // WebKit private contexts can store byte buffers but reject Blob records.
      const {blob,...metadata}=item;
      const stored={...metadata,bytes:await blob.arrayBuffer(),mime:blob.type};
      await transact('readwrite',s=>s.add(stored));
      const detail = record(item);
      dialog.close();
      reset();
      window.dispatchEvent(new CustomEvent('artimport',{detail}));
    } catch(error) {
      fields.disabled = false;
      label.textContent = t('加入画廊','Add to gallery');
      message(error?.name==='QuotaExceededError'
        ? t('浏览器空间不足。请释放空间或选择较小的文件。','There’s not enough browser storage. Free some space or choose a smaller file.')
        : t('未能保存图片。请允许浏览器存储网站数据后重试。','Couldn’t save the image. Allow site storage in your browser and try again.'));
    } finally {
      dialog.removeAttribute('aria-busy');
      saving = false;
    }
  }
  function choose() {
    if (dialog.open || saving) return;
    reset();
    dialog.innerHTML = `
      <form autocomplete="off">
       <fieldset>
        <div class="import-head">
          <h2 id="upload-heading">${t('添加自己的作品','Add your own art')}</h2>
          <button class="import-close" type="button" aria-label="${t('关闭','Close')}">${cross}</button>
        </div>
        <div class="import-content">
          <input type="file" hidden accept="image/jpeg,image/png,image/webp,image/avif">
          <button type="button" class="import-drop" autofocus>
            <span class="import-image"></span>
            <span class="import-prompt">
              ${upload}
              <span>${t('拖放一张图片到这里','Drop an image here')}</span>
              <small>JPG · PNG · WebP · AVIF</small>
            </span>
            <span class="import-change">${t('选择图片','Choose image')}</span>
          </button>
          <span class="import-ready" role="status"></span>
          <div class="import-fields">
            <label>${t('作品名','Title')}<input type="text" name="title" maxlength="150" placeholder="${t('默认使用文件名','Use the file name')}"></label>
            <label>${t('艺术家','Artist')}<input type="text" name="artist" maxlength="110" placeholder="${t('选填','Optional')}"></label>
            <label class="import-kind">${t('导赏类型','Viewing guide')}
              <select name="objectKind">
                <option value="auto">${t('自动选择','Automatic')}</option>
                <option value="">${t('平面作品 · 构图与空间','Flat work · composition')}</option>
                <option value="vessel">${t('器物 · 器形与纹样','Vessel · form and pattern')}</option>
                <option value="volume">${t('雕塑 · 姿态与重心','Sculpture · pose and balance')}</option>
                <option value="design">${t('设计 · 结构与用途','Design · structure and use')}</option>
              </select>
            </label>
          </div>
          <p role="alert" hidden></p>
        </div>
        <div class="import-foot">
          <p>${vault}<span>${t('原图保存在此浏览器。逐件授权后，AI 才会收到缩小的整图和局部。','Originals stay in this browser. Only with your permission will AI receive a smaller image and a detail.')}</span></p>
          <button class="import-submit" type="submit" disabled><span>${t('加入画廊','Add to gallery')}</span>${arrow}</button>
        </div>
       </fieldset>
      </form>`;
    const input = get('[type=file]'), drop = get('.import-drop');
    get('.import-close').onclick = () => dialog.close();
    get('form').onsubmit = submit;
    drop.onclick = () => input.click();
    input.onchange = () => { prepare(input.files); input.value=''; };
    dialog.ondragover = e => {
      e.preventDefault();
      if (saving) return;
      e.dataTransfer.dropEffect = 'copy';
      drop.classList.add('hovering');
    };
    dialog.ondragleave = e => {
      if (!dialog.contains(e.relatedTarget)) drop.classList.remove('hovering');
    };
    dialog.ondrop = e => {
      e.preventDefault();
      drop.classList.remove('hovering');
      prepare(e.dataTransfer.files);
    };
    dialog.showModal();
  }
  window.personalArt = { choose,list,remove };
})();
