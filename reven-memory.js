'use strict';
window.NEVERLAND_REVEN_MEMORY=function({T,park,boatPivot,wheel,carousel,tea,cube,ball,cylinder,beam,torus}){
 const view=new T.Scene(),keys=new Set(),activePointers=new Map();
 const sky=new T.Color('#efad83'),night=new T.Color('#160f2d');
 view.background=sky.clone();view.fog=new T.FogExp2(sky,.012);
 const daylight=new T.HemisphereLight(0xffeee2,0x705577,2.1);view.add(daylight);
 const sun=new T.DirectionalLight(0xffe3ac,2.7);sun.position.set(-24,24,35);view.add(sun);
 const scenery=park.clone(),ship=boatPivot.clone(),rides=[wheel.clone(),carousel.clone(),tea.clone()];
 view.add(scenery,ship,...rides);
 const props=new T.Group();view.add(props);
 function pass(parent,x,y,z){
  const card=cube(x,y,z,.24,.018,.17,'cream',parent);
  cube(x,y+.019,z-.043,.19,.008,.035,'red',parent);
  for(const dx of[-.065,0,.065])cube(x+dx,y+.019,z+.032,.033,.008,.028,'gold',parent);
  return card;
 }
 const bowl=new T.Group();props.add(bowl);bowl.position.set(4,0,39);
 cylinder(0,0,0,.25,.07,'red',bowl,.30);
 torus(0,.077,0,.275,.027,'gold',bowl,true);
 for(let i=0;i<13;i++){const a=i*2.4,r=.045+(i%4)*.044;ball(Math.cos(a)*r,.08,Math.sin(a)*r,.032,'wood',bowl);}
 const dropped=new T.Group();props.add(dropped);dropped.position.set(-1.65,.012,26.7);
 pass(dropped,0,0,0);dropped.rotation.y=.6;
 const reven=new T.Group();props.add(reven);reven.position.set(1.05,.13,25.55);
 ball(0,0,0,.23,'dark',reven).scale.set(.36,.13,.19);
 ball(-.29,.034,0,.14,'dark',reven);
 for(const z of [-.075,.075]){
  const ear=new T.Mesh(new T.ConeGeometry(.065,.14,3),new T.MeshStandardMaterial({color:0x30283a}));
  ear.position.set(-.32,.145,z);ear.rotation.z=.23;reven.add(ear);
 }
 beam([.25,0,0],[.48,.01,.14],.043,'dark',reven);
 beam([.48,.01,.14],[.62,.025,.1],.038,'dark',reven);
 const keeper=new T.Group();props.add(keeper);
 const skin=new T.MeshStandardMaterial({color:0xeebd92,roughness:.84});
 const hair=new T.MeshStandardMaterial({color:0x593127,roughness:.92});
 const coat=new T.MeshStandardMaterial({color:0x335447,roughness:.8});
 const limbs=[];
 const torso=cylinder(0,.7,0,.19,.55,coat,keeper,.26,10);torso.scale.z=.72;
 cylinder(0,1.22,0,.069,.12,skin,keeper);
 ball(0,1.43,0,.15,skin,keeper).scale.set(.143,.162,.131);
 ball(0,1.515,-.028,.15,hair,keeper).scale.set(.147,.108,.128);
 const fringe=ball(-.025,1.553,.077,.1,hair,keeper);
 fringe.scale.set(.114,.045,.068);fringe.rotation.z=-.22;
 for(const x of[-.133,.133])ball(x,1.427,.009,.033,skin,keeper).scale.set(.025,.041,.027);
 for(const x of[-.051,.051])ball(x,1.456,.116,.012,'dark',keeper).scale.set(.014,.008,.008);
 ball(0,1.421,.128,.023,skin,keeper).scale.set(.018,.024,.025);
 for(const x of[-.11,.11]){
  const leg=new T.Group();leg.position.set(x,.72,0);keeper.add(leg);limbs.push(leg);
  beam([0,0,0],[0,-.59,.018],.085,'dark',leg);
  cube(0,-.71,.045,.17,.12,.29,'wood',leg);
  beam([x*2,1.19,.015],[x*2.7,.82,.11],.065,coat,keeper);
  ball(x*2.7,.77,.112,.067,skin,keeper);
 }
 beam([-.11,1.25,.12],[0,.92,.19],.012,'red',keeper);beam([.11,1.25,.12],[0,.92,.19],.012,'red',keeper);
 const badge=new T.Group();badge.position.set(0,.94,.194);badge.rotation.x=Math.PI/2;keeper.add(badge);pass(badge,0,0,0);
 // Moving visitors are seen from ground level, where their shoes fill the view.
 const visitors=[];
 for(const [i,x,z] of [[0,-1.7,43],[1,2,34],[2,-3.2,36],[3,3,45],[4,-4.2,31]]){
  const person=new T.Group();props.add(person);
  cube(0,.77,0,.42,.64,.27,i%2?'cream':'green',person);ball(0,1.56,0,.16,skin,person);
  const feet=[-.12,.12].map(px=>{const leg=new T.Group();leg.position.set(px,.81,0);person.add(leg);beam([0,0,0],[0,-.67,0],.078,'dark',leg);cube(0,-.8,.075,.16,.13,.28,'wood',leg);return leg;});
  visitors.push({person,feet,x,z,i});
 }
 for(const x of[2.35,5.65])cylinder(x,0,40,.075,.93,'green',props);
 beam([2.35,.66,40],[5.65,.66,40],.055,'green',props);
 beam([2.35,.89,40],[5.65,.89,40],.06,'gold',props);
 const stations=[[0,3.2,24],[23,12,-44],[-23,8,-44]];
 const mark=torus(4,.05,39,.6,.035,'bulb',props,true);
 const lights=stations.map(([x,y,z])=>{
  const light=new T.PointLight(0xffc56d,135,28,2);light.position.set(x,y,z);light.visible=false;view.add(light);
  const glow=ball(x,y,z,.36,'bulb',props);glow.visible=false;return {light,glow};
 });
 const hud=document.createElement('section');hud.id='reven-memory';hud.hidden=true;
 hud.innerHTML='<div class="reven-memory-copy"><strong>레븐의 기억</strong><p role="status"></p><button type="button" data-memory-next hidden>계속</button><button type="button" data-memory-skip>기억 건너뛰기</button></div><div class="reven-memory-controls" aria-label="레븐 이동"><button data-memory-key="a" aria-label="왼쪽 이동">←</button><button data-memory-key="w" aria-label="앞으로 이동">↑</button><button data-memory-key="s" aria-label="뒤로 이동">↓</button><button data-memory-key="d" aria-label="오른쪽 이동">→</button></div>';
 document.body.append(hud);
 const copy=hud.querySelector('p'),next=hud.querySelector('[data-memory-next]');
 let run=null,audio=null;
 function sound(kind){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context||window.NEVERLAND_BGM?.state.muted)return;
  audio??=new Context();audio.resume().catch(()=>{});
  const time=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();
  osc.type=kind==='accident'?'sawtooth':'sine';
  osc.frequency.setValueAtTime(kind==='accident'?130:kind==='bowl'?950:630,time);
  osc.frequency.exponentialRampToValueAtTime(kind==='accident'?38:360,time+.55);
  gain.gain.setValueAtTime(.09*((window.NEVERLAND_TOOLS?.settings.volume??65)/100),time);
  gain.gain.exponentialRampToValueAtTime(.001,time+.66);
  osc.connect(gain).connect(audio.destination);osc.start();osc.stop(time+.68);
 }
 function phase(name,message){
  run.phase=name;run.age=0;hud.dataset.phase=name;copy.textContent=message;
  if(name==='trail')run.yaw=Math.atan2(run.x,run.z-30);
  if(name==='rescue')run.yaw=Math.atan2(run.x+1.65,run.z-26.7);
  next.hidden=name!=='fuse'&&name!=='return';
  if(!next.hidden)next.focus();
 }
 function close(){
  run=null;keys.clear();activePointers.clear();drag=null;
  hud.hidden=true;document.body.classList.remove('reven-memory-active');
 }
 function finish(){const done=run?.done;close();done?.();}
 function start(done){
  close();run={done,x:0,z:46,yaw:-.37,age:0,time:null,light:0};
  hud.hidden=false;document.body.classList.add('reven-memory-active');
  phase('bowl','울타리 너머에서 밥그릇 닿는 소리가 난다. 오른쪽 금빛 표식을 따라가자. · WASD 이동 / ← → 또는 드래그로 보기');
  hud.querySelector('[data-memory-skip]').focus();
 }
 function illuminate(){
  if(run.phase==='return'){finish();return;}
  if(run.phase!=='fuse')return;
  if(run.light<stations.length){run.light++;sound('light');}
  if(run.light===stations.length)phase('return','나는 일어나지 못했다. 그런데 관람차도, 목마도, 그 아래의 나도 보인다. 공원의 불빛이 한꺼번에 내 눈이 된다.');
  else copy.textContent=run.light===1?'발을 움직이려 하자, 후크의 전구가 켜진다.':'이번에는 멀리 관람차의 불빛이 내 시야가 된다.';
 }
 next.onclick=()=>{if(run)illuminate();};
 hud.querySelector('[data-memory-skip]').onclick=finish;
 const inputs=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e']);
 window.addEventListener('keydown',event=>{
  if(!run||window.NEVERLAND_TOOLS?.open||window.NEVERLAND_SAVES?.open||event.altKey||event.ctrlKey||event.metaKey)return;
  const key=event.key.toLowerCase();if(!inputs.has(key))return;
  event.preventDefault();event.stopImmediatePropagation();
  if(!event.repeat&&(run.phase==='fuse'||run.phase==='return'))illuminate();
  else keys.add(key);
 },true);
 window.addEventListener('keyup',event=>keys.delete(event.key.toLowerCase()));
 window.addEventListener('blur',()=>{keys.clear();activePointers.clear();});
 for(const button of hud.querySelectorAll('[data-memory-key]')){
  button.addEventListener('pointerdown',event=>{if(!run)return;event.preventDefault();button.setPointerCapture(event.pointerId);if(run.phase==='fuse'||run.phase==='return'){illuminate();return;}activePointers.set(event.pointerId,button.dataset.memoryKey);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,e=>activePointers.delete(e.pointerId));
 }
 let drag=null;
 const canvas=document.getElementById('world-world');
 canvas.addEventListener('pointerdown',event=>{if(run)drag={id:event.pointerId,x:event.clientX};});
 canvas.addEventListener('pointermove',event=>{if(run&&drag?.id===event.pointerId){run.yaw-=(event.clientX-drag.x)*.006;drag.x=event.clientX;}});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;});
 function render(camera,t,still){
  if(!run)return null;
  const dt=run.time===null?0:Math.min(.05,Math.max(0,t-run.time));run.time=t;
  if(!window.NEVERLAND_TOOLS?.open&&!window.NEVERLAND_SAVES?.open)run.age+=dt;
  const canWalk=['bowl','trail','rescue'].includes(run.phase);
  if(canWalk&&!window.NEVERLAND_TOOLS?.open&&!window.NEVERLAND_SAVES?.open){
   const held=key=>keys.has(key)||[...activePointers.values()].includes(key);
   run.yaw+=((held('arrowleft')?1:0)-(held('arrowright')?1:0))*1.7*dt;
   const f=(held('w')||held('arrowup')?1:0)-(held('s')||held('arrowdown')?1:0),r=(held('d')?1:0)-(held('a')?1:0);
   const speed=3.1*dt/(Math.hypot(f,r)||1),cos=Math.cos(run.yaw),sin=Math.sin(run.yaw);
   run.x=T.MathUtils.clamp(run.x+(-sin*f+cos*r)*speed,-8,8);
   run.z=T.MathUtils.clamp(run.z+(-cos*f-sin*r)*speed,24.8,48);
   if(run.phase==='bowl'&&Math.hypot(run.x-4,run.z-39)<1.4){sound('bowl');phase('feed','“왔어? 오늘도 여기 있었네.” 연간회원권을 목에 건 사람이 그릇을 내려놓고 기다린다.');}
   if(run.phase==='trail'&&run.z<30.5&&Math.abs(run.x)<3){phase('watch','그가 후크에 오른다. 출발하기 직전, 늘 기다리던 난간 아래를 내려다본다.');}
   if(run.phase==='rescue'&&Math.hypot(run.x+1.65,run.z-26.7)<1.55){sound('accident');phase('dark','기구 아래로 달려드는 순간, 배 아래의 철골이 내려앉는다.');}
  }
  if(run.phase==='feed'&&run.age>3.1)phase('trail','그가 후크 쪽으로 걸어간다. 익숙한 발소리를 따라가자.');
  if(run.phase==='watch'&&run.age>5.2)phase('rescue','회원권이 떨어졌다. 그 옆으로 익숙한 손이 보인다. 기구 아래로 달려가자.');
  if(run.phase==='dark'&&run.age>2.2)phase('fuse','발소리가 들리지 않는다. 다시 움직여 보자. · 방향키 또는 계속');
  const {phase:beat,age,light}=run;
  const beyond=beat==='fuse'||beat==='return',disaster=['watch','rescue','dark','fuse','return'].includes(beat);
  view.background.copy(beyond?night:sky);view.fog.color.copy(view.background);
  daylight.intensity=beyond?.42:beat==='rescue'?1.2:2.1;sun.intensity=beyond?.2:2.7;
  bowl.rotation.y=.15;
  const target=beat==='bowl'?[4,39]:beat==='trail'?[0,30]:beat==='rescue'?[-1.65,26.7]:null;
  mark.visible=!!target;
  if(target){mark.position.set(target[0],.06,target[1]);mark.scale.setScalar(still?1:1+Math.sin(t*3)*.12);}
  keeper.rotation.set(0,0,0);keeper.scale.setScalar(1);
  if(beat==='bowl'||beat==='feed'){keeper.position.set(4,.04,38.25);keeper.scale.y=.72;keeper.rotation.y=0;}
  if(beat==='trail'){keeper.position.set(4*Math.max(0,1-age/5),0,38.25-Math.min(11,age*2));keeper.rotation.y=Math.PI;}
  if(disaster){
   const fall=beat==='watch'?T.MathUtils.clamp((age-3.3)/1.1,0,1):1;
   keeper.position.set(-1.65*fall,(1-fall)*(2.5+Math.abs(ship.rotation.z)*2),24+2.7*fall);
   keeper.rotation.z=-fall*Math.PI/2;
  }
  for(const [i,leg] of limbs.entries())leg.rotation.x=beat==='trail'&&!still?Math.sin(t*7+i*Math.PI)*.36:0;
  dropped.visible=disaster&&(beat!=='watch'||age>3.7);
  reven.visible=beat==='return';
  for(const {person,feet,x,z,i} of visitors){
   person.visible=!disaster||beat==='watch'&&age<3.3;
   person.position.set(x+(still?0:Math.sin(t*.35+i)*1.3),0,z+(still?0:Math.sin(t*.25+i)*1.2));
   feet.forEach((foot,f)=>foot.rotation.x=still?0:Math.sin(t*4.5+f*Math.PI+i)*.35);
  }
  if(beat==='watch'&&age>=3.3&&!run.heard){run.heard=true;sound('accident');copy.textContent='배가 박자를 놓친다. 그는 난간을 붙잡지 못하고 아래로 떨어진다.';}
  ship.rotation.z=beat==='watch'?(still?.15:Math.sin(age*1.85)*Math.min(.67,age*.22)):beat==='rescue'?.19:0;
  ship.position.y=beat==='dark'?9-2.4*Math.min(1,age*2.8):beyond?6.6:9;
  rides[0].rotation.z=still?0:t*.035;rides[1].rotation.y=still?0:t*.065;
  lights.forEach(({light:lamp,glow},i)=>{lamp.visible=glow.visible=i<light;});
  if(beyond){
   const i=Math.max(0,light-1),[x,y,z]=stations[i];
   if(light===3)camera.position.set(6,12,31);else camera.position.set(x+2,y+1.5,z+6);
   camera.lookAt(light===3?0:x,light===3?0:1,light===3?25:z);
  }else if(beat==='watch'){camera.position.set(run.x,.32,run.z);camera.lookAt(0,2.7,24);}
  else if(beat==='feed'){
   camera.position.set(run.x,.31,run.z);camera.lookAt(4,.68,38.25);
  }
  else {camera.position.set(run.x,.31,run.z);camera.rotation.order='YXZ';camera.rotation.set(0,run.yaw,0);}
  return view;
 }
 return {start,close,render,get active(){return !!run;}};
};
