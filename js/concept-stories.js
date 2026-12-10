/* Diagramas editoriais. Cada cena tem leitura textual equivalente e avanço manual. */
(function(){
  'use strict';
  const svgNS='http://www.w3.org/2000/svg';
  let sequence=0;
  const icons={
    user:'M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-6 10v-3a6 6 0 0 1 12 0v3',
    app:'M4 3h16v18H4zM4 8h16M8 5.5h1m2 0h1M8 12h8m-8 4h5',
    server:'M3 3h18v7H3zM3 14h18v7H3zM6 6.5h1m-1 11h1M11 6.5h6m-6 11h6',
    database:'M3 6c0-5 18-5 18 0s-18 5-18 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
    queue:'M2 5h20v14H2zM6 9v6m4-6v6m4-6v6m4-6v6',
    document:'M5 2h10l4 4v16H5zM15 2v5h4M8 11h8m-8 4h8m-8 4h5',
    model:'M7 6h10v12H7zM10 2v4m4-4v4m-4 12v4m4-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4M10 10h4v4h-4z',
    shield:'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM7 12l3 3 7-7',
    cache:'M8 2h11l-5 8h6L7 22l3-10H4z',
    clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4v6l4 3',
    tool:'M5 3h14v18H5zM8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h8',
    chart:'M3 2v19h19M6 16l4-5 4 2 6-8',
    search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12 6 6',
    event:'M3 5h18v14H3zM3 5l9 8 9-8',
    check:'M3 12l6 6L21 5',
  };
  function element(name,attributes={}){
    const node=document.createElementNS(svgNS,name);
    Object.entries(attributes).forEach(([key,value])=>node.setAttribute(key,String(value)));
    return node;
  }
  function text(parent,value,x,y,className){
    const node=element('text',{x,y,'text-anchor':'middle',class:className});
    node.textContent=value;parent.append(node);return node;
  }
  function route(from,to,lane){
    const dx=to[2]-from[2],dy=to[3]-from[3];
    const horizontal=Math.abs(dx)>=Math.abs(dy);
    const start={x:from[2]+(horizontal?Math.sign(dx)*67:0),y:from[3]+(horizontal?0:Math.sign(dy)*38)};
    const end={x:to[2]-(horizontal?Math.sign(dx)*67:0),y:to[3]-(horizontal?0:Math.sign(dy)*38)};
    if(horizontal){start.y+=lane;end.y+=lane;}
    else{start.x+=lane;end.x+=lane;}
    const middle=horizontal?(start.x+end.x)/2:(start.y+end.y)/2;
    return {d:horizontal?`M${start.x},${start.y} C${middle},${start.y} ${middle},${end.y} ${end.x},${end.y}`
      :`M${start.x},${start.y} C${start.x},${middle} ${end.x},${middle} ${end.x},${end.y}`,
      x:(start.x+end.x)/2,y:(start.y+end.y)/2-9};
  }
  window.createConceptStory=function(story,{includeLead=true}={}){
    const root=document.createElement('section');
    root.className='concept-story';root.dataset.concept=story.key;
    const title=document.createElement('h2');title.textContent=story.title;root.append(title);
    if(includeLead){
      const lead=document.createElement('p');lead.className='concept-lead';lead.textContent=story.lead;root.append(lead);
    }
    const panel=document.createElement('div');panel.className='concept-panel';root.append(panel);
    const identity='concept-'+(++sequence);
    panel.innerHTML='<figure class="concept-drawing" tabindex="0" aria-label="Diagrama navegável. Use as setas do teclado para deslocar em telas pequenas."><svg viewBox="0 0 720 360" role="img" aria-labelledby="'+identity+'-title '+identity+'-description"></svg><figcaption></figcaption></figure>'
      +'<div class="concept-controls" role="group" aria-label="Controlar explicação visual"><button type="button" data-action="back">← Anterior</button><button type="button" data-action="play" aria-pressed="false">Animar explicação</button><button type="button" data-action="next">Próxima →</button><button type="button" data-action="reset">Recomeçar</button></div>'
      +'<div class="concept-steps" role="group" aria-label="Etapas da explicação"></div><div class="concept-caption" aria-live="polite" aria-atomic="true"><h3></h3><p></p><output></output></div>';
    const svg=panel.querySelector('svg'), defs=element('defs'), marker=element('marker',{id:identity+'-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});
    const arrow=element('path',{d:'M1 1 9 5 1 9',fill:'none',stroke:'currentColor','stroke-width':1.5});marker.append(arrow);defs.append(marker);svg.append(defs);
    const svgTitle=element('title',{id:identity+'-title'});svgTitle.textContent=story.title;svg.append(svgTitle);
    const description=element('desc',{id:identity+'-description'});svg.append(description);
    const paths=story.edges.map(([from,to,label],index)=>{
      const peers=story.edges.map((edge,i)=>({edge,i})).filter(({edge})=>(edge[0]===from&&edge[1]===to)||(edge[0]===to&&edge[1]===from));
      const lane=(peers.findIndex(peer=>peer.i===index)-(peers.length-1)/2)*28;
      const blocked=story.edges[index][3]==='blocked';
      const coordinates=route(story.nodes[from],story.nodes[to],lane),group=element('g',{class:'concept-link'+(blocked?' is-blocked':'')});
      const path=element('path',{d:coordinates.d,'marker-end':'url(#'+identity+'-arrow)'});group.append(path);
      if(blocked)text(group,'×',coordinates.x,coordinates.y+14,'concept-block-label');
      text(group,label,coordinates.x,coordinates.y,'concept-edge-label');svg.append(group);
      return {group,path,blocked};
    });
    const nodes=story.nodes.map(([label,kind,x,y])=>{
      const group=element('g',{class:'concept-node',transform:`translate(${x} ${y})`});
      group.append(element('rect',{x:-67,y:-38,width:134,height:76,rx:12}));
      const icon=element('path',{d:icons[kind]||icons.document,transform:'translate(-12 -27)',class:'concept-icon'});group.append(icon);
      const nodeLabel=text(group,label,0,22,'concept-node-label');
      if(label.length>19&&label.includes(' ')){
        const words=label.split(' ');
        let split=1;
        for(let i=1;i<words.length;i++){
          if(Math.abs(words.slice(0,i).join(' ').length-words.slice(i).join(' ').length)
            <Math.abs(words.slice(0,split).join(' ').length-words.slice(split).join(' ').length))split=i;
        }
        nodeLabel.textContent='';
        [words.slice(0,split).join(' '),words.slice(split).join(' ')].forEach((line,index)=>{
          const span=element('tspan',{x:0,y:14+index*14});span.textContent=line;nodeLabel.append(span);
        });
      }
      svg.append(group);return group;
    });
    const packet=element('circle',{r:4,class:'concept-packet'});svg.append(packet);
    const stepList=panel.querySelector('.concept-steps');
    story.steps.forEach((step,index)=>{
      const button=document.createElement('button');button.type='button';button.textContent=step.title;
      button.addEventListener('click',()=>{stop();current=index;paint();});stepList.append(button);
    });
    const buttons=Object.fromEntries([...panel.querySelectorAll('[data-action]')].map(button=>[button.dataset.action,button]));
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let current=0,playing=false,frameId=0,lastTime=0,elapsed=0,visible=false;
    function paint(){
      const step=story.steps[current];
      nodes.forEach((node,index)=>node.classList.toggle('is-active',step.focus.includes(index)));
      paths.forEach(({group},index)=>group.classList.toggle('is-active',step.edges.includes(index)));
      [...stepList.children].forEach((button,index)=>{
        button.setAttribute('aria-pressed',String(index===current));
      });
      panel.querySelector('.concept-caption h3').textContent=step.title;
      panel.querySelector('.concept-caption p').textContent=step.text;
      panel.querySelector('.concept-caption output').textContent=step.observation;
      const journey=step.edges.map(index=>{
        const [from,to,label]=story.edges[index];return story.nodes[from][0]+' → '+story.nodes[to][0]+' ('+label+')';
      }).join('. ');
      description.textContent=step.text+' '+journey;
      panel.querySelector('figcaption').textContent=journey||'Observe os componentes destacados nesta etapa.';
      buttons.back.disabled=current===0;buttons.next.disabled=current===story.steps.length-1;
      packet.style.display='none';elapsed=0;
    }
    function stop(){
      playing=false;cancelAnimationFrame(frameId);frameId=0;lastTime=0;packet.style.display='none';
      buttons.play.textContent='Animar explicação';buttons.play.setAttribute('aria-pressed','false');
    }
    function tick(now){
      if(!playing||!visible)return;
      elapsed+=lastTime?now-lastTime:0;lastTime=now;
      const selected=story.steps[current].edges.filter(index=>!paths[index].blocked);
      if(!motion.matches&&selected.length){
        const index=selected[Math.floor(elapsed/1500)%selected.length],path=paths[index].path;
        const point=path.getPointAtLength(path.getTotalLength()*(elapsed%1500)/1500);
        packet.setAttribute('cx',point.x);packet.setAttribute('cy',point.y);packet.style.display='';
      }
      if(elapsed>=8000){
        if(current===story.steps.length-1){stop();return;}
        current++;paint();
      }
      frameId=requestAnimationFrame(tick);
    }
    buttons.play.addEventListener('click',()=>{
      if(playing){stop();return;}
      if(current===story.steps.length-1){current=0;paint();}
      playing=true;lastTime=0;buttons.play.textContent='Pausar explicação';buttons.play.setAttribute('aria-pressed','true');
      if(visible)frameId=requestAnimationFrame(tick);
    });
    buttons.back.addEventListener('click',()=>{stop();current=Math.max(0,current-1);paint();});
    buttons.next.addEventListener('click',()=>{stop();current=Math.min(story.steps.length-1,current+1);paint();});
    buttons.reset.addEventListener('click',()=>{stop();current=0;paint();});
    motion.addEventListener('change',stop);
    const observer=new IntersectionObserver(entries=>{
      const wasVisible=visible;visible=entries[0].isIntersecting&&!document.hidden;
      if(!visible){cancelAnimationFrame(frameId);frameId=0;lastTime=0;}
      else if(!wasVisible&&playing)frameId=requestAnimationFrame(tick);
    },{threshold:0.08});
    observer.observe(panel);
    const visibility=()=>{if(document.hidden)stop();};document.addEventListener('visibilitychange',visibility);
    const transcript=document.createElement('details');transcript.className='concept-transcript';
    const summary=document.createElement('summary');summary.textContent='Ler toda a explicação';transcript.append(summary);
    story.steps.forEach(step=>{
      const heading=document.createElement('h3');heading.textContent=step.title;
      const paragraph=document.createElement('p');paragraph.textContent=step.text+' '+step.observation;
      transcript.append(heading,paragraph);
    });root.append(transcript);
    const rule=document.createElement('aside');rule.className='concept-principle';
    const label=document.createElement('strong');label.textContent='Guarde esta ideia';
    const paragraph=document.createElement('p');paragraph.textContent=story.rule;rule.append(label,paragraph);root.append(rule);
    root.dispose=()=>{stop();observer.disconnect();motion.removeEventListener('change',stop);document.removeEventListener('visibilitychange',visibility);};
    paint();return root;
  };
})();
