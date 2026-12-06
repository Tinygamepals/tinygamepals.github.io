(function(root){
'use strict';
const plan=(id,marker,host,donor,title,subtitle,guide,chapters)=>({id,version:1,marker,host,retired:[donor],backupPrefix:'legendary-adventurers-'+id+'-backup-v1',title,subtitle,guide,chapters:chapters.map(x=>typeof x==='string'?{scene:x}:{scene:x[1],from:{adventure:x[0],scene:x[1]}})});
const plans=[
plan('robot-delivery','robotDeliveryProgressVersion',22,35,'Beta and the Delivery Disaster',"Solve the mystery of the town’s mixed-up packages.",'Beta',['delivery-clues',[22,'robot-rescue'],[35,'patrol-clock'],[22,'robot-rescue-followup-1'],[22,'robot-rescue-followup-2'],'sticky-mystery','correct-deliveries'])
];
// Enabled only after compatibility and each content milestone have passed their gates.
const enabled=['robot-delivery'];
const api={plans,enabled};if(typeof module!=='undefined')module.exports=api;else root.AdventureMergerPlans=api;
})(typeof window!=='undefined'?window:globalThis);
