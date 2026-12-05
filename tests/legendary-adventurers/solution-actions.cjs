// Test-only plans. No application script imports this file or publishes an answer control.
const E=require('../../games/legendary-adventurers/bonus-engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
function plan(id){const p=C.rooms.find(p=>p.id===id),s=E.solve(p).examples[0],d=p.data,out=[],paint=(tool,action)=>out.push('tool-'+tool,action);switch(p.mechanic){
case'tile_placement':case'partition':s.cells.forEach((v,i)=>paint(v,'cell-'+i));break;
case'reflection':s.cells.forEach((v,i)=>{if(v!=='.')paint(v,'cell-'+i);});break;
case'weighted_path':for(let i=1;i<s.path.length;i++)out.push(s.path[i][0]>s.path[i-1][0]?'right':'down');break;
case'restricted_navigation':for(const c of s.commands)out.push(c==='F'?'forward':'left');break;
case'layer_order':case'ordering':case'reverse_swaps':for(const v of s.order)out.push('pick-'+v);break;
case'top_view':case'fold_unfold':for(const i of s.selected)out.push('cell-'+i);break;
case'subset_sum':for(const i of s.selected)out.push('crystal-'+i);break;
case'resource_exchange':case'resource_optimization':{const queue=[{state:E.initial(p),path:[]}],seen=new Set();while(queue.length){const x=queue.shift(),key=JSON.stringify(x.state);if(seen.has(key))continue;seen.add(key);if(E.validate(p,x.state))return x.path;for(let i=0;i<(p.mechanic==='resource_exchange'?d.rules.length:3);i++){const state=E.apply(p,x.state,{kind:'trade',index:i});if(JSON.stringify(state)!==key)queue.push({state,path:[...x.path,'trade-'+i]});}}throw Error('No trade plan');}
case'balance':for(let i=0;i<s.count;i++)out.push('plus');break;
case'sequential_transform':s.row.forEach((v,i)=>{if(v!==d.initial[i])paint(v,'cell-'+i);});break;
case'coordinate_decode':for(const i of s.taps)out.push('cell-'+i);break;
case'clock':{let left=s.elapsed;for(const v of [60,30,15])while(left>=v){out.push('time-'+v);left-=v;}if(left)throw Error('Unsupported clock target');break;}
case'graph_coloring':s.colors.forEach((v,i)=>paint(v,'node-'+i));break;
case'domino_chain':for(const i of s.chain)out.push('stone-'+i);break;
case'cycle_prediction':out.push('station-'+s.station);break;
case'voxel_reconstruction':for(let i=d.remaining;i<d.heights[d.damaged[1]][d.damaged[0]];i++)out.push('cube-plus');out.push('total-answer-'+s.total);break;
case'constraint_assignment':s.assignments.forEach((v,i)=>paint(v,'creature-'+i));break;
case'latin_grid':s.cells.forEach((v,i)=>{if(!d.grid.flat()[i])paint(v,'cell-'+i);});break;
case'set_deduction':out.push('map-'+s.choice);break;
default:throw Error('No test plan for '+p.mechanic);
}return out;}
function perform(a,id){if(id==='dragon-scale'){const input=a.$('featherAnswer');input.value=String(E.solve(C.rooms.find(p=>p.id===id)).examples[0].count);input.emit('input');return;}for(const name of plan(id)){if(name.startsWith('total-answer-')){const input=a.$('cubeTotal');input.value=name.slice(13);input.emit('input');continue;}const b=a.$('bonusWidget').querySelectorAll('button').find(b=>b.getAttribute('data-action')===name);if(!b)throw Error('Missing '+name);b.click();}if(id==='robot-rescue'){const input=a.$('robotLeftTurns');input.value=String(plan(id).filter(action=>action==='left').length);input.emit('input');}}
module.exports={plan,perform};
if(require.main===module)process.stdout.write(JSON.stringify(Object.fromEntries(C.rooms.map(p=>[p.id,plan(p.id)]))));
