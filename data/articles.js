/* =====================================================================
   ARTICLES — artigos do blog da aplicação (pages/blog.html). O texto mora no blog; aqui fica o
   índice usado pelo catálogo (Meu plano, busca das Guias e mapas da aba Roadmaps).
   Cada item:  id: {t, u, tag, min, sub, ancora}
     id      número único em todo o catálogo (artigos usam 301 em diante)
     t, sub  título e resumo — iguais a data-title e data-sub do post
     u       pages/blog.html#<id do post> (caminho a partir da raiz do site)   |   tag, min  categoria e minutos de leitura
     ancora  (opcional) formações que o artigo explica: nos mapas, a caixa do artigo
             se pendura na primeira delas que estiver no caminho principal. Em uma
             ramificação, o artigo também aparece no detalhe da formação.
   ===================================================================== */
const ARTICLES={
  301:{t:"3 prompts para revisar a segurança da sua aplicação",u:"pages/blog.html#prompts-seguranca",tag:"Segurança",min:15,
     sub:"Montar três revisões orientadas a evidências, transformar achados em testes e distinguir suspeita, vulnerabilidade confirmada e sinal de incidente.",ancora:[36,95]},
  302:{t:"Git do zero: da instalação aos comandos do dia a dia",u:"pages/blog.html#git",tag:"Ferramentas",min:16,
     sub:"Instalar e configurar Git, entender working tree, index e commit, revisar mudanças e desfazer uma alteração sem perder trabalho por engano.",ancora:[21]},
  303:{t:"Como instalar o VS Code (e deixar pronto para programar)",u:"pages/blog.html#vscode",tag:"Ferramentas",min:8,
     sub:"Download, instalação em cada sistema e os cinco ajustes que valem a pena logo no primeiro dia.",ancora:[28]},
  304:{t:"A linha do tempo da inteligência artificial",u:"pages/blog.html#ia-linha-do-tempo",tag:"Inteligência artificial",min:5,
     sub:"De uma pergunta feita em 1950 aos assistentes que escrevem código: os marcos que explicam como chegamos aqui.",ancora:[26,93,29]},
  305:{t:"O que é um LLM e como ele funciona",u:"pages/blog.html#llm",tag:"Inteligência artificial",min:6,
     sub:"Tokens, contexto, temperatura e alucinação explicados sem matemática, e o que isso muda no jeito de usar.",ancora:[26,93,29]},
  306:{t:"Vazou uma chave de API? O que fazer nos primeiros 30 minutos",u:"pages/blog.html#chave-vazada",tag:"Segurança",min:15,
     sub:"Construir uma sequência de contenção, investigação, recuperação e prevenção para uma credencial fictícia exposta.",ancora:[36]},
  307:{t:"OWASP Top 10 2025 explicado com exemplos de aplicações",u:"pages/blog.html#owasp-top-10",tag:"Segurança",min:17,
     sub:"Reconhecer as dez categorias da edição 2025, seguir um fluxo de aplicação e escolher controles e testes adequados.",ancora:[36]},
  308:{t:"Como reconhecer phishing e engenharia social",u:"pages/blog.html#phishing",tag:"Segurança",min:14,
     sub:"Analisar uma mensagem suspeita, validar o canal por um caminho independente e escolher a resposta após uma possível exposição.",ancora:[36]},
  309:{t:"Senhas, passkeys e MFA para proteger suas contas",u:"pages/blog.html#senhas-2fa",tag:"Segurança",min:15,
     sub:"Distinguir fatores, escolher métodos de autenticação e montar um plano de recuperação que não dependa de uma única conta ou dispositivo.",ancora:[36]},
  310:{t:"Cheatsheet de Git",u:"pages/blog.html#cheatsheet-git",tag:"Cheatsheet",min:14,
     sub:"Escolher comandos pela intenção, interpretar suas consequências e preservar evidências durante uma revisão de mudanças.",ancora:[21]},
  311:{t:"Cheatsheet de terminal",u:"pages/blog.html#cheatsheet-terminal",tag:"Cheatsheet",min:15,
     sub:"Navegar, filtrar texto, entender pipes e permissões e distinguir comandos de Bash das ferramentas de PowerShell.",ancora:[54]},
  312:{t:"Cheatsheet de atalhos do VS Code",u:"pages/blog.html#cheatsheet-vscode",tag:"Cheatsheet",min:2,
     sub:"Os atalhos que mais economizam tempo no editor. No macOS, troque Ctrl por Cmd."},
  313:{t:"Cheatsheet de Claude Code",u:"pages/blog.html#cheatsheet-claude-code",tag:"Cheatsheet",min:3,
     sub:"Instalação, comandos de terminal, comandos de barra e atalhos do assistente de código da Anthropic.",ancora:[95]},
  314:{t:"Cheatsheet de Codex",u:"pages/blog.html#cheatsheet-codex",tag:"Cheatsheet",min:3,
     sub:"Instalação, modos de aprovação e os comandos do Codex CLI, o assistente de código da OpenAI no terminal.",ancora:[95,29]},
  315:{t:"Cheatsheet de Docker",u:"pages/blog.html#cheatsheet-docker",tag:"Cheatsheet",min:16,
     sub:"Consultar estado, logs, portas, imagens, volumes e Compose, escolhendo comandos com um escopo explícito.",ancora:[49]},
  /* série "Fundamentos": artigos curtos e interativos (simulador + teste rápido) */
  316:{t:"Lógica de programação: pensar em passos",u:"pages/blog.html#logica-de-programacao",tag:"Fundamentos",min:4,
     sub:"Programar é quebrar um problema em passos pequenos e sem ambiguidade. Execute um algoritmo linha a linha e veja as variáveis mudarem.",ancora:[28]},
  317:{t:"HTML: a estrutura de toda página",u:"pages/blog.html#html",tag:"Fundamentos",min:10,
     sub:"Edite uma página, siga seus elementos no DOM e inspecione os dados que um formulário de inscrição entrega.",ancora:[47]},
  318:{t:"CSS: o box model na prática",u:"pages/blog.html#css",tag:"Fundamentos",min:12,
     sub:"Meça cartões e margens no navegador e descubra qual declaração CSS determina a borda de um aviso.",ancora:[48]},
  319:{t:"JavaScript: map, filter e reduce sem medo",u:"pages/blog.html#javascript",tag:"Fundamentos",min:5,
     sub:"Três métodos resolvem a maior parte do trabalho com listas. Escolha a operação e veja o código e o resultado.",ancora:[64,20]},
  320:{t:"APIs e HTTP: como sistemas conversam",u:"pages/blog.html#apis-http",tag:"Fundamentos",min:16,
     sub:"Ler métodos, URL, headers, status e corpo, testar um mock local e separar autenticação, autorização, validação e proteção de transporte.",ancora:[20,17,67,66,44,58]},
  321:{t:"SQL: perguntas para o banco de dados",u:"pages/blog.html#sql",tag:"Fundamentos",min:16,
     sub:"Consultar dados fictícios em PostgreSQL, entender filtros, agregações e joins e reconhecer os limites entre consulta, autorização e alteração transacional.",ancora:[58]},
  322:{t:"Python para analisar dados e automatizar tarefas com segurança",u:"pages/blog.html#python",tag:"Fundamentos",min:16,
     sub:"Usar listas, dicionários, funções e arquivos para produzir uma análise reproduzível, com validação e limites explícitos.",ancora:[18,17]},
  323:{t:"Cloud computing: IaaS, PaaS e SaaS sem confusão",u:"pages/blog.html#cloud-computing",tag:"Fundamentos",min:15,
     sub:"Comparar IaaS, PaaS e SaaS, identificar responsabilidades e planejar um laboratório sem confundir desligamento com ausência de custo.",ancora:[3,22,53,27]},
  324:{t:"Testes de software: pegue o bug antes do usuário",u:"pages/blog.html#testes-de-software",tag:"Fundamentos",min:4,
     sub:"Um teste é um exemplo que o código precisa acertar. Rode os casos, ache o bug e veja tudo ficar verde.",ancora:[65,24]},
  325:{t:"Scrum em 4 minutos: sprints, papéis e eventos",u:"pages/blog.html#scrum",tag:"Fundamentos",min:4,
     sub:"Scrum organiza o trabalho em ciclos curtos. Monte uma sprint dentro da capacidade do time e conheça cada evento.",ancora:[50]},
  326:{t:"Como instalar o Claude Code (CLI)",u:"pages/blog.html#instalar-claude-code",tag:"Ferramentas",min:8,
     sub:"Instalação no Windows, no macOS e no Linux, o primeiro login e como conferir se ficou tudo certo.",ancora:[95]},
  327:{t:"Principais comandos do Claude Code",u:"pages/blog.html#comandos-claude-code",tag:"Ferramentas",min:5,
     sub:"Os comandos de terminal, os comandos de barra e os atalhos do dia a dia, com um guia de qual usar em cada situação.",ancora:[95]},
  328:{t:"Como economizar tokens no Claude Code",u:"pages/blog.html#economizar-tokens-claude-code",tag:"Ferramentas",min:6,
     sub:"Dez hábitos para gastar menos do seu limite (ou da sua fatura) sem perder qualidade: conversa, contexto, modelo e esforço.",ancora:[95]},
  329:{t:"Como instalar Java e o JDK",u:"pages/blog.html#instalar-java",tag:"Ferramentas",min:11,
     sub:"Instale o JDK no Windows, macOS ou Linux, acerte o PATH e o JAVA_HOME e compile seu primeiro programa.",ancora:[14,67,25]},
  330:{t:"Como instalar Node.js e npm",u:"pages/blog.html#instalar-node",tag:"Ferramentas",min:10,
     sub:"Instale a versão de Node.js do projeto e rode um script com npm.",ancora:[20,62,46,39,24]},
  331:{t:"Como instalar o SDK do .NET",u:"pages/blog.html#instalar-dotnet",tag:"Ferramentas",min:10,
     sub:"Escolha o SDK, confira as versões instaladas e rode um console em C#.",ancora:[66]},
  332:{t:"Como instalar Python e criar um ambiente virtual",u:"pages/blog.html#instalar-python",tag:"Ferramentas",min:18,
     sub:"Instalar pelo canal oficial no seu sistema, criar um ambiente virtual e executar um primeiro teste com caminhos verificáveis.",ancora:[18,17]},
  333:{t:"Como instalar PostgreSQL e o psql",u:"pages/blog.html#instalar-postgresql",tag:"Ferramentas",min:18,
     sub:"Preparar PostgreSQL local, testar conexão, criar um banco de laboratório e usar uma role com permissões limitadas.",ancora:[58]},
  334:{t:"Como instalar Docker e Compose",u:"pages/blog.html#instalar-docker",tag:"Ferramentas",min:18,
     sub:"Escolher Docker Desktop ou Engine, validar o contexto, executar um teste local e encerrar o laboratório preservando os dados corretos.",ancora:[49]},
  335:{t:"Cheatsheet de Java",u:"pages/blog.html#cheatsheet-java",tag:"Cheatsheet",min:8,
     sub:"Sintaxe, coleções, streams, exceções, datas, testes e build em uma referência prática.",ancora:[14,67,25]},
  336:{t:"Cheatsheet de JavaScript, Node.js e npm",u:"pages/blog.html#cheatsheet-node",tag:"Cheatsheet",min:8,
     sub:"Consulte arrays, promises, módulos, arquivos, scripts npm e testes de Node.js.",ancora:[20,64,62,46,39,24]},
  337:{t:"Cheatsheet de C# e .NET",u:"pages/blog.html#cheatsheet-dotnet",tag:"Cheatsheet",min:8,
     sub:"Revise sintaxe, LINQ, async, arquivos, NuGet, builds e testes em C#.",ancora:[66]},
  338:{t:"Cheatsheet de Python",u:"pages/blog.html#cheatsheet-python",tag:"Cheatsheet",min:15,
     sub:"Consultar coleções, funções, arquivos, exceções e ambientes sem confundir concisão com tratamento correto dos dados.",ancora:[18,17]},
  339:{t:"Cheatsheet de SQL e PostgreSQL",u:"pages/blog.html#cheatsheet-sql",tag:"Cheatsheet",min:16,
     sub:"Retomar seleção, filtros, joins, agregação e transações e conferir escopo antes de transformar uma consulta em uma alteração.",ancora:[58]},
  340:{t:"Como instalar Go",u:"pages/blog.html#instalar-go",tag:"Ferramentas",min:10,
     sub:"Instale o compilador, confira o ambiente e execute um módulo Go local.",ancora:[42]},
  341:{t:"Como instalar Rust e Cargo",u:"pages/blog.html#instalar-rust",tag:"Ferramentas",min:10,
     sub:"Configure a toolchain Rust e rode o primeiro projeto com Cargo.",ancora:[19]},
  342:{t:"Como instalar PHP e Composer",u:"pages/blog.html#instalar-php",tag:"Ferramentas",min:10,
     sub:"Prepare o PHP CLI, valide o Composer e rode um script e um servidor local.",ancora:[51]},
  343:{t:"Como instalar Ruby e Bundler",u:"pages/blog.html#instalar-ruby",tag:"Ferramentas",min:10,
     sub:"Prepare Ruby, confira o Bundler e execute o primeiro projeto Ruby.",ancora:[33,23]},
  344:{t:"Como instalar Android Studio e o emulador",u:"pages/blog.html#instalar-android",tag:"Ferramentas",min:10,
     sub:"Prepare o SDK, crie um dispositivo virtual e rode um projeto Android.",ancora:[41]},
  345:{t:"Como instalar Xcode e o simulador de iOS",u:"pages/blog.html#instalar-xcode",tag:"Ferramentas",min:10,
     sub:"Prepare o Xcode no Mac, instale um runtime e execute o primeiro projeto SwiftUI.",ancora:[57,60]},
  346:{t:"Como instalar Flutter",u:"pages/blog.html#instalar-flutter",tag:"Ferramentas",min:10,
     sub:"Configure o SDK, diagnostique o ambiente e rode o primeiro app Flutter.",ancora:[56]},
  347:{t:"Como instalar o ambiente React Native",u:"pages/blog.html#instalar-react-native",tag:"Ferramentas",min:10,
     sub:"Escolha Expo ou ferramentas nativas e confirme o primeiro app no seu dispositivo.",ancora:[39]},
  348:{t:"Como instalar Kotlin/JVM",u:"pages/blog.html#instalar-kotlin",tag:"Ferramentas",min:10,
     sub:"Configure o JDK, escolha um projeto Gradle e rode Kotlin no terminal ou na IDE.",ancora:[25]},
  349:{t:"Como instalar Unity Hub e o Editor",u:"pages/blog.html#instalar-unity",tag:"Ferramentas",min:10,
     sub:"Instale o Editor pela versão do projeto, selecione os módulos e valide o modo Play.",ancora:[35]},
  350:{t:"Como instalar Roblox Studio",u:"pages/blog.html#instalar-roblox-studio",tag:"Ferramentas",min:10,
     sub:"Instale o Studio e teste uma cena com um script Luau local antes de publicar.",ancora:[59]},
  351:{t:"Cheatsheet de HTML e CSS",u:"pages/blog.html#cheatsheet-html-css",tag:"Cheatsheet",min:12,
     sub:"Consulte trechos de HTML e CSS, teste seletores em um cartão e descubra quando uma grade muda de linha.",ancora:[47,48,9]},
};

