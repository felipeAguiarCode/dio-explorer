/* Controles de prática dos artigos do blog. */
(function(){
  'use strict';

  var practice={
    'prompts-seguranca':['O que deve ser removido antes de enviar um trecho a um assistente?', ['Tokens e senhas', 'Nomes de funções', 'Comentários de documentação'], 0, 'Use dados fictícios ou trechos sanitizados. Um token real pode sair do seu controle.'],
    'git':['Você editou um arquivo e quer revisar o que mudou antes de preparar o commit. Qual comando usar?', ['git push', 'git diff', 'git clone'], 1, 'git diff mostra mudanças de trabalho que ainda não estão no índice.'],
    'vscode':['Qual atalho abre a paleta de comandos no Windows e no Linux?', ['Ctrl+Shift+P', 'Ctrl+S', 'Ctrl+B'], 0, 'A paleta permite procurar ações do editor pelo nome. No macOS, use Cmd+Shift+P.'],
    'ia-linha-do-tempo':['Qual marco tornou a arquitetura Transformer conhecida?', ['O teste de Turing', 'A apresentação do ELIZA', 'O artigo Attention Is All You Need'], 2, 'O trabalho de 2017 apresentou a arquitetura Transformer.'],
    'llm':['O modelo citou um estudo que você não consegue encontrar. Qual é o próximo passo?', ['Aumentar a temperatura e usar a mesma citação', 'Verificar a existência do estudo em uma fonte independente', 'Aceitar a citação se o título parecer convincente'], 1, 'Um modelo pode produzir referências convincentes sem que elas existam.'],
    'chave-vazada':['Uma chave ativa apareceu em um commit público. O que fazer primeiro?', ['Apagar o commit', 'Renomear o arquivo', 'Revogar a chave e gerar uma substituta'], 2, 'Revogar corta o acesso. A remoção das cópias publicadas pode vir depois da contenção.'],
    'owasp-top-10':['Uma aplicação retorna dados de outra conta ao trocar o ID na URL. Que controle precisa ser revisado?', ['A autorização para cada recurso', 'A largura da interface', 'A ordenação da lista'], 0, 'O servidor precisa verificar a permissão para cada recurso solicitado.'],
    'phishing':['Uma mensagem urgente pede login por um link. Como verificar o pedido?', ['Entrar pelo link para ver se a página abre', 'Abrir o canal oficial por um endereço conhecido', 'Confiar no nome de exibição do remetente'], 1, 'Um canal conhecido permite verificar a solicitação sem depender do link suspeito.'],
    'senhas-2fa':['Qual hábito reduz o impacto do vazamento de senha de um único serviço?', ['Usar senhas únicas por serviço', 'Reutilizar uma senha longa', 'Salvar códigos de recuperação no mesmo campo da senha'], 0, 'Senhas únicas limitam o reaproveitamento da credencial em outros serviços.'],
    'cheatsheet-git':['Quer consultar os commits recentes de forma compacta. Qual comando usar?', ['git pull', 'git log --oneline', 'git status'], 1, 'git log --oneline mostra uma linha por commit.'],
    'cheatsheet-terminal':['Você quer descobrir em que pasta está no Git Bash. Qual comando usar?', ['mkdir', 'mv', 'pwd'], 2, 'pwd mostra o caminho da pasta atual.'],
    'cheatsheet-vscode':['Você quer localizar rapidamente outro arquivo pelo nome. Qual atalho usar?', ['Ctrl+P ou Cmd+P', 'Ctrl+S ou Cmd+S', 'Ctrl+F ou Cmd+F'], 0, 'A abertura rápida pesquisa os arquivos do projeto.'],
    'cheatsheet-claude-code':['Onde você digita comandos que começam com / durante uma sessão?', ['No package.json', 'No prompt interativo do Claude Code', 'Em uma aba do navegador'], 1, 'Os comandos de barra são interpretados dentro da sessão.'],
    'cheatsheet-codex':['Você quer entender uma mudança sem autorizar a edição de arquivos. Qual configuração do sandbox é apropriada?', ['Acesso completo', 'Escrita no workspace', 'Somente leitura'], 2, 'Somente leitura permite inspecionar o código sem liberar alterações no workspace.'],
    'cheatsheet-docker':['Qual comando acompanha os logs de um container chamado web?', ['docker logs -f web', 'docker images', 'docker compose config'], 0, 'logs mostra a saída do container. -f acompanha novas linhas.'],
    'instalar-claude-code':['Qual verificação confirma se o executável está disponível no terminal?', ['git status', 'claude --version', 'pwd'], 1, 'Se a versão aparece, o shell conseguiu localizar e executar o comando.'],
    'comandos-claude-code':['Você quer listar opções disponíveis no terminal antes de abrir uma sessão. O que pode usar?', ['claude --help', 'git log', 'npm run'], 0, 'A ajuda do executável lista a sintaxe e as opções da versão instalada.'],
    'economizar-tokens-claude-code':['Você vai trocar de assunto em uma conversa longa. O que ajuda a reduzir o contexto?', ['Reenviar todos os arquivos', 'Manter toda a conversa e repetir o pedido', 'Abrir uma sessão nova com os arquivos relevantes'], 2, 'Enviar apenas o contexto necessário evita carregar detalhes do trabalho anterior.']
  };

  function addPractice(post){
    var question=practice[post.id];
    if(!question||post.querySelector('.quiz')) return;
    var section=document.createElement('section');
    section.innerHTML='<h2>Teste rápido</h2><div class="quiz"><div class="q"><p></p><div class="opts"></div><p class="why" hidden></p></div></div>';
    section.querySelector('.q').dataset.ans=question[2];
    section.querySelector('.q p').textContent=question[0];
    section.querySelector('.why').textContent=question[3];
    var options=section.querySelector('.opts');
    question[1].forEach(function(text){
      var button=document.createElement('button');
      button.type='button';
      button.className='opt';
      button.textContent=text;
      options.appendChild(button);
    });
    var body=post.querySelector('.p-body');
    body.insertBefore(section,body.querySelector('.p-next'));
  }

  function setupPlatforms(root){
    var sections=Array.from(root.querySelectorAll('[data-platform]'));
    if(sections.length<2) return;
    var label=document.createElement('label');
    label.className='article-field';
    label.textContent='Seu sistema operacional';
    var select=document.createElement('select');
    var platform=navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform;
    var preferred=/Mac/i.test(platform)?'macOS':/Win/i.test(platform)?'Windows':'Linux';
    sections.forEach(function(section,index){
      var option=document.createElement('option');
      option.value=String(index);
      option.textContent=section.dataset.platform;
      option.selected=section.dataset.platform===preferred;
      select.appendChild(option);
    });
    label.appendChild(select);
    root.prepend(label);
    function update(){
      sections.forEach(function(section,index){ section.hidden=index!==select.selectedIndex; });
    }
    select.addEventListener('change',update);
    update();
  }

  function setupChecklist(root){
    var checks=Array.from(root.querySelectorAll('input[type="checkbox"]'));
    var progress=root.querySelector('output');
    root.addEventListener('change',function(){
      var done=checks.filter(function(check){ return check.checked; }).length;
      progress.textContent=done+' de '+checks.length+' verificações concluídas'+(done===checks.length?' · ambiente validado':'');
    });
  }

  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  var stageObserver=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(function(entries,observer){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },{threshold:.35}):null;

  function setupInstallContents(post){
    var headings=Array.from(post.querySelectorAll('.install-stage'));
    if(!headings.length) return;
    var contents=document.createElement('details');
    contents.className='install-contents';
    contents.innerHTML='<summary>Etapas do guia</summary><ol></ol>';
    var list=contents.querySelector('ol');
    headings.forEach(function(heading){
      var item=document.createElement('li'), button=document.createElement('button');
      button.type='button';
      button.textContent=heading.textContent.replace(/^\d+\.\s*/, '');
      button.addEventListener('click',function(){
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
        heading.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
      });
      item.appendChild(button);
      list.appendChild(item);
      if(stageObserver&&!motion.matches) stageObserver.observe(heading);
    });
    headings[0].before(contents);
  }

  function setupReference(root){
    var groups=root.querySelectorAll('[data-command-group]');
    var rows=Array.from(root.querySelectorAll('tr')).filter(function(row){ return row.cells[0]&&row.cells[0].querySelector('code'); });
    if(!rows.length) return;
    var controls=document.createElement('div');
    controls.className='article-tools';
    controls.innerHTML='<label class="article-field">Buscar comandos<input type="search" placeholder="Ex.: dependências ou testes"></label><output aria-live="polite"></output><p class="article-copy-status" role="status"></p>';
    var input=controls.querySelector('input'), count=controls.querySelector('output'), status=controls.querySelector('[role="status"]');
    root.prepend(controls);
    function normalize(text){
      return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    }
    var searchable=rows.map(function(row){
      var command=row.cells[0].querySelector('code').textContent;
      var text=normalize(row.textContent);
      var button=document.createElement('button');
      button.type='button';
      button.className='article-copy';
      button.textContent='Copiar';
      button.setAttribute('aria-label','Copiar '+command);
      button.addEventListener('click',function(){
        if(!navigator.clipboard){
          status.textContent='Selecione o trecho na tabela para copiar.';
          return;
        }
        navigator.clipboard.writeText(command).then(function(){
          status.textContent='Copiado: '+command;
        },function(){ status.textContent='Selecione o trecho na tabela para copiar.'; });
      });
      row.cells[0].appendChild(button);
      return {row:row,text:text};
    });
    function filter(){
      var query=normalize(input.value).trim(), terms=query?query.split(/\s+/):[];
      var shown=0;
      searchable.forEach(function(item){
        var matches=terms.every(function(term){ return item.text.includes(term); });
        item.row.hidden=!matches;
        if(matches) shown++;
      });
      groups.forEach(function(group){ group.hidden=!group.querySelector('tbody tr:not([hidden])'); });
      count.textContent=shown?'Exibindo '+shown+' de '+rows.length+' comandos.':'Nenhum comando encontrado.';
    }
    input.addEventListener('input',filter);
    filter();
  }

  window.enhanceArticle=function(post){
    addPractice(post);
    setupInstallContents(post);
    post.querySelectorAll('[data-platforms]').forEach(setupPlatforms);
    post.querySelectorAll('[data-checklist]').forEach(setupChecklist);
    var reference=post.querySelector('[data-command-reference]');
    if(reference) setupReference(reference);
    else if(post.dataset.tag==='Cheatsheet') setupReference(post.querySelector('.p-body'));
  };
})();
