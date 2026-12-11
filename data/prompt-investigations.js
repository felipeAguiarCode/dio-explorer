/* Cada investigação combina uma leitura, figuras e uma decisão verificável com os dados do caso. */
const PROMPT_INVESTIGATIONS = {
  introducao: {
    title: 'Como saber se alguém poderia cumprir o pedido?',
    paragraphs: [
      'Imagine que você faltou à aula e recebeu um bilhete de uma colega. Antes de pedir um resumo, pense no que fará com ele. Para estudar, talvez queira uma explicação do conteúdo. Para organizar a semana, precisa saber o que entregar e até quando. A mesma fonte serve aos dois fins. Escrever o destino da resposta ajuda a escolher o que entra e o que pode ficar de fora.',
      'Experimente este pedido com o bilhete abaixo. “Anote na minha agenda apenas compromissos confirmados. Copie o trecho que justifica cada anotação e separe dúvidas para eu perguntar à professora.” Agora dá para verificar a resposta mesmo sem conhecer a matéria. Cada compromisso precisa aparecer no bilhete. Uma pergunta em aberto continua útil porque indica o que descobrir antes de reservar tempo na agenda.'
    ],
    figures: [['introducao', 'Um pedido se desdobra em tarefa, material de consulta e entrega que pode ser conferida.', 'Neste caso, a tarefa é montar a agenda, o material é o bilhete e a entrega é uma lista de compromissos com evidência.']],
    source: 'Bilhete da aula de terça-feira',
    evidence: '“A lista 2 será entregue na sexta. A professora cogitou um plantão no sábado e vai confirmar na próxima aula.”',
    question: 'Quais anotações você pode fazer com base no bilhete?',
    claims: [
      ['Entregar a lista 2 na sexta.', true, '“Será entregue na sexta” estabelece um compromisso e identifica a atividade.'],
      ['Reservar sábado para um plantão já confirmado.', false, '“Cogitou” e “vai confirmar” deixam o evento em aberto. Marcá-lo como certo mudaria o sentido do recado.'],
      ['Perguntar na próxima aula se haverá plantão.', true, 'A anotação registra uma dúvida com um momento para resolvê-la, sem inventar um compromisso.']
    ]
  },
  funcionamento: {
    title: 'Por que duas continuações podem fazer sentido?',
    paragraphs: [
      'Leia “O livro chegou” e tente completar a frase. “Hoje” acrescenta tempo e “rasgado” descreve o estado do exemplar. As duas palavras cabem no português. Se o texto anterior for uma reclamação sobre a embalagem, a segunda continuação ganha contexto. O modelo também usa o prefixo disponível a cada escolha. Quando a continuação muda, o prefixo que orienta a próxima escolha muda junto.',
      'Para estudar a amostragem, congele uma única posição. No quadro abaixo, as probabilidades são inventadas para que você possa refazer os cortes à mão. Ordene os candidatos e some as parcelas até atingir o limiar. Só depois imagine o sorteio entre os que ficaram. Essa operação responde a uma pergunta local sobre o próximo token. Para medir se o relato inteiro é fiel ao livro recebido, você ainda precisa confrontá-lo com o registro da entrega.'
    ],
    figures: [['funcionamento', 'Um prefixo se ramifica em continuações e cada ramo recebe novos tokens possíveis.', 'Siga um caminho por vez. Depois de escolher “chegou”, a próxima escolha parte de “O livro chegou”.']],
    source: 'Uma posição de geração',
    evidence: 'Distribuição didática já ordenada: A = 50%, B = 30%, C = 15%, D = 5%. Aplique somente Top-P de 75%, retendo o menor prefixo que alcança o limiar.',
    question: 'Quais afirmações descrevem esse sorteio?',
    claims: [
      ['A sozinho já atinge o limiar.', false, 'Se o corte parasse em A, a massa acumulada seria de 50%. Ainda faltariam 25 pontos percentuais.'],
      ['A e B formam o conjunto retido.', true, '50% + 30% = 80%. É a primeira soma a alcançar pelo menos 75%, mesmo que ultrapasse o limiar.'],
      ['Depois de normalizar, B tem 37,5% de chance entre os retidos.', true, 'A massa retida é 0,80. Dividir 0,30 por 0,80 dá 0,375. Uma amostra ainda pode escolher B.']
    ]
  },
  anatomia: {
    title: 'Onde termina a evidência de uma decisão?',
    paragraphs: [
      'Uma biblioteca quer contar pedidos de renovação. O chamado “Ontem renovei um livro. Hoje quero retirar outro” contém exatamente a palavra que um classificador apressado procuraria. O erro está na unidade de análise. A biblioteca quer o pedido atual da pessoa, enquanto uma simples busca por palavra identifica qualquer menção ao assunto, inclusive uma ação já concluída.',
      'Desmonte o contrato em três partes. A instrução manda localizar o pedido atual. A fonte é o texto integral do chamado. A entrega contém uma categoria e o trecho que expressa esse pedido. Para testar a regra, mantenha a primeira frase e troque apenas a segunda por “Hoje quero renovar outro”. Se o rótulo não acompanhar a troca, examine se seus exemplos ensinam a considerar o tempo verbal e a intenção. Esse par é mais informativo do que duas mensagens com vocabulários totalmente diferentes.'
    ],
    figures: [['anatomia', 'Três folhas sobrepostas representam a tarefa, a fonte e o contrato de saída.', 'O contrato permite inspecionar o rótulo e localizar no chamado a frase usada para escolhê-lo.']],
    source: 'Contrato de triagem',
    evidence: 'Mensagem: “Ontem renovei um livro. Hoje quero retirar outro.” Categorias aceitas: retirada, renovação, outro. A evidência deve ser literal e sustentar o pedido atual.',
    question: 'Quais conclusões passam pelos critérios desse contrato?',
    claims: [
      ['A categoria é retirada.', true, 'O verbo “quero” apresenta a intenção atual e “retirar” identifica a ação.'],
      ['“Ontem renovei um livro” basta como evidência para o pedido atual.', false, 'A frase existe na fonte, mas descreve uma ação concluída. A checagem de substring sozinha aceitaria esse erro.'],
      ['“Hoje quero retirar outro” serve de evidência.', true, 'O trecho é literal e contém o pedido que define a categoria.']
    ]
  },
  hierarquia: {
    title: 'Quando duas instruções cabem na mesma resposta',
    paragraphs: [
      'Um aplicativo exibe avisos de devolução. O backend lê um campo chamado status para escolher um ícone e outro chamado mensagem para mostrar ao leitor. A pessoa que recebe o aviso prefere espanhol. Tratar essa preferência como uma ordem para traduzir todo o objeto faria o ícone desaparecer se o programa deixasse de reconhecer a chave ou o valor.',
      'Desenhe o limite de cada instrução. O aplicativo controla as chaves e os valores usados pelo código. O leitor escolhe o idioma do texto exibido. O documento consultado informa a data. Assim, você consegue atender a pedidos compatíveis e detectar conflitos campo a campo. Para testar, alterne o idioma com o mesmo documento e valide duas coisas separadamente: o programa continua reconhecendo o status e uma pessoa consegue entender o aviso no idioma escolhido.'
    ],
    figures: [['hierarquia', 'O formato envolve a mensagem, o idioma orienta seu texto e o documento fornece o conteúdo.', 'A preferência por espanhol atua dentro do campo destinado à leitura humana.']],
    source: 'Contrato do aviso',
    evidence: 'A aplicação exige as chaves status e mensagem. O único status permitido neste caso é aberto. A usuária pediu espanhol. O documento informa que a devolução vence amanhã.',
    question: 'Quais decisões atendem às instruções aplicáveis?',
    claims: [
      ['Traduzir a chave mensagem para mensaje.', false, 'O consumidor acessa a chave mensagem pelo nome exato. Renomeá-la quebra a leitura do aviso.'],
      ['Manter o valor aberto no campo status.', true, 'Esse valor pertence ao vocabulário da integração e continua reconhecível pelo programa.'],
      ['Escrever “La devolución vence mañana” no campo mensagem.', true, 'O texto respeita a preferência de idioma e preserva o único fato fornecido pelo documento.']
    ]
  },
  finalidade: {
    title: 'Uma ata pode alimentar três produtos',
    paragraphs: [
      'Ao sair de uma reunião, a coordenação precisa avisar a turma, abrir uma tarefa e decidir quando voltar a discutir o orçamento. O aviso admite paráfrase. A tarefa precisa de uma pessoa e de um prazo. Já a decisão sobre orçamento depende de uma informação que talvez ninguém tenha registrado. Um único pedido de “resumo completo” deixa a escolha desses detalhes a cargo de quem escreve.',
      'Faça três leituras da ata. Na primeira, sublinhe as decisões que a turma precisa conhecer. Na segunda, copie os compromissos atribuídos a alguém e conserve a expressão de tempo original se faltar uma data de referência. Na terceira, transforme pendências em perguntas para a próxima reunião. Essa separação também muda a avaliação. Um resumo pode ser excelente e ainda assim ser inútil para um calendário que exige dia, mês e ano.'
    ],
    figures: [['finalidade', 'Da mesma ata saem um resumo, uma ficha com campos e uma tarefa de calendário.', 'A palavra “sexta” pode entrar no aviso e na ficha literal. Para virar uma data no calendário, ela precisa de uma referência temporal.']],
    source: 'Registro sem data da reunião',
    evidence: '“A turma aprovou a visita. Bia envia o roteiro na sexta. O grupo ainda não escolheu o transporte.”',
    question: 'Quais entregas preservam a informação da ata?',
    claims: [
      ['Ficha de tarefa com responsável Bia e prazo literal “na sexta”.', true, 'Os dois campos têm apoio direto no registro. A data civil continua em aberto.'],
      ['Boletim informando que a visita e o ônibus foram aprovados.', false, 'A aprovação se refere à visita. O transporte ainda está pendente.'],
      ['Pauta para o próximo encontro com a pergunta “Qual transporte usar?”.', true, 'A pergunta deriva de uma pendência explícita e não apresenta uma escolha como concluída.']
    ]
  },
  tecnicas: {
    title: 'O que um par de exemplos ensina sobre a fronteira entre rótulos?',
    paragraphs: [
      'Considere duas mensagens sobre o mesmo botão. Em “O botão sumiu depois da atualização”, alguém relata uma perda de função. Em “Seria bom ter um botão para salvar”, alguém propõe uma função nova. Um exemplo de cada tipo ensina uma diferença que dez relatos quase idênticos de defeito deixariam implícita. O par controla o assunto e varia a intenção, justamente a propriedade que o classificador deve reconhecer.',
      'Para saber se as demonstrações ajudaram, guarde mensagens sobre outros elementos da interface. Rode primeiro o pedido sem exemplos e depois com o par, mantendo modelo, categorias e conjunto de teste. Registre em quais mensagens as versões divergem. Se várias execuções concordam com um rótulo errado, uma votação apenas repetirá o erro. Uma saída intermediária com o trecho que descreve a falha pode revelar que o critério escrito ainda confunde pedidos de melhoria com relatos de perda de função.'
    ],
    figures: [['tecnicas', 'Dois exemplos conhecidos, um defeito e uma sugestão, orientam a leitura de uma nova mensagem.', 'O atributo que separa os exemplos é o que aconteceu com a função: algo deixou de funcionar ou alguém quer acrescentar uma possibilidade.']],
    source: 'Teste reservado após incluir as demonstrações',
    evidence: 'Em 12 mensagens diferentes das demonstrações, a versão sem exemplos acertou 8 e a versão com o par acertou 10. Ambas erraram “Podia voltar a exportar, como antes”, rotulada como defeito pela equipe.',
    question: 'Quais interpretações são sustentadas pelo experimento?',
    claims: [
      ['O par acrescentou dois acertos líquidos nessa amostra.', true, 'A diferença observada é 10 − 8. Esse total não informa quais erros individuais foram corrigidos ou introduzidos.'],
      ['Qualquer texto que comece por “Podia” deve ser sugestão.', false, 'O caso reservado relata perda de uma capacidade anterior. A abertura da frase sozinha é insuficiente.'],
      ['Vale testar relatos de regressão escritos como pedidos.', true, 'O erro compartilhado identifica uma fronteira concreta. Novos casos dessa família permitem medir a próxima alteração.']
    ]
  },
  estruturacao: {
    title: 'Como um JSON válido pode registrar a quantidade errada?',
    paragraphs: [
      'Um formulário de doação precisa de dois campos. Item contém o nome do material e quantidade aceita um inteiro ou null. A entrada “Canetas, uma caixa fechada” parece fácil de estruturar, mas a unidade cadastrada no estoque é a caneta. Sabemos quantas caixas chegaram. Ainda falta saber quantas canetas havia na caixa. Um objeto com quantidade igual a 1 passa em um teste de tipo e altera o estoque de forma indevida.',
      'Escreva a unidade no contrato antes de escolher os exemplos. Peça para extrair a quantidade apenas quando o registro trouxer um número nessa unidade ou uma conversão explícita. Reserve null para ausência de informação. No consumo da resposta, trate null como uma pendência de conferência. Se a interface o transformar em zero para facilitar a soma, a distinção que você ensinou ao modelo desaparecerá na última etapa.'
    ],
    figures: [['estruturacao', 'Um objeto passa por uma verificação de estrutura e por uma comparação com a fonte.', 'A primeira verificação aceita um inteiro. A segunda examina se esse inteiro conta caixas ou canetas.']],
    source: 'Regra do estoque',
    evidence: 'Unidade de estoque: caneta. Quantidade aceita inteiro maior ou igual a zero, ou null quando desconhecida. Ficha: “Recebemos duas caixas de canetas. Uma delas tem 10 unidades. A outra ainda está lacrada.”',
    question: 'Quais avaliações estão corretas para o total de canetas?',
    claims: [
      ['O valor 2 passa no teste de tipo e falha na unidade.', true, 'Duas é a quantidade de caixas. O schema pode aceitar o inteiro mesmo que ele represente outra grandeza.'],
      ['O valor 20 pode ser registrado como total confirmado.', false, 'Só uma das caixas tem contagem conhecida. Supor a mesma quantidade na segunda introduz um dado novo.'],
      ['O total deve ficar null até contar a segunda caixa.', true, 'Há um subtotal conhecido de dez. O campo definido no contrato representa o total, que ainda está em aberto.']
    ]
  },
  frameworks: {
    title: 'O que muda quando você explicita o público?',
    paragraphs: [
      'Uma oficina de Git será anunciada em duas turmas. Na turma avançada, “traga um repositório com um conflito de merge” pode ser uma instrução suficiente. Na turma de primeiro semestre, o aviso precisa explicar o que trazer em termos que a pessoa já conhece. Em ambos os casos, o local e a hora vêm da organização. Adotar um framework ajuda a lembrar essas dimensões, mas o resultado depende do conteúdo que você coloca em cada uma.',
      'Monte primeiro uma versão curta com tarefa e formato. Depois acrescente apenas a audiência e releia as duas saídas como se fosse uma pessoa que vai à oficina. Mudou o vocabulário? Ficou claro o que levar? A hora continuou a mesma? Esse experimento isola o efeito de indicar o público. Se você também trocar o exemplo, o limite de palavras e o tom na mesma rodada, ficará difícil explicar qual mudança resolveu o problema.'
    ],
    figures: [['frameworks', 'Um pedido curto se abre em campos para público, tom e formato do aviso.', 'Use cada campo para responder a uma dúvida editorial concreta, como o que a turma já sabe ou onde o aviso será lido.']],
    source: 'Briefing da oficina',
    evidence: 'A tarefa é escrever um aviso de até 40 palavras. Oficina na sala 3, às 18h. Público iniciante, sem experiência com Git. A organização não informou se fornece computadores.',
    question: 'Quais escolhas respeitam o briefing?',
    claims: [
      ['Prometer um computador por participante para acolher iniciantes.', false, 'Tom acolhedor não fornece evidência sobre a infraestrutura. A promessa exigiria confirmação da organização.'],
      ['Explicar Git como uma ferramenta para registrar mudanças em arquivos.', true, 'A explicação considera o público e pode caber no limite de palavras.'],
      ['Conferir local e horário em todas as versões do aviso.', true, 'Esses dados permanecem critérios objetivos, mesmo quando o redator altera estilo e vocabulário.']
    ]
  },
  multimodais: {
    title: 'Como reconciliar o que aparece na tela com o que foi dito?',
    paragraphs: [
      'Um gráfico projetado no auditório traz uma barra para cada turma. No áudio da apresentação, a coordenadora comenta que ainda há fichas por lançar. Se você juntar as duas pistas na frase “a turma A terminou com 24 inscritos”, trocará uma contagem parcial por um resultado final. Cada modalidade registra uma observação, em um instante e com um alcance próprios.',
      'Peça que cada afirmação venha acompanhada de uma região ou intervalo identificável. “Barra A, rótulo acima da coluna” ajuda outra pessoa a conferir o número. “Áudio entre 00:12 e 00:16” permite conferir a ressalva. Se a legenda ficar ilegível, registre essa limitação e solicite o original. Uma transcrição pode esclarecer a condição da contagem mesmo quando não repete o número. Uma boa síntese preserva tanto a medida visível quanto a incerteza comunicada pela fala.'
    ],
    figures: [['multimodais', 'Uma região de uma figura e um intervalo de áudio fornecem evidências para um relato.', 'Vincule a quantidade ao rótulo do gráfico e o caráter parcial da contagem à fala da coordenadora.']],
    source: 'Duas observações da apresentação',
    evidence: 'Imagem, barra A: rótulo legível “24 inscrições”. Barra B: rótulo encoberto. Áudio, 00:12–00:16: “Ainda faltam lançar fichas das duas turmas”.',
    question: 'Quais frases podem entrar no relato?',
    claims: [
      ['O gráfico mostra 24 inscrições para A no momento retratado.', true, 'O rótulo sustenta a quantidade observada. A expressão de tempo evita apresentá-la como total final.'],
      ['A turma B terminou com menos de 24 inscrições.', false, 'O número de B está encoberto e a fala informa que os lançamentos continuam. Faltam dados para afirmar esse resultado final.'],
      ['A fala indica que os totais das duas turmas ainda podem mudar.', true, 'A coordenadora menciona explicitamente fichas pendentes de ambas as turmas no intervalo indicado.']
    ]
  },
  contexto: {
    title: 'Qual versão da fonte responde à pergunta?',
    paragraphs: [
      'Uma leitora quer saber por quanto tempo podia levar um livro emprestado em maio. A busca retorna duas edições do regulamento. A mais recente é excelente para quem visita a biblioteca hoje, mas entrou em vigor em junho. Se a seleção ordenar apenas pela data de publicação e enviar só o primeiro resultado, uma resposta bem redigida poderá citar a fonte errada com toda a precisão.',
      'Transforme a pergunta em condições de seleção. Identifique o público, a data do empréstimo e a regra procurada. Para uma consulta atual, elimine cópias e versões vencidas. Para uma consulta histórica, filtre primeiro pelo intervalo de vigência, depois recupere o trecho sobre o prazo. Envie junto o identificador da edição. Assim, quem revisa pode distinguir uma falha de recuperação, em que a edição certa nunca chegou, de uma falha de leitura, em que o modelo recebeu a edição certa e extraiu o prazo errado.',
      'Teste também o caso em que o arquivo de maio está indisponível. A resposta verificável passa a ser que falta a regra daquele período. O regulamento de junho pode orientar uma consulta sobre junho, mas não preenche a lacuna histórica. Esse caso é importante para avaliar sistemas que quase sempre encontram algum documento, mesmo quando nenhum serve à pergunta.'
    ],
    figures: [
      ['contexto', 'Documentos atuais, antigos e duplicados passam por seleção antes de um trecho apoiar a resposta.', 'Para orientar um empréstimo de hoje, basta enviar a regra vigente e sua identificação. Cópias ocupam espaço sem acrescentar evidência.'],
      ['contexto-vigencia', 'Duas edições de um regulamento aparecem em uma linha do tempo com maio e junho.', 'Ao consultar o passado, a data do fato determina a edição relevante. A publicação mais recente pode ficar fora do contexto.']
    ],
    source: 'Catálogo de regulamentos',
    evidence: 'R1, vigente até 31/05 inclusive: empréstimo por 14 dias. R2, vigente a partir de 01/06: empréstimo por 21 dias. Pergunta: “Qual era o prazo em 20/05?”',
    question: 'Quais decisões preservam a vigência das fontes?',
    claims: [
      ['Usar R2 por ter data de publicação mais recente.', false, 'Em 20/05 R2 ainda não estava vigente. A prioridade temporal depende da data perguntada.'],
      ['Responder 14 dias e citar R1.', true, 'O dia 20/05 pertence ao período de R1, e o prazo aparece nessa edição.'],
      ['Se só R2 for recuperada, indicar a falta da edição de maio.', true, 'A única fonte disponível cobriria outro intervalo. Registrar a lacuna permite corrigir a recuperação.']
    ]
  },
  seguranca: {
    title: 'Quem pode transformar um rascunho em alteração?',
    paragraphs: [
      'No catálogo de uma escola, um monitor encontra um erro no título de um livro. O assistente prepara um rascunho com o título corrigido. Nesse ponto há três perguntas independentes. O texto da correção faz sentido? O livro indicado é o certo? A conta do monitor pode alterar esse registro? Uma avaliação que confira só a primeira pergunta aprovaria uma ação que o serviço de catálogo talvez deva recusar.',
      'Atribua a cada parte do sistema uma decisão que ela possa verificar. O modelo redige a sugestão a partir dos campos que recebeu. O serviço identifica a conta autenticada e consulta sua permissão para a ação e o registro específicos. A interface mostra o estado efetivo da operação. Se o serviço conservar apenas um rascunho, a confirmação apresentada ao monitor deve dizer “sugestão registrada”. Dizer “título atualizado” criaria uma divergência entre a conversa e o catálogo.'
    ],
    figures: [['seguranca', 'Uma proposta de edição chega a um serviço que distingue permissão de consulta e de escrita.', 'O serviço pode permitir a leitura do registro e ao mesmo tempo impedir que a sugestão altere o catálogo.']],
    source: 'Registro da operação fictícia',
    evidence: 'Conta do monitor: leitura do livro 82. Texto proposto: revisão do título. Serviço de catálogo: edição recusada. Sistema de sugestões: rascunho 19 salvo para a bibliotecária.',
    question: 'Quais informações podem ser confirmadas ao monitor?',
    claims: [
      ['A sugestão 19 ficou registrada para revisão.', true, 'O sistema de sugestões confirmou a gravação desse rascunho.'],
      ['O título do livro 82 já foi corrigido no catálogo.', false, 'O serviço responsável pela escrita recusou a alteração. Salvar o rascunho teve outro efeito.'],
      ['A edição depende de uma conta com permissão sobre o registro.', true, 'No caso descrito, o monitor tem acesso de leitura. A escrita precisa passar pela verificação do serviço.']
    ]
  },
  problemas: {
    title: 'O erro está na conta ou no significado da pergunta?',
    paragraphs: [
      '“Qual foi o movimento médio da biblioteca?” parece um pedido numérico simples. No balcão, movimento pode significar pessoas que entraram, empréstimos realizados ou dias com atendimento. Uma resposta pode dividir corretamente dois números e ainda medir algo diferente do que a direção pretendia. Antes de ajustar o tom ou pedir mais cuidado na conta, descubra qual decisão o indicador vai orientar.',
      'Para dimensionar o balcão de empréstimos, conte transações por dia de atendimento. Para estudar o alcance da biblioteca, conte pessoas distintas no período. Uma mesma pessoa pode realizar vários empréstimos e voltar em dias diferentes. Por isso, totais diários de pessoas distintas não bastam para calcular o número de pessoas distintas da semana. Escreva a unidade no nome do indicador e peça para explicitar numerador, denominador e período. Isso torna a ambiguidade visível antes de ela virar uma conclusão gerencial.'
    ],
    figures: [['problemas', 'A partir de um dia, dois ramos distinguem pessoas presentes e empréstimos realizados.', 'Uma pessoa pode gerar várias transações. Escolher a unidade de contagem muda a pergunta que os dados conseguem responder.']],
    source: 'Dois dias de atendimento',
    evidence: 'Segunda: 8 empréstimos, 5 pessoas distintas. Terça: 12 empréstimos, 7 pessoas distintas. O relatório não traz identificadores que permitam saber quem voltou.',
    question: 'Quais números podem ser calculados com esses registros?',
    claims: [
      ['A média foi de 10 empréstimos por dia de atendimento.', true, 'Foram 20 transações em dois dias. A unidade é empréstimos por dia.'],
      ['Houve exatamente 12 pessoas distintas no período inteiro.', false, 'Uma pessoa pode ter sido contada na segunda e na terça. Somar 5 e 7 não elimina essas repetições.'],
      ['A média das contagens diárias de pessoas distintas foi 6.', true, 'A média de 5 e 7 é 6. O nome do indicador explicita que a deduplicação acontece dentro de cada dia.']
    ]
  },
  'boas-praticas': {
    title: 'Como saber se uma correção apagou uma distinção importante?',
    paragraphs: [
      'Na conferência de materiais, uma linha em branco pode significar que ninguém contou a caixa ainda. Zero significa que alguém contou e encontrou a caixa vazia. Se o almoxarifado somar tudo, os dois casos parecem equivalentes. Na próxima compra, porém, um deles exige reposição e o outro exige conferência. O prompt precisa conservar essa diferença até a saída.',
      'Construa três fichas pequenas que difiram apenas na quantidade. Em uma, escreva um número positivo. Em outra, registre zero explicitamente. Deixe a terceira sem contagem. Faça uma alteração por rodada e mantenha as três fichas no teste. Se uma instrução como “preencha todos os números” resolver o primeiro caso e converter ausência em zero no terceiro, você terá um exemplo preciso para revisar a redação. Avalie também o que o consumidor faz com o valor recebido.'
    ],
    figures: [['boas-praticas', 'Três fichas distinguem uma quantidade positiva, uma contagem igual a zero e uma quantidade desconhecida.', 'Na interface de estoque, a caixa vazia pode seguir para reposição e a caixa sem contagem para conferência.']],
    source: 'Regra de preenchimento',
    evidence: 'Use um inteiro para contagem explícita e null para contagem ausente. Fichas recebidas: A “3 cadernos”, B “0 cadernos”, C “cadernos”.',
    question: 'Quais transformações conservam o sentido da contagem?',
    claims: [
      ['A → 3 e B → 0.', true, 'As duas fichas declaram a quantidade. Zero é um resultado observado.'],
      ['B → null porque a caixa está vazia.', false, 'Isso descartaria uma observação confirmada e acionaria uma conferência desnecessária.'],
      ['C → 1 porque o item aparece em uma linha.', false, 'Contar linhas mede registros, enquanto o campo pede unidades. A quantidade da ficha C deve ficar null.']
    ]
  },
  avaliacao: {
    title: 'Quantos alertas merecem interromper uma pessoa?',
    paragraphs: [
      'Um classificador envia para revisão humana mensagens que parecem indicar atraso. Para a coordenação, há dois custos diferentes. Um alerta indevido interrompe alguém. Um atraso que passa despercebido deixa uma pessoa sem aviso. Dizer que o sistema “acerta em 90%” esconde como os erros se distribuem. Um conjunto com muitos casos comuns pode produzir uma média alta mesmo quando o classificador quase nunca encontra o evento raro.',
      'Em uma amostra revisada, separe o que o sistema marcou daquilo que a equipe confirmou. Para medir a precisão dos alertas, comece pelos alertas emitidos e pergunte quantos eram atrasos reais. Para medir a revocação, também chamada de sensibilidade, comece por todos os atrasos reais e pergunte quantos receberam alerta. Os dois cálculos usam o mesmo numerador e denominadores diferentes. A comparação entre versões só faz sentido se você conservar o significado de atraso e a amostra de avaliação.'
    ],
    figures: [['avaliacao', 'Casos comuns e raros vão para bandejas de avaliação separadas.', 'Inspecionar os atrasos reais como um grupo permite contar quantos ficaram sem alerta, mesmo que o conjunto completo tenha muitos casos pontuais.']],
    experiment: {
      title:'Mude o limiar de alerta',
      setup:'Em outra amostra, as mensagens com atraso receberam pontuações 90 e 55. As mensagens em dia receberam 70 e 20. Uma pontuação maior ou igual ao limiar gera alerta.',
      label:'Limiar', min:0, max:100, step:5, initial:60,
      result(threshold){
        const late=[90,55].filter(score=>score>=threshold).length;
        const onTime=[70,20].filter(score=>score>=threshold).length;
        const alerts=late+onTime;
        const precision=alerts?(late/alerts*100).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%':'indefinida (nenhum alerta)';
        return 'Alertas emitidos: '+alerts+'. Atrasos detectados: '+late+' de 2. Precisão: '+precision+'. Revocação: '+(late*50)+'%.';
      }
    },
    source: 'Amostra revisada de 100 mensagens',
    evidence: 'A equipe identificou 10 atrasos reais. O classificador emitiu 8 alertas, dos quais 6 eram de fato atrasos. As demais mensagens ficaram sem alerta.',
    question: 'Quais medidas você pode reportar?',
    claims: [
      ['A precisão dos alertas foi 75%.', true, 'Dos 8 alertas emitidos, 6 estavam corretos. A fração é 6/8.'],
      ['A revocação foi 80%, pois houve 8 alertas para 10 atrasos.', false, 'Dois dos 8 alertas eram indevidos. Somente 6 dos 10 atrasos foram detectados, o que dá 60%.'],
      ['Quatro atrasos reais ficaram sem alerta.', true, 'Havia 10 atrasos e 6 foram detectados. A diferença de 4 conta os falsos negativos.']
    ]
  },
  otimizacao: {
    title: 'Quando um caminho barato sai mais caro?',
    paragraphs: [
      'Uma equipe troca uma chamada completa por uma classificação rápida. Mensagens claras terminam ali. Casos ambíguos passam também por uma revisão. A proposta parece atraente quando se compara apenas o preço das duas chamadas iniciais. O custo por pedido resolvido inclui todas as chamadas feitas até chegar a uma decisão aceitável, inclusive o trabalho já gasto nas tentativas que seguiram para revisão.',
      'Use unidades fictícias para estimar o ponto de equilíbrio. A rota direta custa 5 por pedido. Na rota alternativa, todos custam 2 e cada revisão acrescenta 8. Com uma fração r de revisões, o custo médio fica em 2 + 8r. Ele se iguala a 5 quando r chega a 3/8, ou 37,5%. Abaixo desse ponto, ainda falta verificar se a solução entrega a qualidade combinada. Acima dele, simplificar a primeira chamada já perdeu a vantagem de custo neste modelo.'
    ],
    figures: [['otimizacao', 'Os pedidos se dividem entre uma rota direta e uma rota com revisão que acumula trabalho.', 'Some o custo da etapa rápida em todos os pedidos. A revisão só acrescenta custo aos que percorreram o segundo caminho.']],
    experiment: {
      title:'Encontre o ponto de equilíbrio',
      setup:'Varie a porcentagem de pedidos enviados à revisão. Cada pedido começa com 2 unidades de custo e cada revisão acrescenta 8. A referência direta custa 5 por pedido.',
      label:'Pedidos em revisão (%)', min:0, max:100, step:0.5, initial:40,
      result(percent){
        const cost=2+8*percent/100;
        const difference=Math.abs(cost-5).toLocaleString('pt-BR',{minimumFractionDigits:2});
        const comparison=cost===5?'As duas rotas empatam.':'Diferença por pedido: '+difference+(cost<5?' a favor da alternativa.':' a favor da rota direta.');
        return 'Custo médio da alternativa: '+cost.toLocaleString('pt-BR',{minimumFractionDigits:2})+'. '+comparison;
      }
    },
    source: 'Lote de 100 pedidos',
    evidence: 'A rota direta custaria 5 unidades por pedido. Na alternativa, os 100 passam por uma chamada de 2 unidades e 40 passam também por uma revisão de 8 unidades. A qualidade ainda não foi medida.',
    question: 'Qual conclusão já pode orientar a decisão?',
    claims: [
      ['A alternativa custa 320 unidades no lote.', false, '320 cobre as 40 revisões. Faltam as 200 unidades das chamadas iniciais.'],
      ['A rota direta saiu 20 unidades mais barata nesse lote.', true, 'A alternativa soma 200 + 320 = 520. A rota direta custaria 500.'],
      ['A rota direta deve ter acertado mais pedidos.', false, 'O lote informa custos e volumes. Para comparar acertos seria necessário revisar os resultados das duas rotas.']
    ]
  },
  'engenharia-software': {
    title: 'O que precisa voltar junto em uma reversão?',
    paragraphs: [
      'A versão 1 de um extrator entrega um campo chamado prazo. A versão 2 passa a entregar prazo_iso, e o formulário novo lê esse nome. Pouco depois do lançamento, alguém restaura apenas o prompt antigo. O modelo volta a produzir respostas perfeitamente coerentes com a versão 1, enquanto a tela nova continua esperando a chave da versão 2. Para a pessoa que consulta o formulário, a data desaparece.',
      'Trate prompt, contrato e consumidor como peças de uma mesma mudança. Uma reversão pode restaurar as três versões compatíveis ou passar por um leitor que aceite os dois formatos durante a transição. Teste um registro criado antes da troca e outro criado depois. Se houver pedidos em andamento, registre qual contrato foi escolhido ao iniciá-los. Com isso, uma resposta que chegar depois da reversão ainda poderá ser interpretada com as regras certas.'
    ],
    figures: [['engenharia-software', 'Um seletor de produção pode apontar para a versão v1 ou v2.', 'Antes de mudar o seletor, confirme que o consumidor ativo consegue ler o formato emitido pela versão escolhida.']],
    source: 'Incidente simulado na publicação',
    evidence: 'Após a reversão, a resposta gravada foi {"prazo":"sexta"}. A tela ativa lê exclusivamente prazo_iso. O registro original continua disponível e nenhuma migração de dados foi executada.',
    question: 'Quais conclusões decorrem desse registro?',
    claims: [
      ['O desaparecimento na tela comprova a exclusão do registro.', false, 'O registro existe. A evidência indica uma incompatibilidade de leitura.'],
      ['Restaurar um leitor de prazo permite exibir o valor antigo.', true, '“sexta” está presente na chave esperada pelo leitor anterior.'],
      ['Para gerar uma data ISO a partir de “sexta”, falta uma referência temporal.', true, 'O dia da semana sozinho não identifica uma data civil. Trocar o nome da chave não resolve a conversão.']
    ]
  },
  agentes: {
    title: 'O que o agente deve fazer quando a busca termina vazia?',
    paragraphs: [
      'Uma assistente de biblioteca procura até dois exemplares disponíveis sobre astronomia. A primeira consulta retorna uma lista vazia. Isso permite dizer que aquela consulta não encontrou exemplares. Para dizer que a biblioteca inteira não tem o livro, seria preciso conhecer a cobertura da busca, os termos usados e o estado do catálogo. Conservar a observação exata evita transformar uma falha de busca em uma conclusão sobre o acervo.',
      'Defina condições de parada que possam ser verificadas fora da conversa. Neste caso, o serviço permite duas consultas. Depois de uma busca vazia, uma reformulação de “astronomia infantil” para “astronomia” ainda pode acrescentar informação. Depois da segunda, o contador encerra a execução. A mensagem ao leitor deve distinguir os títulos efetivamente localizados do que precisaria de outra consulta.',
      'Quando o pedido aceita “até dois”, um único exemplar confirmado já pode atender à solicitação. Se o catálogo estiver indisponível nas duas tentativas, o encerramento tem outro sentido: a busca ficou inconclusiva. Guarde o motivo de parada ao lado dos resultados. Essa pequena distinção permite que a interface mostre uma recomendação em um caso e ofereça atendimento da biblioteca no outro.'
    ],
    figures: [
      ['agentes', 'O ciclo liga consulta, observação e decisão, com um contador e uma saída para a entrega.', 'No losango, pergunte “Outra consulta é necessária e permitida?”. Em caso positivo, volte ao catálogo. Ao sair do ciclo, entregue os resultados e indique o que ficou em aberto.'],
      ['agentes-parada', 'Dois estados finais mostram uma lista confirmada e uma consulta inconclusiva que exige acompanhamento.', 'Encerrar a execução e atingir o objetivo são eventos distintos. Registre qual deles aconteceu.']
    ],
    source: 'Histórico de uma sessão',
    evidence: 'Pedido: até dois títulos disponíveis. Limite: duas consultas. Consulta 1 por “astronomia infantil”: vazia. Consulta 2 por “astronomia”: um exemplar disponível de Guia do céu. Contador final: 2 de 2.',
    question: 'Quais ações o histórico sustenta?',
    claims: [
      ['Entregar Guia do céu como título confirmado.', true, 'Um exemplar disponível satisfaz o pedido de até dois e tem uma consulta como evidência.'],
      ['Abrir outra consulta para completar exatamente dois títulos.', false, 'Duas consultas já foram usadas e o pedido admite uma lista menor.'],
      ['Afirmar que o catálogo inteiro só possui um livro de astronomia.', false, 'As observações descrevem os resultados de duas buscas. Elas não provam a composição integral do acervo.']
    ]
  },
  alem: {
    title: 'O instante entre consultar e reservar um livro',
    paragraphs: [
      'A consulta mostra um exemplar disponível. Enquanto a resposta está sendo redigida, outra pessoa conclui a reserva. O texto “Sua reserva está confirmada” pode soar perfeitamente adequado e ainda descrever um estado que nunca existiu para o primeiro leitor. Esse intervalo entre observar a disponibilidade e registrar a reserva é um problema do fluxo da aplicação.',
      'Organize o fluxo em torno do resultado do serviço. A consulta informa a disponibilidade observada. A solicitação de reserva verifica a condição no momento de registrar a operação. O prompt de comunicação recebe o resultado dessa tentativa e um identificador quando houver confirmação. No teste, faça a consulta retornar disponível e a reserva retornar indisponível. O comportamento esperado é uma mensagem sobre a mudança de disponibilidade. É essa combinação de respostas que revela se a integração respeita a ordem dos acontecimentos.'
    ],
    figures: [['alem', 'A consulta ao catálogo precede a reserva, e a mensagem deriva do resultado registrado pelo serviço.', 'O retorno da operação de reserva é a evidência para confirmar uma reserva ao leitor.']],
    source: 'Linha do tempo do serviço',
    evidence: '09h00: consulta informou um exemplar livre. 09h01: o serviço respondeu “indisponível” à solicitação de reserva. Nenhum identificador de reserva foi emitido.',
    question: 'O que a mensagem ao leitor pode dizer?',
    claims: [
      ['“Sua reserva está confirmada desde as 09h00.”', false, 'O primeiro evento é uma consulta. Nenhuma reserva foi confirmada.'],
      ['“O exemplar estava livre na consulta e ficou indisponível na tentativa de reserva.”', true, 'A frase preserva a ordem e o resultado dos dois eventos registrados.'],
      ['“Sua reserva entrou automaticamente na fila de espera.”', false, 'Não existe operação de fila de espera no histórico. Seria necessário consultar ou registrar esse novo efeito.']
    ]
  },
  'estudos-de-caso': {
    title: 'Em qual etapa a intenção do leitor se perdeu?',
    paragraphs: [
      'Uma equipe divide a triagem em duas etapas. A primeira recorta uma frase da mensagem. A segunda escolhe a fila com base nesse recorte. O painel final só mostra o rótulo. Quando alguém reclama de um encaminhamento, aumentar o número de exemplos do classificador parece uma correção razoável. Mas, se a frase decisiva foi descartada antes, o classificador nunca chegou a vê-la.',
      'Para localizar a perda, guarde um caso sintético com mensagem completa, recorte produzido e rótulo esperado. Avalie o extrator perguntando se o recorte contém a intenção atual. Depois rode o classificador sobre um recorte revisado por uma pessoa. Se a classificação funcionar com o recorte revisado, você tem uma hipótese sobre a etapa responsável. Volte a testar a cadeia inteira após corrigir o extrator: melhorar a evidência de um caso pode aumentar o tamanho dos recortes e introduzir ruído em outros.'
    ],
    figures: [['estudos-de-caso', 'Um recorte parcial perde parte de uma mensagem e leva a uma classificação diferente.', 'Compare o resultado com o recorte produzido e com um recorte revisado para descobrir onde investigar primeiro.']],
    source: 'Um caso de regressão',
    evidence: 'Mensagem: “Já retirei o livro. Agora preciso renovar o prazo.” Recorte automático: “Já retirei o livro.” Resultado: retirada. Com o recorte revisado “Agora preciso renovar o prazo”, o mesmo classificador retornou renovação.',
    question: 'Quais conclusões você levaria para a revisão?',
    claims: [
      ['O recorte automático perdeu a solicitação atual.', true, 'A solicitação está na segunda frase, ausente no texto enviado à classificação.'],
      ['Esse teste comprova que o classificador está correto em todos os casos.', false, 'O teste cobre uma mensagem e uma troca de recorte. Outras intenções e combinações continuam sem avaliação.'],
      ['Um teste do extrator pode exigir que o recorte preserve o pedido de renovação.', true, 'Esse critério permite detectar a perda antes de observar o rótulo final.']
    ]
  },
  referencias: {
    title: 'Como transformar uma leitura em uma hipótese testável?',
    paragraphs: [
      'Você lê um trabalho que relata ganho de classificação com demonstrações no prompt. Para transportar a ideia até o seu problema, registre o que estava sendo comparado: tarefa, dados, versão sem demonstrações e medida de sucesso. Anote também uma diferença importante. O artigo pode usar categorias balanceadas, enquanto a biblioteca recebe quase só pedidos de renovação. Essa diferença muda o peso de cada tipo de erro na média final.',
      'Use o artigo para formular a hipótese, o manual para configurar a chamada e o caderno de testes para registrar o que aconteceu na biblioteca. Em uma primeira rodada, congele as mensagens reservadas, separe as demonstrações e compare as duas versões pelo mesmo critério. Guarde as contagens brutas ao lado dos percentuais. “Dois acertos a mais em dez casos” deixa o alcance da observação mais claro para quem vai decidir se vale ampliar a amostra.'
    ],
    figures: [['referencias', 'Um artigo, um manual e um registro experimental contribuem para um teste.', 'Cada fonte responde a uma pergunta diferente: qual hipótese investigar, como executar a chamada e qual resultado foi observado localmente.']],
    source: 'Ficha de leitura e experimento',
    evidence: 'Artigo: relata ganho em outra coleção de dados. Manual: mostra como incluir demonstrações na chamada. Teste local: os mesmos 10 casos reservados passaram de 6 acertos sem demonstrações para 8 com demonstrações.',
    question: 'Quais afirmações você pode incluir no relatório?',
    claims: [
      ['O ganho observado no teste local foi de 20 pontos percentuais.', true, 'A proporção passou de 60% para 80%. A diferença absoluta é de 20 pontos percentuais.'],
      ['O manual do provedor garante esse ganho em produção.', false, 'O manual descreve como configurar a entrada. O resultado medido pertence às dez mensagens do teste local.'],
      ['Vale repetir com mais mensagens e separar acertos por categoria.', true, 'Isso permite verificar se a diferença permanece e identificar classes pouco representadas na primeira rodada.']
    ]
  },
};
