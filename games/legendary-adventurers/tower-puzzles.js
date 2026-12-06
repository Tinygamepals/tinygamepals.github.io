(function(root){
'use strict';
function random(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(a,r){a=[...a];for(let i=a.length-1;i;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function profile(p,d=p.direction){const columns=Array.from({length:p.width},(_,x)=>Math.max(...p.heights.map(row=>row[x]))),rows=p.heights.map(row=>Math.max(...row));return d==='front'?columns:d==='back'?[...columns].reverse():d==='left'?rows:[...rows].reverse();}
function photo(p){if(p.direction==='top')return p.heights.flat().map(h=>h>0);const a=profile(p);return Array.from({length:p.maxHeight*a.length},(_,i)=>Math.floor(i/a.length)>=p.maxHeight-a[i%a.length]);}
function make(seed,direction,legendary=false){
 const r=random(seed),n=legendary?4:3,peaks=legendary?[1,2,3,4]:[1,2,4];let heights;
 for(let attempt=0;attempt<128;attempt++){const rows=shuffle(peaks,r),cols=shuffle(peaks,r),ri=rows.indexOf(4),ci=cols.indexOf(4);heights=rows.map((a,y)=>cols.map((b,x)=>y===ri||x===ci?Math.min(a,b):Math.floor(r()*(Math.min(a,b)+1))));const p={width:n,heights};if(new Set(['front','back','left','right'].map(d=>profile(p,d).join(','))).size===4)break;}
 return{type:'tower-view',width:n,height:n,maxHeight:4,heights,direction,story:'Coral moves the camera to the '+direction+' of the towers.',prompt:'Look from the '+direction+'. Tap every square that a tower would fill in the side photo. The bottom row is the ground. Towers behind other towers can be hidden.'};
}
function validate(p,value){const expected=photo(p);return Array.isArray(value)&&value.length===expected.length&&value.every((v,i)=>typeof v==='boolean'&&v===expected[i]);}
const api={make,profile,photo,validate};if(typeof module!=='undefined')module.exports=api;else root.TowerPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
