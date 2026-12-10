/* Busca do catálogo no cabeçalho de todas as páginas. */
(function(){
  'use strict';

  var bar=document.querySelector('.topbar-in');
  if(!bar||!window.DioPlan) return;

  var style=document.createElement('style');
  style.textContent=`
    :root .topbar .topbar-in{gap:clamp(7px,1vw,14px)}
    .topbar-in>.content-search-trigger{display:flex;flex:0 1 clamp(180px,30vw,440px);min-width:125px;min-height:40px;
      align-items:center;gap:9px;padding:8px 12px;border:1px solid #ffffff26;border-radius:9px;background:#ffffff12;
      color:#e4deea;font:600 .86rem/1.2 system-ui,sans-serif;cursor:pointer;text-align:left;white-space:nowrap}
    .content-search-trigger:hover{background:#ffffff22}
    .content-search-trigger svg{width:17px;height:17px;flex:none}
    .content-search-trigger span{flex:1}
    .content-search-trigger kbd{font:inherit;font-size:.69rem;color:#c9c0d0}
    html:has(.content-search[open]){overflow:hidden}
    .content-search{position:fixed;inset:12dvh 0 auto;margin:0 auto;width:min(720px,calc(100% - 24px));max-width:none;
      max-height:calc(88dvh - 12px);padding:0;border:1px solid #554463;border-radius:16px;overflow:hidden;
      background:#191420;color:#f3edf7;color-scheme:dark;font:400 1rem/1.45 system-ui,sans-serif}
    .content-search[open]{display:flex;flex-direction:column}
    .content-search::backdrop{background:#100919b0;backdrop-filter:blur(5px)}
    .content-search *{box-sizing:border-box}
    .content-search :focus-visible{outline:2px solid #dfb8ff;outline-offset:2px}
    .content-search-header{display:flex;align-items:center;gap:9px;padding:14px;border-bottom:1px solid #554463}
    .content-search-header input{flex:1;min-width:0;min-height:46px;padding:8px 10px;border:1px solid #6d5c7c;border-radius:8px;
      font:inherit;color:#fff;background:#2b2235}
    .content-search-header input::placeholder{color:#c4b6cf}
    .content-search-close,.content-search-save{flex:none;border:1px solid #6d5c7c;border-radius:8px;background:#30253c;
      color:#f3edf7;font:inherit;cursor:pointer}
    .content-search-close{width:44px;height:44px;font-size:1.25rem}
    .content-search-save{min-width:44px;min-height:40px}
    .content-search-save[aria-pressed="true"]{background:#49305e;color:#f0d9ff}
    .content-search-status{flex:none;margin:0;padding:10px 14px;color:#d3c8db;font-size:.86rem}
    .content-search-results{list-style:none;min-height:0;overflow:auto;margin:0;padding:0 14px 12px;overscroll-behavior:contain}
    .content-search-results:empty{display:none}
    .content-search-results li{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px solid #534560}
    .content-search-result{min-width:0;flex:1;display:flex;flex-direction:column;gap:4px;padding:8px;
      color:#fff;text-decoration:none;line-height:1.25;border-radius:5px;overflow-wrap:anywhere}
    .content-search-result:hover{background:#32263d}
    .content-search-result small{color:#d9b5f3}
    @media(max-width:1050px){.content-search-trigger kbd{display:none}}
    @media(max-width:760px){
      :root .topbar .topbar-in{flex-wrap:wrap}
      .topbar-in>.content-search-trigger{order:20;flex:1 0 100%;margin-bottom:2px}
      .content-search{top:8dvh;max-height:calc(92dvh - 12px)}
    }
  `;
  document.head.appendChild(style);

  var trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='tbtn content-search-trigger';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls','contentSearch');
  trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4.5 4.5"/></svg>'
    +'<span>Buscar conteúdo</span><kbd aria-hidden="true">'+(/Mac|iPhone|iPad|iPod/.test(navigator.platform)?'⌘K':'Ctrl K')+'</kbd>';
  bar.insertBefore(trigger,bar.querySelector('.spacer'));

  var dialog=document.createElement('dialog');
  dialog.className='content-search';
  dialog.id='contentSearch';
  dialog.setAttribute('aria-label','Buscar conteúdo');
  dialog.innerHTML='<div class="content-search-header">'
    +'<input type="search" aria-label="Buscar conteúdo" placeholder="Buscar artigos, cursos, mentorias…" autocomplete="off">'
    +'<button type="button" class="content-search-close" aria-label="Fechar busca">×</button></div>'
    +'<p class="content-search-status" role="status"></p><ul class="content-search-results" aria-label="Resultados"></ul>';
  document.body.appendChild(dialog);

  var query=dialog.querySelector('input'), status=dialog.querySelector('[role="status"]'), list=dialog.querySelector('ul');
  var types={formacao:'Formação',certificacao:'Certificação',projeto:'Projeto',curso:'Curso',artigo:'Artigo',mentoria:'Mentoria'};
  var catalog=null;
  var maxResults=16;

  function normalize(text){
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
  }
  function updateSave(button){
    var saved=DioPlan.has(Number(button.dataset.save));
    button.textContent=saved?'✓':'+';
    button.setAttribute('aria-pressed',String(saved));
  }
  function result(item){
    var row=document.createElement('li'), link=document.createElement('a'), label=document.createElement('small');
    link.className='content-search-result';
    link.href=item.url;
    if(link.origin!==location.origin){ link.target='_blank'; link.rel='noopener'; }
    label.textContent=item.type;
    link.append(label,document.createTextNode(item.title));
    link.addEventListener('click',function(){ dialog.close(); });
    var save=document.createElement('button');
    save.type='button';
    save.className='content-search-save';
    save.dataset.save=item.id;
    save.setAttribute('aria-label','Salvar no Meu plano: '+item.title);
    updateSave(save);
    row.append(link,save);
    return row;
  }
  function render(){
    list.replaceChildren();
    var text=normalize(query.value.trim());
    if(!catalog){ status.textContent='Carregando catálogo…'; return; }
    if(!catalog.length){ status.textContent='Não foi possível carregar o catálogo.'; return; }
    if(!text){ status.textContent='Busque pelo título, assunto ou tipo de conteúdo.'; return; }
    var terms=text.split(/\s+/);
    var matches=catalog.filter(function(item){ return terms.every(function(term){ return item.keywords.includes(term); }); });
    matches.sort(function(a,b){ return Number(b.name.includes(text))-Number(a.name.includes(text)); });
    status.textContent=matches.length>maxResults?'Exibindo '+maxResults+' de '+matches.length+' resultados.':
      matches.length===1?'1 resultado.':matches.length?matches.length+' resultados.':'Nenhum conteúdo encontrado.';
    matches.slice(0,maxResults).forEach(function(item){ list.appendChild(result(item)); });
  }
  function open(){
    if(document.querySelector('dialog[open]')) return;
    dialog.showModal();
    trigger.setAttribute('aria-expanded','true');
    query.select();
    render();
    if(catalog) return;
    DioPlan.ensureCatalog(function(){
      catalog=typeof CATALOG==='undefined'?[]:Object.entries(CATALOG).filter(function(entry){
        return entry[1].u&&entry[1].t;
      }).map(function(entry){
        var item=entry[1], type=types[item.k]||'Conteúdo', name=normalize(item.t);
        return {id:entry[0],title:item.t,url:item.u,type:type,name:name,keywords:normalize([item.t,item.tag,item.sub,type].filter(Boolean).join(' '))};
      });
      render();
    });
  }
  trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click',open);
  dialog.querySelector('.content-search-close').addEventListener('click',function(){ dialog.close(); });
  dialog.addEventListener('close',function(){
    trigger.setAttribute('aria-expanded','false');
    trigger.focus({preventScroll:true});
  });
  dialog.addEventListener('click',function(e){
    if(e.target!==dialog) return;
    var rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close();
  });
  query.addEventListener('input',render);
  list.addEventListener('click',function(e){
    var button=e.target.closest('[data-save]');
    if(button){ DioPlan.toggle(Number(button.dataset.save)); updateSave(button); }
  });
  window.addEventListener('dio-plan-change',function(){
    if(dialog.open) list.querySelectorAll('[data-save]').forEach(updateSave);
  });
  dialog.addEventListener('keydown',function(e){
    var links=Array.from(list.querySelectorAll('a')), i=links.indexOf(document.activeElement);
    if(!links.length) return;
    if(e.key==='Enter'&&document.activeElement===query){ e.preventDefault(); links[0].click(); }
    if(e.key==='ArrowDown'&&(i>=0||document.activeElement===query)){
      e.preventDefault(); links[Math.min(i+1,links.length-1)].focus();
    }
    if(e.key==='ArrowUp'&&i>=0){ e.preventDefault(); (links[i-1]||query).focus(); }
  });
  document.addEventListener('keydown',function(e){
    if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='k') return;
    if(dialog.open){ e.preventDefault(); dialog.close(); }
    else if(!document.querySelector('dialog[open]')){ e.preventDefault(); open(); }
  });
})();
