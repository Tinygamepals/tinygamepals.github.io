(function(root){
'use strict';
function classify(n,s,media){const ua=n.userAgent||'',apple=/iPad/.test(ua)||(/MacIntel|Macintosh/.test(n.platform+' '+ua)&&n.maxTouchPoints>1);if(/iPhone|iPod/.test(ua))return'phone';if(apple)return'tablet';if(/Android/.test(ua)&&!/Mobile/.test(ua))return'tablet';if(n.userAgentData?.mobile||/Mobile/.test(ua))return'phone';if(/Macintosh|Windows NT|X11/.test(ua))return'desktop';if(media('(pointer: coarse)').matches&&Math.min(s.width||Infinity,s.height||Infinity)<600)return'phone';return'desktop';}
function create({playScreen,notice,onHome,onBlock,onOrientation}){
 const device=classify(root.navigator,root.screen,root.matchMedia.bind(root)),mq=root.matchMedia('(orientation: landscape)'),cleanups=[];let blocked=false,previous=null,orientation=null,frame=0,destroyed=false;
 const listen=(target,event,fn,capture=false)=>{target?.addEventListener?.(event,fn,capture);cleanups.push(()=>target?.removeEventListener?.(event,fn,capture));};
 function stableOrientation(){const type=root.screen.orientation?.type;if(/^(portrait|landscape)-/.test(type||''))return type.split('-')[0];const editing=/^(INPUT|TEXTAREA|SELECT)$/.test(root.document.activeElement?.tagName||'')||root.document.activeElement?.isContentEditable;if(device==='phone'&&editing&&orientation)return orientation;return mq.matches?'landscape':'portrait';}
 function setBlocked(value){if(value===blocked)return;blocked=value;notice.hidden=!value;playScreen.inert=value;playScreen.classList.toggle('gameplay-blocked',value);if(value){previous=playScreen.contains(root.document.activeElement)?root.document.activeElement:null;onBlock?.();notice.querySelector('h2').focus({preventScroll:true});}else if(!playScreen.hidden){const fallback=playScreen.querySelector('#sceneTitle');const target=previous?.isConnected&&!previous.disabled&&!/^(INPUT|TEXTAREA|SELECT)$/.test(previous.tagName)?previous:fallback;target?.focus({preventScroll:true});previous=null;}}
 function update(){if(destroyed)return;const next=stableOrientation();if(orientation&&orientation!==next)onOrientation?.();orientation=next;const landscape=playScreen.getBoundingClientRect().width>=760&&(device==='desktop'||device==='tablet'&&next==='landscape');if(playScreen.dataset.device!==device)playScreen.dataset.device=device;const layout=landscape?'landscape':'stacked';if(playScreen.dataset.pageLayout!==layout)playScreen.dataset.pageLayout=layout;setBlocked(!playScreen.hidden&&device==='phone'&&next==='landscape');}
 const schedule=()=>{if(!frame)frame=root.requestAnimationFrame(()=>{frame=0;update();});};
 for(const event of ['resize','orientationchange'])listen(root,event,schedule);listen(root.screen.orientation,'change',schedule);listen(mq,'change',schedule);
 const observer=root.ResizeObserver?new root.ResizeObserver(schedule):null;observer?.observe(playScreen);cleanups.push(()=>observer?.disconnect());
 const home=notice.querySelector('button');listen(home,'click',()=>onHome());
 // Inert fallback also fences document-level synthetic focus and interaction.
 const fence=e=>{if(blocked&&playScreen.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();if(e.type==='focusin')notice.querySelector('h2').focus({preventScroll:true});}};
 for(const event of ['click','pointerdown','keydown','focusin'])listen(root.document,event,fence,true);
 update();return{update,isBlocked:()=>blocked,destroy(){destroyed=true;if(frame)root.cancelAnimationFrame(frame);cleanups.forEach(fn=>fn());setBlocked(false);}};
}
const api={classify,create};if(typeof module!=='undefined')module.exports=api;root.AdventureLayout=api;
})(typeof window!=='undefined'?window:globalThis);
