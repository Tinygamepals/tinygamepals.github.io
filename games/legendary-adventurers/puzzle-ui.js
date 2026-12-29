(function(root){'use strict';
root.PuzzleUI={create(api){
function setLocal(name,value){if(JSON.stringify(local()[name])!==JSON.stringify(value)&&!isSolved())api.feedback('');local()[name]=value;}
function arrayValue(name,fallback){const v=local()[name];return Array.isArray(v)&&v.length===fallback.length&&v.every(Number.isInteger)?v:[...fallback];}
const G=root.AdventureGenerator,focusControl=root.PuzzleDOM.focusControl;
function shuffle(items,tag){const out=[...items],rng=G.random(api.seed()+'|'+api.current().id+'|'+tag);for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
api={...api,setLocal,arrayValue,focusControl,seededShuffle:shuffle};
const {local,check,current,isSolved,key,captureActive}=api;
const answers=root.AnswerUI.create(api),choices=root.ChoiceUI.create({...api,answer:answers.render}),sequences=root.SequenceUI.create(api),creative=root.ActivityUI.createCreative(api),spatial=root.VarietyUI.createSpatial(api),recall=root.PositionMemoryUI.createTurnRecall(api),maze=root.MazeUI.create(api),circuits=root.MechanicalUI.createCircuits(api);
const byType={
 'subset-sum':spatial.subset,'grid-select':spatial.grid,'equal-sector':spatial.sector,
 performance:creative.performance,birthday:creative.birthday,poses:creative.poses,physical:creative.physical,
 'number-memory':recall.render,memory:(p,box,ctx)=>p.recallMode==='positions'?root.PositionMemoryUI.render(p,box,ctx):sequences.render(p,box),
 sequence:(p,box)=>p.answer.every(x=>/^\d+$/.test(String(x)))?answers.render(p,box):sequences.render(p,box),
 number:answers.render,expression:answers.render,code:answers.render,choice:choices.render,logic:choices.render,
 reflection:(p,box)=>box.append(root.PuzzleControls.choices(p.options,{select:check})),
 grid:spatial.numberGrid,rotation:circuits.render,maze:maze.render
};

function render(p,box){
 const ctx={...api,scope:key(),scene:current(),active:captureActive()};
 Object.defineProperty(ctx,'solved',{get:isSolved});
 for(const ui of [root.GearUI,root.ImageUI,root.JugUI,root.MechanicalUI,root.InspectionUI])if(ui.render(p,box,ctx))return;
 for(const [version,fields] of [['codeVersion',['text']],['sequenceVersion',['cardTokens','text']],['mathVersion',['text']]])if(p[version]&&local()[version]!==p[version]){local()[version]=p[version];if(!isSolved())for(const field of fields)local()[field]=field==='cardTokens'?[]:'';}
 root.PuzzleFactsUI.render(p,box);
 if(root.PlaygroundUI.render(p,box,ctx))return;
 if(root.MirrorUI.render(p,box,ctx)||root.PlanningUI.render(p,box,ctx)||root.ActivityUI.render(p,box,ctx))return;
 if(root.VarietyUI.supports(p.type)){root.VarietyUI.render(p,box,ctx);return;}
 const renderer=byType[p.type];if(!renderer)throw Error('No puzzle renderer: '+p.type);renderer(p,box,ctx);
}
return {render,placeQuestion:root.PuzzleFactsUI.placeQuestion,move:maze.move,cancel(){maze.cancel();root.GearUI.cancel?.();root.VarietyUI.cancel?.();}};
}};
})(window);