/* A ordem é usada no painel dos roadmaps e na playlist da série. */
const PROMPT_ARTICLES=[
  [352,'introducao','Introdução aos prompts','Da origem do termo ao primeiro pedido que você consegue verificar.',5,
    ['Avião de papel','a 2,10 22,2 14,12 8,14|b 22,2 19,21 13,15 14,12|c 8,14 14,12 11,19|d 11,19 13,15 14,12']],
  [353,'funcionamento','Fundamentos de funcionamento dos prompts','Entenda LLMs, tokens, contexto e o efeito da amostragem.',7,
    ['Cristal','a 12,1 18,7 12,11 6,7|b 6,7 12,11 12,23 4,14|c 12,11 18,7 20,14 12,23|d 7,14 12,18 17,14 12,23']],
  [354,'anatomia','Anatomia de um bom prompt','Monte um pedido com objetivo, dados, exemplos e critérios de aceitação.',6,
    ['Flor dobrada','a 12,2 15,8 12,12 9,8|b 22,8 18,15 12,12 15,8|c 18,22 11,18 12,12 18,15|b 4,21 5,14 12,12 11,18|d 2,7 9,8 12,12 5,14']],
  [355,'hierarquia','Tipos de prompts por hierarquia','Distribua regras entre sistema, aplicação e usuário e resolva conflitos.',6,
    ['Pagode','a 12,2 18,8 6,8|b 7,9 17,9 21,14 3,14|a 9,15 15,15 18,20 6,20|d 10,20 14,20 14,23 10,23']],
  [356,'finalidade','Tipos de prompts por finalidade','Escolha o formato do pedido conforme a tarefa e quem consome a resposta.',7,
    ['Leque','a 12,21 1,9 6,6|b 12,21 6,6 12,4|a 12,21 12,4 18,6|c 12,21 18,6 23,9|d 10,19 14,19 13,23 11,23']],
  [357,'tecnicas','Técnicas de Prompt Engineering','Compare 22 técnicas, dos exemplos no prompt à decomposição e à busca de alternativas.',10,
    ['Raposa de papel','a 3,3 10,8 6,12|b 21,3 14,8 18,12|b 6,12 10,8 12,10 12,21 8,16|c 18,12 14,8 12,10 12,21 16,16|a 8,16 12,17 16,16 12,21|k 9,12 1|k 15,12 1']],
  [358,'estruturacao','Estruturação de prompts','Organize templates, parâmetros, formatos de entrada e schemas de saída.',7,
    ['Caixa de papel','a 2,7 12,3 22,7 12,11|b 2,7 12,11 12,22 2,17|c 12,11 22,7 22,17 12,22|d 6,5 16,9 18,8 8,4']],
  [359,'frameworks','Frameworks para construção de prompts','Compare RTF, TAG, CARE, RACE, CO-STAR e CRISPE em uma mesma tarefa.',6,
    ['Moinho','a 12,12 3,3 13,5|b 12,12 21,3 19,13|c 12,12 21,21 11,19|b 12,12 3,21 5,11|d 11,12 13,12 14,24 12,24']],
  [360,'multimodais','Prompts multimodais','Combine texto, imagens, áudio, vídeo e documentos em tarefas verificáveis.',7,
    ['Borboleta dobrada','a 12,12 2,2 4,11 9,14|b 12,12 22,2 20,11 15,14|c 9,14 12,12 11,20 5,21|b 15,14 12,12 13,20 19,21|d 11,8 13,8 13,19 11,19']],
  [361,'contexto','Context Engineering','Projete a seleção de evidências, histórico e memória para cada turno.',8,
    ['Envelope de contexto','b 2,8 12,2 22,8 22,21 2,21|a 2,8 12,15 22,8 12,3|c 2,21 12,15 22,21|d 6,9 6,5 18,5 18,9 12,13']],
  [362,'seguranca','Prompt Guardrails e segurança','Aplique validação, autorização e menor privilégio em aplicações com LLMs.',8,
    ['Escudo com vinco','a 12,2 3,6 5,16 12,22|b 12,2 21,6 19,16 12,22|d 12,7 16,9 15,15 12,18 9,15 8,9']],
  [363,'problemas','Problemas comuns na construção de prompts','Diagnostique ambiguidades, contradições, viés e erros de contexto.',7,
    ['Peixe de papel','a 2,12 8,6 16,9 16,15 8,18|c 16,9 23,5 21,12 23,19 16,15|b 8,6 11,2 14,9|d 8,18 12,21 14,15|k 6,11 1']],
  [364,'boas-praticas','Boas práticas de Prompt Engineering','Escreva pedidos claros, reutilizáveis e fáceis de avaliar.',7,
    ['Seta dobrada','a 2,10 14,10 14,4 22,12 14,20 14,14 2,14|b 14,4 22,12 14,12|c 2,14 14,12 14,14|d 14,12 22,12 14,20']],
  [365,'avaliacao','Avaliação e testes de prompts','Monte datasets, compare versões e meça qualidade, custo e latência.',8,
    ['Balança de papel','a 12,2 14,6 12,8 10,6|b 11,7 13,7 14,20 10,20|c 4,7 20,7 16,9 8,9|a 4,8 8,16 1,16|b 20,8 23,16 16,16|d 6,20 18,20 20,22 4,22']],
  [366,'otimizacao','Otimização e automação de prompts','Compare candidatos, compacte contexto e meça cache e roteamento.',8,
    ['Foguete dobrado','a 11,2 16,5 17,13 13,17 8,12|b 11,2 16,5 13,17 12,10|c 8,11 3,16 9,16 13,17|d 17,12 22,17 14,16|a 8,17 12,19 5,23|k 12,8 1.2']],
  [367,'engenharia-software','Prompts na engenharia de software','Versione, teste, publique e monitore prompts como artefatos do produto.',7,
    ['Pasta dobrada','a 2,5 8,5 11,8 22,8 22,19 2,19|c 2,8 9,8 11,11 22,11 22,20 2,20|b 2,20 7,12 23,12 20,20|d 7,12 20,20 2,20']],
  [368,'agentes','Prompts para agentes de inteligência artificial','Defina ferramentas, regras observáveis, condições de parada e revisão.',8,
    ['Besouro de papel','a 8,5 12,2 16,5 12,8|b 6,9 12,8 12,22 6,19 4,14|c 18,9 12,8 12,22 18,19 20,14|d 6,9 2,7 6,13|d 18,9 22,7 18,13|l 8,4 5,1|l 16,4 19,1']],
  [369,'alem','Além dos prompts','Compare regras, skills, workflows, agentes, MCP e infraestrutura de verificação.',7,
    ['Ponte de papel','a 2,14 8,7 16,7 22,14 18,14 14,10 10,10 6,14|b 2,14 22,14 20,17 4,17|c 4,17 8,17 6,22 2,22|c 16,17 20,17 22,22 18,22']],
  [370,'estudos-de-caso','Exemplos práticos e estudos de caso','Evolua um classificador, teste alternativas e valide evidências e contratos.',8,
    ['Caderno dobrado','a 3,4 12,7 12,22 3,19|b 12,7 21,4 21,19 12,22|c 3,4 8,2 12,7|d 21,4 16,2 12,7|l 6,8 9,9|l 15,9 18,8|l 6,13 9,14']],
  [371,'referencias','Referências e aprofundamento em prompts','Organize uma trilha de estudo com papers, ferramentas, glossário e experimentos.',7,
    ['Farol de papel','a 12,2 17,7 7,7|c 7,8 17,8 16,12 8,12|b 9,12 15,12 17,22 7,22|d 9,16 15,16 16,20 8,20|a 5,8 1,6 1,10|b 19,8 23,6 23,10']],
];

