// Node-only stress check for the current edition and the real first11 filter.
// The scratch directory only contains scripts; no images or audio are copied.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {first11,trimEdition} from './edition.mjs';
const temp=fs.mkdtempSync(path.resolve('.reaction188-'));
const copy=file=>{
  const to=path.join(temp,file);
  fs.mkdirSync(path.dirname(to),{recursive:true});
  fs.copyFileSync('app/'+file,to);
};
for(const file of ['index.html','vendor/three.min.js','themes/catalog.js'])copy(file);
for(const file of fs.readdirSync('app/js').filter(f=>f.endsWith('.js')))copy('js/'+file);
for(const dir of fs.readdirSync('app/themes').filter(d=>first11.has(d.slice(0,2))&&d[2]==='-')){
  for(const file of fs.readdirSync('app/themes/'+dir).filter(f=>/^(index|room\d+)\.js$/.test(f)))
    copy('themes/'+dir+'/'+file);
}
trimEdition(temp);
execFileSync(process.execPath,['tools/check_resonance186.cjs','app',temp],{stdio:'inherit'});
console.log('Inspection fixture',temp);
