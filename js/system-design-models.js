/* Modelos puros e determinísticos, executados somente com dados locais. */
const SD_MODELS=(function(){
  'use strict';
  const n=(label,value,max=1000000,min=0,step=1)=>({type:'number',label,value,max,min,step});
  const s=(label,options)=>({type:'select',label,options,value:options[0]});
  const t=(label,value='')=>({type:'text',label,value});
  const b=(label,value=false)=>({type:'checkbox',label,value});
  const model=(fields,rule,run)=>({fields,rule,run});
  const number=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:3});
  const f=value=>Number.isFinite(value)?number.format(value):'indefinido';
  const output=(text,rows=[],format='txt')=>({text,rows,format});
  const trace=(text,frames,rows=[])=>({text,frames,rows,format:'txt'});
  const json=value=>output(JSON.stringify(value,null,2),[],'json');
  const md=text=>output(text,[],'md');
  const split=text=>text.trim()?text.trim().split(/[\s,]+/):[];
  const lines=text=>text.split('\n').map(row=>row.trim()).filter(Boolean);
  const booleans=(...values)=>values.filter(Boolean).length;
  const bounded=v=>Math.max(0,v);
  const safeName=value=>typeof value==='string'&&/^[a-z][a-z0-9_]{0,39}$/.test(value);
  const ceil=(a,b)=>b>0?Math.ceil(a/b):null;
  const err=message=>output(message);
  const table=(labels,values)=>labels.map((label,i)=>[label,values[i]]);
  const frame=(label,detail,status='normal')=>({label,detail,status});
  const milliseconds=1000, day=86400, gb=1e9, gib=1024**3;

  function capacity([users,actions,peak,payload,write,retention,replicas,limit,target,duration,price]){
    const mean=users*actions/day, max=mean*peak, bytes=max*payload;
    const volume=mean*day*(write/100)*retention*replicas*payload;
    const instances=ceil(max,limit*target/100);
    return output('RPS médio '+f(mean)+' e pico '+f(max)+'. Instâncias '+f(instances)+'. Custo por janela informada '+f(instances*price)+'.',[
      ['Banda de pico em B/s',bytes],['Banda de pico em Mb/s',bytes*8/1e6],['Armazenamento GB',volume/gb],['Armazenamento GiB',volume/gib],
      ['Concorrência média em regime estável',mean*duration/1000],['Instâncias',instances],['Custo unitário × instâncias',instances*price],
    ]);
  }
  function cachePolicy(policy,capacity,access){
    const map=new Map(), events=[]; let hits=0, evictions=0;
    access.forEach((key,i)=>{
      const hit=map.has(key); let victim='';
      if(hit){hits++; const item=map.get(key); item.last=i; item.frequency++;}
      else if(capacity>0){
        if(map.size>=capacity){
          const ordered=[...map.entries()].sort(([,a],[,b])=>policy==='LRU'?a.last-b.last:policy==='LFU'?a.frequency-b.frequency||a.created-b.created:a.created-b.created);
          victim=ordered[0][0]; map.delete(victim); evictions++;
        }
        map.set(key,{last:i,created:i,frequency:1});
      }
      events.push([i+1,key,hit?'hit':'miss',victim,[...map.keys()].join(' ')]);
    });
    return {hits,misses:access.length-hits,evictions,events};
  }
  function retryPlan(attempts,base,multiplier,cap){
    return Array.from({length:attempts},(_,i)=>[i+1,i?Math.min(cap,base*multiplier**(i-1)):0]);
  }
  function compareVectors(a,b){
    if(!a.length||a.length!==b.length||[...a,...b].some(x=>!/^\d+$/.test(x)||!Number.isSafeInteger(Number(x)))) return null;
    const steps=a.map((x,i)=>[Number(x),Number(b[i]),Math.sign(Number(x)-Number(b[i]))]);
    const greater=steps.some(x=>x[2]>0), less=steps.some(x=>x[2]<0);
    return {meaning:greater&&less?'Eventos concorrentes':greater?'B precede A':less?'A precede B':'Vetores iguais',steps};
  }
  function percentile(sorted,p){return sorted.length?sorted[Math.ceil(p*sorted.length)-1]:null;}
  function hash(value){ let h=2166136261; for(const c of String(value)) h=Math.imul(h^c.charCodeAt(0),16777619); return (h>>>0)/4294967296; }
  function random(seed){ let x=seed>>>0; return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296;}; }
  function share(total,weights){const sum=weights.reduce((a,b)=>a+b,0);return sum?weights.map(x=>total*x/sum):null;}
  function shard(key,count,mode){
    if(mode==='Faixas') return Math.min(count-1,Math.floor(Math.min(999,key)*count/1000));
    if(mode==='Módulo') return Math.floor(hash('id:'+key)*1e7)%count;
    const points=Array.from({length:count*15},(_,i)=>[hash('node:'+i),Math.floor(i/15)]).sort((a,b)=>a[0]-b[0]);
    const token=hash('key:'+key);
    return (points.find(x=>x[0]>=token)||points[0])[1];
  }

  const tools=[
    model([t('Problema','Reservar livros em uma biblioteca'),t('Usuários','Alunos e equipe da biblioteca'),t('Entradas','Identidade e ISBN'),t('Saídas','Confirmação ou recusa'),t('Requisitos','Respeitar o estoque'),t('Restrições')],
      'Cada campo vazio vira uma pendência. O canvas não define arquitetura por conta própria.',values=>md('# Esboço de sistema\n'+['Problema','Usuários','Entradas','Saídas','Requisitos','Restrições'].map((key,i)=>'\n## '+key+'\n'+(values[i].trim()||'Pendente de definição')).join('\n'))),
    model([t('Descrição','Consultar catálogo'),s('Categoria',['Funcional','Não funcional','Restrição','Invariante']),s('Prioridade',['Obrigatório','Desejável','Opcional']),t('Métrica','p95 em ms'),t('Limite'),t('Cenário','Durante o pico medido'),t('Outros requisitos. Um por linha: descrição | categoria | prioridade | métrica | limite | cenário')],
      'Requisitos de qualidade precisam de métrica, limite e cenário. Campos vazios são marcados como pendentes.',v=>{
        const rows=[v.slice(0,6),...lines(v[6]).map(line=>line.split('|'))];
        if(rows.some(row=>row.length!==6)) return err('Use seis campos por requisito adicional, separados por |.');
        return md('# Checklist de requisitos\n\n'+rows.map(row=>{
          const [desc,category,priority,metric,limit,example]=row.map(x=>x.trim()||'Pendente');
          return '- [ ] '+desc+'\n  - Categoria: '+category+'\n  - Prioridade: '+priority+'\n  - Métrica: '+metric+'\n  - Limite: '+limit+'\n  - Aceitação: '+example;
        }).join('\n\n'));
      }),
    model([t('Atributo','Durabilidade'),t('Meta e unidade','0 registros confirmados perdidos'),n('Importância (0–5)',5,5,0),s('Risco',['Alto','Médio','Baixo']),t('Justificativa','A confirmação é vinculante'),t('Outros atributos. Um por linha: atributo | meta | peso | risco | justificativa')],
      'Peso zero ou vazio significa não ponderado. O peso organiza a discussão; não escolhe arquitetura automaticamente.',v=>{
        const rows=[v.slice(0,5),...lines(v[5]).map(line=>line.split('|'))];
        if(rows.some(row=>row.length!==5||row[2]&&Number.isNaN(Number(row[2])))) return err('Use cinco campos por linha e um peso numérico ou vazio.');
        return md('| Atributo | Meta | Peso | Risco | Justificativa |\n|---|---|---|---|---|\n'+rows.map(row=>'| '+row.map(String).map(x=>x.replace(/\|/g,'\\|').replace(/\n/g,' ').trim()||'—').join(' | ')+' |').join('\n'));
      }),
    model([n('Tamanho da entrada n',1000,1000000,1)],'Contagens simbólicas de n. log₂ n usa divisão por dois. Não representam segundos.',([size])=>{
      const values=x=>[1,Math.ceil(Math.log2(x)),x,x*Math.ceil(Math.log2(x)),x*x];
      const sample=[...new Set(Array.from({length:10},(_,i)=>Math.max(1,Math.round(size**(i/9)))))];
      return output('Cada linha tem n, O(1), O(log n), O(n), O(n log n) e O(n²). A curva usa amostras progressivas de 1 até n; os valores não são tempos de execução.',sample.map(x=>[x,...values(x)]), 'csv');
    }),
    model([n('Tarefas',24,20000),n('CPU por tarefa (ms)',20,10000),n('Espera por tarefa (ms)',100,60000),n('Workers',4,512,1),n('Cores',2,128,1)],
      'Estimativa em lotes ceil(tarefas/workers) × (CPU + espera). O teto inferior considera CPU agregada dividida por cores, sem overhead.',([count,cpu,io,workers,cores])=>{
      const elapsed=Math.max(Math.ceil(count/workers)*(cpu+io),Math.ceil(count*cpu/cores));
      return output('Duração idealizada de '+f(elapsed)+' ms.',[['Lotes',Math.ceil(count/workers)],['Trabalho CPU (ms)',count*cpu],['Maior lote (ms)',cpu+io]]);
    }),
    model([n('Dados (bytes)',1000000,1e12),n('Banda (Mb/s)',100,100000,0.001,0.001),n('RTT (ms)',50,60000),n('Rodadas sequenciais',2,100)],
      'Tempo (s) = bytes × 8 ÷ (banda × 10⁶) + RTT ÷ 1000 × rodadas. Mbps decimal, sem congestionamento.',([bytes,rate,rtt,rounds])=>{
      const send=bytes*8/(rate*1e6), waiting=rtt*rounds/1000;return output(f(send+waiting)+' s no modelo ideal.',[['Transmissão (s)',send],['Rodadas (s)',waiting]]);
    }),
    model([n('Clientes',1000,1e6,1),n('Eventos por cliente/min',4,100000),n('Intervalo de polling (s)',15,600,1),n('Carga útil por evento (B)',160,1e6)],
      'Payload útil = clientes × frequência × bytes. Polling exige clientes × 60 ÷ intervalo pedidos/min; espera média ≈ intervalo/2 para chegadas uniformes.',([clients,events,interval,bytes])=>output('Compare modo de entrega e direções. Headers, heartbeats e TLS ficam fora do volume.',[
      ['Payload útil (B/min)',clients*events*bytes],['Pedidos periódicos por min',clients*60/interval],['Espera média polling (s)',interval/2],['SSE/WebSocket: conexões simultâneas',clients],
      ['Long polling','Até '+clients+' pedidos pendentes e reabertura por evento ou timeout'],['WebSocket','Troca bidirecional'],['SSE','Servidor → cliente'],
    ])),
    model([n('DAU',86400,1e9),n('Ações/dia por usuário',8,1e5),n('Fator de pico',5,500,1),n('Payload médio (B)',1024,1e9),n('Escritas (%)',20,100),n('Retenção (dias)',30,3650),n('Cópias totais',3,20,1),n('Capacidade por instância (RPS)',50,1e6,1),n('Utilização alvo (%)',70,100,1),n('Duração média (ms)',90,1e6),n('Preço unitário da janela',12,1e6)],
      'Média = DAU × ações / 86400. Pico = média × fator. Banda = pico × bytes. Espaço = escritas diárias × retenção × cópias × bytes. Instâncias = teto(pico/(capacidade × alvo)); L = média × duração em s.',capacity),
    model([n('Times com deploy independente',1,20,1),b('Banco compartilhado',true),b('Fronteiras de negócio validadas'),b('Picos distintos por módulo')],
      'Débito operacional deve ser justificado por necessidade de entrega ou escala. Nenhuma pontuação universal.',([teams,shared,boundary,spikes])=>md('# Revisão de arquitetura\n\n'+
      (teams>1||spikes?'Avaliar extração de uma fronteira: há sinal de autonomia ou escala distinta.':'Experimentar monólito modular e medir o fluxo de deploy.')+
      '\n- [ ] Confirmar necessidade de deploy separado: '+teams+' time(s)\n- [ ] '+(shared?'Separar ownership antes de extrair.':'Verificar contratos entre bancos.')+
      '\n- [ ] '+(boundary?'Testar fronteira conhecida.':'Validar fronteiras do domínio.')+'\n- [ ] Comparar escala e operação.')),
    model([t('Critério','Isolamento de falha'),n('Peso',3,10,0),n('Nota local do monólito',2,5,0),n('Nota local de células',4,5,0),t('Justificativa','Dependências de cada célula devem ser testadas')],
      'Pontuação local = peso × avaliação definida pela equipe. O cálculo não escolhe uma alternativa por conta própria.',v=>md('# Matriz de decisão\n\n'+v[0]+' (peso '+v[1]+')\n\n- Monólito: '+v[2]*v[1]+' pontos\n- Células: '+v[3]*v[1]+' pontos\n- Evidência: '+(v[4].trim()||'Pendente'))),
    model([t('Coleção em snake_case','livros'),t('Campos: nome:tipo','id:integer\ntitulo:string'),b('Incluir POST',true),s('Paginação',['cursor','offset']),b('Incluir PUT por ID'),b('Incluir DELETE por ID')],
      'Identificadores snake_case. GET retorna array; POST cria na coleção; PUT e DELETE operam por ID. A geração não executa rede.',([name,fields,write,page,put,remove])=>{
      const pairs=lines(fields).map(row=>row.split(':').map(x=>x.trim()));
      if(!safeName(name)||!pairs.length||pairs.some(([key,type],i)=>!safeName(key)||!['string','integer','number','boolean'].includes(type)||pairs.findIndex(pair=>pair[0]===key)!==i)) return err('Informe coleção e campos únicos com nome em snake_case e tipo permitido.');
      const schema={type:'object',properties:Object.fromEntries(pairs.map(([key,type])=>[key,{type}]))};
      const responses={'200':{description:'OK',content:{'application/json':{schema:{type:'array',items:schema}}}},'400':{description:'Parâmetros inválidos'}};
      const collection='/api/v1/'+name;
      const paths={[collection]:{
        get:{parameters:[{name:page,in:'query',schema:{type:page==='cursor'?'string':'integer'}}],responses},
        ...(write?{post:{requestBody:{required:true,content:{'application/json':{schema}}},responses:{201:{description:'Criado'},400:{description:'Corpo inválido'}}}}:{}),
      }};
      if(put||remove) paths[collection+'/{id}']={
        parameters:[{name:'id',in:'path',required:true,schema:{type:'string'}}],
        ...(put?{put:{requestBody:{required:true,content:{'application/json':{schema}}},responses:{200:{description:'Atualizado'},400:{description:'Corpo inválido'},404:{description:'Recurso ausente'}}}}:{}),
        ...(remove?{delete:{responses:{204:{description:'Removido'},404:{description:'Recurso ausente'}}}}:{}),
      };
      return json({openapi:'3.1.0',info:{title:'Contrato de '+name,version:'1.0.0'},paths});
    }),
    model([s('Consumidor',['Browser','Serviço interno','Parceiro']),b('Streaming'),b('Schema controlado'),n('Volume por resposta medido (B)',160,1e9),n('Respostas por minuto',500,1e8)],
      'Volume é tamanho medido × quantidade. Estilo sugerido depende da direção e de quem consegue gerenciar contratos.',([consumer,stream,schema,payload,rate])=>output(
      (consumer==='Serviço interno'&&schema?'gRPC é um candidato. Confirme clientes, rede e contratos.':consumer==='Parceiro'?'Considere HTTP para consulta e webhook para avisos.':'Considere REST ou GraphQL. Revise cache e quantidade de campos.')+
      (stream?' Para streaming, valide suporte bidirecional ou push, conforme o caso.':''),[['B/min de payload informado',payload*rate]])),
    model([s('Algoritmo',['Token bucket','Janela fixa','Janela móvel','Leaky bucket']),n('Limite por janela',30,100000,1),n('Janela (s)',10,600,1),n('Capacidade de burst',12,1e5,1),t('Escopo','tenant')],
      'Taxa sustentável média = limite / janela. Rajada depende do algoritmo e do estado atual; 429 sinaliza limitação.',([algorithm,limit,seconds,burst,scope])=>json({algorithm,scope:scope.trim()||'definir',limit,windowSeconds:seconds,burst,approximateRate:limit/seconds,rejectedStatus:429})),
    model([s('Workload',['Pedidas transacionais','Telemetria','Arquivos grandes','Consulta de caminhos','Proximidade vetorial']),b('Invariante entre registros',true),b('Muitas consultas analíticas')],
      'A recomendação é condicional ao padrão de acesso. Valide garantias transacionais, operação e custo.',([type,consistency,analytics])=>md('# Opções de persistência\n\n- Principal: '+({'Pedidas transacionais':'relacional','Telemetria':'séries temporais','Arquivos grandes':'objetos','Consulta de caminhos':'grafo','Proximidade vetorial':'índice vetorial'}[type])+
      '\n- '+(consistency?'Confirme garantia transacional para a invariante.':'Declare quais consultas toleram convergência.')+'\n- '+(analytics?'Avalie separar leituras OLAP.':'Meça latência de cada acesso principal.')+'\n- Valide restauração, retenção e custo de operação.')),
    model([b('Uma leitura não pode mudar na mesma transação',true),b('Proteger invariante entre linhas'),b('Evitar leitura de escrita sem commit',true)],
      'Compare visibilidade e ausência das anomalias no SGBD escolhido. Este guia usa hipóteses de PostgreSQL para os níveis nomeados.',([repeat,invariant,dirty])=>md('# Níveis e testes\n\n'+
      (invariant?'Avalie Serializable e retry, ou lock explícito sobre a invariante.':repeat?'Avalie Repeatable Read para manter snapshot estável.':'Avalie Read Committed para operações independentes.')+
      '\n- Teste leitura depois do commit concorrente.\n- Teste escrita concorrente a partir de um mesmo snapshot.'+(dirty?'\n- Verifique que alterações sem commit não aparecem.':''))),
    model([n('Registros',500000,1e9,1),n('Registros por página',100,10000,1),n('Seletividade (%)',1,100,0,0.01),n('Altura estimada do índice',4,100,1),n('Conexões de leitura',12,10000,1),n('Duração média (ms)',20,1e6,0.01,0.01)],
      'Scan = teto(registros/página). Lookup ideal = altura + teto(linhas filtradas/página) supondo dados contíguos. Teto de pool = conexões/duração; sem custo de CPU, I/O ou lock.',([rows,batch,pct,height,pool,duration])=>output('Modelo de páginas e capacidade teórica do pool. Não é um plano EXPLAIN.',[
        ['Páginas em scan',ceil(rows,batch)],['Páginas em lookup ideal',height+ceil(rows*pct/100,batch)],['Chamadas/s no pool',pool*1000/duration],
      ])),
    model([t('Entidades no formato tabela:pk','cliente:id\npedido:id'),t('Relacionamentos no formato tabela.campo=tabela.pk','pedido.cliente_id=cliente.id'),s('Formato',['PostgreSQL DDL','JSON']),t('Campos opcionais no formato tabela.campo:tipo:restrição','cliente.email:text:unique\npedido.criado_em:timestamp:not_null')],
      'PK e FK são BIGINT. Tipos permitidos são text, integer, bigint, numeric, boolean, date e timestamp. Use unique, not_null ou not_null+unique. SQL gerado somente como texto.',([entities,relations,format,fields])=>{
      const tables=new Map(), links=[], columns=[], checked=new Set();
      for(const row of lines(entities)){
        const [name,pk,extra]=row.split(':').map(x=>x.trim());
        if(extra||!safeName(name)||!safeName(pk)||tables.has(name)) return err('Entidades inválidas ou duplicadas. Use tabela:pk.');
        tables.set(name,pk);
      }
      if(!tables.size) return err('Inclua pelo menos uma entidade.');
      for(const row of lines(relations)){
        const match=row.match(/^([a-z][\w]*)\.([a-z][\w]*)\s*=\s*([a-z][\w]*)\.([a-z][\w]*)$/);
        if(!match) return err('Use tabela.campo=tabela.pk.');
        const [,from,column,to,pk]=match;
        if(!tables.has(from)||tables.get(to)!==pk||tables.get(from)===column||checked.has(from+'.'+column)) return err('Referência inválida ou repetida.');
        checked.add(from+'.'+column); links.push({from,column,to,pk});
      }
      const constraints={'':'',unique:' UNIQUE',not_null:' NOT NULL','not_null+unique':' NOT NULL UNIQUE'};
      for(const row of lines(fields)){
        const match=row.match(/^([a-z][\w]*)\.([a-z][\w]*):([a-z]+)(?::([\w+]+))?$/);
        if(!match)return err('Use tabela.campo:tipo[:restrição] nos campos adicionais.');
        const [,tableName,columnName,type,rule='']=match;
        if(!tables.has(tableName)||tables.get(tableName)===columnName||checked.has(tableName+'.'+columnName)
          ||!['text','integer','bigint','numeric','boolean','date','timestamp'].includes(type)||!Object.hasOwn(constraints,rule))return err('Campo duplicado, tipo ou restrição inválidos.');
        checked.add(tableName+'.'+columnName);columns.push({tableName,columnName,type,rule});
      }
      if(format==='JSON') return json({entities:Object.fromEntries(tables),relations:links,columns});
      const sql=[...tables].map(([name,pk])=>`CREATE TABLE "${name}" ("${pk}" BIGINT PRIMARY KEY${links.filter(x=>x.from===name).map(x=>`, "${x.column}" BIGINT`).join('')}${columns.filter(x=>x.tableName===name).map(x=>`, "${x.columnName}" ${x.type.toUpperCase()}${constraints[x.rule]}`).join('')});`)
        .concat(links.map(x=>`ALTER TABLE "${x.from}" ADD FOREIGN KEY ("${x.column}") REFERENCES "${x.to}" ("${x.pk}");`));
      return output(sql.join('\n'),[],'sql');
    }),
    model([s('Mudança',['Adicionar campo','Renomear campo','Remover campo']),n('Novos registros/dia',300),n('Retenção em dias',60,3650),n('Consumidores',3,10000)],
      'Em regime estável: registros/dia × retenção. Não inclui arquivos, réplicas, backups ou atraso de exclusão.',([change,rate,days,consumers])=>md('# Planejamento de migração\n\n'+change+' · '+consumers+' consumidores\n\n- [ ] Expandir com schema compatível.\n- [ ] Verificar gravadores e leitores antigos.\n- [ ] Executar backfill em lotes.\n- [ ] Comparar valores e testar rollback.\n- [ ] Remover o legado após validação.\n\nRegistros retidos estimados: '+f(rate*days)+'.')),
    model([n('Pico (RPS)',420),n('Capacidade medida por instância (RPS)',100,1e6,1),n('Alvo (%)',70,100,1),n('Falhas toleradas',1,100)],
      'Instâncias = teto(pico / (capacidade × alvo/100)) + perdas toleradas, com partilha uniforme no modelo.',([demand,rate,target,loss])=>{
        const per=rate*target/100, needed=ceil(demand,per)+loss;return output(needed+' instâncias. Capacidade após falha: '+f((needed-loss)*per)+' RPS.',[
          ['RPS no alvo por instância',per],['Instâncias úteis no pico',needed-loss],['Capacidade bruta (RPS)',needed*rate],
        ]);
      }),
    model([n('RPS total',300),t('Pesos', '2 1 1'),t('Capacidades em RPS','180 100 100'),n('Seed da amostra',42),n('Tamanho da amostra',1000,10000,1)],
      'Partilha = RPS × peso/soma. A amostra determinística faz sorteios ponderados; não modela duração.',([total,w,c,seed,size])=>{
        const weights=split(w).map(Number), capacities=split(c).map(Number);
        if(!weights.length||weights.length!==capacities.length||weights.length>20||[...weights,...capacities].some(x=>!Number.isFinite(x)||x<0||x>1e9)) return err('Informe listas de mesmo tamanho, com até 20 números não negativos.');
        const plan=share(total,weights), fractions=share(1,weights); if(!plan) return err('Pelo menos um peso precisa ser positivo.');
        const counts=weights.map(()=>0),draw=random(seed);
        for(let i=0;i<size;i++){const val=draw();let sum=0;const pos=fractions.findIndex(v=>{sum+=v;return sum>val;});counts[pos<0?counts.length-1:pos]++;}
        return output('Destino, partilha em RPS, capacidade, amostra e condição.',plan.map((value,i)=>['Servidor '+(i+1),value,capacities[i],counts[i],value>capacities[i]?'Sobrecarga estimada':'Na capacidade']), 'csv');
      }),
    model([n('Escritas/s',120),n('Aplicação da réplica/s',180,1e6,1),n('Backlog inicial',600),n('Réplicas de leitura',3,100,1),n('Capacidade de leitura por réplica (RPS)',80)],
      'Modelo FIFO uniforme. Variação = escritas − aplicação. Drenagem = backlog/excedente se houver. Tempo de serviço da fila inicial = backlog/aplicação.',([writes,apply,backlog,replicas,read])=>output(writes>=apply?'A fila não drena sob a taxa indicada.':'Drenagem ideal em '+f(backlog/(apply-writes))+' s.',[
        ['Variação por segundo',writes-apply],['Tempo de serviço da fila inicial (s)',backlog/apply],['Capacidade uniforme de leitura (RPS)',replicas*read],
      ])),
    model([n('Volume atual em GB',900,1e8),n('Crescimento projetado (%)',30,10000),n('RPS de pico',4500,1e8),n('Capacidade por shard (GB)',250,1e7,1),n('Capacidade por shard (RPS)',1000,1e7,1),n('Cópias totais',3,20,1)],
      'Número inicial = max(teto(volume projetado/GB por shard), teto(RPS/capacidade)). Cópias multiplicam armazenamento físico, não shards lógicos.',([volume,growth,traffic,gbPer,rpsPer,copies])=>{
        const projected=volume*(1+growth/100); const count=Math.max(ceil(projected,gbPer),ceil(traffic,rpsPer));
        return output('Shards lógicos iniciais: '+count+'. Valide skew pela chave de partição.',[
          ['GB físicos estimados',projected*copies],['Shards por espaço',ceil(projected,gbPer)],['Shards por volume de chamadas',ceil(traffic,rpsPer)],
        ]);
      }),
    model([n('Tráfego (RPS)',1000),n('Hit ratio (%)',92,100),n('Latência de hit (ms)',5,60000),n('Latência ponta a ponta de miss (ms)',90,60000)],
      'RPS origem = RPS × (1 − h); latência média = h × hit + (1 − h) × miss. A média não calcula percentis.',([rps,pct,hit,miss])=>{
        const h=pct/100;return output('Carga à origem: '+f(rps*(1-h))+' RPS.',[['Hits/s',rps*h],['Misses/s',rps*(1-h)],['Latência média (ms)',h*hit+(1-h)*miss]]);
      }),
    model([t('Chaves separadas por espaços','A B A C A B D B C'),n('Capacidade em chaves',2,100)],
      'FIFO usa ordem de inserção, LRU último acesso e LFU frequência; desempate LFU pela inserção mais antiga.',([raw,cap])=>{
        const keys=split(raw);if(!keys.length||keys.length>200)return err('Adicione entre 1 e 200 chaves.');
        const results=['FIFO','LRU','LFU'].map(policy=>[policy,cachePolicy(policy,cap,keys)]);
        return output(results.map(([p,r])=>p+': '+r.hits+' hits, '+r.misses+' misses, '+r.evictions+' descartes.').join('\n'),
          results.flatMap(([p,r])=>r.events.map(value=>[p,...value])),'csv');
      }),
    model([n('RPS da chave',500),n('Regeneração (ms)',200,600000),n('Chaves expirando',1000,100000),n('Intervalo de jitter (s)',10,10000),n('Seed',45,100000)],
      'Chegadas médias = RPS × duração. Coalescing ideal faz uma regeneração por chave. Jitter uniforme usa cinco faixas simuladas no intervalo indicado.',([rate,duration,keys,jitter,seed])=>{
        const arrivals=rate*duration/1000,bins=Array(jitter?5:1).fill(0),draw=random(seed);
        for(let i=0;i<keys;i++)bins[Math.floor(draw()*bins.length)]++;
        return output('Chegadas sem agrupamento: '+f(arrivals)+'. Com coalescing ideal: '+(arrivals?1:0)+' regeneração. Tabela de expirações por faixa de tempo.',bins.map((value,i)=>[f(i*jitter/bins.length)+'–'+f((i+1)*jitter/bins.length)+' s',value]));
      }),
    model([n('Entrada (mensagens/s)',45),n('Processamento por worker/s',20,1e5,1),n('Workers',2,10000),n('Fila inicial',250),n('Margem alvo (%)',20,95)],
      'Capacidade = workers × taxa por worker. Drenagem = fila/(capacidade − entrada) se positiva. Workers mínimos = teto(entrada / taxa efetiva).',([arrival,rate,workers,backlog,buffer])=>{
        const capacity=rate*workers, delta=capacity-arrival;
        return output(delta<=0?'A fila não drena nesta carga.':'Drenagem ideal em '+f(backlog/delta)+' s.',[
          ['Capacidade',capacity],['Variação da fila por segundo',-delta],['Workers mínimos com margem',ceil(arrival,rate*(1-buffer/100))],
        ]);
      }),
    model([n('Eventos/s',120),n('Bytes por evento',350,1e8),n('Retenção (dias)',3,3650),n('Partições',8,1000,1),n('Consumidores',12,1000,1),n('Capacidade por consumidor (eventos/s)',20,1e6,1),n('Duração de job (s)',30,1e6)],
      'Paralelismo de um grupo = min(partições, consumidores). Volume bruto = taxa × bytes × tempo, sem réplica/overhead. Jobs simultâneos aproximados pela Lei de Little se estáveis.',([rate,bytes,days,parts,workers,per,job])=>output('Paralelismo efetivo: '+Math.min(parts,workers)+'.',[
        ['GB retidos',rate*bytes*days*day/gb],['Capacidade do grupo (eventos/s)',Math.min(parts,workers)*per],['Consumidores necessários',ceil(rate,per)],['Se um evento abre um job por vez: jobs simultâneos',rate*job],
      ])),
    model([n('Tentativas totais',4,16,1),n('Espera inicial (ms)',100,1e6),n('Multiplicador',2,10,1,0.1),n('Teto de backoff (ms)',2000,1e7),s('Classe de erro',['Transitório','Permanente']),n('Timeout por tentativa (ms)',200,600000,1)],
      'Espera = min(teto, inicial × multiplicador^(i−2)). O tempo máximo soma timeouts e esperas. Erro permanente vai à revisão sem retry.',([attempts,base,mult,cap,kind,timeout])=>{
        const timeline=retryPlan(kind==='Permanente'?1:attempts,base,mult,cap);
        const backoff=timeline.reduce((sum,x)=>sum+x[1],0);
        return json({class:kind,timeline:timeline.map(([attempt,delayMs])=>({attempt,delayMs,timeoutMs:timeout})),totalBackoffMs:backoff,maxDurationMs:backoff+timeline.length*timeout,afterFailure:'DLQ'});
      }),
    model([t('Operação','Confirmar reserva'),t('Invariante','Estoque não negativo'),n('Latência alvo (ms)',120,60000),b('Aceita leitura antiga'),s('Durante a partição',['Aguardar coordenação','Responder com dado disponível'])],
      'Descreva resposta na falha separadamente da operação normal. Uma preferência não classifica um produto inteiro.',([op,rule,latency,stale,partition])=>md('# Distribuição por operação\n\n- Operação: '+op+'\n- Invariante: '+rule+'\n- Durante partição: '+partition+'\n- Em situação normal: medir latência de coordenação contra '+latency+' ms\n- Leitura antiga: '+(stale?'aceita dentro do limite a documentar':'não aceita')+'\n- Pergunta em aberto: como reconciliar conflitos?')),
    model([t('Vetor A','2 0'),t('Vetor B','1 1')],
      'Vetor A precede B se A ≤ B para todo componente e A < B em ao menos um. Dimensões iguais, inteiros não negativos.',([a,b])=>{
        const result=compareVectors(split(a),split(b));if(!result) return err('Use vetores não vazios da mesma dimensão com inteiros não negativos.');
        return output(result.meaning+'. Linhas: posição, A, B e sinal da diferença.',result.steps.map((values,i)=>[i+1,...values]));
      }),
    model([n('Nós N',5,100,1),n('Quorum de leitura R',2,100,1),n('Quorum de escrita W',4,100,1)],
      'Maioria = floor(N/2)+1. Interseção R/W se R+W>N; W/W se 2W>N. A interseção sozinha não garante linearizabilidade.',([nodes,r,w])=>{
        if(r>nodes||w>nodes) return err('R e W devem estar entre 1 e N.');
        const majority=Math.floor(nodes/2)+1;
        return output('Maioria: '+majority+'.', [['Interseção R/W',r+w>nodes?'Sim':'Não'],['Interseção W/W',2*w>nodes?'Sim':'Não'],['Nós dispensáveis na leitura',nodes-r],['Nós dispensáveis na escrita',nodes-w],['Nós dispensáveis à maioria',nodes-majority]]);
      }),
    model([t('Comando','ConfirmarPedido'),t('Evento','PedidoConfirmado'),n('Versão',1,100,1),t('Payload JSON','{"pedidoId":"p-01"}'),t('Projeção','Painel de pedidos')],
      'O payload deve ser um objeto JSON. Comando e fato são identificados separadamente, com versão e projeção.',([command,event,version,raw,projection])=>{
        if(!command.trim()||!event.trim()) return err('Informe comando e evento.');let payload;
        try{payload=JSON.parse(raw);}catch(error){return err('Payload JSON inválido.');}
        if(!payload||Array.isArray(payload)||typeof payload!=='object')return err('Use um objeto JSON.');
        return json({command,event,version,payload,projection,checklist:['Idempotência','Compatibilidade entre versões','Replay sem efeitos externos']});
      }),
    model([t('Passos no formato serviço:efeito:compensação','estoque:reservar:liberar\npagamento:autorizar:estornar\npedido:confirmar:'),n('Timeout por passo (ms)',1200,100000,1),n('Retries máximos',1,12),s('Saída',['JSON','Mermaid'])],
      'Cada linha é um passo; compensação vazia fica pendente. Mermaid demonstra ordem e referências, não assegura atomicidade.',([raw,deadline,retries,format])=>{
        const steps=lines(raw).map((line,i)=>{const [service,effect,compensation]=line.split(':');return {id:i+1,service,effect,compensation:compensation||null,deadlineMs:deadline,retries};});
        if(!steps.length||steps.some(x=>!x.service?.trim()||!x.effect?.trim())) return err('Use uma linha por etapa com serviço:efeito:compensação.');
        if(format==='JSON') return json({steps,outbox:true,warnings:steps.filter(x=>!x.compensation).map(x=>x.service+' sem compensação definida')});
        const escaped=x=>x.replace(/[^\p{L}\p{N} _-]/gu,' ');
        return output('flowchart LR\n'+steps.map(x=>'  s'+x.id+'["'+escaped(x.service+' '+x.effect)+(x.compensation?'':' compensação pendente')+'"]'+(x.id>1?'\n  s'+(x.id-1)+' --> s'+x.id:'')).join('\n'),[],'mmd');
      }),
    model([s('Problema',['Migrar legado','Contratos incompatíveis','Fan-out','Payload grande','Função transversal']),n('Latência A (ms)',30,60000),n('Latência B (ms)',70,60000),n('Latência C (ms)',90,60000)],
      'Se dependências são independentes: sequência = soma; paralelo ideal = máximo. Exclui rede adicional e contenção.',([problem,...latencies])=>{
        const patterns={'Migrar legado':'Strangler Fig','Contratos incompatíveis':'Adapter ou Anti-Corruption Layer','Fan-out':'Scatter-Gather','Payload grande':'Claim Check','Função transversal':'Sidecar ou Ambassador'};
        return md('# Decisão de integração\n\n- Candidato: '+patterns[problem]+'\n- Validar contratos, limites de falha e revisibilidade.\n- Sequencial ideal: '+latencies.reduce((a,b)=>a+b,0)+' ms.\n- Paralelo ideal: '+Math.max(...latencies)+' ms.');
      }),
    model([n('Deadline total (ms)',1000,600000,1),n('Timeout por tentativa (ms)',250,600000,1),n('Tentativas totais',4,16,1),n('Backoff inicial (ms)',100,100000),n('Teto de backoff (ms)',600,100000),n('Jitter máximo (%)',25,100)],
      'Limite superior conservador = tentativas × timeout + soma das esperas limitadas × (1 + jitter). A execução precisa impor o deadline e cancelar excessos.',([deadline,timeout,attempts,base,cap,jitter])=>{
        const rows=retryPlan(attempts,base,2,cap).map(([i,wait])=>[i,wait,wait*(1+jitter/100)]);
        const upper=attempts*timeout+rows.reduce((a,row)=>a+row[2],0);
        return output('Total configurado até '+f(upper)+' ms. '+(upper<=deadline?'Cabe no prazo.':'Excede o prazo. Reduza timeout, espera ou tentativas.')+' Uma operação pode gerar '+attempts+' chamadas.',rows);
      }),
    model([s('Unidade',['Tempo (min)','Requisições']),n('Total na janela',43200,1e12,1),n('SLO (%)',99.9,100,0,0.001),n('Ocorrências ruins na unidade escolhida',24,1e12),n('RTO (min)',60),n('RPO (min)',5),n('Restauração simulada (min)',40),n('Defasagem simulada (min)',3),n('Disponibilidade A (%)',99,100,0,0.001),n('Disponibilidade B (%)',99,100,0,0.001)],
      'Orçamento = total × (1 − SLO), em uma só unidade. Sob independência: série = A×B; paralelo = 1−(1−A)×(1−B), com A e B em frações. RTO mede interrupção, RPO perda potencial.',([unit,total,slo,bad,rto,rpo,restore,lag,a,b])=>{
        if(bad>total)return err('Eventos ruins não podem superar o total.');
        const limit=total*(100-slo)/100, budget=unit==='Requisições'?Math.floor(limit+1e-9):limit;
        return output('Orçamento: '+f(budget)+' ('+unit+'). '+(budget>0?'Consumido: '+f(bad/budget*100)+'%.':'Nenhuma falha permitida; razão indefinida.'),[
          ['Restante na janela',budget-bad],['RTO',restore<=rto?'Atendido':'Não atendido'],['RPO',lag<=rpo?'Atendido':'Não atendido'],
          ['Série (%) se independentes',a*b/100],['Paralelo (%) se independentes',100-(100-a)*(100-b)/100],
        ]);
      }),
    model([t('Ator fictício','ana'),s('Papel',['Leitor','Editor','Administrador']),t('Tenant do ator','A'),t('Tenant do recurso','A'),s('Ação',['read','write','delete']),b('Identidade confirmada',true)],
      'Negação padrão. Requer autenticação e mesmo tenant. Leitor permite read; editor read/write; administrador aceita as três no tenant.',([actor,role,tenant,resource,action,authenticated])=>{
        const allow=authenticated&&tenant.trim()&&tenant===resource&&(role==='Administrador'||action==='read'||(role==='Editor'&&action==='write'));
        return json({actor,role,resourceTenant:resource,action,decision:allow?'permitir':'negar',default:'negar',sameTenant:tenant===resource,authenticated});
      }),
    model([t('Ativo','Pedidos privados'),s('Categoria STRIDE',['Divulgação','Falsificação','Adulteração','Repúdio','Negação de serviço','Elevação de privilégio']),n('Impacto qualitativo (1–5)',4,5,1),n('Probabilidade qualitativa (1–5)',3,5,1),t('Controle','Autorização por objeto e tenant'),t('Responsável','Equipe de pedidos'),b('Controle validado')],
      'Pontuação qualitativa = impacto × probabilidade; um controle validado deve ser reavaliado, não reduz risco automaticamente. Não é uma auditoria.',([asset,category,impact,likelihood,control,owner,tested])=>md('# Registro de risco\n\n- Ativo: '+asset+'\n- Categoria: '+category+'\n- Pontuação inicial: '+impact*likelihood+'\n- Controle: '+(control||'Pendente')+'\n- Responsável: '+(owner||'Pendente')+'\n- '+(tested?'Reavaliar risco residual com a evidência.':'Testar autorização, isolamento e dados registrados.'))),
    model([n('RPS',200),n('Logs por requisição',4,10000),n('Tamanho de log (B)',320,1000000),n('Sampling de traces (%)',10,100,0,0.01),n('Spans/trace',7,10000),n('Tamanho de span (B)',350,1e6),n('Retenção (dias)',10,3650),t('Cardinalidades de labels','4 10 3')],
      'Volume bruto = eventos/s × bytes × segundos. Séries potenciais = produto das cardinalidades sob hipótese cartesiana. Sem compressão ou overhead.',([rps,count,size,sample,spans,spanSize,days,raw])=>{
        const labels=split(raw).map(Number);if(labels.length>8||labels.some(x=>!Number.isInteger(x)||x<1||x>1e8))return err('Informe até 8 cardinalidades inteiras positivas.');
        const logs=rps*count, traceRate=rps*sample/100*spans;
        return output('Instrumente latência, erros, saturação e trace/correlation IDs. Exemplo de log sem segredos: {"event":"buscar_catalogo","status":200}.',[
          ['Logs/s',logs],['Spans/s esperados',traceRate],['Volume bruto em GB',((logs*size)+(traceRate*spanSize))*day*days/gb],['Séries potenciais',labels.reduce((a,b)=>a*b,1)],
        ]);
      }),
    model([t('Amostras em ms, use ponto decimal','40 45 50 65 98 110 450'),n('Eventos totais',1000,1e9,1),n('Eventos ruins',30,1e9),n('SLO (%)',99,100,0,0.001),n('Alerta de burn rate',2,1000,0,0.1),t('Responsável pela resposta','Plantão de operações')],
      'Nearest-rank usa ceil(p×N)−1 no conjunto ordenado. Burn rate = fração ruim/fração permitida. SLO 100% torna a razão indefinida.',([samples,total,bad,slo,limit,owner])=>{
        const values=split(samples).map(Number);if(!values.length||values.length>500||values.some(x=>!Number.isFinite(x)||x<0)||bad>total)return err('Informe 1 a 500 latências não negativas e eventos ruins menores ou iguais ao total.');
        values.sort((a,b)=>a-b);
        const p=[.5,.95,.99].map(q=>percentile(values,q)), burn=slo===100?null:(bad/total)*100/(100-slo);
        return md('# Runbook e revisão de incidente\n\n- P50/P95/P99 (ms): '+p.map(f).join(' / ')+'\n- Taxa de erro: '+f(bad/total*100)+'%\n- Burn rate: '+f(burn)+'\n- Estado: '+(burn===null?'SLO de 100%, verifique se houve eventos ruins':burn>=limit?'Alerta pela janela informada':'Dentro do limite informado')+'\n- Responsável: '+owner+'\n- Evidência e hipótese: a registrar\n- Mitigação, confirmação e próximas ações: a registrar');
      }),
  ];

  const simulations=[
    model([b('Balanceador'),b('Cache'),b('Réplica de leitura'),b('Fila'),s('Operação',['Ler catálogo','Reservar livro']),s('Falha',['Nenhuma','Aplicação','Banco','Cache','Fila']),b('A chave já está no cache')],
      'O fluxo de leitura pode usar cache e réplica; a escrita usa primário. Uma fila transfere a etapa de trabalho, não confirma sua conclusão.',([lb,cache,replica,queue,op,failure,hit])=>{
        const read=op==='Ler catálogo', nodes=[frame('Cliente',op)];
        if(lb) nodes.push(frame('Balanceador','Encaminha para destino saudável; depende de health check.'));
        nodes.push(frame('Aplicação','Valida contrato e controle de acesso.',failure==='Aplicação'?'indisponível':'normal'));
        const cached=read&&cache&&hit&&failure!=='Cache';
        if(read&&cache) nodes.push(frame('Cache',failure==='Cache'?'Cache indisponível; acesso segue ao banco.':cached?'Hit: retorna sem ler a origem.':'Miss, consulta a origem.',failure==='Cache'?'degradado':'normal'));
        if(!cached) nodes.push(frame(read&&replica?'Réplica':'Primário',read&&replica?'Atende leitura; atraso é possível.':'Origem autoritativa.',failure==='Banco'?'indisponível':'normal'));
        if(!read&&queue) nodes.push(frame('Fila','Enfileira tarefa posterior.',failure==='Fila'?'degradado':'normal'));
        const failed=nodes.findIndex(x=>x.status==='indisponível');
        return trace('Caminho ativo para '+op+'. Componentes opcionais aumentam dependências e custos.',failed<0?nodes:nodes.slice(0,failed+1));
      }),
    model([s('Cartão',['Reservar livro','Responder rápido','Não vender estoque negativo','Alugar servidor até R$ 500']),s('Classificação escolhida',['Funcional','Não funcional','Invariante','Restrição']),s('Prioridade proposta',['Alta','Média','Baixa']),t('Métrica ou critério','')],
      'Classificação compara comportamento, condição de qualidade, invariante e restrição. Prioridade precisa ser validada com quem tem a necessidade.',([card,choice,priority,measure])=>{
        const expected={'Reservar livro':'Funcional','Responder rápido':'Não funcional','Não vender estoque negativo':'Invariante','Alugar servidor até R$ 500':'Restrição'}[card];
        return trace('Classificação de referência: '+expected+'. Prioridade proposta: '+priority+'.',[
          frame('Cartão',card),frame('Classificação',choice===expected?'Compatível com a descrição.':'Revise a finalidade do requisito.',choice===expected?'normal':'degradado'),
          frame('Aceitação',measure.trim()?'Critério informado: '+measure:'Falta definir um critério verificável.',measure.trim()?'normal':'degradado'),
        ]);
      }),
    model([s('Cenário',['Pagamentos','Chat','Analytics','Sistema interno']),n('Prioridade de consistência',5,5,0),n('Prioridade de disponibilidade',3,5),n('Prioridade de custo',2,5)],
      'O peso indica perguntas mais urgentes. Os perfis ilustram conflitos, sem notas universais ou classificação global.',([context,consistency,availability,cost])=>{
        const base={Pagamentos:'Saldo correto antes de confirmar',Chat:'Entrega contínua e reconexão',Analytics:'Processamento paralelo e frescor explícito','Sistema interno':'Pouca operação e requisitos claros'};
        const rows=[['Consistência',consistency,'Coordenação adiciona tempo à escrita.'],['Disponibilidade',availability,'Redundância precisa testar falhas correlacionadas.'],['Custo',cost,'Menos componentes reduz operação, com limites a medir.']].sort((a,b)=>b[1]-a[1]);
        return trace(base[context]+'. Investigue '+rows[0][0]+' primeiro com esses valores.',rows.map(x=>frame(x[0],x[2])),rows);
      }),
    model([n('Chegadas/s',80),n('CPU disponível (ms/s)',1000,100000,1),n('CPU por pedido (ms)',4,10000,1),n('IOPS de disco',180,1e6,1),n('Operações de disco por pedido',3,1000,1),n('RAM (MB)',512,100000,1),n('RAM por pedido em voo (MB)',20,10000,1),n('Duração média do pedido (ms)',500,100000,1)],
      'Capacidade CPU = tempo disponível/tempo usado; disco = IOPS/IO por pedido; RAM ≈ capacidade/(memória por pedido × duração em s). Sem filas internas reais.',([demand,cpu,per,io,operations,ram,memory,duration])=>{
        const stages=[['CPU',cpu/per],['Disco',io/operations],['RAM',ram/memory/(duration/1000)]];
        const weakest=stages.reduce((a,c)=>c[1]<a[1]?c:a);
        return trace('Limite modelado: '+weakest[0]+' em '+f(weakest[1])+' pedidos/s.',stages.map(([label,value])=>frame(label,f(demand/value*100)+'% da capacidade.',demand>value?'degradado':'normal')),stages);
      }),
    model([s('Modo',['Sequencial','Concorrente','Paralelo']),n('Tarefas',4,20,1),n('CPU por tarefa (ms)',25,1000,1),n('I/O por tarefa (ms)',90,10000),n('Workers paralelos',2,8,1),s('Estado compartilhado',['Corrida','Atômico','Deadlock'])],
      'Cada tarefa usa CPU antes do I/O. Concorrente intercala CPU sem paralelismo, paralelo atribui workers. A corrida usa duas leituras do mesmo contador.',([mode,count,cpu,io,workers,kind])=>{
        const cores=Array(mode==='Paralelo'?workers:1).fill(0), rows=[];
        for(let i=0;i<count;i++){
          const w=cores.indexOf(Math.min(...cores)), start=cores[w], endCpu=start+cpu, end=endCpu+io;
          rows.push(['Tarefa '+(i+1),w+1,start,endCpu,end]); cores[w]=mode==='Sequencial'?end:endCpu;
        }
        const states=kind==='Deadlock'?[frame('Worker A','Segura lock A, espera lock B.','degradado'),frame('Worker B','Segura lock B, espera lock A.','indisponível')]
          :kind==='Atômico'?[frame('Incremento A','0 → 1'),frame('Incremento B','1 → 2')]:[frame('Ler duas vezes','Ambos leem 0'),frame('Gravar duas vezes','Ambos escrevem 1; uma atualização se perde.','degradado')];
        return trace('Timeline em ms: tarefa, worker, início, fim da CPU, fim de I/O. Duração '+Math.max(...rows.map(x=>x[4]))+' ms.',states,rows);
      }),
    model([s('Transporte',['TCP','UDP']),n('RTT em ms',70,60000),n('Pacotes',8,120,1),n('Perda modelada (%)',20,100),b('DNS em cache')],
      'Perdas determinísticas com seed fixa. TCP modela uma retransmissão bem-sucedida por perda. UDP não reenvia no modelo. Não há tráfico real.',([protocol,rtt,packets,loss,dns])=>{
        const frames=[frame('DNS',dns?'Resposta do cache.':'Consulta ao resolvedor; aproximadamente '+rtt+' ms no modelo.'),frame(protocol,protocol==='TCP'?'Handshake de uma rodada.':'Datagramas sem handshake de transporte no modelo.')];
        let missing=0;
        for(let i=0;i<packets;i++) if(hash('packet:'+i)*100<loss)missing++;
        frames.push(frame('Rede',packets+' pacotes, '+missing+' perdas previstas.',missing?'degradado':'normal'),frame('Destino',protocol==='TCP'?(missing?missing+' retransmissões entregues.':'Entrega completa.'):(packets-missing)+' datagramas recebidos.'));
        return trace('Rodadas iniciais modeladas: '+((dns?0:rtt)+(protocol==='TCP'?rtt:0))+' ms.',frames,[['Enviados',packets],['Perdidos na primeira tentativa',missing],['Entregues',protocol==='TCP'?packets:packets-missing]]);
      }),
    model([s('Modo',['Polling','Long polling','SSE','WebSocket']),n('Eventos/min',6,120),n('Período de polling (s)',15,60,1),n('RTT (ms)',40,5000)],
      'Eventos espaçados igualmente em 60 s. Polling coleta no próximo tick. Push simula entrega com RTT/2 sem sobrecarga.',([protocol,events,interval,rtt])=>{
        const rows=Array.from({length:events},(_,i)=>{const event=(i+.5)*60/events;const delivery=protocol==='Polling'?Math.ceil(event/interval)*interval+rtt/1000:event+rtt/2000;return [i+1,f(event),f(delivery),f(delivery-event)];});
        return trace('Linha do tempo: evento, criação em s, entrega em s, espera em s.',[
          frame('Cliente',protocol==='Polling'?'Consulta a cada '+interval+' s.':'Abre conexão ou espera requisição pendente.'),frame('Servidor',events+' eventos no minuto.'),frame('Entrega',protocol==='Long polling'?'Reabre requisição após resposta.':protocol==='WebSocket'?'Canal bidirecional.':'Servidor entrega atualizações.'),
        ],rows);
      }),
    model([n('DAU',86400,1e9),n('Ações/dia',8,1e5),n('Fator de pico',5,500,1,0.1),n('Tamanho (B)',1024,1e8),n('Cópias',3,20,1),n('Crescimento mensal (%)',10,100),n('Meses projetados',3,24)],
      'Média = DAU×ações/86400. Pico recebe multiplicador e a série demonstra variação, não é previsão. Armazenamento demonstra 30 dias só de gravações, com crescimento composto.',([users,actions,peak,bytes,replicas,growth,months])=>{
        const mean=users*actions/day, max=mean*peak;
        const rows=Array.from({length:months+1},(_,m)=>['Mês '+m,max*(1+growth/100)**m,mean*day*30*bytes*replicas/gb*(1+growth/100)**m]);
        return trace('Série de cenário: mês, pico em RPS, espaço em GB. Para leituras e custo use a calculadora completa.',[frame('Média',f(mean)+' RPS'),frame('Pico',f(max)+' RPS'),frame('Retenção',replicas+' cópias e volume mensal modelado.')],rows);
      }),
    model([s('Arquitetura',['Client-server','Monólito acoplado','Monólito modular','P2P']),b('Adicionar regra de cobrança')],
      'O mesmo pedido muda domínio, dependências e fronteiras. Os números são quantidades da topologia ilustrada.',([kind,change])=>{
        const nodes=kind==='P2P'?['Par comprador','Descoberta','Par vendedor']:kind==='Monólito modular'?['Aplicação','Contrato interno','Módulo de pagamento','Persistência']:kind==='Monólito acoplado'?['Aplicação','Pagamento lê tabelas de catálogo','Banco compartilhado']:['Cliente','Servidor','Banco'];
        return trace('Fluxo de pedido na variante '+kind+'.',nodes.map((x,i)=>frame(x,change&&i===2?'Revisar a responsabilidade pela regra de cobrança.':i===0?'Inicia a operação.':'Recebe o fluxo da etapa anterior.')));
      }),
    model([s('Estilo',['Microsserviços','Eventos','Serverless','SOA','Microkernel','Pipe and Filter','Space-Based','Células']),b('Falha no destino principal'),n('Células',3,10,1)],
      'Um pedido percorre etapas na mesma topologia. Células isolam cargas sem dependência compartilhada neste exercício.',([style,fail,cells])=>{
        const paths={Microsserviços:['Gateway','Pedidos','Pagamento'],Eventos:['Pedidos','Broker','Consumidor'],Serverless:['Evento','Invocação','Função'],SOA:['Cliente','Barramento','Serviço'],Microkernel:['Chamada','Núcleo','Plug-in'],'Pipe and Filter':['Entrada','Normalização','Filtro'],'Space-Based':['Entrada','Grade em memória','Worker'],Células:['Roteador','Célula A','Persistência local']};
        const nodes=paths[style].map((label,i)=>frame(label,fail&&i===2?'Dependência principal indisponível.':'Processa uma etapa do pedido.',fail&&i===2?'indisponível':'normal'));
        if(style==='Células') nodes.push(frame('Demais células',cells-1+' disponíveis fora do fluxo.'),frame('Total','Sem dependência de dados compartilhada neste cenário.'));
        return trace('Estilo '+style+'.',nodes);
      }),
    model([s('Método',['GET','POST','PUT','DELETE']),s('Alvo',['Coleção de livros','Livro existente','Livro ausente']),s('Página',['Cursor','Offset']),b('Inserção concorrente antes da página')],
      'Mock local. Coleção usa página 2 de tamanho 2. Cursor preserva o último ID observado; offset fixa posição após inserções.',([method,target,page,inserted])=>{
        const data=inserted?[0,1,2,3,4,5]:[1,2,3,4,5];
        const ids=page==='Cursor'?data.filter(id=>id>2).slice(0,2):data.slice(2,4);
        const status=target==='Livro ausente'&&method!=='PUT'?404:method==='POST'?201:method==='DELETE'?204:target==='Livro ausente'?201:200;
        const body=status===404?{error:'not_found'}:status===204?null:target==='Coleção de livros'&&method==='GET'?ids.map(id=>({id})): {id:1};
        return trace('HTTP '+status+' · Content-Type: '+(body?'application/json':'sem corpo')+'\n'+(body?JSON.stringify(body):''),[
          frame('Cliente',method+' '+(target==='Coleção de livros'?'/api/v1/livros':'/api/v1/livros/'+(target==='Livro ausente'?999:1))),frame('Mock',page+(inserted?' com inserção':' sem inserção')),frame('Resposta',String(status),status>=400?'indisponível':'normal'),
        ]);
      }),
    model([s('Estilo',['REST','RPC','gRPC','GraphQL','Webhook']),n('Registros',8,500,1),n('Campos necessários',2,10,1),n('Campos disponíveis',6,10,1),b('Batch de resolução')],
      'Bytes simulados a partir de strings JSON. Para Protobuf o tamanho binário precisa ser medido; a visualização usa o conteúdo semântico equivalente.',([style,count,needed,total,batch])=>{
        if(needed>total)return err('Campos necessários não podem superar os disponíveis.');
        const selected=style==='GraphQL'?needed:total;
        const value=Array.from({length:count},(_,i)=>Object.fromEntries(Array.from({length:selected},(_,k)=>['campo'+(k+1),'dado'+i])));
        const calls=style==='GraphQL'&&!batch?count+1:1;
        return trace('Representação JSON equivalente: '+new TextEncoder().encode(JSON.stringify(value)).length+' B. Chamadas internas modeladas: '+calls+'.',[
          frame(style,style==='Webhook'?'Publica evento após confirmação.':'Solicita a mesma seleção de livros.'),frame('Resolver',calls+' acessos no cenário.'),frame('Entrega',selected+' campos por registro.'),
        ]);
      }),
    model([s('Algoritmo',['Token bucket','Janela fixa','Janela móvel','Leaky bucket']),n('Limite na janela',6,100,1),n('Janela (s)',4,60,1),n('Capacidade de burst',4,100,1),n('Requisições na primeira rajada',12,50,1),b('Repetir chave idempotente')],
      'Chegam dois lotes com 1 s entre eles. Algoritmos usam tempo virtual; leaky bucket drena a fila, token bucket repõe créditos, janelas contam amostras.',([mode,limit,window,burst,requests,repeat])=>{
        const rate=limit/window, accepted=[], frames=[]; let tokens=burst, queue=0,writes=0; const seen=new Set();
        for(let time=0;time<3;time++){
          if(time){tokens=Math.min(burst,tokens+rate);queue=Math.max(0,queue-rate);}
          const attempts=time<2?requests:0;let pass=0;
          for(let i=0;i<attempts;i++){
            const allowed=mode==='Token bucket'?tokens>=1:mode==='Leaky bucket'?queue+1<=burst:
              accepted.filter(at=>mode==='Janela móvel'?at>time-window:Math.floor(at/window)===Math.floor(time/window)).length<limit;
            if(!allowed)continue;
            if(mode==='Token bucket')tokens--;
            if(mode==='Leaky bucket')queue++;
            accepted.push(time);pass++;
            const key=repeat?'mesma-operação':time+':'+i;
            if(!seen.has(key)){writes++;seen.add(key);}
          }
          frames.push(frame('t='+time+' s',pass+' aceites, '+(attempts-pass)+' respostas 429. '+(mode==='Token bucket'?f(tokens)+' tokens.':mode==='Leaky bucket'?f(queue)+' na fila.':''),attempts>pass?'degradado':'normal'));
        }
        return trace('Efeitos no ledger local: '+writes+'. A chave deduplica requisições aceitas, não remove o limite de tráfego.',frames);
      }),
    model([s('Modelo',['Tabela','Documento','Chave-valor','Grafo','Série temporal']),s('Operação',['Consultar pedido','Listar itens','Ler últimos eventos']),n('Pedido',1,8,1)],
      'Mesma informação sintética representada em cinco formatos. A vizualização descreve os acessos necessários no modelo indicado.',([kind,op,id])=>{
        const order={id,items:['livro '+id,'caderno'],events:[{t:10,value:'criado'},{t:20,value:'pago'}]};
        const layouts={Tabela:{pedidos:[{id}],itens:order.items.map(item=>({pedido:id,item}))},Documento:order,'Chave-valor':{['pedido:'+id]:order},Grafo:{nodes:['pedido:'+id,...order.items],edges:order.items.map(item=>[id,'CONTÉM',item])},'Série temporal':order.events.map(event=>({...event,pedido:id}))};
        const access={Tabela:'Filtra por id e combina relações quando necessário.',Documento:'Busca um objeto com os campos embutidos.','Chave-valor':'Recupera objeto pela chave conhecida.',Grafo:'Segue vizinhos ou consulta propriedade.','Série temporal':'Varre intervalo de tempo e filtra tags.'};
        const result=op==='Listar itens'?order.items:op==='Ler últimos eventos'?order.events:{id,items:order.items.length};
        return trace('Representação: '+JSON.stringify(layouts[kind])+'\nResultado: '+JSON.stringify(result),[frame('Consulta',op),frame(kind,access[kind]),frame('Resultado','A consulta modelo retorna os dados do pedido '+id+'.')]);
      }),
    model([s('Isolamento',['Read Committed','Read Uncommitted','Repeatable Read','Serializable']),s('Interleaving',['Leitura repetida','Dirty read','Atualização concorrente','Write skew']),n('Estoque inicial',2,15,1),b('Adicionar lock sobre invariante')],
      'Interleavings determinísticos. A leitura suja é um modelo ANSI, não o comportamento do PostgreSQL. Serializable aborta o conflito de exemplo; o retry deve revalidar.',([isolation,kind,stock,lock])=>{
        const strict=isolation==='Serializable'||lock, snapshot=['Repeatable Read','Serializable'].includes(isolation);
        const steps=[frame('BEGIN A','Estoque inicial '+stock+'.'),frame('BEGIN B','Acesso concorrente ao mesmo domínio.')];
        if(kind==='Leitura repetida') steps.push(frame('COMMIT B',String(stock-1)),frame('Segunda leitura A',String(snapshot?stock:stock-1)));
        else if(kind==='Dirty read')steps.push(frame('Escrita B','Valor provisório '+(stock-1)),frame('Leitura A',String(isolation==='Read Uncommitted'?stock-1:stock)),frame('ROLLBACK B','Estoque volta a '+stock+'.'));
        else if(kind==='Write skew')steps.push(frame('A e B','Cada transação lê duas pessoas de plantão e altera uma linha distinta.'),frame('Commit',strict?'Uma transação precisa revalidar ou aguardar.':'No modelo de snapshot isolado, ambas podem sair e violar a invariante.',strict?'normal':'degradado'));
        else steps.push(frame('Ler estoque A/B',String(stock)),frame('Gravar A',String(stock-1)),frame('Gravar B',strict?'Revalida antes de confirmar.':'Gravou '+(stock-1)+' a partir de leitura velha.',strict?'normal':'degradado'));
        return trace(isolation+' · '+kind,steps);
      }),
    model([s('Motor',['Árvore B+','LSM']),t('Chaves inseridas','3 6 11 18 23 28 33 37'),n('Chave buscada',28,10000),n('Chaves por página ou flush',3,12,2),b('Compactar segmentos LSM')],
      'Páginas simplificadas de tamanho fixo. Árvore inspeciona separadores e uma folha. LSM faz flush em lotes e percorre segmentos do recente ao antigo.',([engine,list,key,per,compact])=>{
        const values=split(list).map(Number);if(!values.length||values.length>80||values.some(x=>!Number.isInteger(x)||x<0)) return err('Forneça 1 a 80 chaves inteiras não negativas.');
        const sorted=[...new Set(values)].sort((a,b)=>a-b), groups=[];
        const order=engine==='LSM'?values:sorted;
        for(let i=0;i<order.length;i+=per)groups.push(order.slice(i,i+per).sort((a,b)=>a-b));
        if(engine==='LSM'&&compact)groups.splice(0,groups.length,sorted);
        const visited=[];
        if(engine==='Árvore B+'){
          visited.push(frame('Raiz','Separadores: '+groups.map(group=>group.at(-1)).join(', ')));
          const leaf=groups.find(group=>group.at(-1)>=key)||groups.at(-1);
          visited.push(frame('Folha',leaf.join(', ')));
        } else {
          groups.forEach((page,i)=>visited.push(frame('Flush '+(i+1),page.join(', '))));
          const ordered=groups.slice().reverse();
          const index=ordered.findIndex(page=>page.includes(key));
          visited.push(frame('Lookup', (index<0?ordered.length:index+1)+' segmento(s) examinados.'));
        }
        return trace((sorted.includes(key)?'Chave encontrada. ':'Chave ausente. ')+'Scan completo examina '+groups.length+' página(s)/segmento(s) didáticos.',visited);
      }),
    model([t('Entidades','cliente pedido produto item'),s('Relacionamento',['1:N','N:N','1:1']),b('Normalizar dependências',true),t('Origem da referência','pedido'),t('Destino da referência','cliente'),t('Campos da origem','id,cliente_id,criado_em'),t('Campos do destino','id,nome'),b('Inverter posição visual')],
      'Use o formulário para editar entidades, campos e posições. Referências devem existir. N:N inclui uma tabela associativa.',([raw,kind,normalized,from,to,fromFields,toFields,reverse])=>{
        const entities=split(raw);if(entities.length>12||!entities.every(safeName)||!entities.includes(from)||!entities.includes(to))return err('Informe entidades válidas; origem e destino precisam existir.');
        const left=split(fromFields),right=split(toFields);
        if(!left.length||!right.length||[...left,...right].some(field=>!safeName(field))) return err('Insira nomes válidos de campos nas duas entidades.');
        const stages=normalized?[frame(from,'Campos: '+left.join(', ')),...(kind==='N:N'?[frame('Tabela associativa','Duas chaves estrangeiras e os dados da relação')]:[]),frame(to,'Campos: '+right.join(', ')+' · cardinalidade '+kind)]:[frame('Tabela plana','Repete atributos de '+from+' e '+to+'.','degradado'),frame('Atualização','Uma troca de nome precisa alcançar todas as linhas.')];
        if(reverse) stages.reverse();
        return trace(entities.length+' entidades · '+kind+'.',stages);
      }),
    model([s('Alteração',['Renomear','Adicionar','Remover']),s('Consumidor',['Versão anterior','Versão migrada']),n('Etapa de migração',1,4,1),b('Backfill concluiu')],
      'Etapas: expandir, publicar compatibilidade, preencher e contrair. Contrair torna o campo antigo indisponível quando ele foi renomeado ou removido.',([change,consumer,step,backfill])=>{
        const stages=['Expandir','Compatibilizar','Preencher','Contrair'].slice(0,step).map((phase,i)=>frame(phase,
          i===2?(backfill?'Registros preenchidos.':'Registros antigos podem faltar.'):
          i===3?(change!=='Adicionar'&&consumer==='Versão anterior'?'Contrato antigo quebrado.':'Verifique clientes e dependências.'):
          'Mantém versão anterior disponível.',i===3&&change!=='Adicionar'&&consumer==='Versão anterior'?'indisponível':i===2&&!backfill?'degradado':'normal'));
        return trace(change+' · '+consumer+'.',[frame('Contrato inicial','A operação ainda atende o schema publicado.'),...stages]);
      }),
    model([n('Tráfego de base (RPS)',70,10000),n('Pico (RPS)',420,100000),n('Capacidade por instância (RPS)',100,5000,1),n('Mínimo de instâncias',2,40,1),n('Máximo',10,40,1),n('Utilização alvo (%)',70,100,1),n('Atraso de provisionamento em s virtuais',3,15),n('Tamanho da fila',2000,50000)],
      'Atualiza a quantidade após atraso em segundos virtuais. Capacidade e fila operam em passo de 1 s; excesso além da fila é descartado.',([base,peak,cap,min,max,target,delay,queueLimit])=>{
        if(min>max)return err('O máximo não pode ser menor que o mínimo.');let count=min,pending=null,queue=0,lost=0;const rows=[];
        for(let tick=0;tick<24;tick++){
          const demand=tick>=4&&tick<14?peak:base;
          if(pending&&pending.at<=tick){count=pending.count;pending=null;}
          const wanted=Math.max(min,Math.min(max,ceil(demand,cap*target/100)));
          if(wanted!==count&&!pending){if(delay)pending={at:tick+delay,count:wanted};else count=wanted;}
          const rest=Math.max(0,queue+demand-count*cap);lost+=Math.max(0,rest-queueLimit);queue=Math.min(queueLimit,rest);
          rows.push([tick,demand,count,queue,lost]);
        }
        return trace('Passo em s, demanda, réplicas, fila e descartes acumulados.',rows.map(([tick,demand,replicas,depth,drop])=>frame('t='+tick,'Demanda '+demand+' RPS · '+replicas+' instâncias · fila '+depth+'.',drop?'indisponível':depth?'degradado':'normal')),rows);
      }),
    model([s('Algoritmo',['Round Robin','Weighted Round Robin','Least Connections','Hash de IP','Consistent Hash']),n('Requisições',30,150,1),n('Peso de A',2,10,1),n('Peso de B',1,10,1),b('Servidor B indisponível'),n('Duração em A (ticks)',6,30,1),n('Duração em B (ticks)',3,30,1),n('Capacidade de conexões de A',12,100,1),n('Capacidade de conexões de B',4,100,1)],
      'Uma chamada por tick. Pesos afetam distribuição; duração define a pressão. Quando o destino escolhido está cheio, a chamada é recusada no modelo.',([algorithm,count,a,b,off,ad,bd,ac,bc])=>{
        const active=off?[0]:[0,1], connection=[[],[]], sent=[0,0], rows=[];let moved=0;
        let refused=0; const capacities=[ac,bc], times=[ad,bd];
        for(let i=0;i<count;i++){
          const key='client:'+i%10;
          const base=algorithm==='Consistent Hash'?shard(i%10,2,'Anel'):(Math.floor(hash(key)*100)%2);
          if(off&&base===1)moved++;
          const weights=Array(a).fill(0).concat(off?[]:Array(b).fill(1));
          const choice=algorithm==='Round Robin'?active[i%active.length]:algorithm==='Weighted Round Robin'?weights[i%weights.length]
            :algorithm==='Least Connections'?active.reduce((x,y)=>connection[y].filter(end=>end>i).length/capacities[y]<connection[x].filter(end=>end>i).length/capacities[x]?y:x):off?0:base;
          const depth=connection[choice].filter(end=>end>i).length, accepted=depth<capacities[choice];
          if(accepted){sent[choice]++;connection[choice].push(i+times[choice]);}else refused++;
          rows.push([i,key,choice?'B':'A',depth+Number(accepted),accepted?'Aceita':'Recusada']);
        }
        return trace('Envios A '+sent[0]+', B '+sent[1]+'; '+refused+' recusadas. '+(off?'Amostras hash que originalmente cairiam em B: '+moved+'.':''),[
          frame('Balanceador',algorithm),frame('Servidor A',sent[0]+' chamadas'),frame('Servidor B',sent[1]+' chamadas',off?'indisponível':'normal'),
        ],rows);
      }),
    model([s('Confirmação',['Assíncrona','Síncrona']),n('Registros',5,20,1),n('Atraso de aplicação (passos)',3,15),n('Perda do primário após passo',4,30),b('Redirecionar leitura para réplica',true)],
      'Uma gravação por passo até a falha. Réplica aplica cada versão depois do lag; síncrono confirma somente após aplicação neste modelo.',([mode,writes,lag,loss,replica])=>{
        const primary=Math.min(writes,loss), applied=Math.min(primary,Math.max(0,loss-lag)); const ack=mode==='Síncrona'?applied:primary;
        const rows=Array.from({length:loss+1},(_,x)=>[x,Math.min(writes,x),Math.min(writes,Math.max(0,x-lag))]);
        return trace('Confirmadas antes da falha: '+ack+'. Aplicadas: '+applied+'. Possível diferença: '+(ack-applied)+'.',[
          frame('Primário',primary+' versões enviadas.'),frame('Política',mode+' confirma '+ack+'.'),frame('Leitura',(replica?applied:primary)+' versões vistas no momento anterior à falha.'),frame('Failover',applied+' versões já disponíveis no destino.',applied<ack?'degradado':'normal'),
        ],rows);
      }),
    model([s('Distribuição',['Faixas','Módulo','Anel']),n('Nós atuais',4,10,1),n('Nós depois',5,10,1),n('Chaves',100,1000,1),n('Tráfego em uma chave quente (%)',30,100)],
      'Faixas dividem 0–999. Módulo usa hash. Anel usa 15 posições virtuais por nó e IDs estáveis. O tráfego quente fica numa mesma chave.',([mode,before,after,count,hot])=>{
        const bins=Array(after).fill(0), load=Array(after).fill(0);let moved=0;
        for(let i=0;i<count;i++){
          const key=Math.floor(i*1000/count); const newOwner=shard(key,after,mode);
          if(newOwner!==shard(key,before,mode)) moved++;
          bins[newOwner]++;load[newOwner]+=(100-hot)/count+(i?0:hot);
        }
        return trace('Redistribuição: '+moved+' chaves ('+f(moved/count*100)+'%).',bins.map((keys,i)=>frame('Shard '+i,keys+' chaves e '+f(load[i])+'% da demanda.',load[i]>100/after*1.5?'degradado':'normal')),bins.map((keys,i)=>[i,keys,load[i]]));
      }),
    model([n('Entrada (RPS)',1000),n('Hit browser (%)',20,100),b('CDN ativa',true),n('Hit CDN (%)',40,100),b('Cache de aplicação ativo',true),n('Hit de aplicação (%)',70,100)],
      'Tráfego remanescente por camada = entrada × (1 − hit). As taxas se aplicam ao tráfego que de fato chega à camada.',([rps,browser,cdn,cdnHit,app,appHit])=>{
        const source=[['Browser',browser,2],...(cdn?[['CDN',cdnHit,9]]:[]),...(app?[['Aplicação',appHit,25]]:[])];
        let remaining=rps,time=0;
        const frames=source.map(([name,hit,latency])=>{const outgoing=remaining*(1-hit/100);time+=(remaining-outgoing)*latency;const step=frame(name,'Chegam '+f(remaining)+' RPS; passam '+f(outgoing)+'.');remaining=outgoing;return step;});
        frames.push(frame('Origem',f(remaining)+' RPS.'));time+=remaining*95;
        return trace('Latência média simplificada de caminho: '+(rps?f(time/rps):'sem tráfego')+' ms. Tempos de hit representam caminho completo.',frames);
      }),
    model([s('Eviction',['LRU','LFU','FIFO']),s('Escrita',['Aside','Write-through','Write-behind','Write-around']),n('Capacidade',2,12),n('TTL em passos',4,100,1),t('Acessos: R:A, W:A','R:A R:B W:A R:C R:A R:B R:D')],
      'Passos unitários, TTL absoluto e cache inicialmente vazio. Escritas alteram origem, exceto write-behind, que fica pendente até o fim. LFU desempata por inserção.',([policy,writing,capacity,ttl,raw])=>{
        const access=split(raw);if(!access.length||access.length>60||access.some(x=>!/^([RW]):[\w-]+$/.test(x)))return err('Use 1 a 60 ações R:chave ou W:chave.');
        const cache=new Map(), origin=new Map(), pending=new Map(), timeline=[];let hits=0,misses=0,evictions=0;
        function insert(key,value,tick){
          if(!capacity) return '';
          let victim='';
          if(!cache.has(key)&&cache.size===capacity){
            victim=[...cache.entries()].sort(([,a],[,b])=>policy==='LRU'?a.last-b.last:policy==='LFU'?a.count-b.count||a.start-b.start:a.start-b.start)[0][0];
            cache.delete(victim);evictions++;
          }
          cache.set(key,{value,start:tick,last:tick,count:1});return victim;
        }
        access.forEach((entry,i)=>{
          const [op,key]=entry.split(':');for(const [cached,data] of cache) if(i-data.start>=ttl)cache.delete(cached);
          let event;
          if(op==='W'){
            const next=(pending.get(key)||origin.get(key)||0)+1;
            if(writing==='Write-behind')pending.set(key,next);else origin.set(key,next);
            if(writing==='Aside'||writing==='Write-around')cache.delete(key);else insert(key,next,i);
            event='escrita v'+next+(writing==='Write-behind'?' pendente':' na origem');
          }else if(cache.has(key)){const data=cache.get(key);data.last=i;data.count++;hits++;event='hit v'+data.value;}
          else{misses++;const victim=insert(key,origin.get(key)||0,i);event='miss da origem'+(victim?' · descartou '+victim:'');}
          timeline.push([i,entry,event,[...cache.keys()].join(', ')]);
        });
        if(pending.size){
          for(const [key,version] of pending)origin.set(key,version);
          timeline.push([access.length,'Flush','Gravações na origem: '+[...pending.keys()].map(key=>key+' v'+origin.get(key)).join(', '),[...cache.keys()].join(', ')]);
        }
        return trace(hits+' hits, '+misses+' misses, '+evictions+' descartes. '+pending.size+' gravações aplicadas no flush final.',timeline.map(x=>frame(x[1],x[2]+' · Cache '+(x[3]||'vazio'))),timeline);
      }),
    model([s('Incidente',['Stampede','Penetration','Avalanche']),n('RPS na janela',500,50000),n('Janela de regeneração (ms)',2000,60000),b('Coalescing'),b('TTL jitter'),b('Negative cache'),b('Servir stale no limite'),n('Capacidade da origem por janela',200,20000,1),n('Pedidos que a fila aceita',120,50000)],
      'Chegadas uniformes. Jitter reparte cinco janelas. Coalescing e cache negativo reduzem consultas repetidas; stale exige valor existente. Excedente acima da fila é recusado.',([kind,rps,duration,group,jitter,negative,stale,limit,queueCap])=>{
        const arrivals=Math.round(rps*duration/1000);let requests=arrivals;
        if(kind==='Avalanche'&&jitter) requests=Math.ceil(requests/5);
        if(kind==='Penetration'&&negative) requests=Math.min(requests,1);
        if((kind==='Stampede'&&group)||(kind!=='Penetration'&&stale)) requests=Math.min(1,requests);
        const overflow=Math.max(0,requests-limit),queued=Math.min(overflow,queueCap),errors=overflow-queued;
        return trace('Chegadas '+arrivals+' · origem '+requests+' · fila '+queued+' · recusas '+errors+'.',[
          frame(kind,arrivals+' chegadas na janela.'),frame('Proteção',requests+' consultas após as políticas.'),frame('Origem',queued+' pedidos aguardam, '+errors+' recusados.',overflow?'degradado':'normal'),
        ],[['Espera adicional ao fim da fila (ms), capacidade uniforme',queued/limit*duration]]);
      }),
    model([s('Roteamento',['Fila única','Tópico com assinaturas']),n('Produtores',2,10,1),n('Mensagens por produtor/tick',3,50,1),n('Consumidores',2,10,1),n('Capacidade por consumidor',2,50,1),b('Pausar primeiro consumidor'),n('Passos de tempo',5,20,1)],
      'Cada passo publica entradas e depois confirma entregas. Em fila, workers competem pelo backlog. Em tópico, cada assinatura recebe cópias e mantém progresso.',([kind,producers,messages,workers,throughput,paused,steps])=>{
        const queues=Array(kind==='Fila única'?1:workers).fill(0); const history=[]; let confirmed=0;
        for(let tick=1;tick<=steps;tick++){
          for(let i=0;i<queues.length;i++){
            queues[i]+=producers*messages;
            const available=kind==='Fila única'?(workers-(paused?1:0))*throughput:(i===0&&paused?0:throughput);
            const ack=Math.min(available,queues[i]);queues[i]-=ack;confirmed+=ack;
          }
          history.push([tick,producers*messages,confirmed,...queues]);
        }
        return trace('Publicadas '+steps*producers*messages+' mensagens. Confirmações totais '+confirmed+' (inclui cópias em tópico).',history.map(row=>frame('t='+row[0],'Backlog por destino: '+row.slice(3).join(', ')+'.')),history);
      }),
    model([n('Partições',3,10,1),n('Consumidores',2,10,1),n('Eventos por passo',6,50),n('Retenção por partição (eventos)',20,200,1),b('Pausar grupo'),b('Replay desde o início retido'),s('Processamento',['Evento a evento','Microbatch']),n('Atraso de um evento (passos)',0,8)],
      'Cada consumidor atende um conjunto de partições com até 3 eventos por passo. No microbatch consome a cada 2 passos. Offset é posição de leitura; expiração pode impedir replay.',([parts,consumers,rate,retention,paused,replay,mode,late])=>{
        const tail=Array(parts).fill(0), read=Array(parts).fill(0), rows=[];let dropped=0;
        for(let tick=1;tick<=8;tick++){
          for(let i=0;i<rate;i++)tail[i%parts]++;
          const first=tail.map(x=>Math.max(0,x-retention));
          first.forEach((x,i)=>{if(read[i]<x){dropped+=x-read[i];read[i]=x;}});
          if(replay&&tick===6)read.splice(0,parts,...first);
          if(!paused&&(mode==='Evento a evento'||tick%2===0)){
            const quota=Array(Math.min(parts,consumers)).fill(mode==='Microbatch'?6:3);
            for(let i=0;i<parts;i++){
              const worker=i%quota.length, step=Math.min(quota[worker],tail[i]-read[i]);read[i]+=step;quota[worker]-=step;
            }
          }
          rows.push([tick,tail.join('/'),read.join('/'),tail.reduce((sum,v,i)=>sum+v-read[i],0)]);
        }
        return trace('Passo, offsets finais, offsets de leitura e lag. '+dropped+' posições ficaram fora da retenção. '+(late?'Evento com atraso '+late+(late>2?' passa do watermark didático de 2 passos.':' ainda cabe na janela.'):'Sem evento atrasado.'),
          rows.map(row=>frame('t='+row[0],'Lag '+row[3]+' · offset do grupo '+row[2]+'.')),rows);
      }),
    model([s('Garantia',['At-least-once','At-most-once']),s('Falha',['Depois do efeito','Antes do processamento','Nenhuma','Erro permanente']),b('Deduplicação',true),b('DLQ ao esgotar',true),n('Tentativas totais',3,8,1),n('Limite de fila',4,20,1),n('Mensagens na rajada',5,20,1)],
      'A falha transitória ocorre na primeira tentativa. Um efeito por ID pode ser deduplicado. Fila limitada recusa excesso. Erro permanente falha em toda tentativa.',([guarantee,fail,dedup,dlq,attempts,cap,burst])=>{
        const messages=Math.min(cap,burst), ledger=new Set(), steps=[];let effects=0, quarantine=0,success=0;
        for(let id=1;id<=messages;id++){
          for(let attempt=1;attempt<=(guarantee==='At-most-once'?1:attempts);attempt++){
            const didEffect=fail!=='Erro permanente'&&!(fail==='Antes do processamento'&&attempt===1);
            const failure=fail==='Erro permanente'||fail!=='Nenhuma'&&attempt===1;
            if(didEffect&&(!dedup||!ledger.has(id))){effects++;ledger.add(id);}
            steps.push(frame('M'+id+' tentativa '+attempt,(didEffect?'Efeito observado. ':'Sem efeito. ')+(failure?'Sem confirmação válida.':'Confirmação registrada.'),failure?'degradado':'normal'));
            if(!failure){success++;break;}
            if(dlq&&attempt===(guarantee==='At-most-once'?1:attempts))quarantine++;
          }
        }
        return trace(effects+' efeitos, '+success+' confirmadas, '+quarantine+' na DLQ e '+(burst-messages)+' recusadas pela fila.',steps);
      }),
    model([b('Dividir rede 2 + 1',true),s('Política durante partição',['Priorizar coordenação','Atender ambos os lados']),n('Nova versão no lado de maioria',12,10000),n('Nova versão no lado isolado',20,10000),s('Reconciliação',['Manter maioria','Resolver manualmente'])],
      'Leituras/escritas são demonstradas em três nós. Coordenação modelada permite confirmar pela maioria. Em modo disponível, cada lado responde e pode divergir.',([partition,policy,left,right,merge])=>{
        const local=partition&&policy==='Atender ambos os lados', blocked=partition&&!local;
        const diverged=local&&left!==right;
        return trace((diverged?'Versões divergentes. ':blocked?'Lado isolado bloqueado. ':'Visão comum. ')+'A operação normal mede o custo de coordenação separado da partição.',[
          frame('Rede',partition?'Dois lados sem comunicação: 2 + 1.':'Três nós conectados.'),frame('Maioria','Confirma a versão '+left+'.'),
          frame('Isolado',blocked?'Escrita aguarda coordenação.':'Leitura devolve versão '+(local?right:left)+'.',blocked?'indisponível':diverged?'degradado':'normal'),
          frame('Reintegração',diverged?merge==='Manter maioria'?'Escolha didática conserva '+left+'.':'Ambas versões aguardam decisão.':'Sem conflito neste modelo.'),
        ]);
      }),
    model([n('Desvio físico de B (ms)',500,100000,-100000),b('Entregar mensagem de A a B',true),n('Eventos locais adicionais em B',1,10),b('Ler de réplica atrasada',true)],
      'Eventos localmente incrementam seu relógio. Recepção faz max(L local,L mensagem)+1 e merge componente a componente com incremento local.',([skew,delivery,events,stale])=>{
        const a=[1,0],v=[delivery?1:0,1+events];const relation=compareVectors(a.map(String),v.map(String)).meaning;
        return trace(relation+'. O timestamp físico de B pode anteceder A mesmo quando A é causa.',[
          frame('Nó A','Físico 100 ms, Lamport 1, vetor ['+a+']. Escreve v1.'),frame('Rede',delivery?'Mensagem entregue a B.':'B criou evento independente.'),
          frame('Nó B','Físico '+(180+skew)+' ms, Lamport '+(events+(delivery?2:1))+', vetor ['+v+'].'),frame('Leitura',stale?'Réplica atrasada ainda retorna v0.':'Origem devolve v1.',stale?'degradado':'normal'),
        ]);
      }),
    model([s('Cluster',['3','5']),b('Pausar líder',true),n('Nós isolados além do líder',0,4),n('Atraso de mensagem (ticks)',1,10),n('Prazo de eleição (ticks)',4,10,1)],
      'Modelo didático: requer maioria N/2 arredondada para baixo + 1 e mensagens dentro do prazo. A simulação não implementa todas as regras de segurança de Raft/Paxos.',([nodes,leader,isolated,delay,timeout])=>{
        const total=Number(nodes), majority=Math.floor(total/2)+1, reachable=bounded(total-isolated-Number(leader));
        const votes=delay>=timeout?Math.min(reachable,1):reachable, progress=votes>=majority;
        return trace(votes+' voto(s) antes do prazo; maioria '+majority+'.',[
          frame('Mandato 1',leader?'Líder parou de responder.':'Líder continua presente.',leader?'degradado':'normal'),
          frame(leader?'Eleição':'Heartbeat',reachable+' contatos; atraso '+delay+' ticks e prazo '+timeout+'.'),
          frame(leader?(progress?'Mandato 2':'Sem mandato novo'):'Mandato 1',progress?'Maioria alcançada. Entrada de exemplo pode ser confirmada.':'Quorum não atingido. Entrada não confirmada.',progress?'normal':'indisponível'),
        ]);
      }),
    model([n('Depósito',100,100000),n('Débito',30,100000),n('Estorno',10,100000),n('Eventos usados no replay',3,3,0),b('Pausar projeção depois do primeiro evento'),b('Carregar snapshot no segundo evento')],
      'Fatos fictícios são reduzidos por soma com sinal. Replay em qualquer posição não repete efeitos externos. Snapshot após dois eventos carrega o saldo daquela versão.',([deposit,debit,refund,position,paused,snapshot])=>{
        const events=[['Depósito',deposit],['Débito',-debit],['Estorno',refund]];let state=0;
        const stages=events.slice(0,position).map(([label,delta],i)=>{state+=delta;return frame(label,'v'+(i+1)+' saldo '+state+'.'+(snapshot&&i===1?' Snapshot capturado.':''));});
        const projection=paused&&position>1?deposit:state;
        return trace('Escrita: '+state+'. Visão de leitura: '+projection+'.',stages.concat(frame('Projeção',paused?'Pausa após v1.':'Acompanhou o replay.',paused&&position>1?'degradado':'normal')));
      }),
    model([s('Estratégia',['Saga','2PC']),s('Falha',['Nenhuma','Estoque','Pagamento','Pedido','Coordenador']),b('Outbox + Inbox',true),b('Reentregar evento'),b('Compensação de pagamento disponível',true)],
      '2PC usa prepare e decisão única; perda do coordenador após prepare bloqueia. Saga registra commits locais e compensa etapas anteriores. Eventos duplicados são checados pelo Inbox.',([strategy,failure,outbox,replay,compensate])=>{
        const stages=['Estoque','Pagamento','Pedido'];const steps=[frame('Checkout','Cria ID estável.')];
        for(const stage of stages){
          if(stage===failure){
            steps.push(frame(stage,'Falha de exemplo.','indisponível'));
            if(strategy==='2PC')steps.push(frame('ABORT','Descarta estados preparados.'));
            else steps.slice(1,-1).reverse().forEach(prev=>steps.push(frame('Compensar '+prev.label,prev.label==='Pagamento'&&!compensate?'Erro de negócio: encaminhar reconciliação.':'Efeito compensado.',prev.label==='Pagamento'&&!compensate?'degradado':'normal')));
            break;
          }
          steps.push(frame(stage,strategy==='2PC'?'Voto de prepare persistido.':'Commit local.'));
        }
        if(failure==='Coordenador')steps.push(frame('Coordenador',strategy==='2PC'?'Decisão indisponível. Participantes podem ficar bloqueados.':'Estado da Saga aguarda retomada ou revisão.','indisponível'));
        if(failure==='Nenhuma')steps.push(frame('Conclusão',strategy==='2PC'?'COMMIT distribuído.':'Checkout concluído.'));
        if(outbox) steps.push(frame('Outbox','Publicação registra o estado local observado.'),frame('Inbox',replay?'Reentrega reconhecida pelo ID.':'Evento processado uma vez nesta execução.'));
        else if(replay)steps.push(frame('Reentrega','Sem Inbox no modelo; efeito pode repetir.','degradado'));
        return trace(strategy+' · '+(failure==='Nenhuma'?'fluxo normal':'falha em '+failure),steps);
      }),
    model([s('Padrão',['Strangler Fig','Adapter','Anti-Corruption Layer','Sidecar','Ambassador','Gateway Aggregation','Scatter-Gather','Claim Check']),b('Mover rota ao serviço novo'),b('Dependência indisponível'),n('Payload (kB)',1600,100000)],
      'Diagrama representa o padrão selecionado. Com agregação, uma resposta parcial mantém campos das dependências que retornaram.',([pattern,migrate,failure,kb])=>{
        const flows={
          'Strangler Fig':['Cliente','Roteador',migrate?'Serviço novo':'Legado'],Adapter:['Cliente','Adapter','Legado'],'Anti-Corruption Layer':['Domínio novo','Tradutor semântico','Domínio antigo'],
          Sidecar:['Serviço','Sidecar','Coletor'],Ambassador:['Serviço','Ambassador','Dependência'],'Gateway Aggregation':['Cliente','Gateway','Resposta composta'],'Scatter-Gather':['Entrada','Fan-out','Respostas reunidas'],'Claim Check':['Produtor','Objeto externo','Referência em mensagem'],
        };
        return trace(pattern+(pattern==='Claim Check'?' guarda '+kb+' kB fora da mensagem.':''),flows[pattern].map((x,i)=>frame(x, failure&&i===2?(['Scatter-Gather','Gateway Aggregation'].includes(pattern)?'Resultado parcial, com campo de falha.':'Etapa final indisponível.'):'Executa a responsabilidade do bloco.',failure&&i===2?'degradado':'normal')));
      }),
    model([s('Incidente',['Dependência lenta','Indisponibilidade','Rajada']),n('Pedidos/tick',70,20000,1),b('Circuit breaker'),b('Timeout curto',true),b('Bulkhead'),b('Fallback'),b('Jitter'),b('Load shedding')],
      'Modela oito ticks. Dependência falha entre t3 e t5. Retry aumenta carga, jitter distribui a pressão, breaker deixa de chamar durante falha longa. Fallback neste exercício atende tarefa opcional.',([kind,input,breaker,timeout,bulkhead,fallback,jitter,shedding])=>{
        let queue=0;const rows=[];
        for(let tick=1;tick<=8;tick++){
          const incident=tick>=3&&tick<=5, requests=input*(incident&&kind==='Rajada'?3:1), admitted=shedding?Math.min(requests,input*1.3):requests;
          const hard=incident&&kind==='Indisponibilidade', slow=incident&&kind==='Dependência lenta';
          const open=breaker&&(hard||slow)&&tick>3;
          const retries=(hard||slow)&&!open?Math.floor(admitted*(jitter?.35:.7)):0;
          const cap=hard||open?0:slow?input*.5:input*1.4;
          const depth=bounded(queue+admitted+retries-cap);
          queue=(open||timeout)?0:bulkhead?Math.min(input,depth):depth;
          const errors=Math.max(0,requests-admitted)+(fallback?0:open||hard?admitted:timeout&&slow?Math.floor(admitted/2):0);
          const latency=open?10:90+Math.round(1000*queue/(cap||input))+(slow?250:0);
          rows.push([tick,Math.round(requests),Math.round(queue),Math.round(errors),retries,open?'Circuito aberto':incident?'Degradado':'Normal',latency]);
        }
        return trace('Passo, demanda, fila, erros estimados, retries, estado e latência aproximada em ms. Atraso de fila usa profundidade/capacidade sob chegadas uniformes.',rows.map(row=>frame('t='+row[0],row[5]+' · fila '+row[2]+' · '+row[3]+' falhas.',row[3]?'degradado':'normal')),rows);
      }),
    model([s('Falha',['Instância','Zona','Região']),s('Estratégia',['Backup/restore','Pilot light','Warm standby','Active-active']),n('Frequência de backup (min)',60,10000),n('Lag de replicação (min)',3,1000),n('Restauração (min)',40,10000),n('RTO (min)',60,10000),n('RPO (min)',5,10000),b('Restauração previamente testada')],
      'Backup isolado pode perder até um intervalo. Failover com réplica assume atraso declarado e múltiplos destinos independentes. Sem teste, resultado é uma hipótese.',([failure,strategy,backup,lag,restore,rto,rpo,tested])=>{
        const site=failure==='Região'?1:failure==='Zona'?0.6:0.3, factor={'Backup/restore':1,'Pilot light':.65,'Warm standby':.4,'Active-active':.12}[strategy];
        const interruption=Math.ceil(restore*factor*site), loss=strategy==='Backup/restore'?backup:lag;
        return trace('Interrupção: '+interruption+' min ('+(interruption<=rto?'RTO atendido':'falhou RTO')+'). Perda potencial: '+loss+' min ('+(loss<=rpo?'RPO atendido':'falhou RPO')+').',[
          frame(failure,'Incidente no escopo selecionado.','indisponível'),frame(strategy,'Executar recuperação por destino saudável.'),
          frame('Restauração',tested?'Procedimento previamente exercitado.':'Recuperação depende de validar cópias e o plano.',tested?'normal':'degradado'),frame('Retomar','Validar estado e tráfego antes de liberar.'),
        ]);
      }),
    model([s('Fluxo',['Sessão','OAuth/OIDC','API key']),b('Credencial expirada'),b('Revogada'),b('Consentimento ou vínculo confirmado',true),s('Papel',['Leitor','Editor','Administrador']),s('Ação',['Ler','Editar']),b('Mesmo tenant',true)],
      'Somente credenciais fictícias. Acesso exige identidade válida, escopo e tenant. OAuth preserva papel de delegação; identidade vem de OIDC no modelo.',([mode,expired,revoked,consent,role,action,tenant])=>{
        const identity=!expired&&!revoked&&consent, permitted=identity&&tenant&&(action==='Ler'||role!=='Leitor');
        const frames=[frame('Cliente','Inicia fluxo '+mode+'.')];
        if(mode==='OAuth/OIDC') frames.push(frame('Servidor de identidade','Autorização com código e PKCE simulado. Consentimento '+(consent?'concedido.':'ausente.')));
        frames.push(frame('Identidade',identity?'Identidade validada.':'Credencial inválida, revogada, expirada ou sem confirmação.',identity?'normal':'indisponível'),
          frame('Política',action+' sob papel '+role+' e '+(tenant?'mesmo tenant.':'tenant distinto.')),frame('Recurso',permitted?'Permitido.':'Negação padrão.',permitted?'normal':'indisponível'));
        return trace(permitted?'Acesso permitido no cenário local.':'Acesso recusado no cenário local.',frames);
      }),
    model([s('Ativo',['Dados de pedidos','Segredos de serviço','Disponibilidade']),s('Categoria STRIDE',['Divulgação','Falsificação','Adulteração','Repúdio','Negação de serviço','Elevação de privilégio']),b('Gateway segmentado',true),b('Autorização por tenant'),b('Redaction de logs'),b('Segredos isolados'),b('Limites de recurso')],
      'Modelo defensivo qualitativo, sem tráfego ou exploração. Os controles aplicáveis mudam o risco residual do cenário, não garantem que desapareça.',([asset,threat,net,tenant,redaction,secrets,limits])=>{
        const checks=asset==='Dados de pedidos'?tenant&&redaction:asset==='Segredos de serviço'?secrets&&redaction:limits&&net;
        return trace('Categoria '+threat+'. Risco residual '+(checks?'a reavaliar com evidência dos controles':'alto no cenário por ausência de controles essenciais')+'.',[
          frame('Cliente','Origem externa: precisa de identidade e validação.'),frame('Gateway',net?'Fronteira de rede segmentada.':'Fronteira de rede sem segmentação indicada.',net?'normal':'degradado'),
          frame('Serviço',tenant?'Valida recurso e tenant.':'Não há controle por tenant indicado.',tenant?'normal':'degradado'),frame('Banco / logs',asset+(redaction?' com política de redaction.':' sem redaction.'),checks?'normal':'degradado'),
        ]);
      }),
    model([s('Falha',['Nenhuma','Banco lento','Cache indisponível','Fila com lag']),n('RPS',200,10000),n('Sampling (%)',25,100),n('Cardinalidade de rotas',6,100000,1),n('Cardinalidade de status',5,100000,1),n('Semente',42,100000)],
      'Span timings simulados. Latência síncrona é soma das etapas sequenciais e exclui a fila assíncrona. Sampling usa hash determinístico; cardinalidade é o produto hipotético.',([failure,rps,sample,routes,status,seed])=>{
        const visited=[['Gateway',8],['Serviço',21],['Cache',failure==='Cache indisponível'?40:7],['Banco',failure==='Banco lento'?210:52],['Publicar',5]];
        let position=0;const spans=visited.map(([label,duration])=>{const start=position;position+=duration;return [label,start,position,duration];});
        const recorded=hash(seed)*100<sample;
        return trace('Latência síncrona '+position+' ms. '+(recorded?'Trace de exemplo coletado.':'Trace de exemplo descartado pela amostragem.')+' Potencial '+routes*status+' séries; '+f(rps*sample/100)+' traces/s.',
          visited.map(([name,ms])=>frame(name,ms+' ms'+(name==='Banco'&&ms>100?' · log sintético de timeout parcial.':'.'),ms>100?'degradado':'normal'))
            .concat(frame('Fila assíncrona',failure==='Fila com lag'?'200 ms de atraso fora do caminho síncrono.':'Consumo posterior ao retorno.',failure==='Fila com lag'?'degradado':'normal')),recorded?spans:[]);
      }),
    model([s('Incidente',['Dependência lenta','Falha de cache','Pool saturado']),n('Tráfego base (RPS)',200,10000),n('SLO (%)',99,100,80,0.01),s('Mitigação',['Nenhuma','Reduzir tráfego opcional','Restaurar cache','Isolar pool']),n('Aplicar mitigação no tick',5,9,1)],
      'Séries sintéticas, não derivadas de produção. Mitigação só reduz a causa se combinar com o incidente. Burn rate é erro percentual dividido por 100 − SLO quando definido.',([incident,rps,slo,action,at])=>{
        const works=({'Dependência lenta':'Reduzir tráfego opcional','Falha de cache':'Restaurar cache','Pool saturado':'Isolar pool'})[incident]===action;
        const rows=[];
        for(let i=1;i<=9;i++){
          const degraded=i>=3&&(!works||i<at);const error=degraded?({ 'Dependência lenta':8,'Falha de cache':12,'Pool saturado':5})[incident]:0.2;
          rows.push([i,rps,degraded?320:110,degraded?980:180,error,degraded?95:55,slo===100?'indefinido':f(error/(100-slo))]);
        }
        return trace('Linha: tick, RPS, p95 e p99 em ms, erro %, saturação %, burn rate. '+(works?'Mitigação compatível com o sinal simulado.':'A ação não remove a causa simulada.'),rows.map(row=>frame('t='+row[0],'p99 '+row[3]+' ms · erros '+row[4]+'% · burn '+row[6]+'.',row[4]>1?'degradado':'normal')),rows);
      }),
  ];
  return {tools,simulations,cachePolicy,compareVectors,percentile,retryPlan};
})();
