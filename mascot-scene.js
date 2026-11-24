'use strict';
window.NEVERLAND_MASCOT_SCENE=function(T,park){
 const escape=new T.Scene();escape.background=new T.Color('#170d27');escape.fog=new T.FogExp2('#21122f',.033);
 escape.add(new T.HemisphereLight(0xe7c9ff,0x4b244e,2.5));
 const lamp=new T.DirectionalLight(0xffdeb3,2.2);lamp.position.set(3,7,2);escape.add(lamp);
 const mat=(color,glow=false)=>glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.82});
 const gold=mat(0xffce74,true);
 const purple=mat(0x8060b4),pink=mat(0xde89c7),dark=mat(0x170c26),floor=mat(0x493655),edge=mat(0x684c78);
 function mesh(parent,geometry,material,x,y,z){
  const node=new T.Mesh(geometry,material);node.position.set(x,y,z);parent.add(node);return node;
 }
 function ball(parent,material,x,y,z,sx,sy=sx,sz=sx){
  const node=mesh(parent,new T.SphereGeometry(1,12,9),material,x,y,z);node.scale.set(sx,sy,sz);return node;
 }
 function box(parent,material,x,y,z,w,h,d){return mesh(parent,new T.BoxGeometry(w,h,d),material,x,y,z);}
 function star(parent,x,y,z,r){
  const shape=new T.Shape();
  for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,len=i%2?r*.41:r;const p=[Math.cos(a)*len,Math.sin(a)*len];if(i)shape.lineTo(...p);else shape.moveTo(...p);}
  shape.closePath();return mesh(parent,new T.ShapeGeometry(shape),gold,x,y,z);
 }
 const loader=new T.TextureLoader();
 const revenFrames=['assets/booth-encounters/reven-1.webp','assets/booth-encounters/reven-2.webp','assets/booth-encounters/reven-3.webp'].map(src=>{
  const texture=loader.load(src);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
 });
 const cat=new T.Sprite(new T.SpriteMaterial({map:revenFrames[0],depthWrite:false,toneMapped:false}));
 cat.name='park-ragdoll';cat.center.set(.5,108/724);cat.scale.set(1.45,1.45,1);park.add(cat);
 const catLight=ball(park,gold,3,.6,3,.13);catLight.name='ragdoll-star-light';
 const maze=window.NEVERLAND_CHASE_MAZE;
 const {size,rows}=maze;
 const {x:exitX,z:exitZ}=maze.point(maze.exit.row,maze.exit.col);
 const rear=maze.point(rows.length-1,0).z;
 box(escape,floor,0,-.13,(exitZ+rear)/2,size*rows[0].length,.25,size*rows.length);
 for(const {x,z} of maze.walls){
  box(escape,edge,x,1.55,z,size,3.1,size);
  box(escape,purple,x,3.1,z,size,.14,size);
 }
 for(const {x,z} of maze.stars.slice(1)){
  const mark=star(escape,x,.018,z,.37);mark.rotation.x=-Math.PI/2;
 }
 const doorZ=exitZ-1.8;
 for(const side of [-1,1])box(escape,gold,exitX+side*1.55,1.45,doorZ,.20,2.9,.28);
 box(escape,gold,exitX,2.91,doorZ,3.3,.19,.28);
 star(escape,exitX,3.55,doorZ,.71);
 box(escape,mat(0xffe6ad,true),exitX,1.37,doorZ-.2,2.92,2.72,.06);
 const brokenKey=new T.Group();brokenKey.name='broken-keeper-key';brokenKey.position.set(exitX+1.55,1.18,doorZ+.26);escape.add(brokenKey);
 const ring=mesh(brokenKey,new T.TorusGeometry(.23,.046,8,20),gold,-.07,.39,0);
 ring.rotation.z=-.27;
 box(brokenKey,gold,-.03,.11,0,.105,.42,.10).rotation.z=-.24;
 box(brokenKey,gold,.14,-.21,0,.095,.32,.10).rotation.z=.36;
 box(brokenKey,gold,.19,-.32,0,.22,.085,.10).rotation.z=.36;
 const scarePose=maze.point(maze.spawn.row,maze.spawn.col);
 const changingCat=cat.clone();changingCat.material=cat.material.clone();changingCat.name='transforming-ragdoll';escape.add(changingCat);
 const monster=new T.Group();monster.name='neverland-pursuer';escape.add(monster);
 ball(monster,purple,0,1.63,-.53,.94,.72,1.27);
 const head=new T.Group();head.position.set(0,2.15,.6);monster.add(head);
 const chaseHead=new T.Group();head.add(chaseHead);
 ball(chaseHead,pink,0,-.04,-.23,.86,.69,.68);
 ball(chaseHead,purple,0,-.05,-.09,.75,.57,.64);
 ball(chaseHead,dark,0,-.09,.34,.61,.47,.21);
 for(const side of [-1,1]){
  const ear=mesh(chaseHead,new T.ConeGeometry(.24,.64,6),purple,side*.57,.64,-.11);
  ear.rotation.z=-side*.22;
 }
 const scareHead=new T.Group();head.add(scareHead);
 ball(scareHead,mat(0x091735),0,-.04,-.18,.81,.64,.52);
 const faceMaterial=new T.MeshBasicMaterial({alphaTest:.4,toneMapped:false});
 const face=mesh(chaseHead,new T.PlaneGeometry(1.22,1.22*354/460),faceMaterial,0,-.09,.56);
 const scareFace=mesh(scareHead,new T.PlaneGeometry(2.2,1.76),faceMaterial,0,.09,.40);
 face.visible=scareFace.visible=false;
 new T.TextureLoader().load('assets/mascot-pursuer-face.png',texture=>{
  texture.colorSpace=T.SRGBColorSpace;
  faceMaterial.map=texture;faceMaterial.needsUpdate=true;face.visible=scareFace.visible=true;
 });
 const mouth=new T.Group();
 mouth.position.set(.015,-.31,.42);mouth.visible=false;scareHead.add(mouth);
 mesh(mouth,new T.CircleGeometry(1,40),mat(0xe8dad1,true),0,0,0);
 mesh(mouth,new T.CircleGeometry(1,40),mat(0x030208,true),0,.017,.004).scale.set(.94,.86,1);
 const sleeves=[];
 for(const side of [-1,1]){
  const sleeve=ball(monster,purple,side*.78,1.0,.37,.35,1.1,.39);
  sleeve.rotation.z=side*.22;sleeves.push(sleeve);
  ball(monster,pink,side*.94,.17,.62,.39,.17,.69);
  ball(monster,purple,side*.63,.59,-1.03,.23,.64,.34);
  ball(monster,pink,side*.62,.11,-1.28,.27,.12,.42);
 }
 const black=new T.MeshStandardMaterial({color:0x242424,emissive:0x252525,roughness:.82});
 const white=new T.MeshStandardMaterial({color:0xf2f2f2,roughness:.82});
 const bodySurfaces=[];
 monster.traverse(node=>{
  if(node.isMesh&&(node.material===purple||node.material===pink||node.material===dark)){
   bodySurfaces.push({node,material:node.material,light:node.material===pink});
  }
 });
 const monsterBounds=new T.Box3();
 function groundMonster(){
  monsterBounds.setFromObject(monster,true);
  monster.position.y+=.06-monsterBounds.min.y;
 }
 let revealStart=null,scareStart=null;
 return {escape,scareCamera(camera,t,still){
  const lunge=still?0:T.MathUtils.smoothstep(t-scareStart,.18,.68);
  camera.position.set(scarePose.x+.015,T.MathUtils.lerp(2.16,1.84,lunge),scarePose.z+2.96-lunge*1.79);
  camera.lookAt(scarePose.x+.015,1.84,scarePose.z+1.02);
 },update(state,t,still){
  const feature=window.NEVERLAND_MASCOT;
  const guide=feature?.guide,active=feature?.chase;
  const interior=state.interior;
  const rideCat=interior&&!interior.running&&state.config.free&&state.config.forcedRide<0&&feature?.rideSpot(interior.ride);
  const spot=guide||rideCat||(!interior&&state.config.free&&feature?.catSpot);
  const visible=spot&&!state.config.epilogue&&!state.passage;
  cat.visible=!!visible;catLight.visible=!!visible&&!guide;
  if(visible){
   const near=Math.hypot(state.player.x-spot.x,state.player.z-spot.z)<2.35;
   const rub=near&&!guide&&!still?Math.sin(t*3.4)*.25:0;
   cat.position.set(spot.x+rub,0,spot.z);
   const image=revenFrames[still?0:[0,1,2,1][Math.floor(t*4)%4]];
   if(cat.material.map!==image)cat.material.map=image;
   catLight.position.set(spot.x+(guide?0:.42),.54,spot.z+(guide?0:.22));
   catLight.visible=!!visible&&(!!guide||near);
  }
  const reveal=feature?.reveal;
  if(reveal)revealStart??=t;
  else revealStart=null;
  const progress=reveal?(still?1:Math.min(1,(t-revealStart)/1.65)):1;
  changingCat.visible=!!reveal&&progress<.64;
  changingCat.position.set(-4,0,0);
  changingCat.scale.set(1+progress*.8,1+progress*1.5,1+progress*.8);
  monster.visible=!!active||!!reveal&&progress>=.42;
  monster.scale.setScalar(reveal?Math.max(.3,progress):1);
  monster.rotation.z=0;
  head.position.x=0;head.rotation.set(0,0,0);head.scale.set(1,1,1);
  chaseHead.visible=!active?.scare;
  scareHead.visible=!!active?.scare;
  const pulse=t%1.1;
  const glitch=!still&&active?.started&&!active.failed&&pulse<.20;
  for(const {node,material,light} of bodySurfaces){
   node.material=glitch?(light===(pulse<.10)?white:black):material;
  }
  mouth.visible=!!active?.scare;
  sleeves.forEach(sleeve=>{sleeve.rotation.x=0;});
  if(reveal){monster.position.set(-4,0,0);monster.rotation.set(0,Math.PI/2,0);if(monster.visible)groundMonster();}
  if(active?.scare){
   scareStart??=t;
   monster.position.set(scarePose.x,0,scarePose.z);monster.rotation.set(0,0,0);
   const open=still?.65:T.MathUtils.smoothstep(t-scareStart,.06,.48);
   mouth.visible=open>0;
   mouth.scale.set(.62+open*.14,.035+open*.57,1);
   if(!still)sleeves.forEach(sleeve=>{sleeve.rotation.x=-.42;});
   return;
  }
  scareStart=null;
  if(active){
   const p=state.player,q=active.monster;
   monster.position.set(q.x,0,q.z);monster.lookAt(p.x,0,p.z);
   if(!still&&active.started&&!active.failed){
    const sway=Math.sin(t*7.1),twitch=Math.sin(t*11.3+.9);
    monster.rotation.z=sway*.10;
    head.position.x=sway*.21+twitch*.065;
    head.rotation.set(twitch*.08,sway*.18,-sway*.22+twitch*.09);
    head.scale.set(1+twitch*.075,1-twitch*.065,1);
    sleeves.forEach((sleeve,i)=>{sleeve.rotation.x=Math.sin(t*6+i*Math.PI)*.34;});
   }
   groundMonster();
  }
 }};
};
