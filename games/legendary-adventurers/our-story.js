/* The public Markdown is the only source of story copy. Render its simple
 * headings, paragraphs, lists and emphasis as DOM, never arbitrary HTML. */
(()=>{
 const link=document.getElementById('ourStoryLink'),dialog=document.getElementById('ourStoryDialog'),
 back=document.getElementById('ourStoryBack'),subtitle=document.getElementById('ourStorySubtitle'),
 content=document.getElementById('ourStoryContent');
 let loaded=false,loading=false,scrollPosition=null;
 const headingIcons={'How It All Began':'🌱','Our Philosophy':'💛'};
 const listIcons=[['🏝️','🏰','🍭','🎪','🔍','🪄'],['🐉','📦','🏝️','🏰','⏳','📚'],['🍁','🪽','🕵️']];
 function element(tag,text,className){
  const node=document.createElement(tag);
  if(text!==undefined)node.textContent=text;
  if(className)node.className=className;
  return node;
 }
 function inline(node,text){
  for(const part of text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)){
   if(part.startsWith('**')&&part.endsWith('**'))node.append(element('strong',part.slice(2,-2)));
   else if(part.startsWith('*')&&part.endsWith('*'))node.append(element('em',part.slice(1,-1)));
   else node.append(document.createTextNode(part));
  }
 }
 function render(markdown){
  const fragment=document.createDocumentFragment();
  let section=fragment,listIndex=0;
  for(const block of markdown.trim().split(/\r?\n\s*\r?\n/)){
   if(block.startsWith('# ')){subtitle.textContent=block.slice(2);continue;}
   if(block.startsWith('## ')){
    section=element('section',undefined,'our-story-section');
    const name=block.slice(3),heading=element('h2');
    if(headingIcons[name]){
     const icon=element('span',headingIcons[name]+' ');icon.setAttribute('aria-hidden','true');heading.append(icon);
    }
    heading.append(document.createTextNode(name));section.append(heading);fragment.append(section);
   }else if(block.startsWith('- ')){
    const list=element('ul',undefined,'our-story-list');
    for(const [index,line] of block.split(/\r?\n/).entries()){
     const item=element('li'),icon=element('span',listIcons[listIndex]?.[index]||'','our-story-list-icon'),copy=element('span');
     icon.setAttribute('aria-hidden','true');inline(copy,line.slice(2));item.append(icon,copy);list.append(item);
    }
    listIndex++;section.append(list);
   }else{
    const quote=block.startsWith('*“'),signature=block.startsWith('*Born from little minds');
    const paragraph=element(quote?'blockquote':'p',undefined,quote?'our-story-quote':signature?'our-story-signature':undefined);
    inline(paragraph,block.replace(/\r?\n/g,' '));section.append(paragraph);
   }
  }
  content.replaceChildren(fragment);
 }
 async function load(){
  if(loaded||loading)return;
  loading=true;content.setAttribute('aria-busy','true');
  content.replaceChildren(element('p','Loading our story…'));
  try{
   const response=await fetch('OUR_STORY.md',{cache:'no-cache'});
   if(!response.ok)throw Error('Story unavailable');
   render(await response.text());loaded=true;
  }catch(_){
   content.replaceChildren(element('p','Our story could not load. Please try again.'));
   const retry=element('button','Try again','secondary');retry.type='button';retry.addEventListener('click',load);content.append(retry);
  }finally{loading=false;content.setAttribute('aria-busy','false');}
 }
 link.addEventListener('click',()=>{
  // Leave the current screen mounted: navigating through the game router would
  // reset transient puzzle inputs, creator drafts and the catalog scroll.
  scrollPosition=[window.scrollX,window.scrollY];
  dialog.showModal();dialog.scrollTop=0;load();
 });
 back.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{
  link.focus({preventScroll:true});
  if(scrollPosition)window.scrollTo({left:scrollPosition[0],top:scrollPosition[1],behavior:'instant'});
  scrollPosition=null;
 });
})();
