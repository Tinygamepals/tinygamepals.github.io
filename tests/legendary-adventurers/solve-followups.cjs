const solveVariety=require('./solve-variety.cjs');
const assert=require('node:assert/strict'),E=require('../../games/legendary-adventurers/engine.js'),G=require('../../games/legendary-adventurers/generator.js');
function click(a,text){const b=a.$('puzzleControls').querySelectorAll('button').find(b=>b.textContent===text||b.getAttribute('data-card-value')===text);assert(b,'Missing '+text);b.click();}
function solve(a,c,i){const p=G.puzzle(JSON.parse(a.campaignBytes()),c,i,'explorer');if(p.type==='reasoning'){require('./solution-actions.cjs').perform(a,p.roomID);a.$('bonusCheck').click();assert(!a.$('bonusContinue').hidden);a.$('bonusContinue').click();return;}if(solveVariety(a,p)){}else if(['number','expression','code','sequence','memory'].includes(p.type)){if(p.type==='memory')click(a,'Hide and recall');if((p.type==='sequence'&&!p.answer.every(x=>/^\d+$/.test(String(x))))||p.type==='memory'){for(const x of p.answer)click(a,String(x));click(a,'Check answer');}else{const input=a.$('answer');input.value=p.type==='expression'?p.solution:['sequence','memory'].includes(p.type)?p.answer.join(' '):String(p.answer);input.emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}}
 else if(p.type==='reflection')click(a,p.options[0]);
 else if(['choice','logic'].includes(p.type))click(a,p.answers[0]);
 else if(p.type==='maze'){for(const d of E.shortestMaze(p))click(a,d[0].toUpperCase()+d.slice(1));click(a,'Check our destination');}
 else if(p.type==='jug'){for(const x of E.shortestJug())click(a,x.replace(' A',' big jug').replace(' B',' small jug'));click(a,'Check our measurement');}
 else if(p.type==='grid'){a.$('puzzleControls').querySelectorAll('input').forEach((input,j)=>{if(!input.readOnly){input.value=String(p.answer[j]);input.emit('input');}});click(a,'Check the magic square');}
 else if(p.type==='rotation'){p.initial.forEach((r,j)=>{for(let n=0;n<(p.answer[j]-r+4)%4;n++)a.$('puzzleControls').querySelectorAll('.tile')[j].click();});click(a,'Check the connection');}
 else throw Error('Unsupported follow-up '+p.type);
 assert.equal(a.$('next').hidden,false,c.id+':'+i);a.$('next').click();}
function finish(a,c){a.$('bonusContinue').click();if(c.scenes.length===1)return;for(let i=1;i<c.scenes.length;i++)solve(a,c,i);}
module.exports={solve,finish};
