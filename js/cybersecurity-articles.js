/* Amplia as leituras antes de o blog indexar títulos, sumário e exercícios. */
(function(){
  'use strict';
  Object.values(window.CYBER_READINGS).forEach(record=>{
    const meta=ARTICLES[record.id];
    if(!meta||meta.tag==='System Design')return;
    const post=document.getElementById(record.slug),body=post?.querySelector('.p-body');
    if(!body)return;
    const selectors='.sim,.quiz,[data-command-reference],.prompt-lab,.prompt-worked';
    const retained=[...body.querySelectorAll(selectors)].filter(node=>!node.parentElement.closest(selectors));
    if(record.id===310||record.id===311){
      const reference=document.createElement('div');reference.dataset.commandReference='';
      body.querySelectorAll('table').forEach(table=>{
        const group=document.createElement('section');group.dataset.commandGroup='';
        const label=document.createElement('h3');
        let heading=table.previousElementSibling;
        while(heading&&heading.tagName!=='H2')heading=heading.previousElementSibling;
        label.textContent=heading?.textContent||'Comandos para consulta';group.append(label,table);reference.append(group);
      });
      if(reference.childElementCount)retained.push(reference);
    }
    const previousStory=body.querySelector('.concept-story');
    const investigation=body.querySelector('.prompt-investigation');
    const reading=CyberReading.create(record,{includeLead:false,includeStory:!previousStory});
    if(previousStory)reading.querySelectorAll('.cyber-chapter')[1].after(previousStory);
    if(investigation)reading.querySelector('.cyber-check').before(investigation);
    body.replaceChildren(reading);
    if(retained.length){
      const labs=document.createElement('section');labs.className='cyber-labs';
      const title=document.createElement('h2');title.textContent=meta.tag==='Cheatsheet'?'Referência pesquisável para praticar':'Laboratório e exercícios';
      labs.append(title);
      const descriptions={
        320:'O mock usa um cadastro fictício de alunos para explorar métodos, rotas, JSON e status. Compare uma consulta existente com /alunos/99 e observe a resposta. Os dados ficam neste navegador.',
        321:'O montador usa uma tabela fictícia de alunos para praticar seleção, filtros e ordenação. Ele cobre esse subconjunto de SQL. Os exemplos de joins e transações do texto exigem um banco de laboratório separado.',
        322:'O terminal visual trabalha com uma lista de notas para mostrar acesso, fatiamento e funções básicas. A análise de eventos do texto combina essas mesmas estruturas com dicionários e validação.',
      };
      if(descriptions[record.id]){const intro=document.createElement('p');intro.textContent=descriptions[record.id];labs.append(intro);}
      labs.append(...retained);reading.querySelector('.cyber-check').before(labs);
    }
    const next=document.createElement('p');next.className='p-next';
    const back=document.createElement('a');back.href='roadmap.html#ciberseguranca';back.textContent='Continuar no roadmap de Cibersegurança →';next.append(back);
    body.append(next);
    Object.assign(post.dataset,{title:record.title||meta.t,sub:record.lead,min:record.min});
    post.dataset.readingTime='practice';
  });
})();
