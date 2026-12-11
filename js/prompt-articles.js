/* Renderiza a série antes de o blog montar o arquivo, a navegação e os quizzes. */
(function(){
  'use strict';

  function esc(value){
    return String(value).replace(/[&<>"]/g,function(char){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char];
    });
  }

  function sectionsHtml(sections){
    return sections.map(function([heading,topics]){
      return '<section class="prompt-chapter"><h2>'+esc(heading)+'</h2>'+topics.map(function([term,description]){
        return '<section class="prompt-topic"><h3>'+esc(term)+'</h3><p>'+esc(description)+'</p></section>';
      }).join('')+'</section>';
    }).join('');
  }

  function quizHtml(questions,index){
    return '<h2>Teste seu entendimento</h2><div class="quiz">'+questions.map(function([question,right,wrong1,wrong2,reason],position){
      var answer=(index+position)%3, options=[wrong1,wrong2];
      options.splice(answer,0,right);
      return '<div class="q" data-ans="'+answer+'"><p>'+esc(question)+'</p><div class="opts">'+options.map(function(option){
        return '<button class="opt" type="button">'+esc(option)+'</button>';
      }).join('')+'</div><p class="why" hidden>'+esc(reason)+'</p></div>';
    }).join('')+'</div>';
  }

  async function copyEditor(editor,status){
    try{
      await navigator.clipboard.writeText(editor.value);
      status.textContent='Exemplo copiado.';
    }catch(error){
      editor.focus();
      editor.select();
      status.textContent='O texto está selecionado para copiar.';
    }
  }

  function setupLab(article,lab){
    var scenario=lab[0], variants=lab[1], root=article.querySelector('.prompt-lab');
    root.innerHTML='<fieldset><legend>'+esc(scenario)+'</legend><div class="prompt-variants">'+variants.map(function([label],index){
      return '<label><input type="radio" name="'+article.id+'-variant" value="'+index+'"'+(index===0?' checked':'')+'>'+esc(label)+'</label>';
    }).join('')+'</div></fieldset><label class="prompt-editor">Edite o exemplo<textarea rows="5" spellcheck="false"></textarea></label>'
      +'<div class="prompt-lab-actions"><output class="prompt-length"></output><button class="sim-btn" type="button">Copiar exemplo</button>'
      +'<button class="sim-btn ghost" type="button">Restaurar versão</button></div><p class="prompt-copy-note" role="status"></p>'
      +'<p class="prompt-feedback" aria-live="polite"></p>';
    var editor=root.querySelector('textarea'), feedback=root.querySelector('.prompt-feedback');
    var copyNote=root.querySelector('.prompt-copy-note'), length=root.querySelector('.prompt-length');
    var copy=root.querySelector('.sim-btn'), reset=root.querySelector('.sim-btn.ghost');
    var drafts=variants.map(function(variant){return variant[1];});
    var active=0;
    function updateLength(){ length.textContent=Array.from(editor.value).length+' caracteres'; }
    function showVariant(index){
      active=index;
      editor.value=drafts[active];
      feedback.textContent=variants[active][2];
      copyNote.textContent='';
      updateLength();
    }
    root.querySelector('fieldset').addEventListener('change',function(event){showVariant(Number(event.target.value));});
    editor.addEventListener('input',function(){drafts[active]=editor.value; updateLength();});
    reset.addEventListener('click',function(){drafts[active]=variants[active][1]; showVariant(active); editor.focus();});
    copy.addEventListener('click',function(){copyEditor(editor,copyNote);});
    showVariant(0);
  }

  function workedHtml(workshop){
    return '<section class="prompt-worked"><h2>'+esc(workshop.title)+'</h2><p>'+esc(workshop.setup)+'</p><ol>'
      +workshop.worked.map(function([title,description]){return '<li><strong>'+esc(title)+'</strong> '+esc(description)+'</li>';}).join('')
      +'</ol><aside class="one"><strong>Para aplicar no seu projeto</strong><p>'+esc(workshop.takeaway)+'</p></aside></section>';
  }

  function investigationFigure([slug,alt,caption]){
    const src='../assets/blog/prompts/diagramas/'+esc(slug)+'.webp';
    return '<figure class="prompt-plate"><img src="'+src+'"'
      +' width="1200" height="800" loading="lazy" decoding="async" alt="'+esc(alt)+'">'
      +'<figcaption>'+esc(caption)+' <a href="'+src+'" target="_blank" rel="noopener">Ampliar imagem</a></figcaption></figure>';
  }

  function createExperiment(slug,experiment){
    const panel=document.createElement('section');
    panel.className='prompt-experiment';
    const id='prompt-'+slug+'-range';
    panel.innerHTML='<h3>'+esc(experiment.title)+'</h3><p>'+esc(experiment.setup)+'</p>'
      +'<label for="'+id+'">'+esc(experiment.label)+' <b aria-hidden="true"></b></label>'
      +'<input id="'+id+'" type="range" min="'+experiment.min+'" max="'+experiment.max+'" step="'+experiment.step+'" value="'+experiment.initial+'">'
      +'<output for="'+id+'" aria-live="polite"></output>';
    const range=panel.querySelector('input'), value=panel.querySelector('b'), result=panel.querySelector('output');
    function update(){
      value.textContent=range.valueAsNumber.toLocaleString('pt-BR');
      result.textContent=experiment.result(range.valueAsNumber);
    }
    range.addEventListener('input',update);
    update();
    return panel;
  }

  function createInvestigation(slug,study){
    const section=document.createElement('section');
    section.className='prompt-investigation';
    const reading=study.paragraphs.map(function(paragraph,i){
      return '<p>'+esc(paragraph)+'</p>'+(study.figures[i]?investigationFigure(study.figures[i]):'');
    }).join('');
    const choices=study.claims.map(function([claim],i){
      const noteId='prompt-'+slug+'-evidence-'+i;
      return '<div class="prompt-claim"><label><input type="checkbox" aria-describedby="'+noteId+'">'
        +'<span>'+esc(claim)+'</span></label><p id="'+noteId+'" hidden></p></div>';
    }).join('');
    section.innerHTML='<h2>'+esc(study.title)+'</h2>'+reading
      +'<form class="prompt-evidence"><div class="prompt-source"><h3>'+esc(study.source)+'</h3><p>'+esc(study.evidence)+'</p></div>'
      +'<fieldset><legend>'+esc(study.question)+'</legend><p>Marque todas as afirmações sustentadas pelo caso.</p>'
      +choices+'</fieldset><div class="prompt-evidence-actions"><button type="submit">Conferir análise</button>'
      +'<button type="reset">Recomeçar</button></div><output aria-live="polite" aria-atomic="true"></output></form>';
    const form=section.querySelector('form'), output=form.querySelector('output');
    const rows=Array.from(form.querySelectorAll('.prompt-claim'));
    function clearReview(){
      rows.forEach(function(row){
        delete row.dataset.match;
        const note=row.querySelector('p');
        note.hidden=true;
        note.textContent='';
      });
      output.textContent='';
    }
    form.addEventListener('change',clearReview);
    form.addEventListener('reset',function(){
      clearReview();
      rows[0].querySelector('input').focus();
    });
    form.addEventListener('submit',function(event){
      event.preventDefault();
      if(!form.querySelector('input:checked')){
        output.textContent='Selecione pelo menos uma afirmação para conferir sua análise.';
        return;
      }
      let matches=0;
      rows.forEach(function(row,i){
        const [,supported,explanation]=study.claims[i];
        const match=row.querySelector('input').checked===supported;
        if(match) matches++;
        row.dataset.match=String(match);
        const note=row.querySelector('p');
        note.textContent=(match?'Decisão correta. ':'Reveja sua escolha. ')+explanation;
        note.hidden=false;
      });
      output.textContent=matches+' de '+rows.length+' decisões corretas. '
        +(matches===rows.length?'Sua análise corresponde às evidências.':'Confira os comentários junto de cada afirmação e tente novamente.');
    });
    if(study.experiment) section.append(createExperiment(slug,study.experiment));
    return section;
  }

  var statusHtml='<output class="prompt-practice-result" aria-live="polite"></output>';

  function composeExercise(root,exercise){
    root.innerHTML='<div class="prompt-exercise-controls">'+exercise.fields.map(function([name,options]){
      return '<label>'+esc(name)+'<select>'+options.map(function([label,text]){
        return '<option value="'+esc(text)+'">'+esc(label)+'</option>';
      }).join('')+'</select></label>';
    }).join('')+'</div><label class="prompt-editor">Prompt montado<textarea rows="5" readonly></textarea></label>'
      +'<div class="prompt-lab-actions"><button class="sim-btn" type="button">Copiar prompt montado</button><output aria-live="polite"></output></div>'
      +'<p class="prompt-feedback">'+esc(exercise.check)+'</p>';
    var editor=root.querySelector('textarea'), output=root.querySelector('output');
    var fields=Array.from(root.querySelectorAll('select'));
    function update(){
      editor.value=fields.map(function(field){return field.value;}).join('\n');
      output.textContent='';
    }
    root.addEventListener('change',update);
    root.querySelector('button').addEventListener('click',function(){copyEditor(editor,output);});
    update();
  }

  function caseExercise(root,exercise){
    root.innerHTML='<label class="prompt-exercise-label">Situação<select>'+exercise.cases.map(function([name],i){
      return '<option value="'+i+'">'+esc(name)+'</option>';
    }).join('')+'</select></label><p class="prompt-case-description" aria-live="polite"></p><div class="prompt-lab-actions prompt-case-choices"></div>'+statusHtml;
    var selection=root.querySelector('select'), description=root.querySelector('.prompt-case-description');
    var choices=root.querySelector('.prompt-case-choices'), output=root.querySelector('output');
    function selectCase(){
      var current=exercise.cases[Number(selection.value)];
      description.textContent=current[1];
      choices.replaceChildren();
      output.textContent='';
      current[2].forEach(function([action,result]){
        var button=document.createElement('button');
        button.type='button'; button.className='sim-btn ghost'; button.textContent=action;
        button.setAttribute('aria-pressed','false');
        button.addEventListener('click',function(){
          choices.querySelectorAll('button').forEach(function(choice){choice.setAttribute('aria-pressed',String(choice===button));});
          output.textContent=result;
        });
        choices.appendChild(button);
      });
    }
    selection.addEventListener('change',selectCase);
    selectCase();
  }

  function numberExercise(root,exercise){
    root.innerHTML='<div class="prompt-exercise-controls">'+exercise.fields.map(function([name,min,max,value]){
      return '<label>'+esc(name)+'<input type="number" required min="'+min+'" max="'+max+'" value="'+value+'"></label>';
    }).join('')+'</div>'+statusHtml;
    var input=Array.from(root.querySelectorAll('input')), output=root.querySelector('output');
    function update(){
      output.textContent=input.every(function(field){return field.validity.valid;})
        ?exercise.calculate(input.map(function(field){return field.valueAsNumber;})):'Preencha todos os campos com números inteiros dentro dos limites.';
    }
    root.addEventListener('input',update);
    update();
  }

  function textExercise(root,exercise){
    root.innerHTML='<form class="prompt-exercise-form"><div class="prompt-lab-actions">'+exercise.examples.map(function([label],index){
      return '<button class="sim-btn ghost" type="button" data-example="'+index+'">'+esc(label)+'</button>';
    }).join('')+'</div><label class="prompt-editor">'+esc(exercise.label)+'<textarea rows="6" spellcheck="false"></textarea></label>'
      +'<div class="prompt-lab-actions"><button class="sim-btn" type="submit">Executar verificação</button></div>'+statusHtml+'</form>';
    var editor=root.querySelector('textarea'), output=root.querySelector('output');
    function loadExample(index){ editor.value=exercise.examples[index][1]; output.textContent=''; }
    root.querySelectorAll('[data-example]').forEach(function(button){
      button.addEventListener('click',function(){ loadExample(Number(button.dataset.example)); });
    });
    editor.addEventListener('input',function(){output.textContent='';});
    root.querySelector('form').addEventListener('submit',function(event){
      event.preventDefault();
      output.textContent=exercise.check(editor.value);
    });
    loadExample(0);
  }

  function contextExercise(root,exercise){
    root.innerHTML='<p>Janela de '+exercise.limit+' tokens, com '+exercise.reserve+' reservados para a saída.</p><fieldset class="prompt-context">'
      +'<legend>Blocos de contexto</legend>'+exercise.items.map(function([name,cost,selected],i){
        return '<label><input type="checkbox" value="'+i+'"'+(selected?' checked':'')+'><span>'+esc(name)+'</span><small>'+cost+' tokens</small></label>';
      }).join('')+'</fieldset>'+statusHtml;
    var output=root.querySelector('output');
    function update(){
      var selected=Array.from(root.querySelectorAll('input:checked'),function(input){return Number(input.value);});
      var used=selected.reduce(function(total,i){return total+exercise.items[i][1];},exercise.reserve), available=exercise.limit-used;
      var feedback=available<0?'Excesso de '+(-available)+' tokens.':'Margem de '+available+' tokens.';
      if(exercise.required.some(function(i){return !selected.includes(i);})) feedback+=' Faltam a pergunta, as regras ou a fonte vigente.';
      if(selected.includes(exercise.stale)) feedback+=' A política arquivada pode confundir a resposta sobre a vigência atual.';
      output.textContent=used+' tokens no total. '+feedback;
    }
    root.addEventListener('change',update);
    update();
  }

  function sequenceExercise(root,exercise){
    root.innerHTML='<p>'+esc(exercise.instruction)+'</p><div class="prompt-lab-actions">'+exercise.steps.map(function([label],index){
      return '<button class="sim-btn ghost" type="button" data-step="'+index+'">'+esc(label)+'</button>';
    }).join('')+'</div><ol class="prompt-sequence" aria-label="Sequência escolhida" aria-live="polite"></ol>'
      +'<div class="prompt-lab-actions"><button class="sim-btn" type="button" data-verify>Conferir ordem</button>'
      +'<button class="sim-btn ghost" type="button" data-undo>Desfazer última etapa</button></div>'+statusHtml;
    var chosen=[], steps=Array.from(root.querySelectorAll('[data-step]')), list=root.querySelector('ol');
    var output=root.querySelector('output'), undo=root.querySelector('[data-undo]');
    function update(){
      list.innerHTML=chosen.map(function(i){return '<li>'+esc(exercise.steps[i][0])+'</li>';}).join('');
      steps.forEach(function(button,i){ button.setAttribute('aria-pressed',String(chosen.includes(i))); });
      undo.disabled=!chosen.length;
      output.textContent='';
    }
    steps.forEach(function(button,i){button.addEventListener('click',function(){
      if(chosen.includes(i)) chosen=chosen.filter(function(value){return value!==i;});
      else chosen.push(i);
      update();
    });});
    undo.addEventListener('click',function(){ var last=chosen.pop(); update(); steps[last].focus(); });
    root.querySelector('[data-verify]').addEventListener('click',function(){
      if(chosen.length!==exercise.steps.length){ output.textContent='Inclua todas as etapas antes de conferir.'; return; }
      var mismatch=chosen.findIndex(function(i,index){return i!==exercise.order[index];});
      output.textContent=mismatch<0?exercise.order.map(function(i){return exercise.steps[i][1];}).join(' ')
        :'Revise o passo '+(mismatch+1)+'. Uma etapa anterior deve atender a este requisito: '+exercise.steps[exercise.order[mismatch]][1];
    });
    update();
  }

  function referenceExercise(root,exercise){
    var categories=Array.from(new Set(exercise.entries.map(function(entry){return entry[1];})));
    root.innerHTML='<div class="prompt-exercise-controls"><label>Buscar por termo<input type="search" placeholder="Ex.: tokens, RAG ou schema"></label>'
      +'<label>Tipo de fonte<select><option value="">Todos os tipos</option>'+categories.map(function(category){
        return '<option>'+esc(category)+'</option>';
      }).join('')+'</select></label></div>'+statusHtml+'<ul class="prompt-reference-list"></ul>';
    var search=root.querySelector('input'), filter=root.querySelector('select'), output=root.querySelector('output');
    var list=root.querySelector('ul');
    function normalize(text){ return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }
    function update(){
      var query=normalize(search.value.trim());
      var matches=exercise.entries.filter(function(entry){
        return (!filter.value||filter.value===entry[1])&&normalize(entry.slice(0,3).join(' ')).includes(query);
      });
      output.textContent=matches.length===1?'1 referência encontrada':matches.length?matches.length+' referências encontradas':'Nenhuma referência encontrada';
      list.innerHTML=matches.map(function([name,category,description,reference]){
        var internal=reference.startsWith('#'), href=internal?reference:PROMPT_REFERENCES[reference][1];
        return '<li><a href="'+esc(href)+'"'+(internal?'':' target="_blank" rel="noopener"')+'>'+esc(name)+'</a>'
          +'<small>'+esc(category)+'</small><p>'+esc(description)+'</p></li>';
      }).join('');
    }
    search.addEventListener('input',update);
    filter.addEventListener('change',update);
    update();
  }

  var exerciseRenderers={compose:composeExercise,cases:caseExercise,number:numberExercise,text:textExercise,
    context:contextExercise,sequence:sequenceExercise,index:referenceExercise};

  function setupBudget(article){
    var root=document.createElement('div');
    root.className='prompt-lab prompt-budget';
    root.innerHTML='<div class="prompt-budget-fields"><label>Janela<input type="number" min="1" value="8000"></label>'
      +'<label>Entrada<input type="number" min="0" value="6000"></label><label>Reserva de saída<input type="number" min="0" value="1500"></label></div>'
      +'<p><output aria-live="polite"></output></p>';
    var fields=Array.from(root.querySelectorAll('input')), output=root.querySelector('output');
    function update(){
      if(fields.some(function(field){return !field.value||!field.validity.valid;})){
        output.textContent='Preencha as três quantidades em tokens.';
        return;
      }
      var remaining=fields[0].valueAsNumber-fields[1].valueAsNumber-fields[2].valueAsNumber;
      output.textContent=remaining<0?'Excedeu a janela em '+(-remaining).toLocaleString('pt-BR')+' tokens.'
        :'Margem de '+remaining.toLocaleString('pt-BR')+' tokens.';
    }
    root.addEventListener('input',update);
    article.querySelector('.prompt-lab').after(root);
    update();
  }

  function setupSchema(article){
    var root=document.createElement('form');
    root.className='prompt-lab prompt-schema';
    root.innerHTML='<label class="prompt-editor">Teste um JSON com a chave categoria<textarea rows="3" spellcheck="false">{"categoria":"acesso"}</textarea></label>'
      +'<button class="sim-btn" type="submit">Validar contrato</button><output aria-live="polite"></output>';
    root.addEventListener('submit',function(event){
      event.preventDefault();
      var output=root.querySelector('output'), data;
      try{ data=JSON.parse(root.querySelector('textarea').value); }
      catch(error){ output.textContent='JSON inválido. Confira aspas e vírgulas.'; return; }
      var valid=data&&Object.keys(data).length===1&&['acesso','outro'].includes(data.categoria);
      output.textContent=valid?'Contrato aceito. A evidência ainda precisa ser conferida.':'Use somente a chave categoria com acesso ou outro.';
    });
    article.querySelector('.prompt-lab').after(root);
  }

  var postList=document.querySelector('.post-main');
  PROMPT_ARTICLES.forEach(function([id,slug],index){
    var meta=ARTICLES[id], lesson=PROMPT_LESSONS[slug], workshop=PROMPT_WORKSHOPS[slug], article=document.createElement('article');
    article.className='post';
    article.id='prompt-'+slug;
    article.hidden=true;
    Object.assign(article.dataset,{tag:meta.tag,title:meta.t,sub:meta.sub,min:meta.min,cover:'prompts/'+slug});
    article.innerHTML='<div class="p-cover"></div><div class="p-body"><div data-concept-story></div>'+sectionsHtml(lesson.sections)
      +'<h2>Exemplo de aplicação</h2><pre><code>'+esc(lesson.example)+'</code></pre>'
      +workedHtml(workshop)
      +'<h2>Laboratório de prompts</h2><p>Compare as abordagens e adapte o exemplo. O laboratório usa cenários locais.</p><div class="prompt-lab"></div>'
      +'<h2>'+esc(workshop.exercise.title)+'</h2><div class="prompt-lab prompt-practice"></div>'
      +quizHtml(lesson.quiz,index)+'<h2>Referências</h2><ul>'+lesson.refs.map(function(key){
        var reference=PROMPT_REFERENCES[key];
        return '<li><a href="'+esc(reference[1])+'" target="_blank" rel="noopener">'+esc(reference[0])+'</a></li>';
      }).join('')+'</ul><p class="p-next"><a href="#playlist/prompts">Ver a sequência de 20 artigos</a></p></div>';
    article.querySelector('[data-concept-story]').replaceWith(createConceptStory(PROMPT_CONCEPTS[slug]));
    article.querySelector('.prompt-chapter').after(createInvestigation(slug,PROMPT_INVESTIGATIONS[slug]));
    setupLab(article,lesson.lab);
    exerciseRenderers[workshop.exercise.kind](article.querySelector('.prompt-practice'),workshop.exercise);
    if(slug==='funcionamento') setupBudget(article);
    if(slug==='estruturacao') setupSchema(article);
    postList.appendChild(article);
  });
})();
