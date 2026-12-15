// Rest-space tailoring for the two original VRM rigs. All dimensions below are in metres.
window.G = window.G || {};
G.Atelier=(()=>{
const styles=['신입 탐정','경성의 밤','파리의 추적자','런던의 안개','비밀 서기관','황금시대','정식 탐정'];
const GIFT=6;
const models=new WeakMap();
function tailor(v,k,no,entry) {
  const T=THREE, f=k==='f', root=v.scene, V=T.Vector3;

  const processed=new Set();
  const palette={Coat:f?0x802435:0x32333b,Lapel:f?0x321e29:0x20202a,Hat:0x29232a,HatBand:f?0x6b2432:0x15151e,
    Belt:f?0x311c23:0x28252d,Buckle:0xbe9c62,Button:0x261922,Skirt:0x221f29,Boot:0x2e2020,Pants:0x24232b};
  const official=no===GIFT,gold=no===5,paris=no===2,study=no===4,rain=no===3;
  const trim=[0,0x715946,0x94614b,0xb4c1bf,0xb6a06a,0xe2b75d,0xd6b57a][no];
  const panel=[0,0x191921,0x2d1b23,0x344454,0x22362c,0x161620,0x102437][no];
  Object.assign(palette,{Coat:[0,0x32333b,0x802435,0x63758b,0x325248,0x1c1b25,0x185260][no],
    Belt:paris?0x311c23:study?0x52342a:rain?0x344356:0x28252d,
    Lapel:panel,Hat:rain?0x343f50:study?0x453832:0x29232a,
    HatBand:gold?0xb38743:paris?0x6b2432:study?0x284038:0x15151e,
    Button:gold?0xc49a58:0x261922,Skirt:rain?0x242e3b:0x221f29});
  if(official)Object.assign(palette,{Hat:0x102437,HatBand:0x27717a,Belt:0x39231e,Buckle:0xe2bf79,Button:0xbb934e,Skirt:0x162337,Pants:0x162337,Boot:0x352520});
  // A diffuse cloth response with a soft ambient floor. Weave is attenuated at map distance.
  function cloth(color,skin=true,vertex=false){
    const m=new T.MeshLambertMaterial({color,skinning:skin,side:T.DoubleSide,vertexColors:vertex});
    m.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 vTailor;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vTailor=position;');
      const output='gl_FragColor = vec4( outgoingLight, diffuseColor.a );';
      s.fragmentShader='varying vec3 vTailor;\n'+s.fragmentShader.replace(output,`
        float thread = sin(1420.0 * (vTailor.x + vTailor.y)) * sin(1120.0 * (vTailor.z - vTailor.y));
        float stripe = smoothstep(.94,1.0,cos(vTailor.x*460.0))*step(.06,abs(vTailor.z));
        float hem = smoothstep(.12,.94,vTailor.y);
        vec3 silk = diffuseColor.rgb * (.79 + .17 * hem + .022 * thread);
        if (vTailor.y<1.48) silk+=stripe*0.036;
        if (diffuseColor.b>0.45) silk+=.036*step(.945,cos(240.0*vTailor.y));
        outgoingLight = silk * .62 + min(outgoingLight, diffuseColor.rgb*1.05)*.50;
        ${output}`);
    };
    return m;
  }
  root.traverse(o=>{
    if(!o.isMesh)return;
    const mats=[].concat(o.material),name=mats[0]?.name||'',part=name.match(/^Detective_(\w+?)_CLOTH/)?.[1];
    const p=o.geometry.attributes.position;
    if(part==='Coat' && !processed.has(p)){
      entry.positions.set(p,p.array.slice());
      processed.add(p);
      for(let i=0;i<p.count;i++){
        let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        if(y<(f?1.46:1.57)){
          const waist=Math.exp(-Math.pow((y-1.02)/.165,2));
          if(Math.abs(x)<.26){
            x*=1-waist*(f?.075:.07);
            if(y<.9){
              const w=(.90-y)/.60;
              if(!f){y+=(official?.16:no===1?.29:study?.415:rain?.19:.025)*w; x*=1-.077*w;z*=1-.1*w;}
              else {y+=(official?.055:study?.14:rain?.08:0)*w; x*=1+(official?.45:gold?.53:study?.18:.42)*w;z*=1+.10*w;z+=.011*w*Math.sin(x*64);y+=.033*w*Math.cos(11*x);}
            }
          }else if(Math.abs(x)>.28){
            const h=f?1.283:1.42;
            y=h+(y-h)*.92;z*=.94;
          }
        }
        p.setXYZ(i,x,y,z);
      }
      p.needsUpdate=true;
    }
    if(part&&palette[part]){
      entry.materials.set(o,o.material);const m=cloth(palette[part]);m.name=name;
      o.material=Array.isArray(o.material)?mats.map((_,i)=>i?new T.MeshBasicMaterial({visible:false}):m):m;
    }
  });
  const head=v.humanoid.getBoneNode('head'),chest=v.humanoid.getBoneNode('chest');
  const groups=new Map();
  function piece(bone,g,color){
    if(!groups.has(bone))groups.set(bone,{pos:[],rgb:[],ix:[]});
    const {pos,rgb,ix}=groups.get(bone),offset=pos.length/3,c=new T.Color(color);
    const a=g.attributes.position;
    for(let i=0;i<a.count;i++){const q=new V().fromBufferAttribute(a,i);q.applyMatrix4(entry.anchor.get(bone));pos.push(q.x,q.y,q.z);rgb.push(c.r,c.g,c.b)}
    if(g.index)for(const i of g.index.array)ix.push(i+offset);
    else for(let i=0;i<a.count;i++)ix.push(i+offset);
    g.dispose();
  }
  const tube=(bone,pts,r,col)=>piece(bone,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),16,r,6,false),col);
  const pin=(b,x,y,z,r,c)=>piece(b,new T.SphereGeometry(r,14,9).scale(1,1,.54).translate(x,y,z),c);
  // Folded collar panels, piped edge and pressed centre seam.
  for(const side of [-1,1]){
    const point=([x,y,z])=>[side*x,y,z];
    const rows=f?[
      [[.056,1.328,-.087],[.107,1.305,-.091]],
      [[.064,1.282,-.135],[.123,1.269,-.123]],
      [[.068,1.251,-.146],[.097,1.255,-.151]],
      [[.067,1.246,-.148],[.127,1.24,-.14]],
      [[.048,1.166,-.16],[.09,1.184,-.159]],
      [[.019,1.046,-.134],[.045,1.057,-.144]]
    ]:[
      [[.055,1.473,-.089],[.116,1.445,-.101]],
      [[.078,1.432,-.131],[.148,1.404,-.129]],
      [[.08,1.405,-.143],[.113,1.392,-.153]],
      [[.078,1.401,-.145],[.153,1.378,-.132]],
      [[.032,1.327,-.167],[.102,1.335,-.161]],
      [[0,1.27,-.168],[.012,1.255,-.168]]
    ];
    let p=[],ix=[];
    rows.forEach(([a,b],i)=>{
      for(let j=0;j<=6;j++){
        const v=new V(...point(a)).lerp(new V(...point(b)),j/6);
        v.z-=.009*Math.sin(j*Math.PI/6);
        p.push(...v.toArray());let t=i*7+j;if(j&&i)ix.push(t-8,t-7,t,t-8,t,t-1);
      }
    });
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
    piece(chest,g,panel);
    for(let i=0;i<rows.length-1;i++)tube(chest,[point(rows[i][1]),point(rows[i+1][1])],(gold||official)?.003:.0015,trim);
  }
  const hy=f?1.54:1.691;
  pin(head,-.077,hy,f?-.087:-.113,.012,0xb68a4f);
  pin(head,-.077,hy,f?-.094:-.120,.007,0x173631);
  if(official){
    // Pleated silk stock tucked under the lapels, with a brass compass clasp.
    const y=f?1.294:1.441, z=f?-.163:-.172;
    for(let j=0;j<3;j++){
      const loop=[];
      for(let i=0;i<=40;i++){
        const a=i*Math.PI/20;
        loop.push([.094*Math.cos(a),y+j*.012+.016*Math.sin(a)+.006*Math.cos(a+j),.116*Math.sin(a)-.024]);
      }
      tube(chest,loop,.015,[0xb99c71,0xe1cdab,0xffefd0][j]);
    }
    for(const d of [-1,1]){
      const g=new T.BufferGeometry(),p=[],ix=[];
      for(let i=0;i<=12;i++)for(let j=0;j<=6;j++){
        const a=i/12,b=j/6;
        p.push(d*(.006+.04*a+(b-.48)*(.032+.028*a)),y-.009-a*(f?.136:.108)+.03*a*b,z-.008*Math.sin(a*Math.PI)-.006*Math.sin(b*3*Math.PI)+.012*a*b);
        const v=i*7+j;if(i&&j)ix.push(v-8,v-7,v,v-8,v,v-1);
      }
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);piece(chest,g,d>0?0xf5e2bc:0xdbc499);
    }
    const cy=y-.028;
    pin(chest,0,cy,z-.014,.025,0xe3b661);
    pin(chest,0,cy,z-.027,.019,0x112638);
    const rose=[0,cy,z-.04],faces=[];
    for(let i=0;i<16;i++){
      const a=(i+1)*Math.PI/8,r=i%2?.0045:i%4?.011:.018;
      rose.push(r*Math.cos(a),cy+r*Math.sin(a),z-.039);
      faces.push(0,i+1,(i+1)%16+1);
    }
    const star=new T.BufferGeometry();
    star.setAttribute('position',new T.Float32BufferAttribute(rose,3));star.setIndex(faces);
    piece(chest,star,0xffdc88);
    pin(chest,0,cy,z-.041,.004,0x26898f);
    // Twin watch chains tucked into the breast pocket.
    for(const off of [0,.014])tube(chest,[[.042,cy-.079,z-.014],[.08,cy-.103-off,z-.008],[.123,cy-.086,z+.019]],.0022,0xe0b360);
    pin(chest,.123,cy-.086,z+.019,.008,0xd6ac61);
  }
  if(study||rain){
    const y=f?1.447:1.604,z=f?-.107:-.129;
    for(const dir of [-1,1]){
      piece(head,new T.TorusGeometry(.036,.0025,6,36).scale(1,.9,1).translate(.044*dir,y,z),study?0xd8ad6b:0x403737);
      tube(head,[[dir*.078,y+.006,z],[dir*.089,y+.012,z*.55],[dir*.093,y+.006,-.017]],.002,0x553627);
    }
    tube(head,[[-.009,y+.004,z],[0,y+.009,z-.003],[.009,y+.004,z]],.0023,0xaf8453);
  }
  if(gold){
    for(const d of [-1,1]){
      for(let i=0;i<5;i++){
        const x=d*((f?.063:.067)+i*.009),y=(f?1.174:1.324)+i*.012,z=f?-.174:-.179;
        pin(chest,x,y,z,.0047,0xeac378);
        tube(chest,[[x,y,z],[x+d*.007,y+.003,z],[x+d*.011,y+.01,z]],.0016,0xd6a955);
      }
      const a=f?1.257:1.372;
      tube(chest,[[0,a-.044,-.177],[d*.045,a-.036,-.18],[d*.092,a,-.16]],.002,0xd4ad63);
    }
    pin(chest,0,f?1.213:1.328,-.181,.015,0xe9c87d);
    pin(chest,0,f?1.213:1.328,-.19,.010,0x298176);
  }
  if(paris||rain){
    // Wool scarf with soft diagonal folds, separate from the existing hair and head.
    for(let j=0;j<4;j++){
      const path=[];
      for(let i=0;i<=32;i++){
        const a=i*Math.PI/16;
        path.push([(f?.093:.104)*Math.cos(a),(f?1.295:1.433)+.015*j+(.03-j*.004)*Math.sin(a)+.012*Math.cos(a+j*.7),(f?.105:.124)*Math.sin(a)-.022]);
      }
      tube(chest,path,.022,(rain?[0x394757,0x596a78,0x425064,0x29394d]:[0x691923,0x922137,0x80202d,0x962d38])[j]);
    }
    pin(chest,.047,f?1.277:1.42,f?-.154:-.17,.015,0xcca567);pin(chest,.047,f?1.277:1.42,f?-.162:-.178,.010,0x492432);
  }else if(!f){
    for(let j=0;j<2;j++)tube(chest,[[-.073,1.25,-.168],[-.11,1.18-j*.016,-.151],[-.151,1.167-j*.012,-.101],[-.17,1.204,-.056]],.002,0xc09b63);
  }
  for(const [bone,{pos,rgb,ix}] of groups){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(ix);g.computeVertexNormals();
    const o=new T.Mesh(g,cloth(0xffffff,false,true));o.name='Atelier_'+k+'_'+bone.name;bone.add(o);entry.extra.push(o);
  }
};

