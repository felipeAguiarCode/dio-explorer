/* Acabamento progressivo. Conteúdo e controles funcionam também sem este script. */
(function(){
  'use strict';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const root=document.documentElement;
  const revealSelector='.hero-in>h1,.hero-in>.lede,.hero-cta-row,.m-hero h1,.m-hero .lede,.card,.b-item,.playlist-card,.sd-module,.sd-tool-card,.concept-panel';
  const ambientSelector='.hero,.m-hero,.space,.qr-tree,.qr-hero,.gdiv';
  const scheduled=new WeakSet(),animations=new Set(),videos=new Map();
  let tocObserver,queued=0,quizRoot=null;

  function animate(node,keyframes,options={}){
    if(motion.matches||document.hidden||!node.animate)return;
    const animation=node.animate(keyframes,{duration:400,easing:'cubic-bezier(.22,1,.36,1)',...options});
    animations.add(animation);
    const release=()=>animations.delete(animation);
    animation.addEventListener('finish',release,{once:true});
    animation.addEventListener('cancel',release,{once:true});
    return animation;
  }
  function arrive(node,index=0){
    animate(node,[{opacity:.35,translate:'0 10px'},{opacity:1,translate:'0 0'}],{delay:Math.min(index,4)*35});
  }
  const revealObserver=new IntersectionObserver(entries=>{
    entries.filter(entry=>entry.isIntersecting).forEach((entry,index)=>{
      revealObserver.unobserve(entry.target);arrive(entry.target,index);
    });
  },{threshold:.07});

  function updateAmbient(element,visible){
    const paused=!visible||document.hidden||motion.matches;
    element.classList.toggle('ui-ambient-paused',paused);
    element.querySelectorAll('video[autoplay]').forEach(video=>{
      if(paused){
        if(!video.paused)videos.set(video,true);
        video.pause();
      }else if(videos.has(video)){
        videos.delete(video);video.play().catch(()=>{});
      }
    });
    element.dataset.uiVisible=String(visible);
  }
  const ambientObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>updateAmbient(entry.target,entry.isIntersecting));
  },{threshold:0});

  function updateToc(){
    if(!document.getElementById('postWrap')||document.getElementById('postWrap').hidden)return;
    const post=document.querySelector('.post:not([hidden])'),buttons=[...document.querySelectorAll('.post-side [data-heading]')];
    if(!post||!buttons.length)return;
    if(tocObserver)tocObserver.disconnect();
    const headings=[...post.querySelectorAll('.p-body h2')].filter(heading=>!heading.closest('[data-platform]'));
    tocObserver=new IntersectionObserver(entries=>{
      const entry=entries.find(item=>item.isIntersecting);
      if(!entry)return;
      const index=headings.indexOf(entry.target);
      buttons.forEach(button=>{
        if(Number(button.dataset.heading)===index)button.setAttribute('aria-current','location');
        else button.removeAttribute('aria-current');
      });
    },{rootMargin:'-16% 0px -65% 0px'});
    headings.forEach(heading=>tocObserver.observe(heading));
  }
  function updateQuiz(){
    const body=document.getElementById('quizBody'),view=body?.firstElementChild;
    if(!view||view===quizRoot)return;
    quizRoot=view;
    const pieces=view.querySelectorAll('.quiz-progress,.quiz-question,.quiz-step-hint,.quiz-option');
    if(pieces.length)pieces.forEach((piece,index)=>arrive(piece,index));
    else arrive(view);
  }
  function discover(){
    queued=0;
    document.querySelectorAll(revealSelector).forEach(node=>{
      if(scheduled.has(node))return;
      scheduled.add(node);revealObserver.observe(node);
    });
    document.querySelectorAll(ambientSelector).forEach(node=>{
      if(node.dataset.uiVisible!==undefined)return;
      node.dataset.uiVisible='false';ambientObserver.observe(node);
    });
    updateQuiz();
  }
  function schedule(){if(!queued)queued=requestAnimationFrame(discover);}
  const mutations=new MutationObserver(changes=>{
    changes.forEach(change=>change.removedNodes.forEach(node=>{
      if(node.nodeType!==1)return;
      const removed=[node,...node.querySelectorAll(revealSelector+','+ambientSelector)];
      removed.forEach(element=>{
        revealObserver.unobserve(element);ambientObserver.unobserve(element);scheduled.delete(element);
        if(element.matches(ambientSelector))delete element.dataset.uiVisible;
      });
    }));
    const relevant=changes.some(change=>change.type==='childList'&&(change.addedNodes.length||change.removedNodes.length));
    if(relevant)schedule();
    const sideChanged=changes.some(change=>change.type==='childList'&&change.target.closest?.('#postSide'));
    if(sideChanged)updateToc();
  });
  mutations.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('hashchange',()=>{
    tocObserver?.disconnect();
    requestAnimationFrame(()=>{
      const section=document.querySelector('#artigos:not([hidden]),#playlistView:not([hidden]),#playlists:not([hidden])');
      if(section)arrive(section);
      updateToc();schedule();
    });
  });
  document.addEventListener('change',event=>{
    const card=event.target.closest('.quiz-option');
    if(card)animate(card.querySelector('.quiz-option-card'),[{scale:.99},{scale:1.008,offset:.55},{scale:1}],{duration:280});
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('.tl-add,.content-search-save');
    if(button)animate(button,[{scale:.9},{scale:1.08,offset:.6},{scale:1}],{duration:300});
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      const search=document.querySelector('.content-search[open]');
      if(search){event.preventDefault();search.close();}
      return;
    }
    if(event.key!=='Tab'||document.querySelector('dialog[open]'))return;
    const panel=document.querySelector('.dp-panel.show');
    if(!panel)return;
    const controls=[...panel.querySelectorAll('a[href],button,input,select,textarea,[tabindex="0"]')]
      .filter(element=>!element.disabled&&element.getClientRects().length);
    const first=controls[0],last=controls.at(-1);
    if(!first)return;
    const outside=!panel.contains(document.activeElement);
    if(event.shiftKey&&(document.activeElement===first||outside)){
      event.preventDefault();last.focus();
    }else if(!event.shiftKey&&(document.activeElement===last||outside)){
      event.preventDefault();first.focus();
    }
  });

  function syncVisibility(){
    root.toggleAttribute('data-ui-hidden',document.hidden);
    if(document.hidden||motion.matches)animations.forEach(animation=>animation.cancel());
    document.querySelectorAll(ambientSelector).forEach(element=>updateAmbient(element,element.dataset.uiVisible==='true'));
  }
  document.addEventListener('visibilitychange',syncVisibility);
  motion.addEventListener('change',syncVisibility);
  window.addEventListener('pagehide',()=>{
    animations.forEach(animation=>animation.cancel());
    cancelAnimationFrame(queued);queued=0;
  });
  window.addEventListener('pageshow',()=>{syncVisibility();schedule();});

  const header=document.querySelector('.topbar');
  if(header){
    const sentinel=document.createElement('span');
    sentinel.style.cssText='position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none';
    sentinel.setAttribute('aria-hidden','true');document.body.prepend(sentinel);
    new IntersectionObserver(([entry])=>header.toggleAttribute('data-scrolled',!entry.isIntersecting)).observe(sentinel);
  }
  discover();updateToc();syncVisibility();
})();
