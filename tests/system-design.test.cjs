const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const catalog=vm.runInNewContext(read('data/articles.js')+'\n'+read('data/system-design-content.js')+'\n'+
  '({articles:SYSTEM_DESIGN_ARTICLES,modules:SYSTEM_DESIGN_MODULES,content:SD_CONTENT,diagrams:SD_DIAGRAMS,refs:SD_REFERENCES,all:ARTICLES})');
const models=vm.runInNewContext(read('js/system-design-models.js')+'\nSD_MODELS',{TextEncoder});
const execute=(kind,id,changes={})=>{
  const model=models[kind][id-1];
  return model.run(model.fields.map((field,i)=>Object.hasOwn(changes,i)?changes[i]:field.value));
};

test('40 artigos, 12 módulos, pré-requisitos anteriores, origamis e referências válidas no catálogo',()=>{
  const {articles,modules,content,diagrams,refs,all}=catalog;
  assert.equal(modules.length,12);
  assert.equal(articles.length,40);
  assert.equal(content.length,40);
  assert.equal(diagrams.length,40);
  assert.equal(new Set(articles.map(item=>item.slug)).size,40);
  assert.equal(new Set(articles.map(item=>item.ori[1])).size,40);
  articles.forEach((item,index)=>{
    const module=modules[item.moduleId-1], page=content[index];
    assert.equal(item.id,index+1);
    assert.ok(item.id>=module.start&&item.id<=module.end);
    assert.ok(item.prerequisiteIds.every(id=>id>=1&&id<item.id));
    assert.ok(page.sections.length>=4);
    assert.ok(page.challenge[1].length>=2);
    assert.ok(page.refs.every(key=>refs[key]?.[1].startsWith('https://')));
    assert.equal(all[item.catalogId].u,item.url);
    assert.equal(diagrams[index].length,6);
  });
});

test('cada simulador e ferramenta calcula o padrão e reage a pelo menos uma mudança válida',()=>{
  for(const kind of ['tools','simulations']){
    assert.equal(models[kind].length,40);
    models[kind].forEach((model,index)=>{
      const initial=execute(kind,index+1);
      assert.ok(initial.text.length>8,kind+' '+(index+1));
      if(kind==='simulations') assert.ok(initial.frames?.length>=2,kind+' '+(index+1));
      assert.ok(model.fields.some((field,i)=>{
        const value=field.type==='select'?field.options[1]:field.type==='checkbox'?!field.value:field.type==='number'?(field.value+field.step<=field.max?field.value+field.step:field.min):field.value+' x';
        return JSON.stringify(execute(kind,index+1,{[i]:value}))!==JSON.stringify(initial);
      }),kind+' '+(index+1));
    });
  }
});

test('rede, capacidade e cache usam unidades e tratamento de zero',()=>{
  assert.equal(execute('tools',6).rows[0][1],0.08);
  assert.match(execute('tools',8).text,/RPS médio 8 e pico 40/);
  assert.equal(execute('tools',8,{0:0}).rows[5][1],0);
  assert.equal(execute('tools',23,{1:100}).rows[1][1],0);
  assert.equal(execute('tools',23,{1:0}).rows[2][1],90);
  assert.match(execute('tools',20,{1:'0 0',2:'5 5'}).text,/peso.*positivo/);
});

test('FIFO, LRU e LFU conservam acessos e tratam cache vazio',()=>{
  const sequence=['A','B','A','C','A','B','D','B','C'];
  const fifo=models.cachePolicy('FIFO',2,sequence);
  const lru=models.cachePolicy('LRU',2,sequence);
  assert.notEqual(fifo.events[3][3],lru.events[3][3]);
  for(const policy of ['FIFO','LRU','LFU']){
    for(const capacity of [0,1,2,4]){
      const stats=models.cachePolicy(policy,capacity,sequence);
      assert.equal(stats.hits+stats.misses,sequence.length);
      if(!capacity){assert.equal(stats.hits,0);assert.equal(stats.evictions,0);}
    }
  }
});

test('filas sinalizam crescimento e drenagem e conservam entregas',()=>{
  assert.match(execute('tools',26).text,/não drena/);
  assert.match(execute('tools',26,{2:4}).text,/Drenagem ideal/);
  const queue=execute('simulations',26,{0:'Fila única',1:2,2:3,3:2,4:2,5:false,6:5});
  assert.equal(queue.rows.at(-1)[2]+queue.rows.at(-1)[3],30);
  const fanout=execute('simulations',26,{0:'Tópico com assinaturas',1:1,2:2,3:3,4:1,5:true,6:4});
  assert.equal(fanout.rows.at(-1)[2]+fanout.rows.at(-1).slice(3).reduce((a,b)=>a+b,0),24);
});

test('quorum, vector clocks e retry distinguem perda de progresso e conflito',()=>{
  assert.match(execute('tools',31,{0:3,1:1,2:2}).text,/Maioria: 2/);
  assert.match(execute('tools',31,{0:3,1:4}).text,/entre 1 e N/);
  assert.match(execute('simulations',31,{0:'5',1:true,2:2}).frames.at(-1).detail,/não atingido/);
  assert.equal(models.compareVectors(['2','0'],['1','1']).meaning,'Eventos concorrentes');
  assert.equal(models.compareVectors(['1','0'],['2','1']).meaning,'A precede B');
  assert.equal(models.compareVectors(['1'],['1','2']),null);
  assert.equal(models.retryPlan(6,100,2,250).map(row=>row[1]).join(','),'0,100,200,250,250,250');
});

test('SLO de 100%, nearest-rank e política entre tenants',()=>{
  assert.equal(models.percentile([1,2,3,4],.95),4);
  assert.equal(models.percentile([],.95),null);
  assert.match(execute('tools',40,{3:100}).text,/Burn rate: indefinido/);
  assert.match(execute('tools',40,{0:''}).text,/Informe 1 a 500/);
  assert.match(execute('tools',36,{0:'Requisições',1:1000,2:99.9,3:0}).text,/1 \(Requisições\)/);
  assert.equal(JSON.parse(execute('tools',37,{3:'B'}).text).decision,'negar');
  assert.equal(JSON.parse(execute('tools',37,{1:'Editor',4:'write'}).text).decision,'permitir');
});

test('artefatos estruturados respeitam identificadores e não executam código',()=>{
  const openapi=JSON.parse(execute('tools',11).text);
  assert.equal(openapi.openapi,'3.1.0');
  assert.ok(openapi.paths['/api/v1/livros'].post.responses[201]);
  assert.match(execute('tools',17,{0:'cliente'}).text,/Entidades inválidas/);
  assert.match(execute('tools',17).text,/ALTER TABLE "pedido" ADD FOREIGN KEY/);
  assert.match(execute('tools',33,{3:'Mermaid'}).text,/^flowchart LR/);
  assert.match(execute('tools',32,{3:'[]'}).text,/objeto JSON/);
});
