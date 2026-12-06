// Synthetic only: these IDs and adventures never enter the production catalog.
function fixture(offset=0){
 const host=101+offset,donor=102+offset,puzzle=n=>({type:'number',answer:n,fixed:true}),scene=(id,reward,n)=>({id,reward,puzzle:puzzle(n)});
 const scenes=[scene('new-opening',0,8),scene('host-first',2,11),scene('donor-second',5,22),scene('new-discovery',0,9),scene('host-second',4,12),scene('donor-first',1,21)];
 const campaigns=[{id:host,max:12,scenes},{id:donor,max:6,scenes:[scene('donor-first',1,21),scene('donor-second',5,22)]}];
 const definition={id:'synthetic-'+host,version:1,host,retired:[donor],marker:'synthetic'+host+'Version',backupPrefix:'legendary-adventurers-synthetic-'+host+'-backup-v1',
 sources:[{adventure:host,scenes:[{id:'host-first',reward:2,puzzle:puzzle(11)},{id:'host-second',reward:4,puzzle:puzzle(12)}]},{adventure:donor,scenes:[{id:'donor-first',reward:1,puzzle:puzzle(21)},{id:'donor-second',reward:5,puzzle:puzzle(22)}]}],
 mappings:[['host-first',host],['host-second',host],['donor-first',donor],['donor-second',donor]].map(([id,adventure])=>({from:{adventure,scene:id},to:{adventure:host,scene:id},statePolicy:'same-definition',boardPolicy:{policy:'none'}}))};
 return{host,donor,campaigns,definition};
}
module.exports=fixture;
