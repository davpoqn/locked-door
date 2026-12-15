// Build-time content selection. Only the output directory is edited.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
export const first11 = new Set('01 02 04 06 07 08 09 11 12 16 17'.split(' '));
const include = id => first11.has(String(id).slice(0,2));
// Each model is self contained. Strip its name, instructions and authored
// observation drawings together, before the release files are packaged.
export function trimInstruments186(source) {
  const kept=source.replace(/^    '(\d\d)\.([^\n]+)\n/gm,(line,id)=>include(id)?line:'')
    .replace(/^        case '(\d\d)': \{\n[\s\S]*?^        \}\n/gm,(body,id)=>include(id)?body:'');
  const titles=Array.from(kept.matchAll(/^    '(\d\d)\./gm),m=>m[1]);
  const models=Array.from(kept.matchAll(/^        case '(\d\d)':/gm),m=>m[1]);
  if(titles.length!==first11.size||models.length!==first11.size||[...first11].some(id=>!titles.includes(id)||!models.includes(id)))
    throw Error('Incorrect first11 instrument coverage');
  return kept;
}
export function trimRecon187(source) {
  const kept=source.replace(/^    '(\d\d)\.[^\n]+\n/gm,(line,id)=>include(id)?line:'')
    .replace(/^      case '(\d\d)\.[^\n]*\{\n[\s\S]*?^      \}\n/gm,(body,id)=>include(id)?body:'');
  const names=[...kept.matchAll(/^    '(\d\d)\./gm)].map(m=>m[1]);
  const models=[...kept.matchAll(/^      case '(\d\d)\./gm)].map(m=>m[1]);
  if([names,models].some(ids=>ids.length!==first11.size||[...first11].some(id=>!ids.includes(id))))
    throw Error('Incorrect first11 reconstruction coverage');
  return kept;
}
export function trimStudies186(source) {
  // An observation and its Korean instructions are kept or removed together.
  const kept=source.replace(/^    '(\d\d)\.[^\n]+\n/gm,(line,id)=>include(id)?line:'')
    .replace(/^      case '(\d\d)\.[^\n]*\{\n[\s\S]*?^      \}\n/gm,(body,id)=>include(id)?body:'');
  if([...kept.matchAll(/'(\d\d)\.\d+\.\w+'/g)].some(m=>!include(m[1])))throw Error('Excluded study left in first11');
  return kept;
}
export function trimExperience186(source) {
  const kept=source.replace(/^    '(\d\d)\.[^\n]+\n/gm,(line,id)=>include(id)?line:'');
  const ids=[...kept.matchAll(/^    '(\d\d)\./gm)].map(m=>m[1]);
  if(ids.length!==first11.size||[...first11].some(id=>!ids.includes(id)))throw Error('Incorrect first11 coaching coverage');
  return kept;
}
export function keep(rel) {
  const m=rel.match(/^(?:themes|js\/(?:props|npclooks)|music)\/(\d\d)(?:-|\.|$)/);
  return !m || m[1]==='00' || include(m[1]);
}
export function trimEdition(dir) {
  function edit(file,fn){
    const f=path.join(dir,file);
    const s=fn(fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'));
    if(file.endsWith('.js'))new vm.Script(s,{filename:file});
    fs.writeFileSync(f,s);
  }
  edit('index.html',s=>s.split('\n').filter(line=>{
    const match=line.match(/src="(js\/npclooks\/[^"?]+)/);
    return !match || keep(match[1]);
  }).join('\n').replace(/19(?=권|편|개)/g,'11'));
  edit('js/afterword.js',s=>s.replace(/G\.afterword = (\{[\s\S]*?\});/,(_,literal)=>
    'G.afterword = '+JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(literal)).filter(([key])=>include(key))),null,2)+';'));
  edit('js/breakthrough.js',s=>s.replace(/const openings=(\{[\s\S]*?\});/,(_,literal)=>
    'const openings='+JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(literal)).filter(([key])=>include(key))),null,2)+';'));
  edit('js/fieldwork.js',s=>s.replace(/const plan = (\{[\s\S]*?\});/,(_,literal)=>
    'const plan = '+JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(literal)).filter(([key])=>include(key))),null,2)+';'));
  if(fs.existsSync(path.join(dir,'js/studies186.js')))edit('js/studies186.js',trimStudies186);
  if(fs.existsSync(path.join(dir,'js/experience186.js')))edit('js/experience186.js',trimExperience186);
  if(fs.existsSync(path.join(dir,'js/frontrow-art.js')))edit('js/frontrow-art.js',s=>{
    const kept=s.replace(/^    '(\d\d)':\[[^\n]+\n/gm,(line,id)=>include(id)?line:'');
    const ids=Array.from(kept.matchAll(/^    '(\d\d)':\[/gm),m=>m[1]);
    if(ids.length!==first11.size||ids.some(id=>!include(id)))throw Error('Incorrect front row ornament coverage');
    return kept;
  });
  if(fs.existsSync(path.join(dir,'js/instruments186.js')))edit('js/instruments186.js',trimInstruments186);
  if(fs.existsSync(path.join(dir,'js/reconstruction187.js')))edit('js/reconstruction187.js',trimRecon187);
  if(fs.existsSync(path.join(dir,'js/resonance.js')))edit('js/resonance.js',s=>s.replace(/^    '(\d\d)\.[^\n]+\n/gm,(line,id)=>include(id)?line:''));
  edit('js/guidance.js',s=>s.replace(/const (chapters|neutral) = (\{[\s\S]*?\n  \});/g,(_,name,literal)=>{
    const obj=vm.runInNewContext('('+literal+')',{}, {timeout:1500});
    const kept=Object.entries(obj).filter(([k])=>include(k)||k.startsWith('00.')||k.startsWith('apartment13.'));
    if(name==='chapters' && kept.reduce((n,[,locks])=>n+Object.keys(locks).length,0)!==157)throw Error('Incorrect first11 guidance coverage');
    return 'const '+name+' = '+JSON.stringify(Object.fromEntries(kept))+';';
  }));
  // Keep the shared question factory. Serializing closures with toString()
  // alone would discard their per-lock pattern, making the first mistake throw.
  const retryContext={G:{}};retryContext.window=retryContext;
  for(const id of ['a','b','c'])edit('js/retries-'+id+'.js',s=>{
    const boundary=s.indexOf('G.RetryLines =');
    if(boundary<0)throw Error('Missing retry map '+id);
    const context={G:{RetryQuestion:pattern=>({pattern})}};
    vm.runInNewContext(s.slice(boundary),context,{timeout:1500});
    const lines=Object.entries(context.G.RetryLines).filter(([key])=>include(key)).map(([key,value])=>
      JSON.stringify(key)+': '+(typeof value==='function'?value.toString():typeof value?.pattern==='string'?'G.RetryQuestion('+JSON.stringify(value.pattern)+')':JSON.stringify(value)));
    const snippet=s.slice(0,boundary)+'G.RetryLines=Object.assign(G.RetryLines||{},{\n'+lines.join(',\n')+'\n});\n';
    vm.runInNewContext(snippet,retryContext,{timeout:1500});
    return snippet;
  });
  if(Object.keys(retryContext.G.RetryLines).length!==152)throw Error('Incorrect first11 retry coverage');
  edit('js/workbench.js',s=>s.replace(/const (titles|foldQuestions)=(\{[\s\S]*?\});/g,(_,name,literal)=>
    'const '+name+'='+JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(literal)).filter(([key])=>include(key))),null,2)+';'));
  edit('themes/catalog.js',s=>{
    const context={G:{}};context.window=context;
    vm.runInNewContext(s,context,{timeout:1500});
    const subset=context.G.CATALOG.filter(t=>include(t.id));
    if(subset.length!==11)throw Error('Unexpected catalogue');
    return s.replace(/G\.CATALOG = \[[\s\S]*?\n  \];/,()=> 'G.CATALOG = '+JSON.stringify(subset,null,2)+';');
  });
  for(const [file,name] of [['case-data','caseData'],['closing-notes','closingNotes'],['field-notes','fieldNotes']]){
    edit('js/'+file+'.js',s=>{
      const context={G:{}};
      vm.runInNewContext(s,context,{timeout:1500});
      const obj=Object.fromEntries(Object.entries(context.G[name]).filter(([k])=>include(k)));
      return s.replace(/G\.\w+ = \{[\s\S]*?\n\};/,()=> 'G.'+name+' = '+JSON.stringify(obj,null,2)+';');
    });
  }
  edit('js/inquiry.js',s=>s.replace(/const links = (\{[\s\S]*?\n  \});/,(_,literal)=>{
    const obj=vm.runInNewContext('('+literal+')',{}, {timeout:1500});
    return 'const links = '+JSON.stringify(Object.fromEntries(Object.entries(obj).filter(([k])=>include(k))))+';';
  }));
  edit('js/credits.js',s=>s.split('\n').filter(line=>{
    const match=line.match(/^\s+'(\d\d)-/)||line.match(/^\s+\['(\d\d)',/); return !match||include(match[1]);   // 둘째: 음악 출처 줄 ['03', …]
  }).join('\n').replace(/19편/g,'11편'));
  edit('js/proplib.js',s=>s.replace(/G\.PROP_THEMES = (\[[\s\S]*?\]);/,(_,literal)=>
    'G.PROP_THEMES = '+JSON.stringify(vm.runInNewContext(literal,{}, {timeout:1500}).filter(include))+';'));
  const check={G:{}};check.window=check;
  for(const rel of ['themes/catalog.js','js/case-data.js','js/closing-notes.js','js/field-notes.js'])
    vm.runInNewContext(fs.readFileSync(path.join(dir,rel),'utf8'),check,{timeout:1500});
  if(check.G.CATALOG.length!==11||[check.G.caseData,check.G.closingNotes,check.G.fieldNotes].some(o=>Object.keys(o).some(k=>!include(k))))throw Error('Edition check failed');
}
