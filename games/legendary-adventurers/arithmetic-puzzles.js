(function(root){
'use strict';
const contexts={'2:cure':['drops','bottles'],'3:wisdom':['letters','owls'],'5:candies':['candies','lantern bags'],'6:marbles':['marbles','bags'],'8:thirteenth':['light crystals','lanterns']};
const kinds=['multiply-add','multiply-subtract','add-multiply','subtract-multiply','add-divide','subtract-divide','subtract-add'];
function random(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const evaluate=(operation,left,right)=>operation==='+'?left+right:operation==='-'?left-right:operation==='*'?left*right:left/right;
function make(seed,tier,noun,groups){
 const rng=random(seed),int=(a,b)=>a+Math.floor(rng()*(b-a+1)),a=int(tier==='Adventurer'?2:3,tier==='Adventurer'?6:9),b=int(2,9),extra=int(2,Math.min(9,a*b-2)),moreGroups=int(2,3),kind=kinds[int(0,kinds.length-1)],steps=[];
 const step=(operation,left,right)=>{const result=evaluate(operation,left,right);steps.push({operation,left,right,result});return result;};let answer,prompt;
 if(kind==='multiply-add'){answer=step('+',step('*',a,b),extra);prompt='There are '+a+' '+groups+', each with '+b+' '+noun+'. A helper brings '+extra+' more '+noun+'. How many '+noun+' are there now?';}
 else if(kind==='multiply-subtract'){answer=step('-',step('*',a,b),extra);prompt='There are '+a+' '+groups+', each with '+b+' '+noun+'. The team uses '+extra+' '+noun+'. How many '+noun+' are left?';}
 else if(kind==='add-multiply'){answer=step('*',step('+',a,moreGroups),b);prompt='There are '+a+' '+groups+'. Then '+moreGroups+' more '+groups+' arrive. Each has '+b+' '+noun+'. How many '+noun+' altogether?';}
 else if(kind==='subtract-multiply'){answer=step('*',step('-',a+moreGroups,moreGroups),b);prompt='There are '+(a+moreGroups)+' '+groups+', each with '+b+' '+noun+'. Then '+moreGroups+' full '+groups+' leave. How many '+noun+' remain?';}
 else if(kind==='add-divide'){answer=step('/',step('+',a*b-extra,extra),a);prompt='The team has '+(a*b-extra)+' '+noun+' and finds '+extra+' more. They share all the '+noun+' equally among '+a+' '+groups+'. How many '+noun+' does each get?';}
 else if(kind==='subtract-divide'){answer=step('/',step('-',a*b+extra,extra),a);prompt='The team has '+(a*b+extra)+' '+noun+'. They use '+extra+', then share the rest equally among '+a+' '+groups+'. How many '+noun+' does each get?';}
 else{let arrivals=int(2,9);if(arrivals===extra)arrivals=arrivals===9?2:arrivals+1;const stock=a*b+extra;answer=step('+',step('-',stock,extra),arrivals);prompt='The team starts with '+stock+' '+noun+'. They use '+extra+', then '+arrivals+' new '+noun+' arrive. How many '+noun+' are there now?';}
 return{type:'number',prompt,answer,solution:String(answer),twoStepMath:{kind,steps}};
}
function adapt(base,c,index,seed){
 if(base.type!=='number'||c.rating==='Explorer'||base.dynamicMath?.kind==='pattern')return base;
 const id=c.id+':'+c.scenes[index].id,context=base.dynamicMath?[base.dynamicMath.noun,base.dynamicMath.container]:contexts[id];if(!context)return base;
 let generated=make(String(seed)+'|'+id+'|two-step-v1',c.rating.split(' ')[0],...context);if(id==='5:candies'){const r=random(String(seed)+'|candy-v1'),each=4+Math.floor(r()*6),used=3+Math.floor(r()*7),stock=each*6+used;generated={type:'number',prompt:'Pip has '+stock+' candies. Pip uses '+used+' to light the gate, then shares the rest equally among 6 candy lanterns. How many candies go in each lantern?',answer:each,solution:String(each),twoStepMath:{kind:'subtract-divide',steps:[{operation:'-',left:stock,right:used,result:each*6},{operation:'/',left:each*6,right:6,result:each}]}};}
 return{...base,...generated,story:'Help '+c.guide+' keep track of the supplies as the plan changes.',mathVersion:'two-step-v1|'+id};
}
function hints(p){const kind=p.twoStepMath.kind;return kind.startsWith('multiply')?['First find the total in all the groups.','Then account for the extra items or the items used.']:kind.endsWith('multiply')?['First work out how many groups are there after the change.','Then use the amount in each group to find the final total.']:kind.endsWith('divide')?['First work out the amount that is ready to be shared.','Then divide that amount into equal groups.']:['Keep track of the items used before counting new arrivals.','Add the new arrivals to the amount left.'];}
const api={adapt,make,hints,evaluate,kinds};if(typeof module!=='undefined')module.exports=api;else root.ArithmeticPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
