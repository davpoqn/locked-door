const profiles=[[320,568],[375,667],[390,844],[402,874],[430,932],[440,956],[768,1024],[1024,1366]];
const matrix=profiles.flatMap(([w,h])=>[[w,h],[h,w]].flatMap(([width,height])=>[100,125,150].map(pct=>({width,height,pct}))));
function installScale(){
  // Test-only, include px-based controls. Never enlarge an already-scaled parent twice.
  let changed=[];
  window.qaResetScale=()=>{
    for(const [el,prop,original,priority] of changed)if(el.isConnected){
      if(original)el.style.setProperty(prop,original,priority);else el.style.removeProperty(prop)
    }
    changed=[]
  };
  window.qaScale=(pct,root=document.body)=>{
    window.qaResetScale();
    const nodes=[root,...root.querySelectorAll('*')].filter(e=>e instanceof HTMLElement&&
      (e.matches('input,textarea,select')||[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())));
    const measures=nodes.map(e=>{const s=getComputedStyle(e);return [e,parseFloat(s.fontSize),parseFloat(s.lineHeight)]});
    if(pct!==100)for(const [e,size,height] of measures){
      if(!size)continue;
      for(const [prop,px] of [['font-size',size],['line-height',height]]){
        if(!px)continue;
        changed.push([e,prop,e.style.getPropertyValue(prop),e.style.getPropertyPriority(prop)]);
        e.style.setProperty(prop,px*pct/100+'px','important')
      }
    }
    const sample=measures.find(([e,size])=>size&&e.getClientRects().length);
    if(!sample)return null;
    return {base:sample[1],actual:parseFloat(getComputedStyle(sample[0]).fontSize),expected:sample[1]*pct/100}
  }
}
module.exports={matrix,installScale};

if(require.main===module){
  const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict')
  const sandbox={};sandbox.window=sandbox
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../app/js/typeset.js'),'utf8'),sandbox)
  const samples=[
    ['‘화분’에서 늦어진 반응이 다음 단어 ‘새’까지 이어졌다.','다음 단어'],
    ['범죄 관련 단어(○)에 더 빨리 답했다.','더 빨리'],
    ['다음 단어를 이전 질문과 비교한다.','다음 단어를','이전 질문과'],
    ['그날 밤 반응 시간이 달라졌다.','그날 밤','반응 시간이'],
    ['네 장의 사건 기록이 다섯 쪽의 삽화로 남는다.','네 장의','다섯 쪽의'],
    ['마지막 장에는 두 쪽이 채워진다.','두 쪽이'],
    ['첫소리 ㅇ은 생략한다.','첫소리 ㅇ은']
  ]
  for(const [s,...expected] of samples){
    const words=sandbox.G.Typeset.matches(s,/(?!)/g).map(m=>m[1])
    for(const phrase of expected)assert(words.includes(phrase),s+' / '+phrase)
  }
  assert.equal(matrix.length,48)
  console.log('PASS',samples.length,'sentence fixtures,',matrix.length,'layout conditions')
}
