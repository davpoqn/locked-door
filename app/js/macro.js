// Close examination only. Never write to the room's shared toon materials.
G.Macro = (() => {
  const maps = new Map();
  const N = 384;
  function finish(kind) {
    if (maps.has(kind)) return maps.get(kind);
    let seed = 793;
    const rand = () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = N;
    const c = canvas.getContext('2d');
    c.fillStyle = '#fafafa'; c.fillRect(0,0,N,N);
    const line = (x,y,dx,dy,w,col) => {
      c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();
    };
    if(kind==='timber'){
      // Long sawn fibres diverge around a knot, then close again.
      for(let i=-5;i<230;i++){
        const y=i*1.8+rand(), start=rand()<.4?rand()*N:-5;
        c.beginPath();
        for(let x=start;x<=N+6;x+=5){
          const bulge=(y-153)*.43*Math.exp(-(((x-140)/74)**2+((y-153)/40)**2));
          c.lineTo(x,y+bulge+Math.sin(x/39+y/21)*2.9+Math.sin(x/12+y/9)*.7+rand()*.75);
        }
        c.lineWidth=.4+rand()**3*3;c.strokeStyle='rgba(65,30,11,'+(.035+rand()*.16)+')';c.stroke();
      }
    } else if(kind==='linen'){
      for(let y=0;y<N;y+=4){
        line(0,y,N,0,1.7,'#34271c23');line(y,0,0,N,1.2,'#160d072e');
        c.setLineDash([3,5]);line(y,y%8,0,N,1.9,'#ffffff99');c.setLineDash([]);
      }
    } else if(kind==='brushed'){
      for(let i=0;i<850;i++)line(rand()*N,rand()*N,rand()*96,rand()-.5,.7,'#11202d19');
      for(let i=0;i<64;i++)line(rand()*N,rand()*N,rand()*24,rand()*19,.8,'#18100730');
    } else if(kind==='rag'){
      for(let i=0;i<2300;i++)line(rand()*N,rand()*N,rand()*9-4,rand()*7-3,.7,'#72442024');
      for(let i=0;i<12;i++){
        const x=rand()*N,y=rand()*N,r=2+rand()*15;
        const grad=c.createRadialGradient(x,y,0,x,y,r);
        grad.addColorStop(0,'#a56d2823');grad.addColorStop(1,'#a56d2800');
        c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r);
      }
    }
    c.fillStyle='#21140822';
    for(let i=0;i<4200;i++)c.fillRect(rand()*N,rand()*N,.5+rand(),.5+rand());
    // A trace of wear at exposed edges, no marks or symbols on the surface.
    for(let i=0;i<4;i++){
      const edge=c.createLinearGradient(0,0,0,16);
      edge.addColorStop(0,'#3a190b3c');edge.addColorStop(.18,'#dca96713');edge.addColorStop(1,'#dbcbb000');
      c.fillStyle=edge;c.fillRect(0,0,N,16);c.translate(N,0);c.rotate(Math.PI/2);
    }
    const tex=new THREE.CanvasTexture(canvas);
    tex.anisotropy=2;maps.set(kind,tex);return tex;
  }
  function classify(model,color){
    const {r,g,b}=color;
    if(/(cloth|towel|carpet|pillow|linen|bedcover|curtain|coat|rug|scarf|glove|fabric|shirt|dress|shawl)/i.test(model))return 'linen';
    if(/(key|gear|coin|chain|locket|wrench|bell|iron-|steel|brass)/i.test(model))return 'brushed';
    if(r>.64 && g>.56 && b>.34 && /(note|paper|book|record|document|letter|file|ticket|card|envelope|map|diary|slip|page|receipt|photo|journal|newspaper|report)/i.test(model))return 'rag';
    if(r>g*1.09&&g>b*1.14&&r<.8&&g>.08)return 'timber';
    if(Math.max(r,g,b)-Math.min(r,g,b)<.085&&r<.57)return 'brushed';
    return 'matte';
  }
  let detach=()=>{};
  function clear(){detach();detach=()=>{}}
  function dress(root,model){
    const originals=[],clones=new Map();
    root?.traverse(mesh=>{
      const m=mesh.material;
      if(!mesh.isMesh||mesh.userData.hull||mesh.userData.ink||!mesh.geometry?.attributes?.uv||
        !m?.isMeshToonMaterial||m.map||m.transparent||m.alphaMap||m.vertexColors||m.opacity<1||
        m.emissive?.getHex()||m.visible===false)return;
      if(!clones.has(m)){
        const kind=classify(model||'',m.color),copy=m.clone();
        copy.map=finish(kind);
        // Restore average luminosity lost to the fibres.
        copy.color.multiplyScalar(kind==='matte'?1.03:1.065);
        clones.set(m,copy);
      }
      originals.push([mesh,m]);mesh.material=clones.get(m);
    });
    return ()=>{
      for(const [mesh,m] of originals)if(mesh.material===clones.get(m))mesh.material=m;
      for(const m of clones.values())m.dispose();
      originals.length=0;clones.clear();
    };
  }
  function apply(root,model){clear();detach=dress(root,model)}
  return {apply,clear,dress,classify};
})();
