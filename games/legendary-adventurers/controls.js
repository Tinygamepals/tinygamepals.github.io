(function(root){'use strict';
function button(text,action,cls='secondary'){const b=document.createElement('button');b.type='button';b.textContent=root.AdventureUI.label(text);b.className=cls;const role={'Check answer':'check','Undo':'undo','Reset puzzle':'reset'}[b.textContent];if(role)b.dataset.uiAction=role;b.addEventListener('click',action);return b;}
function input({id,mode='text',value='',maxLength=64}={}){const n=document.createElement('input');if(id)n.id=id;n.inputMode=mode;n.autocomplete='off';n.maxLength=maxLength;n.value=value;return n;}
function choices(options,{label=String,select,selected=()=>false,disabled=()=>false,cls='choice',decorate=()=>{}}){const row=document.createElement('div');row.className='choices';for(const option of options){const b=button(label(option),()=>select(option),cls);b.disabled=disabled(option);b.setAttribute('aria-pressed',String(selected(option)));decorate(b,option);row.append(b);}return row;}
function ordered(options,order,{select,label=String,allowRepeat=false,cls='secondary',decorate=()=>{}}){return choices(options,{label,select,cls,disabled:option=>!allowRepeat&&order.includes(option),decorate});}
root.PuzzleControls={button,input,choices,ordered};
})(window);
