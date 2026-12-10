# Relatório de implementação de System Design

A trilha está em [DIO Explorer](../pages/blog.html#system-design). O [catálogo de ferramentas](../pages/blog.html#system-design/tools) abre os mesmos componentes usados nos artigos. A ordem e os pré-requisitos seguem a especificação 01–40.

Os 40 artigos têm aberturas revisadas e resumos visuais próprios em quatro etapas narradas. Os diagramas destacam componentes e animam pacotes nas conexões relevantes, com avanço manual, reprodução, pausa e reinício. A transcrição completa e uma síntese da decisão estão junto de cada desenho. Os 20 artigos de Prompt seguem a mesma abordagem editorial e visual, com exemplos específicos de cada tema.

## Artigos e atividades

Cada registro tem um simulador ou visualizador, uma ferramenta de uso rápido e um mini desafio com feedback e nova tentativa.

| ID | Módulo | Slug | Rota | Atividade principal | Ferramenta |
| --- | --- | --- | --- | --- | --- |
| 01 | M01 | introducao-system-design | [Artigo](../pages/blog.html#system-design/introducao-system-design) | Architecture Evolution | [System Design Canvas](../pages/blog.html#system-design/tools/introducao-system-design) |
| 02 | M01 | engenharia-de-requisitos | [Artigo](../pages/blog.html#system-design/engenharia-de-requisitos) | Requirements Lab | [Requirements Builder](../pages/blog.html#system-design/tools/engenharia-de-requisitos) |
| 03 | M01 | atributos-de-qualidade | [Artigo](../pages/blog.html#system-design/atributos-de-qualidade) | Quality Trade-off Explorer | [Quality Attribute Matrix](../pages/blog.html#system-design/tools/atributos-de-qualidade) |
| 04 | M02 | fundamentos-de-computacao | [Artigo](../pages/blog.html#system-design/fundamentos-de-computacao) | Resource Bottleneck Simulator | [Complexity Explorer](../pages/blog.html#system-design/tools/fundamentos-de-computacao) |
| 05 | M02 | concorrencia-e-paralelismo | [Artigo](../pages/blog.html#system-design/concorrencia-e-paralelismo) | Concurrency Playground | [Worker Pool Estimator](../pages/blog.html#system-design/tools/concorrencia-e-paralelismo) |
| 06 | M02 | fundamentos-de-redes | [Artigo](../pages/blog.html#system-design/fundamentos-de-redes) | Packet Journey | [Network Transfer Calculator](../pages/blog.html#system-design/tools/fundamentos-de-redes) |
| 07 | M02 | http-e-comunicacao-tempo-real | [Artigo](../pages/blog.html#system-design/http-e-comunicacao-tempo-real) | Protocol Timeline | [Protocol Decision & Traffic Estimator](../pages/blog.html#system-design/tools/http-e-comunicacao-tempo-real) |
| 08 | M02 | capacity-planning | [Artigo](../pages/blog.html#system-design/capacity-planning) | Capacity Planning Lab | [Capacity Calculator](../pages/blog.html#system-design/tools/capacity-planning) |
| 09 | M03 | arquiteturas-fundamentais | [Artigo](../pages/blog.html#system-design/arquiteturas-fundamentais) | Architecture Comparison | [Monolith Readiness Checklist](../pages/blog.html#system-design/tools/arquiteturas-fundamentais) |
| 10 | M03 | estilos-arquiteturais | [Artigo](../pages/blog.html#system-design/estilos-arquiteturais) | Architecture Switcher | [Architecture Decision Matrix](../pages/blog.html#system-design/tools/estilos-arquiteturais) |
| 11 | M03 | rest-api-design | [Artigo](../pages/blog.html#system-design/rest-api-design) | API Design Playground | [API Contract Builder](../pages/blog.html#system-design/tools/rest-api-design) |
| 12 | M03 | protocolos-de-api | [Artigo](../pages/blog.html#system-design/protocolos-de-api) | API Communication Lab | [API Style Selector](../pages/blog.html#system-design/tools/protocolos-de-api) |
| 13 | M03 | api-gateway-e-controle-de-trafego | [Artigo](../pages/blog.html#system-design/api-gateway-e-controle-de-trafego) | Rate Limiter Simulator | [Rate Limit Policy Builder](../pages/blog.html#system-design/tools/api-gateway-e-controle-de-trafego) |
| 14 | M04 | tipos-de-banco-de-dados | [Artigo](../pages/blog.html#system-design/tipos-de-banco-de-dados) | Storage Model Explorer | [Database Selection Canvas](../pages/blog.html#system-design/tools/tipos-de-banco-de-dados) |
| 15 | M04 | transacoes-e-isolamento | [Artigo](../pages/blog.html#system-design/transacoes-e-isolamento) | Transaction Isolation Lab | [Isolation Level Guide](../pages/blog.html#system-design/tools/transacoes-e-isolamento) |
| 16 | M04 | indices-e-query-optimization | [Artigo](../pages/blog.html#system-design/indices-e-query-optimization) | Index & Storage Engine Visualizer | [Query & Pool Estimator](../pages/blog.html#system-design/tools/indices-e-query-optimization) |
| 17 | M04 | modelagem-de-dados-relacional | [Artigo](../pages/blog.html#system-design/modelagem-de-dados-relacional) | ERD Modeling Lab | [Schema Builder](../pages/blog.html#system-design/tools/modelagem-de-dados-relacional) |
| 18 | M04 | schema-e-ciclo-de-vida-dos-dados | [Artigo](../pages/blog.html#system-design/schema-e-ciclo-de-vida-dos-dados) | Schema Evolution Timeline | [Migration & Retention Planner](../pages/blog.html#system-design/tools/schema-e-ciclo-de-vida-dos-dados) |
| 19 | M05 | escalabilidade-e-elasticidade | [Artigo](../pages/blog.html#system-design/escalabilidade-e-elasticidade) | Autoscaling Simulator | [Horizontal Scaling Calculator](../pages/blog.html#system-design/tools/escalabilidade-e-elasticidade) |
| 20 | M05 | load-balancing | [Artigo](../pages/blog.html#system-design/load-balancing) | Load Balancer Playground | [Traffic Distribution Calculator](../pages/blog.html#system-design/tools/load-balancing) |
| 21 | M05 | database-replication | [Artigo](../pages/blog.html#system-design/database-replication) | Replication Lab | [Replica Lag & Capacity Estimator](../pages/blog.html#system-design/tools/database-replication) |
| 22 | M05 | partitioning-e-sharding | [Artigo](../pages/blog.html#system-design/partitioning-e-sharding) | Sharding & Hash Ring Simulator | [Shard Planner](../pages/blog.html#system-design/tools/partitioning-e-sharding) |
| 23 | M06 | fundamentos-de-caching | [Artigo](../pages/blog.html#system-design/fundamentos-de-caching) | Cache Layers Visualizer | [Cache Impact Calculator](../pages/blog.html#system-design/tools/fundamentos-de-caching) |
| 24 | M06 | estrategias-de-cache | [Artigo](../pages/blog.html#system-design/estrategias-de-cache) | Cache Policy Lab | [Cache Policy Comparator](../pages/blog.html#system-design/tools/estrategias-de-cache) |
| 25 | M06 | cache-failures | [Artigo](../pages/blog.html#system-design/cache-failures) | Cache Failure Simulator | [Cache Stampede Estimator](../pages/blog.html#system-design/tools/cache-failures) |
| 26 | M07 | message-queues-e-pubsub | [Artigo](../pages/blog.html#system-design/message-queues-e-pubsub) | Message Broker Playground | [Queue Backlog Calculator](../pages/blog.html#system-design/tools/message-queues-e-pubsub) |
| 27 | M07 | event-streaming-e-background-jobs | [Artigo](../pages/blog.html#system-design/event-streaming-e-background-jobs) | Event Stream Timeline | [Streaming & Job Capacity Planner](../pages/blog.html#system-design/tools/event-streaming-e-background-jobs) |
| 28 | M07 | garantias-de-entrega-e-backpressure | [Artigo](../pages/blog.html#system-design/garantias-de-entrega-e-backpressure) | Delivery Failure Lab | [Retry & DLQ Policy Builder](../pages/blog.html#system-design/tools/garantias-de-entrega-e-backpressure) |
| 29 | M08 | sistemas-distribuidos-cap-pacelc | [Artigo](../pages/blog.html#system-design/sistemas-distribuidos-cap-pacelc) | CAP Partition Simulator | [Distributed Trade-off Canvas](../pages/blog.html#system-design/tools/sistemas-distribuidos-cap-pacelc) |
| 30 | M08 | consistencia-e-relogios-distribuidos | [Artigo](../pages/blog.html#system-design/consistencia-e-relogios-distribuidos) | Distributed Clock Lab | [Vector Clock Comparator](../pages/blog.html#system-design/tools/consistencia-e-relogios-distribuidos) |
| 31 | M08 | consenso-e-coordenacao-distribuida | [Artigo](../pages/blog.html#system-design/consenso-e-coordenacao-distribuida) | Consensus Cluster Simulator | [Quorum Calculator](../pages/blog.html#system-design/tools/consenso-e-coordenacao-distribuida) |
| 32 | M09 | cqrs-e-event-sourcing | [Artigo](../pages/blog.html#system-design/cqrs-e-event-sourcing) | Event Sourcing Explorer | [Event Model Builder](../pages/blog.html#system-design/tools/cqrs-e-event-sourcing) |
| 33 | M09 | transacoes-distribuidas-e-sagas | [Artigo](../pages/blog.html#system-design/transacoes-distribuidas-e-sagas) | Distributed Checkout Lab | [Saga & Outbox Designer](../pages/blog.html#system-design/tools/transacoes-distribuidas-e-sagas) |
| 34 | M09 | padroes-de-integracao-arquitetural | [Artigo](../pages/blog.html#system-design/padroes-de-integracao-arquitetural) | Integration Pattern Explorer | [Pattern Decision Cards](../pages/blog.html#system-design/tools/padroes-de-integracao-arquitetural) |
| 35 | M10 | resiliencia-e-tolerancia-a-falhas | [Artigo](../pages/blog.html#system-design/resiliencia-e-tolerancia-a-falhas) | Resilience War Room | [Timeout & Retry Budget Calculator](../pages/blog.html#system-design/tools/resiliencia-e-tolerancia-a-falhas) |
| 36 | M10 | alta-disponibilidade-e-disaster-recovery | [Artigo](../pages/blog.html#system-design/alta-disponibilidade-e-disaster-recovery) | Disaster Recovery Simulator | [Availability & Error Budget Calculator](../pages/blog.html#system-design/tools/alta-disponibilidade-e-disaster-recovery) |
| 37 | M11 | identidade-e-controle-de-acesso | [Artigo](../pages/blog.html#system-design/identidade-e-controle-de-acesso) | Identity Flow Visualizer | [Access Policy Builder](../pages/blog.html#system-design/tools/identidade-e-controle-de-acesso) |
| 38 | M11 | seguranca-arquitetural | [Artigo](../pages/blog.html#system-design/seguranca-arquitetural) | Threat Modeling Lab | [Threat Model & Security Checklist](../pages/blog.html#system-design/tools/seguranca-arquitetural) |
| 39 | M12 | observabilidade-logs-metrics-traces | [Artigo](../pages/blog.html#system-design/observabilidade-logs-metrics-traces) | Distributed Trace Explorer | [Telemetry & Log Volume Estimator](../pages/blog.html#system-design/tools/observabilidade-logs-metrics-traces) |
| 40 | M12 | monitoramento-e-gestao-de-incidentes | [Artigo](../pages/blog.html#system-design/monitoramento-e-gestao-de-incidentes) | Production Incident Simulator | [SLO & Incident Toolkit](../pages/blog.html#system-design/tools/monitoramento-e-gestao-de-incidentes) |

## Integração

- O blog usa rotas por hash, como `#system-design/capacity-planning?sec=ferramenta`. Isso preserva páginas estáticas e permite links diretos sem um servidor de rotas.
- `data/articles.js` registra catálogo, módulos, dependências e 40 desenhos originais de origami. `data/system-design-content.js` mantém a redação, os desafios, os diagramas e as referências.
- `js/system-design.js` monta a trilha, sumário, busca, progresso e navegação. O progresso fica no armazenamento local do navegador.
- `js/system-design-models.js` contém 40 modelos de demonstração e 40 ferramentas. `js/system-design-labs.js` tem validação de formulários, tempo virtual, visualizações e exportação. O blog carrega os scripts dos exercícios somente ao abrir um artigo ou ferramenta, e monta apenas o exercício ativo.
- `assets/system-design.css` ajusta a leitura, os diagramas SVG e os controles para desktop e celular. `pages/roadmap.html` usa a caixa de séries de artigos para exibir System Design nas trilhas pertinentes.
- `tests/system-design.test.cjs` testa contagem, estrutura e resultados dos modelos e dos artefatos. As capas da série Prompt são assets WebP locais em `assets/blog/prompts`.

## Verificações executadas

- `node --test tests/concept-stories.test.cjs tests/system-design.test.cjs` com 10 testes de comportamento aprovados. Verificam as saídas padrão dos 80 modelos, conservação de mensagens, cache, quórum, autorização, percentis, artefatos estruturados e a correspondência entre os 60 roteiros visuais, suas etapas, componentes e conexões.
- Os 60 resumos foram percorridos no Chrome, incluindo etapas anterior e próxima, reinício, transcrição, largura dos rótulos, animação de pacotes, pausa, controle por teclado e preferência por movimento reduzido. As páginas de Prompt e System Design foram verificadas a 320 px.
- `node --check` nos scripts de System Design e validação de scripts inline com o parser do Node. `git diff --check` sem erros de whitespace.
- Chrome via DevTools Protocol em desktop e a 320 px. Verificação de 40 artigos, 40 rotas de ferramenta, parâmetros padrão, avanço/reset, feedback dos desafios, progresso, busca, deep links, caixa do roadmap e 40 origamis distintos. O teste ampliado também verificou play/pause, entrada inválida, diagramas e conteúdo do download OpenAPI.
- As 51 referências responderam com status HTTP de sucesso na verificação de links.
- O repositório é estático, sem etapa de build, linter ou configuração de TypeScript. O contrato de dados foi verificado no Node e os fluxos foram exercitados no Chrome. A inspeção com leitor de tela não foi executada.

## Limites dos exercícios

- Todos os cenários usam dados fictícios e regras declaradas. Latências, custos e capacidades são didáticos. Nenhum exercício envia tráfego real, executa SQL ou usa credenciais.
- O Requirements Lab permite classificar requisitos e distribuir os cartões por prioridade com botões de teclado ou arrastar e soltar. As duas interações e a restauração do tabuleiro foram verificadas no Chrome. A edição de nomes, campos, cardinalidade e ordem visual do ERD é feita por formulário.
- As simulações de replicação, isolamento, consenso, stream, cache e resiliência cobrem as transições declaradas no próprio exercício. As tabelas explicam as hipóteses e casos de borda, sem reproduzir o protocolo completo de um produto. As fontes permitem conferir diferenças de implementação.
- O diagrama e o componente interativo são separados. Se o script de cálculos falhar ao carregar, a redação já carregada continua legível. A navegação do blog depende de JavaScript.
