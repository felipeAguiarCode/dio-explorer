/* Redação e diagramas da carreira, compartilhados por artigos estáticos e System Design. */
(function(){
  'use strict';
  const esc=value=>String(value).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
  const inline=text=>esc(text).replace(/`([^`]+)`/g,'<code>$1</code>');
  const prose=text=>text.split('\n\n').map(paragraph=>paragraph.startsWith('### ')
    ?'<h3>'+esc(paragraph.slice(4))+'</h3>'
    :'<p>'+inline(paragraph)+'</p>').join('');
  function sketch(record){
    const [top,bottom,caption]=record.sketch;
    const rows=[top,bottom].map((labels,row)=>labels.map((label,index)=>{
      const x=18+index*234,y=22+row*120;
      return '<g><rect x="'+x+'" y="'+y+'" width="204" height="72" rx="10"/><text x="'+(x+102)+'" y="'+(y+40)+'" text-anchor="middle">'+esc(label)+'</text>'
        +(index<2?'<path d="M'+(x+208)+' '+(y+36)+'h22m-5-5 5 5-5 5"/>':'')+'</g>';
    }).join('')).join('');
    return '<figure class="cyber-sketch" tabindex="0" aria-label="Diagrama explicativo, com deslocamento horizontal em telas pequenas"><svg viewBox="0 0 720 245" role="img" aria-label="'+esc(top.join(' → ')+'. '+bottom.join(' → '))+'">'+rows+'</svg><figcaption>'+esc(caption)+'</figcaption></figure>';
  }
  function story(record){
    const layouts={
      flow:{points:[[90,180],[270,180],[450,180],[630,180]],edges:[[0,1],[1,2],[2,3]]},
      fork:{points:[[95,180],[345,180],[620,75],[620,285]],edges:[[0,1],[1,2],[1,3]]},
      loop:{points:[[95,180],[350,70],[620,180],[350,290]],edges:[[0,1],[1,2],[2,3],[3,0]]},
    };
    const shape=layouts[record.flow.shape],labels=record.flow.labels;
    return {key:'cyber-'+record.id,title:record.flow.title,lead:record.lead,rule:record.takeaways[0],
      nodes:labels.map(([label,kind],i)=>[label,kind,...shape.points[i]]),
      edges:shape.edges.map(([from,to],i)=>[from,to,record.flow.links[i]]),
      steps:record.flow.steps.map(([title,text],i)=>({title,text,focus:[...new Set(shape.edges[Math.min(i,shape.edges.length-1)])],edges:[Math.min(i,shape.edges.length-1)],observation:record.takeaways[i%record.takeaways.length]}))};
  }
  function create(record,{includeLead=true,includeStory=true,includeReferences=true,prefix='cyber-'+record.id}={}){
    const root=document.createElement('div');root.className='cyber-reading';root.dataset.cyberReading=record.id;
    let html=(includeLead?'<p class="cyber-lead">'+esc(record.lead)+'</p>':'')
      +'<aside class="cyber-reading-goal"><strong>O que você vai praticar</strong><p>'+esc(record.goal)+'</p></aside>';
    record.sections.forEach((section,index)=>{
      if(section.platform)html+='<p class="cyber-platform-label">'+esc(section.platform)+'</p>';
      html+='<section class="cyber-chapter"><h2 id="'+prefix+'-'+index+'" tabindex="-1">'+esc(section.title)+'</h2>'+prose(section.text);
      if(section.code)html+='<pre><code>'+esc(section.code)+'</code></pre>';
      if(section.snippets)html+=section.snippets.map(snippet=>'<h3>'+esc(snippet.label)+'</h3><pre><code>'+esc(snippet.code)+'</code></pre>').join('');
      if(section.rows)html+='<div class="cyber-table"><table><thead><tr>'+section.rows[0].map(label=>'<th scope="col">'+esc(label)+'</th>').join('')+'</tr></thead><tbody>'
        +section.rows.slice(1).map(row=>'<tr>'+row.map(cell=>'<td>'+inline(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      html+='</section>';
      if(index===1&&includeStory)html+='<div data-cyber-story></div>';
      if(index===3)html+=sketch(record);
    });
    html+='<section class="cyber-check"><h2 id="'+prefix+'-pratica" tabindex="-1">Uma decisão para praticar</h2><p>'+esc(record.challenge[0])+'</p>'
      +'<div class="cyber-choices">'+record.challenge.slice(1).map(([label],index)=>'<button type="button" data-cyber-answer="'+index+'" aria-pressed="false">'+esc(label)+'</button>').join('')+'</div>'
      +'<output aria-live="polite"></output><button type="button" data-cyber-retry>Tentar novamente</button></section>'
      +'<section class="cyber-takeaways"><h2 id="'+prefix+'-resumo" tabindex="-1">Leve para a próxima prática</h2><ul>'+record.takeaways.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ul></section>'
      +(includeReferences?'<section class="cyber-references"><h2 id="'+prefix+'-fontes" tabindex="-1">Fontes e aprofundamento</h2><ul>'+record.refs.map(([title,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(title)+'</a></li>').join('')+'</ul></section>':'');
    root.innerHTML=html;
    if(record.sections.some(section=>section.platform)){
      const nav=document.createElement('nav');nav.className='cyber-platforms';nav.setAttribute('aria-label','Ir para a instalação no seu sistema');
      record.sections.forEach((section,index)=>{
        if(!section.platform)return;
        const button=document.createElement('button');button.type='button';button.textContent=section.platform;
        button.addEventListener('click',()=>{
          const target=root.querySelector('[id="'+prefix+'-'+index+'"]');
          target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
        });
        nav.append(button);
      });
      root.querySelector('.cyber-reading-goal').after(nav);
    }
    const interactive=includeStory?createConceptStory(story(record),{includeLead:false}):null;
    if(interactive){interactive.dataset.cyberLayout=record.flow.shape;root.querySelector('[data-cyber-story]').replaceWith(interactive);}
    const answer=root.querySelector('.cyber-check output'),choices=root.querySelectorAll('[data-cyber-answer]');
    choices.forEach((button,index)=>button.addEventListener('click',()=>{
      choices.forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
      answer.textContent=record.challenge[index+1][1];
    }));
    root.querySelector('[data-cyber-retry]').addEventListener('click',()=>{
      choices.forEach(option=>option.setAttribute('aria-pressed','false'));answer.textContent='';choices[0].focus();
    });
    root.dispose=()=>interactive?.dispose();return root;
  }
  window.CyberReading={create};
})();
