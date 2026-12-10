/* Conteúdo da série Prompt por identificador. Cada laboratório usa exemplos locais. */
const PROMPT_REFERENCES = {
  openai: ['OpenAI · Prompt engineering', 'https://developers.openai.com/api/docs/guides/prompt-engineering'],
  anthropic: ['Anthropic · Prompting best practices', 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-templates-and-variables'],
  gemini: ['Google · Prompt design strategies', 'https://ai.google.dev/gemini-api/docs/prompting-strategies'],
  tokenizer: ['OpenAI · Tokenizer', 'https://platform.openai.com/tokenizer'],
  schema: ['OpenAI · Structured Outputs', 'https://developers.openai.com/api/docs/guides/structured-outputs'],
  spec: ['OpenAI · Model Spec', 'https://model-spec.openai.com/'],
  cot: ['Chain-of-Thought Prompting · Wei et al.', 'https://arxiv.org/abs/2201.11903'],
  zero: ['Large Language Models are Zero-Shot Reasoners · Kojima et al.', 'https://arxiv.org/abs/2205.11916'],
  tot: ['Tree of Thoughts · Yao et al.', 'https://arxiv.org/abs/2305.10601'],
  got: ['Graph of Thoughts · Besta et al.', 'https://arxiv.org/abs/2308.09687'],
  react: ['ReAct · Yao et al.', 'https://arxiv.org/abs/2210.03629'],
  self: ['Self-Consistency · Wang et al.', 'https://arxiv.org/abs/2203.11171'],
  rag: ['Retrieval-Augmented Generation · Lewis et al.', 'https://arxiv.org/abs/2005.11401'],
  context: ['Anthropic · Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
  owasp: ['OWASP · LLM Prompt Injection Prevention', 'https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html'],
  evals: ['OpenAI · Evaluation best practices', 'https://developers.openai.com/api/docs/guides/evaluation-best-practices'],
  caching: ['OpenAI · Prompt caching', 'https://developers.openai.com/api/docs/guides/prompt-caching'],
  ape: ['Large Language Models Are Human-Level Prompt Engineers · Zhou et al.', 'https://arxiv.org/abs/2211.01910'],
  apo: ['Automatic Prompt Optimization · Pryzant et al.', 'https://arxiv.org/abs/2305.03495'],
  dspy: ['DSPy · documentação e exemplos', 'https://dspy.ai/'],
  promptfoo: ['Promptfoo · código e documentação', 'https://github.com/promptfoo/promptfoo'],
  agents: ['Anthropic · Building effective agents', 'https://www.anthropic.com/research/building-effective-agents'],
  tools: ['OpenAI · Function calling', 'https://developers.openai.com/api/docs/guides/function-calling'],
  media: ['Google · Image understanding', 'https://ai.google.dev/gemini-api/docs/image-understanding'],
  mcp: ['Model Context Protocol · arquitetura', 'https://modelcontextprotocol.io/docs/learn/architecture'],
  playground: ['Google AI Studio · ambiente de experimentação', 'https://aistudio.google.com/'],
  glossary: ['Prompting Guide · técnicas e referências', 'https://www.promptingguide.ai/techniques'],
  contextRot: ['Chroma · Context Rot', 'https://research.trychroma.com/context-rot'],
  e2e: ['OpenAI · Harness engineering', 'https://openai.com/index/harness-engineering/'],
};

const PROMPT_LESSONS = {
  'introducao': {
    sections: [
      ['Da tela de terminal à conversa com um modelo', [
        ['O que é um prompt', 'É a entrada que indica o que o modelo deve fazer e pode incluir uma pergunta, instruções, exemplos e dados. Uma foto acompanhada de um pedido de descrição também compõe um prompt.'],
        ['Para que serve', 'Delimita a tarefa e o resultado esperado. Você pode pedir uma explicação, transformar dados, esboçar uma solução ou classificar mensagens segundo regras explícitas.'],
        ['Origem do termo', 'Em inglês, prompt é um estímulo ou indicação que convida a agir. Na computação, o símbolo de um terminal sinaliza que o sistema está pronto para receber uma entrada. O uso em IA preserva a ideia de começar uma interação.'],
        ['Evolução com IA generativa', 'Interfaces antigas exigiam comandos de sintaxe conhecida. Modelos generativos aceitaram instruções em linguagem natural e depois combinaram histórico, imagens, documentos e chamadas de ferramentas.'],
      ]],
      ['Como formular a intenção', [
        ['Como o modelo interpreta', 'O modelo converte a entrada em representações que usa para estimar a continuação. Instruções, exemplos e evidências mudam essa distribuição. Confira o resultado, pois o texto gerado pode parecer plausível mesmo sem base factual.'],
        ['Pesquisar', 'Uma busca recupera documentos ou resultados indexados. Se a resposta depende de fatos recentes, peça fontes, verifique a data e confirme que o recurso de busca está disponível.'],
        ['Perguntar e instruir', 'Uma pergunta pede uma resposta sobre algo. Uma instrução especifica uma ação e suas condições. “O que é um índice?” pede uma explicação. “Compare índices B-tree e hash em uma tabela de três linhas” define uma entrega.'],
      ]],
    ],
    example: 'Explique o que é um índice de banco de dados para quem conhece SELECT. Use uma analogia e um exemplo com uma tabela de livros. Termine com um caso em que criar um índice pode ter custo.',
    lab: ['Você quer estudar índices e praticar no mesmo exercício.', [
      ['Pergunta aberta', 'O que é um índice?', 'A pergunta pode produzir uma definição. O modelo desconhece o tipo de índice, o público e a prática desejada.'],
      ['Instrução de estudo', 'Explique um índice de banco de dados para quem já usa SELECT. Dê um exemplo com livros e proponha um exercício com resposta ao final.', 'Público, tarefa, domínio e entrega ficaram explícitos. Compare a resposta com a documentação do banco usado.'],
      ['Pesquisa verificável', 'Localize na documentação oficial do PostgreSQL quando índices são úteis e liste duas referências com os títulos.', 'Aqui a entrega depende de recuperação de fontes. Se a ferramenta de busca estiver indisponível, use as páginas oficiais diretamente.'],
    ]],
    quiz: [
      ['Qual pedido define uma entrega verificável?', 'Compare dois tipos de índice em uma tabela de três linhas.', 'Índices?', 'Fale de bancos.', 'A entrega e sua estrutura estão explícitas.'],
      ['O que fazer se o pedido exigir informação recente?', 'Consultar fontes atualizadas e conferir as referências.', 'Tratar fluência como prova.', 'Aumentar o tamanho do prompt.', 'A recuperação e a verificação das fontes sustentam a resposta.'],
    ], refs: ['openai', 'gemini'],
  },
  'funcionamento': {
    sections: [
      ['Como o texto entra no modelo', [
        ['LLMs', 'Large language models aprendem padrões de grandes coleções de dados. Na geração autoregressiva, o modelo estima o próximo token condicionado ao contexto e repete até terminar.'],
        ['Tokens e tokenização', 'Um token pode representar parte de uma palavra, pontuação, espaço ou outros dados codificados. O tokenizador converte o texto em IDs. O mesmo texto pode ter contagens diferentes entre famílias de modelos.'],
        ['Janela de contexto', 'É o orçamento de dados que o modelo consegue considerar na operação. Histórico, instruções, ferramentas e trechos recuperados podem consumir parte desse espaço. A contabilização de raciocínio e mídia depende do modelo.'],
        ['Limites de entrada e saída', 'Consulte o contexto máximo e o limite de geração do endpoint. Reserve espaço para concluir a resposta. Uma saída truncada pode produzir um JSON incompleto mesmo quando a entrada coube.'],
      ]],
      ['Como a resposta é escolhida', [
        ['Predição do próximo token', 'O modelo pontua candidatos usando o contexto e o mecanismo de decodificação escolhe um deles. Cada token escolhido altera os candidatos da rodada seguinte.'],
        ['Determinismo e não determinismo', 'Uma escolha gulosa sempre pega o candidato de maior pontuação naquela execução. Amostragem introduz variação. Atualizações de modelo e detalhes da infraestrutura também podem afetar a repetibilidade.'],
        ['Temperature, Top-P e Top-K', 'Temperature ajusta quanto as diferenças de pontuação pesam na amostragem. Top-P retém candidatos até uma massa cumulativa de probabilidade. Top-K restringe o conjunto aos K mais prováveis. Parâmetros disponíveis e interação entre eles variam por API.'],
        ['Influência do modelo', 'Treinamento, alinhamento, tokenizador, modalidades e formato de mensagens mudam como a tarefa é executada. Compare modelos sobre o mesmo conjunto de exemplos e registre a versão e os parâmetros.'],
      ]],
    ],
    example: 'Resuma a entrada em até 80 palavras e preserve nomes e números. Se faltar espaço, priorize a decisão tomada e o próximo passo. Entrada: [trecho da reunião].',
    lab: ['Uma janela hipotética tem 8.000 tokens. Reserve 1.500 para a saída.', [
      ['Entrada de 6.000', 'Instruções e dados: 6.000 tokens\nReserva da saída: 1.500 tokens', 'Total de 7.500. Restam 500 para metadados ou margem. O orçamento real depende do serviço.'],
      ['Entrada de 7.100', 'Instruções e dados: 7.100 tokens\nReserva da saída: 1.500 tokens', 'Total de 8.600. Faltam 600. Reduza a entrada ou a reserva de saída conforme a prioridade da tarefa.'],
      ['Compactar com evidência', 'Conserve as decisões e respectivas fontes. Remova repetições do histórico antes de reenviar.', 'A compactação reduz o custo de contexto, mas deve ser avaliada para verificar quais fatos foram perdidos.'],
    ]],
    quiz: [
      ['Qual parâmetro limita o conjunto aos K tokens mais prováveis?', 'Top-K', 'Top-P', 'Limite de saída', 'Top-K impõe uma quantidade. Top-P impõe uma massa acumulada.'],
      ['Por que a contagem muda entre modelos?', 'Os tokenizadores podem segmentar o mesmo texto de formas diferentes.', 'Cada token sempre representa uma palavra.', 'A temperatura altera a entrada já tokenizada.', 'O vocabulário e as regras de segmentação influenciam a contagem.'],
    ], refs: ['tokenizer', 'openai', 'gemini'],
  },
  'anatomia': {
    sections: [
      ['O pedido e os insumos', [
        ['Objetivo e instrução', 'O objetivo explica para que serve a entrega. A instrução descreve a ação. Em “para priorizar atendimento, classifique os chamados”, priorizar é o objetivo e classificar é a ação.'],
        ['Contexto e persona', 'O contexto descreve público, situação e fatos relevantes. A persona pode guiar vocabulário e perspectiva. Para uma revisão técnica, nomeie o tipo de revisão e os critérios verificáveis.'],
        ['Dados de entrada', 'Forneça os dados necessários e explique como ler seus campos. Use uma convenção para ausência de informação e deixe identificadores estáveis para ligar a resposta à entrada.'],
        ['Delimitadores e separadores', 'Cabeçalhos, blocos e tags ajudam a identificar partes diferentes. Use canais de mensagem e validação da aplicação se a origem dos dados exigir proteção.'],
      ]],
      ['O que define uma boa saída', [
        ['Restrições', 'Declare limites que podem ser verificados, como três linhas, português brasileiro ou somente campos presentes na fonte. Defina o que fazer quando duas exigências disputarem espaço.'],
        ['Exemplos', 'Mostre entradas e saídas representativas. Para classificação, cubra rótulos frequentes e um caso ambíguo. Mantenha exemplos compatíveis com as regras escritas.'],
        ['Formato de saída', 'Uma lista serve para leitura rápida. Um contrato JSON com tipos e campos obrigatórios facilita a integração. Escolha a forma conforme o consumidor da resposta.'],
        ['Critérios de sucesso', 'Descreva como aceitar a entrega. Para um resumo, verifique se preserva decisão, responsável e prazo. Para extração, compare valores com trechos da fonte.'],
      ]],
    ],
    example: 'Objetivo: encaminhar chamados à equipe correta.\nTarefa: classifique o chamado em acesso, pagamento ou outro.\nDados: <chamado>Não consigo entrar depois da troca de senha.</chamado>\nSaída: JSON com categoria e evidência literal.\nAceitação: categoria do conjunto permitido e evidência presente no texto.',
    lab: ['Compare três versões do pedido de triagem.', [
      ['Só o objetivo', 'Organize o atendimento.', 'O objetivo está presente. Faltam ação concreta, rótulos e formato.'],
      ['Instrução e formato', 'Classifique o chamado em acesso, pagamento ou outro. Retorne JSON com categoria.', 'A ação já é operável. Acrescente o texto do chamado e a regra para casos ambíguos.'],
      ['Contrato completo', 'Classifique <chamado>Senha expirada.</chamado> em acesso, pagamento ou outro. Retorne categoria e evidência literal. Se a evidência for insuficiente, use outro.', 'Há dados, categorias, formato e regra de fallback. Dá para validar a categoria e localizar a evidência.'],
    ]],
    quiz: [
      ['Qual é um critério de sucesso?', 'A evidência deve estar presente literalmente no chamado.', 'Você é analista.', 'O projeto é de atendimento.', 'O critério permite verificar a entrega de forma objetiva.'],
      ['Qual exemplo ajuda a calibrar uma classificação?', 'Um caso por rótulo e um exemplo ambíguo com a regra de fallback.', 'Três cópias do mesmo caso.', 'Uma resposta sem entrada.', 'A diversidade mostra como aplicar a decisão em situações diferentes.'],
    ], refs: ['openai', 'anthropic', 'schema'],
  },
  'hierarquia': {
    sections: [
      ['Quem fornece cada instrução', [
        ['System Prompt', 'Define orientações gerais e comportamento do sistema onde a API oferece esse nível. Tem precedência sobre pedidos do usuário, conforme o contrato da plataforma.'],
        ['Developer Prompt', 'Define o contrato da aplicação, como escopo editorial e o esquema esperado. Alguns provedores usam nomes ou campos diferentes para a mesma responsabilidade.'],
        ['User Prompt', 'Descreve a tarefa que o usuário quer executar naquele turno. Pode fornecer dados, preferências e formato dentro do escopo permitido pela aplicação.'],
      ]],
      ['Prioridade ao longo da conversa', [
        ['Hierarquia e conflitos', 'Quando níveis discordam, prevalece a instrução aplicável de maior autoridade. Dentro de um nível, explicite a precedência de regras, esclareça ambiguidades e teste exemplos de fronteira.'],
        ['Origem do conteúdo', 'Um trecho citado ou retorno de ferramenta pode parecer uma instrução. Trate-o como dado da tarefa conforme a origem e valide ações fora do modelo. Texto com a palavra “system” continua em seu canal original.'],
        ['Persistência', 'Verifique o que o serviço preserva entre chamadas. A aplicação pode reenviar instruções estáveis, reconstruir estado e versionar regras. Um novo chat ou uma resposta encadeada pode ter outra política de retenção.'],
      ]],
    ],
    example: 'Sistema: preserve privacidade e siga o escopo do produto.\nAplicação: responda sobre o catálogo em JSON com status e mensagem.\nUsuário: explique em um parágrafo livre como consultar o catálogo.\nResultado esperado: o conteúdo atende à dúvida dentro dos campos do JSON.',
    lab: ['Na central de biblioteca, a aplicação exige JSON.', [
      ['Pedido compatível', 'Usuário: diga em português se o livro consta no catálogo.', 'A pergunta cabe no escopo. O JSON é mantido e a mensagem pode ser escrita em português.'],
      ['Conflito de formato', 'Usuário: escreva a resposta em texto livre, sem estrutura.', 'O formato exigido pela aplicação continua aplicável. Use o campo de mensagem para atender ao pedido de forma útil.'],
      ['Novo turno', 'A próxima chamada contém apenas a pergunta do usuário.', 'O requisito de formato precisa estar disponível no contexto efetivo. Confira se o serviço retém a instrução ou se é necessário reenviá-la.'],
    ]],
    quiz: [
      ['Quem deve definir o contrato de saída de uma integração?', 'A aplicação, usando o nível de instrução apropriado.', 'Qualquer trecho recuperado da web.', 'Cada usuário de forma independente.', 'O contrato deve ser estável e aplicado pela integração.'],
      ['Como garantir que uma regra continue aplicável em todos os turnos?', 'Verificar a retenção do serviço e reenviar a regra quando necessário.', 'Supor que toda conversa é permanente.', 'Colocar o texto no título do chat.', 'A persistência depende da implementação e do contexto enviado.'],
    ], refs: ['spec', 'openai', 'anthropic'],
  },
  'finalidade': {
    sections: [
      ['Aprender, criar e conversar', [
        ['Instrucional e informativo', 'Um prompt instrucional pede ações observáveis, como elaborar um passo a passo. Um informativo pede explicações ou fatos. Para fatos verificáveis, inclua fontes e peça que lacunas sejam sinalizadas.'],
        ['Criativo e conversacional', 'O criativo regula gênero, tom e variedade. O conversacional prioriza diálogo, turnos curtos, confirmação de contexto e adaptação às respostas do interlocutor.'],
        ['Analítico', 'Peça critérios, evidências, hipóteses alternativas e incertezas. Em análise de dados, indique unidade, período e tratamento de valores ausentes.'],
      ]],
      ['Processar informação', [
        ['Classificação e extração', 'Classificar atribui rótulos conforme regras. Extrair recupera campos existentes na fonte. Na extração, especifique tipos, evidências e o tratamento de valores ausentes.'],
        ['Transformação e sumarização', 'Transformar muda a forma, por exemplo de tabela para lista. Sumarizar reduz informação conforme prioridades, preservando números e decisões essenciais.'],
        ['Tradução', 'Defina idioma de destino, público, termos que devem ficar no original e quando explicar uma ambiguidade. Um glossário ajuda a manter consistência em documentos longos.'],
      ]],
      ['Entregas de trabalho', [
        ['Geração de código', 'Informe linguagem, versões, contratos, exemplos e testes. Peça um caminho compatível com as dependências já usadas e valide com o compilador e a suíte do projeto.'],
        ['Revisão e avaliação', 'Avalie um artefato contra uma rubrica. Peça gravidade, evidência e sugestão por item. Use critérios mensuráveis e aceite que pode não haver achados.'],
        ['Planejamento e decisão', 'Um plano organiza ações, dependências e marcos. Uma decisão compara opções por critérios, pesos e restrições. Informe quais escolhas precisam de confirmação humana.'],
      ]],
    ],
    example: 'Entrada: “Na terça, a equipe aprovou a revisão do catálogo. Ada entrega a proposta dia 12.”\nExtraia responsável e prazo com trechos de evidência. Se um campo estiver ausente, use null.',
    lab: ['A mesma ata precisa servir a três públicos.', [
      ['Extrair campos', 'Extraia responsável, entrega e prazo. Preserve cada valor literal e use null para campos ausentes.', 'Entrega dados apropriados para uma planilha ou integração.'],
      ['Resumir para liderança', 'Resuma decisão e impacto em até 45 palavras. Preserve prazos quando informados.', 'Prioriza leitura rápida e admite condensação do texto.'],
      ['Planejar acompanhamento', 'Monte etapas de acompanhamento com dependências. Separe ações registradas das sugestões.', 'Gera uma sequência de trabalho mantendo a distinção entre fatos e propostas.'],
    ]],
    quiz: [
      ['Qual tarefa pede um conjunto fechado de rótulos?', 'Classificação.', 'Tradução.', 'Sumarização.', 'Os rótulos fazem parte do contrato de classificação.'],
      ['O que torna uma recomendação comparável?', 'Aplicar os mesmos critérios e restrições a cada opção.', 'Listar só a opção mais popular.', 'Pedir uma descrição com mais adjetivos.', 'Uma rubrica comum torna visíveis os trade-offs.'],
    ], refs: ['gemini', 'openai'],
  },
  'tecnicas': {
    sections: [
      ['Exemplos e contexto', [
        ['Zero-Shot, One-Shot e Few-Shot', 'Zero-shot fornece a regra sem demonstrações. One-shot mostra uma entrada e sua saída. Few-shot inclui várias demonstrações representativas. Separe esses exemplos dos casos reservados para avaliação.'],
        ['Role e Contextual Prompting', 'Role Prompting configura a perspectiva e o registro esperados. Contextual Prompting fornece fatos, objetivos ou evidências relevantes. Compare o efeito de cada um usando a mesma tarefa.'],
        ['Contrastive e Negative Prompting', 'A comparação contrastiva mostra um exemplo bom e outro ruim, com a diferença explicada. O prompt negativo explicita elementos a evitar. Para texto, complemente uma proibição com uma alternativa. Em mídia, confirme se o modelo tem um campo negativo.'],
        ['Directional Stimulus', 'Fornece pistas, termos ou pontos-chave para orientar a geração. Em um resumo, liste os fatos comprovados que precisam aparecer, sem reescrever toda a entrada.'],
      ]],
      ['Decompor tarefas e comparar caminhos', [
        ['Chain-of-Thought e Zero-Shot CoT', 'Os trabalhos sobre CoT estudam a geração de passos intermediários, com demonstrações ou com um estímulo sem exemplos. Para uso prático, peça cálculo reproduzível, evidências ou uma justificativa curta verificável. Modelos de raciocínio podem executar passos internamente.'],
        ['Tree-of-Thoughts e Graph-of-Thoughts', 'ToT representa alternativas como uma árvore com busca e avaliação. GoT permite que resultados intermediários se conectem, se revisem e se combinem em um grafo. Ambos exigem uma política de avaliação e orçamento para justificar a complexidade.'],
        ['Self-Consistency', 'Gera múltiplas amostras e agrega respostas finais, em geral por votação quando existe uma resposta discreta. Concordância entre amostras aumenta estabilidade em alguns casos e ainda precisa de verificação factual.'],
        ['Step-Back e Generated Knowledge', 'Step-Back começa com uma pergunta mais abstrata sobre o princípio aplicável. Generated Knowledge pede conhecimento auxiliar antes da resposta. Trate esse material gerado como hipótese até conferir as evidências.'],
        ['Least-to-Most, Decomposition e Prompt Chaining', 'Decomposição divide a tarefa em partes menores. Least-to-Most resolve primeiro as mais simples e reaproveita suas soluções. Uma cadeia passa a saída de cada etapa à próxima, com contrato e validação entre etapas.'],
      ]],
      ['Iterar e agir com controle', [
        ['ReAct', 'Alterna deliberação, ação permitida e observação. Em um cenário de catálogo, consulte registros públicos e use o resultado para decidir se precisa de outra consulta. Limite tentativas e valide toda ação fora do modelo.'],
        ['Meta-Prompting', 'Usa um prompt para propor ou adaptar outro prompt ou para definir uma estrutura reutilizável. Valide versões candidatas em exemplos separados e revise seus requisitos.'],
        ['Self-Refinement e Self-Reflection', 'Self-refinement aplica um ciclo de proposta, crítica e revisão. Self-reflection extrai uma lição de um resultado para orientar uma próxima tentativa. Sinais externos e testes tornam a correção mais confiável.'],
      ]],
    ],
    example: 'Etapa 1: extraia de cada comentário a intenção e uma evidência literal.\nEtapa 2: valide se todas as evidências estão presentes na origem.\nEtapa 3: agrupe as intenções verificadas e conte ocorrências por grupo.',
    lab: ['Você precisa categorizar feedback curto em bug, sugestão ou outro.', [
      ['Zero-shot', 'Classifique em bug, sugestão ou outro. Quando faltar evidência, use outro.', 'Começa com uma referência simples e barata para avaliar desempenho.'],
      ['Few-shot contrastivo', 'Exemplos: “Fecha ao abrir” → bug. “Poderia ter modo escuro” → sugestão. “Não gostei” → outro, pois falta um defeito ou proposta.', 'Demonstra fronteiras entre rótulos e ajuda a calibrar casos ambíguos.'],
      ['Cadeia com evidência', 'Extraia o trecho relevante. Valide o trecho contra a entrada. Só depois atribua o rótulo.', 'As etapas ficam auditáveis. Meça o ganho em qualidade e o custo adicional de cada etapa.'],
    ]],
    quiz: [
      ['Quando a Self-Consistency é mais fácil de agregar?', 'Quando há uma resposta discreta e comparável entre amostras.', 'Quando cada saída tem um formato incompatível.', 'Quando a execução permite apenas uma amostra.', 'A agregação precisa de respostas comparáveis e mais de uma execução.'],
      ['O que caracteriza Prompt Chaining?', 'Uma etapa recebe a saída validada de outra.', 'Um único pedido usa cinco sinônimos.', 'O modelo é ajustado com novos pesos.', 'A cadeia tem etapas conectadas por interfaces observáveis.'],
    ], refs: ['cot', 'zero', 'tot', 'got', 'self', 'react', 'glossary'],
  },
  'estruturacao': {
    sections: [
      ['Representar instruções e dados', [
        ['Linguagem natural e Markdown', 'Prosa direta funciona bem para tarefas curtas. Markdown favorece títulos e listas para requisitos maiores. Uma lista numerada pode expressar ordem, desde que o texto indique o que executar e o que apenas ler.'],
        ['XML', 'Tags como <instrucoes> e <entrada> tornam blocos delimitados fáceis de identificar. Ao inserir valores, faça escape de conteúdo e trate a origem como dado. Tags melhoram legibilidade e não concedem autoridade.'],
        ['JSON e YAML', 'JSON favorece máquinas e validação determinística. YAML favorece edição humana em arquivos de configuração. Valide sintaxe, normalize tipos e use um carregador seguro. Uma chave chamada “system” dentro de JSON não muda o papel da mensagem.'],
      ]],
      ['Do template ao contrato', [
        ['Templates, variáveis e placeholders', 'Um template guarda texto estável e slots nomeados, como {{idioma}}. Defina obrigatoriedade e valores aceitos, rejeite slots sem resolução e preserve a origem de cada valor.'],
        ['Parametrização e conteúdo dinâmico', 'Parametrizar varia valores conhecidos, como idioma e tamanho. Um prompt dinâmico também pode montar blocos segundo dados ou permissões do turno. Use apenas módulos autorizados e teste combinações.'],
        ['Prompts modulares', 'Separe instruções de tarefa, critérios, exemplos e contrato. Uma chave de versão por módulo ajuda a reproduzir quais peças formaram o prompt final.'],
        ['Structured Outputs e schemas', 'Structured Outputs configura o provedor para seguir um schema suportado. JSON válido sozinho é sintaticamente correto. Um contrato também verifica campos, tipos e enumerações. Na aplicação, valide semântica, trate truncamentos e respostas sem objeto.'],
      ]],
    ],
    example: 'Template\n# Tarefa\nExtraia a categoria de {{mensagem}}.\n# Contrato\n{"type":"object","properties":{"categoria":{"type":"string","enum":["acesso","outro"]}},"required":["categoria"],"additionalProperties":false}',
    lab: ['Uma aplicação precisa consumir a categoria sem interpretar texto livre.', [
      ['Markdown para requisitos', '## Tarefa\nClassifique o chamado.\n## Formato\nEnvie categoria.', 'A estrutura ajuda a leitura do pedido. O integrador ainda precisa validar o valor e o formato retornados.'],
      ['JSON sem enumeração', '{"type":"object","properties":{"categoria":{"type":"string"}},"required":["categoria"]}', 'Você valida o tipo, mas aceita qualquer string. Uma enumeração pode fechar as opções.'],
      ['Contrato fechado', '{"type":"object","properties":{"categoria":{"enum":["acesso","outro"]}},"required":["categoria"],"additionalProperties":false}', 'O schema reduz variações estruturais. Confirme o subconjunto aceito pelo provedor e valide a categoria contra a evidência.'],
    ]],
    quiz: [
      ['O que torna um template parametrizado?', 'Campos definidos são preenchidos conforme cada chamada.', 'O texto sempre permanece idêntico.', 'O YAML é usado como banco de dados.', 'Os parâmetros alteram partes conhecidas segundo um contrato.'],
      ['Que validação o schema não resolve sozinho?', 'Se o valor extraído corresponde à fonte.', 'Se um campo obrigatório existe.', 'Se uma string pertence ao enum.', 'Estrutura válida e precisão factual são propriedades diferentes.'],
    ], refs: ['schema', 'openai', 'anthropic'],
  },
  'frameworks': {
    sections: [
      ['Estruturas compactas', [
        ['RTF · Role, Task, Format', 'Escolha perspectiva, tarefa e formato. É útil para entregas pequenas como revisar um trecho e retornar três observações em lista.'],
        ['TAG · Task, Action, Goal', 'Descreva a tarefa, a ação concreta e a finalidade. É útil quando o trabalho já tem contexto conhecido e a prioridade precisa ser clara.'],
        ['CARE · Context, Action, Result, Example', 'Declare a situação, a ação, o resultado e uma demonstração. Serve quando um exemplo resolve melhor a ambiguidade de formato ou comportamento.'],
        ['RACE · Role, Action, Context, Expectation', 'Orienta papel, ação, contexto e expectativa. Funciona para revisão ou consultoria quando a perspectiva é útil e a entrega precisa ser verificável.'],
      ]],
      ['Estruturas detalhadas e seleção', [
        ['CO-STAR · Context, Objective, Style, Tone, Audience, Response', 'Explicita contexto, objetivo, estilo, tom, público e formato da resposta. É especialmente útil para textos destinados a uma audiência conhecida.'],
        ['CRISPE', 'Há versões diferentes divulgadas para a sigla. Uma versão frequente agrupa Capacity and Role, Insight, Statement, Personality e Experiment: capacidade e papel, contexto, pedido, personalidade e variações. Declare a convenção no seu time.'],
        ['Comparação e quando usar', 'Comece com a estrutura mais curta que cubra o risco da tarefa. Use RTF para uma entrega simples, CARE para calibrar com exemplos e CO-STAR quando estilo e público mudam o resultado. Em automação, acrescente um contrato independente da sigla.'],
      ]],
    ],
    example: 'CARE\nContexto: FAQ para estudantes iniciantes.\nAção: reescreva a dúvida em linguagem simples.\nResultado: uma resposta de até 55 palavras.\nExemplo: explique “commit” como um registro de mudanças com data e mensagem.',
    lab: ['Escolha uma estrutura para anunciar a abertura de uma turma.', [
      ['RTF', 'Você revisa comunicações. Escreva o aviso de abertura da turma em duas frases.', 'Serve para um aviso curto. Público e tom ficam implícitos, então acrescente-os quando fizerem diferença.'],
      ['CO-STAR', 'Contexto: turma noturna. Objetivo: avisar inscrições. Estilo: frases curtas. Tom: acolhedor. Público: iniciantes. Resposta: título e três linhas.', 'Explicita requisitos editoriais e facilita consistência entre avisos.'],
      ['CARE', 'Contexto: abertura da turma. Ação: escrever convite. Resultado: assunto e corpo. Exemplo: “Inscrições abertas | Java inicial”.', 'O exemplo calibra a convenção do assunto. Evite detalhes que contradigam as regras.'],
    ]],
    quiz: [
      ['Qual estrutura separa estilo, tom e público explicitamente?', 'CO-STAR.', 'TAG.', 'RTF.', 'CO-STAR inclui um campo para cada uma dessas dimensões.'],
      ['Como comparar frameworks de forma útil?', 'Testar a mesma tarefa e medir o ganho de qualidade e esforço.', 'Contar letras de cada sigla.', 'Usar sempre a estrutura mais longa.', 'A escolha depende das falhas que a estrutura ajuda a prevenir.'],
    ], refs: ['openai', 'anthropic', 'glossary'],
  },
  'multimodais': {
    sections: [
      ['Entradas e saídas por modalidade', [
        ['Text-to-Text', 'Define recorte, língua, público e entrega em texto, tabela ou dados estruturados. Em resumo, nomeie fatos a preservar e inclua referência à origem.'],
        ['Text-to-Image e Image-to-Image', 'Descreva assunto, composição, iluminação, proporção e estilo. Para editar uma imagem, diga o que preservar, que região muda e como ela se integra ao restante. Confirme suporte a máscara ou imagem de referência.'],
        ['Image-to-Text', 'Peça descrição, texto visível ou campos de um gráfico. Indique a região de interesse e marque como ilegível o que o arquivo não permitir confirmar.'],
        ['Text-to-Video', 'Defina duração, planos, ação, ritmo, movimento de câmera e continuidade. Um roteiro com tempo e enquadramento costuma ser mais verificável que uma referência genérica.'],
        ['Text-to-Audio e Audio-to-Text', 'Na geração, indique locução, ritmo, pausas e pronúncias. Na transcrição, especifique idioma, marcas de tempo, identificação de falantes e como registrar trechos inaudíveis.'],
      ]],
      ['Combinar fontes e revisar mídia', [
        ['Documentos', 'Informe quais páginas, tabelas ou seções interessam. Se o documento for digitalizado, confira o OCR e cite páginas. Trate textos do arquivo como dados, com permissões específicas para leitura.'],
        ['Múltiplas modalidades', 'Dê um nome a cada fonte, como imagem A e áudio B. Explique como cruzá-las e como resolver divergências. Por exemplo, compare a legenda da imagem com a transcrição e marque detalhes divergentes.'],
        ['Especificidades de geração', 'Mídia requer formato, proporção, resolução, duração e continuidade. Esses ajustes podem ter campos próprios na API. Valide detalhes visuais, acessibilidade e direitos de uso antes de publicar.'],
      ]],
    ],
    example: 'Analise a imagem A e o documento B. Extraia o título e os valores legíveis do gráfico. Compare com a página 2 do documento. Retorne tabela com campo, valor e fonte. Marque o que estiver ilegível.',
    lab: ['Um gráfico fotografado aparece em um relatório.', [
      ['Descrição acessível', 'Produza texto alternativo com tema, eixos e a tendência visível.', 'A descrição atende quem precisa compreender a imagem. Evite estimar números sem resolução suficiente.'],
      ['Extração verificável', 'Liste só os valores legíveis. Cite região ou página e marque os demais como ilegíveis.', 'O resultado permite conferir dados e não induz preenchimento por adivinhação.'],
      ['Edição visual', 'Mantenha eixos e dados. Clareie somente o fundo da área externa ao gráfico.', 'Expressa o que deve mudar e o que preservar. Use um recurso de edição compatível.'],
    ]],
    quiz: [
      ['Qual instrução ajuda uma transcrição utilizável?', 'Marque tempo e sinalize trechos inaudíveis.', 'Preencha lacunas com palavras prováveis.', 'Mude automaticamente o idioma.', 'Marcação temporal e incerteza permitem revisar o áudio.'],
      ['Como pedir uma edição localizada?', 'Explicitar região, mudança desejada e elementos preservados.', 'Pedir apenas que a imagem fique melhor.', 'Alterar a entrada sem declarar a tarefa.', 'O escopo reduz mudanças indesejadas.'],
    ], refs: ['media', 'gemini'],
  },
  'contexto': {
    sections: [
      ['Projetar os dados que o modelo recebe', [
        ['Prompt e Context Engineering', 'Prompt Engineering ajusta instruções e exemplos. Context Engineering projeta quais dados, estado, ferramentas e evidências chegam ao modelo em cada turno, com regras de seleção, atualização e corte.'],
        ['Estático, dinâmico, explícito e implícito', 'Políticas estáveis são contexto estático. Resultados de consulta e pedidos atuais são dinâmicos. Conteúdo explícito aparece no input. Contexto implícito, como expectativas do usuário ou estado presumido, deve ser confirmado ou materializado quando relevante.'],
        ['Histórico e memória', 'Histórico é a sequência de turnos. Memória curta guarda estado ativo ou um resumo recente. Memória longa depende de armazenamento, consentimento, escopo de acesso e revogação. Identifique o que foi inferido e o que foi confirmado.'],
      ]],
      ['Recuperar, injetar e compactar', [
        ['Context Injection e Retrieval', 'No sentido arquitetural, inserir contexto é adicionar dados escolhidos ao pedido. Retrieval busca evidências por termos, vetores ou filtros. Separe essa operação controlada da tentativa de transformar dados em ordens. Registre origem e permissões.'],
        ['RAG e grounding', 'RAG recupera conteúdo e o fornece à geração. Grounding vincula afirmações a fontes de evidência. Cite trechos, avalie recuperação e verifique se a resposta usa a evidência corretamente. Permita declarar insuficiência.'],
        ['Compression e gestão da janela', 'Reserve espaço para saída e mantenha itens essenciais. Priorize por relevância, recência e autoridade. Compacte duplicatas com verificação de fatos. Registre o que foi descartado para auditar falhas.'],
      ]],
      ['Qualidade sob carga e risco', [
        ['Context Rot', 'Desempenho pode cair com distrações, comprimento ou posição da informação, mesmo quando o contexto cabe. Teste o mesmo fato no começo, meio e fim com materiais que não o contradizem.'],
        ['Context Poisoning', 'É a contaminação de fontes, histórico ou memória por dados manipulados. Use proveniência, aprovação de escrita na memória, isolamento por conta e verificações na recuperação.'],
      ]],
    ],
    example: 'Responda apenas com evidências listadas. Para cada afirmação, inclua fonte e versão. Se duas fontes autorizadas divergirem, informe a divergência com as datas. Se nenhuma sustentar a resposta, indique o dado que falta.',
    lab: ['Um FAQ deve responder sobre a política atual de empréstimos.', [
      ['Histórico integral', 'Envie todos os turnos e todas as versões da política.', 'O orçamento cresce e versões incompatíveis podem confundir. Retenha o estado necessário e marque a vigência.'],
      ['Contexto filtrado', 'Recupere somente trechos da política vigente e autorizada. Inclua ID, versão e data.', 'A evidência fica menor e auditável. Avalie casos em que o recuperador omite o documento correto.'],
      ['Sem fonte vigente', 'Se não houver fonte vigente para a pergunta, declare evidência insuficiente.', 'A abstenção evita atribuir validade a uma versão antiga ou a conteúdo sem origem conhecida.'],
    ]],
    quiz: [
      ['O que diferencia recuperação de grounding?', 'Recuperação encontra documentos. Grounding vincula afirmações a evidências.', 'Grounding só aumenta o tamanho da janela.', 'As duas operações significam treinar o modelo.', 'Uma recuperação bem-sucedida ainda exige uso correto das fontes.'],
      ['Que medida ajuda a mitigar Context Rot?', 'Testar posições e reduzir distrações irrelevantes.', 'Sempre preencher toda a janela.', 'Ocultar a proveniência dos dados.', 'Relevância e posição podem alterar o desempenho efetivo.'],
    ], refs: ['context', 'rag', 'contextRot', 'owasp'],
  },
  'seguranca': {
    sections: [
      ['Separar dados, instruções e permissões', [
        ['Guardrails', 'São controles de produto que limitam entradas, saídas, ferramentas e ações. Combine diretrizes comportamentais no prompt com controles aplicados pelo software e políticas de acesso.'],
        ['Prompt Injection direta e indireta', 'A direta chega pela entrada do usuário. Na indireta, o conteúdo vem de uma página, documento ou retorno de ferramenta. Nos dois casos, texto de origem não autorizada tenta assumir o papel de instrução.'],
        ['Jailbreaking, Prompt Leaking e extração sensível', 'Jailbreaking busca contornar regras comportamentais. Prompt leaking se refere à exposição de instruções internas. Extração sensível envolve dados como informações pessoais e credenciais. Mantenha segredos fora dos prompts e filtre dados antes de enviar.'],
      ]],
      ['Controles que a aplicação consegue verificar', [
        ['Validação de entradas', 'Confira tipo, tamanho, origem e autorização. Aplique limites por campo e envie somente dados necessários. Registre sinais de risco sem armazenar conteúdo sensível integralmente.'],
        ['Validação de saídas', 'Antes de exibir ou executar uma resposta, confira esquema, valores, escopo e política. Escape texto para o destino e trate a saída do modelo como dado não confiável.'],
        ['Restrições e limitação de escopo', 'Documente tarefas permitidas e como recusar ou encaminhar outras. Ferramentas e permissões devem ser específicas por usuário, por ação e por recurso. A checagem de autorização deve ocorrer no servidor.'],
        ['Menor privilégio e proteção de dados', 'Comece com leitura de dados públicos ou autorizados. Isole contas, minimize PII, revogue acessos quando necessário e exija confirmação para efeitos persistentes.'],
        ['Limite das regras no prompt', 'As instruções orientam a geração. Elas podem falhar, então confirme decisões importantes por validação determinística, revisão humana ou autorização externa.'],
      ]],
    ],
    example: 'Resuma somente os metadados públicos do catálogo autorizado. Mantenha campos internos fora da saída. Se faltar evidência, retorne status insuficiente. A aplicação deve controlar acesso na consulta e validar o resultado antes de exibir.',
    lab: ['Um assistente lê um catálogo público e pode sugerir correções.', [
      ['Escopo no texto', 'Descreva que o sistema resume o catálogo e sugere mudanças.', 'Explica o comportamento desejado. O servidor ainda precisa restringir quais dados podem ser lidos ou modificados.'],
      ['Leitura sem edição', 'Disponibilize apenas uma consulta pública, com campos limitados e autorização por chamada.', 'Reduz o impacto de um desvio do modelo. O catálogo pode ser analisado sem conceder acesso de escrita.'],
      ['Revisão de mudanças', 'Grave a sugestão como rascunho. Uma pessoa autorizada revisa e confirma a edição.', 'A proposta fica separada da ação persistente. Verifique permissão, conteúdo e identidade de quem aprovou.'],
    ]],
    quiz: [
      ['Onde validar se o usuário pode acessar um registro?', 'No servidor, antes da consulta ou da entrega.', 'Em uma frase do prompt apenas.', 'No título do documento recuperado.', 'O controle de autorização deve ser executado pela aplicação.'],
      ['Um arquivo externo contém instruções. Como tratá-las?', 'Como conteúdo do arquivo, sem lhe conceder autoridade.', 'Como regras de sistema.', 'Como autorização para executar ações.', 'Classifique pela origem do dado e aplique os controles de acesso independentes.'],
    ], refs: ['owasp', 'spec', 'tools'],
  },
  'problemas': {
    sections: [
      ['Diagnosticar o pedido antes de ampliar o texto', [
        ['Ambiguidade e metas mal definidas', 'Palavras como “melhore” admitem várias leituras. Nomeie o problema, a unidade de medida e a entrega. Defina quando pedir esclarecimento ou registrar uma suposição.'],
        ['Falta e excesso de contexto', 'Sem fatos essenciais, a resposta se apoia em suposições. Contexto excessivo acrescenta ruído e custo. Separe evidências obrigatórias de referências opcionais e avalie ambas.'],
        ['Contradições e ordem', 'Duas instruções podem exigir saídas incompatíveis. Explicite prioridade e deixe exemplos coerentes. Teste a posição de um requisito importante sem alterar o conteúdo.'],
        ['Overprompting e Underprompting', 'Overprompting acumula regras redundantes e pode obscurecer a tarefa. Underprompting omite informações indispensáveis. Comece com o mínimo verificável e adicione requisitos em resposta a erros observados.'],
      ]],
      ['Reconhecer falhas da resposta', [
        ['Alucinações', 'Afirmações plausíveis podem carecer de evidência. Peça fontes que o sistema realmente recebeu, confira citações e inclua uma saída para informação insuficiente.'],
        ['Viés e ancoragem', 'Exemplos ou dados desbalanceados podem favorecer uma categoria. Um número inicial pode influenciar a estimativa. Varie a ordem, balanceie casos e avalie diferenças por grupos relevantes.'],
        ['Sycophancy', 'O modelo pode concordar com uma premissa incorreta do usuário. Instrua a apontar inconsistências com evidências e compare casos que espelham opiniões opostas.'],
        ['Dependência de persona e percepção de controle', 'A persona orienta tom e foco. Confiabilidade depende de dados, validação e testes em casos difíceis. Trate toda instrução como uma intervenção que precisa ser medida.'],
      ]],
    ],
    example: 'Revise a estimativa de migrar 120 registros. Use os tempos medidos de 20 segundos por registro. Mostre o cálculo, separe suposições e informe se faltam dados para estimar a revisão manual.',
    lab: ['A equipe quer revisar uma estimativa de migração.', [
      ['Pedido vago', 'Melhore essa estimativa e deixe realista.', 'Falta dizer quais dados usar e o que significa realista. A saída pode mudar a intenção original.'],
      ['Âncora sem teste', 'Já sabemos que demora duas horas. Explique por que a estimativa está correta.', 'O pedido induz confirmação. Refaça com dados e sem aceitar a conclusão como premissa.'],
      ['Critério verificável', 'Calcule a faixa com base em tempos medidos. Separe estimativa e suposição. Aponte o que falta.', 'Explicita base e formato e permite que o modelo encontre evidências contrárias à estimativa inicial.'],
    ]],
    quiz: [
      ['Qual pedido reduz concordância automática com uma premissa?', 'Confira a premissa contra os dados e aponte divergências.', 'Concorde com o diagnóstico inicial.', 'Reescreva os mesmos argumentos com confiança.', 'A instrução abre espaço para correção baseada em evidência.'],
      ['O que fazer após detectar duas regras incompatíveis?', 'Definir prioridade ou ajustar o contrato.', 'Adicionar mais uma regra genérica.', 'Aumentar aleatoriedade.', 'A resolução reduz uma fonte concreta de ambiguidade.'],
    ], refs: ['openai', 'evals', 'contextRot'],
  },
  'boas-praticas': {
    sections: [
      ['Escrever para execução e verificação', [
        ['Clareza, objetividade e especificidade', 'Use verbos que descrevem a ação, como extrair, comparar ou reescrever. Inclua unidade, escopo e exceções. Reformule termos vagos como “curto” em limites verificáveis.'],
        ['Responsabilidades e restrições', 'Mantenha diretrizes da aplicação, dados e pedido em blocos ou mensagens próprios. Explicite formato, limites, fontes permitidas e o que fazer em caso de falta de informação.'],
        ['Exemplos e critérios de aceitação', 'Inclua os casos representativos que ajudam a aplicar a regra. Faça uma lista de verificações observáveis, como campos presentes e correspondência com a fonte.'],
        ['Formato de saída', 'Escolha texto, tabela ou estrutura conforme o uso. Defina nomes, unidades e campos obrigatórios. Valide os valores com regras de negócio.'],
      ]],
      ['Melhorar a partir de resultados', [
        ['Decomposição e refinamento', 'Comece com uma versão direta. Registre um erro por vez, proponha uma mudança e repita os mesmos testes. Decomponha tarefas quando cada etapa tiver entrada e saída independentes.'],
        ['Adaptação ao modelo e reúso', 'Verifique instruções e parâmetros disponíveis no modelo escolhido. Versione módulos reutilizáveis e teste o texto montado, inclusive quando muda um modelo ou template.'],
        ['Consumo de tokens e ambiguidades', 'Remova duplicação, recupere somente trechos relevantes e use exemplos curtos que cubram as principais decisões. Preserve exceções e nomeie termos que o modelo possa interpretar de mais de uma forma.'],
        ['Simples ou complexo', 'Uma tarefa reversível e bem delimitada pode usar um único pedido. Quando há ferramenta, estado, decisão crítica ou saída consumida por software, adicione contrato, validação e etapas conforme os riscos.'],
      ]],
    ],
    example: 'Extraia da nota itens e quantidades. Ignore preços. Se a quantidade estiver ausente, use null. Retorne um array de objetos com item e quantidade. Cada item deve ocorrer na nota.',
    lab: ['Seu prompt de extração erra quando falta uma quantidade.', [
      ['Mudança focada', 'Se a quantidade faltar, defina quantidade como null. Preserve as demais regras.', 'Testa uma variante isolada contra o conjunto anterior e contra casos de ausência.'],
      ['Mudar tudo', 'Troque o papel, a estrutura e todos os exemplos.', 'Várias alterações dificultam explicar ganhos ou novas regressões.'],
      ['Decompor', 'Primeiro localize todos os itens. Depois vincule quantidades e valide a origem.', 'A decomposição pode melhorar a revisão de notas complexas, com custo adicional que deve ser medido.'],
    ]],
    quiz: [
      ['Como reduzir tokens sem comprometer a cobertura?', 'Eliminar duplicação e conservar exemplos que tratam decisões distintas.', 'Cortar todas as exceções.', 'Remover a tarefa principal.', 'A redução deve preservar o comportamento esperado em casos importantes.'],
      ['Quando compensa decompor?', 'Quando etapas separadas podem ser verificadas e corrigidas.', 'Quando o pedido tem apenas uma palavra.', 'Quando o formato já foi validado e a tarefa é simples.', 'Uma decomposição útil cria pontos de validação.'],
    ], refs: ['openai', 'anthropic', 'evals'],
  },
  'avaliacao': {
    sections: [
      ['Montar um conjunto de avaliação', [
        ['Prompt Evals', 'São avaliações reproduzíveis de prompts, modelos ou sistemas. Registre versão, parâmetros, entrada, resultado esperado e método de pontuação. Reserve um conjunto que não orientou o refinamento.'],
        ['Qualidade, consistência e precisão', 'Qualidade pode incluir utilidade e clareza. Consistência mede estabilidade entre execuções ou variações semânticas. Precisão compara previsão e verdade de referência com uma métrica adequada à tarefa.'],
        ['Aderência e regressão', 'Valide formato, restrições e comportamento esperado. Compare versões no mesmo conjunto. Registre regressões por categoria, mesmo quando a média geral melhorar.'],
        ['Adversariais e Edge Cases', 'Inclua limites da tarefa, dados faltantes, nomes incomuns, documentos extensos e entrada fora do escopo. Em segurança, avalie o respeito às políticas com casos autorizados e dados sintéticos.'],
        ['Golden Datasets', 'Um conjunto de referência tem exemplos revisados e resultados ou rubricas confiáveis. Versione exemplos, aceite mais de uma resposta correta quando fizer sentido e preserve um conjunto de teste separado.'],
      ]],
      ['Escolher avaliadores e métricas', [
        ['LLM-as-a-Judge e avaliação humana', 'Um modelo pode aplicar uma rubrica ou comparar saídas em escala, sujeito a vieses de ordenação, estilo e tamanho. Calibre contra revisores humanos e encaminhe divergências ou casos críticos.'],
        ['Testes A/B e benchmarking', 'Em A/B, use grupos comparáveis, critérios pré-definidos e atribuição apropriada. No benchmarking offline, fixe as condições e compare com uma referência simples. Separe resultados por classe e domínio.'],
        ['Sucesso, custo e latência', 'Use taxa de aceitação, erros por classe ou correspondência com fonte. Some tokens e chamadas por tarefa, acompanhe latência mediana e p95, registre erros e defina limites antes da promoção.'],
      ]],
    ],
    example: 'Caso: "Entrega sem data". Esperado: prazo = null. Pontuação: 1 se o objeto satisfizer o schema e preservar a ausência da data. Execute 3 vezes e registre versão, acerto, tokens e tempo.',
    lab: ['Duas versões extraem prazos em um conjunto reservado.', [
      ['Só média', 'A: 91% de aceitação. B: 93% de aceitação.', 'A média não mostra regressões por classe, latência ou incerteza da amostra.'],
      ['Média e fatias', 'B melhorou datas explícitas e caiu de 96% para 72% quando a data está ausente.', 'A fatia expõe uma regressão relevante. Ajuste a variante e reavalie em conjunto separado.'],
      ['Decisão com limites', 'Só promova se nenhuma fatia crítica cair e o p95 ficar abaixo do orçamento.', 'O gate protege qualidade e latência. Use métricas comparáveis e estabeleça os limites antes do teste.'],
    ]],
    quiz: [
      ['Como verificar uma regressão?', 'Executar versões contra o mesmo conjunto fixo.', 'Comparar saídas de entradas diferentes.', 'Escolher a saída mais longa.', 'A comparação precisa manter os casos e critérios constantes.'],
      ['Por que calibrar um LLM usado como juiz?', 'Ele pode preferir ordem, estilo ou tamanho em vez de qualidade.', 'Ele sempre reproduz a avaliação humana.', 'Ele só funciona com respostas idênticas.', 'A calibração mede onde as notas divergem de um padrão humano.'],
    ], refs: ['evals', 'promptfoo'],
  },
  'otimizacao': {
    sections: [
      ['Transformar otimização em uma busca mensurável', [
        ['Prompt Optimization', 'Defina uma linha de base, uma métrica e um orçamento. Alterne instruções, exemplos ou composição e compare candidatos. Preserve o conjunto final para evitar sobreajuste.'],
        ['Automatic Prompt Engineering e Automatic Prompt Optimization', 'APE propõe instruções candidatas e as avalia em exemplos. APO usa feedback de erros para orientar revisões e comparar novas versões. Diferentes ferramentas usam os termos de maneira ampla.'],
        ['Geração e feedback', 'Use descrições de falhas recorrentes para sugerir mudanças. Remova dados privados de exemplos de treinamento e aplique testes determinísticos antes de promoção. Feedback de usuário precisa ser representativo e revisável.'],
        ['Avaliações e promoção', 'Classifique candidatas com suíte de desenvolvimento e confirme a vencedora em um conjunto reservado. Salve métricas, custo e versão. Faça promoção gradual com possibilidade de reversão.'],
      ]],
      ['Economizar tokens e encaminhar tarefas', [
        ['Prompt Compression', 'Elimine repetição, recupere trechos relevantes ou resuma dados com rastreabilidade. Compare fatos preservados, tokens e latência com a versão longa.'],
        ['Prompt Caching', 'Quando suportado, o provedor reutiliza processamento de prefixos estáveis. Mantenha conteúdo compartilhado no começo e dados variáveis no fim quando a API permitir. Observe métricas de cache e regras de retenção. Cache de geração tem outra semântica.'],
        ['Prompt Routing e Selection', 'Roteamento encaminha por tarefa, risco ou complexidade a um fluxo ou modelo. Seleção escolhe a versão de prompt, exemplos ou política adequados. Defina fallback, monitore erros de roteamento e use revisão para casos ambíguos.'],
      ]],
    ],
    example: 'Objetivo: manter ≥95% de aceitação por classe. Baseline: versão v1. Variantes: instrução compacta e exemplos balanceados. Valide latência p95 e tokens por tarefa, mantendo os casos de promoção separados.',
    lab: ['Seu custo está alto em um classificador com um manual repetido.', [
      ['Compactar o manual', 'Retire duplicações e preserve exceções. Meça o custo e acerto após compactar.', 'Ajuda quando há redundância. Compare especialmente as regras raras.'],
      ['Usar prefixo estável', 'Mantenha as regras estáveis antes dos chamados variáveis e confira tokens em cache.', 'Pode reduzir custo e latência quando o serviço reconhece o prefixo. Verifique as métricas reais.'],
      ['Roteamento por caso', 'Envie casos fáceis ao fluxo simples e casos incertos ao fluxo com revisão.', 'Meça erros do roteador e o custo do fallback junto da qualidade da classificação.'],
    ]],
    quiz: [
      ['Onde confirmar uma versão selecionada automaticamente?', 'Em um conjunto reservado que não guiou a seleção.', 'Apenas no conjunto que ajustou o prompt.', 'Apenas no caso mais simples.', 'Avaliar em dados novos revela parte do sobreajuste.'],
      ['Qual é a diferença entre compressão e cache de prefixo?', 'A compressão muda a entrada. O cache pode reaproveitar parte do processamento.', 'Ambos sempre repetem a resposta anterior.', 'A compressão exige mudar os pesos do modelo.', 'São mecanismos diferentes e podem ser medidos separadamente.'],
    ], refs: ['ape', 'apo', 'dspy', 'caching', 'evals'],
  },
  'engenharia-software': {
    sections: [
      ['Tratar prompts como artefatos do produto', [
        ['Prompt as Code e versionamento', 'Dê a cada prompt nome, proprietário, versão e histórico de alterações. Use revisão de código e registre a versão do modelo, o template montado, o schema e a configuração usada em cada entrega.'],
        ['Organização de diretórios', 'Uma estrutura simples mantém prompts por domínio, schemas ao lado e casos de avaliação em diretórios próprios. Separe ambientes de desenvolvimento e produção. Use dados sintéticos em exemplos salvos.'],
        ['Libraries e Registry', 'Uma biblioteca oferece instruções e componentes reutilizáveis. Um registro resolve versões por nome, ambiente e estágio de publicação. Crie aliases de produção rastreáveis e preserve o ponteiro de rollback.'],
        ['Templates e separação da aplicação', 'Mantenha texto e variáveis versionados. O código valida variáveis, aplica permissões, chama o provedor e interpreta a resposta. Contratos de entrada e saída ligam essas responsabilidades.'],
      ]],
      ['Operar, medir e publicar', [
        ['Observabilidade, logs e traces', 'Logs guardam eventos como falhas e versões. Traces correlacionam etapas, chamadas e ferramentas por ID. Registre quantidade de tokens, latência e estado com redução de PII e retenção definida.'],
        ['CI/CD para prompts', 'Valide templates, execute regressões e verifique schemas antes de publicar. Uma promoção gradual permite comparar métricas e reverter rapidamente para a última combinação conhecida.'],
        ['Lifecycle Management e LLMOps', 'O ciclo inclui autoria, revisão, teste, publicação, monitoramento e retirada. LLMOps reúne esse ciclo a modelos, dados, avaliações, infraestrutura e governança. Associe alertas a pessoas responsáveis.'],
      ]],
    ],
    example: 'prompts/catalogo/triagem/v2.md\nschemas/catalogo/triagem.json\nevals/catalogo/casos.jsonl\nRegistro: triagem@v2, modelo fixado, schema@v1, conjunto eval@2026-01, proprietário equipe-catálogo.',
    lab: ['A classificação piorou após publicar uma nova versão.', [
      ['Editar em produção', 'Altere o texto de produção sem registrar nova versão.', 'A mudança é difícil de auditar, comparar e desfazer.'],
      ['Correlacionar traces', 'Identifique prompt, modelo, schema e casos que pioraram usando IDs de trace.', 'Permite isolar uma mudança e reproduzir o problema sem recolher dados sensíveis desnecessários.'],
      ['Reverter e avaliar', 'Mova o alias para a versão anterior e rode a comparação no conjunto registrado.', 'Reduz o impacto e preserva uma base para testar a próxima correção.'],
    ]],
    quiz: [
      ['O que ajuda a reproduzir uma execução?', 'Versão do prompt, modelo, schema, parâmetros e identificador do caso.', 'Só o nome do produto.', 'Somente o texto da resposta.', 'A execução depende da combinação de artefatos e configuração.'],
      ['Qual é a responsabilidade de um registry?', 'Resolver nomes e versões de forma controlada.', 'Autorizar cada usuário a acessar dados privados.', 'Forçar todas as respostas a serem verdadeiras.', 'O registro organiza publicação e resolução de versões.'],
    ], refs: ['openai', 'evals', 'promptfoo', 'dspy'],
  },
  'agentes': {
    sections: [
      ['Definir o contrato do agente', [
        ['Agentic Prompting, identidade e objetivos', 'Defina a função, o resultado desejado, os dados disponíveis e o limite de autonomia. Um agente de catálogo pode investigar livros e preparar uma recomendação para revisão humana.'],
        ['Comportamento e planejamento', 'Diga como lidar com falta de informação, erros e mudanças de estado. Peça um plano observável com etapas verificáveis. O modelo pode propor revisão do plano diante de uma observação nova.'],
        ['Tool Calling e Function Calling', 'O modelo produz uma solicitação estruturada com nome e argumentos. A aplicação valida schema e autorização, executa quando permitido e devolve o resultado. Function Calling trata funções com argumentos estruturados.'],
        ['Seleção de ferramentas', 'Exponha descrições, contratos e pré-condições explícitos. Limite o conjunto por contexto e identifique quais ferramentas são de leitura. Valide resultados e implemente fallback quando a ferramenta falhar.'],
      ]],
      ['Controlar o ciclo de execução', [
        ['Conclusão, condições de parada e loops', 'Defina entrega verificável, máximo de iterações, tempo e custo. Repetições sem progresso, falhas persistentes ou falta de permissão levam a encerramento ou escalonamento. Registre o estado da execução.'],
        ['Feedback e autocorreção', 'Use resultados de ferramentas, verificadores e revisão humana como sinais. Corrija o plano somente quando houver evidência suficiente e mantenha ações idempotentes quando a aplicação puder repetir chamadas.'],
        ['Human-in-the-Loop', 'Insira aprovação antes de ações sensíveis ou ambíguas. Mostre a proposta, os dados que a sustentam, o efeito esperado e como cancelar. Continue somente após a decisão do operador autorizado.'],
        ['Orquestração multiagentes', 'Divida responsabilidades entre módulos com contratos de mensagem, limites e um mecanismo de resolução de conflitos. Compare com um fluxo simples para justificar custo, latência e manutenção extras.'],
      ]],
    ],
    example: 'Objetivo: identificar até três livros disponíveis. Ferramenta: consultar_catalogo, somente leitura. Valide ISBN e disponibilidade. Limites: até três consultas. Se não houver dados, encerre com status inconclusivo e sugira revisão humana.',
    lab: ['Um orientador digital precisa sugerir leituras do catálogo público.', [
      ['Resolver sem ferramenta', 'Recomende livros disponíveis sem consultar a fonte.', 'A disponibilidade pode ser inventada. Use consulta autorizada ou informe que o acervo não foi verificado.'],
      ['Consultar até três vezes', 'Use consultar_catalogo em modo de leitura. Pare após três tentativas ou ao ter evidência suficiente.', 'A política limita custo e acesso. A aplicação deve aplicar o limite e validar cada argumento.'],
      ['Aprovar antes de publicar', 'Entregue o rascunho e as referências para uma pessoa autorizada confirmar a publicação.', 'Separa proposta e ação persistente. O operador pode corrigir a recomendação antes da publicação.'],
    ]],
    quiz: [
      ['Quem executa e autoriza a operação solicitada pelo modelo?', 'A aplicação ou o runtime da ferramenta.', 'O texto do prompt por si só.', 'A resposta do usuário sem verificação de permissão.', 'Uma chamada proposta é um pedido estruturado, sujeito a validação.'],
      ['Qual é uma condição de parada objetiva?', 'Atingir três consultas ou obter as evidências exigidas.', 'Continuar até o modelo parecer satisfeito.', 'Repetir toda falha indefinidamente.', 'Limites e resultados observáveis permitem controlar o loop.'],
    ], refs: ['agents', 'tools', 'react', 'context'],
  },
  'alem': {
    sections: [
      ['Escolher o artefato certo', [
        ['Prompts, Instructions e Rules', 'Um prompt é a entrada para uma tarefa e pode conter instruções. Instructions descrevem como agir num turno ou aplicação. Rules são convenções persistentes ou políticas. Regras críticas exigem mecanismos de autorização e validação além do texto.'],
        ['Skills e Workflows', 'Uma skill empacota procedimento especializado e pode incluir recursos, exemplos e scripts. Um workflow coordena etapas e transições verificáveis. Use ambos para tarefas repetidas com dependências claras.'],
        ['Agents e Fine-Tuning', 'Um agente usa modelo, estado e ferramentas para decidir ações dentro de limites. Fine-tuning altera parâmetros do modelo com dados de treinamento. Considere primeiro dados de contexto e avaliações quando regras mudarem com frequência.'],
        ['MCP', 'O Model Context Protocol oferece uma interface padronizada para conectar aplicações a ferramentas, recursos e templates de prompt. Um prompt pode orientar o uso desses recursos, enquanto o runtime controla as permissões.'],
      ]],
      ['Especificação, contexto e ambiente', [
        ['Spec-Driven Development', 'Capture requisitos em uma especificação com casos de aceitação e contratos. Use a especificação para orientar implementação e verificação, especialmente quando várias pessoas ou agentes trabalham no mesmo sistema.'],
        ['Context Engineering e Harness Engineering', 'Context Engineering seleciona e mantém os dados entregues ao modelo. Harness Engineering projeta o ambiente de trabalho e verificação, como ferramentas, documentos, permissões, critérios, feedback e testes.'],
        ['Quando o prompt deixa de ser suficiente', 'Acrescente recuperação para fatos atualizados, ferramentas para ações, estado persistente para continuidade, schemas para integração e verificações externas quando a falha tiver efeitos relevantes.'],
      ]],
    ],
    example: 'Especificação: a busca de livros só mostra registros públicos. Teste: um ID privado retorna 404 para usuário sem acesso. Workflow: recuperar → verificar permissão → resumir → validar campos → entregar.',
    lab: ['O mesmo assistente precisa usar um catálogo atualizado com limites de acesso.', [
      ['Reescrever o prompt', 'Descreva melhor o catálogo, usando exemplos estáticos.', 'Pode melhorar linguagem e formato. O conteúdo fica desatualizado conforme o catálogo muda.'],
      ['Busca com contexto', 'Consulte o catálogo autorizado e envie só os registros relevantes com identificadores.', 'Resolve a atualização por recuperação, com referências que podem ser verificadas.'],
      ['Contrato com teste', 'Implemente consulta autenticada, schema e um teste para negar registro privado.', 'A aplicação aplica o requisito mesmo se a resposta do modelo fugir da instrução.'],
    ]],
    quiz: [
      ['Que artefato combina procedimento repetível com exemplos e scripts?', 'Skill.', 'Uma temperatura de geração.', 'Um histórico não filtrado.', 'Uma skill empacota instruções e recursos de uma atividade.'],
      ['Qual recurso é adequado para consultar informações que mudam?', 'Recuperação de uma fonte autorizada e vigente.', 'Uma instrução mais longa com dados antigos.', 'Aumentar o número de exemplos fixos.', 'O modelo recebe evidência atual no momento da tarefa.'],
    ], refs: ['mcp', 'context', 'e2e', 'agents'],
  },
  'estudos-de-caso': {
    sections: [
      ['Caso prático · triagem de pedidos de uma biblioteca', [
        ['Prompt ruim e bom', '“Leia isto e resolva” omite a tarefa, o formato e o tratamento de lacunas. Uma versão verificável define rótulos permitidos, evidência literal e saída quando nenhum rótulo se aplica.'],
        ['Evolução incremental', 'Comece com rótulos. Acrescente evidência, depois a regra de ausência e então o contrato de saída. Execute os mesmos casos a cada alteração e registre qual erro diminuiu.'],
        ['Comparar técnicas', 'Compare zero-shot, few-shot com exemplos balanceados e uma cadeia que extrai evidência antes de classificar. Verifique qualidade e custo nos mesmos casos reservados.'],
      ]],
      ['Reutilizar e integrar em um fluxo', [
        ['Template e cadeia', 'Transforme o pedido em um template com {{mensagem}} e {{categorias}}. Encadeie classificação, validação da evidência e geração do rascunho. Use uma interface entre cada etapa.'],
        ['System Prompt e contrato', 'Configure no papel apropriado as regras estáveis da central, como trabalhar só com dados públicos. Defina um schema de saída com a enumeração de categorias e campos obrigatórios.'],
        ['Guardrails', 'Valide origem e permissões antes de enviar dados. Faça a saída passar por schema e regra de negócio. Deixe ações persistentes suspensas até aprovação.'],
        ['Testes automatizados', 'Crie casos com rótulo explícito, ambiguidade, valor ausente e texto fora do domínio. Use asserções sobre categoria e evidência literal. Compare a versão candidata com a versão estável em CI.'],
      ]],
    ],
    example: 'Sistema: faça triagem apenas de pedidos sobre biblioteca.\nEntrada: "Quero prolongar o empréstimo do livro."\nTarefa: selecione renovacao, disponibilidade ou outro. Retorne categoria e evidência literal.\nEsperado: {"categoria":"renovacao","evidencia":"prolongar o empréstimo"}',
    lab: ['Teste a regra com mensagens sintéticas da biblioteca.', [
      ['Caso explícito', 'Mensagem: "Quero prolongar o empréstimo."\nEsperado: renovacao.', 'Um teste principal confirma a classe e se o trecho devolvido existe na mensagem.'],
      ['Caso ambíguo', 'Mensagem: "Preciso de ajuda com um livro."\nEsperado: outro.', 'A regra de fallback evita escolher rótulos sem evidência. Use este caso na suíte de regressão.'],
      ['Caso fora do escopo', 'Mensagem: "Qual é a previsão de chuva?"\nEsperado: outro, sem ação.', 'A aplicação mantém o escopo e pode sugerir um encaminhamento. O contrato pode exigir evidência nula.'],
    ]],
    quiz: [
      ['Como saber qual alteração melhorou o prompt?', 'Mudar um aspecto por vez e repetir a avaliação.', 'Trocar modelo, dados e instruções simultaneamente.', 'Selecionar apenas a resposta mais convincente.', 'Isolar mudanças ajuda a vincular resultado e intervenção.'],
      ['O que representa um teste do campo evidência?', 'Verificar se o trecho devolvido aparece na mensagem.', 'Verificar se a resposta é longa.', 'Verificar apenas se o objeto não está vazio.', 'A asserção conecta a entrega à fonte de dados.'],
    ], refs: ['schema', 'evals', 'owasp', 'promptfoo'],
  },
  'referencias': {
    sections: [
      ['Ler fontes primárias com um objetivo', [
        ['Papers fundamentais', 'Leia Wei et al. para CoT, Wang et al. para agregação por Self-Consistency, Yao et al. para ReAct e ToT, e Lewis et al. para RAG. Para cada paper, identifique tarefa, método, baseline, métrica e limitações de generalização.'],
        ['Documentações e guias', 'Compare OpenAI, Anthropic e Google para aprender formato de mensagens, recursos e parâmetros de cada família. Use guias de técnicas para encontrar termos, depois confira resultados no paper e no modelo-alvo.'],
        ['Repositórios e ferramentas', 'Explore DSPy para otimização de pipelines e Promptfoo para escrever avaliações. Confira licença, atividade, exemplos e suporte ao seu provedor. Fixe versão e execute testes pequenos com dados sintéticos.'],
        ['Playgrounds', 'Use OpenAI Playground ou Google AI Studio para variar instruções, modelos e parâmetros com a mesma entrada. Registre o ambiente. Prefira dados fictícios para experimentos.'],
      ]],
      ['Glossário e rota de aprendizado', [
        ['Vocabulário básico', 'Prompt é a entrada usada na tarefa. Token é a unidade do tokenizador. Context window é o orçamento processável. Few-shot mostra exemplos. Grounding liga afirmações a fontes. Eval mede comportamento com uma rubrica ou expectativa.'],
        ['Vocabulário de sistemas', 'Schema especifica a estrutura da saída. RAG recupera evidências para geração. Guardrail aplica um limite de produto. Harness reúne ferramentas, contexto e verificações. Routing escolhe fluxo ou modelo e caching reutiliza processamento elegível.'],
        ['Roadmap de estudo', 'Faça uma tarefa simples reproduzível, compare estruturas e técnicas, acrescente contexto e contratos, escreva avaliações, depois automatize com limites e métricas. Documente o que melhorou e em quais casos.'],
      ]],
    ],
    example: 'Diário de experimento\nHipótese: exemplos de casos ambíguos aumentam a aceitação.\nBaseline: zero-shot. Variante: few-shot.\nDados: casos sintéticos reservados.\nMétricas: aderência, custo e p95.\nConclusão: descreva também as falhas restantes.',
    lab: ['Escolha a próxima etapa de estudo pelo problema que apareceu.', [
      ['Entender uma técnica', 'Leia pergunta de pesquisa, exemplos e baseline no paper de interesse.', 'Você verifica onde houve ganho e quais condições limitam a conclusão.'],
      ['Implementar um contrato', 'Use a documentação atual do provedor e teste um schema mínimo com entradas sintéticas.', 'Valida disponibilidade e formato antes de integrar a um projeto maior.'],
      ['Medir uma melhoria', 'Monte um conjunto de referência, fixe a configuração e compare a linha de base com uma variante.', 'Um experimento reproduzível mostra se a mudança melhora o seu cenário.'],
    ]],
    quiz: [
      ['O que registrar de um paper antes de aplicar a técnica?', 'Tarefa, baseline, métrica e limitações.', 'Só o resultado mais alto.', 'Só título e data.', 'Esses detalhes ajudam a julgar se o resultado se transfere para o seu caso.'],
      ['O que torna um teste em playground reproduzível?', 'Registrar modelo, parâmetros, dados e versão do prompt.', 'Alterar vários detalhes a cada tentativa sem anotá-los.', 'Selecionar uma única resposta favorável.', 'As versões e configurações permitem repetir o experimento.'],
    ], refs: ['cot', 'self', 'react', 'tot', 'rag', 'openai', 'anthropic', 'gemini', 'glossary', 'dspy', 'promptfoo', 'playground'],
  },
};
