const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const vm=require('node:vm');
const html=readFileSync(join(__dirname,'index.html'),'utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
test('Rune Caster VK4 decision engine checks',()=>{
  vm.runInNewContext(engine + "\n  const sample=()=>0;\n  const p=plan('  What next?  ','creative',sample);\n  if(p.question!=='What next?') throw Error('trim');\n  if(p.runes.length!==3 || new Set(p.runes.map(x=>x.name)).size!==3) throw Error('draw');\n  for (let i=0;i<300;i++) {\n    const p=plan('test','security');\n    if(new Set(p.runes.map(x=>x.name)).size!==3) throw Error('duplicate');\n  }\n  if(p.stages.length!==5 || !p.stages[3][1].includes('small draft')) throw Error('focus');\n  if(!p.stages[4][1].includes('Pause before spending')) throw Error('approval');\n  for (const [q,focus] of [[' ','creative'],['x'.repeat(241),'stability'],['x','constructor']]) {\n    let rejected=false;\n    try{plan(q,focus,sample)}catch{rejected=true}\n    if(!rejected)throw Error('invalid input accepted');\n  }\n");
});
