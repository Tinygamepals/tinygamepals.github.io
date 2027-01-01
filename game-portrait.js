/* A phone keeps one live portrait browsing context through physical rotation.
   Native layout, dialogs, scrolling and pointer coordinates stay inside it. */
(function(root){
  "use strict";
  function classify(n,s,media){
    const ua=n.userAgent||'',apple=/iPad/.test(ua)||(/MacIntel|Macintosh/.test(n.platform+' '+ua)&&n.maxTouchPoints>1);
    if(/iPhone|iPod/.test(ua))return 'phone';
    if(apple||(/Android/.test(ua)&&!/Mobile/.test(ua)))return 'tablet';
    if(n.userAgentData?.mobile||/Mobile/.test(ua))return 'phone';
    if(/Macintosh|Windows NT|X11/.test(ua))return 'desktop';
    if(media('(pointer: coarse)').matches&&Math.min(s.width||Infinity,s.height||Infinity)<600)return 'phone';
    return 'desktop';
  }
  const api={classify};
  if(typeof module!=='undefined')module.exports=api;
  root.GamePortrait=api;
  if(!root.document?.currentScript)return;
  const script=root.document.currentScript;
  const base=new URL('.',script.src);
  const phone=classify(root.navigator,root.screen,root.matchMedia.bind(root))==='phone';
  const shell=new URL('game-portrait.html',base);
  // The packaged standalone game has the same shell, but its entry is at the output root.
  const entries=script.hasAttribute('data-standalone')?['','index.html']:[
    'games/dot-battle/','games/dot-battle/index.html','games/dot-battle/group.html',
    'games/legendary-adventurers/','games/legendary-adventurers/index.html'
  ];
  const accepted=url=>url.origin===base.origin&&entries.some(path=>new URL(path,base).pathname===url.pathname);
  const entryURL=url=>url.pathname+url.search+url.hash;

  if(!script.hasAttribute('data-shell')){
    if(root===root.top){
      if(!phone)return;
      shell.searchParams.set('entry',entryURL(new URL(root.location.href)));
      const version=new URL(script.src).searchParams.get('v');
      if(version)shell.searchParams.set('v',version);
      root.document.documentElement.style.visibility='hidden';
      root.location.replace(shell.href);
    }else{
      // Update the shareable host address without inserting extra history entries.
      api.syncAddress=()=>{try{root.parent.GamePortrait?.syncFrame?.(root);}catch{}};
      root.addEventListener('hashchange',api.syncAddress);
      root.addEventListener('popstate',api.syncAddress);
    }
    return;
  }

  const params=new URLSearchParams(root.location.search);
  let entry;
  try{entry=new URL(params.get('entry')||'',base);}catch{}
  if(!entry||!accepted(entry)){root.location.replace(base.href);return;}
  if(!phone){root.location.replace(entry.href);return;}
  root.addEventListener('DOMContentLoaded',()=>{
    const frame=root.document.querySelector('iframe');
    const mq=root.matchMedia('(orientation: landscape)');
    let lastLandscape=null;
    function layout(){
      const type=root.screen.orientation?.type;
      const angle=root.screen.orientation?.angle??root.orientation;
      let landscape=/^(portrait|landscape)-/.test(type||'')?type.startsWith('landscape'):
        typeof root.orientation==='number'?Math.abs(root.orientation)===90:mq.matches;
      // A software keyboard may make a portrait viewport wider than it is tall.
      if(!type&&typeof root.orientation!=='number'&&lastLandscape!==null){
        try{
          const active=frame.contentDocument?.activeElement;
          if(active?.matches('input,textarea,select,[contenteditable=true]')&&
            root.visualViewport?.height<root.innerHeight)landscape=lastLandscape;
        }catch{}
      }
      lastLandscape=landscape;
      const width=root.document.documentElement.clientWidth;
      const height=root.document.documentElement.clientHeight;
      const turn=landscape?(angle===270||angle===-90?90:-90):0;
      frame.style.width=(landscape?height:width)+'px';
      frame.style.height=(landscape?width:height)+'px';
      frame.style.transform='translate(-50%, -50%) rotate('+turn+'deg)';
    }
    api.syncFrame=source=>{
      if(source!==frame.contentWindow)return;
      try{
        const url=new URL(source.location.href);
        if(!accepted(url))return;
        const address=new URL(root.location.href);
        address.searchParams.set('entry',entryURL(url));
        if(address.href!==root.location.href)root.history.replaceState(null,'',address.href);
        root.document.title=source.document.title;
        frame.title=source.document.title;
      }catch{}
    };
    for(const event of ['resize','orientationchange'])root.addEventListener(event,layout);
    root.screen.orientation?.addEventListener?.('change',layout);
    mq.addEventListener?.('change',layout);
    layout();
    frame.addEventListener('load',()=>api.syncFrame(frame.contentWindow));
    frame.src=entry.href; // Set once; rotation never reloads the game.
  },{once:true});
})(typeof window!=='undefined'?window:globalThis);
