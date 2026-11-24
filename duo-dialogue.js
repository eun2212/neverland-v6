'use strict';
// Keep the ordinary dialogue flow, while framing the two characters together.
(function(){
 let active=false, cat=null;
 const portraits={
  '01':'assets/reven/01.png','04':'assets/reven/04.png','05':'assets/reven/05.png',
  '06':'assets/reven/06.png','07':'assets/reven/07.png','08':'assets/reven/08.png',
  '09':'assets/reven/09.png','11':'assets/reven/11.png','12':'assets/reven/12.png'
 };
 const css=document.createElement('style');
 css.textContent=`
 .stage.neverland-duo .keeper{display:block!important;left:3%!important;right:auto!important;transform:none!important;width:39%!important;height:83%!important;bottom:-3%!important;object-position:center bottom!important;z-index:2!important;opacity:1!important}
 .stage.neverland-duo .duo-cat-portrait{display:block;position:absolute;z-index:2;right:6%;bottom:calc(-3% - var(--reven-size) * .099);width:var(--reven-size);height:var(--reven-size);--reven-size:min(38vw,53dvh);object-fit:contain;pointer-events:none}
 @media(max-width:700px){.stage.neverland-duo .keeper{left:-10%!important;width:68%!important;height:75%!important;bottom:2%!important}.stage.neverland-duo .duo-cat-portrait{right:3%;bottom:calc(2% - var(--reven-size) * .099);--reven-size:min(44vw,42dvh)}}
 `;
 document.head.append(css);
 function end(){
  active=false;
  const stage=document.getElementById('stage');
  stage?.classList.remove('neverland-duo');
  if(cat){cat.remove();cat=null;}
 }
 function begin(){
  end();
  const stage=document.getElementById('stage');
  if(!stage)return;
  active=true;stage.classList.add('neverland-duo');
  cat=document.createElement('img');cat.className='duo-cat-portrait';
  cat.alt='레벤';pose('01');
  stage.append(cat);
 }
 function pose(id){
  const src=portraits[id];
  if(cat&&src){
   if(cat.getAttribute?.('src')!==src)cat.src=src;
  }
 }
 function play(lines,done){
  begin();
  if(typeof window.story!=='function'){end();done?.();return;}
  window.story(lines,()=>{end();done?.();});
 }
 document.addEventListener('click',event=>{
  if(active&&event.target?.closest?.('#restart-confirm-yes, #yes'))end();
 },true);
 const stage=document.getElementById('stage');
 if(stage&&typeof MutationObserver!=='undefined'){
  new MutationObserver(()=>{if(active&&stage.classList.contains('walking'))end();}).observe(stage,{attributes:true,attributeFilter:['class']});
 }
 window.NEVERLAND_DUO={begin,end,play,pose,get active(){return active;}};
})();