PROMPT_ARTICLES.forEach(function([id,slug,t,sub,min,ori]){
  ARTICLES[id]={t:t,u:'pages/blog.html#prompt-'+slug,tag:'Prompt',min:id===362?19:min+6,sub:sub,ori:ori};
});

const SYSTEM_DESIGN_MODULES=[
  ['Fundamentos e requisitos',3,'Iniciante'],['Computação, redes e capacidade',8,'Iniciante'],
  ['Arquiteturas e APIs',13,'Iniciante / intermediário'],['Bancos de dados e modelagem',18,'Intermediário'],
  ['Escalabilidade e distribuição de dados',22,'Intermediário'],['Caching',25,'Intermediário'],
  ['Mensageria e processamento assíncrono',28,'Intermediário'],['Sistemas distribuídos',31,'Intermediário / avançado'],
  ['Padrões arquiteturais distribuídos',34,'Avançado'],['Resiliência e disponibilidade',36,'Avançado'],
  ['Segurança de sistemas',38,'Intermediário / avançado'],['Observabilidade e monitoramento',40,'Avançado']
].map(function([title,end,level],i,all){return {id:i+1,title:title,start:i?all[i-1][1]+1:1,end:end,level:level};});

const SYSTEM_DESIGN_ARTICLES=`
introducao-system-design|O que é System Design? Aprenda a pensar em sistemas||Architecture Evolution|System Design Canvas|componentes fronteiras trade-offs arquitetura sistemas HLD LLD|Pórtico|a 2,21 2,8 12,2 12,6 6,10 6,21|b 12,2 22,8 22,21 18,21 18,10 12,6|c 6,10 12,6 18,10 12,12
engenharia-de-requisitos|Engenharia de requisitos: projete o problema antes da solução|1|Requirements Lab|Requirements Builder|requirements user stories aceitação prioridade escopo|Prancheta|a 4,4 17,4 20,7 20,22 4,22|b 8,2 16,2 16,7 8,7|l 8,11 16,11|l 8,15 16,15|l 8,19 13,19
atributos-de-qualidade|Atributos de qualidade: o que torna um sistema realmente bom?|1,2|Quality Trade-off Explorer|Quality Attribute Matrix|non-functional performance durabilidade confiabilidade|Rosa dos atributos|a 12,1 15,8 23,9 17,14 20,22 12,17|b 12,1 9,8 1,9 7,14 4,22 12,17|c 7,14 12,10 17,14 12,17
fundamentos-de-computacao|CPU, memória, disco e os limites físicos de um sistema|1,2,3|Resource Bottleneck Simulator|Complexity Explorer|hardware bottleneck memória CPU I/O SSD complexidade|Processador vincado|b 4,5 20,5 20,19 4,19|a 8,8 16,8 16,16 8,16|l 2,8 4,8|l 2,13 4,13|l 20,8 22,8|l 20,13 22,13|l 9,19 9,22|l 15,19 15,22
concorrencia-e-paralelismo|Concorrência, paralelismo, threads e processamento assíncrono|4|Concurrency Playground|Worker Pool Estimator|event loop workers deadlock race thread paralelismo|Trilhos cruzados|a 2,5 6,5 22,19 18,19|b 18,5 22,5 6,19 2,19|c 9,11 12,8 15,11 12,15
fundamentos-de-redes|Como a internet funciona: redes, DNS e transporte de dados|4|Packet Journey|Network Transfer Calculator|OSI TCP UDP DNS rede RTT IP bandwidth|Pacote alado|a 5,8 12,3 19,8 12,12|b 5,8 12,12 12,22 5,17|c 19,8 12,12 12,22 19,17|d 1,6 5,8 5,13|d 23,6 19,8 19,13
http-e-comunicacao-tempo-real|HTTP, HTTPS e comunicação em tempo real|6|Protocol Timeline|Protocol Decision & Traffic Estimator|WebSocket polling SSE TLS HTTP3 QUIC|Sinal duplo|a 1,7 16,7 16,3 23,9 16,14 16,10 1,10|b 23,16 8,16 8,12 1,18 8,23 8,19 23,19
capacity-planning|Capacity Planning: estime usuários, tráfego, armazenamento e custos|3,4,5,6,7|Capacity Planning Lab|Capacity Calculator|RPS QPS DAU MAU pico retenção storage Little|Medidor de capacidade|a 3,13 7,7 12,4 17,7 21,13 21,21 3,21|b 12,4 17,7 21,13 21,21 12,21|d 11,14 16,8 13,16|o 12,16 1.4
arquiteturas-fundamentais|Do cliente-servidor ao monólito modular|1,2,3,4,5,6,7,8|Architecture Comparison|Monolith Readiness Checklist|client-server monolith P2P camadas contratos|Bloco modular|a 3,4 21,4 21,22 3,22|b 3,4 12,13 3,22|c 21,4 12,13 21,22|x 11,9 13,9 13,17 11,17
estilos-arquiteturais|Microservices, Event-Driven, Serverless e outros estilos arquiteturais|9|Architecture Switcher|Architecture Decision Matrix|SOA eventos microserviços células microsserviços serverless|Células conectadas|a 4,2 8,4 8,8 4,10 0,8 0,4|b 19,3 23,6 23,10 19,12 15,10 15,6|c 12,14 17,17 17,22 12,24 7,22 7,17|l 7,8 11,14|l 16,11 13,15|l 8,6 15,7
rest-api-design|REST API Design: recursos, contratos e evolução de APIs|7,9|API Design Playground|API Contract Builder|recursos REST OpenAPI offset cursor status|Contrato aberto|a 3,2 15,2 21,8 21,22 3,22|b 15,2 15,8 21,8|l 7,10 5,13 7,16|l 17,10 19,13 17,16|l 13,9 11,17
protocolos-de-api|REST, RPC, gRPC, GraphQL e Webhooks: qual comunicação escolher?|7,11|API Communication Lab|API Style Selector|protocol buffers streaming webhook contrato N+1|Conectores|a 3,4 10,4 10,10 7,13 3,10|b 14,11 21,11 21,17 18,20 14,17|l 5,2 5,4|l 8,2 8,4|l 16,9 16,11|l 19,9 19,11|l 7,13 7,19 18,22 18,20
api-gateway-e-controle-de-trafego|API Gateway, idempotência, rate limiting e proteção de contratos|8,11,12|Rate Limiter Simulator|Rate Limit Policy Builder|gateway BFF throttling token bucket 429 idempotency|Comporta|a 3,3 21,3 18,8 6,8|b 6,8 10,14 10,22 14,19 14,14 18,8|c 8,8 12,14 16,8|l 3,12 7,12|l 17,12 21,12
tipos-de-banco-de-dados|Bancos de dados: como escolher a tecnologia de persistência certa|4,8,9,10|Storage Model Explorer|Database Selection Canvas|SQL NoSQL OLTP OLAP grafo vetorial|Arquivo heterogêneo|a 2,4 11,4 11,12 2,12|b 14,3 22,6 20,12 13,10|c 2,16 9,13 12,19 5,22|d 15,14 22,17 20,22 13,20
transacoes-e-isolamento|Transações, ACID e níveis de isolamento|5,14|Transaction Isolation Lab|Isolation Level Guide|MVCC ACID lock serializable snapshot dirty read write skew|Duas janelas|a 2,3 13,3 13,16 2,16|b 11,8 22,8 22,21 11,21|c 11,8 13,8 13,16 11,16|l 5,7 9,7|l 15,15 19,15
indices-e-query-optimization|Storage Engines, índices e otimização de consultas|4,14,15|Index & Storage Engine Visualizer|Query & Pool Estimator|índice B-tree LSM WAL compaction scan pooling|Árvore paginada|a 12,2 17,7 12,11 7,7|b 4,12 8,16 4,20 0,16|b 12,15 16,19 12,23 8,19|c 20,12 24,16 20,20 16,16|l 12,11 4,12|l 12,11 12,15|l 12,11 20,12
modelagem-de-dados-relacional|Modelagem de dados: entidades, relacionamentos e normalização|14,15|ERD Modeling Lab|Schema Builder|ERD PK FK BCNF cardinalidade normal forms|Cartões ligados|a 2,2 10,2 10,10 2,10|b 14,5 22,5 22,13 14,13|c 7,16 17,16 17,23 7,23|l 10,6 14,9|l 6,10 12,16|l 18,13 14,16
schema-e-ciclo-de-vida-dos-dados|Identificadores, evolução de schemas e ciclo de vida dos dados|15,16,17|Schema Evolution Timeline|Migration & Retention Planner|migration UUID ULID backfill soft delete retenção|Páginas no tempo|a 2,3 10,3 10,16 2,16|b 8,5 16,5 16,18 8,18|c 14,8 22,8 22,21 14,21|l 4,20 9,20|l 11,22 16,22
escalabilidade-e-elasticidade|Escalabilidade vertical, horizontal e elasticidade|4,5,8,9,10|Autoscaling Simulator|Horizontal Scaling Calculator|scale up scale out autoscaling cooldown headroom|Degraus elásticos|a 2,18 8,18 8,13 14,13 14,8 22,8 22,22 2,22|b 8,13 14,13 14,22 8,22|c 14,8 22,8 22,22 14,22|d 17,2 23,2 23,6 17,6
load-balancing|Load Balancing: distribuição de tráfego e algoritmos de balanceamento|6,7,8,19|Load Balancer Playground|Traffic Distribution Calculator|L4 L7 round robin least connections sticky sessions|Distribuidor|a 9,2 15,2 18,7 12,11 6,7|b 2,15 8,15 8,22 2,22|b 9,16 15,16 15,23 9,23|c 16,15 22,15 22,22 16,22|l 12,11 5,15|l 12,11 12,16|l 12,11 19,15
database-replication|Database Replication: réplicas, failover e consistência de leitura|15,19,20|Replication Lab|Replica Lag & Capacity Estimator|read replica lag read-after-write primary fencing|Espelhos de dados|a 3,2 12,5 12,20 3,17|b 12,5 21,2 21,17 12,20|c 6,6 9,7 9,15 6,14|c 15,7 18,6 18,14 15,15|l 3,21 12,24 21,21
partitioning-e-sharding|Partitioning, Sharding e Consistent Hashing|16,17,19,20,21|Sharding & Hash Ring Simulator|Shard Planner|partição hash ring virtual nodes rebalance fanout skew|Anel segmentado|a 12,1 20,4 23,12 18,12 16,7 12,6|b 23,12 20,20 12,23 12,18 16,17 18,12|c 12,23 4,20 1,12 6,12 8,17 12,18|d 1,12 4,4 12,1 12,6 8,7 6,12
fundamentos-de-caching|Caching: onde armazenar, quando reutilizar e quanto economizar|7,8,14,19|Cache Layers Visualizer|Cache Impact Calculator|CDN hit ratio browser origin localidade|Bandejas concêntricas|a 1,5 23,5 19,21 5,21|b 4,7 20,7 17,18 7,18|c 7,9 17,9 15,15 9,15|d 10,11 14,11 12,14
estrategias-de-cache|Estratégias de cache, TTL, invalidação e políticas de eviction|21,23|Cache Policy Lab|Cache Policy Comparator|LRU LFU FIFO TTL write-through cache-aside|Ampulheta de cache|a 5,2 19,2 17,7 12,12 7,7|b 12,12 17,17 19,22 5,22 7,17|d 8,19 12,15 16,19
cache-failures|Cache Stampede, Penetration e Avalanche: falhas e mitigação|19,23,24|Cache Failure Simulator|Cache Stampede Estimator|singleflight jitter hot keys bloom stale|Cristas de avalanche|a 1,20 7,7 12,20|b 7,20 15,2 21,20|c 13,20 19,9 23,20|d 4,22 21,22 23,20 1,20
message-queues-e-pubsub|Message Queues, Brokers e Publish/Subscribe|5,10,13|Message Broker Playground|Queue Backlog Calculator|fila pubsub broker topic acknowledgment|Esteira de envelopes|a 1,7 7,7 7,15 1,15|b 9,7 15,7 15,15 9,15|c 17,7 23,7 23,15 17,15|l 1,18 23,18|l 2,7 4,10 7,7|l 10,7 12,10 15,7|l 18,7 20,10 23,7
event-streaming-e-background-jobs|Event Streaming, Background Jobs e processamento de dados|5,8,22,26|Event Stream Timeline|Streaming & Job Capacity Planner|partition offsets lag event time batch replay|Fitas de eventos|a 2,5 19,5 23,8 19,11 2,11|b 2,13 19,13 23,16 19,19 2,19|x 6,5 8,5 8,11 6,11|x 12,13 14,13 14,19 12,19
garantias-de-entrega-e-backpressure|Delivery Semantics: duplicação, ordenação, retries e backpressure|13,15,26,27|Delivery Failure Lab|Retry & DLQ Policy Builder|at least once retry dedup DLQ replay ordenação|Desvio de mensagens|a 2,6 17,6 17,3 23,8 17,13 17,10 2,10|b 7,10 11,17 19,17 19,14 23,19 19,23 19,21 9,21 3,10|d 9,21 11,17 19,17 19,21
sistemas-distribuidos-cap-pacelc|Sistemas distribuídos, falhas parciais, CAP e PACELC|6,19,21,22,26|CAP Partition Simulator|Distributed Trade-off Canvas|network partition CAP availability linearizabilidade|Rede dividida|a 2,5 8,2 10,7 6,12 1,10|b 15,13 21,10 23,15 21,22 14,22|c 4,15 9,12 11,18 7,22 2,21|l 13,2 11,9 15,10 11,16 13,22
consistencia-e-relogios-distribuidos|Modelos de consistência, relógios e ordenação distribuída|15,21,28,29|Distributed Clock Lab|Vector Clock Comparator|Lamport vector clock causal timestamp LWW|Dois mostradores|a 7,3 13,7 13,14 7,18 1,14 1,7|b 17,7 23,11 23,18 17,22 11,18 11,11|l 7,7 7,11 10,11|l 17,11 17,15 20,17
consenso-e-coordenacao-distribuida|Quorum, consenso, eleição de líder e coordenação distribuída|21,29,30|Consensus Cluster Simulator|Quorum Calculator|raft paxos gossip split brain lease majority|Votação dobrada|a 12,1 18,6 16,13 8,13 6,6|b 3,12 8,16 6,22 1,22 0,16|c 21,12 24,16 23,22 18,22 16,16|l 8,13 5,16|l 16,13 19,16|l 9,7 11,10 15,5
cqrs-e-event-sourcing|CQRS, Event Sourcing e Materialized Views|15,26,27,28,29,30|Event Sourcing Explorer|Event Model Builder|event store replay projection snapshot|Dois modelos|a 1,3 10,3 10,22 1,22|b 14,3 23,3 23,22 14,22|l 4,7 8,7|l 4,11 8,11|l 4,16 8,16|l 10,12 14,12|c 16,7 21,7 21,17 16,17
transacoes-distribuidas-e-sagas|Transações distribuídas: 2PC, Saga, Outbox e Inbox|15,26,27,28,29,30,31,32|Distributed Checkout Lab|Saga & Outbox Designer|two phase commit compensação CDC dual write|Elo de compensação|a 2,9 7,4 14,4 17,8 13,12 9,8 6,8|b 22,15 17,20 10,20 7,16 11,12 15,16 18,16|c 13,12 17,8 21,12 18,16|d 6,8 9,8 11,12 7,16 3,12
padroes-de-integracao-arquitetural|Padrões de integração e evolução arquitetural|9,10,11,12,13,26,27,28,29,30,31,32,33|Integration Pattern Explorer|Pattern Decision Cards|strangler adapter sidecar ambassador claim check|Ponte adaptadora|a 1,15 5,7 10,7 12,11 14,7 19,7 23,15 19,15 17,11 16,11 12,16 8,11 7,11 5,15|b 1,15 5,15 5,22 1,22|c 19,15 23,15 23,22 19,22
resiliencia-e-tolerancia-a-falhas|Resiliência: projete sistemas que sobrevivem a falhas|19,20,21,22,28,29,30,31,32,33,34|Resilience War Room|Timeout & Retry Budget Calculator|timeout retry jitter circuit breaker bulkhead chaos|Disjuntor|a 3,3 21,3 21,21 3,21|b 3,3 12,12 3,21|c 21,3 12,12 21,21|x 13,5 8,13 12,13 11,19 17,10 13,10
alta-disponibilidade-e-disaster-recovery|High Availability, SLO, SLA e Disaster Recovery|3,8,21,29,35|Disaster Recovery Simulator|Availability & Error Budget Calculator|RPO RTO SLI SLA backup PITR recuperação|Abrigo redundante|a 1,11 7,4 13,11 10,11 10,22 4,22 4,11|b 11,9 17,2 23,9 21,9 21,20 15,20 15,9|c 10,16 15,13 15,17 10,20
identidade-e-controle-de-acesso|Autenticação, autorização, identidade e controle de acesso|7,11,12,13|Identity Flow Visualizer|Access Policy Builder|IAM OAuth OIDC JWT RBAC ABAC PKCE|Chave dobrada|a 6,2 11,2 15,6 15,11 11,15 6,15 2,11 2,6|k 8,8 2|b 12,12 22,20 19,23 10,15|c 18,16 21,13 23,16 21,19
seguranca-arquitetural|Segurança arquitetural: threat modeling, criptografia e defesa em profundidade|6,7,13,17,35,37|Threat Modeling Lab|Threat Model & Security Checklist|STRIDE OWASP zero trust ameaça criptografia segmentação|Camadas de defesa|a 12,1 22,5 21,15 12,23 3,15 2,5|b 12,5 18,8 17,14 12,19 7,14 6,8|d 12,9 15,11 14,14 12,16 10,14 9,11
observabilidade-logs-metrics-traces|Observabilidade: logs, métricas e distributed tracing|3,8,10,26,35,36|Distributed Trace Explorer|Telemetry & Log Volume Estimator|traces spans APM OTel sampling cardinalidade|Traço em cascata|a 2,3 20,3 22,6 2,6|b 4,8 12,8 14,11 4,11|c 11,13 20,13 22,16 11,16|d 15,18 22,18 24,21 15,21|l 4,6 4,8|l 11,11 11,13|l 16,16 16,18
monitoramento-e-gestao-de-incidentes|Monitoramento, alertas, métricas de produção e gestão de incidentes|3,8,35,36,39|Production Incident Simulator|SLO & Incident Toolkit|RED USE burn rate RUM percentil postmortem RCA|Painel de sinais|a 1,3 23,3 23,20 1,20|b 3,6 21,6 21,17 3,17|c 8,20 16,20 17,23 7,23|m 4,14 7,11 10,13 13,8 16,14 20,10
`.trim().split('\n').map(function(line,index){
  var [slug,title,required,simulation,tool,keywords,icon]=line.split('|');
  var id=index+1, module=SYSTEM_DESIGN_MODULES.find(function(item){return id<=item.end;});
  var url='pages/blog.html#system-design/'+slug, prerequisiteIds=required?required.split(',').map(Number):[];
  var catalogId=371+id;
  /* As faces do origami também usam |, após o último campo de texto. */
  var ori=[icon,line.split('|').slice(7).join('|')];
  var item={id:id,catalogId:catalogId,slug:slug,title:title,moduleId:module.id,level:module.level,prerequisiteIds:prerequisiteIds,
    simulation:simulation,tool:tool,toolIds:[slug],keywords:keywords,relatedArticleIds:prerequisiteIds.slice(-3),url:url,min:({"375":20,"377":21,"378":21,"407":22,"408":22,"409":23,"410":22,"411":23})[catalogId]||12,ori:ori};
  ARTICLES[catalogId]={t:title,u:url,tag:'System Design',min:item.min,sub:tool+' · '+keywords,ori:ori};
  return item;
});
