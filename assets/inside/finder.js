// The tour and personal collection are searchable even if both museums are offline.
(() => {
  'use strict';
  const dialog = document.createElement('dialog');
  dialog.id = 'finder';
  dialog.setAttribute('aria-labelledby','finder-title');
  document.body.append(dialog);
  const get = cls => dialog.querySelector(cls);
  const labels = {
    all:['全部馆藏','All collections'], tour:['本次展览','This tour'], personal:['我的收藏','My collection'],
    aic:['芝加哥艺术博物馆','Art Institute of Chicago'], met:['大都会艺术博物馆','The Metropolitan Museum of Art'],
    cma:['克利夫兰艺术博物馆','Cleveland Museum of Art'], moma:['纽约现代艺术博物馆','Museum of Modern Art'],
    nga:['美国国家美术馆','National Gallery of Art'], louvre:['卢浮宫','Musée du Louvre'],
    vgm:['梵高博物馆','Van Gogh Museum'],commons:['维基共享资源','Wikimedia Commons'],
    mauritshuis:['莫瑞泰斯皇家美术馆','Mauritshuis']
  };
  const rooms = {
    all:['全部作品','All works'], classical:['西方古典','Old Masters'], impressionism:['印象派','Impressionism'],
    modern:['印象派之后','After Impressionism'], modernism:['现代主义','Modernism'],
    dada:['达达与现成品','Dada & readymades'],postmodernism:['后现代主义','Postmodernism'], china:['中国画','Chinese painting'], japan:['日本版画','Japanese prints'],
    ceramics:['中国陶瓷','Ceramics'], sculpture:['世界雕塑','World sculpture'], figures:['中国造像','Chinese figures'], treasures:['中国器物','Objects']
  };
  const live = new Set(staticHost?[]:['all','aic','met']);
  const svg = d => '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
  const symbols = {
    search:svg('M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6'),
    close:svg('M5 5l14 14M5 19L19 5'), add:svg('M12 4v16M4 12h16'),
    external:svg('M5 19 19 5M5 5h14v14'), down:svg('M6 9l6 6 6-6'),
    bin:svg('M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'),
    mark:'<svg aria-hidden="true" viewBox="0 0 42 42"><use href="#icon-mark"/></svg>'
  };
  const textOf = (row,key) => t(row[key+'Zh'] || row[key],row[key]) || '';
  const label = key => labels[key] ? t(...labels[key]) : key;
  const tidy = value => value.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[\s\p{P}]/gu,'');
  const searchIndex=new WeakMap();
  const match = (record,words) => {
    if (!words.length) return true;
    // Keep an exact Modernism query from also selecting Postmodernism.
    if (record.section==='postmodernism' && words.length===1 && ['现代主义','modernism'].includes(words[0])) return false;
    let haystack=searchIndex.get(record);
    if(!haystack){
     haystack = [
      record.title,record.titleZh,record.artist,record.artistZh,record.medium,record.date,
      ...(record.credits||[]).flatMap(id=>PEOPLE[id].full),...(PEOPLE[record.creator]?.full||[]),...(PEOPLE[record.creator]?.name||[]),
      record.museum,record.museumZh,...(labels[record.source] || []),...(rooms[record.section] || []),
      ...(Array.isArray(record.keywords)?record.keywords:[])
     ].filter(Boolean).map(s=>tidy(String(s)));
     searchIndex.set(record,haystack);
    }
    return words.every(w => haystack.some(str => str.includes(w)));
  };
  const keyOf = row => {
    const match = row.url?.match(/(?:artic\.edu\/artworks|metmuseum\.org\/art\/collection\/search)\/(\d+)/);
    return match ? row.source+'_'+match[1] : row.id;
  };
  const linkKey=r=>r.url?.replace(/^https?:\/\/(www\.)?/,'').split(/[?#]/)[0].replace(/\/$/,'');
  let archiveRequest;
  async function loadLinks(){
    // Only the collection browser needs the museum-only index.
    const parts=await Promise.allSettled(['modern','asian','nga'].map(async key=>{
      const response=await fetch('assets/library/artist-sources-'+key+'.json');
      if(!response.ok)throw Error('Archive unavailable');
      return response.json();
    }).concat(window.workshelf.linkOnly()));
    const urls=new Set((await window.workshelf.library()).map(linkKey));
    const links=[], byUrl=new Map();
    for(const r of parts.flatMap(p=>p.status==='fulfilled'?p.value:[])){
      if(!PEOPLE[r.creator]||!/^https:\/\//.test(r.url)||urls.has(linkKey(r)))continue;
      const key=linkKey(r);
      // Preserve both credits for joint works without counting one URL twice.
      if(!byUrl.has(key)){
        byUrl.set(key,{...r,credits:[r.creator]});
        links.push(byUrl.get(key));
      }else if(!byUrl.get(key).credits.includes(r.creator))byUrl.get(key).credits.push(r.creator);
    }
    return {links,incomplete:parts.some(p=>p.status==='rejected')};
  }
  const pageSize=36;
  function sourceRow(r){
    const by=[r.credits.map(id=>l(PEOPLE[id].full)).join(' / '),r.date,textOf(r,'museum')].filter(Boolean);
    return `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(textOf(r,'title'))}</strong><span>${esc(by.join(' · '))}</span>${symbols.external}</a>${readingRoom.record(r)}`;
  }
  // Museum-only records have a guide but no viewer image. Count opening, not listing.
  const records=new WeakMap();
  function opened(el){
    const r=records.get(el);
    if(r)curator.archive(r,linkKey(r));
  }
  dialog.addEventListener('toggle',e=>{if(e.target.open)opened(e.target)},true);
  dialog.addEventListener('click',e=>opened(e.target.closest('.find-links > a')));
  let session;
  function header() {
    const hint = t('搜索艺术家、作品或主题','Search by artist, title or subject');
    const choices = keys => keys.map(k=>'<option value="'+k+'">'+label(k)+'</option>').join('');
    const gallery=t('按展厅筛选','Filter by gallery');
    dialog.innerHTML = `
      <header class="find-head">
        <div class="find-bar">
          <h2 id="finder-title">${symbols.mark}${t('探索馆藏','The <em>collection</em>')}</h2>
          <button type="button" class="find-add">${symbols.add}${t('添加作品','Add your art')}</button>
          <button type="button" class="find-close" aria-label="${t('关闭馆藏','Close collection')}">${symbols.close}</button>
        </div>
        <form role="search" autocomplete="off">
          <div class="find-source">
            <select aria-label="${t('选择馆藏','Choose collection')}">
              ${choices(['all','tour','personal'])}
              <optgroup label="${staticHost?t('馆藏选集','Collections'):t('可在线搜索','Online collections')}">${choices(['aic','met'])}</optgroup>
              <optgroup label=" ${t('更多来源','Other sources')}">${choices(['cma','louvre','mauritshuis','moma','nga','vgm','commons'])}</optgroup>
              <optgroup label="${t('按艺术家浏览','Browse by artist')}">${roster.map(k=>'<option value="'+k+'">'+esc(l(PEOPLE[k].full))+'</option>').join('')}</optgroup>
            </select>
            ${symbols.down}
          </div>
          <input type="search" autocomplete="off" spellcheck="false" maxlength="120" enterkeyhint="search" aria-label="${hint}" placeholder="${hint}">
          <button type="submit" aria-label="${t('搜索','Search')}">${symbols.search}</button>
        </form>
        <p class="open-failed" role="alert"></p>
      </header>
      <div class="find-body">
        <div class="find-filter">
          <div class="find-sections" role="group" aria-label="${gallery}">
            ${Object.entries(rooms).map(([k,l])=>`<button type="button" data-room="${k}">${t(...l)}</button>`).join('')}
          </div>
          <div class="find-gallery">
            ${svg('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')}
            <select aria-label="${gallery}">
              ${Object.entries(rooms).map(([k,l])=>`<option value="${k}">${k==='all'?t('全部展厅','All galleries'):t(...l)}</option>`).join('')}
            </select>
            ${symbols.down}
          </div>
          <div class="find-count" role="status"></div>
        </div>
        <div class="find-tabs">
          <button data-tab="images"></button><button data-tab="links"></button>
        </div>
        <p class="find-note"  role="status"></p>
        <div class="find-grid"></div><div class="find-links" hidden></div>
        <div class="find-tail" role="status"></div>
        <button type="button" class="find-more" hidden>${t('加载更多','Load more')}${symbols.down}</button>
      </div>`;
  }

  function tile(record,index) {
    const title = esc(textOf(record,'title') || t('无题','Untitled'));
    const by = esc([textOf(record,'artist'),record.date].filter(Boolean).join(' · '));
    const museum = esc(labels[record.source]?label(record.source):textOf(record,'museum'));
    const personal = record.source==='personal';
    let link = museum;
    if (!personal && /^https:\/\//.test(record.url)) {
      link = `<a href="${esc(record.url)}" target="_blank" rel="noopener noreferrer" aria-label="${t('查看馆方资料','Museum record')} · ${title}">${museum}${symbols.external}</a>`;
    }
    if (personal) link += `<button type="button" data-delete-art="${index}" aria-label="${t('删除','Delete')} · ${title}">${symbols.bin}</button>`;
    const thumb = esc(record.thumb || record.image || '');
    return `<article>
      <button type="button" data-inspect="${index}">
        <span class="find-picture"><img src="${thumb}" alt="" loading="${index<5?'eager':'lazy'}" decoding="async"></span>
        <strong>${title}</strong><span class="find-by">${by}</span>
      </button>
      <div class="find-museum">${link}</div>
      <button class="find-guide" type="button" data-read-art="${index}">${t('作品导赏','Art guide')} ↗</button>
    </article>`;
  }

  function render(s) {
    if (session!==s) return;
    const {source,q,room}=s;
    const words=q.split(/\s+/).map(tidy).filter(Boolean);
    const local = [
      ...(source==='personal' || source==='all' ? s.personal : []),
      ...(source==='tour'?s.tour:s.library).filter(r=>source==='all'||source==='tour'||source===r.source||source===r.creator)
    ].filter(r=>(room==='all'||room===r.section) && match(r,words));
    const seen = new Set(local.map(keyOf));
    for(const record of s.online) {
      const key=keyOf(record);
      if(!seen.has(key)) { local.push(record); seen.add(key); }
    }
    const refs=room==='all'&&(source==='all'||roster.includes(source)||['moma','aic','met','cma','nga','vgm'].includes(source))?
      s.links.filter(r=>(source==='all'||r.credits.includes(source)||source===r.source||r.url.includes(source==='aic'?'artic.edu':source==='met'?'metmuseum.org':source==='cma'?'clevelandart.org':source+'.org'))&&match(r,words)):[];
    const grid=get('.find-grid'),list=get('.find-links');
    const onLinks=refs.length>0&&(s.tab==='links'||!local.length);
    get('.find-tabs').hidden=refs.length===0;
    get('[data-tab=images]').textContent=t('可近看','View here')+' · '+local.length;
    get('[data-tab=links]').textContent=t('馆方档案','Museum records')+' · '+refs.length;
    for(const tab of dialog.querySelectorAll('[data-tab]'))tab.setAttribute('aria-pressed',String(tab.dataset.tab===(onLinks?'links':'images')));
    get('[data-tab=images]').disabled=!local.length;
    grid.hidden=onLinks;
    list.hidden=!onLinks;
    list.innerHTML=onLinks?refs.slice(0,s.limit).map(sourceRow).join(''):'';
    if(onLinks)list.querySelectorAll('.record-study').forEach((el,i)=>{
      records.set(el,refs[i]);
      records.set(el.previousElementSibling,refs[i]);
    });
    const totalCount=onLinks?refs.length:local.length;
    s.moreHere=totalCount>s.limit;
    const visible=local.slice(0,s.limit);
    // Append pages in place so users keep their reading position and keyboard focus.
    const start=s.items.length<=visible.length && s.items.every((row,i)=>row===visible[i]) ? s.items.length : 0;
    if(!start) grid.replaceChildren();
    grid.insertAdjacentHTML('beforeend',visible.slice(start).map((r,i)=>tile(r,start+i)).join(''));
    s.items=visible;
    s.route=local;
    const showRooms=!q && ['all','tour'].includes(source);
    get('.find-sections').hidden=get('.find-gallery').hidden=!showRooms;
    get('.find-gallery select').value=room;
    for(const button of dialog.querySelectorAll('[data-room]')) button.setAttribute('aria-pressed',button.dataset.room===room);
    const pending=s.loading || s.waiting;
    const count=totalCount;
    const total=onLinks?t(count+' 条记录',count+' records'):t(`${count} 件作品`,count===1?'1 work':count+' works');
    get('.find-count').textContent=s.waiting?t('正在检索在线馆藏…','Searching museums…')+' · '+total:total;
    const note=[];
    if(onLinks)note.push(t('这些条目链接到馆方页面，未纳入图像取色。','These records open at the museum and are outside the color index.'));
    if(s.linksError)note.push(t('部分馆方档案未能载入。','Some museum records could not load.'));
    if(s.tourError && source!=='personal') note.push(t('本展作品暂时无法载入。','The tour collection couldn’t load.'));
    if(s.personalError && (source==='personal'||source==='all')) note.push(t('无法读取本地收藏。','Your saved works couldn’t load.'));
    if(s.unavailable.length) {
      const names=s.unavailable.map(label).join(t('、',' and '));
      note.push(t(`${names} 的在线结果暂不完整。`,`Some online results from ${names} are unavailable.`));
    }
    if(s.failed) note.push(t('暂时无法连接在线馆藏。','Online collections are unavailable.'));
    if(!q && source==='personal' && count) note.push(t('这些作品仅保存在此浏览器中。','These works are saved only in this browser.'));
    get('.find-note').innerHTML=esc(note.join(' '))+
      (!pending && (s.failed||s.unavailable.length)?` <button data-retry>${t('重试','Try again')}</button>`:'');
    const tail=get('.find-tail');
    tail.classList.toggle('finding',pending);
    if(pending) tail.textContent=s.waiting?t('正在检索在线馆藏…','Searching museum collections…'):t('正在读取作品…','Loading works…');
    else if(!count && !s.more && !note.length) {
      tail.textContent=source==='personal' && !q?t('点击“添加作品”，把第一件作品存到这里。','Choose “Add your art” to save your first work here.'):
        t('没有找到匹配的作品。试试其他关键词或馆藏。','No matching works. Try another name or collection.');
    } else tail.textContent='';
    get('.find-more').hidden=!(s.moreHere||s.more&&!onLinks) || pending;
  }

  function cancel(s) {
    clearTimeout(s.timer);
    s.request?.abort();
    s.request=null;
  }
  async function search(s,page) {
    cancel(s);
    const request=s.request=new AbortController();
    const timer=setTimeout(()=>request.abort(),14000);
    s.waiting=true;
    render(s);
    try {
      const params=new URLSearchParams({q:s.q,source:s.source,page});
      const response=await fetch('/api/collection-search?'+params,{signal:request.signal});
      if(!response.ok) throw Error('Museum search unavailable');
      const result=await response.json();
      if(s.request!==request) return;
      if(!Array.isArray(result.items)) throw Error('Invalid museum search result');
      s.online.push(...result.items.filter(r=>r && r.id && r.title));
      s.page=page;
      s.more=!!result.more;
      s.unavailable=(result.unavailable || []).filter(k=>k==='met'||k==='aic');
      s.failed=false;
    } catch {
      if(s.request===request) s.failed=true;
    } finally {
      clearTimeout(timer);
      if(s.request===request) {
        s.request=null;
        s.waiting=false;
        render(s);
      }
    }
  }
  function refresh(s,room='all',delay=0) {
    cancel(s);
    const q=get('input').value.trim(), source=get('.find-source select').value;
    Object.assign(s,{q,source,room,tab:'images',limit:pageSize,online:[],page:0,more:false,unavailable:[],failed:false,waiting:!!q && live.has(source)});
    get('.open-failed').textContent='';
    get('.find-body').scrollTop=0;
    render(s);
    if(s.waiting) s.timer=setTimeout(()=>search(s,1),delay);
  }
  function close() {
    if(session) cancel(session);
    session=null;
    if(dialog.open) dialog.close();
    dialog.replaceChildren();
  }
  function open(q='',source='all') {
    if(session) cancel(session);
    const s=session={items:[],tour:[],library:[],links:[],personal:[],loading:4};
    header();
    const field=get('input');
    field.value=String(q || '').slice(0,120);
    if(matchMedia('(max-width:600px)').matches) field.placeholder=t('搜索馆藏','Search art');
    const selector=get('.find-source select');
    selector.value=(roster.includes(source)||Object.hasOwn(labels,source))?source:'all';
    get('.find-close').onclick=close;
    get('.find-add').onclick=()=>window.personalArt.choose();
    selector.onchange=()=>refresh(s);
    get('.find-gallery select').onchange=e=>refresh(s,e.target.value);
    field.oninput=e=>{if(!e.isComposing) refresh(s,'all',550)};
    field.oncompositionend=()=>refresh(s,'all',550);
    get('form').onsubmit=e=>{e.preventDefault();refresh(s);field.blur()};
    get('.find-more').onclick=()=>{if(s.moreHere){s.limit+=pageSize;render(s)}else search(s,s.page+1)};
    if(matchMedia('(pointer:fine)').matches) field.autofocus=true;
    else get('.find-close').autofocus=true;
    if(!dialog.open) dialog.showModal();
    refresh(s);
    for(const [kind,load] of [['library',()=>window.workshelf.library()],['links',async()=>{
      const response=await (archiveRequest??=loadLinks().catch(e=>{archiveRequest=null;throw e}));
      if(response.incomplete){s.linksError=true;archiveRequest=null}
      return response.links;
    }],['tour',()=>window.workshelf.catalog()],['personal',()=>window.personalArt.list()]]) {
      Promise.resolve().then(load).then(rows=>{s[kind]=rows}).catch(()=>{s[kind+'Error']=true})
        .finally(()=>{s.loading--;render(s)});
    }
  }
  async function remove(s,record) {
    const title=record.title;
    if(record.source!=='personal'||!confirm(t(`从此浏览器删除《${title}》？此操作无法撤销。`,`Delete “${title}” from this browser? This can’t be undone.`))) return;
    try {
      if(await window.personalArt.remove(record.id)===false) throw Error('Cannot remove');
      s.personal=s.personal.filter(r=>r.id!==record.id);
      render(s);
      window.dispatchEvent(new CustomEvent('artdeleted',{detail:record}));
    } catch {
      if(session===s) get('.open-failed').textContent=t('未能删除作品，请重试。','Couldn’t delete this work. Please try again.');
    }
  }
  dialog.addEventListener('click',e=>{
    const s=session;
    if(!s) return;
    if(e.target===dialog) return close();
    const button=e.target.closest('button');
    if(!button) return;
    const action=button.dataset;
    if(action.tab){
      s.tab=action.tab;s.limit=pageSize;get('.find-body').scrollTop=0;render(s);
    }
    if(action.room) refresh(s,action.room);
    if('retry' in action) search(s,s.failed?s.page+1:s.page);
    if('deleteArt' in action) remove(s,s.items[action.deleteArt]);
    if('readArt' in action)window.workshelf.inspect(s.items[action.readArt],s.route,null,true);
    if('inspect' in action) {
      get('.open-failed').textContent='';
      window.workshelf.inspect(s.items[action.inspect],s.route);
    }
  });
  dialog.addEventListener('error',e=>{
    if(e.target.tagName==='IMG') e.target.parentElement.textContent=t('暂无预览','Preview unavailable');
  },true);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('close',()=>{if(!dialog.open && session) close()});
  // Keep gallery shortcuts and camera gestures out of the native modal.
  for(const type of ['keydown','wheel','touchstart','touchmove','touchend']) {
    dialog.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  }
  window.finder={open,close};
})();
