const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
const context=vm.createContext({});
for(const file of ['data/articles.js','data/prompt-investigations.js']){
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
}
const {slugs,studies}=vm.runInContext('({slugs:PROMPT_ARTICLES.map(row=>row[1]),studies:PROMPT_INVESTIGATIONS})',context);

test('cada artigo tem um caso corrigível e todas as figuras referenciadas',()=>{
  assert.deepEqual(Object.keys(studies).sort(),Array.from(slugs).sort());
  for(const study of Object.values(studies)){
    assert.ok(study.evidence&&study.question);
    assert.ok(study.claims.some(([,supported])=>supported===true));
    assert.ok(study.claims.some(([,supported])=>supported===false));
    assert.ok(study.claims.every(([claim,supported,reason])=>claim&&typeof supported==='boolean'&&reason));
    assert.ok(study.figures.length>0&&study.figures.length<=study.paragraphs.length);
    for(const [name,alt,caption] of study.figures){
      assert.ok(alt&&caption);
      const file=fs.readFileSync(path.join(root,'assets/blog/prompts/diagramas',name+'.webp'));
      assert.equal(file.toString('ascii',8,12),'WEBP',name);
    }
  }
});

test('o simulador de alertas distingue precisão indefinida, falsos positivos e atrasos perdidos',()=>{
  const {result}=studies.avaliacao.experiment;
  assert.match(result(100),/Precisão: indefinida .*Revocação: 0%/);
  assert.match(result(55),/Precisão: 66,7%. Revocação: 100%/);
  assert.match(result(90),/Precisão: 100%. Revocação: 50%/);
});

test('o custo da revisão inclui a etapa inicial e empata com a rota direta em 37,5%',()=>{
  const {result}=studies.otimizacao.experiment;
  assert.match(result(0),/2,00.*3,00 a favor da alternativa/);
  assert.match(result(37.5),/5,00.*empatam/);
  assert.match(result(100),/10,00.*5,00 a favor da rota direta/);
});
