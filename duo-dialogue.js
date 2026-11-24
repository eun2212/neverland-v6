'use strict';
// Keep the ordinary dialogue flow, while framing the two characters together.
(function(){
 let active=false, cat=null, layoutObserver=null, monsterTimer=null;
 const monsterPortraits=['assets/reven/exit-06.png','assets/reven/exit-07.png','assets/reven/exit-08.png','assets/reven/exit-10.png'];
 const portraits={
  '01':'assets/reven/01.png','04':'assets/reven/04.png','05':'assets/reven/05.png',
  '06':'assets/reven/06.png','07':'assets/reven/07.png','08':'assets/reven/08.png',
  '09':'assets/reven/09.png','11':'assets/reven/11.png','12':'assets/reven/12.png'
 };
 const css=document.createElement('style');
 css.textContent=`
 .stage.neverland-duo .keeper{display:block!important;left:3%!important;right:auto!important;transform:none!important;width:39%!important;height:83%!important;bottom:-3%!important;object-position:center bottom!important;z-index:2!important;opacity:1!important}
 .stage.neverland-duo .duo-cat-portrait{display:block;position:absolute;z-index:2;left:71%;top:var(--reven-top,36%);transform:translateX(-50%);width:min(27vw,30dvh,220px,var(--reven-space,220px));height:auto;object-fit:contain;pointer-events:none}
 @media(max-width:700px){.stage.neverland-duo .keeper{left:-10%!important;width:68%!important;height:75%!important;bottom:2%!important}.stage.neverland-duo .duo-cat-portrait{width:min(38vw,26dvh,170px,var(--reven-space,170px))}}
 @keyframes reven-glitch{
  0%,100%{transform:translateX(-50%)}
  20%{transform:translateX(calc(-50% - 4px)) skewX(4deg);clip-path:inset(6% 0 9%);filter:drop-shadow(4px 0 #b1304b)}
  55%{transform:translateX(calc(-50% + 3px)) skewX(-3deg);clip-path:inset(0 0 5%);filter:drop-shadow(-4px 0 #7164c5)}
 }
 @media(prefers-reduced-motion:reduce){.duo-cat-portrait{animation:none!important}}
 `;
 document.head.append(css);
 function end(){
  active=false;
  if(monsterTimer!==null){clearInterval(monsterTimer);monsterTimer=null;}
  layoutObserver?.disconnect();layoutObserver=null;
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
  cat.alt='레벤';cat.width=1254;cat.height=1254;pose('01');
  stage.append(cat);
  const dialog=document.getElementById('dialog');
  if(dialog&&typeof ResizeObserver!=='undefined'){
   const align=()=>{
    if(!cat)return;
    const frame=stage.getBoundingClientRect();
    const space=Math.max(0,dialog.getBoundingClientRect().top-frame.top-8);
    cat.style.setProperty('--reven-space',space+'px');
    const height=cat.offsetHeight;
    const preferredTop=frame.height*.48-height/2;
    cat.style.setProperty('--reven-top',Math.max(0,Math.min(preferredTop,space-height))+'px');
   };
   layoutObserver=new ResizeObserver(align);
   layoutObserver.observe(stage);layoutObserver.observe(dialog);
  }
 }
 function pose(id){
  const src=portraits[id];
  if(cat&&src&&monsterTimer===null){
   if(cat.getAttribute?.('src')!==src)cat.src=src;
  }
 }
 function startMonsterPortraits(){
  let previous=-1;
  const change=()=>{
   if(document.hidden)return;
   const choices=monsterPortraits.filter((_,index)=>index!==previous);
   const src=choices[Math.floor(Math.random()*choices.length)];
   previous=monsterPortraits.indexOf(src);
   cat.src=src;
   cat.style.animation='none';
   if(!window.NEVERLAND_TOOLS?.settings.reduced){
    void cat.offsetWidth;
    cat.style.animation='reven-glitch 180ms steps(1,end)';
   }
  };
  change();
  monsterTimer=setInterval(change,950);
 }
 function play(lines,done,{monster=false}={}){
  begin();
  if(typeof window.story!=='function'){end();done?.();return;}
  if(monster&&cat)startMonsterPortraits();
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
