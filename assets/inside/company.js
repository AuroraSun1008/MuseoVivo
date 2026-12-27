// Reuse the same portrait controls in both layouts.
let companyExpanded=false,companyScroll=0;
function mountCompany(){
 const row=$('#company-row'),toggle=$('#company-mode'),prev=$('#company-prev'),next=$('#company-next');
 let drag,block=false,wheelTimer;
 function sync(){
  prev.hidden=next.hidden=companyExpanded;
  prev.disabled=row.scrollLeft<1;
  next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-1;
 }
 function layout(){
  row.classList.toggle('single',!companyExpanded);
  toggle.setAttribute('aria-expanded',String(companyExpanded));
  toggle.textContent=companyExpanded?t('收起  −','Collapse  −'):t('展开全部  ＋','Expand all  ＋');
  if(!companyExpanded)row.scrollLeft=companyScroll;
  sync();
 }
 toggle.onclick=()=>{
  companyExpanded=!companyExpanded;
  layout();measure();
  if(toggle.getBoundingClientRect().top<0)toggle.scrollIntoView({block:'center'});
 };
 function stride(){
  const item=row.querySelector('.guest:not([hidden])');
  const step=(item?.offsetWidth||108)+parseFloat(getComputedStyle(row).columnGap);
  return Math.max(1,Math.round(row.clientWidth/step))*step;
 }
 prev.onclick=()=>row.scrollBy({left:-stride(),behavior:'smooth'});
 next.onclick=()=>row.scrollBy({left:stride(),behavior:'smooth'});
 row.onscroll=()=>{if(!companyExpanded)companyScroll=row.scrollLeft;sync()};
 row.addEventListener('wheel',e=>{
  if(companyExpanded||e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
  sync();if(e.deltaY>0?next.disabled:prev.disabled)return;
  e.preventDefault();
  row.style.scrollSnapType='none';clearTimeout(wheelTimer);
  wheelTimer=setTimeout(()=>row.style.removeProperty('scroll-snap-type'),160);
  row.scrollLeft+=e.deltaY*(e.deltaMode===1?18:1);
 },{passive:false});
 row.ondragstart=e=>e.preventDefault();
 row.onpointerdown=e=>{
  block=false;
  if(!companyExpanded&&e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,left:row.scrollLeft};
 };
 row.onpointermove=e=>{
  if(!drag||!(e.buttons&1))return;
  const dx=e.clientX-drag.x;
  if(!block&&Math.abs(dx)<6)return;
  block=true;row.setPointerCapture(e.pointerId);row.scrollLeft=drag.left-dx;
 };
 row.onpointerup=row.onpointercancel=()=>{drag=null};
 row.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();e.stopPropagation();block=false}},true);
 layout();
 const watch=new ResizeObserver(()=>{if(!row.isConnected)watch.disconnect();else sync()});
 watch.observe(row);
 row.resetGroup=()=>{companyScroll=row.scrollLeft=0;sync()};
}
