const fs=require('fs'),vm=require('vm'),path=require('path');
let suite=fs.readFileSync(path.join(__dirname,'verify-full-story.cjs'),'utf8');
suite+=`
Element.prototype.focus=function(){document.activeElement=this;};document.documentElement=new Element();
Object.defineProperty(Element.prototype,'previousElementSibling',{get(){return new Element();}});
Object.defineProperty(Element.prototype,'parentNode',{get(){return new Element();}});
for(const file of ['keeper-story.js','ending-dialogue.js','ending-world.js','dialogue-controls.js','game-tools.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox,{filename:file});
run(\`
const tools=window.NEVERLAND_TOOLS;let mounts=[],destroyed=0,forced=0,keyEvents=[];
window.NEVERLAND_COASTER_LEVER={mount(host,options){mounts.push('captain');return{destroy(){destroyed++}}}};
window.NEVERLAND_RIDE_INTERACTIONS={mount(host,options){mounts.push(options.ride);return{destroy(){destroyed++}}}};
const originalQuery=document.querySelector;
document.querySelector=(q)=>q.includes('__refuse')?{click(){forced++}}:q.includes('__handle')?{dispatchEvent(e){keyEvents.push(e.key)}}:originalQuery(q);
window.KeyboardEvent=class{constructor(type,opts){this.key=opts.key}};
window.NEVERLAND_COASTER={active:false,open(callback){this.active=true;this.onReturn=callback},close(){this.active=false}};
let boothId='';window.NEVERLAND_BOOTH_GAMES={active:false,open(id,onReturn){this.active=true;boothId=id;this.onReturn=onReturn},close(){this.active=false}};
for(const id of [0,1,2,4]){tools.jump('control',id);test(mounts.at(-1)===(id===0?'captain':id),'control opens actual mount '+id);test(world3d.state.interior.ride===id&&world3d.state.interior.seated,'control enters seated ride '+id);}
tools.jump('force',0);test(keyEvents.at(-1)==='ArrowLeft','captain force dispatches real reverse input');
for(const id of [1,2,4]){let before=forced;tools.jump('force',id);test(forced===before+1,'force invokes refusal '+id);}
for(const id of [0,1,2,4]){tools.jump('running',id);test(world3d.state.interior.running,'running starts ride '+id);test(pendingRideResult?.kind===(id===0?'tutorial':'normal'),'running keeps completion routing '+id);}
tools.jump('incident',1);test(keeperStoryState.incidents.size===1&&s.phase==='story','incident opens keeper scene');
tools.jump('coaster-force');test(window.NEVERLAND_COASTER.active&&forced>=4,'coaster force opens and invokes refusal');
tools.jump('coaster-running');test(window.NEVERLAND_COASTER.active&&keyEvents.at(-1)==='End','coaster running uses real end input');
for(const booth of window.NEVERLAND_LAYOUT.games){tools.jump('booth',booth.id);test(!window.NEVERLAND_BOOTH_GAMES.active,'booth entry remains in world');tools.jump('booth-play',booth.id);test(window.NEVERLAND_BOOTH_GAMES.active&&boothId===booth.id,'actual booth opens '+booth.id);}
const booth=window.NEVERLAND_LAYOUT.games[0];
let roomOptions;
window.NEVERLAND_ROOM={open(options){roomOptions=options;},close(){}};
tools.jump('booth-threat',booth.id);
test(roomOptions.encounter==='threat','glitch preview uses the booth room');
roomOptions.escape();roomOptions.leave();
openShop3d(booth);test($('speaker').textContent==='키퍼'&&$('choices').children.length===2,'Keeper interrupts re-entry');
$('choices').children[0].onclick();
openShop3d(booth);$('choices').children[1].onclick();
test(roomOptions.encounter==='returned'&&s.boothVisits[booth.id]==='cleared','ignoring Keeper restores the booth with Reven');
roomOptions.leave();
openShop3d(booth);test(roomOptions.encounter==='reven','resolved booth never repeats its threat');
tools.jump('dream','accuse');test(keeperStoryState.dream==='accuse','dream shortcut records selected branch');
for(const level of [1,2,3]){
 tools.jump('keeper-pressure',level);
 const portrait=level===3?'keeper-intercept-closeup.webp':'keeper-intercept-0'+level+'.webp';
 test($('overlay').innerHTML.includes(portrait),'each pressure stage uses its own art '+level);
}
test(!s.exit&&$('overlay').children.length>0,'screen takeover opens before the exit');
$('keeper-intercept-next').onclick();test($('overlay').children.length>0,'first click does not advance');
$('keeper-intercept-next').onclick();test(!$('keeper-intercept-release').hidden,'second insistence exposes the way forward');
$('keeper-intercept-release').onclick();test($('stage').classList.contains('walking'),'takeover restores the park');
test(destroyed>0,'opening a different checkpoint destroys old mounted control');
test(tools.testing,'new checkpoints stay in test mode');tools.jump('title');test(!tools.testing&&s.phase==='profile','title exits testing');
\`);console.log('PASS: '+assertions+' assertions including fine-grained scene checkpoints and cleanup.');`;
vm.runInThisContext('(function(require,__dirname){'+suite+'\n})',{filename:__filename})(require,__dirname);
