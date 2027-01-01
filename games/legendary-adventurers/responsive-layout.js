(function(root){
'use strict';
const classify=(root.GamePortrait||(typeof module!=='undefined'?require('../../game-portrait.js'):null)).classify;
function create({playScreen,onOrientation}){
 const device=classify(root.navigator,root.screen,root.matchMedia.bind(root)),mq=root.matchMedia('(orientation: landscape)'),cleanups=[];let orientation=null,frame=0,destroyed=false;
 const listen=(target,event,fn,capture=false)=>{target?.addEventListener?.(event,fn,capture);cleanups.push(()=>target?.removeEventListener?.(event,fn,capture));};
 // Phones already have a live portrait viewport; tablet and desktop use their native layout.
 function stableOrientation(){if(device==='phone')return 'portrait';const type=root.screen.orientation?.type;return /^(portrait|landscape)-/.test(type||'')?type.split('-')[0]:mq.matches?'landscape':'portrait';}
 function update(){if(destroyed)return;const next=stableOrientation();if(orientation&&orientation!==next)onOrientation?.();orientation=next;const landscape=playScreen.getBoundingClientRect().width>=760&&(device==='desktop'||device==='tablet'&&next==='landscape');if(playScreen.dataset.device!==device)playScreen.dataset.device=device;const layout=landscape?'landscape':'stacked';if(playScreen.dataset.pageLayout!==layout)playScreen.dataset.pageLayout=layout;}
 const schedule=()=>{if(!frame)frame=root.requestAnimationFrame(()=>{frame=0;update();});};
 for(const event of ['resize','orientationchange'])listen(root,event,schedule);listen(root.screen.orientation,'change',schedule);listen(mq,'change',schedule);
 const observer=root.ResizeObserver?new root.ResizeObserver(schedule):null;observer?.observe(playScreen);cleanups.push(()=>observer?.disconnect());
 update();return{update,destroy(){destroyed=true;if(frame)root.cancelAnimationFrame(frame);cleanups.forEach(fn=>fn());}};
}
const api={classify,create};if(typeof module!=='undefined')module.exports=api;root.AdventureLayout=api;
})(typeof window!=='undefined'?window:globalThis);
