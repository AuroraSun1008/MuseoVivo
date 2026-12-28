// The salon keeps a local viewing history. Exhibition order and decisions live in curator.
function createClueLibrary(state,refresh){
 const key='salonVisits',stored=read(key,[]);
 const visits=new Map(),extras=new Map();
 const get=id=>workshelf.get(id)||extras.get(id);
 const valid=id=>typeof id==='string'&&/^[a-z0-9_]+$/i.test(id);
 function restore(row){
  const id=row?.id;
  if(!valid(id)&&!(row?.record&&typeof id==='string'&&/^ref_[^:"<>\s]+$/.test(id)))return;
  visits.delete(id);visits.set(id,row);
  // Search results outside the bundled catalogue need a caption after reload.
  // Rebuild image endpoints from museum IDs. Never save uploaded files or blob URLs here.
  if(row.record&&/^https:\/\//.test(row.record.url)){
   extras.set(id,{...row.record,id,archive:true});
  }else if(row.remote&&/^(aic|met)_\d+$/.test(id)){
   const path='/api/collection-image?id='+id+'&size=';
   extras.set(id,{...row.remote,id,image:path+'full',thumb:path+'thumb'});
  }
 }

 function persist(){
  if(!write(key,[...visits.values()]))toast(t('新线索仅在本页有效','New clues are available on this page only'));
 }
 function crop(id,n){
  const s=ART[id]?.spots[n];
  if(s)return {id,n,x:s.x,cy:s.y,label:s.label,observation:s.observation};
  const anchor=museumNotes[id]?.[2+n];
  if(Number.isFinite(anchor?.[0]))return {id,n,x:anchor[0],cy:anchor[1],label:anchor.slice(2,4)};
  return {id,n};
 }
 // Older versions kept the work ID in journal entries even when no show was installed.
 function recover(id,n){
  if(!valid(id)||id==='salon'||visits.has(id))return;
  visits.set(id,crop(id,[0,1,2].includes(n)?n:0));
 }
 const quotes=read('quotes',[]);
 if(Array.isArray(quotes))for(const q of quotes)recover(q?.work,q?.spot);
 if(Array.isArray(notes))for(const note of notes)recover(note?.id,note?.spot);
 // Fountain also has a standalone vote in the lobby. A negative vote there
 // alone does not mean someone opened the work or saved a detail.
 for(const id of state.declined)if(id!=='dada_fountain')recover(id,0);
 for(const item of state.items)recover(item.id,item.n);
 if(Array.isArray(stored))stored.forEach(restore);
 // Load existing uploads even when the visitor goes straight to the table after a reload.
 const ready=Promise.all([workshelf.catalog(),workshelf.personalReady]).then(([,ids])=>{
  for(const id of ids)if(get(id))recover(id,0);
  refresh();
 });
 function remember(id,saveDetail=false){
  const m=get(id);
  if(!m&&!ART[id])return;
  const old=visits.get(id);
  // A saved detail survives reopening the tour at its first stop.
  const row=old?.saved&&!saveDetail?old:crop(id,point[id]||0);
  if(saveDetail)row.saved=true;
  if(m?.image?.startsWith('/api/collection-image?')){
   const {title,titleZh,artist,artistZh,medium,source,section}=m;
   row.remote={title,titleZh,artist,artistZh,medium,source,section};
  }
  visits.delete(id);visits.set(id,row);persist();
 }
 function archive(m,link){
  if(!m||!link)return;
  const {title,titleZh,url,artist,creator,medium,section}=m;
  const id=valid(m.id)?m.id:'ref_'+encodeURIComponent(link);
  if(get(id)?.image){remember(id);refresh();return}
  restore({id,record:{title,titleZh,url,artist,creator,medium,section}});
  persist();refresh();
 }
 function rows(){
  const byId=new Map(visits);
  for(const item of state.items)if(!byId.get(item.id)?.saved)byId.set(item.id,item);
  return [...byId.values()].reverse().filter(row=>get(row.id));
 }
 function remove(id){visits.delete(id);extras.delete(id);persist()}
 return {get,ready,rows,remember,archive,remove};
}
