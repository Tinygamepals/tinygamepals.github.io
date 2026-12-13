(function(root){'use strict';
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,action,cls='secondary'){return window.PuzzleControls.button(text,action,cls);}
function svgEl(tag,attrs,parent){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs||{}))n.setAttribute(k,String(v));if(parent)parent.append(n);return n;}
function focusControl(text){[...document.getElementById('puzzleControls').querySelectorAll('button')].find(n=>n.textContent===text)?.focus({preventScroll:true});}
root.PuzzleDOM={node,button,svgEl,focusControl};
})(window);