const SIX_HOURS=6*60*60*1000;
const sku=n=>'outfit:'+n;
function awarded(){
  const d=G.Save.data;
  if(!d)return false;
  if(!d.firstCaseCoat){
    const solved=G.Themes?.all().find(t=>!t.legacy && !t.tutorial && (d.themes?.[t.id]?.solved?.at || G.Themes.solved(t.id)));
    if(solved){d.firstCaseCoat=solved.id;G.Save.persist()}
  }
  return !!d.firstCaseCoat;
}
const pending=()=>awarded()&&!G.Save.data.coatShown;
const owned=n=>n===GIFT?awarded():n===0||G.Shop.has(sku(n));
const remaining=n=>n===GIFT?0:Math.max(0,(G.Save.data?.dressUntil?.[n]||0)-Date.now());
function chapterDone(){
  const d=G.Save.data;
  if(d.dressChapter)return true;
  for(const t of G.Themes.all()){
    if(t.legacy||t.tutorial)continue;
    const cleared=d.themes?.[t.id]?.cleared;
    if(!cleared)continue;
    const chapters=G.Themes.stages(t.id);
    if(chapters?.some(ch=>ch.rooms?.length&&ch.rooms.every(n=>cleared[n]))){
      d.dressChapter=true;G.Save.persist();return true;
    }
  }
  return false;
}
function unlocked(){
  return awarded()||chapterDone()||[1,2,3,4,5].some(i=>owned(i)||remaining(i));
}
function selected(k){
  const n=G.Save?.data?.detectiveDress?.[k];
  return Number.isInteger(n)&&styles[n]&&(owned(n)||remaining(n))?n:0;
}
let expiry;
function syncDress(){
  clearTimeout(expiry);
  const data=G.Save?.data;
  if(!data)return;
  let next=Infinity,changed=false;
  for(const k of ['m','f']){
    const n=selected(k);
    if(data.detectiveDress?.[k] && !n){data.detectiveDress[k]=0;changed=true}
    const v=G.Hero3D?.modelOf(k);
    if(v)wear(v,n);
    if(n&&!owned(n))next=Math.min(next,remaining(n));
  }
  if(changed)G.Save.persist();
  if(Number.isFinite(next))expiry=setTimeout(syncDress,Math.min(next+10,SIX_HOURS));
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncDress()});
window.addEventListener('pageshow',syncDress);
function equip(k,n){
  if(!owned(n)&&!remaining(n))return;
  (G.Save.data.detectiveDress||={})[k]=n;
  G.Save.persist();syncDress();
}

