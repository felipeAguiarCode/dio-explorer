/* Rotas da trilha dentro do blog. O catálogo é estático, os laboratórios são montados por rota. */
(function(){
  'use strict';
  const articles=SYSTEM_DESIGN_ARTICLES, modules=SYSTEM_DESIGN_MODULES;
  const home='#system-design', progressKey='dio-system-design-v1';
  const host=document.getElementById('systemDesignView');
  const baseScript=document.currentScript.src;
  let active, content, labs;
  const esc=value=>String(value).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
  const code=id=>String(id).padStart(2,'0');
  const url=item=>home+'/'+item.slug;
  const heading=(id,text)=>'<h2 class="sd-section-title" id="sd-'+id+'" tabindex="-1">'+esc(text)+'</h2>';
  const jump=(route,section)=>route+'?sec='+section;
  const byId=id=>articles[id-1];
  /* Seções publicadas antes da ampliação continuam apontando ao conceito correspondente. */
  const legacySections={375:[0,1,2,3,4],377:[0,1,2,3,5],378:[0,1,3,4,5],
    407:[0,2,3,4],408:[0,1,2,4],409:[0,3,2,3],410:[0,1,2,3],411:[0,1,3,4]};
  const normalized=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function script(relative){
    return new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.src=new URL(relative,baseScript).href;
      tag.onload=resolve;
      tag.onerror=()=>{tag.remove();reject(new Error('Falha ao carregar '+relative));};
      document.head.append(tag);
    });
  }
  const loadContent=()=>content||(content=Promise.all([
    typeof SD_CONTENT==='undefined'?script('../data/system-design-content.js'):Promise.resolve(),
    window.SYSTEM_DESIGN_CONCEPTS?Promise.resolve():script('../data/system-design-concepts.js'),
  ]).catch(error=>{content=null;throw error;}));
  const loadLabs=()=>labs||(labs=(typeof SD_MODELS==='undefined'?script('system-design-models.js'):Promise.resolve())
    .then(()=>script('system-design-labs.js')).catch(error=>{labs=null;throw error;}));
  function readProgress(){
    try{return new Set(JSON.parse(localStorage.getItem(progressKey)||'[]').filter(id=>Number.isInteger(id)&&byId(id)));}
    catch(error){return new Set();}
  }
  function saveProgress(set){ try{localStorage.setItem(progressKey,JSON.stringify([...set]));}catch(error){} }
  function origami(item){
    const faces={a:1,b:.72,c:.49,d:.28};
    const parts=item.ori[1].split('|').map(shape=>{
      const style=shape[0], path=shape.slice(2);
      if(style==='k'||style==='o'){
        const [x,y,r]=path.split(/[ ,]+/);
        return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(style==='k'?'#17253e':'currentColor')+'"/>';
      }
      if(style==='l'||style==='m') return '<path d="M'+path+'" fill="none" stroke="'+(style==='m'?'#17253e':'currentColor')+'" stroke-width=".9" stroke-linecap="round"/>';
      return '<path d="M'+path+'Z" opacity="'+(faces[style]??1)+'" fill="'+(style==='x'?'#17253e':'currentColor')+'"/>';
    });
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+parts.join('')+'</svg>';
  }
  function banner(title,description,item){
    return '<header class="sd-hero" style="--h:'+((item.id*43+165)%360)+'"><div><h1 tabindex="-1">'+esc(title)+'</h1><p>'+esc(description)+'</p></div>'+origami(item)+'</header>';
  }
  function renderIndex(toolsOnly){
    const done=readProgress();
    host.innerHTML=banner(toolsOnly?'Ferramentas de System Design':'System Design: do zero a sistemas distribuídos',
      toolsOnly?'Calculadoras, modelos e checklists dos 40 artigos.':'12 módulos e 40 artigos, de requisitos a monitoramento de produção.',articles[0])
      +'<nav class="sd-actions" aria-label="Trilha"><a class="sd-btn" href="'+(toolsOnly?home:home+'/tools')+'">'+(toolsOnly?'Ver trilha':'Catálogo de ferramentas')+'</a>'
      +(toolsOnly?'':'<button type="button" class="sd-btn" data-sd-reset>Reiniciar progresso</button>')+'</nav>'
      +'<p class="sd-cue" data-sd-progress>'+done.size+' de '+articles.length+' artigos concluídos</p>'
      +'<label class="sd-search">Buscar na trilha<input type="search" placeholder="Ex.: filas, queues, RTO ou cache"></label>'
      +'<p class="sd-cue" data-sd-count role="status"></p><div data-sd-list></div>';
    const field=host.querySelector('input'), list=host.querySelector('[data-sd-list]');
    function render(){
      const terms=normalized(field.value.trim()).split(/\s+/);
      let count=0;
      list.innerHTML=modules.map(module=>{
        const matches=articles.filter(item=>item.moduleId===module.id&&terms.every(term=>normalized([item.title,item.keywords,item.tool,item.simulation].join(' ')).includes(term)));
        if(!matches.length) return '';
        count+=matches.length;
        const rows=matches.map(item=>toolsOnly
          ?'<article class="sd-tool-card"><a href="'+home+'/tools/'+item.slug+'"><b>'+esc(item.tool)+'</b></a><p>'+esc(item.title)+'</p></article>'
          :'<li><span>'+code(item.id)+'</span><div><a href="'+url(item)+'">'+esc(item.title)+'</a>'
            +(item.prerequisiteIds.length?'<p class="sd-cue">Pré-requisitos '+item.prerequisiteIds.map(id=>'<a href="'+url(byId(id))+'">'+code(id)+'</a>').join(', ')+'</p>':'')+'</div>'
            +'<span class="sd-cue">'+(done.has(item.id)?'Concluído':item.min+' min')+'</span></li>').join('');
        return '<section class="sd-module"><h2>M'+code(module.id)+' · '+esc(module.title)+'</h2><p class="sd-cue">'+esc(module.level)+'</p>'
          +(toolsOnly?'<div class="sd-tools-grid">'+rows+'</div>':'<ol>'+rows+'</ol>')+'</section>';
      }).join('');
      host.querySelector('[data-sd-count]').textContent=count?count+(toolsOnly?' ferramentas':' artigos'):'Nenhum resultado';
    }
    field.addEventListener('input',render);
    const reset=host.querySelector('[data-sd-reset]');
    reset?.addEventListener('click',()=>{
      done.clear(); saveProgress(done); host.querySelector('[data-sd-progress]').textContent='0 de '+articles.length+' artigos concluídos'; render();
    });
    render();
  }
  function related(items){
    return items.map(id=>'<a href="'+url(byId(id))+'">'+code(id)+' · '+esc(byId(id).title)+'</a>').join('<br>');
  }
  function articleContent(item,data){
    const expanded=window.CYBER_READINGS?.[item.catalogId];
    const visualStory=SYSTEM_DESIGN_CONCEPTS[item.slug];
    const sections=expanded?'<div data-cyber-reading-host></div>':data.sections.map(([title,body],i)=>'<section>'+heading('tema-'+(i+1),title)+'<p>'+esc(body)+'</p></section>').join('');
    const options=data.challenge[1].map(([label,result],i)=>'<button class="sd-pick" type="button" data-answer="'+i+'" aria-pressed="false">'+esc(label)+'</button>').join('');
    const readingToc=expanded?[...expanded.sections.map((section,i)=>['cyber-'+i,section.title]),['cyber-pratica','Uma decisão para praticar'],['cyber-resumo','Leve para a próxima prática']]:data.sections.map(([title],i)=>['tema-'+(i+1),title]);
    const toc=[['conceito','Conceito em movimento'],...readingToc,['exemplo','Exemplos e trade-offs'],['simulacao',item.simulation],['ferramenta',item.tool],['decisoes','Checklist'],['desafio','Mini desafio'],['referencias','Referências']];
    host.innerHTML='<a href="'+home+'">← Trilha de System Design</a>'
      +banner(item.title,'Artigo '+code(item.id)+' · Módulo '+code(item.moduleId)+' · '+item.level,item)
      +'<div class="sd-read-grid"><article class="sd-read" aria-label="'+esc(item.title)+'">'
      +'<div class="sd-metadata"><span>'+item.min+' min com prática</span>'+ (item.prerequisiteIds.length?'<details><summary>Pré-requisitos</summary>'+related(item.prerequisiteIds)+'</details>':'<span>Sem pré-requisitos</span>')+'</div>'
      +'<p class="concept-lead">'+esc(expanded?.lead||visualStory.lead)+'</p><p><strong>Objetivo de aprendizagem.</strong> '+esc(data.objective)+'</p><div data-concept-story></div>'+sections
      +'<section>'+heading('exemplo','Exemplos e trade-offs')+'<h3>Cenário simples</h3><p>'+esc(data.simple)+'</p><h3>Com escala ou falhas</h3><p>'+esc(data.scale)+'</p></section>'
      +'<section>'+heading('simulacao',item.simulation)+'<div data-sd-sim class="sd-design"></div></section>'
      +'<section>'+heading('ferramenta',item.tool)+'<div data-sd-tool class="sd-design"></div><a href="'+home+'/tools/'+item.slug+'">Abrir no catálogo</a></section>'
      +'<section>'+heading('decisoes','Decisões e erros comuns')+'<p><strong>Antipadrão.</strong> '+esc(data.error)+'</p><ul>'
      +data.checks.map(line=>'<li><label><input type="checkbox"> '+esc(line)+'</label></li>').join('')+'</ul><p><strong>Em resumo.</strong> '+esc(data.summary)+'</p></section>'
      +'<section>'+heading('desafio','Mini desafio')+'<p>'+esc(data.challenge[0])+'</p><div class="sd-actions">'+options+'</div><output data-sd-feedback class="sd-output" aria-live="polite"></output></section>'
      +'<section class="cyber-references">'+heading('referencias','Referências')+'<ul>'+(expanded?expanded.refs:data.refs.map(key=>SD_REFERENCES[key])).map(([title,address])=>{
        return '<li><a href="'+esc(address)+'" target="_blank" rel="noopener">'+esc(title)+'</a></li>';
      }).join('')+'</ul>'+(item.relatedArticleIds.length?'<p><strong>Leia também</strong><br>'+related(item.relatedArticleIds)+'</p>':'')+'</section>'
      +'<nav class="sd-actions" aria-label="Continuar trilha">'+(byId(item.id-1)?'<a class="sd-btn" href="'+url(byId(item.id-1))+'">← Anterior</a>':'')
      +'<button type="button" class="sd-btn" data-sd-done></button>'+(byId(item.id+1)?'<a class="sd-btn" href="'+url(byId(item.id+1))+'">Próximo →</a>':'<a class="sd-btn" href="'+home+'">Voltar à trilha</a>')+'</nav></article>'
      +'<aside class="sd-toc"><details'+(matchMedia('(min-width:1051px)').matches?' open':'')+'><summary>Neste artigo</summary><nav aria-label="Seções">'
      +toc.map(([id,title])=>'<a data-sd-section="'+id+'" href="'+jump(url(item),id)+'">'+esc(title)+'</a>').join('')+'</nav></details></aside></div>';
    const concept=createConceptStory(visualStory,{includeLead:false});
    const conceptHeading=concept.querySelector('h2');
    conceptHeading.id='sd-conceito';conceptHeading.tabIndex=-1;
    host.querySelector('[data-concept-story]').replaceWith(concept);
    active.signal.addEventListener('abort',()=>concept.dispose(),{once:true});
    if(expanded){
      const reading=CyberReading.create(expanded,{includeLead:false,includeStory:false,includeReferences:false,prefix:'sd-cyber'});
      host.querySelector('[data-cyber-reading-host]').replaceWith(reading);
      active.signal.addEventListener('abort',()=>reading.dispose(),{once:true});
      reading.querySelectorAll('pre').forEach(pre=>{
        const button=document.createElement('button');button.type='button';button.className='sd-btn';button.textContent='Copiar exemplo';
        button.addEventListener('click',async()=>{
          try{await navigator.clipboard.writeText(pre.querySelector('code').textContent);button.textContent='Copiado';}
          catch(error){button.textContent='Selecione o exemplo para copiar';}
        });pre.after(button);
      });
    }
    const done=readProgress(), mark=host.querySelector('[data-sd-done]');
    const renderMark=()=>{
      mark.textContent=done.has(item.id)?'Concluído':'Marcar como concluído';
      mark.setAttribute('aria-pressed',String(done.has(item.id)));
    };
    renderMark();
    mark.addEventListener('click',()=>{
      if(done.has(item.id)) done.delete(item.id); else done.add(item.id);
      saveProgress(done); renderMark();
    });
    const answers=host.querySelectorAll('[data-answer]'), feedback=host.querySelector('[data-sd-feedback]');
    answers.forEach((button,i)=>button.addEventListener('click',()=>{
      answers.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
      feedback.textContent=data.challenge[1][i][1];
    }));
    const links=host.querySelectorAll('[data-sd-section]');
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.find(value=>value.isIntersecting);
      if(!entry) return;
      links.forEach(link=>{
        if('sd-'+link.dataset.sdSection===entry.target.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    },{rootMargin:'-18% 0px -63% 0px'});
    toc.forEach(([id])=>observer.observe(document.getElementById('sd-'+id)));
    active.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
  }
  function locate(section){
    const legacy=/^tema-(\d+)$/.exec(section||'');
    const reading=host.querySelector('[data-cyber-reading]');
    const index=legacy&&legacySections[reading?.dataset.cyberReading]?.[Number(legacy[1])-1];
    const element=section&&(document.getElementById('sd-'+section)
      ||(typeof index==='number'&&document.getElementById('sd-cyber-'+index)));
    if(element&&host.contains(element)){
      element.focus({preventScroll:true});
      element.scrollIntoView({block:'start'});
      return;
    }
    host.querySelector('h1')?.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  let lastRoute='';
  window.closeSystemDesign=function(){ active?.abort(); lastRoute=''; };
  window.openSystemDesign=async function(parts,params){
    const key=parts.join('/'), section=params.get('sec'), toolOnly=parts[1]==='tools';
    if(lastRoute===key&&host.querySelector('h1')){ locate(section); return; }
    window.closeSystemDesign(); active=new AbortController();
    const signal=active.signal;
    const slug=parts[toolOnly?2:1], item=articles.find(value=>value.slug===slug);
    document.title=(item?(toolOnly?item.tool:item.title):'System Design')+' · DIO Explorer';
    if(!slug){renderIndex(toolOnly);lastRoute=key;locate(section);return;}
    if(!item){host.innerHTML='<h1>Artigo não encontrado</h1><a href="'+home+'">Voltar à trilha</a>';locate();return;}
    host.innerHTML=banner(toolOnly?item.tool:item.title,'System Design · '+code(item.id),item);
    try{
      if(!toolOnly){
        await loadContent();
        if(signal.aborted) return;
        articleContent(item,SD_CONTENT[item.id-1]);
      }else{
        host.insertAdjacentHTML('beforeend','<div data-sd-tool class="sd-design"></div><nav class="sd-actions"><a href="'+home+'/tools">Todos os recursos</a><a href="'+url(item)+'">Ler o artigo</a></nav>');
      }
      lastRoute=key;
      locate(section);
      await loadLabs();
      if(signal.aborted) return;
      if(!toolOnly) window.mountSystemDesignLab(host.querySelector('[data-sd-sim]'),item,'simulation',signal);
      window.mountSystemDesignLab(host.querySelector('[data-sd-tool]'),item,'tool',signal);
      if(section) locate(section);
    }catch(error){
      if(signal.aborted) return;
      const target=host.querySelector('[data-sd-tool]')||host;
      target.insertAdjacentHTML('beforeend','<p class="sd-error">Parte do conteúdo não carregou. <a href="'+home+'">Voltar à trilha</a></p>');
      console.error(error);
    }
  };
})();
