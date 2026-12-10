/* Renderização e tempo virtual dos modelos de System Design. */
(function(){
  'use strict';
  const esc=value=>String(value).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
  const pretty=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:3});
  const format=value=>typeof value==='number'?pretty.format(value):value??'—';
  const button=(action,label)=>'<button class="sd-btn" type="button" data-sd-action="'+action+'">'+label+'</button>';
  const charts={
    '4-tool':[[1,'O(1)'],[2,'O(log n)'],[3,'O(n)'],[4,'O(n log n)'],[5,'O(n²)']], '8-simulation':[[1,'Pico (RPS)'],[2,'Armazenamento (GB)']],
    '19-simulation':[[1,'Demanda (RPS)'],[2,'Réplicas'],[3,'Fila'],[4,'Descartadas']],
    '21-simulation':[[1,'Versão do primário'],[2,'Versão aplicada']], '25-tool':[[1,'Chegadas ou expirações']],
    '27-simulation':[[3,'Lag de mensagens']], '35-simulation':[[2,'Fila'],[3,'Erros'],[4,'Retries'],[6,'Latência aproximada (ms)']],
    '40-simulation':[[2,'P95 (ms)'],[3,'P99 (ms)'],[4,'Erros (%)'],[5,'Saturação (%)']],
  };

  function fieldHtml(field){
    let fieldMarkup;
    if(field.type==='number') fieldMarkup='<input type="number" required min="'+field.min+'" max="'+field.max+'" step="'+field.step+'" value="'+field.value+'">';
    else if(field.type==='select') fieldMarkup='<select>'+field.options.map(value=>'<option>'+esc(value)+'</option>').join('')+'</select>';
    else if(field.type==='checkbox') fieldMarkup='<input type="checkbox"'+(field.value?' checked':'')+'>';
    else fieldMarkup='<textarea rows="2" maxlength="12000" spellcheck="false">'+esc(field.value)+'</textarea>';
    return '<label>'+esc(field.label)+fieldMarkup+'</label>';
  }
  function graphHtml(frames,index){
    const start=Math.max(0,Math.min(index-1,frames.length-3));
    const nodes=frames.slice(start,start+3);
    const width=620,height=108,pitch=width/nodes.length;
    const nodeWidth=Math.min(150,pitch-25);
    const nodesHtml=nodes.map((frame,i)=>{
      const x=pitch*(i+.5), classes=frame.status==='normal'?'':' sd-node-alert';
      const text=frame.label.length>17?frame.label.slice(0,16)+'…':frame.label;
      const left=x-nodeWidth/2,right=x+nodeWidth/2;
      return (i===0?'':'<path d="M'+(x-pitch+nodeWidth/2)+' 56H'+left+'m-7 -5 7 5-7 5"/>')
        +'<rect x="'+left+'" y="24" width="'+nodeWidth+'" height="62" rx="10" class="sd-node'+classes+(i+start===index?' sd-node-active':'')+'"/>'
        +'<text x="'+x+'" y="50" text-anchor="middle">'+esc(text)+'</text><text x="'+((right+left)/2)+'" y="72" text-anchor="middle" style="font-size:12px">'+esc(frame.status)+'</text>';
    }).join('');
    return '<svg class="sd-graph" role="img" aria-label="Fluxo de etapas. A linha do tempo apresenta os mesmos estados com detalhes." viewBox="0 0 '+width+' '+height+'">'+nodesHtml+'</svg>';
  }
  function rowsHtml(rows){
    if(!rows?.length) return '';
    return '<div class="sd-series" tabindex="0" role="region" aria-label="Dados calculados"><table><caption>Dados da demonstração</caption><tbody>'+
      rows.map(row=>'<tr>'+row.map((value,i)=>i===0?'<th scope="row">'+esc(format(value))+'</th>':'<td>'+esc(format(value))+'</td>').join('')+'</tr>').join('')+
      '</tbody></table></div>';
  }
  function csv(rows){
    return rows.map(row=>row.map(value=>{
      const text=String(value??'');const guarded=typeof value==='string'&&/^[\s]*[=+\-@]/.test(text)?"'"+text:text;
      return '"'+guarded.replace(/"/g,'""')+'"';
    }).join(',')).join('\r\n');
  }
  function fileText(result){return result.format==='csv'&&result.rows?.length?csv(result.rows):result.text;}

  function plot(rows,index,label){
    const values=rows.map(row=>Number(row[index]));
    if(!values.length||values.some(value=>!Number.isFinite(value))) return '';
    const width=520, pad=32, high=Math.max(1,...values), chartWidth=width-pad*2;
    const points=values.map((value,i)=>[pad+(values.length===1?chartWidth/2:chartWidth*i/(values.length-1)),132-97*value/high]);
    return '<svg class="sd-graph" viewBox="0 0 '+width+' 160" role="img" aria-label="'+esc(label)+'. Valores na tabela abaixo.">'
      +'<path d="M'+pad+' 35V132H'+(width-pad)+'"/><polyline fill="none" stroke="#a5caff" stroke-width="3" points="'+points.map(point=>point.join(',')).join(' ')+'"/>'
      +points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#efb183"/>').join('')
      +'<text x="'+pad+'" y="23">'+esc(label)+' · máx. '+esc(format(high))+'</text></svg>';
  }
  function waterfall(rows){
    const max=Math.max(1,...rows.map(row=>row[2]));
    return '<ol class="sd-waterfall" aria-label="Spans da requisição ordenados pelo início">'+rows.map(([label,start,end,duration])=>{
      return '<li><span>'+esc(label)+'</span><span>'+start+'–'+end+' ms ('+duration+' ms)</span><div><i style="left:'+(start/max*100)+'%;width:'+(duration/max*100)+'%"></i></div></li>';
    }).join('')+'</ol>';
  }

  function requirementsBoard(root,fields,refresh){
    const cases=[...fields[0].options].map(option=>option.value), priorities=[...fields[2].options].map(option=>option.value);
    const board=document.createElement('section');
    board.className='sd-requirement-board';
    board.setAttribute('aria-label','Prioridades dos cartões');
    root.querySelector('form').before(board);
    let assignments=new Map(), picked=0;
    function paint(){
      board.innerHTML='<p>Selecione um cartão e uma prioridade, ou arraste o cartão para uma coluna.</p><div class="sd-requirement-columns">'
        +['Sem prioridade',...priorities].map((priority,i)=>'<section data-priority="'+i+'"><h3>'+esc(priority)+'</h3>'
          +cases.map((name,id)=>(assignments.get(id)||0)===i?'<button type="button" draggable="true" class="sd-pick" data-card="'+id+'" aria-pressed="'+(picked===id)+'">'+esc(name)+'</button>':'').join('')
          +(i?'<button type="button" class="sd-btn" data-place="'+i+'">Mover cartão para '+esc(priority.toLowerCase())+'</button>':'')+'</section>').join('')+'</div>';
    }
    function place(id,priority){
      if(!cases[id]||!priorities[priority-1]) return;
      picked=id;assignments.set(id,priority);
      fields[0].value=cases[id];fields[2].value=priorities[priority-1];
      paint();board.querySelector('[data-card="'+id+'"]').focus();refresh();
    }
    board.addEventListener('click',event=>{
      const card=event.target.closest('[data-card]'), placeButton=event.target.closest('[data-place]');
      if(card){
        picked=Number(card.dataset.card);fields[0].value=cases[picked];refresh();
        board.querySelectorAll('[data-card]').forEach(button=>button.setAttribute('aria-pressed',String(button===card)));
      }else if(placeButton) place(picked,Number(placeButton.dataset.place));
    });
    board.addEventListener('dragstart',event=>{
      const card=event.target.closest('[data-card]');
      if(card) event.dataTransfer.setData('application/x-dio-card',card.dataset.card);
    });
    board.addEventListener('dragover',event=>{
      if(event.target.closest('[data-priority]:not([data-priority="0"])')&&event.dataTransfer.types.includes('application/x-dio-card')) event.preventDefault();
    });
    board.addEventListener('drop',event=>{
      const column=event.target.closest('[data-priority]'), data=event.dataTransfer.getData('application/x-dio-card');
      if(!column||!/^\d+$/.test(data)) return;
      event.preventDefault();place(Number(data),Number(column.dataset.priority));
    });
    fields[0].addEventListener('change',()=>{
      picked=fields[0].selectedIndex;
      board.querySelectorAll('[data-card]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.card)===picked)));
    });
    paint();
    return ()=>{ assignments=new Map();picked=0;paint(); };
  }

  window.mountSystemDesignLab=function(root,item,kind,signal){
    const simulation=kind==='simulation';
    const model=(simulation?SD_MODELS.simulations:SD_MODELS.tools)[item.id-1];
    const title=simulation?item.simulation:item.tool;
    root.setAttribute('role','region');
    root.setAttribute('aria-label',title);
    root.innerHTML='<p class="sd-cue">'+(simulation?'Simulação didática com dados fictícios e tempo virtual. Ajuste as entradas e avance para observar o comportamento.':'Ferramenta local. Ajuste os dados do cenário para calcular ou gerar um artefato.')+'</p>'
      +'<form><fieldset class="sd-fields"><legend>Parâmetros</legend>'+model.fields.map(fieldHtml).join('')+'</fieldset>'
      +'<p class="sd-cue"><strong>Como funciona.</strong> '+esc(model.rule)+'</p><div class="sd-actions">'
      +(simulation?button('play','Executar')+button('pause','Pausar')+button('step','Avançar um passo'):'<button class="sd-btn" type="submit">Calcular</button>')
      +button('reset','Restaurar padrão')+button('copy','Copiar resultado')+button('download','Baixar resultado')+'</div></form>'
      +'<p data-sd-notice role="status" class="sd-cue"></p><output data-sd-result class="sd-output" aria-live="polite"></output>'
      +'<div data-sd-graph></div><div data-sd-chart></div><div data-sd-table></div>';
    const form=root.querySelector('form'), elements=[...form.querySelectorAll('input,select,textarea')];
    const result=root.querySelector('[data-sd-result]'), notice=root.querySelector('[data-sd-notice]');
    const graph=root.querySelector('[data-sd-graph]'), chart=root.querySelector('[data-sd-chart]'), table=root.querySelector('[data-sd-table]');
    const controls=Object.fromEntries([...root.querySelectorAll('[data-sd-action]')].map(element=>[element.dataset.sdAction,element]));
    let timer, state, cursor=0, chartMetric=0;
    const metrics=charts[item.id+'-'+kind];
    if(metrics){
      chart.innerHTML='<label class="sd-search">Série do gráfico<select>'+metrics.map(([index,label],i)=>'<option value="'+i+'">'+esc(label)+'</option>').join('')+'</select></label><div data-chart-drawing></div>';
      chart.addEventListener('change',event=>{chartMetric=Number(event.target.value);drawChart();});
    }else if(item.id===39&&simulation) chart.innerHTML='<div data-chart-drawing></div>';
    const drawing=chart.querySelector('[data-chart-drawing]');
    function drawChart(){
      if(!drawing)return;
      drawing.innerHTML=!state?.rows?.length?'':metrics?plot(state.rows,...metrics[chartMetric]):waterfall(state.rows);
    }
    function pause(){clearInterval(timer);timer=null;if(simulation) toggleControls();}
    function toggleControls(){
      if(!simulation)return;
      controls.play.disabled=Boolean(timer)||!state?.frames?.length;
      controls.pause.disabled=!timer;
      controls.step.disabled=!state?.frames?.length||cursor>=state.frames.length-1;
    }
    function draw(){
      const frames=state?.frames;
      if(!frames?.length){graph.replaceChildren();toggleControls();return;}
      const event=frames[cursor];
      graph.innerHTML=graphHtml(frames,cursor)
        +'<p class="sd-cue" aria-live="polite">Passo '+(cursor+1)+' de '+frames.length+' · '+esc(event.status)+'</p>'
        +'<ol class="sd-frames" tabindex="0" aria-label="Linha do tempo">'+frames.slice(0,cursor+1).map((value,i)=>
          '<li'+(i===cursor?' aria-current="step"':'')+'><b>'+esc(value.label)+'</b> · '+esc(value.detail)+'</li>').join('')+'</ol>';
      const list=graph.querySelector('ol');
      list.scrollTop=list.scrollHeight;
      toggleControls();
    }
    function refresh(){
      pause();cursor=0;notice.textContent='';
      if(elements.some(element=>!element.validity.valid)){
        state=null;result.textContent='Há valores inválidos. Confira o tipo e os limites dos campos.';table.replaceChildren();draw();drawChart();return;
      }
      const values=elements.map(element=>element.type==='checkbox'?element.checked:element.type==='number'?element.valueAsNumber:element.value);
      state=model.run(values);
      result.textContent=state.text;
      table.innerHTML=rowsHtml(state.rows);
      draw();
      drawChart();
    }
    function step(){
      if(!state?.frames?.length||cursor>=state.frames.length-1){pause();return;}
      cursor++;
      if(cursor===state.frames.length-1)pause();
      draw();
    }
    controls.play?.addEventListener('click',()=>{
      if(cursor>=state.frames.length-1)cursor=0;
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      timer=setInterval(step,reduced?1100:780);draw();
    });
    controls.pause?.addEventListener('click',pause);
    controls.step?.addEventListener('click',step);
    if(simulation){
      const observer=new IntersectionObserver(entries=>{
        if(!entries.some(entry=>entry.isIntersecting))pause();
      });
      observer.observe(root);
      signal.addEventListener('abort',()=>{observer.disconnect();pause();},{once:true});
    }
    form.addEventListener('input',refresh);
    form.addEventListener('submit',event=>{event.preventDefault();refresh();});
    const resetBoard=simulation&&item.id===2?requirementsBoard(root,elements,refresh):null;
    controls.reset.addEventListener('click',()=>{form.reset();resetBoard?.();refresh();});
    controls.copy.addEventListener('click',async()=>{
      if(!state) return;
      try{await navigator.clipboard.writeText(fileText(state));notice.textContent='Resultado copiado.';}
      catch(error){notice.textContent='Não foi possível acessar a área de transferência. Use Baixar resultado.';}
    });
    controls.download.addEventListener('click',()=>{
      if(!state) return;
      const datatype={json:'application/json',csv:'text/csv',md:'text/markdown',txt:'text/plain',sql:'text/plain',mmd:'text/plain'}[state.format]||'text/plain';
      const file=new Blob([fileText(state)],{type:datatype+';charset=utf-8'});
      const url=URL.createObjectURL(file), link=document.createElement('a');
      link.href=url;link.download=item.slug+'.'+state.format;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
    refresh();
  };
})();