function prepare(v,k){
  const anchor=new Map();
  v.scene.updateMatrixWorld(true);
  for(const name of ['head','chest']){
    const bone=v.humanoid.getBoneNode(name);
    if(!bone)return;
    anchor.set(bone,bone.matrixWorld.clone().invert());
  }
  models.set(v,{anchor,k,no:0,extra:[],materials:new Map(),positions:new Map()});
  // 고른 옷은 hero3d setup(코트 자락 가중치 coatFollowsLegs) 뒤에 입힌다. 먼저 입히면 줄인·올린 자락 모양으로 가중치를 매겨
  // 기본 옷으로 돌아왔을 때(체험 만료 등) 다리가 코트를 뚫고 나온다. 기준 뼈 자리(anchor)는 setup 이 모델을 돌리기 전 지금 잰다.
  queueMicrotask(syncDress);
}
function wear(v,no){
  const e=models.get(v);if(!e||no===e.no||!styles[no])return;
  for(const o of e.extra){o.parent.remove(o);o.material.dispose();o.geometry.dispose()}
  for(const [p,a] of e.positions){p.array.set(a);p.needsUpdate=true}
  for(const [o,m] of e.materials){for(const t of [].concat(o.material))t.dispose();o.material=m}
  e.extra=[];e.positions.clear();e.materials.clear();e.no=no;
  if(no)tailor(v,e.k,no,e);
  // 바꾼(또는 되돌린) 재질의 빛 uniform 을 화면마다 다시 걸게 한다(hero3d fresh 참고: 안 하면 같은 방에서 검은 화면)
  G.Hero3D?.freshAll?.();
}
async function open(initial){
  if(G.Themes.chosen().length<3 && G.Themes.picksLeft()>0)return G.UI.toast('책장에서 먼저 읽을 책을 골라 주세요.',2800);
  if(!unlocked())return G.UI.toast('본편 한 장을 마치면 의상실이 열려요.',2800);
  let gift=pending();
  syncDress();
  const H=G.Hero3D,k=G.Avatar.sex();
  if(!await H.load(k))return G.UI.toast('탐정 모델을 불러오지 못했어요.');
  const v=H.modelOf(k),T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-.35,.35,1.05,-1.05,.01,9);
  let n=gift?GIFT:styles[initial]?initial:selected(k),angle=k==='f'?-.16:.16;
  const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(320,960,false);
  r.setClearColor(0,0);
  scene.add(new T.HemisphereLight(0xffeee2,0xd8c2b0,.64));
  for(const [color,power,x,z] of [[0xfff0d9,.86,-1,2],[0xffdeaf,.55,1,-2]]){
    const l=new T.DirectionalLight(color,power);l.position.set(x,2,z);scene.add(l)
  }
  const stand=new T.Group();scene.add(stand);
  // 거울 renderer 는 열 때마다 새로 만들고 닫을 때 버린다. 그런데 three 는 처음 그리는 재질·모양·그림에 'dispose' 듣개를 붙이고
  // r.dispose() 로는 떼지 않는다 → 함께 쓰는 탐정 모델이 버린 renderer 를 계속 붙잡았다(열 때마다 136개씩). 그릴 때 붙은 것을 적어 두었다가 닫을 때 뗀다.
  const stuck=[];
  function rendered(){
    const objs=new Set(),tex=x=>{if(x&&x.isTexture)objs.add(x)};
    v.scene.traverse(o=>{
      if(o.geometry)objs.add(o.geometry);
      tex(o.skeleton?.boneTexture);
      [].concat(o.material||[]).forEach(m=>{
        if(!m)return;objs.add(m);
        for(const key in m)tex(m[key]);
        if(m.uniforms)for(const key in m.uniforms)tex(m.uniforms[key]?.value);
      });
    });
    const before=new Map([...objs].map(o=>[o,(o._listeners?.dispose||[]).slice()]));
    r.render(scene,cam);
    before.forEach((old,o)=>(o._listeners?.dispose||[]).forEach(f=>{if(!old.includes(f))stuck.push([o,f])}));
  }
  function draw(){
    wear(v,n);
    const obj=v.scene,parent=obj.parent,old=obj.matrix.clone();
    const pos=obj.position.clone(),rot=obj.quaternion.clone(),scale=obj.scale.clone();
    try{
      stand.add(obj);obj.position.set(0,0,0);obj.rotation.set(0,Math.PI,0);obj.scale.setScalar(1);
      stand.rotation.y=angle;cam.position.set(0,k==='f'?.84:.92,4);
      H.fresh(r);rendered();
    }finally{
      G.Library3D?.refreshLighting?.();
      stand.remove(obj);if(parent)parent.add(obj);
      obj.position.copy(pos);obj.quaternion.copy(rot);obj.scale.copy(scale);obj.matrix.copy(old);obj.updateMatrixWorld(true);
    }
  }
