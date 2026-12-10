/* Destaque editorial por linha, preservando os links dos títulos. */
(function(){
  'use strict';
  const scope=document.querySelector('.blog-stage');
  if(!scope)return;
  const selector='h1,h2,.b-txt h3,.playlist-card h3,.reference-item h3,.prompt-topic h3,.cyber-chapter h3';
  const pending=new Set();let frame=0;
  function paint(){
    frame=0;
    pending.forEach(heading=>{
      if(!heading.isConnected)return;
      const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT,{
        acceptNode:node=>node.textContent.trim()&&!node.parentElement.closest('.title-highlight,svg,button,.sr-only')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT,
      });
      const texts=[];while(walker.nextNode())texts.push(walker.currentNode);
      texts.forEach(node=>{
        const span=document.createElement('span');span.className='title-highlight';node.replaceWith(span);span.append(node);
      });
    });
    pending.clear();
  }
  function collect(node){
    const element=node.nodeType===1?node:node.parentElement;
    if(!element||element.closest('.title-highlight'))return;
    const heading=element.closest(selector);
    if(heading)pending.add(heading);
    element.querySelectorAll(selector).forEach(item=>pending.add(item));
  }
  new MutationObserver(changes=>{
    changes.forEach(change=>change.addedNodes.forEach(collect));
    if(pending.size&&!frame)frame=requestAnimationFrame(paint);
  }).observe(scope,{childList:true,subtree:true});
  collect(scope);paint();
})();
