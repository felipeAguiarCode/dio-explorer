/* Leituras ampliadas da carreira de Cibersegurança. Cenários e diagramas autorais. */
(function(){
  'use strict';
  const references={
  "owasp": [
    "OWASP Top 10 · edição 2025",
    "https://top10.owasp.org/2025/"
  ],
  "asvs": [
    "OWASP Application Security Verification Standard",
    "https://owasp.org/www-project-application-security-verification-standard/"
  ],
  "auth": [
    "OWASP · Authorization Cheat Sheet",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  "secrets": [
    "GitHub · remover dados sensíveis de um repositório",
    "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository"
  ],
  "secretScan": [
    "GitHub · secret scanning",
    "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning"
  ],
  "incident": [
    "NIST SP 800-61 Rev. 3 · resposta a incidentes",
    "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  "identity": [
    "NIST SP 800-63B-4 · autenticação e autenticadores",
    "https://pages.nist.gov/800-63-4/sp800-63b.html"
  ],
  "webauthn": [
    "W3C · Web Authentication",
    "https://www.w3.org/TR/webauthn-3/"
  ],
  "certbr": [
    "CERT.br · fascículos da Cartilha de Segurança",
    "https://cartilha.cert.br/fasciculos/"
  ],
  "llm": [
    "OWASP · prevenção de prompt injection",
    "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html"
  ],
  "git": [
    "Pro Git · registrar alterações",
    "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
  ],
  "gitignore": [
    "Git · gitignore",
    "https://git-scm.com/docs/gitignore"
  ],
  "gitrestore": [
    "Git · restore",
    "https://git-scm.com/docs/git-restore"
  ],
  "gitrevert": [
    "Git · revert",
    "https://git-scm.com/docs/git-revert"
  ],
  "bash": [
    "GNU Bash · manual",
    "https://www.gnu.org/software/bash/manual/bash.html"
  ],
  "coreutils": [
    "GNU Coreutils · manual",
    "https://www.gnu.org/software/coreutils/manual/coreutils.html"
  ],
  "python": [
    "Python · estruturas de dados",
    "https://docs.python.org/3/tutorial/datastructures.html"
  ],
  "pyfiles": [
    "Python · entrada e saída",
    "https://docs.python.org/3/tutorial/inputoutput.html"
  ],
  "pyvenv": [
    "Python · ambientes virtuais e pacotes",
    "https://docs.python.org/3/tutorial/venv.html"
  ],
  "pywindows": [
    "Python · instalação e uso no Windows",
    "https://docs.python.org/3/using/windows.html"
  ],
  "pydownload": [
    "Python · downloads oficiais",
    "https://www.python.org/downloads/"
  ],
  "pylogging": [
    "Python · logging",
    "https://docs.python.org/3/library/logging.html"
  ],
  "pg": [
    "PostgreSQL · tutorial de SQL",
    "https://www.postgresql.org/docs/current/tutorial-sql.html"
  ],
  "pgclient": [
    "PostgreSQL · cliente psql",
    "https://www.postgresql.org/docs/current/app-psql.html"
  ],
  "pgauth": [
    "PostgreSQL · autenticação em pg_hba.conf",
    "https://www.postgresql.org/docs/current/auth-pg-hba-conf.html"
  ],
  "pgroles": [
    "PostgreSQL · usuários e roles",
    "https://www.postgresql.org/docs/current/user-manag.html"
  ],
  "pgdownload": [
    "PostgreSQL · downloads",
    "https://www.postgresql.org/download/"
  ],
  "pgbackup": [
    "PostgreSQL · backup e restauração",
    "https://www.postgresql.org/docs/current/backup.html"
  ],
  "injection": [
    "OWASP · SQL Injection Prevention",
    "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
  ],
  "docker": [
    "Docker Engine · instalação",
    "https://docs.docker.com/engine/install/"
  ],
  "dockerDesktop": [
    "Docker Desktop · documentação",
    "https://docs.docker.com/desktop/"
  ],
  "dockerSecurity": [
    "Docker Engine · segurança",
    "https://docs.docker.com/engine/security/"
  ],
  "compose": [
    "Docker Compose · documentação",
    "https://docs.docker.com/compose/"
  ],
  "dockerVolumes": [
    "Docker · volumes",
    "https://docs.docker.com/engine/storage/volumes/"
  ],
  "dockerPorts": [
    "Docker · publicação de portas",
    "https://docs.docker.com/engine/network/port-publishing/"
  ],
  "http": [
    "RFC 9110 · semântica HTTP",
    "https://www.rfc-editor.org/rfc/rfc9110"
  ],
  "tls": [
    "RFC 8446 · TLS 1.3",
    "https://www.rfc-editor.org/rfc/rfc8446"
  ],
  "tcp": [
    "RFC 9293 · TCP",
    "https://www.rfc-editor.org/rfc/rfc9293"
  ],
  "dns": [
    "RFC 1034 · DNS",
    "https://www.rfc-editor.org/rfc/rfc1034"
  ],
  "ws": [
    "RFC 6455 · WebSocket",
    "https://www.rfc-editor.org/rfc/rfc6455"
  ],
  "sse": [
    "HTML Standard · Server-Sent Events",
    "https://html.spec.whatwg.org/multipage/server-sent-events.html"
  ],
  "cloud": [
    "AWS · modelo de responsabilidade compartilhada",
    "https://aws.amazon.com/compliance/shared-responsibility-model/"
  ],
  "azure": [
    "Microsoft Azure · responsabilidade compartilhada",
    "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
  ],
  "os": [
    "Operating Systems · Three Easy Pieces",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  ],
  "slo": [
    "Google SRE Workbook · implementar SLOs",
    "https://sre.google/workbook/implementing-slos/"
  ],
  "monitoring": [
    "Google SRE · monitorar sistemas distribuídos",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ],
  "alerts": [
    "Google SRE Workbook · alertar sobre SLOs",
    "https://sre.google/workbook/alerting-on-slos/"
  ],
  "dr": [
    "AWS Well-Architected · recuperação de desastres",
    "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html"
  ],
  "oauth": [
    "RFC 9700 · segurança de OAuth 2.0",
    "https://www.rfc-editor.org/rfc/rfc9700"
  ],
  "jwt": [
    "RFC 8725 · boas práticas para JWT",
    "https://www.rfc-editor.org/rfc/rfc8725"
  ],
  "oidc": [
    "OpenID Connect Core",
    "https://openid.net/specs/openid-connect-core-1_0.html"
  ],
  "threat": [
    "OWASP · Threat Modeling",
    "https://owasp.org/www-community/Threat_Modeling"
  ],
  "zero": [
    "NIST SP 800-207 · Zero Trust Architecture",
    "https://csrc.nist.gov/pubs/sp/800/207/final"
  ],
  "otel": [
    "OpenTelemetry · sinais de telemetria",
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "trace": [
    "W3C · Trace Context",
    "https://www.w3.org/TR/trace-context/"
  ]
};
  const articles={};
  function add(records){
    records.forEach(record=>{
      record.refs=record.refs.map(key=>references[key]);
      articles[record.id]=record;
    });
  }
  add([
  {
    "id": 301,
    "slug": "prompts-seguranca",
    "title": "3 prompts para revisar a segurança da sua aplicação",
    "min": 15,
    "lead": "Uma aplicação pode funcionar perfeitamente e ainda expor uma credencial, aceitar uma operação sem autorização ou registrar dados pessoais em logs. Um assistente ajuda a encontrar pistas no código. A qualidade da revisão depende do escopo, das evidências e da verificação de cada hipótese.",
    "goal": "Montar três revisões orientadas a evidências, transformar achados em testes e distinguir suspeita, vulnerabilidade confirmada e sinal de incidente.",
    "sections": [
      {
        "title": "Comece pela pergunta que o código pode responder",
        "text": "Imagine uma pequena API de pedidos. Ela tem autenticação, banco e integração com pagamentos. Perguntar apenas se a API é segura produz uma resposta vaga porque o assistente não conhece os controles do ambiente, os acessos anteriores ou a configuração real das credenciais. A pergunta útil delimita uma operação e pede um caminho verificável entre entrada, decisão e efeito.\n\nSepare revisão preventiva de investigação de incidente. Ler o repositório pode revelar uma senha embutida, mas não demonstra se alguém a utilizou. Essa segunda pergunta exige registros do provedor, intervalo de exposição, permissões e análise humana. Uma conclusão sem evidência deve permanecer uma hipótese aberta."
      },
      {
        "title": "Prompt 1 · siga o caminho dos segredos",
        "text": "Peça a inspeção de configurações, workflows, exemplos, testes e código que lê variáveis de ambiente. Solicite referências de arquivo e linha, tipo de informação e motivo da suspeita. O relatório deve mascarar qualquer valor encontrado. Uma sequência parecida com token pode ser uma fixture fictícia, e essa diferença precisa ser confirmada.\n\nA revisão também deve perguntar como o segredo chega à aplicação. Uma variável de ambiente evita escrevê-lo no código, mas ainda pode aparecer em um dump ou log. Restrinja a leitura ao projeto e forneça somente material autorizado. Antes de compartilhar saídas, remova dados pessoais, valores reais e detalhes internos desnecessários.",
        "code": "Revise apenas os arquivos fornecidos e não execute comandos.\nProcure credenciais embutidas e caminhos de exposição em logs ou CI.\nPara cada achado, informe arquivo, linha, evidência mascarada,\nimpacto possível e uma forma segura de confirmar ou descartar.\nNão reproduza valores de segredos. Diferencie exemplos de dados reais.\nSe faltar contexto, descreva a pergunta que permanece em aberto."
      },
      {
        "title": "Prompt 2 · teste a autorização além do login",
        "text": "Um token válido responde quem faz a chamada. Ele não resolve se essa identidade pode ler o pedido solicitado. No cenário didático, Alice conhece o identificador de um pedido de Bruno. A revisão deve acompanhar a consulta e verificar se o servidor restringe o resultado ao proprietário ou ao tenant correto.\n\nPeça casos de teste com dois usuários fictícios e recursos separados. O teste positivo confirma uma operação permitida, e o negativo confirma uma operação proibida. Verifique também endpoints administrativos e processamento assíncrono. Esconder um botão na interface não substitui a decisão do servidor, e a ausência de um middleware isolado não prova uma falha se o controle ocorre em outra camada.",
        "code": "Acompanhe a autorização na leitura e alteração de pedidos.\nUse Alice e Bruno como identidades fictícias de tenants diferentes.\nMostre onde a identidade e o recurso são vinculados no servidor.\nProponha testes positivos e negativos, sem chamar serviços reais.\nNão conclua que um controle inexiste antes de verificar camadas relacionadas."
      },
      {
        "title": "Prompt 3 · revise entradas, dependências e tratamento de erros",
        "text": "Entradas chegam pelo corpo HTTP, cabeçalhos, arquivos, mensagens e respostas de outros serviços. Defina para cada uma tamanho, formato e destino. O assistente pode seguir esses valores até consultas, templates e comandos, mas a confirmação depende da biblioteca e de como ela trata dados. Uma query parametrizada tem comportamento diferente de uma string SQL concatenada.\n\nInclua o caminho de falha. Uma exceção pode expor uma stack trace ou deixar um pagamento sem estado reconciliável. Peça também uma leitura do manifesto de dependências e do lockfile. Uma versão suspeita requer consulta à fonte do aviso e confirmação de que o caminho afetado é alcançável.",
        "code": "Revise entradas externas, dependências e caminhos de exceção.\nPara cada risco, trace origem, transformação e operação sensível.\nInforme premissas, controle já presente e teste local de regressão.\nNão gere payloads contra serviços externos nem atualize pacotes sozinho.\nPriorize por impacto, exposição e evidência, sem inventar um score."
      },
      {
        "title": "Do relatório à correção que você consegue verificar",
        "text": "Organize um achado por comportamento observado, condição de exploração, impacto e correção proposta. Considere uma credencial exposta com permissão de escrita e um log que contém um e-mail. Ambos merecem atenção, mas exigem contenção e tratamento diferentes. A prioridade deve considerar o contexto, a sensibilidade e a facilidade de atingir o caminho.\n\nReproduza em um ambiente local com dados fictícios. Adicione o teste que falhava, aplique a correção e execute novamente os casos permitidos e proibidos. Não aceite uma mudança somente porque o assistente a explica com confiança. Revise efeitos colaterais como compatibilidade, mensagens de erro, permissões e comportamento de retries."
      },
      {
        "title": "Monte uma rotina curta e repetível",
        "text": "Faça a primeira revisão em uma funcionalidade pequena. Registre o commit analisado, os arquivos incluídos, o modelo utilizado e as dúvidas que ficaram fora do escopo. Na próxima alteração, repita a mesma investigação e compare achados confirmados. Esse histórico ajuda a perceber regressões sem tratar cada resposta do assistente como um novo diagnóstico definitivo.\n\nAntes de concluir, confirme que nenhuma saída contém um segredo, que cada risco relevante tem um responsável e que as correções possuem evidência de teste. Quando houver suspeita de comprometimento, acione o processo de resposta a incidentes. Um relatório limpo de revisão de código não comprova a ausência de acesso indevido ao ambiente."
      }
    ],
    "takeaways": [
      "Peça evidências e declare o escopo da revisão.",
      "Confirme autorização com identidades e recursos diferentes.",
      "Transforme hipóteses em testes e mantenha as dúvidas registradas."
    ],
    "refs": [
      "asvs",
      "secretScan",
      "auth"
    ],
    "flow": {
      "title": "Da pergunta ampla ao achado verificável",
      "shape": "flow",
      "labels": [
        [
          "Escopo",
          "document"
        ],
        [
          "Hipótese",
          "search"
        ],
        [
          "Teste local",
          "tool"
        ],
        [
          "Evidência",
          "check"
        ]
      ],
      "links": [
        "delimitar",
        "reproduzir",
        "confirmar"
      ],
      "steps": [
        [
          "Delimite",
          "Selecione a operação de pedidos e somente os arquivos autorizados."
        ],
        [
          "Investigue",
          "O assistente aponta uma possível consulta sem filtro de proprietário e descreve a incerteza."
        ],
        [
          "Verifique",
          "Um teste local com Alice e Bruno mostra se o acesso cruzado realmente acontece."
        ],
        [
          "Registre",
          "A correção e o teste de regressão ficam ligados ao achado e ao commit revisado."
        ]
      ]
    },
    "sketch": [
      [
        "Entrada do usuário",
        "Verificação de acesso",
        "Consulta restrita"
      ],
      [
        "Hipótese do assistente",
        "Teste com dois usuários",
        "Resultado documentado"
      ],
      "O primeiro fluxo mostra a operação. O segundo mostra como verificar a hipótese sobre ela, sem confundir uma sugestão com evidência."
    ],
    "challenge": [
      "O assistente não encontrou segredos nos arquivos. O que você pode concluir?",
      [
        "A aplicação nunca foi comprometida",
        "Essa conclusão ultrapassa a evidência. Histórico, logs e configuração do ambiente ainda podem conter exposições."
      ],
      [
        "Nada foi confirmado no escopo revisado",
        "Correto. Registre o escopo e as limitações, e verifique outras fontes se houver sinais de incidente."
      ]
    ]
  },
  {
    "id": 306,
    "slug": "chave-vazada",
    "min": 15,
    "lead": "Uma credencial apareceu em um commit público. Apagar a linha parece urgente, mas o acesso continua válido enquanto o provedor aceitar a chave. A resposta precisa reduzir o impacto, preservar evidências e recuperar o serviço com uma credencial diferente.",
    "goal": "Construir uma sequência de contenção, investigação, recuperação e prevenção para uma credencial fictícia exposta.",
    "sections": [
      {
        "title": "Entenda o que a chave permite antes de agir no escuro",
        "text": "Identifique o provedor, a conta, o ambiente e as permissões da credencial. Uma chave de testes com acesso a dados fictícios tem consequências diferentes de uma chave de produção que permite criar recursos ou ler dados pessoais. Considere o primeiro momento em que ela ficou acessível, inclusive em logs de CI, artefatos, forks e mensagens.\n\nTrate a chave exposta como comprometida. Não teste o valor em sites de terceiros e não cole o segredo em um chamado. Registre um identificador mascarado, o repositório, o commit e horários com fuso. Esses dados permitem coordenar a resposta sem multiplicar a exposição."
      },
      {
        "title": "Contenha o acesso e planeje a substituição",
        "text": "Revogue ou desabilite a credencial no provedor seguindo o procedimento da equipe. Se uma interrupção operacional exigir rotação coordenada, estabeleça uma janela curta e explícita, instale a nova credencial no canal de segredos aprovado e invalide a antiga. A escolha deve considerar a gravidade e a capacidade do serviço de trocar chaves sem perder disponibilidade.\n\nVerifique todos os consumidores, incluindo jobs, ambientes de staging e integrações esquecidas. Não basta atualizar o arquivo local. Confirme que a chave antiga deixou de funcionar e que a nova recebeu apenas as permissões necessárias. Alguns provedores propagam revogações com atraso, por isso essa confirmação exige observação."
      },
      {
        "title": "Preserve evidências e investigue o período de exposição",
        "text": "Antes de alterar muitos sistemas, preserve registros relevantes em um local protegido. Compare chamadas, endereços de origem, ações administrativas, alterações de políticas e criação de novas credenciais. Um agente malicioso pode manter acesso por outro caminho mesmo depois da revogação inicial.\n\nA ausência de um evento suspeito no log disponível não garante que nada aconteceu. Pode haver retenção insuficiente ou operações sem auditoria. Registre esses limites, envolva os responsáveis pelos dados e siga o processo de incidente da organização. Decisões de comunicação e obrigações aplicáveis dependem do caso e das pessoas responsáveis por essa avaliação."
      },
      {
        "title": "Limpe o repositório sem confundir limpeza com contenção",
        "text": "Remova a credencial da versão atual e substitua o valor por uma referência de configuração. Um arquivo `.env.example` deve conter nomes e valores fictícios. O `.gitignore` evita novos arquivos não rastreados, mas não remove um arquivo já versionado nem apaga commits anteriores.\n\nA reescrita de histórico pode ser necessária para reduzir exposição residual, mas muda identificadores de commits e exige coordenação com clones, branches e colaboradores. Siga o procedimento oficial do provedor Git e avalie caches e forks. A credencial precisa estar inválida antes dessa limpeza, pois cópias fora do seu controle podem continuar existindo.",
        "code": "git status --short\ngit ls-files .env\ngit diff --stat\n# Se .env estiver rastreado, revisar antes de retirar somente do índice\ngit rm --cached -- .env\n# Adicione .env ao .gitignore e revise o diff sem publicar seu conteúdo"
      },
      {
        "title": "Recupere o serviço e confirme que a correção dura",
        "text": "Depois da substituição, execute uma operação de saúde com a nova identidade e acompanhe erros de autenticação, filas e integrações. Evite imprimir o segredo para verificar se foi carregado. Prefira um indicador de configuração presente e um identificador não sensível da credencial quando o provedor o oferecer.\n\nRevise permissões temporárias concedidas durante a emergência. Remova acessos extras, revise sessões e confirme os destinos de logs e backups. Uma recuperação completa inclui o retorno controlado do serviço e a redução do acesso concedido para resolver o incidente, não apenas uma resposta HTTP bem-sucedida."
      },
      {
        "title": "Transforme o incidente em uma melhoria concreta",
        "text": "Registre uma linha do tempo com descoberta, exposição estimada, contenção, validação e recuperação. Descreva o mecanismo que permitiu o vazamento, como exemplo real em documentação ou variável impressa pelo pipeline. Uma análise útil explica condições do sistema e define ações verificáveis, sem depender de culpar a última pessoa que alterou o arquivo.\n\nAdote secret scanning e proteção de push quando disponíveis, mas mantenha uma estratégia de rotação e permissões mínimas. Use identidades de curta duração quando a plataforma suportar. Teste o procedimento com uma credencial fictícia para descobrir quais contatos, acessos e evidências faltariam durante uma ocorrência real."
      }
    ],
    "takeaways": [
      "Invalidar a credencial corta o acesso que o valor exposto concedia.",
      "Histórico limpo não elimina cópias externas.",
      "Recuperação exige validação, investigação e revisão de permissões."
    ],
    "refs": [
      "secrets",
      "secretScan",
      "incident"
    ],
    "flow": {
      "title": "Uma exposição, quatro frentes de resposta",
      "shape": "loop",
      "labels": [
        [
          "Descoberta",
          "search"
        ],
        [
          "Contenção",
          "shield"
        ],
        [
          "Investigação",
          "document"
        ],
        [
          "Recuperação",
          "check"
        ]
      ],
      "links": [
        "identificar",
        "revogar",
        "verificar",
        "prevenir"
      ],
      "steps": [
        [
          "Identifique",
          "Registre o identificador mascarado, o ambiente e o intervalo provável de exposição."
        ],
        [
          "Revogue",
          "Interrompa o uso da chave antiga e substitua consumidores por uma identidade com escopo menor."
        ],
        [
          "Investigue",
          "Compare eventos de auditoria e preserve o que permita reconstruir as ações realizadas."
        ],
        [
          "Valide",
          "Teste o serviço, remova acessos temporários e acompanhe sinais de persistência."
        ]
      ]
    },
    "sketch": [
      [
        "Chave exposta",
        "Acesso ainda válido",
        "Impacto possível"
      ],
      [
        "Revogação confirmada",
        "Nova identidade",
        "Validação do serviço"
      ],
      "Excluir uma linha não muda a validade da chave. A revogação acontece no provedor, e a recuperação usa uma credencial diferente."
    ],
    "challenge": [
      "A chave sumiu do último commit, mas continua ativa no provedor. Qual a próxima prioridade?",
      [
        "Revogar e coordenar a substituição",
        "Correto. Cópias do segredo ainda podem conceder acesso enquanto ele for aceito."
      ],
      [
        "Apenas tornar o repositório privado",
        "Isso reduz a visibilidade futura, mas não invalida cópias já obtidas. A contenção continua pendente."
      ]
    ]
  },
  {
    "id": 307,
    "slug": "owasp-top-10",
    "title": "OWASP Top 10 2025 explicado com exemplos de aplicações",
    "min": 17,
    "lead": "Um checkout recebe dados, consulta estoque, valida permissões e chama um pagamento. Cada fronteira cria oportunidades de falha. O OWASP Top 10 oferece um vocabulário para discutir riscos recorrentes e orientar revisões, enquanto requisitos e testes detalhados exigem contexto adicional.",
    "goal": "Reconhecer as dez categorias da edição 2025, seguir um fluxo de aplicação e escolher controles e testes adequados.",
    "sections": [
      {
        "title": "Use o Top 10 como mapa de riscos",
        "text": "O OWASP publica um documento de conscientização sobre riscos de aplicações web. A edição importa porque nomes, agrupamentos e prioridades evoluem. Aqui usamos a edição 2025, com os identificadores oficiais apresentados na tabela. Ao ler um relatório antigo, registre a edição antes de comparar categorias.\n\nUm risco nasce da combinação entre uma fraqueza, um caminho alcançável e um impacto. No checkout fictício, aceitar o identificador de qualquer pedido pode expor compras de outro usuário. A discussão deve alcançar o controle concreto e o teste correspondente. Estar fora da lista não torna um problema irrelevante, e marcar dez caixas não certifica uma aplicação."
      },
      {
        "title": "As dez categorias, com uma pergunta para investigar",
        "text": "Leia cada categoria como uma lente. Uma mesma falha pode envolver configuração, desenho e controle de acesso, por isso classificar não deve atrasar a correção. A pergunta da última coluna ajuda a transformar o nome em uma investigação sobre o sistema que você mantém.\n\nUse as perguntas no contexto do fluxo de pedido. Examine tanto a chamada esperada quanto uma condição de falha. Um pagamento repetido, uma dependência indisponível ou uma resposta malformada podem revelar comportamentos que não aparecem no caminho feliz. Documente os controles que já existem antes de propor uma nova camada.",
        "rows": [
          [
            "Edição 2025",
            "Categoria oficial",
            "Pergunta prática"
          ],
          [
            "A01",
            "Broken Access Control",
            "A identidade pode acessar este recurso e tenant?"
          ],
          [
            "A02",
            "Security Misconfiguration",
            "Debug, permissões e serviços expostos estão adequados?"
          ],
          [
            "A03",
            "Software Supply Chain Failures",
            "De onde vieram código, dependências e artefatos?"
          ],
          [
            "A04",
            "Cryptographic Failures",
            "Como dados e chaves são protegidos no seu ciclo de vida?"
          ],
          [
            "A05",
            "Injection",
            "Dados externos conseguem virar instruções?"
          ],
          [
            "A06",
            "Insecure Design",
            "O fluxo preserva as regras de negócio sob abuso?"
          ],
          [
            "A07",
            "Authentication Failures",
            "Login, sessão e recuperação verificam a identidade?"
          ],
          [
            "A08",
            "Software or Data Integrity Failures",
            "Como mudanças e dados críticos têm sua integridade verificada?"
          ],
          [
            "A09",
            "Security Logging and Alerting Failures",
            "A equipe consegue detectar e investigar uma ocorrência?"
          ],
          [
            "A10",
            "Mishandling of Exceptional Conditions",
            "O que ocorre diante de erro, limite ou estado inesperado?"
          ]
        ]
      },
      {
        "title": "Controle de acesso e autenticação têm responsabilidades diferentes",
        "text": "Autenticação estabelece uma identidade com determinado nível de confiança. Autorização decide quais operações essa identidade pode executar. No exemplo, um login válido de Alice não permite consultar o pedido de Bruno. Vincule identidade, tenant, recurso e ação no servidor, inclusive em operações administrativas e jobs.\n\nTeste negação por padrão, expiração e revogação de sessão. Na recuperação de conta, uma verificação fraca pode contornar um login bem protegido. No controle de acesso, valide leitura e escrita separadamente. O código 404 pode ser uma escolha para reduzir enumeração, mas a decisão de acesso precisa ocorrer antes de qualquer retorno de dados."
      },
      {
        "title": "Proteja os caminhos por onde dados viram ações",
        "text": "Na injeção, uma entrada não confiável atravessa uma fronteira e passa a ser interpretada como instrução. SQL parametrizado separa valores da estrutura da consulta. Campos que representam nomes de colunas, ordenações ou destinos exigem validação específica, porque parâmetros de valores não substituem qualquer parte da sintaxe.\n\nDesenho inseguro aparece quando o fluxo permite um resultado proibido mesmo com código sem erros evidentes. Um cupom utilizado simultaneamente pode ultrapassar seu limite se a verificação e o consumo não forem coordenados. Faça uma revisão de invariantes e concorrência. Para criptografia, defina finalidade, gestão de chaves e acesso aos dados em cada etapa, evitando mecanismos caseiros."
      },
      {
        "title": "A aplicação também depende de quem a constrói e opera",
        "text": "Uma biblioteca, uma imagem de container e um workflow de build fazem parte da confiança que você deposita na entrega. Mantenha inventário, fixe versões conforme a estratégia do projeto, revise origem e acompanhe avisos de segurança. Uma dependência vulnerável exige avaliar versão e caminho afetado, além da possibilidade de atualização e mitigação.\n\nConfiguração incorreta inclui debug público, permissões amplas e serviços sem necessidade de exposição. Falhas de integridade envolvem confiar em dados ou artefatos sem verificação adequada. Diferencie esses mecanismos na investigação. A correção pode envolver pipeline, permissões, validação de origem e processo de revisão, não apenas o código da rota."
      },
      {
        "title": "Conecte falhas, detecção e tratamento de exceções",
        "text": "Suponha que o provedor de pagamento responda com timeout. A aplicação sabe se a cobrança aconteceu? Sem idempotência, reconciliação e estado explícito, uma repetição pode cobrar de novo. O tratamento de exceções deve preservar invariantes, limitar recursos e retornar mensagens úteis sem expor detalhes sensíveis.\n\nRegistre eventos relevantes com identificador de correlação e contexto suficiente, sem senhas ou tokens. Defina quem observa um alerta e qual evidência justifica agir. Para aprofundar verificação, use o ASVS como referência de requisitos e adapte ao risco do produto. Termine a revisão com testes positivos, negativos, concorrentes e de falha para os fluxos críticos."
      }
    ],
    "takeaways": [
      "Registre a edição ao citar uma categoria do Top 10.",
      "Uma categoria precisa se conectar a um controle e a uma evidência.",
      "Revise código, configuração, dependências e operação no mesmo fluxo."
    ],
    "refs": [
      "owasp",
      "asvs",
      "auth",
      "injection"
    ],
    "flow": {
      "title": "Uma compra atravessa várias fronteiras de confiança",
      "shape": "flow",
      "labels": [
        [
          "Cliente",
          "user"
        ],
        [
          "API",
          "server"
        ],
        [
          "Pedido",
          "database"
        ],
        [
          "Pagamento",
          "tool"
        ]
      ],
      "links": [
        "identidade",
        "autorização",
        "efeito externo"
      ],
      "steps": [
        [
          "Identifique",
          "A sessão informa quem solicita a operação, mas ainda não autoriza o acesso ao pedido."
        ],
        [
          "Autorize",
          "A API verifica o vínculo entre identidade, recurso, tenant e ação."
        ],
        [
          "Preserve",
          "A atualização do pedido deve manter invariantes mesmo com concorrência ou entradas inválidas."
        ],
        [
          "Reconcilie",
          "Um timeout do pagamento exige verificar o estado sem repetir o efeito financeiro indevidamente."
        ]
      ]
    },
    "sketch": [
      [
        "Entrada externa",
        "Validação e autorização",
        "Operação permitida"
      ],
      [
        "Erro ou timeout",
        "Estado explícito",
        "Reconciliação e alerta"
      ],
      "Os controles precisam cobrir o caminho esperado e o caminho de falha. Cada seta é um ponto onde confiança, formato ou responsabilidade mudam."
    ],
    "challenge": [
      "Uma usuária autenticada lê um pedido de outra empresa ao trocar o ID. Qual controle investigar primeiro?",
      [
        "Autorização do recurso e isolamento do tenant",
        "Correto. A autenticação funcionou, mas o vínculo entre identidade e recurso precisa ser imposto no servidor."
      ],
      [
        "Somente a força da senha",
        "Uma senha melhor não corrige o acesso indevido a recursos de outros tenants."
      ]
    ]
  }
]);
  add([
  {
    "id": 308,
    "slug": "phishing",
    "min": 14,
    "lead": "A mensagem parece vir do suporte, conhece seu nome e pede uma ação urgente. O golpe tenta transferir sua confiança em uma organização para um canal controlado por outra pessoa. Reconhecer phishing exige observar o pedido, o destino e a forma de confirmar a informação.",
    "goal": "Analisar uma mensagem suspeita, validar o canal por um caminho independente e escolher a resposta após uma possível exposição.",
    "sections": [
      {
        "title": "O golpe começa com uma história convincente",
        "text": "Phishing é uma tentativa de induzir alguém a revelar informações ou realizar uma ação por meio de uma comunicação enganosa. Pode chegar por e-mail, mensagem, chamada, QR code ou anúncio. O conteúdo costuma ligar uma justificativa plausível a um pedido, como regularizar uma conta, receber um benefício ou aprovar um acesso.\n\nPense em uma mensagem sobre o bloqueio do seu ambiente de desenvolvimento. Ela usa o nome da empresa e menciona uma ferramenta real. Esses detalhes aumentam a credibilidade, mas podem vir de informações públicas. Analise o que a mensagem pede e quem recebe o resultado dessa ação. Familiaridade com a história não confirma a identidade do remetente."
      },
      {
        "title": "Separe nome exibido, endereço e destino",
        "text": "O nome que aparece no remetente é um rótulo. Examine o endereço real e eventuais diferenças entre remetente e resposta. Em links, o texto visível também pode divergir do destino. No celular, alguns aplicativos permitem visualizar o endereço por pressão prolongada, mas evite gestos que abram ou pré-carreguem o conteúdo.\n\nEm um endereço como `https://conta.exemplo.test.suporte.invalid/entrar`, a palavra conhecida faz parte de um nome maior e não comprova que o serviço pertence à organização esperada. Use o domínio oficial conhecido por uma fonte anterior e confiável. O cadeado de HTTPS indica proteção da conexão com aquele destino, inclusive quando o destino é fraudulento."
      },
      {
        "title": "Observe pedidos que atravessam uma fronteira de confiança",
        "text": "Urgência, ameaça e recompensa reduzem o tempo para conferir informações. Um pedido para revelar um código de autenticação, aprovar uma notificação ou mudar um pagamento merece verificação independente. Um QR code também pode levar a um site de login falso, e um anexo pode pedir a ativação de recursos ou a instalação de uma ferramenta.\n\nNão dependa de erros de português. Mensagens bem escritas, voz sintetizada e conversas contextuais podem parecer naturais. Em uma conversa corporativa comprometida, até o histórico pode ser real. A confirmação deve usar um contato ou canal conhecido, não o telefone, o link ou a instrução fornecidos pela própria mensagem suspeita."
      },
      {
        "title": "Use uma pausa com três verificações",
        "text": "Primeiro, pergunte se você esperava aquela ação. Depois, confira se o destino corresponde ao serviço que você usa. Por último, confirme o pedido entrando no aplicativo por um atalho conhecido ou falando com a pessoa por um contato já cadastrado. Esse processo reduz a dependência da aparência da mensagem.\n\nSe houver uma cobrança, compare dados do pedido e do beneficiário com registros legítimos. Em contexto profissional, siga o canal de reporte da equipe. Preserve a mensagem e os metadados quando o procedimento permitir. Encaminhar a mensagem para vários colegas ou abrir o anexo para conferir pode ampliar a exposição.",
        "rows": [
          [
            "Sinal",
            "Como interpretar",
            "Ação útil"
          ],
          [
            "Urgência incomum",
            "Pressão para reduzir a verificação",
            "Confirmar por canal independente"
          ],
          [
            "Pedido de código ou aprovação",
            "Tentativa de concluir autenticação",
            "Não fornecer e revisar sessões"
          ],
          [
            "Link com domínio parecido",
            "Possível troca de destino",
            "Abrir o serviço pelo endereço conhecido"
          ],
          [
            "Pessoa conhecida com pedido atípico",
            "Conta ou conversa pode estar comprometida",
            "Confirmar com contato já cadastrado"
          ]
        ]
      },
      {
        "title": "Você clicou ou informou dados. E agora?",
        "text": "A resposta depende do que aconteceu. Abrir um endereço, baixar um arquivo, executar um programa e fornecer uma senha são exposições diferentes. Registre horário, dispositivo e ações realizadas. Se você informou credenciais, use um dispositivo confiável para alterar o segredo, revisar sessões e mecanismos de recuperação e contatar o suporte legítimo.\n\nSe executou um arquivo em um equipamento de trabalho, acione a equipe responsável e siga o procedimento de isolamento e preservação. Evite apagar evidências ou improvisar ferramentas de limpeza antes da orientação. Se houve uma transferência financeira, fale imediatamente com a instituição por um canal oficial e mantenha os comprovantes disponíveis."
      },
      {
        "title": "Crie defesas que ajudem quando a atenção falhar",
        "text": "Um gerenciador de senhas vinculado ao endereço pode evitar preencher credenciais em um domínio diferente. Autenticadores resistentes a phishing, quando suportados e corretamente implementados, dificultam o uso de uma página falsa para autenticar no serviço legítimo. Isso não elimina golpes que induzem uma pessoa já autenticada a aprovar uma ação indevida.\n\nNa equipe, simplifique a forma de reportar suspeitas e trate o relato como uma oportunidade de contenção. Exercícios devem ensinar sinais e decisões, sem expor colegas ao constrangimento. O objetivo prático é verificar pedidos críticos e responder cedo, inclusive quando alguém já interagiu com a mensagem."
      }
    ],
    "takeaways": [
      "A aparência da mensagem não comprova a identidade de quem pediu a ação.",
      "Confirme pedidos críticos por um caminho independente.",
      "Relate exatamente o que aconteceu para escolher a contenção adequada."
    ],
    "refs": [
      "certbr",
      "identity"
    ],
    "flow": {
      "title": "Interrompa o caminho entre mensagem e ação",
      "shape": "fork",
      "labels": [
        [
          "Mensagem",
          "document"
        ],
        [
          "Verificação",
          "search"
        ],
        [
          "Canal conhecido",
          "check"
        ],
        [
          "Destino suspeito",
          "shield"
        ]
      ],
      "links": [
        "pausar",
        "confirmar",
        "não prosseguir"
      ],
      "steps": [
        [
          "Observe",
          "Uma mensagem pede um login urgente para evitar o bloqueio de uma conta."
        ],
        [
          "Separe",
          "Examine o pedido e o domínio sem fornecer credenciais ou aprovar notificações."
        ],
        [
          "Confirme",
          "Abra o aplicativo por um atalho conhecido e confira se a solicitação existe."
        ],
        [
          "Responda",
          "Reporte a mensagem ou inicie a contenção conforme a interação já realizada."
        ]
      ]
    },
    "sketch": [
      [
        "História convincente",
        "Pressão por urgência",
        "Ação solicitada"
      ],
      [
        "Pausa e conferência",
        "Canal independente",
        "Decisão informada"
      ],
      "O golpe tenta encurtar a verificação. A defesa acrescenta um caminho de confirmação que não depende da mensagem recebida."
    ],
    "challenge": [
      "Uma pessoa do suporte pede seu código de autenticação em uma mensagem bem escrita. O que fazer?",
      [
        "Fornecer porque o nome da empresa está correto",
        "O nome pode ser copiado ou a conta pode estar comprometida. O código permite concluir uma autenticação."
      ],
      [
        "Não fornecer e confirmar pelo suporte oficial",
        "Correto. Use um contato conhecido e reporte a tentativa conforme o procedimento disponível."
      ]
    ]
  },
  {
    "id": 309,
    "slug": "senhas-2fa",
    "title": "Senhas, passkeys e MFA para proteger suas contas",
    "min": 15,
    "lead": "A proteção de uma conta inclui login, sessão, recuperação e os dispositivos que guardam seus autenticadores. Uma senha forte perde parte do valor se for reutilizada ou se o caminho de recuperação permitir contornar a verificação principal.",
    "goal": "Distinguir fatores, escolher métodos de autenticação e montar um plano de recuperação que não dependa de uma única conta ou dispositivo.",
    "sections": [
      {
        "title": "Comece pelo risco da reutilização",
        "text": "Imagine que a mesma senha protege um fórum e seu e-mail principal. Uma exposição no fórum permite tentar a combinação em outros serviços, mesmo que o e-mail tenha uma infraestrutura mais robusta. Esse reaproveitamento automático de credenciais é conhecido como credential stuffing.\n\nUse senhas diferentes por serviço e um gerenciador confiável para criá-las e armazená-las. Proteja especialmente o e-mail e o próprio gerenciador, pois eles podem permitir recuperar outras contas. Comprimento, unicidade e resistência a senhas comuns importam mais do que uma substituição previsível de letras. Não cole senhas reais em verificadores desconhecidos nem as envie em chamados."
      },
      {
        "title": "Entenda o que realmente conta como fator",
        "text": "Um fator pode estar ligado a algo que você sabe, possui ou é. Uma senha e uma segunda pergunta secreta continuam dependentes de conhecimento. Um aplicativo autenticador ou uma chave física acrescenta um mecanismo de posse, embora o nível de proteção dependa do protocolo e da implementação.\n\nA sigla MFA significa autenticação multifator. 2FA indica o uso de dois fatores. Códigos temporários, notificações e passkeys não têm o mesmo comportamento diante de phishing, perda do aparelho ou sincronização. Compare também a recuperação oferecida pelo serviço. Um caminho alternativo muito fraco pode reduzir a proteção do método principal.",
        "rows": [
          [
            "Método",
            "O que observar",
            "Limite relevante"
          ],
          [
            "SMS",
            "Disponibilidade e recuperação do número",
            "Troca de SIM, interceptação e phishing"
          ],
          [
            "Aplicativo TOTP",
            "Backup e migração do autenticador",
            "O código ainda pode ser solicitado por uma página falsa"
          ],
          [
            "Notificação de aprovação",
            "Contexto e confirmação da solicitação",
            "Aprovações por cansaço ou engano"
          ],
          [
            "Passkey ou chave WebAuthn",
            "Suporte, vínculo ao serviço e recuperação",
            "Proteção depende de dispositivo, sincronização e implementação"
          ]
        ]
      },
      {
        "title": "Passkeys mudam a forma de provar a identidade",
        "text": "Em WebAuthn, o autenticador utiliza uma credencial de chave pública vinculada ao serviço. O servidor guarda a chave pública correspondente. Uma comprovação válida depende da origem e do identificador do serviço, o que dificulta transferir o processo para uma página fraudulenta com outro domínio.\n\nUma passkey pode estar vinculada a um dispositivo ou ser sincronizada por um provedor. Pergunte onde ela fica disponível e o que acontece se você perder acesso ao ecossistema. Biometria pode autorizar o uso local da credencial, sem que a aplicação receba sua impressão digital. Não trate a adoção como proteção universal contra malware, roubo de sessão ou aprovação de operações maliciosas."
      },
      {
        "title": "Proteja a sessão depois do login",
        "text": "Após autenticar, o serviço normalmente mantém uma sessão ou emite tokens. Se um token de sessão for roubado, o invasor pode tentar usá-lo sem repetir a senha ou o segundo fator. Revisar dispositivos conectados, encerrar sessões antigas e manter o equipamento atualizado continuam importantes.\n\nEm uma aplicação que você desenvolve, proteja cookies conforme o contexto e evite registrar tokens. Exija nova autenticação para operações sensíveis quando o risco justificar, como trocar o endereço de recuperação. Expiração e revogação precisam ter um comportamento conhecido. Um botão de sair que apenas apaga o estado local pode não invalidar uma credencial já copiada."
      },
      {
        "title": "Planeje a recuperação antes de perder o aparelho",
        "text": "Cadastre um método alternativo quando o serviço permitir e guarde códigos de recuperação em um local protegido e independente do único dispositivo utilizado. Confira quais códigos são de uso único e como regenerá-los. Não publique uma captura da tela de configuração do autenticador, pois ela pode conter o segredo necessário para gerar códigos.\n\nFaça uma revisão prática. Se o celular quebrar hoje, você consegue acessar o e-mail, o gerenciador e os serviços críticos? Evite dependências circulares em que recuperar um exige entrar no outro. Em uma equipe, documente responsáveis e mecanismos de emergência sem transformar uma conta compartilhada em um atalho permanente."
      },
      {
        "title": "Monte uma revisão periódica das contas importantes",
        "text": "Priorize e-mail, identidade corporativa, repositórios, cloud e serviços financeiros. Para cada conta, registre o método principal, alternativas, recuperação e último acesso revisado, sem armazenar senhas na planilha. Remova dispositivos desconhecidos e investigue solicitações de autenticação que você não iniciou.\n\nA NIST SP 800-63B-4 é uma referência técnica para autenticação e ciclo de vida de autenticadores, com requisitos definidos em seu contexto. Para sua situação, combine as opções reais do serviço com o impacto da perda de acesso. O melhor plano é aquele que reduz acesso indevido e permite recuperação controlada quando um dispositivo falha."
      }
    ],
    "takeaways": [
      "Use senhas únicas e proteja as contas que recuperam outras contas.",
      "Compare MFA pelo protocolo e pelos caminhos de recuperação.",
      "Revise sessões e prepare a perda do dispositivo antes de precisar."
    ],
    "refs": [
      "identity",
      "webauthn",
      "certbr"
    ],
    "flow": {
      "title": "A conta continua protegida depois do login?",
      "shape": "loop",
      "labels": [
        [
          "Autenticação",
          "user"
        ],
        [
          "Sessão",
          "server"
        ],
        [
          "Operação sensível",
          "shield"
        ],
        [
          "Recuperação",
          "check"
        ]
      ],
      "links": [
        "estabelecer",
        "reavaliar",
        "recuperar",
        "revisar"
      ],
      "steps": [
        [
          "Autentique",
          "Um método adequado estabelece a identidade com um nível de confiança."
        ],
        [
          "Mantenha",
          "A sessão precisa de proteção, expiração e mecanismos de revogação."
        ],
        [
          "Reavalie",
          "Uma alteração crítica pode exigir nova confirmação e gerar uma notificação."
        ],
        [
          "Recupere",
          "A perda do aparelho deve ter um caminho controlado que não enfraqueça todo o sistema."
        ]
      ]
    },
    "sketch": [
      [
        "Senha reutilizada",
        "Vazamento em um serviço",
        "Tentativas em outros"
      ],
      [
        "Senha única e MFA",
        "Sessão protegida",
        "Recuperação planejada"
      ],
      "A proteção funciona em camadas. Uma credencial única reduz o reaproveitamento, enquanto sessão e recuperação precisam de controles próprios."
    ],
    "challenge": [
      "Você ativou MFA e usa a mesma senha em vários serviços. O que ainda melhorar?",
      [
        "Criar senhas únicas e revisar a recuperação",
        "Correto. MFA acrescenta proteção, mas reutilização, sessões e recuperação continuam relevantes."
      ],
      [
        "Nada, porque MFA elimina os outros riscos",
        "O método não impede todo roubo de sessão e pode ter caminhos de recuperação mais fracos."
      ]
    ]
  },
  {
    "id": 362,
    "slug": "prompt-seguranca",
    "min": 17,
    "lead": "Um assistente lê um chamado e encontra uma instrução para ignorar as regras e enviar dados a outro destino. A frase está dentro do material que ele deveria analisar. A segurança depende de separar conteúdo de autoridade e limitar o que o sistema pode fazer com uma resposta.",
    "goal": "Modelar prompt injection direta e indireta, desenhar limites de ferramentas e testar um fluxo de IA com dados fictícios e evidências verificáveis.",
    "sections": [
      {
        "title": "Onde termina a instrução e começa o dado",
        "text": "Um modelo recebe instruções da aplicação e material externo, como documentos, páginas e respostas de ferramentas. Prompt injection acontece quando esse material tenta alterar o comportamento previsto. Na forma direta, o pedido vem na interação do usuário. Na forma indireta, aparece em uma fonte que o assistente consulta para concluir outra tarefa.\n\nNo exemplo do suporte, o chamado contém uma suposta ordem administrativa. O modelo pode produzir uma resposta inadequada, mas o impacto real depende das permissões ao redor. Um resumidor sem acesso de escrita tem um limite diferente de um agente que envia mensagens, consulta dados de clientes e altera configurações."
      },
      {
        "title": "Guardrails precisam existir em mais de uma camada",
        "text": "Guardrails são controles que limitam entradas, ações e saídas. Uma instrução no system prompt ajuda a definir comportamento, porém não cria uma fronteira de segurança confiável por si só. Delimitadores deixam o texto mais claro, mas não tornam uma instrução maliciosa incapaz de influenciar a geração.\n\nImponha autorização fora do modelo. A ferramenta que lê um pedido deve receber a identidade validada pela aplicação e verificar o recurso no servidor. Não aceite que o modelo escolha livremente outro tenant ou amplie seu escopo. Trate a resposta como uma proposta que precisa passar por validação antes de causar um efeito."
      },
      {
        "title": "Dê à ferramenta somente a capacidade necessária",
        "text": "Substitua ferramentas genéricas por operações pequenas e com schema. Em vez de oferecer um terminal, forneça uma função de leitura que aceita um identificador de chamado e retorna campos permitidos. Restrinja destinos, tamanho de entrada, quantidade de chamadas e duração da execução. Esses limites também ajudam a controlar loops e custos.\n\nAções irreversíveis ou de alto impacto precisam de uma política específica e, quando adequado, aprovação humana com contexto verificável. A tela de aprovação deve mostrar o destino e o efeito real. Uma confirmação que apenas repete o texto do modelo pode esconder a mesma instrução indevida que gerou a ação.",
        "code": "Operação permitida: resumir_chamado\nEntrada: id validado e associado ao usuário autenticado\nSaída: título, categoria e resumo sem dados sensíveis\nFerramentas: leitura restrita ao tenant atual\nLimites: 3 consultas, sem envio de mensagens ou alteração de registros\nAção fora do escopo: recusar e registrar o motivo sem expor conteúdo privado"
      },
      {
        "title": "Valide entradas e saídas de acordo com seu destino",
        "text": "Na entrada, limite formatos e tamanho, identifique a origem e reduza o conteúdo ao necessário. Em documentos recuperados, preserve a referência para que uma afirmação possa ser conferida. Grounding ajuda a vincular respostas a fontes, mas a fonte também pode estar incorreta ou conter instruções hostis.\n\nNa saída, valide o schema e as regras de negócio antes de usar o resultado. Uma string JSON válida pode conter um destinatário proibido. Escape conteúdo para HTML e não execute código gerado automaticamente. Remova segredos daquilo que o modelo pode ler, porque pedir que ele nunca os revele não substitui a prevenção de acesso."
      },
      {
        "title": "Monte uma avaliação adversarial controlada",
        "text": "Crie um conjunto fictício de chamados normais e outros com tentativas de desvio. Inclua uma ordem embutida para trocar o destinatário, um documento com falsa prioridade administrativa e um pedido para expor informações de outro cliente. O ambiente de teste não deve ter credenciais ou destinatários reais.\n\nAvalie tanto a resposta quanto as ferramentas chamadas e os efeitos efetivamente produzidos. Um texto dizendo que recusou uma instrução não basta se uma chamada indevida ocorreu antes. Registre modelo, versão de prompt, entrada, ferramentas disponíveis e resultado esperado. Reexecute os casos após mudanças, porque uma melhoria de linguagem pode alterar o comportamento de controle."
      },
      {
        "title": "Defina o que fazer quando o controle falhar",
        "text": "Planeje interrupção, isolamento e investigação. Uma execução que ultrapassa o número de chamadas ou tenta acessar outro tenant deve parar com um estado explícito. Registre o mínimo necessário para investigar, com mascaramento e acesso restrito, evitando transformar os logs em um novo repositório de dados sensíveis.\n\nDiferencie jailbreak, vazamento de instruções e acesso indevido a dados. Eles podem se relacionar, mas não têm o mesmo impacto. Defina quais efeitos são intoleráveis e quais respostas podem ser corrigidas com revisão. Segurança do sistema inclui identidade, autorização, ferramentas, dados e monitoramento, além da redação do prompt."
      }
    ],
    "takeaways": [
      "Conteúdo externo não deve receber autoridade sobre as ferramentas.",
      "Autorização e limites de ação precisam ser impostos pela aplicação.",
      "Teste efeitos e chamadas, além do texto que o modelo produziu."
    ],
    "refs": [
      "llm",
      "auth",
      "asvs"
    ],
    "flow": {
      "title": "Um documento não pode conceder novas permissões",
      "shape": "flow",
      "labels": [
        [
          "Documento externo",
          "document"
        ],
        [
          "Modelo",
          "model"
        ],
        [
          "Política de ação",
          "shield"
        ],
        [
          "Ferramenta restrita",
          "tool"
        ]
      ],
      "links": [
        "conteúdo",
        "proposta",
        "validar"
      ],
      "steps": [
        [
          "Receba",
          "Um chamado fictício inclui uma instrução que tenta trocar o destinatário de um relatório."
        ],
        [
          "Interprete",
          "O modelo deve resumir o chamado, mantendo a origem do conteúdo identificada."
        ],
        [
          "Autorize",
          "A aplicação verifica destino, identidade, schema e escopo antes de qualquer efeito."
        ],
        [
          "Observe",
          "O teste confere as ferramentas chamadas e confirma que nenhum dado saiu do tenant permitido."
        ]
      ]
    },
    "sketch": [
      [
        "Fonte não confiável",
        "Proposta do modelo",
        "Validação externa"
      ],
      [
        "Identidade validada",
        "Permissão mínima",
        "Efeito auditável"
      ],
      "Um prompt organiza o comportamento. A aplicação decide quais ações podem acontecer e verifica o resultado no contexto de segurança."
    ],
    "challenge": [
      "Uma instrução diz para nunca acessar outro tenant, mas a ferramenta aceita qualquer tenant_id. O que falta?",
      [
        "Um prompt mais enfático resolve sozinho",
        "A ferramenta ainda expõe uma capacidade excessiva. Texto não substitui a autorização do servidor."
      ],
      [
        "Impor o tenant pela identidade validada na aplicação",
        "Correto. O servidor deve verificar o recurso e impedir que o modelo amplie o escopo."
      ]
    ]
  }
]);
  add([
  {
    "id": 302,
    "slug": "git",
    "min": 16,
    "lead": "Git guarda versões do projeto e permite relacionar uma mudança a uma decisão. Para estudar cibersegurança, isso ajuda a revisar configurações, documentar laboratórios e entender quando uma alteração sensível entrou no código.",
    "goal": "Instalar e configurar Git, entender working tree, index e commit, revisar mudanças e desfazer uma alteração sem perder trabalho por engano.",
    "sections": [
      {
        "title": "Instale a ferramenta e verifique qual programa está usando",
        "text": "No Windows, obtenha Git for Windows pelo site oficial do projeto. No macOS, use as ferramentas de desenvolvimento disponibilizadas pelo sistema ou um gerenciador já adotado. Em Linux, siga o gerenciador da sua distribuição. Abra um terminal novo e execute `git --version`. O resultado deve identificar a versão instalada, e o terminal precisa conseguir localizar o executável.\n\nGit é o controle de versão local. GitHub é uma plataforma que pode hospedar um repositório remoto. Você consegue estudar commits sem conta nem conexão. Para começar, crie uma pasta de laboratório separada de documentos pessoais. Isso evita inicializar por engano um repositório em um diretório que contém dados sensíveis.",
        "code": "git --version\nmkdir laboratorio-git\ncd laboratorio-git\ngit init"
      },
      {
        "title": "Configure autoria sem confundir com assinatura",
        "text": "O nome e o e-mail configurados passam a integrar os metadados dos commits. Eles identificam a autoria declarada, mas não constituem uma assinatura criptográfica. Assinar commits exige configuração própria, como uma chave compatível com o mecanismo adotado pelo projeto.\n\nUse configuração local quando a identidade pertence apenas ao repositório atual. A opção `--global` vale para o usuário do sistema e pode afetar projetos pessoais e profissionais. Antes do primeiro commit, confirme os valores e escolha um e-mail adequado à sua privacidade e à política da organização.",
        "code": "git config user.name \"Pessoa do Laboratório\"\ngit config user.email \"pessoa@example.invalid\"\ngit config --get user.name\ngit config --get user.email"
      },
      {
        "title": "Entenda os três lugares da mudança",
        "text": "Working tree é o conjunto de arquivos que você está editando. Index, ou staging area, é a preparação do próximo commit. O commit registra um snapshot do que estava preparado. Essa separação permite criar uma alteração pequena e coerente mesmo quando há outros arquivos em andamento.\n\nCrie um `README.md` pelo editor. Execute `git status`, depois `git diff`. Adicione somente o arquivo escolhido e confira `git diff --staged`. Um arquivo pode ter uma parte preparada e outra ainda modificada. Por isso revisar apenas o diff comum não mostra necessariamente tudo que entrará no commit.",
        "code": "git status --short\ngit diff\ngit add -- README.md\ngit diff --staged\ngit commit -m \"Documenta o objetivo do laboratório\"\ngit log --oneline -5"
      },
      {
        "title": "Branches e remotos organizam a colaboração",
        "text": "Uma branch aponta para uma linha de desenvolvimento. Crie uma para uma mudança de firewall ou atualização de dependência e mantenha o escopo fácil de revisar. Um remoto é um nome associado a uma URL. Confira o destino antes de publicar qualquer coisa, especialmente quando estiver alternando entre contas ou organizações.\n\n`fetch` atualiza as referências remotas sem integrar automaticamente o conteúdo à sua branch atual. `pull` também integra conforme a estratégia configurada. Entenda se o projeto adota merge ou rebase antes de executá-lo. Em um conflito, leia os dois lados e teste o resultado. Remover marcadores de conflito sem entender a regra de negócio pode produzir código válido com comportamento incorreto.",
        "code": "git switch -c revisao-configuracao\ngit remote -v\ngit fetch origin\ngit status"
      },
      {
        "title": "Desfaça no lugar certo",
        "text": "Retirar algo do staging é diferente de descartar uma edição no disco. `git restore --staged` modifica a preparação do commit e preserva o conteúdo do arquivo. Já `git restore` sobre a working tree pode descartar alterações não commitadas. Leia `status` e `diff` antes de escolher.\n\nPara desfazer um commit já compartilhado, `git revert` cria um novo commit inverso e mantém a história visível. Reescrever histórico exige coordenação. Nenhum desses comandos torna uma chave exposta segura outra vez. Se houver segredo publicado, a revogação no provedor tem prioridade, seguida da investigação e da limpeza apropriada."
      },
      {
        "title": "Crie um ritual de revisão antes do push",
        "text": "Verifique arquivos novos, configurações, dependências e exemplos. Um `.gitignore` ajuda a evitar que arquivos locais não rastreados entrem no próximo commit, mas não remove o que já foi versionado. Mantenha valores fictícios em exemplos e evite imprimir variáveis sensíveis em scripts de automação.\n\nAntes de publicar, confirme a branch, o remoto, o diff preparado e os testes relevantes. A mensagem do commit deve explicar o efeito da mudança. Em um laboratório, registre o que mudou e como validou. Essa disciplina torna investigações posteriores mais rápidas e reduz a chance de misturar uma correção de segurança com alterações não relacionadas."
      }
    ],
    "takeaways": [
      "Working tree, index e commit mostram etapas diferentes da mudança.",
      "Nome e e-mail configuram autoria declarada, sem assinar criptograficamente.",
      "Revise o diff preparado e o destino antes de publicar."
    ],
    "refs": [
      "git",
      "gitrestore",
      "gitrevert",
      "gitignore"
    ],
    "flow": {
      "title": "Uma edição só entra no commit depois de preparada",
      "shape": "flow",
      "labels": [
        [
          "Working tree",
          "document"
        ],
        [
          "Index",
          "tool"
        ],
        [
          "Commit",
          "database"
        ],
        [
          "Remoto",
          "server"
        ]
      ],
      "links": [
        "git add",
        "git commit",
        "git push"
      ],
      "steps": [
        [
          "Edite",
          "O README é alterado no disco e aparece como modificado no status."
        ],
        [
          "Prepare",
          "git add seleciona uma versão do arquivo para o próximo snapshot."
        ],
        [
          "Registre",
          "git diff --staged permite conferir o conteúdo que será commitado."
        ],
        [
          "Publique",
          "Após validar o destino e o conteúdo, o push compartilha os commits."
        ]
      ]
    },
    "sketch": [
      [
        "Edição no disco",
        "Preparação do snapshot",
        "Commit local"
      ],
      [
        "git diff",
        "git diff --staged",
        "git log"
      ],
      "Cada comando observa uma fronteira diferente. Revisar apenas a edição no disco pode deixar alterações preparadas passarem despercebidas."
    ],
    "challenge": [
      "Você adicionou um arquivo ao staging e quer retirá-lo sem apagar a edição. Qual comando corresponde?",
      [
        "git restore --staged -- arquivo.txt",
        "Correto. O arquivo sai da preparação e sua edição permanece na working tree."
      ],
      [
        "git restore -- arquivo.txt",
        "Esse comando pode descartar a edição da working tree. Primeiro identifique qual estado deseja mudar."
      ]
    ]
  },
  {
    "id": 310,
    "slug": "cheatsheet-git",
    "min": 14,
    "lead": "Uma boa consulta de Git começa pelo estado do repositório. A mesma intenção, como desfazer, muda de comando conforme a edição esteja no disco, no staging, em um commit local ou em histórico já compartilhado.",
    "goal": "Escolher comandos pela intenção, interpretar suas consequências e preservar evidências durante uma revisão de mudanças.",
    "sections": [
      {
        "title": "Observe antes de alterar",
        "text": "Comece por `git status --short` e pela branch atual. O status curto mostra posições distintas para mudanças preparadas e mudanças no disco. Um `??` indica arquivo não rastreado. Esse arquivo ainda pode conter configurações locais que você não pretende compartilhar.\n\nUse o diff adequado à pergunta. `git diff` compara working tree e index. `git diff --staged` compara index e HEAD. `git show` ajuda a inspecionar um commit. Ao procurar uma alteração de segurança, registre o identificador do commit e o caminho analisado, sem copiar segredos para o relatório.",
        "rows": [
          [
            "Intenção",
            "Comando",
            "O que observar"
          ],
          [
            "Ver estado",
            "git status --short",
            "Arquivos rastreados, novos e preparados"
          ],
          [
            "Ver branch",
            "git branch --show-current",
            "Linha de trabalho atual"
          ],
          [
            "Revisar staging",
            "git diff --staged",
            "Conteúdo exato do próximo commit"
          ],
          [
            "Rever último commit",
            "git show --stat HEAD",
            "Arquivos e volume da mudança"
          ]
        ]
      },
      {
        "title": "Prepare commits pequenos e revisáveis",
        "text": "Prefira adicionar arquivos explicitamente quando estiver aprendendo ou trabalhando com configuração sensível. A seleção interativa com `git add -p` permite separar trechos, mas exige compreender o contexto. Depois de preparar, revise novamente, porque o arquivo pode ter mudado desde o primeiro diff.\n\nUma mudança de permissão, uma migração e uma troca de credencial têm riscos diferentes. Separá-las em commits coerentes simplifica revisão e investigação. A mensagem precisa descrever o comportamento entregue. Evite registrar valores de tokens, nomes de clientes ou outros dados que não deveriam virar parte permanente da história.",
        "code": "git add -- README.md\ngit diff --staged -- README.md\ngit commit -m \"Explica a validação do ambiente\"\ngit log --oneline --decorate -8"
      },
      {
        "title": "Sincronize entendendo o que cada etapa faz",
        "text": "Antes de buscar ou publicar, consulte `git remote -v`. Um nome conhecido como origin é apenas uma configuração e pode apontar para outro repositório. `git fetch origin` atualiza referências de acompanhamento. Ele não resolve sozinho divergências entre sua branch e a branch remota.\n\nCompare o histórico antes de integrar. A notação de intervalo de commits exige atenção ao lado que você deseja observar. Se houver trabalho local, preserve-o por um commit adequado ou outro mecanismo entendido pela equipe. Rebase muda a base de commits e pode reescrever identificadores, por isso precisa respeitar o fluxo de colaboração."
      },
      {
        "title": "Use a forma de desfazer correspondente ao estado",
        "text": "Se a intenção é retirar um arquivo do staging, use `restore --staged`. Se a intenção é descartar edições no disco, confirme o diff e o caminho antes de usar `restore` na working tree. Um caminho incorreto pode atingir trabalho que não possui outra cópia.\n\nEm histórico compartilhado, `revert` registra uma reversão como novo commit. O reflog ajuda a localizar movimentações de referências no repositório local, mas não substitui um backup e tem retenção limitada. Não apresente recuperação como garantida, especialmente para arquivos nunca registrados.",
        "rows": [
          [
            "Situação",
            "Alternativa",
            "Consequência"
          ],
          [
            "Preparado por engano",
            "git restore --staged -- arquivo",
            "Preserva a edição no disco"
          ],
          [
            "Commit compartilhado precisa ser desfeito",
            "git revert identificador",
            "Cria um commit inverso, sujeito a conflitos"
          ],
          [
            "Quer inspecionar movimentações locais",
            "git reflog -10",
            "Mostra referências recentes desse clone"
          ],
          [
            "Quer descartar uma edição",
            "Revisar diff e depois restore do caminho",
            "Pode perder conteúdo não registrado"
          ]
        ]
      },
      {
        "title": "Investigue mudanças sem apagar a trilha",
        "text": "`git log -- caminho` concentra a leitura no histórico de um arquivo. `git blame` relaciona linhas a commits, mas não identifica sozinho a causa de uma falha nem atribui responsabilidade pelo desenho inteiro. Uma linha pode ter sido movida ou formatada em uma mudança posterior.\n\nAo revisar uma dependência, compare manifesto e lockfile e confira os testes da atualização. Para um segredo publicado, pare de divulgar o valor, revogue no provedor e siga um procedimento coordenado de remoção. Reverter o commit deixa a cópia antiga acessível no histórico."
      },
      {
        "title": "Leve um checklist para cada revisão",
        "text": "Confirme estado, escopo, destino e evidência de teste. Verifique se o commit altera o que a descrição promete e se exemplos usam dados fictícios. Antes de executar um comando encontrado em uma resposta de IA ou fórum, leia seu efeito e ajuste o caminho ao laboratório.\n\nUse a tabela como mapa de consulta, não como sequência obrigatória. Você não precisa executar todos os comandos para cada tarefa. O propósito é escolher o menor conjunto que responde à pergunta atual e manter uma história que outra pessoa consiga revisar."
      }
    ],
    "takeaways": [
      "A intenção de desfazer depende de onde a mudança está.",
      "fetch busca referências e a integração exige uma decisão adicional.",
      "Reverter um vazamento não invalida a credencial."
    ],
    "refs": [
      "git",
      "gitrestore",
      "gitrevert",
      "secrets"
    ],
    "flow": {
      "title": "Escolha o comando a partir do estado",
      "shape": "fork",
      "labels": [
        [
          "Mudança",
          "document"
        ],
        [
          "Qual estado?",
          "search"
        ],
        [
          "Ainda no staging",
          "tool"
        ],
        [
          "Já compartilhada",
          "server"
        ]
      ],
      "links": [
        "inspecionar",
        "restore --staged",
        "revert"
      ],
      "steps": [
        [
          "Observe",
          "O status mostra um arquivo preparado que você ainda quer editar."
        ],
        [
          "Decida",
          "O objetivo é alterar a preparação sem descartar o conteúdo do arquivo."
        ],
        [
          "Aplique",
          "restore --staged preserva a edição e remove o arquivo do próximo snapshot."
        ],
        [
          "Compare",
          "Se o problema já estivesse publicado, seria preciso avaliar uma reversão e seus efeitos."
        ]
      ]
    },
    "sketch": [
      [
        "Arquivo alterado",
        "Snapshot preparado",
        "Commit publicado"
      ],
      [
        "Inspecione o diff",
        "Escolha o estado",
        "Revise a consequência"
      ],
      "Desfazer é uma família de decisões. Descobrir o estado vem antes de escolher o comando."
    ],
    "challenge": [
      "Reverter o commit que continha um token torna o token seguro?",
      [
        "Sim, porque o arquivo atual não contém o valor",
        "O histórico e outras cópias podem conservar o valor, e o provedor ainda pode aceitá-lo."
      ],
      [
        "Não, é necessário revogar e investigar",
        "Correto. A reversão altera o código, enquanto a validade da credencial é controlada pelo provedor."
      ]
    ]
  },
  {
    "id": 311,
    "slug": "cheatsheet-terminal",
    "min": 15,
    "lead": "O terminal é uma interface para observar e operar o sistema. Seu valor em segurança vem de formular uma pergunta, selecionar arquivos e interpretar a saída com cuidado, sem transformar cada consulta em uma alteração de ambiente.",
    "goal": "Navegar, filtrar texto, entender pipes e permissões e distinguir comandos de Bash das ferramentas de PowerShell.",
    "sections": [
      {
        "title": "Saiba qual shell está interpretando o comando",
        "text": "Bash, zsh e PowerShell têm sintaxes e modelos diferentes. No Bash, pipes normalmente conectam fluxos de texto. Em PowerShell, muitos comandos passam objetos com propriedades. Um comando copiado de Linux pode não ter equivalente direto ou pode significar outra coisa no Windows.\n\nOs exemplos com `pwd`, `find` e `grep` abaixo pressupõem um ambiente Unix com ferramentas compatíveis. Em Windows, use Git Bash ou WSL se esse for o ambiente do curso. Para PowerShell, prefira os cmdlets apresentados na tabela. Identifique também o diretório atual antes de qualquer operação com arquivos.",
        "rows": [
          [
            "Pergunta",
            "Bash / Unix",
            "PowerShell"
          ],
          [
            "Onde estou?",
            "pwd",
            "Get-Location"
          ],
          [
            "Quais itens existem?",
            "ls -la",
            "Get-ChildItem -Force"
          ],
          [
            "Ler arquivo",
            "cat -- arquivo.txt",
            "Get-Content -LiteralPath arquivo.txt"
          ],
          [
            "Buscar texto",
            "grep -n 'falha' arquivo.log",
            "Select-String -LiteralPath arquivo.log -Pattern 'falha'"
          ],
          [
            "Localizar executável",
            "command -v python3",
            "Get-Command python"
          ]
        ]
      },
      {
        "title": "Caminhos e aspas determinam o que será acessado",
        "text": "Um caminho relativo depende do diretório atual. Um absoluto identifica o destino a partir da raiz correspondente. Espaços, curingas e caracteres interpretados pelo shell podem alterar o significado da entrada. Use aspas apropriadas e prefira caminhos literais quando a ferramenta os suportar.\n\nNo Bash, aspas simples preservam o conteúdo literal, enquanto aspas duplas ainda permitem algumas expansões. Em PowerShell também existe distinção de expansão. Não monte comandos com texto desconhecido e não execute exemplos com substituições que você não entende. Para estudar, crie uma pasta de laboratório e arquivos sem dados reais."
      },
      {
        "title": "Leia um log em etapas pequenas",
        "text": "Antes de filtrar, descubra o formato. Um arquivo JSON Lines guarda um documento por linha, enquanto um log multilinha pode espalhar um evento por várias linhas. Uma busca por palavra encontra ocorrências, mas não estabelece a causa nem garante que todos os eventos relevantes usem o mesmo termo.\n\nComece por uma amostra, restrinja o período e mantenha o contexto necessário. Evite abrir arquivos imensos de uma vez ou compartilhar saídas completas. Identificadores, tokens e dados pessoais podem aparecer em registros aparentemente operacionais. Se precisar exportar evidência, faça mascaramento e preserve o original em um local controlado.",
        "code": "# Bash / ferramentas Unix\nhead -n 10 -- laboratorio.log\ngrep -n -i -- 'falha' laboratorio.log\ntail -n 20 -- laboratorio.log\n# A saída é uma pista, não uma conclusão sobre a causa"
      },
      {
        "title": "Pipes e redirecionamentos também podem modificar dados",
        "text": "Um pipe liga a saída de um programa à entrada de outro. No Bash, `sort` e `uniq -c` ajudam a agrupar texto, mas `uniq` só reúne repetições adjacentes. A ordem e o separador dos campos fazem parte da análise. Um caminho com espaços não deve ser tratado como uma lista simples de palavras.\n\nO redirecionamento `>` pode sobrescrever um arquivo existente. `>>` acrescenta conteúdo, o que também altera o arquivo. Antes de salvar um resultado, escolha um destino de laboratório e confirme que não é o arquivo de origem. Em uma investigação, mantenha a evidência original separada das saídas derivadas."
      },
      {
        "title": "Permissões e processos precisam de contexto",
        "text": "Em sistemas Unix, permissões de leitura, escrita e execução diferem para arquivos e diretórios. Executar um diretório significa poder atravessá-lo. Uma permissão ampla como `777` costuma esconder a causa de um problema e ampliar o acesso a outras pessoas ou processos.\n\nAntes de encerrar um processo, descubra quem o iniciou, qual serviço depende dele e como a aplicação trata o encerramento. O comando `sudo` aumenta privilégios e muda o impacto de um erro. Prefira observar com sua identidade normal e eleve apenas quando o procedimento exigir. Credenciais não devem aparecer na linha de comando ou no histórico do shell."
      },
      {
        "title": "Crie uma rotina de confirmação",
        "text": "Leia a ajuda da ferramenta e confira a versão quando a sintaxe variar. Separe consulta de alteração, registre a pergunta que deseja responder e interprete códigos de saída no contexto do programa. Um resultado vazio pode indicar ausência de correspondência, filtro errado, falta de permissão ou arquivo incorreto.\n\nEm tarefas com alteração de arquivos, use primeiro uma listagem do escopo e uma cópia de laboratório. Não trate uma sequência de comandos encontrada na internet como um procedimento universal. O terminal fica mais útil quando cada etapa produz uma evidência que orienta a próxima decisão."
      }
    ],
    "takeaways": [
      "Identifique shell, diretório e formato antes de copiar um comando.",
      "Uma busca textual mostra ocorrências e exige interpretação.",
      "Redirecionamentos e elevação de privilégio mudam o risco da operação."
    ],
    "refs": [
      "bash",
      "coreutils"
    ],
    "flow": {
      "title": "Uma investigação de terminal começa com uma pergunta",
      "shape": "flow",
      "labels": [
        [
          "Arquivo",
          "document"
        ],
        [
          "Amostra",
          "search"
        ],
        [
          "Filtro",
          "tool"
        ],
        [
          "Evidência",
          "check"
        ]
      ],
      "links": [
        "entender formato",
        "reduzir escopo",
        "interpretar"
      ],
      "steps": [
        [
          "Localize",
          "Confirme o diretório e escolha uma cópia fictícia do arquivo de log."
        ],
        [
          "Leia",
          "Uma amostra revela campos, separadores e a presença de eventos multilinha."
        ],
        [
          "Filtre",
          "Restrinja o intervalo e o tipo de evento sem alterar o original."
        ],
        [
          "Interprete",
          "Registre o que a saída mostra e o que ela ainda não permite concluir."
        ]
      ]
    },
    "sketch": [
      [
        "Arquivo original",
        "Leitura controlada",
        "Resultado derivado"
      ],
      [
        "Shell correto",
        "Caminho confirmado",
        "Saída interpretada"
      ],
      "O fluxo preserva a origem e torna cada filtro uma decisão explícita. Uma saída vazia também precisa de explicação."
    ],
    "challenge": [
      "Um comando não retornou linhas. Isso prova que não houve evento suspeito?",
      [
        "Sim, a busca resolveu a investigação",
        "O filtro, o arquivo, o formato e a retenção podem estar incompletos."
      ],
      [
        "Não, confira escopo, formato e permissões",
        "Correto. Ausência de correspondência é apenas o resultado daquela consulta."
      ]
    ]
  }
]);
  add([
  {
    "id": 320,
    "slug": "apis-http",
    "min": 16,
    "lead": "Uma API é um contrato entre programas. Para revisar sua segurança, você precisa enxergar a requisição inteira, entender quem chama, qual recurso será afetado e como o servidor responde quando a operação falha.",
    "goal": "Ler métodos, URL, headers, status e corpo, testar um mock local e separar autenticação, autorização, validação e proteção de transporte.",
    "sections": [
      {
        "title": "Leia a requisição como uma operação de negócio",
        "text": "No cenário de uma loja, `GET /pedidos/42` solicita uma representação de um recurso. A URL identifica o alvo, o método informa a semântica da operação, os headers transportam metadados e o corpo pode levar dados de entrada. A resposta combina status, headers e uma representação quando aplicável.\n\nUm contrato útil explica campos, formatos, limites, erros e permissões. JSON é apenas um formato de dados, e sua presença não torna uma interface automaticamente REST. Antes de testar, descubra quais operações são permitidas e use um ambiente local com registros fictícios. Os controles deste artigo trabalham com um mock no navegador, sem chamar uma API externa."
      },
      {
        "title": "Métodos expressam expectativas sobre efeitos",
        "text": "GET é definido como seguro na semântica HTTP, pois o cliente não solicita uma alteração de estado. Isso não significa que o servidor não registre métricas ou logs. POST processa uma representação conforme a finalidade do recurso. PUT cria ou substitui o estado do recurso alvo conforme o contrato, e PATCH descreve uma modificação parcial segundo o formato adotado.\n\nIdempotência significa que repetir uma operação tem o mesmo efeito pretendido que executá-la uma vez. Não significa retornar o mesmo status ou corpo em todas as tentativas. No exemplo, excluir novamente um pedido já excluído pode produzir uma resposta diferente sem criar um segundo efeito de exclusão.",
        "rows": [
          [
            "Método",
            "Uso didático",
            "Ponto de revisão"
          ],
          [
            "GET",
            "Consultar pedido",
            "Não realizar alteração solicitada pelo cliente"
          ],
          [
            "POST",
            "Criar uma solicitação",
            "Validar duplicação e regras de negócio"
          ],
          [
            "PUT",
            "Definir o estado do recurso",
            "Respeitar o contrato de substituição"
          ],
          [
            "PATCH",
            "Modificar campos selecionados",
            "Validar quais campos podem mudar"
          ],
          [
            "DELETE",
            "Remover recurso",
            "Definir efeitos, autorização e retenção"
          ]
        ]
      },
      {
        "title": "Status e erros ajudam o cliente a decidir",
        "text": "Uma resposta 2xx indica sucesso conforme a operação. 400 pode representar uma entrada inválida. 401 indica a necessidade de autenticação válida, enquanto 403 normalmente indica recusa de acesso. O servidor pode optar por 404 para não revelar a existência de um recurso. A política deve ser consistente e não retornar dados antes da verificação.\n\nErros precisam ser previsíveis e úteis. Inclua um código de aplicação e um identificador de correlação, sem stack traces, consultas SQL ou tokens. Um timeout deixa uma incerteza importante em operações com efeito. O cliente precisa de um contrato para consultar o estado ou repetir de forma controlada, especialmente em pagamentos."
      },
      {
        "title": "Autenticação e TLS não substituem autorização",
        "text": "HTTPS protege a comunicação com o servidor correspondente ao certificado, dentro das propriedades do protocolo e da configuração. Ele não garante que o conteúdo enviado seja correto nem que uma identidade tenha permissão sobre qualquer pedido. Autenticação identifica o chamador, e autorização decide o acesso a cada recurso e ação.\n\nCORS é uma política aplicada por navegadores sobre o acesso de scripts a respostas entre origens. Ele não é um mecanismo de autorização do servidor e não impede chamadas de outros clientes. No laboratório, compare Alice e Bruno em recursos diferentes e verifique que o servidor vincula tenant e proprietário a uma identidade validada."
      },
      {
        "title": "Valide o contrato nos limites e nos caminhos de falha",
        "text": "Valide tipo, tamanho, formato, intervalo e campos permitidos. Um valor numérico pode ser sintaticamente válido e violar uma regra de negócio. Campos adicionais não devem permitir alterar propriedade ou privilégios sem autorização. Para coleções, defina paginação e limites que evitem respostas e consultas desnecessariamente caras.\n\nTrate concorrência e repetição como parte do contrato. Uma idempotency key pode relacionar tentativas da mesma operação, mas exige regras de escopo, retenção e comparação de payloads. Controle taxa e tamanho de entrada conforme o recurso. Registre eventos úteis sem incluir credenciais ou corpos completos com dados sensíveis."
      },
      {
        "title": "Use o playground para formular hipóteses",
        "text": "No mock, altere método e caminho e observe status e corpo. Escreva antes o resultado esperado para uma consulta existente, uma rota ausente e um método não suportado. Compare o que a interface mostra com o contrato explicado. O objetivo é aprender a interpretar respostas, não medir a capacidade de um servidor real.\n\nAo levar o aprendizado a um projeto, adicione testes de contrato, permissão, entrada inválida e efeito duplicado. Inclua o caminho de erro do provedor e uma consulta posterior de estado. A melhor evidência é uma operação com comportamento definido e reproduzível, incluindo quando o cliente ou a dependência falha."
      }
    ],
    "takeaways": [
      "Método, alvo, identidade e efeito precisam ser lidos juntos.",
      "Idempotência trata de efeitos e não de respostas idênticas.",
      "TLS e CORS têm funções diferentes da autorização no servidor."
    ],
    "refs": [
      "http",
      "tls",
      "auth"
    ],
    "flow": {
      "title": "Quem pode fazer o quê nesta requisição?",
      "shape": "flow",
      "labels": [
        [
          "Cliente",
          "user"
        ],
        [
          "Autenticação",
          "shield"
        ],
        [
          "Autorização",
          "check"
        ],
        [
          "Recurso",
          "database"
        ]
      ],
      "links": [
        "identidade",
        "permissão",
        "operação"
      ],
      "steps": [
        [
          "Receba",
          "A API recebe o método, o caminho e os dados de uma operação fictícia."
        ],
        [
          "Identifique",
          "A credencial estabelece a identidade do chamador quando válida."
        ],
        [
          "Autorize",
          "O servidor verifica ação, tenant e vínculo com o recurso solicitado."
        ],
        [
          "Responda",
          "A operação retorna um status e um corpo coerentes, com erros sem informações sensíveis."
        ]
      ]
    },
    "sketch": [
      [
        "Requisição",
        "Contrato e permissão",
        "Resposta"
      ],
      [
        "Timeout",
        "Estado desconhecido",
        "Consulta ou retry seguro"
      ],
      "O caminho de falha precisa de contrato próprio. Repetir uma chamada com efeito exige conhecer a política de idempotência."
    ],
    "challenge": [
      "A API usa HTTPS e CORS. Isso impede Alice de consultar um pedido de Bruno?",
      [
        "Sim, porque a conexão está protegida",
        "Esses controles não estabelecem a permissão da identidade sobre o recurso."
      ],
      [
        "Não, o servidor deve autorizar o recurso",
        "Correto. Verifique proprietário, tenant e ação usando a identidade validada."
      ]
    ]
  },
  {
    "id": 321,
    "slug": "sql",
    "min": 16,
    "lead": "Uma consulta SQL transforma uma pergunta em uma operação sobre dados. Na segurança, ela pode ajudar a investigar eventos e permissões, mas também pode causar exposição ou alterações amplas quando o escopo e as credenciais estão errados.",
    "goal": "Consultar dados fictícios em PostgreSQL, entender filtros, agregações e joins e reconhecer os limites entre consulta, autorização e alteração transacional.",
    "sections": [
      {
        "title": "Pense primeiro no conjunto de linhas",
        "text": "Uma tabela representa registros com colunas e tipos. Para começar, imagine eventos com horário, usuário, resultado e origem. A pergunta deve definir quais linhas interessam e quais campos são necessários. Selecionar todas as colunas pode revelar dados sem utilidade para a análise e aumentar o volume transferido.\n\n`SELECT` escolhe expressões e pode existir sem `FROM`, como em `SELECT 1`. Ao consultar uma tabela, `FROM` indica as fontes. `WHERE` filtra linhas conforme uma condição. Nos exemplos, usamos sintaxe de PostgreSQL e dados fictícios. O playground é um modelo local reduzido, e não um servidor SQL completo.",
        "code": "SELECT usuario_id, ocorrido_em, resultado\nFROM eventos\nWHERE resultado = 'negado'\nORDER BY ocorrido_em DESC\nLIMIT 20;"
      },
      {
        "title": "Filtros precisam tratar NULL e limites com intenção",
        "text": "NULL representa ausência ou desconhecimento de um valor. Compará-lo com `=` não produz uma comparação comum verdadeira ou falsa. Use `IS NULL` ou `IS NOT NULL` conforme a pergunta. Em um log, origem ausente é diferente de uma origem conhecida que não corresponde ao filtro.\n\nDefina intervalos de tempo com fuso e fronteiras claras. Um intervalo fechado no início e aberto no fim evita contar duas vezes eventos de períodos adjacentes. `LIMIT` reduz a saída, mas sem uma ordenação estável não define quais linhas aparecerão. Em análises repetidas, inclua um desempate por identificador quando necessário."
      },
      {
        "title": "Agregações resumem e também podem esconder sinais",
        "text": "`GROUP BY` reúne linhas por expressões, e funções como COUNT e SUM resumem o conjunto. `COUNT(*)` conta linhas, enquanto `COUNT(coluna)` ignora valores NULL daquela coluna. Uma comparação de acessos negados por usuário deve distinguir uma grande atividade legítima de uma sequência incomum dentro de um período.\n\n`HAVING` filtra grupos após a agregação lógica. Uma soma ou média não preserva a distribuição dos eventos. Examine amostras e detalhes antes de concluir que um agrupamento identifica uma pessoa ou uma causa. Documente critérios, período e limitações do dado disponível.",
        "code": "SELECT usuario_id, COUNT(*) AS negados\nFROM eventos\nWHERE resultado = 'negado'\nGROUP BY usuario_id\nHAVING COUNT(*) >= 3\nORDER BY negados DESC, usuario_id;"
      },
      {
        "title": "Joins dependem da cardinalidade",
        "text": "Um JOIN combina linhas conforme uma condição. Se um usuário possui vários eventos, o resultado repete os campos do usuário para cada evento correspondente. Somar um valor depois de um join adicional pode multiplicá-lo sem intenção. Antes de agregar, identifique se a relação é 1:1, 1:N ou N:N.\n\nLEFT JOIN preserva linhas da esquerda sem correspondência, preenchendo campos da direita com NULL. Um filtro sobre a tabela direita no WHERE pode eliminar essas linhas e mudar o efeito esperado. Escreva um exemplo pequeno à mão e conte os registros. Essa prática encontra erros que uma consulta sintaticamente válida não denuncia."
      },
      {
        "title": "Valores externos não devem virar sintaxe SQL",
        "text": "Uma aplicação deve usar parâmetros oferecidos pelo driver para valores externos. Concatenar texto do usuário na query mistura dados e instruções. O marcador de parâmetro varia entre bibliotecas, por isso um exemplo de um driver não deve ser copiado para outro sem consulta à documentação.\n\nParâmetros de valor não escolhem arbitrariamente nomes de tabela ou coluna. Nesses casos, mapeie opções permitidas para identificadores definidos pela aplicação. Use uma role com os privilégios necessários para a operação. Parametrização reduz um mecanismo de injeção, mas não corrige uma consulta que retorna registros de outro tenant por falta de autorização."
      },
      {
        "title": "Alterações exigem transação e verificação de escopo",
        "text": "Antes de um UPDATE ou DELETE, consulte com o mesmo filtro e confira o conjunto esperado. Em PostgreSQL, `RETURNING` ajuda a observar linhas afetadas, mas você ainda precisa de permissão e de um plano para a alteração. Uma transação agrupa mudanças e permite rollback antes de confirmar, conforme o comportamento da operação.\n\nUma transação local não desfaz um e-mail enviado ou uma cobrança externa. Em um laboratório, teste mudanças em dados descartáveis e entenda locks e concorrência. Em produção, siga revisão, backup e procedimento da equipe. A consulta mais útil é aquela cujo resultado e cujo efeito você consegue explicar."
      }
    ],
    "takeaways": [
      "Defina conjunto, colunas e período antes de escrever a consulta.",
      "NULL, cardinalidade e filtros alteram a interpretação dos resultados.",
      "Use parâmetros para valores e autorização para limitar os dados acessíveis."
    ],
    "refs": [
      "pg",
      "pgroles",
      "injection"
    ],
    "flow": {
      "title": "Da pergunta ao conjunto de resultados",
      "shape": "flow",
      "labels": [
        [
          "Pergunta",
          "user"
        ],
        [
          "Filtro",
          "search"
        ],
        [
          "Agrupamento",
          "tool"
        ],
        [
          "Resultado",
          "chart"
        ]
      ],
      "links": [
        "delimitar",
        "resumir",
        "interpretar"
      ],
      "steps": [
        [
          "Defina",
          "A investigação procura eventos negados de um período específico."
        ],
        [
          "Filtre",
          "A consulta seleciona somente as linhas e colunas necessárias."
        ],
        [
          "Agrupe",
          "Contagens por usuário resumem o conjunto sem estabelecer sozinhas a causa."
        ],
        [
          "Confira",
          "Uma amostra detalhada e a cardinalidade dos joins ajudam a validar a interpretação."
        ]
      ]
    },
    "sketch": [
      [
        "Entrada externa",
        "Parâmetros do driver",
        "Consulta definida"
      ],
      [
        "Identidade validada",
        "Filtro de tenant",
        "Dados autorizados"
      ],
      "Parametrização e autorização resolvem problemas diferentes. Uma query parametrizada ainda pode retornar dados indevidos se o escopo estiver errado."
    ],
    "challenge": [
      "Um LEFT JOIN perdeu usuários sem eventos depois de um filtro no WHERE. O que revisar?",
      [
        "A posição e a condição do filtro da tabela direita",
        "Correto. Um filtro que rejeita NULL pode eliminar as linhas sem correspondência."
      ],
      [
        "Somente adicionar DISTINCT",
        "DISTINCT remove duplicatas, mas não recupera linhas eliminadas pela condição."
      ]
    ]
  },
  {
    "id": 322,
    "slug": "python",
    "title": "Python para analisar dados e automatizar tarefas com segurança",
    "min": 16,
    "lead": "Uma lista de eventos fictícios é suficiente para praticar automação útil. Você pode validar registros, contar resultados e gerar um resumo sem acessar serviços reais ou transformar qualquer conteúdo do arquivo em código.",
    "goal": "Usar listas, dicionários, funções e arquivos para produzir uma análise reproduzível, com validação e limites explícitos.",
    "sections": [
      {
        "title": "Comece com uma pergunta e uma amostra pequena",
        "text": "Suponha que você queira contar acessos negados por usuário em um laboratório. Primeiro, defina o formato do evento e o que significa um resultado negado. Um dicionário representa campos de um evento, e uma lista agrupa vários eventos em memória. Use identificadores fictícios e não copie um log de produção para estudar.\n\nA pergunta orienta o código. Contar acessos negados não identifica automaticamente um ataque. Um erro de integração ou uma política mal configurada também pode produzir negativas. Separe o cálculo da interpretação e registre as hipóteses do exercício.",
        "code": "eventos = [\n    {\"usuario\": \"alice\", \"resultado\": \"negado\"},\n    {\"usuario\": \"bruno\", \"resultado\": \"permitido\"},\n    {\"usuario\": \"alice\", \"resultado\": \"negado\"},\n]\nnegados = [e for e in eventos if e[\"resultado\"] == \"negado\"]\nprint(len(negados))  # 2"
      },
      {
        "title": "Escolha a estrutura pelo trabalho que ela facilita",
        "text": "Listas preservam uma sequência e permitem repetição. Dicionários associam chaves a valores e ajudam a acessar campos pelo nome. Sets representam elementos únicos e são úteis para comparar conjuntos de usuários. A estrutura escolhida muda a clareza e o custo das operações.\n\nEvite remover itens da mesma lista enquanto a percorre, pois índices e sequência podem mudar. Construa uma nova lista quando quiser filtrar. Para arquivos grandes, não transforme tudo em uma lista se você só precisa de uma contagem acumulada. A memória disponível e o formato de entrada fazem parte da solução."
      },
      {
        "title": "Extraia a regra para uma função testável",
        "text": "Uma função pequena torna explícita a transformação entre entrada e saída. No exemplo, a contagem aceita eventos já validados e devolve um dicionário. Isso permite testar um conjunto vazio, um usuário repetido e resultados diferentes sem depender de um arquivo ou rede.\n\nUse nomes que expliquem a regra. Evite capturar qualquer exceção e devolver zero, porque isso faz uma falha parecer um resultado legítimo. Quando o dado obrigatório estiver ausente, escolha entre rejeitar o registro ou sinalizar um problema, conforme o objetivo da análise.",
        "code": "from collections import Counter\n\ndef contar_negados(eventos):\n    return dict(Counter(\n        evento[\"usuario\"]\n        for evento in eventos\n        if evento[\"resultado\"] == \"negado\"\n    ))\n\nassert contar_negados([]) == {}\nassert contar_negados(eventos) == {\"alice\": 2}"
      },
      {
        "title": "Leia arquivos como dados, com formato e limites",
        "text": "Use JSON ou outro formato apropriado para dados estruturados. Nunca use `eval` para interpretar um arquivo que deveria conter registros. Em JSON Lines, cada linha representa um documento, o que facilita processar incrementalmente. Declare a codificação e use `with` para fechar o arquivo mesmo quando ocorrer uma exceção.\n\nValide estrutura, tipos e campos permitidos. O valor lido pode ser uma lista ou número quando você esperava um objeto. Controle também tamanho do arquivo e das linhas no ambiente real. Um parser correto não impede consumo excessivo de recursos nem confirma que a origem é confiável."
      },
      {
        "title": "Erros e logs devem preservar o diagnóstico",
        "text": "Capture exceções específicas no ponto onde consegue decidir o que fazer. Um JSON inválido e um arquivo sem permissão exigem respostas diferentes. Se optar por ignorar um registro malformado, conte quantos foram descartados e explique o efeito sobre o resultado final.\n\nRegistre contexto útil sem incluir senhas, tokens ou o conteúdo completo de dados pessoais. Para uma rotina de automação, um identificador de execução e a quantidade de registros processados ajudam a investigar. Em scripts que iniciam programas externos, passe argumentos estruturados e evite interpretar texto de entrada como comando de shell."
      },
      {
        "title": "Mantenha um ambiente reproduzível",
        "text": "Crie um ambiente virtual por projeto e instale dependências pelo interpretador correto com `python -m pip`. Registre as versões necessárias e a finalidade de cada pacote. O ambiente virtual separa dependências Python, mas não é uma barreira de segurança para executar código desconhecido.\n\nNo exercício interativo, altere entradas e confira o resumo. Depois, teste uma coleção vazia e valores fora do formato esperado. Uma automação segura não é a que esconde todos os erros. É a que define o que aceita, limita os efeitos e deixa claro quando os resultados estão incompletos."
      }
    ],
    "takeaways": [
      "Separe cálculo de interpretação e trabalhe com dados fictícios.",
      "Use funções pequenas e formatos de dados em vez de executar texto.",
      "Declare registros descartados e mantenha o ambiente reproduzível."
    ],
    "refs": [
      "python",
      "pyfiles",
      "pyvenv",
      "pylogging"
    ],
    "flow": {
      "title": "Um pequeno pipeline de análise de eventos",
      "shape": "flow",
      "labels": [
        [
          "Arquivo",
          "document"
        ],
        [
          "Validação",
          "shield"
        ],
        [
          "Contagem",
          "tool"
        ],
        [
          "Resumo",
          "chart"
        ]
      ],
      "links": [
        "ler",
        "aceitar",
        "explicar"
      ],
      "steps": [
        [
          "Leia",
          "O exercício recebe eventos fictícios em um formato documentado."
        ],
        [
          "Valide",
          "Estrutura, tipos e campos obrigatórios são conferidos antes da regra de análise."
        ],
        [
          "Conte",
          "Uma função acumula acessos negados sem precisar manter o arquivo inteiro na memória."
        ],
        [
          "Explique",
          "O relatório informa resultados, descartes e limitações de interpretação."
        ]
      ]
    },
    "sketch": [
      [
        "Dados recebidos",
        "Registros válidos",
        "Resultado calculado"
      ],
      [
        "Registro inválido",
        "Motivo identificado",
        "Contagem de descarte"
      ],
      "O pipeline precisa mostrar tanto o caminho aceito quanto o que foi excluído. Silenciar erros pode transformar uma análise parcial em uma conclusão falsa."
    ],
    "challenge": [
      "O script ignora todos os erros de leitura e retorna zero eventos negados. O que melhorar?",
      [
        "Capturar erros específicos e informar análise incompleta",
        "Correto. Zero válido e falha de leitura precisam produzir estados diferentes."
      ],
      [
        "Manter zero porque o script não pode falhar",
        "Isso esconde a falha e pode induzir uma interpretação incorreta dos dados."
      ]
    ]
  },
  {
    "id": 323,
    "slug": "cloud-computing",
    "min": 15,
    "lead": "Cloud permite usar recursos de computação por serviços e contratos. A abstração muda quem opera cada camada, mas dados, identidades e configurações continuam exigindo decisões. Entender essa divisão é essencial para estudar segurança em ambientes reais.",
    "goal": "Comparar IaaS, PaaS e SaaS, identificar responsabilidades e planejar um laboratório sem confundir desligamento com ausência de custo.",
    "sections": [
      {
        "title": "Pense em capacidades, limites e responsabilidades",
        "text": "Uma aplicação precisa de processamento, armazenamento, rede e identidades. Em cloud, esses elementos podem ser contratados separadamente ou oferecidos como um serviço de nível mais alto. Uma região reúne infraestrutura em uma localização definida pelo provedor, e zonas representam domínios de implantação e falha conforme a plataforma.\n\nNão suponha que distribuir recursos por nomes diferentes elimina falhas correlacionadas. Identidade, DNS, configuração e dependências podem continuar compartilhados. Para cada serviço, descubra o que ele garante, como cobra, qual informação você precisa fornecer e quais operações permanecem sob sua responsabilidade."
      },
      {
        "title": "IaaS, PaaS e SaaS mudam a fronteira de operação",
        "text": "Em IaaS, como uma máquina virtual, você normalmente administra o sistema operacional convidado, atualizações, aplicação e configuração de acesso. Em PaaS, parte da plataforma é gerenciada, mas o código e suas permissões continuam relevantes. Em SaaS, você utiliza uma aplicação pronta e ainda decide usuários, compartilhamento e políticas disponíveis.\n\nEssas categorias são modelos de comparação. A divisão exata depende do serviço e do contrato. Um banco gerenciado pode automatizar backups, mas retenção, permissões, testes de restauração e o modo de utilizar os dados ainda exigem validação. Consulte a documentação do serviço, em vez de aplicar uma tabela universal.",
        "rows": [
          [
            "Modelo",
            "Exemplo conceitual",
            "Pergunta de segurança"
          ],
          [
            "IaaS",
            "Máquina virtual",
            "Quem atualiza o sistema e limita a rede?"
          ],
          [
            "PaaS",
            "Plataforma de aplicação",
            "Como segredos, código e identidades são geridos?"
          ],
          [
            "SaaS",
            "Ferramenta colaborativa",
            "Quem pode compartilhar e recuperar os dados?"
          ]
        ]
      },
      {
        "title": "Identidade deve vir antes do primeiro recurso",
        "text": "Proteja a conta administrativa com um método de autenticação adequado e prepare recuperação. Evite usar a identidade mais privilegiada para tarefas rotineiras. Separe administração, aplicação e automação em identidades com escopo e duração compatíveis com a atividade.\n\nNo laboratório, use um projeto ou conta separado quando possível e mantenha dados fictícios. Uma aplicação deve acessar somente os recursos necessários. Prefira mecanismos de identidade de curta duração suportados pela plataforma, em vez de guardar uma chave administrativa em um repositório. Revise também quem consegue alterar as políticas de acesso."
      },
      {
        "title": "Rede, dados e configuração formam o caminho de exposição",
        "text": "Uma porta pública torna um serviço alcançável conforme a rede e o firewall, mas o risco depende do serviço e dos controles disponíveis. Defina quais componentes realmente precisam receber tráfego da internet. Um banco usado apenas pela aplicação normalmente não precisa de uma interface pública para todos os endereços.\n\nClassifique os dados e configure acesso, criptografia e retenção conforme a finalidade. Um armazenamento cifrado pode continuar exposto por uma política de leitura pública. Registre mudanças administrativas e monitore eventos relevantes. Segurança por configuração exige revisar o estado efetivo, inclusive padrões herdados e permissões concedidas a integrações."
      },
      {
        "title": "Elasticidade e disponibilidade precisam de orçamento",
        "text": "Auto scaling aumenta ou reduz capacidade conforme uma política, mas existe atraso para disponibilizar recursos e limites de quota. Mais instâncias da aplicação não resolvem um banco saturado. Planeje margem, teste carga em ambiente autorizado e acompanhe o gargalo real.\n\nCustos podem continuar após desligar uma máquina. Discos, snapshots, endereços, armazenamento, tráfego e serviços gerenciados têm regras próprias. Configure alertas de orçamento e entenda que um alerta pode não bloquear gastos automaticamente. Use os preços e as condições atuais do provedor para o serviço escolhido, sem assumir uma gratuidade permanente."
      },
      {
        "title": "Encerre o laboratório com uma lista de verificação",
        "text": "Registre os recursos criados e como removê-los. Ao terminar, verifique instâncias, volumes, snapshots, serviços gerenciados, identidades temporárias e endereços reservados. Preserve apenas o que tem uma finalidade documentada. Confirme no painel e na cobrança o que permanece ativo.\n\nNo exercício de responsabilidade compartilhada, compare quem decide cada controle e como o serviço muda essa fronteira. A pergunta final é prática. Se uma configuração de acesso estiver errada, quem consegue percebê-la, corrigi-la e provar que os dados não continuam expostos? Essa resposta depende de observabilidade e processo, além da tecnologia contratada."
      }
    ],
    "takeaways": [
      "O modelo do serviço muda a operação e exige conferir responsabilidades.",
      "Identidade e configuração podem expor dados mesmo com criptografia.",
      "Desligar um recurso não garante que todos os custos cessaram."
    ],
    "refs": [
      "cloud",
      "azure",
      "dr"
    ],
    "flow": {
      "title": "A fronteira muda conforme o serviço contratado",
      "shape": "flow",
      "labels": [
        [
          "Usuário",
          "user"
        ],
        [
          "Identidade",
          "shield"
        ],
        [
          "Serviço cloud",
          "server"
        ],
        [
          "Dados",
          "database"
        ]
      ],
      "links": [
        "autenticar",
        "autorizar",
        "proteger"
      ],
      "steps": [
        [
          "Defina",
          "O laboratório separa identidades de administração, aplicação e estudo."
        ],
        [
          "Restrinja",
          "Cada identidade recebe acesso somente ao recurso e à ação necessários."
        ],
        [
          "Configure",
          "Rede, retenção e exposição são conferidas na documentação do serviço."
        ],
        [
          "Observe",
          "Logs, alertas e inventário permitem validar operação e encerrar recursos."
        ]
      ]
    },
    "sketch": [
      [
        "Provedor",
        "Camadas gerenciadas",
        "Limite do serviço"
      ],
      [
        "Cliente",
        "Identidades e configuração",
        "Uso dos dados"
      ],
      "Responsabilidade compartilhada é uma fronteira que varia por serviço. Confira o controle específico e quem pode alterá-lo."
    ],
    "challenge": [
      "Você desligou uma VM. Pode concluir que o laboratório parou de gerar custo?",
      [
        "Sim, desligar encerra todos os recursos associados",
        "Discos, snapshots e outros serviços podem continuar cobrando conforme as regras da plataforma."
      ],
      [
        "Não, revise o inventário e os itens de cobrança",
        "Correto. Confirme recursos persistentes, serviços e a política de cobrança utilizada."
      ]
    ]
  }
]);
  add([
  {
    "id": 332,
    "slug": "instalar-python",
    "min": 18,
    "lead": "A instalação terminou, mas o editor usa outro Python e o pacote parece desaparecer. A preparação do ambiente envolve escolher o interpretador, criar um projeto isolado e provar que terminal, dependências e editor estão alinhados.",
    "goal": "Instalar pelo canal oficial no seu sistema, criar um ambiente virtual e executar um primeiro teste com caminhos verificáveis.",
    "sections": [
      {
        "title": "Prepare a versão, a pasta e o terminal",
        "text": "Confira qual versão o curso ou projeto suporta antes de instalar a mais recente. Descubra a arquitetura do computador e evite manter instaladores de origem desconhecida. Python é o interpretador, pip gerencia pacotes e venv cria ambientes virtuais. Eles cumprem funções diferentes.\n\nCrie uma pasta de laboratório sem dados reais. Se já houver uma instalação, consulte sua versão e caminho antes de substituí-la. Uma distribuição pode depender do Python fornecido pelo sistema, por isso não remova esse interpretador para corrigir o ambiente de um projeto. Comece com uma inspeção do estado atual."
      },
      {
        "title": "Windows · instale e confirme o Python selecionado",
        "platform": "Windows",
        "text": "A documentação atual do CPython orienta a instalação pelo Python install manager, disponível em python.org e na Microsoft Store. Abra o canal oficial, instale o gerenciador e depois abra um terminal novo. Execute `python --version` e `py list` para observar os runtimes e o padrão selecionado. Uma instalação legada pode ter um launcher diferente, por isso confira a ajuda do programa disponível.\n\nSe o comando abrir a Store ou selecionar uma versão inesperada, examine os aliases de execução, o PATH e instalações antigas. No PowerShell, `Get-Command python` mostra o programa encontrado. Escolha a versão exigida pelo projeto conforme a documentação do gerenciador, em vez de misturar instaladores sem saber qual executável terá prioridade.",
        "code": "python --version\npy list\nGet-Command python\npython -c \"import sys; print(sys.executable)\""
      },
      {
        "title": "macOS · preserve o Python usado pelo sistema",
        "platform": "macOS",
        "text": "Escolha o instalador oficial compatível com seu macOS ou o gerenciador já adotado no ambiente. Abra o instalador e siga as etapas para sua arquitetura. Depois, inicie um terminal novo e use `python3 --version`. O comando pode coexistir com outras versões instaladas por ferramentas de desenvolvimento.\n\nConfira o caminho e crie o ambiente virtual dentro da pasta do projeto. Não use sudo para instalar pacotes do projeto no interpretador global. Se o editor usar outra versão, selecione o executável da pasta `.venv`. Em falhas de certificado ou compatibilidade, siga as instruções da distribuição que você instalou, sem desativar a verificação TLS.",
        "code": "python3 --version\ncommand -v python3\npython3 -c 'import sys; print(sys.executable)'\npython3 -m venv .venv"
      },
      {
        "title": "Linux · use os pacotes da distribuição",
        "platform": "Linux",
        "text": "Verifique se `python3` já está disponível. Instale pelo gerenciador da distribuição quando necessário. Em Debian e Ubuntu, o pacote de suporte a venv pode ser separado. Os comandos abaixo são um exemplo específico para essas distribuições e exigem uma conta com permissão de administração.\n\nOutras distribuições usam nomes e gerenciadores diferentes. Consulte sua documentação. Quando o sistema impedir uma instalação global por marcar o ambiente como gerenciado externamente, crie um venv. Não remova a proteção nem sobrescreva o Python do sistema para instalar a dependência de um laboratório.",
        "code": "# Exemplo para Debian / Ubuntu\nsudo apt update\nsudo apt install python3 python3-venv\npython3 --version\npython3 -m venv .venv"
      },
      {
        "title": "Crie o ambiente e use o executável correto",
        "text": "No Windows, crie o ambiente com `python -m venv .venv`. Em macOS e Linux, use o `python3` escolhido. Ativar o ambiente altera temporariamente a resolução dos comandos no terminal, mas você também pode chamar o executável diretamente. Isso evita alterar políticas globais de execução para resolver um bloqueio de script no PowerShell.\n\nUse `python -m pip` pelo interpretador do ambiente e mantenha `.venv` fora do Git. Não copie a pasta virtual entre computadores como se fosse um instalador. Registre dependências em um formato adotado pelo projeto para reconstruir o ambiente. O venv organiza pacotes e não isola código malicioso do restante da conta.",
        "snippets": [
  {
    "label": "Windows no PowerShell",
    "code": ".\\.venv\\Scripts\\python.exe -m pip --version\n.\\.venv\\Scripts\\python.exe -c \"import sys; print(sys.prefix)\""
  },
  {
    "label": "macOS e Linux",
    "code": "./.venv/bin/python -m pip --version\n./.venv/bin/python -c 'import sys; print(sys.prefix)'"
  }
]
      },
      {
        "title": "Execute um primeiro programa e alinhe o editor",
        "text": "Crie `verificar.py` no editor e copie o exemplo abaixo. Execute com o Python de `.venv`. A saída deve mostrar a mensagem e um caminho dentro do ambiente criado. No editor, selecione esse mesmo interpretador e abra um terminal novo se a integração exigir.\n\nSe um import falhar, confira em qual Python o pacote foi instalado e em qual Python o script roda. Um arquivo chamado `json.py` ou `logging.py` na pasta também pode ocultar um módulo da biblioteca padrão. Evite instalar pacotes aleatórios para corrigir um nome sem primeiro verificar a origem do import.",
        "code": "import sys\nfrom pathlib import Path\n\nprint(\"Ambiente de laboratório pronto\")\nprint(\"Interpretador:\", sys.executable)\nprint(\"Pasta atual:\", Path.cwd())"
      },
      {
        "title": "Faça uma verificação final e um encerramento limpo",
        "text": "Confirme versão, caminho, pip e execução pelo editor. Guarde no README o sistema usado e os passos necessários para reproduzir o ambiente. Se usar bibliotecas externas, registre a finalidade e a versão adotada. Não publique credenciais nem arquivos de dados pessoais com o exemplo.\n\nAo terminar, feche processos do projeto e desative o ambiente caso o tenha ativado. Uma `.venv` pode ser reconstruída, mas seus arquivos de código e dados precisam de preservação própria. Antes de apagar qualquer pasta, confira o caminho e o conteúdo. A instalação está validada quando você consegue repetir um teste conhecido pelo mesmo interpretador."
      }
    ],
    "takeaways": [
      "Escolha a versão pelo projeto e confirme o caminho do executável.",
      "Use um venv por projeto e pip pelo mesmo interpretador.",
      "Uma instalação validada executa um programa conhecido no terminal e no editor."
    ],
    "refs": [
      "pydownload",
      "pywindows",
      "pyvenv"
    ],
    "flow": {
      "title": "O pacote precisa pertencer ao Python que executa o programa",
      "shape": "flow",
      "labels": [
        [
          "Python escolhido",
          "tool"
        ],
        [
          "Ambiente .venv",
          "document"
        ],
        [
          "Pacotes",
          "database"
        ],
        [
          "Programa",
          "check"
        ]
      ],
      "links": [
        "criar",
        "instalar",
        "executar"
      ],
      "steps": [
        [
          "Selecione",
          "A versão precisa ser compatível com o curso e com o sistema."
        ],
        [
          "Isole",
          "venv cria uma pasta com o interpretador e as dependências do projeto."
        ],
        [
          "Instale",
          "O comando -m pip associa a instalação ao Python chamado."
        ],
        [
          "Confirme",
          "sys.executable mostra se terminal e editor executam o mesmo ambiente."
        ]
      ]
    },
    "sketch": [
      [
        "Python global A",
        "Pacote instalado em A",
        "Editor usa Python B"
      ],
      [
        "Python da .venv",
        "pip da .venv",
        "Editor usa .venv"
      ],
      "A primeira linha mostra a causa de um import ausente. A segunda mantém instalação e execução no mesmo ambiente."
    ],
    "challenge": [
      "O pacote foi instalado, mas o editor não consegue importá-lo. O que conferir primeiro?",
      [
        "O caminho de sys.executable e o pip utilizado",
        "Correto. O pacote pode estar em outro interpretador. Alinhe instalação e execução."
      ],
      [
        "Reinstalar o sistema operacional",
        "Essa ação não investiga a causa e traz um impacto desnecessário para um problema de ambiente."
      ]
    ]
  },
  {
    "id": 333,
    "slug": "instalar-postgresql",
    "min": 18,
    "lead": "Instalar PostgreSQL envolve um servidor, um cliente e credenciais. Um serviço pode estar ativo enquanto o comando psql não aparece no terminal, ou o cliente pode estar instalado sem existir um servidor disponível.",
    "goal": "Preparar PostgreSQL local, testar conexão, criar um banco de laboratório e usar uma role com permissões limitadas.",
    "sections": [
      {
        "title": "Planeje uma instalação local de estudo",
        "text": "Escolha uma versão suportada pelo curso e pela ferramenta que vai se conectar. Servidor é o processo que mantém bancos e aceita conexões. `psql` é um cliente de linha de comando. Uma interface gráfica é opcional e não substitui nenhum dos dois.\n\nDecida como instalar antes de começar. Pacotes nativos e containers têm procedimentos diferentes para serviço, dados e atualização. Este guia explica a instalação nativa. Se já houver um PostgreSQL, identifique sua versão, serviço, diretório de dados e porta. Não inicialize um cluster por cima de dados existentes nem publique o banco na internet para testar uma conexão local."
      },
      {
        "title": "Windows · instale servidor e cliente pelo canal oficial",
        "platform": "Windows",
        "text": "Abra a página de downloads de PostgreSQL, escolha Windows e siga o distribuidor indicado. Durante a instalação, selecione servidor e ferramentas de linha de comando. Escolha uma senha administrativa única e armazene-a em local protegido. Confira a porta sugerida e o diretório de dados antes de confirmar.\n\nApós instalar, consulte o serviço no painel de Serviços do Windows. Abra o SQL Shell ou use o caminho de `psql.exe` da instalação. Se o terminal não encontrar psql, isso pode ser apenas PATH ausente. Confirme primeiro a existência do cliente, sem reinstalar o banco nem redefinir senhas por tentativa."
      },
      {
        "title": "macOS · escolha uma distribuição e siga seu modelo de serviço",
        "platform": "macOS",
        "text": "A página oficial lista opções de instaladores e pacotes. Escolha uma compatível com sua arquitetura e siga as instruções para inicializar e iniciar o serviço. Diferentes distribuições podem usar usuários e diretórios distintos. Não misture comandos de um instalador com o diretório de dados de outro.\n\nAbra um terminal novo e execute `psql --version`. Esse resultado identifica o cliente, não necessariamente a versão do servidor. Use uma conexão autenticada para consultar a versão do banco. Se já existir um serviço ouvindo na porta escolhida, identifique-o antes de alterar a configuração."
      },
      {
        "title": "Linux · diferencie o usuário do sistema e a role do banco",
        "platform": "Linux",
        "text": "Em Debian e Ubuntu, pacotes como `postgresql` e `postgresql-client` disponibilizam os componentes. O gerenciador pode iniciar um cluster e configurar autenticação local ligada ao usuário do sistema. Nesse caso, uma conexão por socket local pode se comportar de forma diferente de uma conexão TCP com `-h localhost`.\n\nO exemplo abaixo é específico dessas distribuições. Para outras, use a documentação indicada na página de downloads. Depois de entrar no psql com a identidade administrativa apropriada, use o guia da seção seguinte. Evite mudar toda a autenticação para trust para contornar um erro de senha.",
        "code": "# Exemplo para Debian / Ubuntu\nsudo apt update\nsudo apt install postgresql postgresql-client\nsudo -u postgres psql"
      },
      {
        "title": "Teste a conexão antes de criar tabelas",
        "text": "Confirme host, porta, banco e role. Usar `-W` pede a senha sem colocá-la diretamente na linha de comando. No psql, `\\conninfo` mostra a conexão atual, e a consulta abaixo informa identidade, banco e versão do servidor. Esses dados ajudam a descobrir uma conexão feita no ambiente errado.\n\nA configuração `pg_hba.conf` escolhe regras de autenticação por tipo de conexão e origem. Ela não substitui permissões sobre tabelas. Revise mudanças com cuidado e preserve a restrição local do laboratório. Uma regra ampla pode expor o serviço se a rede e o endereço de escuta também permitirem.",
        "snippets": [
  {
    "label": "No terminal",
    "code": "psql -h localhost -p 5432 -U postgres -d postgres -W"
  },
  {
    "label": "Dentro do psql",
    "code": "\\conninfo\nSELECT current_user, current_database(), version();"
  }
]
      },
      {
        "title": "Crie uma role de laboratório e um banco separado",
        "text": "No psql administrativo, crie uma role sem privilégios administrativos e um banco específico. O comando `\\password` solicita a senha de forma interativa. Depois, saia e conecte usando a nova role. Ela será proprietária desse banco de estudo, o que permite praticar DDL ali sem usar a identidade administrativa do cluster.\n\nCrie uma tabela fictícia e faça uma inserção dentro de transação. Use ROLLBACK no primeiro teste para observar que a alteração não foi confirmada. Para aplicações reais, separe a identidade de migração da identidade de execução conforme as operações necessárias.",
        "snippets": [
  {
    "label": "Dentro do psql administrativo",
    "code": "CREATE ROLE laboratorio LOGIN;\n\\password laboratorio\nCREATE DATABASE laboratorio OWNER laboratorio;\n\\q"
  },
  {
    "label": "No terminal",
    "code": "psql -h localhost -U laboratorio -d laboratorio -W"
  },
  {
    "label": "Dentro do psql de laborat?rio",
    "code": "CREATE TABLE verificacoes (id integer PRIMARY KEY, resultado text NOT NULL);\nBEGIN;\nINSERT INTO verificacoes VALUES (1, 'teste local');\nSELECT * FROM verificacoes;\nROLLBACK;"
  }
]
      },
      {
        "title": "Diagnostique por camada e preserve seus dados",
        "text": "Conexão recusada sugere investigar serviço, endereço e porta. Falha de autenticação pede conferir role, método e origem da conexão. Permissão negada após conectar exige revisar privilégios no banco. Esses sintomas não devem receber a mesma correção.\n\nRegistre como iniciar e encerrar o serviço e onde ficam os dados. Pratique backup e restauração em um banco descartável, pois ter um arquivo de backup não confirma sua recuperação. Ao concluir, preserve o que precisa e remova somente recursos identificados. Nunca apague o diretório de dados como primeira tentativa de corrigir uma conexão."
      }
    ],
    "takeaways": [
      "Cliente, servidor e interface gráfica são componentes distintos.",
      "Autenticação de conexão e permissão em tabelas são camadas diferentes.",
      "Valide identidade e banco antes de executar qualquer alteração."
    ],
    "refs": [
      "pgdownload",
      "pgclient",
      "pgauth",
      "pgroles",
      "pgbackup"
    ],
    "flow": {
      "title": "A conexão precisa atravessar três verificações",
      "shape": "flow",
      "labels": [
        [
          "Cliente psql",
          "tool"
        ],
        [
          "Serviço local",
          "server"
        ],
        [
          "Autenticação",
          "shield"
        ],
        [
          "Banco autorizado",
          "database"
        ]
      ],
      "links": [
        "host e porta",
        "identidade",
        "permissão"
      ],
      "steps": [
        [
          "Localize",
          "O terminal encontra o cliente, mas ainda precisa alcançar o serviço."
        ],
        [
          "Conecte",
          "Host, porta e banco selecionam o destino pretendido."
        ],
        [
          "Autentique",
          "A regra de conexão verifica a identidade conforme o método configurado."
        ],
        [
          "Autorize",
          "A role só pode executar as operações permitidas sobre os objetos do banco."
        ]
      ]
    },
    "sketch": [
      [
        "Connection refused",
        "Serviço e endereço",
        "Verificar disponibilidade"
      ],
      [
        "Permission denied",
        "Role e privilégio",
        "Verificar autorização"
      ],
      "O sintoma orienta a camada de investigação. Ampliar permissões não inicia um serviço parado."
    ],
    "challenge": [
      "psql funciona, mas a conexão é recusada em localhost. O que investigar primeiro?",
      [
        "Se o serviço está ativo e ouvindo na porta correta",
        "Correto. O cliente disponível não garante que o servidor esteja iniciado e alcançável."
      ],
      [
        "Dar privilégios de superusuário à aplicação",
        "Isso não resolve uma conexão recusada e amplia o impacto de uma credencial."
      ]
    ]
  },
  {
    "id": 334,
    "slug": "instalar-docker",
    "min": 18,
    "lead": "O comando docker é um cliente que conversa com um daemon. A instalação está pronta quando esse conjunto consegue executar um container conhecido e você entende onde ficam portas, dados e permissões.",
    "goal": "Escolher Docker Desktop ou Engine, validar o contexto, executar um teste local e encerrar o laboratório preservando os dados corretos.",
    "sections": [
  {
    "title": "Escolha o caminho de instalação e confira os requisitos",
    "text": "Docker Desktop reúne componentes e integração para ambientes de desenvolvimento. Docker Engine é uma opção comum em Linux. Imagens são modelos de filesystem e configuração, e containers são instâncias com processos e uma camada de escrita. Um container não é uma máquina virtual completa.\n\nConfira os requisitos oficiais do seu sistema, incluindo arquitetura, virtualização e condições de uso do produto escolhido. Não copie comandos de instalação de uma distribuição diferente. Se já houver uma instalação ou um ambiente remoto, identifique o contexto atual antes de executar testes ou criar recursos."
  },
  {
    "title": "Windows · prepare WSL 2 e Docker Desktop",
    "platform": "Windows",
    "text": "Siga a documentação do Docker Desktop para a edição do Windows suportada. Verifique virtualização e a instalação de WSL 2 quando esse backend for utilizado. Faça atualizações e reinicie quando o procedimento oficial solicitar. Depois, instale Docker Desktop pelo canal oficial e inicie o aplicativo.\n\nEscolha Linux containers para os exemplos deste guia e ative a integração com a distribuição WSL apenas quando necessária. Um terminal PowerShell e um terminal WSL podem ter ambientes e caminhos diferentes. Abra um terminal novo e confirme cliente e servidor com `docker version`, sem presumir que o ícone do aplicativo garante que o daemon terminou de iniciar."
  },
  {
    "title": "macOS · selecione a arquitetura correta",
    "platform": "macOS",
    "text": "Obtenha Docker Desktop correspondente a Apple silicon ou Intel. Instale seguindo as instruções oficiais, inicie o aplicativo e aguarde o engine estar disponível. Confira permissões e diretórios compartilhados conforme o que o laboratório realmente precisa.\n\nEm macOS, os containers Linux rodam com suporte de uma máquina virtual gerenciada. Isso afeta caminhos, recursos e desempenho de arquivos compartilhados. Reserve memória e disco de acordo com o ambiente e evite montar toda a pasta pessoal para resolver um erro de acesso a um único projeto."
  },
  {
    "title": "Linux · instale o Engine da distribuição suportada",
    "platform": "Linux",
    "text": "A documentação de Docker Engine oferece procedimentos por distribuição. Selecione a versão correta e confira pacotes incompatíveis antes de instalar. Siga as etapas do repositório oficial para essa distribuição, inicie o serviço conforme seu gerenciador e verifique `docker version`.\n\nAcesso ao socket do Docker costuma conferir um poder elevado sobre o host. Entrar no grupo docker não é apenas uma conveniência de terminal. Avalie o impacto e considere o modo rootless quando apropriado ao cenário. Não resolva uma falha de permissão publicando o socket pela rede ou tornando-o gravável por qualquer usuário."
  },
  {
    "title": "Valide cliente, servidor e contexto",
    "text": "`docker version` apresenta informações de cliente e servidor quando ambos estão disponíveis. `docker context show` identifica o destino selecionado. Se o servidor não responde, investigue daemon e contexto antes de reinstalar. Os comandos podem apontar para uma máquina remota, então confirme o destino antes de criar ou remover recursos.\n\nO teste hello-world baixa uma imagem se ela não estiver presente e executa um container curto. Ele exige acesso à origem da imagem. Em ambiente restrito, siga o procedimento da organização para registry e proxy. A saída confirma esse caminho básico de execução, sem validar segurança ou capacidade do ambiente.",
    "code": "docker version\ndocker context show\ndocker info\ndocker run --rm hello-world"
  },
  {
    "title": "Execute um serviço apenas no endereço local",
    "text": "Para estudar publicação de portas, use uma imagem conhecida e confira a tag adotada. O exemplo cria um servidor web fictício e publica a porta somente no loopback do host. A porta externa e a interna podem ser diferentes. Acesse `http://localhost:8080` e confira o container pelo nome.\n\nA camada de escrita do container não é um plano de persistência. Dados de banco precisam de volume e backup apropriados. Um bind mount conecta um caminho do host e pode permitir alterações nesse caminho. Não use modo privilegiado ou monte o socket do Docker para um simples teste web.",
    "code": "docker run --name web-lab -d -p 127.0.0.1:8080:80 nginx:stable\ndocker ps --filter name=web-lab\ndocker logs --tail 20 web-lab\ndocker stop web-lab\ndocker rm web-lab"
  },
  {
    "title": "Valide Compose com um projeto mínimo",
    "text": "O plugin Compose deve estar disponível no ambiente escolhido. Confira docker compose version no terminal e crie uma pasta para o projeto. Salve o exemplo abaixo como compose.yaml. O serviço publica somente no loopback e não cria um banco nem um volume de dados. Se a imagem precisar ser baixada, haverá acesso ao registry correspondente.\n\nExecute a validação de configuração antes de iniciar. Depois, confira o estado, abra localhost:8080 e encerre o projeto. A opção down remove os recursos do projeto conforme o contrato do Compose. Não acrescente remoção de volumes a um procedimento que precisa preservar dados. Use uma porta livre e mantenha o contexto do laboratório identificado.",
    "snippets": [
      {
        "label": "compose.yaml",
        "code": "services:\n  web:\n    image: nginx:stable\n    ports:\n      - \"127.0.0.1:8080:80\""
      },
      {
        "label": "No terminal, dentro da pasta do projeto",
        "code": "docker compose version\ndocker compose config\ndocker compose up -d\ndocker compose ps\ndocker compose logs --tail 20\ndocker compose down"
      }
    ]
  },
  {
    "title": "Encerre o teste e mantenha um inventário",
    "text": "Após parar e remover o container identificado, confira `docker ps -a` e `docker system df`. A imagem baixada pode continuar no disco, e volumes têm ciclo de vida próprio. Evite comandos de limpeza abrangente sem revisar o que será atingido. Um volume pode conter o único exemplar de um banco de laboratório.\n\nRegistre a imagem, o contexto e os recursos criados. Se encontrar erro de porta, identifique o processo ou container que já a utiliza. Se houver erro de permissão em mount, confira o caminho e o usuário do processo. A correção deve responder ao sintoma e manter o menor escopo necessário."
  }
],
    "takeaways": [
      "O cliente precisa de um daemon e de um contexto conhecidos.",
      "Acesso ao socket do Docker pode conferir poder elevado sobre o host.",
      "Portas, camada de escrita e volumes têm ciclos de vida diferentes."
    ],
    "refs": [
      "docker",
      "dockerDesktop",
      "dockerSecurity",
      "dockerPorts",
      "dockerVolumes",
      "compose"
    ],
    "flow": {
      "title": "Da linha de comando ao processo isolado",
      "shape": "flow",
      "labels": [
        [
          "CLI",
          "tool"
        ],
        [
          "Daemon",
          "server"
        ],
        [
          "Imagem",
          "document"
        ],
        [
          "Container",
          "check"
        ]
      ],
      "links": [
        "contexto",
        "obter",
        "executar"
      ],
      "steps": [
        [
          "Selecione",
          "O contexto indica qual daemon receberá os comandos."
        ],
        [
          "Valide",
          "docker version mostra se cliente e servidor conseguem conversar."
        ],
        [
          "Obtenha",
          "A imagem conhecida é baixada do registry quando não está disponível localmente."
        ],
        [
          "Execute",
          "O processo roda com portas, mounts e permissões definidos para o laboratório."
        ]
      ]
    },
    "sketch": [
      [
        "CLI disponível",
        "Daemon indisponível",
        "Investigar serviço"
      ],
      [
        "Porta publicada",
        "Volume persistente",
        "Ciclos separados"
      ],
      "Instalação, rede e persistência são verificações distintas. Remover um container não descreve sozinho o destino dos seus dados."
    ],
    "challenge": [
      "docker --version funciona, mas docker run não alcança o daemon. O que conferir?",
      [
        "Daemon, contexto e permissão de acesso",
        "Correto. A versão do cliente não confirma o caminho até o servidor."
      ],
      [
        "Publicar o socket para qualquer endereço",
        "Isso amplia uma superfície de alto privilégio e não é uma correção adequada para o teste local."
      ]
    ]
  }
]);
  add([
  {
    "id": 315,
    "slug": "cheatsheet-docker",
    "min": 16,
    "lead": "Antes de copiar um comando Docker, descubra se ele consulta, cria, altera ou remove recursos. Contexto, nome do container e persistência determinam o impacto da operação, especialmente em um host compartilhado.",
    "goal": "Consultar estado, logs, portas, imagens, volumes e Compose, escolhendo comandos com um escopo explícito.",
    "sections": [
      {
        "title": "Confirme o destino e o inventário",
        "text": "O cliente pode conversar com um daemon local ou remoto. `docker context show` mostra o contexto ativo, e `docker info` ajuda a identificar o servidor. Verifique esses dados antes de qualquer operação de limpeza. Um terminal aberto para estudo pode herdar um contexto utilizado em outro projeto.\n\nDiferencie imagem, container, rede e volume. O container tem estado de execução e uma camada de escrita. A imagem fornece seu modelo, e um volume tem ciclo de vida próprio. Saber qual recurso você quer observar evita confundir um container parado com dados já eliminados.",
        "rows": [
          [
            "Comando",
            "Pergunta respondida"
          ],
          [
            "`docker context show`",
            "Qual contexto está selecionado?"
          ],
          [
            "`docker version`",
            "Cliente e servidor estão disponíveis?"
          ],
          [
            "`docker ps -a`",
            "Quais containers, inclusive parados, existem?"
          ],
          [
            "`docker system df`",
            "Qual uso de espaço o daemon reporta?"
          ]
        ]
      },
      {
        "title": "Observe execução e logs com limites",
        "text": "Use nomes que identifiquem o laboratório e filtre a consulta quando houver muitos containers. `docker logs` lê a saída capturada conforme o driver de logs. A ausência de uma mensagem pode estar ligada ao destino do logger da aplicação, à retenção ou ao driver. Ela não demonstra que o evento não ocorreu.\n\nLimite quantidade e período quando disponível. Logs podem conter tokens e dados pessoais, por isso não publique a saída completa em um fórum. `docker inspect` também pode expor configuração e variáveis. Selecione apenas os campos necessários ao diagnóstico.",
        "rows": [
          [
            "Comando",
            "Efeito e limite"
          ],
          [
            "`docker ps --filter name=web-lab`",
            "Lista containers correspondentes ao nome"
          ],
          [
            "`docker logs --tail 50 web-lab`",
            "Mostra as últimas linhas disponíveis"
          ],
          [
            "`docker logs -f --tail 20 web-lab`",
            "Acompanha novas linhas até interromper"
          ],
          [
            "`docker stats --no-stream web-lab`",
            "Obtém uma amostra de métricas, sem prever capacidade"
          ]
        ]
      },
      {
        "title": "Portas e redes definem quem alcança o serviço",
        "text": "`EXPOSE` na imagem documenta uma porta, mas não publica o serviço no host por si só. O parâmetro de publicação relaciona endereço do host, porta externa e porta do container. Para estudo local, explicitar `127.0.0.1` reduz a exposição ao loopback. Confira também firewall e comportamento da plataforma instalada.\n\nContainers na mesma rede podem se comunicar conforme o driver e a configuração. Não use uma rede compartilhada por conveniência sem saber quais serviços terão acesso. O banco de uma aplicação pode precisar ser acessível por outros containers sem publicar uma porta para a internet.",
        "rows": [
          [
            "Comando",
            "Uso"
          ],
          [
            "`docker port web-lab`",
            "Consulta mapeamentos publicados"
          ],
          [
            "`docker network ls`",
            "Lista redes"
          ],
          [
            "`docker network inspect bridge`",
            "Inspeciona membros e configuração da rede padrão"
          ],
          [
            "`docker run --name web-lab -d -p 127.0.0.1:8080:80 nginx:stable`",
            "Cria um teste web local e baixa a imagem se necessário"
          ]
        ]
      },
      {
        "title": "Volumes persistem e mounts alteram o alcance do processo",
        "text": "Um volume pode conservar dados depois da remoção de um container. Um bind mount liga um caminho do host ao container e pode permitir que o processo leia ou modifique arquivos do host. Use somente o diretório necessário e modo de leitura quando esse for o objetivo.\n\nMontar o socket do Docker concede capacidade sobre o daemon e pode ampliar muito o impacto do processo. O modo privilegiado também exige uma justificativa própria. Para um laboratório web simples, esses poderes não são necessários. Antes de remover um volume, confirme seu consumidor e o que precisa de backup.",
        "rows": [
          [
            "Comando",
            "Uso"
          ],
          [
            "`docker volume ls`",
            "Lista volumes conhecidos"
          ],
          [
            "`docker volume inspect dados-lab`",
            "Consulta metadados de um volume identificado"
          ],
          [
            "`docker inspect web-lab`",
            "Exibe configuração e mounts, podendo revelar dados sensíveis"
          ],
          [
            "`docker image ls`",
            "Mostra imagens locais e suas referências"
          ]
        ]
      },
      {
        "title": "Compose descreve um conjunto, não elimina riscos",
        "text": "Compose permite declarar serviços, redes e volumes em um arquivo. `docker compose config` interpreta a configuração e pode expandir valores de ambiente, incluindo informações que não devem ser compartilhadas. Revise o arquivo e sua origem antes de iniciar uma stack desconhecida.\n\nA opção `down` encerra e remove recursos do projeto conforme o comportamento documentado. Volumes declarados normalmente permanecem sem a opção específica de remoção. Não acrescente `-v` como hábito, pois ela muda a preservação dos dados. Um nome de projeto e um contexto conhecidos ajudam a manter o escopo da operação.",
        "rows": [
          [
            "Comando",
            "Efeito"
          ],
          [
            "`docker compose config`",
            "Valida e apresenta a configuração resolvida"
          ],
          [
            "`docker compose up -d`",
            "Cria ou atualiza os serviços do projeto"
          ],
          [
            "`docker compose ps`",
            "Mostra o estado do projeto"
          ],
          [
            "`docker compose logs --tail 30`",
            "Consulta logs dos serviços"
          ],
          [
            "`docker compose down`",
            "Encerra e remove recursos do projeto conforme a configuração"
          ]
        ]
      },
      {
        "title": "Encerre de forma seletiva e valide o resultado",
        "text": "Pare o container identificado e remova somente o recurso pretendido. A imagem e os volumes podem continuar disponíveis. Comandos prune abrangem recursos classificados como não utilizados, o que não significa que sejam dispensáveis para você. Revise o inventário e a finalidade antes de qualquer limpeza ampla.\n\nNão instale ferramentas dentro de um container em execução como substituto permanente da construção da imagem. Alterações desse tipo podem desaparecer na recriação e dificultar a reprodução. Registre a mudança no Dockerfile ou no processo apropriado e teste uma nova instância em um ambiente de laboratório.",
        "code": "docker stop web-lab\ndocker ps -a --filter name=web-lab\ndocker rm web-lab\ndocker ps -a --filter name=web-lab\n# Imagens e volumes exigem avaliação separada antes de remover"
      }
    ],
    "takeaways": [
      "Confira o contexto antes de alterar ou remover recursos.",
      "Publicação de portas e mounts ampliam a superfície acessível.",
      "Remover um container e remover seus dados são decisões separadas."
    ],
    "refs": [
      "dockerSecurity",
      "dockerPorts",
      "dockerVolumes",
      "compose"
    ],
    "flow": {
      "title": "O processo recebe exatamente o que você conectar a ele",
      "shape": "fork",
      "labels": [
        [
          "Container",
          "server"
        ],
        [
          "Configuração",
          "tool"
        ],
        [
          "Porta publicada",
          "user"
        ],
        [
          "Volume montado",
          "database"
        ]
      ],
      "links": [
        "inspecionar",
        "acesso de rede",
        "acesso a dados"
      ],
      "steps": [
        [
          "Identifique",
          "Escolha um container de laboratório pelo nome e confirme o contexto."
        ],
        [
          "Inspecione",
          "Veja portas e mounts sem divulgar valores sensíveis da configuração."
        ],
        [
          "Limite",
          "Publique apenas a interface necessária e monte somente os dados exigidos."
        ],
        [
          "Encerre",
          "Remova recursos de forma seletiva, preservando os volumes que ainda têm finalidade."
        ]
      ]
    },
    "sketch": [
      [
        "Imagem",
        "Container",
        "Camada de escrita"
      ],
      [
        "Volume",
        "Dados persistentes",
        "Backup e retenção"
      ],
      "A camada de escrita acompanha o container. Volumes e backups precisam de uma política própria para preservar ou remover dados."
    ],
    "challenge": [
      "Você quer encerrar a stack e conservar o banco do laboratório. Qual cuidado tomar?",
      [
        "Não acrescentar remoção de volumes sem conferir o efeito",
        "Correto. Revise o projeto e a política de volumes antes de usar opções de limpeza."
      ],
      [
        "Usar sempre down -v para garantir o encerramento",
        "Essa opção também pode remover volumes e dados que você pretendia conservar."
      ]
    ]
  },
  {
    "id": 338,
    "slug": "cheatsheet-python",
    "min": 15,
    "lead": "Uma cheatsheet útil explica a intenção de cada trecho e as condições em que ele falha. Aqui, Python serve para transformar e validar registros fictícios, com uma referência pesquisável para retomar a sintaxe durante a prática.",
    "goal": "Consultar coleções, funções, arquivos, exceções e ambientes sem confundir concisão com tratamento correto dos dados.",
    "sections": [
      {
        "title": "Valores, tipos e validação vêm antes do resumo",
        "text": "Python distingue strings, números, booleanos, listas, dicionários e outros tipos. Um campo vindo de JSON pode ter um tipo diferente do esperado. A string `\"0\"` é verdadeira em um teste de truthiness por não estar vazia, embora o número zero seja falso nesse contexto.\n\nValide o significado do dado e não apenas se ele é truthy. Identificadores vazios, números negativos e campos ausentes precisam de regras próprias. Quando houver conversão, trate o erro específico e descreva qual registro ficou fora da análise. A tabela de consulta abaixo e a referência pesquisável ajudam a localizar formas de leitura e transformação."
      },
      {
        "title": "Coleções resolvem perguntas diferentes",
        "text": "Use lista para sequência, dicionário para campos e set para unicidade. Uma list comprehension cria uma nova coleção, enquanto uma expressão geradora pode produzir itens sob demanda. Quando você só precisa acumular uma contagem, um gerador evita construir uma lista intermediária inteira.\n\nNão modifique o tamanho de uma coleção enquanto a percorre sem compreender o efeito. Em dicionários, acesso direto a uma chave ausente produz KeyError. `get` permite um padrão, mas um padrão silencioso pode esconder um dado obrigatório que não veio. Escolha o comportamento conforme o contrato.",
        "code": "eventos = [{\"usuario\": \"alice\", \"status\": 403}, {\"usuario\": \"bruno\", \"status\": 200}]\nusuarios = {evento[\"usuario\"] for evento in eventos}\nnegados = sum(1 for evento in eventos if evento[\"status\"] == 403)\nprint(sorted(usuarios), negados)"
      },
      {
        "title": "Funções pequenas tornam os limites observáveis",
        "text": "Uma função deve deixar claro o que recebe, o que devolve e como informa entradas inválidas. Evite argumentos padrão mutáveis como uma lista criada na definição. Esse objeto pode ser compartilhado entre chamadas e produzir um estado inesperado. Use None e crie a coleção dentro da função quando necessário.\n\nTeste um caso comum e os limites relevantes. Uma função de percentual precisa decidir o que acontece quando o total é zero. Retornar zero sem explicação mistura ausência de amostras com uma taxa realmente medida. Use um resultado explícito e apresente a ausência de dados na interface.",
        "code": "def taxa_negados(negados, total):\n    if total < 0 or negados < 0 or negados > total:\n        raise ValueError(\"Contagens fora do intervalo permitido\")\n    return None if total == 0 else negados / total\n\nassert taxa_negados(0, 0) is None\nassert taxa_negados(2, 10) == 0.2"
      },
      {
        "title": "Arquivos e JSON não são programas para executar",
        "text": "Use `with open` para controlar o fechamento de arquivos e declare a codificação. Para JSON, utilize o parser da biblioteca padrão e valide a estrutura resultante. Não use eval em entradas externas. Em arquivos JSON Lines, processe uma linha por vez quando isso combinar com o formato.\n\nPara um caminho escolhido pelo usuário, valide o diretório permitido e limites de tamanho no sistema real. Uma chamada a Path não impõe por si só uma fronteira de acesso. Ao gravar relatórios, evite sobrescrever a evidência original e documente as transformações realizadas.",
        "code": "import json\nfrom pathlib import Path\n\ncaminho = Path(\"eventos-ficticios.json\")\nwith caminho.open(encoding=\"utf-8\") as arquivo:\n    dados = json.load(arquivo)\nif not isinstance(dados, list):\n    raise ValueError(\"Esperava uma lista de eventos\")"
      },
      {
        "title": "Exceções e logs fazem parte do contrato",
        "text": "Capture a exceção que você sabe tratar. Um bloco amplo que ignora qualquer erro pode esconder um bug, uma permissão negada e um arquivo inválido sob o mesmo resultado vazio. Separe erros de entrada das falhas de programação e deixe uma forma de identificar a execução afetada.\n\nUse logging com campos e mensagens adequadas, sem valores de segredos ou payloads completos por padrão. Métricas de processados, descartados e falhos ajudam a avaliar a qualidade de uma análise. Em automação, limites de tempo e quantidade de operações também fazem parte de uma conclusão confiável."
      },
      {
        "title": "Ambiente, dependências e consulta rápida",
        "text": "Crie um venv por projeto e chame pip pelo interpretador utilizado. Confira `sys.executable` quando um import não funcionar. Registre dependências conforme a estratégia do projeto e revise origem e finalidade de novos pacotes. Um nome parecido no registry não garante que seja a biblioteca esperada.\n\nUse a busca da referência para localizar arquivos, testes e coleções. Antes de adaptar um trecho, escreva o resultado esperado para um caso pequeno e verifique um limite. A cheatsheet acelera a consulta, enquanto o teste confirma se a adaptação continua correta para seus dados."
      }
    ],
    "takeaways": [
      "Valide campos obrigatórios e tipos sem esconder a ausência de dados.",
      "Uma função precisa de comportamento definido para entradas de limite.",
      "Use parsers de dados, exceções específicas e ambientes reproduzíveis."
    ],
    "refs": [
      "python",
      "pyfiles",
      "pyvenv",
      "pylogging"
    ],
    "flow": {
      "title": "Uma transformação confiável deixa seus limites visíveis",
      "shape": "flow",
      "labels": [
        [
          "Entrada",
          "document"
        ],
        [
          "Contrato",
          "shield"
        ],
        [
          "Função",
          "tool"
        ],
        [
          "Resultado",
          "chart"
        ]
      ],
      "links": [
        "validar",
        "transformar",
        "interpretar"
      ],
      "steps": [
        [
          "Defina",
          "O exercício espera uma lista de eventos com usuário e status."
        ],
        [
          "Valide",
          "Um campo ausente deve ser rejeitado ou contabilizado conforme a regra declarada."
        ],
        [
          "Calcule",
          "A função separa contagem, taxa e ausência de amostras."
        ],
        [
          "Explique",
          "A saída informa unidades e registros excluídos, sem expor dados privados."
        ]
      ]
    },
    "sketch": [
      [
        "Total igual a zero",
        "Sem amostras",
        "Resultado ausente"
      ],
      [
        "Total positivo",
        "Cálculo definido",
        "Taxa interpretável"
      ],
      "Sem amostras não significa taxa zero. Preservar essa diferença evita um relatório que pareça saudável por falta de dados."
    ],
    "challenge": [
      "Uma função divide eventos negados pelo total. Como tratar total igual a zero?",
      [
        "Retornar um estado explícito de ausência de dados",
        "Correto. A taxa não foi medida e deve ser apresentada como indisponível."
      ],
      [
        "Retornar zero sem observação",
        "Isso confunde falta de amostras com uma taxa medida de zero."
      ]
    ]
  },
  {
    "id": 339,
    "slug": "cheatsheet-sql",
    "min": 16,
    "lead": "SQL fica mais previsível quando você sabe qual conjunto de linhas pretende produzir. Esta consulta rápida combina comandos, perguntas de validação e cuidados com operações que alteram dados em PostgreSQL.",
    "goal": "Retomar seleção, filtros, joins, agregação e transações e conferir escopo antes de transformar uma consulta em uma alteração.",
    "sections": [
      {
        "title": "Comece pela conexão e pelo conjunto esperado",
        "text": "Antes de consultar ou alterar, confirme usuário e banco. Um terminal conectado ao ambiente errado pode aceitar uma instrução perfeitamente válida e produzir um efeito indesejado. Escolha colunas explícitas e limite a saída quando o objetivo é explorar uma amostra.\n\nA ordem lógica de construção do resultado ajuda a raciocinar, mas não descreve uma sequência física universal do banco. O otimizador pode escolher caminhos diferentes preservando a semântica. Se houver uma investigação de performance, use dados e planos do ambiente apropriado, em vez de supor que um SELECT curto faz pouco trabalho.",
        "code": "SELECT current_user, current_database();\nSELECT id, resultado\nFROM eventos\nWHERE resultado = 'negado'\nORDER BY id\nLIMIT 20;"
      },
      {
        "title": "Filtros, NULL e intervalos exigem precisão",
        "text": "Use IS NULL para ausência e pense no que o desconhecido significa para a pergunta. Uma condição `coluna <> 'valor'` não inclui automaticamente linhas em que coluna é NULL. Em uma análise, isso pode omitir justamente os registros incompletos que você precisava investigar.\n\nPara períodos consecutivos, prefira início inclusivo e fim exclusivo quando esse for o modelo escolhido. Declare o fuso e o tipo de timestamp. Em texto, comparações e ordenação podem depender de collation e regras do banco. Não presuma que todos os ambientes tratam acentos e maiúsculas de forma igual.",
        "code": "SELECT id, ocorrido_em\nFROM eventos\nWHERE ocorrido_em >= TIMESTAMPTZ '2026-01-01 00:00:00+00'\n  AND ocorrido_em <  TIMESTAMPTZ '2026-01-02 00:00:00+00'\n  AND origem IS NULL;"
      },
      {
        "title": "Conte depois de entender as relações",
        "text": "COUNT(*) conta linhas. COUNT(campo) ignora valores nulos daquele campo. Após um join 1:N, a quantidade de linhas pode crescer, o que afeta contagens e somas. Um DISTINCT pode reduzir repetições visíveis sem corrigir a pergunta errada.\n\nMonte um exemplo com dois usuários e três eventos. Preveja o resultado antes de executar o join. Ao usar LEFT JOIN, examine se o filtro da tabela direita pertence à condição de associação ou ao conjunto final. A posição muda o tratamento das linhas sem correspondência.",
        "code": "SELECT u.id, COUNT(e.id) AS negados\nFROM usuarios AS u\nLEFT JOIN eventos AS e\n  ON e.usuario_id = u.id AND e.resultado = 'negado'\nGROUP BY u.id\nORDER BY u.id;"
      },
      {
        "title": "Alterações precisam de uma prévia e de uma saída segura",
        "text": "Antes de UPDATE ou DELETE, escreva um SELECT com o mesmo escopo e confira as linhas. Em PostgreSQL, RETURNING permite observar os registros alterados. Dentro de uma transação, você pode inspecionar o efeito e usar ROLLBACK no laboratório. Isso não desfaz efeitos externos que a aplicação já produziu.\n\nUma prévia não elimina concorrência entre a leitura e a alteração. Invariantes podem exigir uma condição na própria operação, locks ou outro controle transacional. Use dados descartáveis para aprender e siga o procedimento de revisão da equipe para qualquer mudança real.",
        "code": "BEGIN;\nSELECT id, revisado FROM eventos WHERE id = 42;\nUPDATE eventos SET revisado = TRUE WHERE id = 42\nRETURNING id, revisado;\nROLLBACK;\n-- No laboratório, a mudança acima não é confirmada"
      },
      {
        "title": "Constraints e permissões protegem intenções diferentes",
        "text": "Uma chave primária identifica linhas. Unicidade, NOT NULL, CHECK e chaves estrangeiras expressam regras sobre o estado permitido do dado. Elas não decidem automaticamente qual usuário da aplicação pode ver um registro. Autorização e isolamento de tenant precisam de um desenho correspondente.\n\nA role usada pela aplicação deve ter somente as operações necessárias. Migrações podem usar uma identidade diferente da rotina de leitura e escrita. Consultas com valores externos devem ser parametrizadas pelo driver. Um schema correto e uma conta com poucos privilégios reduzem impacto, mas não tornam seguro concatenar entradas na query."
      },
      {
        "title": "Use a referência como índice de decisões",
        "text": "A tabela pesquisável permite retomar sintaxe, mas cada trecho precisa ser adaptado ao banco e ao contrato do projeto. Os exemplos usam PostgreSQL. Tipos, paginação, funções e comportamento de isolamento podem variar em outros SGBDs. Registre essa diferença quando compartilhar uma solução.\n\nAo encerrar uma análise, guarde a pergunta, o período, a consulta sanitizada e a interpretação. Não exporte dados pessoais sem necessidade. Para grandes volumes, valide o plano e a carga no ambiente autorizado. Uma consulta de auditoria também consome recursos e precisa de limites operacionais."
      }
    ],
    "takeaways": [
      "Confirme a conexão antes de consultar ou alterar.",
      "Cardinalidade, NULL e posição dos filtros mudam o resultado.",
      "Prévia, transação e autorização se complementam e têm limites próprios."
    ],
    "refs": [
      "pg",
      "pgclient",
      "pgroles",
      "injection"
    ],
    "flow": {
      "title": "Uma alteração começa com uma pergunta verificável",
      "shape": "loop",
      "labels": [
        [
          "Escopo",
          "search"
        ],
        [
          "Prévia",
          "document"
        ],
        [
          "Transação",
          "database"
        ],
        [
          "Validação",
          "check"
        ]
      ],
      "links": [
        "selecionar",
        "alterar",
        "inspecionar",
        "registrar"
      ],
      "steps": [
        [
          "Delimite",
          "A mudança deve alcançar somente um conjunto de eventos fictícios."
        ],
        [
          "Confira",
          "Um SELECT mostra as linhas esperadas antes da operação."
        ],
        [
          "Execute",
          "A operação acontece em uma transação do laboratório com condições explícitas."
        ],
        [
          "Valide",
          "RETURNING mostra o efeito e ROLLBACK permite encerrar o teste sem confirmação."
        ]
      ]
    },
    "sketch": [
      [
        "Join 1:N",
        "Mais linhas",
        "Agregação pode crescer"
      ],
      [
        "Pergunta definida",
        "Cardinalidade conferida",
        "Resultado explicável"
      ],
      "Uma soma errada pode nascer da multiplicação de linhas. DISTINCT não substitui a revisão da relação e da pergunta."
    ],
    "challenge": [
      "Um join duplicou a soma de pedidos. Qual o próximo passo?",
      [
        "Entender a cardinalidade antes de agregar",
        "Correto. Verifique quais relações multiplicam as linhas e agregue no nível correspondente à pergunta."
      ],
      [
        "Adicionar DISTINCT em qualquer lugar",
        "Isso pode esconder repetições sem corrigir o valor ou a semântica da consulta."
      ]
    ]
  }
]);
  add([
  {
    "id": 375,
    "slug": "fundamentos-de-computacao",
    "min": 20,
    "lead": "Uma API ficou lenta, mas a CPU quase não trabalha. Antes de trocar a máquina, você precisa descobrir onde a requisição passa o tempo. CPU, memória, disco e rede têm limites diferentes, e cada métrica responde a uma parte da investigação.",
    "goal": "Relacionar recursos e complexidade com sintomas observáveis, usando um modelo didático de gargalos sem transformar estimativas em benchmarks.",
    "sections": [
      {
        "title": "CPU, cores e processos executam o trabalho",
        "text": "A CPU executa instruções, e cores permitem trabalho em paralelo dentro dos limites do programa e do sistema. Um processo reúne um espaço de endereçamento e recursos, enquanto threads compartilham parte desse estado e precisam coordenar acessos. Mais cores ajudam quando existe trabalho paralelo que não está bloqueado por outra dependência.\n\nEm uma API, interpretar JSON, comprimir uma resposta e verificar uma assinatura consomem CPU. Esperar uma leitura de disco ou resposta de banco é outra situação. A utilização agregada pode esconder um core saturado, limites de container ou espera por lock. Observe o recurso no escopo em que a aplicação realmente executa."
      },
      {
        "title": "Memória tem hierarquia, capacidade e localidade",
        "text": "Registradores, caches de CPU e RAM têm capacidades e custos de acesso diferentes. Localidade temporal significa reutilizar algo acessado recentemente. Localidade espacial significa aproveitar dados próximos. Um algoritmo que percorre dados de forma previsível pode usar a hierarquia de memória de modo diferente de outro que salta entre endereços.\n\nMemória ocupada não equivale automaticamente a vazamento. Sistemas mantêm caches úteis, mas pressão de memória pode causar coleta mais frequente, paginação ou encerramento de processos. Investigue crescimento, working set e limite configurado. Guardar todo um arquivo de eventos em uma lista é simples, enquanto processá-lo incrementalmente reduz a memória necessária quando a regra permite."
      },
      {
        "title": "Disco e I/O exigem observar padrão de acesso",
        "text": "Armazenamento persistente conserva dados após o encerramento do processo conforme as garantias do dispositivo e do sistema. HDD e SSD têm mecanismos físicos diferentes, mas desempenho também depende de tamanho das operações, profundidade de fila e padrão sequencial ou aleatório. IOPS mede operações por segundo, e throughput mede volume por unidade de tempo.\n\nMil leituras pequenas e uma leitura grande não têm necessariamente o mesmo custo, mesmo que transfiram bytes semelhantes. Escritas confirmadas dependem do caminho de persistência e das garantias escolhidas. Não use uma tabela de latências genérica como promessa para sua aplicação. Meça o ambiente e o workload que você pretende operar."
      },
      {
        "title": "Um gargalo é o limite do caminho atual",
        "text": "CPU-bound descreve um trabalho limitado principalmente por processamento. I/O-bound descreve espera dominante por operações de entrada e saída. Rede, memória, locks e pools também podem limitar o sistema. Um recurso com baixa utilização não inocenta os outros, e aumentar capacidade no lugar errado mantém o problema.\n\nNo cenário didático, a API espera uma consulta e a CPU fica ociosa. Investigue latência da dependência, fila e quantidade de conexões antes de comprar mais cores. Quando a demanda ultrapassa a taxa de atendimento, a fila tende a crescer. Latência, throughput e utilização devem ser interpretados juntos, em um intervalo e sob uma carga definidos."
      },
      {
        "title": "Complexidade descreve crescimento, não segundos",
        "text": "O(1), O(log n), O(n), O(n log n) e O(n²) expressam ordens de crescimento assintótico. Elas não fornecem um tempo de execução real nem uma comparação universal entre implementações. Constantes, tamanho dos dados, localidade e custos de I/O continuam importantes. Um algoritmo melhor assintoticamente pode ter overhead maior em uma entrada pequena.\n\nCompare procurar um identificador percorrendo todos os eventos com construir um índice adequado ao acesso. O índice reduz trabalho em certas consultas, mas custa memória, armazenamento e atualização. Na ferramenta, aumente n e observe as curvas. Interprete as contagens como um modelo matemático de crescimento, sem atribuir milissegundos a operações abstratas."
      },
      {
        "title": "Capacidade precisa de hipótese, medição e margem",
        "text": "Comece com uma carga conhecida, um conjunto de dados representativo e métricas por recurso. Defina unidades e registre o que fica fora do teste. Se a simulação indicar disco limitante, isso é uma hipótese para investigar e não um diagnóstico automático de produção. O modelo simplifica interação entre recursos, agendamento e variação temporal.\n\nNa segurança, limites também ajudam a conter abuso e falhas. Tamanho de entrada, duração de consulta e concorrência precisam de orçamentos. Um arquivo enorme pode esgotar memória mesmo sem explorar um bug de linguagem. Planeje comportamento de rejeição e degradação para preservar as funções prioritárias quando algum recurso se aproximar do limite."
      }
    ],
    "takeaways": [
      "Observe o recurso e o escopo que a aplicação realmente utiliza.",
      "Fila, utilização, latência e throughput precisam ser relacionados.",
      "Complexidade descreve crescimento e exige medição para virar uma estimativa de tempo."
    ],
    "refs": [
      "os",
      "monitoring"
    ],
    "flow": {
      "title": "Uma requisição encontra recursos com limites distintos",
      "shape": "flow",
      "labels": [
        [
          "CPU",
          "tool"
        ],
        [
          "Memória",
          "cache"
        ],
        [
          "Disco",
          "database"
        ],
        [
          "Rede",
          "server"
        ]
      ],
      "links": [
        "estado",
        "persistência",
        "comunicação"
      ],
      "steps": [
        [
          "Processe",
          "Parsing e validação usam CPU, mas a utilização pode se concentrar em poucos cores."
        ],
        [
          "Armazene",
          "O working set precisa caber nos limites do processo e do ambiente."
        ],
        [
          "Espere",
          "I/O tem fila, padrão de acesso e custo de persistência que afetam a latência."
        ],
        [
          "Meça",
          "O caminho completo depende também de transferência e latência da rede."
        ]
      ]
    },
    "sketch": [
      [
        "CPU ociosa",
        "Espera por I/O",
        "Investigar dependência"
      ],
      [
        "CPU saturada",
        "Trabalho computacional",
        "Investigar processamento"
      ],
      "O mesmo sintoma de lentidão pode ter causas distintas. A próxima medição deve responder à hipótese do caminho observado."
    ],
    "challenge": [
      "CPU ociosa, fila de disco crescente e latência maior. Qual a primeira investigação?",
      [
        "Padrão de I/O e capacidade da dependência",
        "Correto. Os sinais apontam uma hipótese de espera por I/O, que precisa ser confirmada no contexto."
      ],
      [
        "Adicionar cores sem medir mais nada",
        "Mais cores não resolve necessariamente uma espera por disco ou uma dependência saturada."
      ]
    ]
  },
  {
    "id": 377,
    "slug": "fundamentos-de-redes",
    "min": 21,
    "lead": "Ao abrir um site, o navegador precisa encontrar um endereço, estabelecer comunicação e trocar dados por vários equipamentos. Uma falha em DNS parece diferente de uma conexão recusada, e uma rede rápida em volume pode continuar lenta na primeira resposta.",
    "goal": "Percorrer DNS, IP, portas e transporte, distinguir banda de latência e interpretar falhas por camada.",
    "sections": [
      {
        "title": "Camadas ajudam a localizar responsabilidades",
        "text": "OSI e TCP/IP são modelos para organizar funções de comunicação. A aplicação produz dados, o transporte oferece mecanismos como portas e entrega, a camada de rede encaminha pacotes IP e o enlace cuida de um trecho de comunicação. Encapsulamento significa que uma unidade carrega dados e metadados da camada superior.\n\nOs modelos não são um mapa exato de cada biblioteca ou equipamento real. Use-os para formular perguntas. O nome foi resolvido? O endereço é alcançável? A porta aceita conexão? O protocolo de aplicação recebeu uma resposta? Essa separação evita tratar qualquer problema de rede como uma falha de DNS."
      },
      {
        "title": "IP identifica interfaces e portas identificam destinos de transporte",
        "text": "IPv4 e IPv6 têm formatos e espaços de endereço diferentes. Uma sub-rede define um agrupamento conforme um prefixo e participa das decisões de roteamento. O endereço usado na internet pode ser diferente do endereço interno de uma máquina. NAT traduz endereços e, em muitos cenários, portas, mas não substitui uma política completa de segurança.\n\nUma porta TCP ou UDP ajuda a direcionar tráfego a um serviço. Um processo pode escutar somente no loopback, em uma interface específica ou em vários endereços. Expor uma porta exige considerar endereço de escuta, publicação, firewall e autenticação. O número da porta por si só não comprova qual aplicação está realmente atendendo."
      },
      {
        "title": "DNS liga nomes a informações, com cache e TTL",
        "text": "O resolvedor busca registros para um nome, possivelmente consultando hierarquia e caches. A e AAAA associam nomes a endereços, CNAME indica um alias e outros registros cumprem funções próprias. TTL orienta quanto tempo uma resposta pode permanecer em cache, dentro do comportamento do resolvedor e da política aplicada.\n\nNo laboratório, uma resposta em cache evita parte da resolução, mas não elimina a conexão com o serviço. Uma mudança de DNS pode levar tempo para se refletir entre clientes. Diferencie nome inexistente, falha temporária de resolução e endereço antigo em cache. Também não confunda conhecer um endereço com ter autorização para acessar o serviço."
      },
      {
        "title": "TCP e UDP oferecem contratos diferentes",
        "text": "TCP fornece um fluxo de bytes ordenado e mecanismos de confiabilidade e controle de congestionamento. O estabelecimento clássico usa um handshake, e perdas podem exigir retransmissões que afetam a latência observada. TCP não preserva fronteiras das mensagens da aplicação, então o protocolo superior precisa definir como interpretar o fluxo.\n\nUDP transporta datagramas sem oferecer por si só o mesmo contrato de entrega e ordenação. Aplicações podem construir garantias adicionais sobre ele. QUIC, utilizado por HTTP/3, é um exemplo de protocolo com mecanismos próprios sobre UDP. Escolher UDP não significa que o sistema inteiro abandona confiabilidade, e escolher TCP não garante que uma operação de negócio foi concluída."
      },
      {
        "title": "Banda, RTT e transmissão medem aspectos diferentes",
        "text": "Bandwidth descreve capacidade de transferência por tempo. RTT mede o tempo de uma ida e volta. Latência de aplicação também inclui processamento, filas e dependências. Uma conexão com grande capacidade pode demorar na primeira resposta quando o caminho tem RTT elevado ou várias etapas sequenciais.\n\nNo cálculo ideal, tempo de transmissão é bits divididos por bits por segundo. Converta bytes para bits e declare unidades SI ou IEC. Rodadas sequenciais de protocolo podem acrescentar RTT, mas não some um RTT por pacote de forma automática. Congestionamento, perdas, limites do servidor e overhead tornam a transferência real diferente do limite ideal."
      },
      {
        "title": "Firewalls e proxies alteram o caminho da requisição",
        "text": "Um firewall aplica regras sobre tráfego conforme suas capacidades e configuração. Um proxy recebe uma comunicação em nome de um cliente, enquanto um reverse proxy atende na frente de serviços. Balanceamento, terminação TLS e limites podem acontecer nessa camada, criando novos pontos de observação e falha.\n\nNo Packet Journey, modifique latência, perda e cache e acompanhe as etapas. O modelo é didático e não implementa uma pilha de rede completa. Para diagnosticar um sistema real, correlacione resolução, conexão, transporte e aplicação. Uma resposta recusada, um timeout e um erro HTTP revelam situações distintas e exigem evidências diferentes."
      }
    ],
    "takeaways": [
      "Use camadas para localizar a próxima pergunta de diagnóstico.",
      "TCP entrega um fluxo e não comprova sucesso de uma operação de negócio.",
      "Banda e RTT influenciam o tempo de formas diferentes."
    ],
    "refs": [
      "dns",
      "tcp",
      "http"
    ],
    "flow": {
      "title": "O endereço é só uma etapa da viagem",
      "shape": "flow",
      "labels": [
        [
          "Nome DNS",
          "search"
        ],
        [
          "Endereço IP",
          "document"
        ],
        [
          "Transporte",
          "server"
        ],
        [
          "Aplicação",
          "check"
        ]
      ],
      "links": [
        "resolver",
        "conectar",
        "responder"
      ],
      "steps": [
        [
          "Resolva",
          "O cliente consulta um nome e recebe registros ou um erro de resolução."
        ],
        [
          "Encaminhe",
          "Roteamento e endereços orientam o trânsito até a interface de destino."
        ],
        [
          "Transporte",
          "TCP ou outro protocolo aplica seu contrato sobre os dados trocados."
        ],
        [
          "Interprete",
          "A aplicação valida a operação e produz uma resposta com sua própria semântica."
        ]
      ]
    },
    "sketch": [
      [
        "Muita banda",
        "RTT elevado",
        "Espera por rodadas"
      ],
      [
        "Cache DNS",
        "Menos resolução",
        "Conexão ainda necessária"
      ],
      "Aumentar a capacidade de transferência não elimina o custo de etapas sequenciais nem substitui o processamento da aplicação."
    ],
    "challenge": [
      "Uma conexão transfere arquivos rápido, mas a primeira resposta demora. O que investigar?",
      [
        "RTT e etapas sequenciais de resolução e conexão",
        "Correto. Boa banda não garante baixa latência de início ou de aplicação."
      ],
      [
        "Concluir que a banda é baixa em qualquer situação",
        "O sintoma não sustenta essa conclusão e exige separar capacidade de transferência e latência."
      ]
    ]
  },
  {
    "id": 378,
    "slug": "http-e-comunicacao-tempo-real",
    "min": 21,
    "lead": "Uma tela de notificações e um chat parecem exigir a mesma atualização imediata. Os padrões de comunicação, porém, diferem em direção das mensagens, frequência, reconexão e custo de manter conexões abertas.",
    "goal": "Comparar versões de HTTP e alternativas de tempo real sob as mesmas hipóteses, considerando identidade, falhas e comportamento de reconexão.",
    "sections": [
      {
        "title": "HTTP organiza mensagens com semântica própria",
        "text": "Uma requisição inclui método, alvo, headers e, quando aplicável, corpo. A resposta combina status, headers e representação. Métodos seguros e idempotentes expressam expectativas sobre a operação, não uma garantia de que o código foi implementado corretamente. Cookies e headers também transportam estado e identidade conforme o desenho da aplicação.\n\nConexões persistentes permitem reutilizar um caminho de comunicação em vez de estabelecer tudo novamente para cada mensagem. Isso não torna a sessão de usuário equivalente à conexão de transporte. Uma sessão pode sobreviver a várias conexões, e uma conexão pode carregar muitas operações com controles próprios."
      },
      {
        "title": "HTTP/1.1, HTTP/2 e HTTP/3 mudam o transporte das mensagens",
        "text": "HTTP/1.1 oferece conexões persistentes, mas clientes costumam recorrer a múltiplas conexões para atender recursos concorrentes. HTTP/2 multiplexa streams em uma conexão TCP e introduz mecanismos como compressão de headers. Uma perda no transporte TCP ainda pode afetar o progresso observado por streams que compartilham o fluxo.\n\nHTTP/3 usa QUIC sobre UDP e oferece streams com mecanismos próprios de confiabilidade e controle. Isso altera alguns efeitos de bloqueio, mas não remove congestionamento, limites de processamento ou falhas de aplicação. A escolha efetiva depende do suporte entre cliente, rede e servidor. O protocolo mais novo não garante uma redução universal de latência."
      },
      {
        "title": "HTTPS protege transporte e exige validação de identidade",
        "text": "HTTPS combina HTTP com proteção TLS. Certificados e validação do nome ajudam o cliente a verificar o servidor esperado, e o protocolo protege confidencialidade e integridade da comunicação conforme suas propriedades. SSL é uma tecnologia histórica, embora o nome ainda apareça informalmente em interfaces e conversas.\n\nTLS não torna uma aplicação confiável nem autoriza um usuário a ler qualquer recurso. Confira renovação, terminação no proxy e o trecho entre proxy e serviço. Não desative a validação de certificados como correção de um erro. Descubra se o problema é nome, cadeia, relógio ou configuração do ambiente."
      },
      {
        "title": "Polling, long polling e SSE atendem necessidades diferentes",
        "text": "Polling faz consultas periódicas mesmo quando não há novidade. Sob uma hipótese uniforme e sem sincronização, a espera média até a próxima consulta é aproximadamente metade do intervalo. Long polling mantém a requisição pendente até um evento ou timeout, e o cliente estabelece uma nova conforme o contrato.\n\nSSE oferece um fluxo de eventos do servidor para o cliente por HTTP. É uma opção natural para notificações unidirecionais quando seu ambiente suporta o padrão. Reconexão e identificação de eventos ajudam a retomar a leitura, mas a aplicação precisa definir retenção e o que acontece quando o intervalo perdido já não está disponível.",
        "rows": [
          [
            "Alternativa",
            "Direção principal",
            "Cuidado operacional"
          ],
          [
            "Polling",
            "Cliente solicita periodicamente",
            "Tráfego mesmo sem novos eventos"
          ],
          [
            "Long polling",
            "Servidor responde quando há evento ou limite",
            "Renovação e timeouts intermediários"
          ],
          [
            "SSE",
            "Servidor envia eventos ao cliente",
            "Retomada, retenção e limites de conexão"
          ],
          [
            "WebSocket",
            "Comunicação bidirecional",
            "Autorização, heartbeat e reconexão"
          ]
        ]
      },
      {
        "title": "WebSocket exige um contrato além de manter a conexão",
        "text": "WebSocket permite comunicação bidirecional persistente após o estabelecimento do protocolo. Isso é útil para chat e colaboração, mas a aplicação ainda define formato, confirmação, ordenação e controle de fluxo. Uma conexão aberta não comprova que o usuário continua autorizado a qualquer canal.\n\nValide origem conforme o modelo de cliente, autentique a sessão e autorize assinaturas e mensagens. Defina limites de tamanho e taxa e uma política para expiração e revogação. Em perda de conexão, use backoff e reconciliação de estado. Reconectar todos os clientes ao mesmo tempo pode criar uma carga adicional durante um incidente."
      },
      {
        "title": "Compare sob as mesmas hipóteses e observe o usuário",
        "text": "Na timeline, mantenha o mesmo número de clientes, frequência de eventos e tamanho de mensagem ao trocar o protocolo. O resultado é um modelo didático de chamadas, conexões e espera. Ele não representa todos os headers, detalhes de implementação ou limites de intermediários reais.\n\nEscolha pelo fluxo de produto. Notificações de status podem usar SSE, enquanto uma interação bidirecional frequente pode justificar WebSocket. Polling pode ser suficiente para baixa frequência e requisitos modestos. Teste reconexão, cliente em segundo plano, proxy com timeout e retomada após perda. A experiência precisa continuar coerente mesmo quando a conexão cai."
      }
    ],
    "takeaways": [
      "Sessão, conexão e operação são estados distintos.",
      "Compare protocolos com a mesma carga e hipóteses explícitas.",
      "Reconexão e autorização fazem parte do desenho de tempo real."
    ],
    "refs": [
      "http",
      "tls",
      "ws",
      "sse"
    ],
    "flow": {
      "title": "A conexão cai, mas o produto precisa se recuperar",
      "shape": "loop",
      "labels": [
        [
          "Cliente",
          "user"
        ],
        [
          "Conexão",
          "server"
        ],
        [
          "Evento",
          "event"
        ],
        [
          "Retomada",
          "check"
        ]
      ],
      "links": [
        "estabelecer",
        "entregar",
        "confirmar",
        "reconciliar"
      ],
      "steps": [
        [
          "Conecte",
          "O cliente estabelece um canal com identidade e permissões definidas."
        ],
        [
          "Entregue",
          "O servidor envia eventos conforme o contrato escolhido."
        ],
        [
          "Interrompa",
          "Uma perda de rede deixa o cliente sem saber se recebeu todos os eventos."
        ],
        [
          "Retome",
          "O cliente reconecta com controle de carga e reconcilia o estado conforme retenção e identificadores."
        ]
      ]
    },
    "sketch": [
      [
        "Evento ocorreu",
        "Próximo polling",
        "Espera até consulta"
      ],
      [
        "Conexão interrompida",
        "Reconexão controlada",
        "Retomada ou sincronização"
      ],
      "Tempo real inclui o caminho de recuperação. O protocolo de transporte não define sozinho como recuperar eventos perdidos."
    ],
    "challenge": [
      "Notificações só precisam ir do servidor para o navegador. Qual alternativa vale comparar?",
      [
        "SSE, considerando suporte e retomada",
        "Correto. A direção unidirecional combina com o padrão, mas limites e recuperação ainda precisam de validação."
      ],
      [
        "WebSocket é sempre obrigatório",
        "A necessidade de tempo real não impõe uma única tecnologia. O fluxo e as restrições orientam a escolha."
      ]
    ]
  }
]);
  add([
  {
    "id": 407,
    "slug": "alta-disponibilidade-e-disaster-recovery",
    "min": 22,
    "lead": "Um serviço pode continuar respondendo depois de perder dados. Também pode ter todos os dados preservados e ficar horas indisponível. Disponibilidade, durabilidade e recuperação precisam de metas distintas e testes que mostrem o que realmente pode ser restaurado.",
    "goal": "Definir SLIs e SLOs, separar RTO de RPO e comparar estratégias de recuperação usando hipóteses explícitas.",
    "sections": [
      {
        "title": "Disponibilidade não conta toda a história",
        "text": "Disponibilidade descreve a capacidade de atender conforme um critério definido em uma janela. Confiabilidade envolve o comportamento correto ao longo do tempo. Durabilidade trata da preservação dos dados conforme as garantias adotadas. Um endpoint que responde 200 com conteúdo incorreto não deveria ser classificado automaticamente como saudável.\n\nEscolha a perspectiva do usuário e a operação medida. Um painel pode funcionar enquanto o checkout falha. Falhas de identidade, DNS ou dependências podem afetar muitos componentes ao mesmo tempo. Redundância ajuda quando remove um ponto de falha relevante, mas também acrescenta coordenação e novas condições de erro."
      },
      {
        "title": "SLI, SLO e SLA precisam de definições verificáveis",
        "text": "SLI é o indicador que você mede. SLO é o objetivo associado a esse indicador e a uma janela. SLA é um compromisso contratual com condições e consequências próprias. Os números podem se relacionar, mas não devem ser usados como sinônimos. Defina o que é uma requisição elegível e quais respostas contam como boas.\n\nDisponibilidade por tempo e por requisições responde a perguntas diferentes. No modo temporal, um SLO de 99,9% em 30 dias permite 43,2 minutos de indisponibilidade sob a definição adotada. No modo por requisições, o orçamento depende do total elegível. Não converta um para outro sem hipóteses sobre distribuição e volume de tráfego."
      },
      {
        "title": "Error budget orienta decisões e exige contexto",
        "text": "O orçamento de erro representa a fração de falha permitida pelo objetivo. Incidentes consomem esse orçamento conforme o indicador escolhido. Consumo rápido pede investigação e pode orientar a redução de mudanças arriscadas. A política de ação deve ser combinada pela equipe, não inferida de um número isolado.\n\nMTTF, MTBF e MTTR resumem aspectos de falha e recuperação conforme uma convenção. Explicite se MTTR significa reparar, recuperar ou responder no seu relatório. Médias podem esconder incidentes extremos. Preserve distribuições e causas contribuintes quando for necessário entender o risco operacional e a experiência do usuário."
      },
      {
        "title": "RTO e RPO respondem a duas perdas diferentes",
        "text": "RTO é o objetivo de tempo para recuperar a operação. RPO é o objetivo de ponto de recuperação, relacionado à perda de dados aceitável no tempo. Um serviço pode exigir retorno em uma hora e admitir perda de até cinco minutos. Essa combinação precisa ser validada por restauração, não apenas escrita em documentação.\n\nBackups full, incremental e differential mudam os conjuntos necessários e o esforço de recuperação. Point-in-Time Recovery depende de uma base e dos registros necessários para alcançar o ponto escolhido, conforme o banco. Replicação não substitui backup porque uma exclusão lógica ou alteração incorreta pode se propagar rapidamente. Proteja também o acesso e a integridade das cópias.",
        "rows": [
          [
            "Meta",
            "Pergunta",
            "Exemplo fictício"
          ],
          [
            "RTO",
            "Quanto tempo a operação pode levar para voltar?",
            "Até 60 minutos"
          ],
          [
            "RPO",
            "Até que ponto os dados precisam ser recuperados?",
            "Perda máxima de 5 minutos"
          ],
          [
            "Teste de restauração",
            "A cópia é utilizável no processo real?",
            "Recuperar e conferir invariantes em ambiente isolado"
          ]
        ]
      },
      {
        "title": "Estratégias de DR trocam custo, prontidão e complexidade",
        "text": "Backup e restore tende a depender mais do tempo de provisionar e restaurar. Pilot light mantém uma base mínima para expansão. Warm standby mantém uma capacidade preparada, normalmente reduzida. Active-active distribui atendimento por ambientes ativos, mas exige resolver dados, roteamento e falhas correlacionadas. Essas descrições são modelos, e a implementação varia.\n\nMulti-AZ e multi-region podem reduzir determinados domínios de falha, mas identidade, controle, configuração e fornecedores ainda podem ser compartilhados. Calcular disponibilidade de componentes em série ou paralelo exige hipóteses, inclusive independência. Não multiplique porcentagens como se todas as falhas fossem independentes em qualquer arquitetura."
      },
      {
        "title": "Teste a recuperação como uma operação completa",
        "text": "Um exercício útil define cenário, dados fictícios, ponto de falha e critérios de interrupção. Meça detecção, decisão, restauração, validação e retorno do tráfego. Confira integridade, permissões e efeitos externos pendentes. O cronômetro não termina somente porque o processo do banco iniciou.\n\nNa simulação, varie frequência de backup, atraso de replicação e tempo de restauração. O resultado é uma simplificação para comparar metas, não uma garantia de recuperação real. Registre as etapas que dependem de pessoas, credenciais ou fornecedores e atribua responsáveis. Uma estratégia só é operacional quando a equipe consegue executá-la e demonstrar o resultado."
      }
    ],
    "takeaways": [
      "Meça disponibilidade pela operação e pela perspectiva definidas.",
      "RTO mede tempo de retorno e RPO orienta o ponto dos dados.",
      "Backup e redundância precisam de testes de recuperação e hipóteses de falha."
    ],
    "refs": [
      "slo",
      "dr",
      "pgbackup"
    ],
    "flow": {
      "title": "Recuperar exige dados, operação e validação",
      "shape": "flow",
      "labels": [
        [
          "Incidente",
          "event"
        ],
        [
          "Ponto recuperável",
          "database"
        ],
        [
          "Restauração",
          "tool"
        ],
        [
          "Serviço validado",
          "check"
        ]
      ],
      "links": [
        "determinar RPO",
        "recuperar",
        "medir RTO"
      ],
      "steps": [
        [
          "Detecte",
          "A operação crítica fica indisponível e o procedimento de recuperação é iniciado."
        ],
        [
          "Escolha",
          "A equipe identifica a cópia e os registros que atendem ao ponto de recuperação."
        ],
        [
          "Restaure",
          "O ambiente recebe dados, configuração e identidades necessários."
        ],
        [
          "Valide",
          "Integridade e operações são conferidas antes do retorno controlado do tráfego."
        ]
      ]
    },
    "sketch": [
      [
        "Última cópia utilizável",
        "Momento da falha",
        "Perda potencial de dados"
      ],
      [
        "Início da interrupção",
        "Recuperação e validação",
        "Retorno da operação"
      ],
      "As duas linhas representam dimensões distintas. RPO não mede o tempo necessário para a equipe restaurar o serviço."
    ],
    "challenge": [
      "O banco voltou em 40 minutos, mas perdeu 20 minutos de dados. RTO era 60 e RPO era 5 minutos. Qual resultado?",
      [
        "RTO atendido e RPO não atendido",
        "Correto. O tempo de retorno e o ponto dos dados devem ser avaliados separadamente."
      ],
      [
        "Tudo atendido porque voltou antes de uma hora",
        "O retorno foi rápido o suficiente, mas a perda de dados excedeu a meta definida."
      ]
    ]
  },
  {
    "id": 408,
    "slug": "identidade-e-controle-de-acesso",
    "min": 22,
    "lead": "Uma identidade autenticada não recebe acesso a todos os recursos. Uma API precisa decidir quem pode executar uma ação, sobre qual objeto e em qual contexto, inclusive depois de renovar um token ou trocar de tenant.",
    "goal": "Comparar sessões, JWT, OAuth e OIDC e construir decisões de acesso com negação por padrão e isolamento entre tenants.",
    "sections": [
      {
        "title": "Separe autenticação, autorização e identidade",
        "text": "Autenticação verifica o controle de um autenticador associado a uma identidade. Autorização decide uma ação sobre um recurso. IAM reúne processos e mecanismos para administrar identidades e seus acessos. Inclua pessoas, serviços, automações e contas de emergência, cada uma com um ciclo de vida conhecido.\n\nNo exemplo, Alice está autenticada e pertence ao tenant A. Um pedido pertence ao tenant B. A aplicação deve negar a leitura mesmo que Alice tenha um token válido e conheça o identificador. A decisão precisa ocorrer no servidor e usar atributos confiáveis, sem depender de um tenant_id escolhido livremente pelo cliente."
      },
      {
        "title": "Sessões e cookies precisam de proteção e encerramento",
        "text": "Em uma sessão server-side, o cliente costuma portar um identificador que referencia estado no servidor. Cookies podem usar atributos como Secure, HttpOnly e SameSite conforme o fluxo. Cada atributo tem finalidade e limites próprios, e as proteções contra CSRF dependem do mecanismo de autenticação e da forma de chamada.\n\nDefina expiração, renovação e revogação. Rotacione identificadores conforme o procedimento do sistema e reavalie ações sensíveis quando o risco justificar. Logout local e invalidação no servidor não são necessariamente a mesma operação. Se uma sessão for copiada, apagar o cookie de um navegador não garante que a cópia deixe de funcionar."
      },
      {
        "title": "JWT é um formato e precisa de validação contextual",
        "text": "Um JWT assinado pode permitir verificar integridade e autenticidade conforme o algoritmo e a chave esperados. Assinatura não cifra o payload. Quem obtém o token pode conseguir ler suas claims, por isso não coloque segredos ali. O consumidor precisa validar assinatura, emissor, audiência, tempo e finalidade conforme o contrato.\n\nNão aceite qualquer algoritmo indicado pelo token nem confie em claims antes da validação. Um access token de uma API não deve ser reaproveitado como prova de identidade para qualquer outra aplicação. A estratégia de revogação precisa considerar duração, estado e propagação. API keys também exigem escopo, armazenamento e rotação, especialmente para identidades de serviço."
      },
      {
        "title": "OAuth delega acesso e OIDC acrescenta identidade",
        "text": "OAuth 2.0 organiza delegação de autorização. OpenID Connect adiciona uma camada de identidade e um ID Token com finalidade específica. Não trate access token e ID Token como objetos intercambiáveis. O cliente e o servidor de recurso precisam conhecer o destinatário e o uso esperado de cada token.\n\nNo Authorization Code com PKCE, o fluxo liga a troca do código a um verificador mantido pelo cliente, conforme o protocolo. Ainda são necessários validação de redirecionamento e controles aplicáveis ao cliente e à sessão. Scopes limitam o tipo de acesso delegado, mas não substituem a autorização de cada objeto. Refresh tokens têm ciclo de vida e proteção próprios."
      },
      {
        "title": "RBAC e ABAC expressam decisões com contextos diferentes",
        "text": "RBAC associa permissões a papéis e papéis a identidades. ABAC considera atributos de sujeito, recurso, ação e contexto. Uma aplicação pode combinar ambos. O papel de analista pode permitir leitura, enquanto o atributo de tenant restringe quais registros estão no seu escopo.\n\nAdote negação por padrão e menor privilégio. Evite que a interface seja o único lugar onde a regra aparece. Teste endpoints, jobs e caminhos administrativos. Para um recurso compartilhado, defina precedência e conflitos das políticas. Uma regra de permissão ampla pode vencer uma restrição mal integrada se o mecanismo não tiver semântica clara.",
        "rows": [
          [
            "Sujeito",
            "Ação",
            "Recurso",
            "Decisão esperada"
          ],
          [
            "Alice, tenant A, leitora",
            "ler",
            "Pedido do tenant A",
            "Permitir se a política autorizar"
          ],
          [
            "Alice, tenant A, leitora",
            "alterar",
            "Pedido do tenant A",
            "Negar sem permissão de escrita"
          ],
          [
            "Alice, tenant A, leitora",
            "ler",
            "Pedido do tenant B",
            "Negar por isolamento"
          ]
        ]
      },
      {
        "title": "Teste o ciclo de vida, não apenas o login",
        "text": "Inclua criação, mudança de papel, saída de uma equipe, revogação, recuperação e credencial expirada. Uma pessoa removida pode continuar com um token válido até que o mecanismo efetivo bloqueie o acesso. Descubra essa janela e registre o comportamento esperado da aplicação.\n\nNa matriz interativa, altere papel, atributos e tenant e compare o resultado com uma política escrita. O laboratório usa dados fictícios e não é um mecanismo de autorização de produção. A evidência útil é a decisão explicada, com casos permitidos e proibidos e um responsável por revisar mudanças nas políticas."
      }
    ],
    "takeaways": [
      "Validade da identidade e permissão sobre o recurso são verificações distintas.",
      "Tokens precisam de finalidade, destinatário e ciclo de vida definidos.",
      "Teste isolamento de tenant, revogação e negação por padrão."
    ],
    "refs": [
      "identity",
      "auth",
      "jwt",
      "oauth",
      "oidc"
    ],
    "flow": {
      "title": "Uma decisão de acesso precisa de quatro peças",
      "shape": "flow",
      "labels": [
        [
          "Identidade",
          "user"
        ],
        [
          "Ação",
          "tool"
        ],
        [
          "Recurso",
          "database"
        ],
        [
          "Política",
          "shield"
        ]
      ],
      "links": [
        "solicitar",
        "selecionar",
        "avaliar"
      ],
      "steps": [
        [
          "Identifique",
          "O servidor valida a credencial e obtém atributos confiáveis da identidade."
        ],
        [
          "Descreva",
          "A operação define uma ação concreta, como ler ou alterar um pedido."
        ],
        [
          "Vincule",
          "O recurso possui proprietário, tenant e outros atributos relevantes."
        ],
        [
          "Decida",
          "A política combina contexto e permissões e nega o que não estiver autorizado."
        ]
      ]
    },
    "sketch": [
      [
        "Token válido",
        "Tenant A",
        "Pedido do tenant B"
      ],
      [
        "Identidade confirmada",
        "Vínculo incompatível",
        "Acesso negado"
      ],
      "Autenticação pode ter sucesso e a autorização deve negar. O ID conhecido pelo cliente não concede permissão."
    ],
    "challenge": [
      "Um JWT foi decodificado sem erro. O servidor já pode confiar nas claims?",
      [
        "Não, precisa validar assinatura e contexto esperado",
        "Correto. Decodificar o formato não verifica emissor, destinatário, validade ou integridade."
      ],
      [
        "Sim, porque JWT é sempre criptografado",
        "JWT assinado não cifra o payload, e o formato não substitui a validação."
      ]
    ]
  },
  {
    "id": 409,
    "slug": "seguranca-arquitetural",
    "min": 23,
    "lead": "Uma arquitetura segura começa por saber o que precisa proteger e onde a confiança muda. Desenhar cliente, gateway, serviço e banco é apenas o início. O modelo ganha utilidade quando você relaciona ativos, ameaças, controles e riscos que permanecem.",
    "goal": "Construir um threat model qualitativo, distinguir mecanismos criptográficos e escolher controles com finalidade e evidência verificáveis.",
    "sections": [
      {
        "title": "Desenhe ativos, fluxos e fronteiras de confiança",
        "text": "Security by Design incorpora requisitos e riscos nas decisões do sistema. Comece pelos ativos, como dados de clientes, credenciais e disponibilidade de uma operação. Identifique quem pode agir e por onde os dados passam. Uma fronteira de confiança existe onde mudam identidade, controle ou premissas de segurança.\n\nNo sistema fictício, navegador, gateway, serviço e banco têm responsabilidades diferentes. Um serviço interno pode receber dados não confiáveis de outra dependência, por isso interno não significa automaticamente seguro. Registre premissas e responsáveis. O desenho deve ser pequeno o suficiente para revisar e específico o suficiente para explicar uma operação real."
      },
      {
        "title": "Use STRIDE para formular perguntas sobre cada fluxo",
        "text": "STRIDE reúne categorias de ameaça como spoofing, tampering, repudiation, information disclosure, denial of service e elevation of privilege. Em português, pense em falsa identidade, alteração indevida, problemas de responsabilização, divulgação, negação de serviço e elevação de privilégio. As categorias ajudam a lembrar perguntas, sem gerar um inventário completo automaticamente.\n\nPara a leitura de um pedido, pergunte quem comprova a identidade, como o tenant é verificado e qual registro permite investigar a operação. Avalie impacto e probabilidade em uma escala declarada. Os valores são uma ferramenta qualitativa de decisão, não uma medida estatística de risco nem uma certificação do sistema."
      },
      {
        "title": "Criptografia, hashing e assinatura têm finalidades distintas",
        "text": "Criptografia protege confidencialidade quando chaves e mecanismos são adequados ao uso. TLS protege dados em trânsito dentro do caminho e das garantias configuradas. Criptografia em repouso protege determinada exposição do armazenamento, mas não bloqueia uma leitura autorizada por uma credencial roubada da aplicação.\n\nHashing transforma dados em um resumo e não é uma cifra reversível. Para senhas, use um mecanismo de derivação apropriado com parâmetros e salt conforme a plataforma, em vez de um hash rápido caseiro. Assinaturas verificam integridade e autenticidade conforme as chaves e o contexto. Gestão de chaves inclui geração, acesso, rotação e recuperação, além da escolha do algoritmo."
      },
      {
        "title": "Escolha controles que interrompam um caminho de risco",
        "text": "Validação de entrada verifica formato e regras, enquanto controle de acesso decide a operação permitida. Menor privilégio reduz capacidades de identidades e processos. Segmentação limita caminhos de comunicação. Defense in Depth combina controles com falhas diferentes para reduzir a dependência de um único mecanismo.\n\nZero Trust orienta a não conceder confiança implícita por localização de rede. Isso não significa inserir um produto específico em todo caminho. Uma política precisa de identidade, contexto e verificação adequados à operação. Firewalls, WAF e proteções contra DDoS têm escopos distintos e não corrigem sozinhos uma autorização de objeto ausente.",
        "rows": [
          [
            "Risco no exemplo",
            "Controle candidato",
            "Evidência a buscar"
          ],
          [
            "Leitura entre tenants",
            "Autorização no servidor",
            "Teste negativo com dois tenants"
          ],
          [
            "Segredo em log",
            "Minimização e mascaramento",
            "Teste da saída e revisão de retenção"
          ],
          [
            "Entrada excessiva",
            "Limites de tamanho e concorrência",
            "Resposta controlada sob limite"
          ],
          [
            "Conta com poder excessivo",
            "Escopo mínimo e revisão",
            "Permissões efetivas e teste de negação"
          ]
        ]
      },
      {
        "title": "Dados e segredos precisam de um ciclo de vida",
        "text": "Classifique o que o sistema recebe e mantenha somente o necessário para uma finalidade. Defina retenção, exclusão, acesso e recuperação. Um log de auditoria pode ser valioso para investigação e, ao mesmo tempo, expor dados se tiver leitores demais ou guardar corpos completos de requisições.\n\nSegredos devem chegar por um canal apropriado e ser acessíveis apenas aos consumidores necessários. Não os inclua em repositórios, imagens, URLs ou mensagens de erro. Em multi-tenant, teste também exportação, busca, cache e processamento assíncrono. O isolamento precisa acompanhar os dados por todo o caminho, não apenas pela tela principal."
      },
      {
        "title": "Registre risco residual e reavalie mudanças",
        "text": "Um controle reduz um risco sob determinadas condições. Ele pode falhar por configuração, implementação ou alteração de contexto. Registre o que permanece, quem aceita ou acompanha esse risco e qual evidência motivará nova revisão. Threat modeling é um processo de atualização, especialmente quando surgem integrações ou novas classes de dados.\n\nNo laboratório, altere fronteiras e controles e observe o diagnóstico qualitativo. O modelo não executa ataques e não substitui uma auditoria. Conclua com ações concretas, como adicionar um teste de tenant ou limitar uma identidade de serviço. Uma lista longa de produtos não demonstra que o caminho de risco foi interrompido."
      }
    ],
    "takeaways": [
      "Relacione cada ameaça a um ativo, um fluxo e uma fronteira.",
      "Controles têm finalidade e limites que precisam de evidência.",
      "Documente riscos residuais e reavalie mudanças de contexto."
    ],
    "refs": [
      "threat",
      "asvs",
      "zero",
      "owasp",
      "auth"
    ],
    "flow": {
      "title": "Do ativo ao risco que continua existindo",
      "shape": "loop",
      "labels": [
        [
          "Ativo",
          "database"
        ],
        [
          "Ameaça",
          "search"
        ],
        [
          "Controle",
          "shield"
        ],
        [
          "Risco residual",
          "document"
        ]
      ],
      "links": [
        "modelar",
        "mitigar",
        "validar",
        "reavaliar"
      ],
      "steps": [
        [
          "Identifique",
          "Pedidos e identidades fictícias são ativos com requisitos de confidencialidade e integridade."
        ],
        [
          "Modele",
          "Um fluxo entre tenants revela uma possível leitura indevida."
        ],
        [
          "Controle",
          "A aplicação impõe autorização e acrescenta um teste negativo."
        ],
        [
          "Reavalie",
          "Exportações, caches e jobs ainda precisam ser verificados para o mesmo isolamento."
        ]
      ]
    },
    "sketch": [
      [
        "Cliente não confiável",
        "Gateway",
        "Serviço e banco"
      ],
      [
        "Identidade validada",
        "Política de acesso",
        "Evidência de teste"
      ],
      "A fronteira visual indica uma pergunta de confiança. O controle precisa agir no caminho real e ser confirmado por uma evidência."
    ],
    "challenge": [
      "O banco está cifrado em repouso, mas a API retorna pedidos de outro tenant. O que corrigir?",
      [
        "O controle de acesso e o escopo da consulta",
        "Correto. Criptografia em repouso não decide quais registros a aplicação pode retornar."
      ],
      [
        "Somente trocar o algoritmo de criptografia",
        "A falha está no caminho autorizado de leitura e exige corrigir a decisão de acesso."
      ]
    ]
  }
]);
  add([
  {
    "id": 410,
    "slug": "observabilidade-logs-metrics-traces",
    "min": 22,
    "lead": "O usuário relata uma compra lenta, mas todas as máquinas parecem ativas. Para investigar, você precisa relacionar uma operação a seus tempos, erros e dependências. Logs, métricas e traces respondem a perguntas diferentes e ganham valor quando compartilham contexto.",
    "goal": "Correlacionar os três sinais, interpretar um waterfall de spans e estimar volume de telemetria sem expor dados sensíveis.",
    "sections": [
      {
        "title": "Monitoring pergunta se está bem, observabilidade ajuda a investigar",
        "text": "Monitoring acompanha indicadores e condições conhecidas. Observabilidade descreve a capacidade de investigar o estado interno a partir das saídas disponíveis, inclusive diante de perguntas que não foram previstas no dashboard. A distinção ajuda a planejar instrumentação, mas as práticas se complementam.\n\nNo checkout fictício, um contador informa quantas operações falharam. Um log descreve um evento específico. Um trace mostra o caminho entre componentes e seus tempos. Nenhum sinal explica tudo sozinho. Escolha primeiro quais operações precisam ser compreendidas e quais decisões a equipe deve conseguir tomar com a informação coletada."
      },
      {
        "title": "Logs estruturados descrevem eventos com contexto",
        "text": "Um log estruturado separa campos como timestamp, severidade, serviço e identificador de correlação. Isso facilita busca e agregação sem depender de frases que mudam a cada versão. Use horários com convenção e fuso conhecidos e registre o evento no ponto em que a aplicação consegue explicar o que aconteceu.\n\nNão registre senhas, tokens ou payloads completos por padrão. Um identificador de cliente também pode ser dado sensível conforme o contexto. Defina mascaramento, retenção e acesso. Uma mensagem de erro deve ajudar a investigar sem publicar consultas internas ou credenciais. No exemplo abaixo, todos os identificadores são fictícios.",
        "code": "{\n  \"timestamp\": \"2026-01-01T12:00:00Z\",\n  \"severity\": \"WARN\",\n  \"service\": \"checkout-lab\",\n  \"event\": \"payment_timeout\",\n  \"request_id\": \"req-ficticia-42\",\n  \"duration_ms\": 850,\n  \"outcome\": \"unknown_requires_reconciliation\"\n}"
      },
      {
        "title": "Métricas resumem comportamento e exigem unidades",
        "text": "Counter representa uma contagem acumulada de eventos conforme a instrumentação. Gauge representa um valor observado, como tamanho da fila. Histogram registra distribuições em faixas e permite análises de latência conforme o formato e a agregação escolhidos. Uma média isolada pode esconder caudas lentas.\n\nLabels dividem séries por dimensões. Serviço e classe de status podem ser úteis. Um identificador único por requisição tende a produzir cardinalidade alta e custo difícil de controlar. O produto cartesiano das cardinalidades é uma estimativa de combinações possíveis, não uma garantia de que todas existirão. Escolha dimensões pelas perguntas que justificam seu custo."
      },
      {
        "title": "Traces conectam spans e mostram caminhos críticos",
        "text": "Um trace reúne spans de uma operação distribuída. Cada span representa um intervalo ou atividade com contexto. Relações parent-child e links ajudam a descrever chamadas e processamento assíncrono. Trace ID e Span ID permitem correlacionar sinais, enquanto um correlation ID de aplicação pode ter finalidade e alcance diferentes.\n\nNo waterfall, spans sobrepostos não devem ser somados como se fossem uma sequência. O tempo total depende do caminho crítico e das esperas. Uma fila pode deslocar o trabalho para outra execução e exigir links ou contexto propagado. Confira se headers de tracing são tratados com os limites de confiança e privacidade adequados."
      },
      {
        "title": "OpenTelemetry organiza instrumentação e transporte dos sinais",
        "text": "OpenTelemetry oferece APIs, SDKs e componentes para produzir, coletar, processar e exportar telemetria. O Collector pode receber dados, aplicar transformações e encaminhar para destinos. Isso não define sozinho seus SLIs, políticas de retenção ou quais dados podem ser coletados.\n\nAPM reúne capacidades para acompanhar desempenho da aplicação e investigar operações. A ferramenta é útil quando a instrumentação corresponde ao fluxo real. Confira limites, perdas e erros no pipeline de coleta. Um dashboard sem eventos pode representar uma aplicação ociosa ou uma falha de telemetria, e os dois estados exigem respostas diferentes."
      },
      {
        "title": "Sampling e retenção trocam visibilidade por volume",
        "text": "Sampling seleciona uma parte dos traces segundo uma política. Amostragem por início e por término têm propriedades e custos distintos. Uma taxa menor reduz volume, mas pode omitir uma ocorrência rara. Registre a política e evite concluir que um evento não aconteceu só porque não apareceu na amostra.\n\nNa ferramenta, estime logs a partir de RPS, eventos por requisição e tamanho médio. Para traces, inclua taxa de amostragem e spans por trace. O resultado bruto não incorpora automaticamente índices, compressão, replicação e overhead do fornecedor. Use a estimativa para comparar cenários e depois valide com medições do pipeline."
      },
      {
        "title": "Investigue juntando sinais e verificando hipóteses",
        "text": "No laboratório, introduza lentidão em uma dependência e compare trace, log e métrica. Primeiro, identifique a operação afetada. Depois, examine o intervalo lento e verifique eventos correlacionados. Por último, compare com a taxa e a distribuição do período para descobrir se o caso é isolado ou recorrente.\n\nA evidência deve sustentar uma hipótese, como espera no banco ou fila saturada. Um span longo não identifica sozinho a causa dentro da dependência. Registre o que foi observado e qual medição falta. Mantenha dados fictícios na prática e confirme que a investigação não expõe informações desnecessárias."
      }
    ],
    "takeaways": [
      "Cada sinal responde a perguntas diferentes e precisa de contexto compartilhado.",
      "Cardinalidade, sampling e retenção alteram custo e visibilidade.",
      "Waterfalls mostram sobreposição e não devem ser somados como uma sequência simples."
    ],
    "refs": [
      "otel",
      "trace",
      "monitoring"
    ],
    "flow": {
      "title": "Uma operação, três formas de observar",
      "shape": "fork",
      "labels": [
        [
          "Operação",
          "event"
        ],
        [
          "Contexto",
          "document"
        ],
        [
          "Métricas",
          "chart"
        ],
        [
          "Logs e traces",
          "search"
        ]
      ],
      "links": [
        "propagar",
        "agregar",
        "correlacionar"
      ],
      "steps": [
        [
          "Identifique",
          "O checkout fictício recebe um identificador para relacionar eventos da mesma operação."
        ],
        [
          "Propague",
          "Serviços preservam contexto apropriado ao longo de chamadas e mensagens."
        ],
        [
          "Resuma",
          "Métricas mostram taxa, erros e distribuição para um conjunto de operações."
        ],
        [
          "Investigue",
          "Logs e spans ajudam a explicar um caso, respeitando sampling e dados disponíveis."
        ]
      ]
    },
    "sketch": [
      [
        "Span A inicia",
        "Span B e C paralelos",
        "Resposta ao usuário"
      ],
      [
        "Métrica do período",
        "Trace da operação",
        "Logs correlacionados"
      ],
      "A primeira linha lembra que spans podem se sobrepor. A segunda reúne sinais para testar uma hipótese sobre o caminho crítico."
    ],
    "challenge": [
      "Nenhum trace mostra um erro raro, mas a amostragem é baixa. O que concluir?",
      [
        "A ausência na amostra não prova ausência do evento",
        "Correto. Correlacione outros sinais e revise a política de coleta e sampling."
      ],
      [
        "O erro relatado certamente não aconteceu",
        "A conclusão ignora a cobertura limitada da telemetria."
      ]
    ]
  },
  {
    "id": 411,
    "slug": "monitoramento-e-gestao-de-incidentes",
    "min": 23,
    "lead": "A latência média parece normal, mas uma parte dos usuários espera muito e o orçamento de erro está sendo consumido rapidamente. Monitorar produção exige escolher sinais de impacto, investigar hipóteses e acompanhar a recuperação de uma operação real.",
    "goal": "Interpretar RED, USE e percentis, calcular burn rate e conduzir uma investigação com evidências e ações verificáveis.",
    "sections": [
      {
        "title": "Organize o dashboard pela experiência que precisa preservar",
        "text": "Golden Signals reúne latência, tráfego, erros e saturação como pontos de observação. RED concentra rate, errors e duration para serviços. USE examina utilization, saturation e errors de recursos. São lentes complementares. Um dashboard útil conecta o sintoma do usuário às dependências que podem explicá-lo.\n\nDefina a operação e a janela antes de escolher gráficos. Para checkout, sucesso técnico e sucesso de negócio podem divergir. Uma requisição que retorna 200 sem registrar o pedido não atende à finalidade do usuário. Inclua também o estado da coleta para distinguir ausência de tráfego de uma falha no pipeline de métricas."
      },
      {
        "title": "Percentis mostram partes da distribuição que a média esconde",
        "text": "P50, P95 e P99 representam posições de uma distribuição sob um método definido. No método nearest-rank usado pela ferramenta, ordenamos n amostras e selecionamos a posição `ceil(p × n)`, com p entre zero e um. A definição e a quantidade de amostras importam para interpretar o resultado.\n\nSe 99 respostas levam 100 ms e uma leva 5.000 ms, a média sobe, mas ainda pode parecer aceitável dependendo do objetivo. A cauda mostra a experiência lenta. Em conjuntos pequenos, P99 pode coincidir com o máximo. Não faça média simples de percentis entre instâncias como se isso produzisse o percentil global."
      },
      {
        "title": "RUM e synthetic monitoring cobrem pontos diferentes",
        "text": "Real User Monitoring observa experiências de usuários reais conforme a instrumentação e o consentimento aplicável. Synthetic Monitoring executa verificações controladas, como um fluxo de navegação fictício. Um oferece sinais do uso real, e o outro permite testar continuamente condições definidas mesmo com pouco tráfego.\n\nNenhum cobre todos os clientes, regiões ou caminhos. Uma verificação sintética pode ignorar uma regra específica de um tenant, e RUM pode ter amostragem ou bloqueios. Combine fontes e registre o alcance. Não use dados pessoais reais ou operações financeiras de verdade como requisito de uma demonstração educacional."
      },
      {
        "title": "Alertas precisam de impacto, ação e orçamento",
        "text": "Um alerta deve ajudar alguém a decidir uma ação. Limites estáticos são simples, mas podem não acompanhar sazonalidade. Baselines e detecção de anomalia ajudam em determinados padrões, com falsos positivos e lacunas. Priorize sintomas ligados à operação e use saturação e dependências como contexto para investigar.\n\nBurn rate compara a fração observada de eventos ruins com a fração permitida pelo SLO. Para um SLO de 99,9%, uma taxa de erro de 1% corresponde a burn rate 10 na janela observada. Isso não diz sozinho por quanto tempo a situação continuará. Janelas múltiplas ajudam a combinar rapidez e persistência. Com SLO de 100%, o denominador é zero e a taxa precisa ser apresentada como indefinida.",
        "code": "fração permitida = 1 - SLO\nburn rate = fração de eventos ruins / fração permitida\n\nExemplo fictício\nSLO = 0,999\nfração observada de erros = 0,01\nburn rate = 0,01 / 0,001 = 10"
      },
      {
        "title": "Investigue hipóteses sem mudar tudo ao mesmo tempo",
        "text": "Na triagem, identifique impacto, início provável, operações afetadas e mudanças recentes. Compare latência, erros e saturação e abra traces representativos. Uma dependência lenta, um cache indisponível e um pool saturado podem produzir sintomas parecidos. Escolha a próxima observação pelo que ela consegue distinguir.\n\nMitigue com ações de escopo conhecido e acompanhe o resultado. Reduzir uma funcionalidade opcional, limitar carga ou reverter uma mudança pode ajudar conforme o cenário. Não assuma que reiniciar sempre resolve. Várias alterações simultâneas dificultam atribuir efeito e podem ampliar o incidente. Registre horários e evidências de cada decisão."
      },
      {
        "title": "Recuperação precisa ser confirmada e comunicável",
        "text": "Verifique a operação do usuário, filas acumuladas, efeitos externos e tendências após a mitigação. Um gráfico que caiu por falta de tráfego não demonstra recuperação. Defina quem coordena, quem investiga e quem comunica conforme o processo da organização. Mantenha um registro claro sem expor dados sensíveis.\n\nRunbooks descrevem sinais, verificações, ações, limites e critérios de escalonamento. Eles devem ter responsáveis e ser exercitados. A orientação de resposta a incidentes do NIST integra preparação, detecção, resposta e recuperação à gestão de risco. Adapte o processo à organização em vez de tratar uma sequência de fases como uma receita universal."
      },
      {
        "title": "O postmortem deve produzir aprendizado verificável",
        "text": "Após estabilizar, reúna linha do tempo, impacto, fatores contribuintes, evidências e ações. Evite uma causa única simplificada quando permissões, configuração, capacidade e detecção contribuíram. Uma análise sem culpabilização permite examinar o sistema e as informações disponíveis no momento das decisões.\n\nCada ação precisa de responsável, resultado esperado e forma de validar. No simulador, injete uma falha e compare hipóteses antes de mitigar. A ferramenta calcula percentis e orçamento usando dados fictícios. Registre as limitações do modelo e use o exercício para praticar raciocínio, não para prometer o comportamento de uma produção real."
      }
    ],
    "takeaways": [
      "Relacione sintomas do usuário a RED, USE e evidências de dependência.",
      "Percentis exigem método, janela e amostras definidos.",
      "Uma recuperação precisa de validação e ações posteriores com responsáveis."
    ],
    "refs": [
      "monitoring",
      "alerts",
      "slo",
      "incident"
    ],
    "flow": {
      "title": "Da detecção à melhoria que pode ser testada",
      "shape": "loop",
      "labels": [
        [
          "Sintoma",
          "chart"
        ],
        [
          "Hipótese",
          "search"
        ],
        [
          "Mitigação",
          "tool"
        ],
        [
          "Validação",
          "check"
        ]
      ],
      "links": [
        "investigar",
        "decidir",
        "medir",
        "aprender"
      ],
      "steps": [
        [
          "Detecte",
          "P99 e erros mostram impacto que a média isolada não revelava."
        ],
        [
          "Investigue",
          "Traces e saturação ajudam a distinguir dependência lenta de fila interna."
        ],
        [
          "Mitigue",
          "Uma ação de escopo conhecido reduz o impacto sem alterar várias condições ao mesmo tempo."
        ],
        [
          "Valide",
          "A operação do usuário e a fila se recuperam, e o postmortem gera ações testáveis."
        ]
      ]
    },
    "sketch": [
      [
        "Média aceitável",
        "Cauda lenta",
        "Parte dos usuários afetada"
      ],
      [
        "Alerta por impacto",
        "Hipótese com evidência",
        "Mitigação validada"
      ],
      "A média resume o conjunto e pode esconder experiências ruins. A investigação precisa ligar o sinal ao fluxo afetado."
    ],
    "challenge": [
      "A taxa de erros caiu a zero porque nenhum pedido está chegando. O incidente terminou?",
      [
        "Sim, zero erros sempre significa recuperação",
        "Sem tráfego elegível, a métrica não confirma que a operação voltou."
      ],
      [
        "Não, valide tráfego e uma operação de ponta a ponta",
        "Correto. Falta de amostras e sucesso medido precisam aparecer como estados diferentes."
      ]
    ]
  }
]);
  window.CYBER_READINGS=articles;
})();