const caption=['모래색 트렌치코트와 펠트 모자','차콜 스트라이프와 황동 장식','와인빛 외투와 겹쳐 두른 머플러','슬레이트 블루 코트와 둥근 안경','짙은 녹색 재킷과 금테 안경','금사 자수와 비취색 브로치','청록색 코트와 나침반 브로치'];
  const name=k==='f'?'윤설':'한결';
  let tick;
  const rails=[10.7,20,28,36.1,43.8,51.7,60.3];
  const positions=[7,18.4,25.2,32.1,39.4,46.5,53.6];
  G.UI.modal({title:'탐정의 의상실',cls:'dress-room',
    html:`<div class="fitting">
        <button class="leave" aria-label="의상실 나가기">‹ 돌아가기</button>
        <span class="chamber-title">의 상 실</span>
      <div class="chamber">
        <div class="glass" aria-label="전신거울"></div>
        ${styles.slice(0,GIFT).map((s,i)=>`<button data-look="${i}" style="--wide-x:${rails[i]}%;--wide-width:${rails[i+1]-rails[i]}%;left:${positions[i]}%;width:${positions[i+1]-positions[i]}%"><i></i></button>`).join('')}
        <span class="mirror-note">‹　좌우로 돌려 보기　›</span>
      </div>
      ${awarded()?'<button class="coat-seal" type="button" aria-label="첫 사건 보상 정식 탐정 보기">✦ 정식 탐정</button>':''}
      <section class="tailor-panel">
        <div class="dress-status"></div>
        <div class="dress-name"><button aria-label="이전 옷">‹</button><h2></h2><button aria-label="다음 옷">›</button></div>
        <p></p><div class="dress-choices"><button class="loan">광고 보고 6시간 체험</button><button class="keep"></button></div>
      </section>
    </div>`,
    after:body=>{
      const q=s=>body.querySelector(s),cv=r.domElement;
      q('.glass').style.setProperty('--feet',k==='f'?'85.8%':'89.8%');q('.glass').appendChild(cv);
      q('.leave').onclick=()=>G.UI.hide();
      const loan=q('.loan'),keep=q('.keep'),seal=q('.coat-seal');
      let shownPrice;
      if(seal)seal.onclick=()=>show(GIFT);
      q('.fitting').classList.toggle('receiving',gift);
      function status(){
        const left=remaining(n),mine=owned(n),active=selected(k)===n;
        if(seal){seal.hidden=gift;seal.setAttribute('aria-pressed',n===GIFT)}
        body.querySelectorAll('.dress-name button,[data-look]').forEach(b=>b.hidden=gift);
        if(gift){
          q('.dress-status').textContent='첫 사건 해결 기념  ·  영구 소장';
          q('.tailor-panel p').textContent='한결과 윤설에게 새 코트가 도착했어요.';
          loan.hidden=true;keep.disabled=false;keep.textContent='선물 입어 보기';
          return;
        }
        const time=new Date(Math.ceil(Math.min(left,SIX_HOURS)/1000)*1000).toISOString().slice(11,19);
        q('.dress-status').textContent=name+'  ·  '+(mine?(n===GIFT?'첫 사건 보상':n?'소장':'기본 의상'):left?'체험 중  '+time+' 남음':'미리보기')+(active?'  ·  착용 중':'');
        loan.hidden=!!(mine||left);
        keep.disabled=active&&mine;
        shownPrice=G.Shop.offerPrice(sku(n));
        keep.hidden=!mine&&!shownPrice;
        keep.textContent=active?(mine?'착용 중':'영구 소장  '+shownPrice):mine||left?'이 옷 입기':'소장  '+shownPrice;
        if(left&&!mine&&!active){loan.hidden=false;loan.textContent='이 옷 입기';keep.textContent='소장  '+shownPrice}
        else loan.textContent=G.Shop.adFree()?'6시간 체험':'광고 보고 6시간 체험';
        loan.toggleAttribute('data-equip',!!left);
        body.querySelectorAll('[data-look]').forEach((b,i)=>{
          const locked=!owned(i)&&!remaining(i);
          b.classList.toggle('locked',locked);b.setAttribute('aria-pressed',i===n);
          b.setAttribute('aria-label',styles[i]+(locked?' 잠김':''));
        });
      }
      function show(i){
        const count=awarded()?styles.length:GIFT;
        n=(i+count)%count;
        q('.dress-name h2').textContent=styles[n];q('.tailor-panel p').textContent=caption[n];
        status();draw();
      }
      function transact(trial){
        if(gift||n===GIFT||!n)return;
        if(!trial&&(!shownPrice||G.Shop.offerPrice(sku(n))!==shownPrice))return status();
        const choice=n;
        G.UI.hide();
        const done=(ok,closed)=>{
          if(closed)return;
          if(ok){
            if(trial)(G.Save.data.dressUntil||={})[choice]=Date.now()+SIX_HOURS;
            equip(k,choice);
          }
          open(choice);
        };
        if(trial)G.Shop.showAd('outfit',done);else G.Shop.buy(sku(choice),done,shownPrice);
      }
      loan.onclick=()=>{
        if(loan.textContent==='이 옷 입기'&&!remaining(n))return status();
        if(loan.textContent==='6시간 체험'&&!G.Shop.adFree())return status();
        if(remaining(n)){equip(k,n);status()}else if(!owned(n))transact(true)
      };
      keep.onclick=()=>{
        if(gift){
          G.Save.data.coatShown=true;gift=false;q('.fitting').classList.remove('receiving');equip(k,GIFT);G.FX?.noted(null);show(GIFT);return;
        }
        if(owned(n)){equip(k,n);status()}else if(keep.textContent==='이 옷 입기')status();else transact(false)};
      body.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>show(+b.dataset.look));
      q('.dress-name button').onclick=()=>show(n-1);
      q('.dress-name button:last-child').onclick=()=>show(n+1);
      let last=null;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);last=e.clientX};
      cv.onpointermove=e=>{if(last!==null){angle+=(e.clientX-last)*.016;last=e.clientX;draw()}};
      cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>{last=null};
      show(n);tick=setInterval(status,1000);
    },close:()=>{
      clearInterval(tick);syncDress();
      H.forget?.(r);r.dispose();r.forceContextLoss?.();
      for(const [o,f] of stuck)o.removeEventListener('dispose',f);
      stuck.length=0;
    }
  });
}
const worn=k=>{const v=G.Hero3D?.modelOf(k);return (v&&models.get(v)?.no)||0};   // 지금 모델에 실제로 입혀 둔 옷(1인칭 손 그림 다시 찍기용)
return {prepare,wear,selected,worn,styles,open,syncDress,awarded,pending,unlocked,chapterDone};
})();
