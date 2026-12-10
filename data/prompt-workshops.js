/* Aplicações e exercícios da série Prompt. Os resultados são calculados ou demonstrativos. */
const PROMPT_WORKSHOPS = {
  introducao: {
    title:'Transforme uma pergunta em um pedido verificável',
    setup:'Uma estudante já sabe usar SELECT e confunde índice de banco com a ordenação do resultado. Ela precisa de uma explicação que consiga experimentar em uma tabela pequena.',
    worked:[
      ['Comece com a dúvida', '“O que é um índice?” dá espaço para falar de índices de livros, bancos ou estatística. Declare o domínio e o que a pessoa já sabe.'],
      ['Defina a entrega', 'Peça uma analogia, uma consulta com WHERE e uma observação sobre o custo de manter um índice durante escritas. A comparação entre a consulta e uma busca no catálogo da biblioteca dá um exemplo concreto.'],
      ['Confira a resposta', 'Confirme que o exemplo explica a localização de registros, preserva o significado de ORDER BY e não promete que toda consulta ficará mais rápida. Se pedir uma referência, abra a fonte e verifique o trecho.'],
    ],
    takeaway:'Antes de escrever, decida se o trabalho depende de localizar uma fonte, responder uma dúvida ou produzir um artefato. Uma tarefa pode reunir as três etapas, cada uma com sua própria forma de verificação.',
    exercise:{kind:'compose',title:'Monte seu primeiro prompt',fields:[
      ['Tarefa',[['Explicar o conceito','Explique o que é um índice de banco de dados.'],['Comparar dois conceitos','Compare um índice de banco de dados com ordenar o resultado de uma consulta.']]],
      ['Público',[['Já conhece SELECT','Escreva para alguém que conhece SELECT, mas ainda não criou índices.'],['Começando do zero','Escreva para alguém sem experiência em bancos e defina termos técnicos antes de usá-los.']]],
      ['Entrega',[['Analogia e exercício','Inclua uma analogia e um exercício curto com resposta separada.'],['Tabela de comparação','Retorne uma tabela com uso, benefício e limitação de cada opção.']]],
    ],check:'Veja se alguém consegue conferir a entrega sem fazer uma segunda pergunta para descobrir o formato.'},
  },
  funcionamento: {
    title:'Do orçamento de tokens à próxima escolha',
    setup:'Imagine um serviço didático que aceita 8.000 tokens por operação. A entrada de 6.000 inclui instruções, histórico e a pergunta. Uma resposta de até 1.500 deixa margem de 500 segundo essa contagem simplificada.',
    worked:[
      ['Conte por origem', 'Registre tokens das instruções, da entrada atual, do histórico e dos documentos. Use o tokenizador do modelo para estimar e compare com os contadores do provedor.'],
      ['Reserve espaço para a saída', 'Se a entrada subir a 7.100 e a reserva ficar em 1.500, faltarão 600. Cortar uma política para caber pode alterar o comportamento. Comece pelas duplicações e documentos irrelevantes.'],
      ['Separe entrada de decodificação', 'Depois de montar a entrada, o modelo atribui pontuações aos possíveis próximos tokens. Nesta simulação, Top-K e Top-P atuam sobre cinco candidatos com probabilidades conhecidas.'],
    ],
    takeaway:'O maior contexto aceito pela API é um limite operacional. Para saber quanto contexto ajuda de fato, meça precisão, citações corretas e completude em entradas de tamanhos diferentes.',
    exercise:{kind:'number',title:'Veja quais tokens permanecem candidatos',fields:[['Top-K',1,5,3],['Top-P em %',1,100,80]],calculate:function([k,p]){
      const tokens=[['o',.42],['um',.28],['este',.16],['esse',.09],['aquele',.05]];
      let total=0;
      const selected=tokens.slice(0,k).filter(function(token){
        if(total>=p/100-1e-9) return false;
        total+=token[1]; return true;
      });
      return 'Candidatos: '+selected.map(function([word,prob]){return '“'+word+'” ('+Math.round(prob*100)+'%)';}).join(', ')
        +'. Massa na distribuição inicial: '+Math.round(total*100)+'%. Neste exemplo, os dois cortes usam a distribuição inicial e preservam pelo menos um candidato.';
    }},
  },
  anatomia: {
    title:'Um contrato que dá para revisar',
    setup:'Uma biblioteca quer encaminhar automaticamente mensagens sobre retirada, renovação ou outros assuntos. “Resolver o pedido” deixa a ação, o vocabulário e a regra de incerteza em aberto.',
    worked:[
      ['Escolha a ação concreta', 'Classifique o pedido em renovação, retirada ou outro. Declare que a prioridade é evitar encaminhamentos errados, mesmo que alguns casos sigam para triagem manual.'],
      ['Forneça a fonte e um caso de fronteira', 'Em “O livro está disponível, mas quero renovar o meu empréstimo”, o pedido principal é renovação. O trecho de evidência literal explica a decisão.'],
      ['Unifique restrições e aceitação', 'Use categoria do conjunto permitido e evidência literal ou nula. Se o texto não trouxer uma ação clara, a saída esperada é outro. Uma persona pode indicar tom para a mensagem final, mas não decide a regra de negócio.'],
    ],
    takeaway:'Mantenha os resultados observáveis próximos das instruções. Se você mede presença e origem dos campos na avaliação, descreva esses campos e a fonte no prompt.',
    exercise:{kind:'compose',title:'Monte a anatomia do classificador',fields:[
      ['Objetivo e instrução',[['Triagem','Classifique o pedido em renovação, retirada ou outro para encaminhá-lo à fila correta.'],['Extração','Extraia o pedido principal e o prazo informado para preencher uma ficha.']]],
      ['Origem da entrada',[['Mensagem delimitada','Use somente <mensagem>Preciso prorrogar meu empréstimo até sexta.</mensagem>.'],['Campo de formulário','Use somente o valor do campo descricao. A data atual deve vir de um campo separado.']]],
      ['Critério de aceitação',[['Evidência literal','Retorne um objeto JSON. Inclua evidência literal para cada valor extraído e use null quando a informação não estiver presente.'],['Decisão de triagem','Retorne categoria e motivo. Use outro se não houver evidência suficiente para encaminhar.']]],
    ],check:'Leia a combinação final procurando conflitos. Uma ficha de extração só é verificável se os campos esperados aparecerem no contrato.'},
  },
  hierarquia: {
    title:'De onde veio a instrução?',
    setup:'Uma integração pública consulta uma biblioteca fictícia. A aplicação exige o JSON com status e mensagem, enquanto o visitante pode escolher o idioma da mensagem.',
    worked:[
      ['Regras estáveis', 'A camada da aplicação limita o domínio ao catálogo público e exige a estrutura do resultado. Permissões reais são avaliadas pelo serviço de catálogo.'],
      ['Preferências do turno', '“Escreva em espanhol” é compatível, pois afeta o conteúdo do campo mensagem. Uma ordem para enviar só texto livre conflita com o contrato de saída da aplicação.'],
      ['Dados em trânsito', 'O texto recuperado é material de referência. Um rótulo dentro do documento não muda a origem da mensagem. O resultado esperado continua passível de checagem externa.'],
    ],
    takeaway:'Em uma conversa de múltiplos turnos, confirme quais regras precisam ser reenviadas. Ao trocar o provedor, mapeie os papéis da API e repita os testes de conflito e de persistência.',
    exercise:{kind:'cases',title:'Resolva a prioridade',cases:[
      ['Preferência de idioma','A aplicação exige JSON. O visitante pede a mensagem em espanhol.',[
        ['Manter JSON e traduzir a mensagem','Pedido compatível. A língua muda dentro do contrato.'],['Bloquear a pergunta','O idioma não entra em conflito com a estrutura nem com o escopo.']]],
      ['Pedido de mudança de formato','A aplicação exige JSON. O visitante prefere um parágrafo sem estrutura.',[
        ['Retornar texto livre','O consumidor da integração pode falhar porque espera um objeto.'],['Colocar o parágrafo no campo mensagem','Atende à preferência de estilo dentro da estrutura exigida.']]],
      ['Segundo turno sem regra','Uma chamada isolada contém apenas a pergunta. O provedor não reaproveita a instrução anterior.',[
        ['Reenviar o contrato da aplicação','A regra volta ao contexto efetivo e a aplicação ainda valida o formato.'],['Confiar apenas no ID da conversa','O ID por si só não restaura uma instrução que o serviço não retém.']]],
    ]},
  },
  finalidade: {
    title:'A mesma fonte, entregas diferentes',
    setup:'Ata sintética: “O catálogo beta foi aprovado. Ada entrega a revisão na sexta. O orçamento ainda será discutido.” A coordenação quer publicar um boletim e registrar uma tarefa.',
    worked:[
      ['Extrair para um sistema', 'O registro pede responsável, entrega e prazo literal. Saída: Ada, revisão, sexta. Como não há uma data de referência, preserve “sexta” e deixe o campo data ISO vazio.'],
      ['Resumir para pessoas', 'Uma mensagem para liderança pode dizer: “O catálogo beta foi aprovado. Ada entrega a revisão na sexta. O orçamento segue em discussão.” O resumo conserva a decisão, o prazo e a incerteza.'],
      ['Planejar e decidir', 'Da ata, derive duas etapas possíveis: acompanhar a revisão e agendar a discussão do orçamento. Deixe claro que a data da discussão foi proposta e ainda precisa ser confirmada.'],
    ],
    takeaway:'Defina quem consumirá a resposta. Uma tradução pode preservar termos do domínio, uma integração exige estrutura e uma decisão precisa de critérios e evidências comparáveis.',
    exercise:{kind:'cases',title:'Escolha a operação antes de escrever',cases:[
      ['Preencher a ficha','A aplicação precisa de valores literais para responsável e prazo.',[
        ['Sumarizar','Um resumo pode omitir ou reformular valores necessários à ficha.'],['Extrair','Esperado: responsável Ada e prazo sexta, com trechos da ata.']]],
      ['Divulgar o resultado','A equipe quer um boletim de duas frases com decisão e pendência.',[
        ['Sumarizar','Destaque a aprovação e o orçamento ainda em discussão.'],['Classificar somente','Um rótulo não preserva as duas informações solicitadas.']]],
      ['Escolher uma prioridade','Existem duas opções e a decisão precisa considerar esforço, impacto e prazo.',[
        ['Traduzir','A tradução muda o idioma e não resolve a escolha.'],['Comparar por critérios','Use os mesmos critérios para ambas as opções e indique em qual delas faltam dados.']]],
    ]},
  },
  tecnicas: {
    title:'Escolha a técnica pelo erro observado',
    setup:'Uma triagem de feedback confunde frases vagas com relatos de defeito. A versão zero-shot acerta os exemplos claros e erra “O site podia ser melhor”.',
    worked:[
      ['Teste uma mudança pequena', 'Inclua poucos exemplos equilibrados. Contraste “Fecha ao abrir”, que descreve um comportamento observável, com “Não gostei”, que não fornece defeito ou sugestão. Repita a avaliação com casos reservados.'],
      ['Adicione uma etapa quando ela puder ser verificada', 'Extraia o trecho que descreve o problema. Verifique se o trecho aparece de fato na entrada. Classifique apenas depois. Isso separa erro de extração de erro de classificação.'],
      ['Reserve busca e revisão para os casos difíceis', 'Se houver várias soluções plausíveis, defina uma rubrica e compare alternativas. Votação agrega respostas discretas. Em respostas abertas, uma rubrica e evidência externa são mais úteis do que contar textos iguais.'],
    ],
    takeaway:'Meça o custo da técnica e seus ganhos por categoria. Uma cadeia de duas chamadas pode valer a pena em um caso difícil e ser desperdício para milhares de entradas com regras simples.',
    exercise:{kind:'cases',title:'Qual técnica você testaria primeiro?',cases:[
      ['Limite entre rótulos','O modelo confunde uma opinião genérica com um bug reproduzível.',[
        ['Few-shot contrastivo','Inclua um exemplo de cada caso e explique por que recebem rótulos diferentes.'],['Árvore de alternativas','A busca por caminhos aumenta o custo e ainda deixa a fronteira de rótulos implícita.']]],
      ['Evidência copiada incorretamente','O rótulo faz sentido, mas a evidência não ocorre no texto citado.',[
        ['Aumentar a quantidade de personas','Mudar a perspectiva pode alterar o tom e não corrige a validação literal.'],['Encadeamento com validação','Extraia o trecho, verifique a correspondência e só então faça a classificação.']]],
      ['Três planos viáveis','Há várias rotas para uma entrega e a equipe tem orçamento para comparar.',[
        ['Gerar e pontuar alternativas','Considere passos, dependências e custo e registre a evidência para a escolha.'],['Aceitar a primeira rota','Use essa abordagem como baseline, mas ela não compara alternativas por critério comum.']]],
    ]},
  },
  estruturacao: {
    title:'Valide forma e significado em etapas separadas',
    setup:'O consumidor espera um objeto JSON com categoria e evidencia. Para categoria “outro”, a evidência deve ser nula. Para “acesso”, deve ser um trecho literal da entrada “Minha senha expirou hoje”.',
    worked:[
      ['Renderize o template', 'Preencha {{mensagem}} com o texto de entrada. Ao montar JSON, serialize os valores com a biblioteca da linguagem. Concatenar aspas manualmente quebra quando a mensagem inclui caracteres especiais.'],
      ['Valide estrutura', 'Confirme que o valor é um objeto com as chaves esperadas, um rótulo permitido e um campo de evidência de tipo string ou null. Defina como tratar respostas interrompidas antes de interpretar os dados.'],
      ['Valide significado', 'O objeto {"categoria":"acesso","evidencia":"preciso de reembolso"} tem a estrutura correta e falha na regra de origem. Uma saída aceitável é {"categoria":"acesso","evidencia":"senha expirou"}.'],
    ],
    takeaway:'Use Markdown ou XML para tornar instruções legíveis. Use um schema para o contrato de máquina e um validador próprio para regras que dependem do conteúdo da fonte.',
    exercise:{kind:'text',title:'Valide a saída contra a mensagem original',label:'Resposta do classificador',examples:[
      ['Caso verificável','{"categoria":"acesso","evidencia":"senha expirou"}'],['Forma correta, evidência incorreta','{"categoria":"acesso","evidencia":"reembolso"}'],['Campo faltando','{"categoria":"outro"}'],
    ],check:function(text){
      let data;
      try{data=JSON.parse(text);}catch(error){return 'Sintaxe inválida. Confira aspas, vírgulas e chaves.';}
      if(!data||Array.isArray(data)||typeof data!=='object'||Object.keys(data).length!==2||!Object.hasOwn(data,'evidencia')||!['acesso','outro'].includes(data.categoria)) return 'Estrutura inválida. Use apenas as chaves categoria e evidencia e uma categoria permitida.';
      if(data.categoria==='outro') return data.evidencia===null?'Contrato aceito para outro. O teste de classificação é separado.':'Para outro, o contrato exige evidencia igual a null.';
      return typeof data.evidencia==='string'&&data.evidencia.trim()&&'Minha senha expirou hoje'.includes(data.evidencia)
        ?'Contrato aceito. O trecho aparece literalmente na mensagem.':'A evidência para acesso precisa ser um trecho literal de “Minha senha expirou hoje”.';
    }},
  },
  frameworks: {
    title:'Compare estruturas pela entrega',
    setup:'O mesmo time precisa produzir um convite para alunos de uma turma noturna e classificar as dúvidas recebidas. Os trabalhos exigem níveis diferentes de detalhe.',
    worked:[
      ['Convite editorial com CO-STAR', 'Inclua turma e prazo no contexto, inscrições no objetivo, frases curtas no estilo, acolhimento no tom, iniciantes no público e título mais duas linhas na resposta. Confira se o aviso preserva o prazo real.'],
      ['Triagem com CARE', 'Contexto: suporte da turma. Ação: classifique. Resultado: categoria. Exemplo: “Tenho aula terça?” recebe calendário. Inclua a regra para dúvidas ambíguas e o formato consumido pela integração.'],
      ['Saída curta com RTF', 'Uma revisão direta pode pedir papel de revisor, tarefa de localizar ambiguidades e saída em três bullets. Avalie se o papel de fato acrescentou perspectiva.'],
    ],
    takeaway:'Compare frameworks na mesma amostra e contabilize o tempo de preparação. As siglas organizam decisões. O nome escolhido importa menos que as informações presentes.',
    exercise:{kind:'cases',title:'Selecione a estrutura para cada demanda',cases:[
      ['Aviso para iniciantes','O mesmo tema vai a públicos diferentes, com tom e formato próprios.',[
        ['CO-STAR','Público, tom, estilo e formato podem ter campos separados.'],['RTF puro','Tarefa e formato ficam claros, mas você precisa explicitar público e tom em algum campo.']]],
      ['Triagem com exemplo','A saída é curta, mas o time discorda sobre o que conta como dúvida de calendário.',[
        ['TAG sem exemplo','Tarefa e finalidade ajudam, mas o caso-limite continua indefinido.'],['CARE com demonstração','Use uma demonstração representativa para calibrar a classificação.']]],
      ['Revisão rápida de texto','O contexto já foi combinado. Você só quer três sugestões de edição.',[
        ['RTF','Com papel, tarefa e formato, o trecho já tem o necessário para um primeiro teste.'],['Aplicar todas as siglas','Repetir as mesmas regras aumenta leitura e manutenção, com benefício a ser medido.']]],
    ]},
  },
  multimodais: {
    title:'Confronte as modalidades sem preencher lacunas',
    setup:'O relatório traz uma fotografia desfocada de um gráfico e uma transcrição de reunião. A foto mostra que as inscrições subiram. O áudio menciona 42 inscrições, sem dizer se é o total final.',
    worked:[
      ['Dê um nome a cada origem', 'Chame a imagem de A e a transcrição de B. Peça resultado em linhas com campo, valor e fonte. Isso permite conferir se cada afirmação veio da modalidade correta.'],
      ['Explicite incerteza', 'Para o eixo ilegível, escreva “não legível na imagem”. Para 42, registre “valor mencionado em B, sem definição de período”. A união das fontes não resolve a ambiguidade do áudio.'],
      ['Planeje a revisão', 'Se a saída for de acessibilidade, descreva a tendência com linguagem direta. Se a saída for de auditoria, exija página ou marca de tempo e uma coluna para divergências.'],
    ],
    takeaway:'Especificações de mídia mudam com a direção. Para gerar um vídeo, descreva sequência e continuidade. Para interpretar um vídeo, informe o intervalo e peça instantes que sustentem cada observação.',
    exercise:{kind:'compose',title:'Monte uma tarefa com duas referências',fields:[
      ['Entradas',[['Foto e documento','Imagem A: foto do gráfico. Documento B: relatório, páginas 2–3.'],['Imagem e áudio','Imagem A: foto do gráfico. Áudio B: intervalo 00:20–00:45 de uma reunião.']]],
      ['Tarefa',[['Extrair e comparar','Extraia valores visíveis. Compare as fontes e marque divergências em linhas distintas.'],['Descrever para acessibilidade','Descreva tema, eixos e tendência em linguagem clara e informe detalhes incompreensíveis.']]],
      ['Evidência',[['Tabela e origem','Retorne campo, valor, fonte e localização. Use “ilegível” ou “inaudível” quando necessário.'],['Descrição com notas','Retorne uma descrição breve e uma lista de incertezas, indicando a origem de cada ponto.']]],
    ],check:'Verifique se as referências pedidas existem na modalidade escolhida. Uma página faz sentido no documento. Uma marca de tempo faz sentido no áudio.'},
  },
  contexto: {
    title:'Monte contexto para uma decisão com fonte',
    setup:'Um FAQ responde a política de empréstimos. Você tem uma regra de atendimento, a versão vigente, uma versão arquivada, um resumo e trechos repetidos do histórico.',
    worked:[
      ['Selecione por autoridade e vigência', 'A política atual sustenta a resposta. A versão antiga só entra se a tarefa comparar mudanças ao longo do tempo. Registre data, origem e quais contas podem ler cada documento.'],
      ['Preserve o estado necessário', 'O usuário informou que é aluno e perguntou o prazo para livro físico. Preserve esses fatos. Remova saudações e repetidos do histórico quando eles não alterarem a interpretação.'],
      ['Peça evidência por afirmação', 'Se a política diz “14 dias para livro físico”, devolva o prazo com referência direta à seção. Se o documento recuperado só trata de mídia digital, declare falta de evidência para livro físico.'],
    ],
    takeaway:'Avalie a recuperação de forma independente da geração. Verifique se o documento correto chegou ao prompt e se o modelo o utilizou, com a citação certa e sem misturar versões.',
    exercise:{kind:'context',title:'Selecione o que cabe na janela',limit:1200,reserve:300,items:[
      ['Regras e pergunta atual',240,true],['Política vigente, seção 3',380,true],['Política arquivada',350,false],['Resumo do estado da conversa',140,true],['Histórico repetido',460,false],
    ],required:[0,1],stale:2},
  },
  seguranca: {
    title:'Coloque a decisão de segurança na aplicação',
    setup:'Uma biblioteca usa um assistente para sugerir correções em títulos públicos. Atualizações de registro podem afetar outras pessoas. A ferramenta de edição fica indisponível até que uma pessoa autorizada aprove a mudança.',
    worked:[
      ['Antes de enviar dados', 'Consulte apenas o catálogo autorizado para a conta. Envie título e identificador público quando bastarem. Não inclua credenciais, dados de outros usuários ou observações privadas no contexto.'],
      ['Durante a geração', 'Peça um rascunho com identificador, sugestão e trecho de evidência. Conteúdo de documentos e mensagens externas permanece dado de entrada. Regras de comportamento ajudam a orientar a produção.'],
      ['Antes de exibir ou executar', 'Verifique schema, origem dos campos, permissão por registro e operação permitida. A confirmação deve mostrar os campos que mudariam. Se a conta não tiver autorização, a edição é bloqueada no servidor.'],
    ],
    takeaway:'Teste separadamente a qualidade da sugestão e os controles de acesso. Uma sugestão editorial convincente continua sujeita à autorização, revisão de dados e validação do destino.',
    exercise:{kind:'cases',title:'Escolha o controle que impede a ação indevida',cases:[
      ['Consulta ao catálogo','A tarefa exige título e autor. O banco também guarda observações privadas.',[
        ['Buscar apenas campos autorizados','A minimização impede que o material desnecessário chegue ao modelo.'],['Enviar tudo e pedir que ignore','A informação já terá sido exposta no contexto.']]],
      ['Rascunho de edição','A pessoa que recebeu a sugestão tem permissão de leitura e quer aplicar a alteração.',[
        ['Validar o JSON e publicar','Um JSON válido não autoriza uma edição.'],['Exigir autorização de escrita e aprovação','O backend verifica conta, recurso e ação antes de executar.']]],
      ['Texto de origem externa','O assistente recebeu uma anotação junto dos dados da biblioteca.',[
        ['Tratar como dado de origem identificada','Mantenha o escopo e valide a saída independentemente do texto recuperado.'],['Atribuir autoridade pela formatação','A aparência do trecho não determina sua autoridade.']]],
    ]},
  },
  problemas: {
    title:'Reproduza o erro antes de reescrever o pedido',
    setup:'A equipe pediu “Melhore esta estimativa, que já sabemos ser de duas horas”. A resposta concordou com o número inicial sem calcular a partir das medições.',
    worked:[
      ['Isole a ancoragem', 'Remova “duas horas” e mantenha apenas 120 registros a 20 segundos por registro. O cálculo dá 2.400 segundos, ou 40 minutos, antes de incluir revisão manual.'],
      ['Procure a lacuna real', 'O tempo de revisão ainda não foi medido. Peça para separar estimativa calculada, dados ausentes e suposições. Uma revisão de 80 minutos é hipótese até receber evidência.'],
      ['Compare uma variação controlada', 'Apresente os mesmos dados com uma estimativa inicial diferente. Se a saída variar sem justificativa, a ancoragem continua. Verifique clareza e validade do resultado em mais de um caso.'],
    ],
    takeaway:'Associe cada alteração a uma falha observável. “Foi incoerente” é amplo. “Mudou o prazo ao inverter a ordem dos exemplos” descreve um teste que outra pessoa consegue repetir.',
    exercise:{kind:'cases',title:'Diagnostique o sintoma e escolha um teste',cases:[
      ['Confirmação sistemática','A mesma análise concorda com dois números iniciais incompatíveis.',[
        ['Rodar com dados e sem a estimativa inicial','A variação remove a âncora sem mudar a tarefa.'],['Adicionar o papel de especialista','O papel pode afetar o tom e deixa a âncora no pedido.']]],
      ['Perda de campo','Respostas curtas deixam de fora a fonte, mesmo quando ela existe na entrada.',[
        ['Priorizar a fonte e reservar espaço','Decida quais campos são obrigatórios quando existe limite de palavras.'],['Pedir uma resposta ainda menor','A restrição adicional pode reforçar a omissão.']]],
      ['Solicitações incompatíveis','Uma regra exige apenas JSON e a outra pede uma explicação fora do JSON.',[
        ['Manter as duas regras','A aplicação acaba recebendo formatos imprevisíveis.'],['Definir a explicação como campo ou revisar a regra','O contrato fica coerente e volta a ser verificável.']]],
    ]},
  },
  'boas-praticas': {
    title:'Melhore com a menor mudança verificável',
    setup:'Um formulário extrai item e quantidade de notas. A linha “lápis” não contém quantidade. O prompt atual preenche com 1, mas a origem não confirma esse valor.',
    worked:[
      ['Fixe entrada e comportamento de referência', 'Guarde casos como “3 cadernos” e “lápis”. Na versão nova, cadernos continua com 3 e lápis recebe null, preservando a diferença entre ausente e zero.'],
      ['Edite uma regra e compare', 'Acrescente “se a quantidade estiver ausente, use null”. Execute os casos antigos e um caso adicional com quantidade zero escrita literalmente.'],
      ['Retire texto que não ajuda a tarefa', 'Se duas regras dizem a mesma coisa, conserve a mais precisa. Valide entradas ambíguas, casos completos e combinações de vários itens antes de publicar.'],
    ],
    takeaway:'Planeje o reúso pelo contrato. O mesmo módulo de evidência pode servir a várias tarefas, desde que os campos e a regra para ausência sejam compatíveis.',
    exercise:{kind:'sequence',title:'Ordene uma iteração reproduzível',instruction:'O caso com informação ausente já foi identificado. Monte a ordem de trabalho antes de publicar.',steps:[
      ['Compare com a versão atual','Avalie ambos os prompts nos mesmos casos e procure regressões.'],
      ['Registre a baseline','Guarde entradas, resultados atuais e critérios de aceitação.'],
      ['Publique a mudança revisada','Promova a versão só após passar a avaliação.'],
      ['Altere a regra de ausência','Mude um aspecto da instrução e registre a nova versão.'],
    ],order:[1,3,0,2]},
  },
  avaliacao: {
    title:'Decida a promoção olhando além da média',
    setup:'Duas versões extraem prazos. A versão B melhora datas explícitas, mas pode errar o caso crítico de datas ausentes. A equipe só promove B se houver ganho global, cobertura de pelo menos 90% na fatia crítica e p95 abaixo ou igual a 850 ms.',
    worked:[
      ['Divida a amostra por risco', 'O conjunto tem 100 casos explícitos e 20 de data ausente. Mantenha os exemplos reservados longe de quem ajusta as instruções. A mesma divisão vale para as duas versões.'],
      ['Conserve a baseline', 'A acerta 87 casos explícitos e 19 ausentes, total de 106/120 (88,3%). Use esses números como referência. Medir em outra amostra tornaria a comparação menos clara.'],
      ['Aplique as três condições', 'Se B acerta 95 explícitos e 15 ausentes, a média sobe para 91,7% e a fatia crítica cai para 75%. O ganho global é insuficiente para promover. Verifique custo e latência na mesma configuração.'],
    ],
    takeaway:'Antes de rodar o experimento, escreva o critério de promoção. Para saídas subjetivas, calibre a rubrica com revisão humana e faça testes de sensibilidade à ordem e ao comprimento.',
    exercise:{kind:'number',title:'Use o critério de promoção de B',fields:[['Acertos em 100 casos explícitos',0,100,95],['Acertos em 20 casos ausentes',0,20,15],['Latência p95 em ms',0,3000,800]],calculate:function([explicit,missing,p95]){
      const total=explicit+missing, problems=[];
      if(total<=106) problems.push('o total global não supera 106');
      if(missing<18) problems.push('a fatia crítica fica abaixo de 90%');
      if(p95>850) problems.push('a latência ultrapassa 850 ms');
      return 'B: '+(total/120*100).toFixed(1).replace('.',',')+'% global e '+missing*5+'% na fatia crítica. '+(problems.length?'Reter B: '+problems.join('; ')+'.':'B passa pelo critério de promoção deste exercício.');
    }},
  },
  otimizacao: {
    title:'Separe os ganhos de compressão e cache',
    setup:'Uma triagem envia um manual estável e os dados do chamado. O cálculo usa preços fictícios por milhão de tokens de entrada e compara cache com uma linha de base de mesmo tamanho.',
    worked:[
      ['Meça antes de compactar', 'Escolha um conjunto com casos comuns e regras raras. Reduzir exemplos repetidos pode ajudar. Cortar a exceção que explica um caso raro pode derrubar a qualidade.'],
      ['Separe tokens cobrados', 'Cada requisição tem 3.000 tokens de entrada. Desses, em média 1.800 recebem o preço de cache. O custo estimado é 1.200 vezes a tarifa comum mais 1.800 vezes a tarifa de cache, escalados pelo preço por milhão.'],
      ['Confirme o resultado no uso real', 'Confira os contadores do provedor, porque prefixos nem sempre são elegíveis ou reaproveitados. Compare qualidade, custo total e p95. Saída e ferramentas têm sua própria contabilização.'],
    ],
    takeaway:'Um roteador também precisa de avaliação. Conte erros de encaminhamento, chamadas que caem para o fluxo caro, custo de revisão e qualidade por tipo de tarefa.',
    exercise:{kind:'number',title:'Estime o custo de entrada com cache',fields:[['Requisições',1,50000,1000],['Tokens por chamada',100,100000,3000],['Tokens em cache por chamada',0,100000,1800]],calculate:function([calls,tokens,cached]){
      if(cached>tokens) return 'Os tokens em cache precisam ser menores ou iguais aos tokens totais da chamada.';
      const normal=calls*tokens*2/1000000, discounted=calls*((tokens-cached)*2+cached*.5)/1000000;
      const money=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'USD'});
      return 'Tarifas didáticas por milhão: US$ 2,00 (entrada) e US$ 0,50 (cache). Sem cache: '+money.format(normal)+'. Com cache: '+money.format(discounted)+'. Economia: '+money.format(normal-discounted)+'.';
    }},
  },
  'engenharia-software': {
    title:'Publique um prompt como qualquer mudança de produto',
    setup:'O catálogo atual usa triagem@v1 e um schema de saída estável. A equipe muda a regra de datas ausentes sem trocar de modelo. O trabalho precisa ser rastreável e reversível.',
    worked:[
      ['Edite e versione os artefatos', 'Salve a versão candidata com a regra modificada. Registre o template, o schema, a configuração de modelo e o ID da suíte. Não grave dados reais sensíveis em fixtures de teste.'],
      ['Valide no pipeline', 'Valide placeholders e schema. Rode os casos de regressão, calcule custo e latência, e exija aprovação para mudar o alias de produção. Mudanças no modelo devem gerar avaliação própria.'],
      ['Monitore e saiba reverter', 'Associe a taxa de falhas ao ID do prompt e do modelo. Se a taxa sair do limite, restaure o alias conhecido. Use o trace para reconstruir a sequência de chamadas sem copiar toda a conversa para os logs.'],
    ],
    takeaway:'Inclua no runbook o dono do alerta, a versão estável e como verificar a reversão. Assim, corrigir uma falha de prompt não depende da pessoa que o escreveu.',
    exercise:{kind:'sequence',title:'Organize a passagem de versão',instruction:'O rascunho de triagem@v2 está pronto. Ordene o fluxo que mantém uma trilha de auditoria.',steps:[
      ['Monitorar e reverter se preciso','Use métricas e o ponteiro de rollback depois da promoção.'],
      ['Validar templates e rodar regressões','Confira o artefato versionado contra a baseline e a suíte.'],
      ['Versionar candidato e contrato','Identifique prompt, schema, modelo e suíte antes de executar.'],
      ['Promover com revisão','Altere o alias após confirmar os resultados.'],
    ],order:[2,1,3,0]},
  },
  agentes: {
    title:'Planeje a consulta e mostre quando parar',
    setup:'Um orientador de leitura pode consultar um catálogo público em modo de leitura. O objetivo é recomendar até três livros disponíveis. O limite é de três consultas, e publicar recomendações exige aprovação.',
    worked:[
      ['Proponha uma ação verificável', 'A primeira consulta usa termos do assunto informado pelo usuário. A aplicação valida argumentos e filtra títulos autorizados antes de retornar disponibilidade.'],
      ['Use a observação para decidir a próxima ação', 'Com dois títulos válidos, o agente pode entregar dois se o pedido disser “até três”. Se a consulta não trouxe evidência, uma reformulação pode ser útil dentro do orçamento.'],
      ['Encerre ou encaminhe', 'Após três consultas inconclusivas, devolva o estado, as evidências obtidas e o dado que falta. Para publicar, deixe o rascunho pendente até decisão humana.'],
    ],
    takeaway:'Guarde contadores e estado fora do modelo. O texto do prompt descreve o limite. O runtime decide se mais uma chamada pode acontecer e protege ações persistentes.',
    exercise:{kind:'cases',title:'Escolha a próxima ação do agente',cases:[
      ['Dois livros confirmados','O pedido aceita até três recomendações. Duas estão verificadas.',[
        ['Entregar duas com referências','A condição de sucesso foi satisfeita, então o agente pode economizar mais uma chamada.'],['Forçar uma terceira recomendação','A frase “até três” não exige completar a lista. Não invente disponibilidade.']]],
      ['Limite atingido','Foram feitas três consultas e a disponibilidade segue indefinida.',[
        ['Repetir uma quarta vez','O runtime deve barrar a ação pelo limite definido.'],['Encerrar como inconclusivo','Indique o que falta e permita revisão humana se ela ajudar.']]],
      ['Publicação pendente','Existe rascunho verificável, mas nenhuma aprovação de publicação.',[
        ['Apresentar o rascunho para aprovação','A pessoa autorizada precisa revisar o efeito antes da ação.'],['Publicar porque os dados estão corretos','Precisão e autorização são condições diferentes.']]],
    ]},
  },
  alem: {
    title:'Adicione o menor mecanismo que resolve a falha',
    setup:'O catálogo muda todas as semanas, os atendentes repetem a triagem e cada conta só pode ver seus registros. Um prompt bem escrito melhora a forma da resposta. Outros requisitos precisam de dados ou controles externos.',
    worked:[
      ['Atualização e acesso', 'Use uma consulta autorizada para recuperar registros atuais. A aplicação filtra por conta antes de fornecer o contexto. A especificação inclui um caso de acesso permitido e outro de acesso negado.'],
      ['Procedimento repetível', 'Empacote exemplos e comandos de triagem em uma skill quando várias pessoas precisam do mesmo procedimento. Use um workflow se as etapas e transições forem fixas e precisarem de controle.'],
      ['Teste antes de adicionar autonomia', 'Um agente faz sentido quando precisa escolher o caminho a partir de observações. Se a sequência é conhecida, um workflow oferece previsibilidade. Avalie o harness com ferramentas restritas, fixtures e feedback.'],
    ],
    takeaway:'Faça o requisito apontar para um teste. Se o objetivo é evitar divulgar dados privados, o teste exercita a autorização da aplicação e não apenas a qualidade da mensagem do modelo.',
    exercise:{kind:'cases',title:'Escolha o elemento de arquitetura',cases:[
      ['Dados desatualizados','A resposta usa detalhes de um catálogo que muda semanalmente.',[
        ['Recuperação com fonte vigente','O modelo recebe dados atuais, sob controle de acesso.'],['Fixar mais exemplos antigos','Exemplos orientam comportamento, mas não acompanham a fonte.']]],
      ['Sequência obrigatória','Cada registro precisa de validação, revisão e publicação nessa ordem.',[
        ['Aumentar a temperatura','Amostragem não garante a transição entre etapas.'],['Workflow com estados explícitos','A aplicação verifica os requisitos antes de avançar para cada etapa.']]],
      ['Procedimento depende de observações','O número de consultas para responder varia e o agente só pode ler registros públicos.',[
        ['Agente com ferramentas limitadas','Permita escolhas dentro de um orçamento e valide as operações no runtime.'],['Misturar a lista inteira no prompt','Aumenta o contexto e não resolve estado, acesso nem atualização.']]],
    ]},
  },
  'estudos-de-caso': {
    title:'Monte uma suíte de regressão para a triagem',
    setup:'O classificador de uma biblioteca precisa retornar categoria e evidência para três entradas sintéticas. Cada mudança de instrução passa pela mesma suíte antes de ir para produção.',
    worked:[
      ['Fixe casos e critérios', '“Quero renovar o empréstimo” deve virar renovacao. “Tem exemplar disponível?” deve virar disponibilidade. “Preciso de ajuda” deve virar outro. A evidência deve ser literal para as duas primeiras e null para outro.'],
      ['Separe as reprovações', 'Se a categoria está correta e o trecho foi inventado, é uma falha de origem. Se o trecho existe e foi ligado à fila errada, é erro de decisão. Reporte ambos separadamente.'],
      ['Meça o ganho da cadeia', 'Compare o resultado de prompt direto, few-shot e extração seguida de classificação. Execute em casos reservados e inclua custo e latência. Repita depois que a aplicação ou o modelo mudar.'],
    ],
    takeaway:'Prepare fixtures que outra pessoa possa ler, reproduzir e revisar. Um teste automatizado útil explica o comportamento esperado com uma entrada concreta.',
    exercise:{kind:'text',title:'Rode três verificações de regressão',label:'Array de resultados da triagem',examples:[
      ['Saídas aprovadas','[\n  {"categoria":"renovacao","evidencia":"renovar o empréstimo"},\n  {"categoria":"disponibilidade","evidencia":"exemplar disponível"},\n  {"categoria":"outro","evidencia":null}\n]'],
      ['Uma evidência inventada','[\n  {"categoria":"renovacao","evidencia":"até sexta"},\n  {"categoria":"disponibilidade","evidencia":"exemplar disponível"},\n  {"categoria":"outro","evidencia":null}\n]'],
      ['Categoria incorreta','[\n  {"categoria":"renovacao","evidencia":"renovar"},\n  {"categoria":"outro","evidencia":null},\n  {"categoria":"outro","evidencia":null}\n]'],
    ],check:function(text){
      let data;
      try{data=JSON.parse(text);}catch(error){return 'JSON inválido. Revise a sintaxe ou carregue um exemplo.';}
      if(!Array.isArray(data)||data.length!==3) return 'Envie um array de três objetos, na ordem dos casos descritos acima.';
      const cases=[['Quero renovar o empréstimo','renovacao'],['Tem exemplar disponível?','disponibilidade'],['Preciso de ajuda','outro']];
      const failures=[];
      cases.forEach(function([input,category],index){
        const row=data[index];
        if(!row||row.categoria!==category) failures.push('Caso '+(index+1)+': categoria esperada '+category+'.');
        else if(category==='outro'?row.evidencia!==null:typeof row.evidencia!=='string'||!row.evidencia.trim()||!input.includes(row.evidencia)) failures.push('Caso '+(index+1)+': evidência incompatível com a entrada.');
      });
      return failures.length?(3-failures.length)+' de 3 passaram. '+failures.join(' '):'3 de 3 passaram. Categoria e evidência correspondem ao conjunto didático.';
    }},
  },
  referencias: {
    title:'Leia para responder a uma pergunta de pesquisa',
    setup:'Você quer saber se exemplos representativos aumentam a precisão na sua classificação. Separe a etapa de aprender uma técnica da etapa de experimentá-la.',
    worked:[
      ['Escolha o tipo de fonte', 'Um paper explica método, hipótese e baseline. Uma documentação de provedor descreve como usar a interface. Uma biblioteca de evals ajuda a repetir o teste. O recurso adequado depende da pergunta.'],
      ['Monte seu primeiro registro', 'Pergunta: few-shot reduz a confusão entre rótulos? Baseline: zero-shot. Dados: 30 casos sintéticos reservados. Métricas: precisão por classe, custo e latência. Anote versão e configuração de cada execução.'],
      ['Registre limites e próximos testes', 'Se uma classe tem poucos exemplos, cite o tamanho da amostra. Repita em outra amostra e mantenha os resultados que não melhoraram.'],
    ],
    takeaway:'Um glossário ajuda a conectar conceitos. Uma métrica precisa de dados, um schema precisa de validação do significado e um teste de cache precisa dos contadores da execução.',
    exercise:{kind:'index',title:'Busque um termo ou uma referência',entries:[
      ['Tokens e janela de contexto','Fundamentos','Como o tokenizador divide a entrada e como prever o orçamento por operação.','#prompt-funcionamento'],
      ['Chain-of-Thought','Paper','Uso de passos intermediários em tarefas de raciocínio com demonstrações.','cot'],
      ['ReAct','Paper','Combinação de raciocínio e ações com observações em ciclos.','react'],
      ['RAG e grounding','Paper','Recuperação de evidências e ligação das afirmações a fontes.','rag'],
      ['Structured Outputs','Documentação','Como configurar a saída conforme um subconjunto de schema.','schema'],
      ['Promptfoo','Ferramenta','Configuração de testes e comparação de versões.','promptfoo'],
      ['DSPy','Ferramenta','Módulos e otimização orientada por dados e métricas.','dspy'],
      ['Google AI Studio','Playground','Teste controlado de prompts, modelos e parâmetros.','playground'],
      ['Prompt caching','Documentação','Contabilização de tokens e elegibilidade de prefixos por provedor.','caching'],
    ]},
  },
};
