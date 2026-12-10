const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const context=vm.createContext({window:{}});
vm.runInContext(read('data/articles.js')+read('data/prompt-concepts.js')+read('data/system-design-concepts.js'),context);
const catalog=vm.runInContext('({prompts:PROMPT_ARTICLES.map(item=>item[1]),systems:SYSTEM_DESIGN_ARTICLES.map(item=>item.slug)})',context);
const groups=[['prompts',context.window.PROMPT_CONCEPTS],['systems',context.window.SYSTEM_DESIGN_CONCEPTS]];

test('os 60 roteiros correspondem exatamente aos artigos e possuem explicações próprias',()=>{
  const titles=new Set(),rules=new Set();
  for(const [kind,stories] of groups){
    assert.deepEqual(Object.keys(stories),Array.from(catalog[kind]));
    for(const [slug,story] of Object.entries(stories)){
      assert.equal(story.key,slug);
      assert.ok(story.lead.length>90,slug);
      assert.equal(story.steps.length,4,slug);
      assert.equal(new Set(story.steps.map(step=>step.title)).size,4,slug);
      assert.ok(story.steps.every(step=>step.text.length>100&&step.observation.length>25),slug);
      titles.add(story.title);rules.add(story.rule);
    }
  }
  assert.equal(titles.size,60);
  assert.equal(rules.size,60);
});

test('as etapas referenciam nós e fluxos existentes, com todos os componentes explicados',()=>{
  for(const [,stories] of groups){
    for(const story of Object.values(stories)){
      const nodeIds=story.nodes.map((_,index)=>index),edgeIds=story.edges.map((_,index)=>index);
      const focus=new Set();
      story.nodes.forEach(([label,kind,x,y])=>{
        assert.ok(label&&kind,story.key);
        assert.ok(Number.isFinite(x)&&x>=67&&x<=653,story.key);
        assert.ok(Number.isFinite(y)&&y>=38&&y<=322,story.key);
      });
      story.edges.forEach(([from,to,label])=>{
        assert.ok(nodeIds.includes(from)&&nodeIds.includes(to)&&from!==to,story.key);
        assert.ok(label.length>0,story.key);
      });
      story.steps.forEach(step=>{
        assert.ok(step.focus.length>0,story.key);
        assert.ok(step.focus.every(id=>nodeIds.includes(id)),story.key);
        assert.ok(step.edges.every(id=>edgeIds.includes(id)),story.key);
        step.focus.forEach(id=>focus.add(id));
      });
      assert.equal(focus.size,story.nodes.length,story.key);
    }
  }
});
