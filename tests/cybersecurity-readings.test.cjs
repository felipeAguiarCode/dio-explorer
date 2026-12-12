const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const context=vm.createContext({window:{}});
vm.runInContext(read('data/articles.js')+read('paths/guides.js')+read('paths/roadmaps-role.js')+read('data/cybersecurity-readings.js'),context);
const {catalog,role,systems}=vm.runInContext('({catalog:ARTICLES,role:CAREERS.find(item=>item.id==="ciberseguranca"),systems:SYSTEM_DESIGN_ARTICLES})',context);
const readings=context.window.CYBER_READINGS;

test('cobre todas as leituras do caminho e dos painéis de especialização',()=>{
  const steps=new Set(),expected=new Set();
  role.steps.forEach(step=>{
    if(step.r&&step.s!=='opt')steps.add(step.r);
    if(catalog[step.r])expected.add(step.r);
    step.opts?.forEach(option=>option.n.forEach(id=>steps.add(id)));
  });
  Object.entries(catalog).forEach(([id,article])=>{
    if(article.ancora?.some(anchor=>steps.has(anchor)))expected.add(Number(id));
  });
  // Os artigos de VS Code e lógica de programação usam a edição geral do blog.
  const generalReadings=[303,316];
  assert.deepEqual(Object.keys(readings).map(Number).concat(generalReadings).sort((a,b)=>a-b),[...expected].sort((a,b)=>a-b));
  assert.equal(Object.keys(readings).length,27);
});

test('leituras têm seções próprias, diagramas coerentes e feedback explicativo',()=>{
  const paragraphs=new Set(),titles=new Set();
  for(const record of Object.values(readings)){
    assert.ok(catalog[record.id]);
    assert.equal(record.min,catalog[record.id].min);
    assert.ok(record.sections.length>=6);
    assert.ok(new Set(record.sections.map(section=>section.title)).size===record.sections.length);
    assert.ok(record.sections.every(section=>section.text.split('\n\n').length>=2));
    assert.ok([record.lead,...record.sections.map(section=>section.text)].join(' ').split(/\s+/).length>=550,record.slug);
    record.sections.forEach(section=>{assert.ok(!paragraphs.has(section.text));paragraphs.add(section.text);});
    assert.equal(record.flow.labels.length,4);
    assert.equal(record.flow.steps.length,4);
    assert.equal(record.flow.links.length,record.flow.shape==='loop'?4:3);
    assert.ok(['flow','fork','loop'].includes(record.flow.shape));
    assert.ok(!titles.has(record.flow.title));titles.add(record.flow.title);
    assert.ok(record.flow.steps.every(([title,body])=>title&&body.length>50));
    assert.equal(record.sketch[0].length,3);assert.equal(record.sketch[1].length,3);
    assert.equal(record.challenge.length,3);
    assert.ok(record.challenge.slice(1).every(([choice,feedback])=>choice&&feedback.length>40));
    assert.notEqual(record.challenge[1][1],record.challenge[2][1]);
    assert.ok(record.refs.length>=2);
    record.refs.forEach(([title,href])=>{assert.ok(title);assert.equal(new URL(href).protocol,'https:');});
  }
  assert.equal(systems.filter(item=>readings[item.catalogId]).length,8);
});

test('edição OWASP e exemplos de instalação não confundem controles ou shells',()=>{
  const rows=readings[307].sections[1].rows;
  assert.equal(rows.length,11);
  assert.match(rows[3][1],/Supply Chain/);
  assert.match(rows[10][1],/Exceptional/);
  assert.match(readings[302].sections[1].text,/não constituem uma assinatura/);
  assert.match(readings[362].sections[1].text,/fora do modelo/);
  for(const id of [332,333,334]){
    assert.deepEqual(Array.from(readings[id].sections.filter(section=>section.platform).map(section=>section.platform)),['Windows','macOS','Linux']);
  }
  assert.equal(readings[332].sections[4].snippets.length,2);
  assert.equal(readings[333].sections[5].snippets.length,3);
});
