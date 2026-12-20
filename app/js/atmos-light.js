/* Local reflected light, practicals and projected sash shadows, in room metres.
   Added meshes are unlit and never count towards the renderer's light budget. */
window.G=window.G||{};
G.AtmosLight=(()=>{
  const T=THREE, TAU=Math.PI*2;
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  let live;
  function rng(s){
    let n=73;for(const ch of s)n=Math.imul(16777619,n^ch.charCodeAt(0));
    return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
  }
  // Static views through actual openings, never a sky overlay on the room.
  // Span adjoining panes on a single azimuth with the same painted horizon.
  const apertures={
    '05-trent':{
      'mabel-sash-window':[1,1.6,.8],'martin-sash-window':[.8,1.5,.85],
      'library-casement-window':[2.4,1.6,.8],'silk-curtain-window':[1.3,2,.55],
      'creeper-window':[1,1.6,.8],'mabel-french-window':[1.26,2.58,.02]
    },
    '06-big-bow':{'sash-window':[.85,1.55,.9]},
    '07-kotou-no-oni':{'parlor-window':[.9,1.5,.8,.014],'hotel-wall-window':[.9,1.4,.85,.019]}
  };
  function panorama(x,n,c,mood){
    const uk=c.themeId==='05-trent',bow=c.themeId==='06-big-bow',jp=!uk&&!bow;
    const shore=jp?c.n===4:uk&&![0,12,13].includes(c.n);
    const dark=mood==='night'||mood==='lamp',dusk=mood==='dusk';
    const r=rng(c.themeId+'/window/'+c.n);
    const box=(u,v,w,h,col)=>{x.fillStyle=col;x.fillRect(u,v,w,h)};
    function path(col,...pts){
      x.fillStyle=col;x.beginPath();x.moveTo(pts[0],pts[1]);
      for(let j=2;j<pts.length;j+=2)x.lineTo(pts[j],pts[j+1]);
      x.closePath();x.fill();
    }
    function oval(u,v,a,b,color){
      x.fillStyle=color;x.beginPath();x.ellipse(u,v,a,b,0,0,TAU);x.fill();
    }
    function slope(y,a,color){
      x.beginPath();x.moveTo(0,n);
      for(let u=0;u<=n;u+=4)x.lineTo(u,y+a*Math.sin(u*.022)+a*.6*Math.sin(u*.049)-r()*3);
      x.lineTo(n,n);x.closePath();x.fillStyle=color;x.fill();
    }
    const g=x.createLinearGradient(0,0,0,n);
    const sky=dark?['#121c2b','#5b6474','#273142']:dusk?['#565370','#efb67a','#89868b']:
      bow?['#848b92','#d4caba','#9d9a89']:['#7f9eb3','#e5ded1','#a4b6a9'];
    g.addColorStop(0,sky[0]);g.addColorStop(.48,sky[1]);g.addColorStop(1,sky[2]);box(0,0,n,n,g);
    for(let i=0;i<42;i++){
      const u=r()*n,v=n*(.15+r()*.29);
      oval(u,v,14+r()*48,.7+r()*4,dark?'#b8bdcf0a':'#fff5da1d');
    }
    if(shore){
      const horizon=224;
      box(0,horizon,n,n-horizon,dark?'#2b3a4b':dusk?'#827e7e':'#7497a3');
      for(let i=0;i<170;i++)box(r()*n,horizon+r()*110,2+r()*23,1,dark?'#f4dade18':'#f4eada54');
      path(dark?'#303744':'#728786',0,190,58,204,94,228,170,234,140,241,0,248);
      path(dark?'#343842':'#80918c',n,200,479,207,427,227,389,231,n,230);
      slope(jp?347:282,18,dark?'#1c3032':'#52675a');
      slope(jp?397:328,17,dark?'#20312d':'#778051');
      if(uk){
        box(0,356,n,160,dark?'#212627':dusk?'#726546':'#909660');
        path(dark?'#373433':'#aa926e',84,512,311,356,327,356,176,512);
        for(let i=0;i<180;i++)oval(r()*n,350-r()*19,5+r()*15,6+r()*9,dark?'#182720':i%2?'#43513a':'#526143');
      }
    }else{
      // Edwardian London in summer or winter, industrial Bow in fog,
      // and Taisho rooflines use different silhouettes.
      slope(228,8,dark?'#384250':dusk?'#978581':'#989892');
      for(let j=0;j<2;j++){
        let u=-20;
        while(u<n){
          const w=48+r()*77,y=(j?305:229)-r()*53;
          const face=dark?(j?'#292d35':'#38404a'):j?(jp?'#806d60':'#91705a'):'#948982';
          const roof=dark?'#1c242e':j?'#454954':'#696975';
          box(u,y,w-3,n-y,face);
          if(jp){
            path(roof,u-6,y+3,u+13,y-28,u+w-19,y-28,u+w+5,y+3);
            box(u+9,y-30,w-22,3,roof);
          }else{
            box(u,y-12,w-3,14,roof);box(u+12,y-39,10,30,face);
            box(u+11,y-42,12,5,roof);box(u+13,y-49,3,7,roof);box(u+18,y-49,3,7,roof);
            box(u,y+2,w-3,3,dark?'#59616a':'#c0b393');
          }
          const stride=jp?12:20;
          for(let row=0;row<3;row++)for(let k=8;k<w-14;k+=stride){
            const v=y+13+row*36;
            const lit=(dark||dusk)&&r()<.16;
            box(u+k,v,9,17,lit?'#e5bd79':roof);
            box(u+k,v+7,9,1.6,face);box(u+k-1,v+17,11,1.5,dark?'#42414a':'#b7ab94');
          }
          u+=w;
        }
        box(0,0,n,n,bow?(dark?'#84847926':'#d9d3c458'):dark?'#4a546116':'#dbcbb81e');
      }
      if(bow){
        box(0,0,n,n,dark?'#67737e25':'#cfcbc539');
        for(let k=0;k<2;k++){
          const u=110+k*272;
          box(u,306,4,195,'#38383a');box(u-6,292,16,17,'#454038');
          box(u-4,294,12,11,dark?'#efd08f':'#cfb88c');
          path('#38383a',u-8,292,u+1,283,u+12,292);
        }
      }else if(jp){
        box(104,132,5,n,'#303239');box(84,148,45,4,'#303239');
        for(let j=0;j<3;j++){
          x.strokeStyle='#2e353c';x.lineWidth=1.3;x.beginPath();x.moveTo(-5,115+j*10);
          x.lineTo(89+j*16,148);x.quadraticCurveTo(348,211+j*10,512,138+j*18);x.stroke();
        }
      }else if(c.n!==0){
        // St James's at dusk and the higher gardens of Hampstead.
        slope(320,12,dark?'#182424':'#44533d');
        if(c.n===13){
          box(0,364,n,148,'#263342');
          for(let j=0;j<200;j++)box(r()*n,364+144*r(),3+r()*24,1,j%6?'#46546975':'#e9c78867');
        }
      }
    }
    if(shore||uk&&c.n!==0||jp&&dark){
      // Keep Ikebukuro at night nearly black, as described in the book.
      if(jp&&c.n===6)box(0,0,n,n,'#080f1ac7');
      for(const side of [0,1]){
        const u=side?445:58;
        const bark=dark?'#111821':'#30382e';
        path(bark,u-11,n,u+6,248,u+14,273,u+7,n);
        for(let i=0;i<20;i++){
          const v=250+r()*175,t=u+(r()-.5)*177;
          path(bark,u,v+5,t,v-63,u,v+24);
          if(c.n===13)continue;
          for(let j=0;j<22;j++){
            const bx=t+(r()-.5)*62,by=v-69+(r()-.5)*58;
            oval(bx,by,r()*14+3,r()*11+3,dark?'#16232b':jp?'#324237':j%3?'#47563c':'#586548');
            for(let k=0;k<4;k++)oval(bx+r()*24-12,by-r()*10,r()*4+1,r()*3+.8,
              dark?'#344a4b70':k===2?'#24341760':'#bcc27552');
          }
        }
      }
    }
  }
  function clear(){
    if(!live)return;
    const {layer,owned,swaps,bounce}=live;
    for(const [l,old,value] of bounce)if(l.intensity===value)l.intensity=old;
    live=null;
    layer.parent?.remove(layer);
    for(const [mesh,base,patina] of swaps)if(mesh.material===patina)mesh.material=base;
    for(const res of owned)res.dispose();
  }
  function start(c,d){
    clear();
    if(!c||!d?.roomG||!d.room?.size||!d.entries||c.themeId==='00-tutorial')return;
    const {roomG,room,entries}=d,[w,z]=room.size;
    const ward=c.themeId==='19-dogura-magura',school=c.themeId==='14-main'&&c.n===11;
    const sideLight=ward||['07-kotou-no-oni','12-crystal-stopper','13-kokushikan','14-main','18-furenzoku',
      '02-leavenworth','04-injuu','05-trent','06-big-bow','08-yaneura','09-greene',
      '10-toudaiki','11-shinri-shiken','15-tomurai','16-d-zaka','17-nisen-douka'].includes(c.themeId);
    const layer=new T.Group(),owned=new Set(),swaps=[],beams=[],lamps=[];
    layer.name='Diffuse light';roomG.add(layer);
    const r=rng(c.themeId+'/'+c.n);
    const own=o=>{owned.add(o);return o};
    const panes=[],bounce=[];
    live={layer,owned,swaps,beams,lamps,roomG,panes,bounce,reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
    function texture(size,paint){
      const cv=document.createElement('canvas');cv.width=cv.height=size;
      const x=cv.getContext('2d');
      paint(x,size);
      const t=own(new T.CanvasTexture(cv));t.anisotropy=2;return t;
    }
    function halo(){
      return texture(128,x=>{
        const g=x.createRadialGradient(64,64,0,64,64,64);
        for(const [at,a] of [[0,1],[.05,.76],[.14,.39],[.35,.16],[.68,.045],[1,0]])
          g.addColorStop(at,'rgba(255,255,255,'+a+')');
        x.fillStyle=g;x.fillRect(0,0,128,128);
      });
    }
    if(apertures[c.themeId]&&!room.outdoor){
      const fits=apertures[c.themeId],views=entries.filter(e=>e.group&&fits[e.p.model]);
      if(views.length){
        // Time reconstruction can move in both directions. Repaint the same
        // sheet on a change of daylight, never allocate a texture per phase.
        const timed=room.moodBy&&(c.themeId==='05-trent'||c.themeId==='06-big-bow');
        const mood=timed?room.moodBy[c.st?.phase]||room.mood:room.mood;
        const map=texture(512,(x,n)=>{x.save();panorama(x,n,c,mood);x.restore()});
        const mat=own(new T.MeshBasicMaterial({map,fog:false}));
        if(timed)live.windowLight={map,mood};
        // Mounted behind the moving sashes, in the effects layer only.
        // The French doors onto the clue path in 5.4 stay unobstructed.
        for(const e of views){
          const [w,h,sill,back=.013]=fits[e.p.model];
          const adjacent=views.filter(a=>a.p.rot===e.p.rot).sort((a,b)=>
            (a.p.at[0]-b.p.at[0])*Math.cos(e.group.rotation.y)-(a.p.at[1]-b.p.at[1])*Math.sin(e.group.rotation.y));
          const width=Math.min(1,w/h)/Math.max(1,adjacent.length*.73);
          const start=adjacent.length===1?(1-width)*.5:(1-width)*adjacent.indexOf(e)/(adjacent.length-1);
          const geo=own(new T.PlaneGeometry(w,h)),uv=geo.attributes.uv;
          for(let i=0;i<uv.count;i++)uv.setX(i,start+width*uv.getX(i));
          const pane=new T.Mesh(geo,mat);
          pane.position.set(0,sill+h/2,back).multiply(e.group.scale).applyQuaternion(e.group.quaternion).add(e.group.position);
          pane.quaternion.copy(e.group.quaternion);pane.scale.copy(e.group.scale);
          pane.visible=e.visible&&e.group.visible;layer.add(pane);panes.push([e,pane]);
          if(e.p.model==='parlor-window'){
            // The glass and muslin are thin transparent solids. An opaque
            // black reverse outline inside either box blocks the view.
            const hidden=own(new T.MeshBasicMaterial({visible:false}));
            e.group.traverse(m=>{
              if(!m.material?.transparent||m.geometry?.parameters?.depth!==.004)return;
              for(const h of m.children)if(h.userData.hull){
                swaps.push([h,h.material,hidden]);h.material=hidden;
              }
              const lace=m.geometry.parameters.height===1.65;
              const fabric=lace?texture(128,(x,n)=>{
                for(let u=0;u<n;u++){
                  const v=Math.round(213+24*Math.cos(u*.28)+10*Math.sin(u*.5));
                  x.fillStyle='rgb('+v+','+(v-7)+','+(v-16)+')';x.fillRect(u,0,1,n);
                }
                // A subtle woven thread avoids a high contrast screen door
                // across the night sky at small, oblique viewing angles.
                x.fillStyle='#967c691e';for(let u=0;u<n;u+=4)x.fillRect(u,0,.8,n);
                x.fillStyle='#95897c';x.fillRect(0,122,n,1);
              }):null;
              const cloth=own(new T.MeshBasicMaterial({color:lace?0xfff8e6:0xb5cad3,map:fabric,
                transparent:true,opacity:lace?.46:.11,depthWrite:false}));
              swaps.push([m,m.material,cloth]);m.material=cloth;
            });
          }
        }
      }
    }
    if(c.themeId==='19-dogura-magura'&&c.n===2){
      // A person looking down the ward sees the bevel, not the inscription.
      // Repeat the same room number on the *existing* bevel. The full enamel
      // face and its original small inscription are still visible head-on.
      for(const e of entries){
        if(!e.group||e.p.model!=='ward-nameplate')continue;
        const num=e.p.opts?.num===6?'6':'7';
        const edge=texture(128,(x,n)=>{
          x.fillStyle='#1d3634';x.fillRect(0,0,n,n);
          x.strokeStyle='#cfb887';x.lineWidth=3;x.strokeRect(7,3,n-14,n-6);
          x.fillStyle='#f3e8c9';x.textAlign='center';x.textBaseline='middle';
          x.font='bold 90px Arial,sans-serif';x.fillText(num,64,65);
        });
        const geo=own(new T.PlaneGeometry(.063,.31)),p=geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const y=p.getY(i),t=p.getX(i)/.063+.5;
          p.setXYZ(i,.0955,1.60+y,.151+(.076-.067*y)*(1-t)+.002);
        }
        const side=new T.Mesh(geo,own(new T.MeshBasicMaterial({map:edge})));
        side.position.copy(e.group.position);side.quaternion.copy(e.group.quaternion);
        side.visible=e.visible&&e.group.visible;layer.add(side);panes.push([e,side]);
      }
    }
    const bow=c.themeId==='06-big-bow'&&c.n===4;
    const pines=c.themeId==='15-tomurai'&&c.n===6;
    if(bow||pines){
      // Existing skylight and diffuse fill only. Preserve the conditional
      // train headlight at 04:42 and the station lamp cues.
      for(const light of d.scene?.children||[]){
        if(!light.isHemisphereLight&&!light.isAmbientLight)continue;
        const delta=light.isHemisphereLight ? (bow ? .245 : .329) : (bow ? .26 : .28);
        bounce.push([light,light.intensity,light.intensity+delta]);
        light.intensity+=delta;
      }
    }
    // Age only opaque, unpainted joinery. Never replace lettering, illustrated props,
    // rig materials, or shared original materials in the toon library.
    const maps={},copies=new Map();
    function wear(metal){
      return texture(256,(x,n)=>{
        x.fillStyle=metal?'#f6f5ee':'#f8f3e9';x.fillRect(0,0,n,n);
        for(let i=0;i<90;i++){
          const u=r()*n,v=r()*n,k=r()*22+2;
          const g=x.createRadialGradient(u,v,0,u,v,k);
          g.addColorStop(0,metal?'#33584938':'#75391e20');g.addColorStop(1,'#65402b00');
          x.fillStyle=g;x.fillRect(u-k,v-k,2*k,2*k);
        }
        for(let i=0;i<360;i++){
          const y=r()*n,a=r()*n,b=metal?3+r()*17:10+r()*164;
          x.strokeStyle=i%3?'#46231120':'#fff9eb96';x.lineWidth=.3+r()*.9;
          x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+b*.4,y+r()*4,a+b,metal?y+r()*6:y);x.stroke();
        }
        for(let j=0;j<4;j++){
          x.rotate(TAU/4);x.translate(0,-n);
          for(let i=0;i<115;i++){
            x.fillStyle=i%4?'#fff6dca0':'#57301988';
            x.fillRect(n*r(),r()**4*7,1+r()*5,.5+r()*2);
          }
        }
      });
    }
    for(const e of entries){
      if(!e.group||e.faded||!e.visible||!/(desk|draw|bench|chair|table|door|shelf|cabinet|chest|cupboard|wardrobe|frame|stair|window|crate|rail|clock|fence|trunk|gate|lamp|latch|knob|stove)/i.test(e.p.model))continue;
      e.group.traverse(m=>{
        const old=m.material;
        if(!m.isMesh||m.isSkinnedMesh||m.userData.hull||!old?.isMeshToonMaterial||old.map||old.transparent||old.emissive?.getHex()||!m.geometry?.attributes?.uv)return;
        const {r:red,g,b}=old.color;
        const brass=red>.4&&g>.22&&red>g&&g>b*1.45;
        const wood=red>.055&&red>g*1.16&&g>b*1.05;
        if(!(wood||brass))return;
        if(!copies.has(old)){
          const aged=own(old.clone());
          aged.map=maps[+brass]||(maps[+brass]=wear(brass));
          copies.set(old,aged);
        }
        m.material=copies.get(old);swaps.push([m,old,m.material]);
      });
    }
    // La Mortepierre: only the shelf below the lantern is gravel. The
    // extra terrain beyond its edges is a night valley seen from 50 m up.
    // Keep the same ray surface and avoid another transparent layer.
    if(c.themeId==='12-crystal-stopper'&&c.n===8){
      const land=roomG.children.find(m=>m.userData.outer);
      if(land?.material.colorWrite && land.geometry.type==='PlaneGeometry'){
        const tile=texture(512,(x,n)=>{
          const grad=x.createLinearGradient(0,0,0,n);
          grad.addColorStop(0,'#202c42');grad.addColorStop(.5,'#131b2a');grad.addColorStop(1,'#202d46');
          x.fillStyle=grad;x.fillRect(0,0,n,n);
          for(let i=0;i<1400;i++){
            const y=r()*n;
            x.fillStyle=i%3?'#0d19246a':'#46526536';
            x.beginPath();x.ellipse(r()*n,y,2+r()*16,2+r()*9,-.3,0,TAU);x.fill();
          }
          // A narrow moonlit bend beyond the rock ledge.
          for(let i=0;i<n;i++){
            const y=296+19*Math.sin(i*.025)-i*.086;
            x.fillStyle='#32435b';x.fillRect(i,y,1,7);
            x.fillStyle='#909db668';x.fillRect(i,y+r()*6,1,1.2);
          }
        });
        const ravine=own(new T.MeshBasicMaterial({map:tile}));
        swaps.push([land,land.material,ravine]);land.material=ravine;
      }
    }
    // The cemetery's limestone wall is behind the railings, in the
    // shade of the trees. Preserve its block pattern and the aisle.
    if(c.themeId==='13-kokushikan'&&c.n===11){
      for(const wall of roomG.children){
        if(!wall.userData.wall||wall.position.z!==5||wall.geometry?.parameters?.height!==1.2||!wall.material?.map)continue;
        const shaded=own(wall.material.clone());
        shaded.color.setHex(0x5a606b);
        swaps.push([wall,wall.material,shaded]);wall.material=shaded;
      }
    }
    // Sash pattern is projected toward the interior with an oblique penumbra.
    // Avoid floor holes, closed blinds and internal partitions.
    const add={transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false};
    let mask,glow;
    if(!room.outdoor&&!room.voids?.length){
      for(const e of entries){
        if(beams.length>=3)break;
        const paper=sideLight&&/^(shoji|shoji-2|engawa-shoji|garasu-shoji)$/.test(e.p.model);
        const sash=(school&&e.p.model==='yang-deulchang')||
          (sideLight&&/^(shosai|shinshitsu|yokan|garasu|dozo|hakubaiken|nikai-ura)-?mado$/.test(e.p.model));
        if(!e.visible||!e.center||!e.box||e.top<.65||!(paper||sash||/window|casement|창문|유리창|채광창/.test(e.p.model+' '+e.p.name)))continue;
        const {x,z:y}=e.center;
        const sides=[[x,1,0],[w-x,-1,0],[y,0,1],[z-y,0,-1]].sort((a,b)=>a[0]-b[0]);
        const [gap,dx,dz]=sides[0];
        if(Math.abs(gap)>.65)continue;
        const wide=dx?z:w,u=dx?y:x;
        const width=Math.min(clamp(dx?e.box.max.z-e.box.min.z:e.box.max.x-e.box.min.x,.65,2.45)*1.25,2*Math.min(u,wide-u)-.1);
        const depth=Math.min((dx?w:z)-.48,clamp(e.top*1.22,1.2,3.9));
        if(width<.45||depth<.65)continue;
        if(!mask)mask=texture(256,ctx=>{
          ctx.save();ctx.transform(.75,0,.19,1,7,0);
          ctx.shadowBlur=7;ctx.shadowColor='white';
          const g=ctx.createLinearGradient(0,0,0,256);
          g.addColorStop(0,'#ffffff08');g.addColorStop(.25,'#ffffff94');
          g.addColorStop(.83,'#ffffffbd');g.addColorStop(1,'#ffffff12');
          ctx.fillStyle=g;
          for(let i=0;i<2;i++)for(let j=0;j<3;j++)ctx.fillRect(4+i*129,8+j*82,116,73);
          ctx.restore();
        });
        const mat=own(new T.MeshBasicMaterial({...add,map:mask}));
        const plane=new T.Mesh(own(new T.PlaneGeometry(width,depth)),mat);
        plane.rotation.order='YXZ';plane.rotation.x=-Math.PI/2;plane.rotation.y=Math.atan2(dx,dz);
        plane.position.set(x+dx*(depth/2+.16),.005,y+dz*(depth/2+.16));plane.renderOrder=1;
        // Project only onto the surface under the centre of the beam. Raised
        // mats otherwise hide the entire wash. Do not lift it over furniture.
        if(sideLight){
          const a=plane.position.x,b=plane.position.z;
          const matBelow=entries.find(o=>o.visible&&o.p.model.startsWith('tatami-')&&o.box&&
            o.box.min.x<=a&&a<=o.box.max.x&&o.box.min.z<=b&&b<=o.box.max.z&&o.top>0&&o.top<.12);
          if(matBelow)plane.position.y=matBelow.top+.003;
        }
        layer.add(plane);
        const pos=new Float32Array(28*3);
        for(let j=0;j<pos.length;j+=3){
          const t=r(),a=(r()-.5)*width*.72;
          pos[j]=dx*t*depth*.83+a*dz;pos[j+1]=.12+r()*e.top*.87*(1-t*.73);pos[j+2]=dz*t*depth*.83-a*dx;
        }
        const geo=own(new T.BufferGeometry());
        geo.setAttribute('position',new T.BufferAttribute(pos,3));
        const dust=new T.Points(geo,own(new T.PointsMaterial({...add,size:.03,map:glow||(glow=halo()),color:0xffe6b7})));
        if(ward)dust.material.color.setHex(0xdaebf1);
        dust.position.set(x,.03,y);layer.add(dust);
        beams.push({e,plane,dust,x,y,seed:r()*TAU,sideLight,paper,ward,school});
      }
    }
    // Follow actual lights, including switches, without changing their intensities.
    for(const light of [...roomG.children,...(roomG.parent?.children||[])]){
      if(!light.isPointLight||lamps.length>=8)continue;
      const associated=entries.find(e=>e.lamp===light);
      const def=light.userData.def;
      if(!associated&&!def)continue;
      const origin=light.position.clone();
      if(light.parent!==roomG)origin.sub(roomG.position);
      // In the back room, the replacement bulb uses three mutually
      // exclusive prop groups on a single fixture. Follow the live one.
      const fixture=c.themeId==='16-d-zaka'&&c.n===4&&def?.if
        ?entries.filter(e=>e.p.model==='tsuri-dento'&&Math.hypot(e.p.at[0]-origin.x,e.p.at[1]-origin.z)<.15):null;
      const practical=associated||fixture?.[0]||entries.find(e=>e.visible&&e.center&&/lamp|lantern|candle|sconce|fireplace|등불|촛대/.test(e.p.model+' '+e.p.name)&&e.center.distanceTo(origin)<1.15);
      if(!practical)continue;
      const dot=new T.Sprite(own(new T.SpriteMaterial({...add,map:glow||(glow=halo()),color:light.color})));
      dot.scale.setScalar(1.65);layer.add(dot);
      lamps.push({dot,light,practical,seed:r()*TAU,fixture});
    }
    frame(c,d,0,0);
  }
  function frame(c,d,dt,time){
    if(!live||d.roomG!==live.roomG||!c)return;
    const {lamps,beams,reduced}=live,t=reduced?0:(time||0)*.001;
    for(const [e,pane] of live.panes)pane.visible=!!(e.visible&&e.group?.visible);
    for(const [l,old,value] of live.bounce)if(l.intensity===old)l.intensity=value;
    const mood=d.room.moodBy?.[c.st?.phase]||d.room.mood,day=mood==='day';
    const view=live.windowLight;
    if(view&&view.mood!==mood){
      const cv=view.map.image,x=cv.getContext('2d');
      x.clearRect(0,0,cv.width,cv.height);
      x.save();panorama(x,cv.width,c,mood);x.restore();
      view.mood=mood;view.map.needsUpdate=true;
    }
    for(const {e,plane,dust,x,y,seed,sideLight,paper,ward,school} of beams){
      // These curtains turn both panes into dark reflectors. Their shafts
      // and motes must disappear at the same moment, including on restore.
      const blind=school&&(e.opts?.curtain||c.st?.flags?.dark);
      const on=e.visible&&!blind&&!(e.opts?.closed||e.opts?.shut||e.opts?.shutters||e.opts?.boarded);
      plane.visible=dust.visible=on;
      if(!on)continue;
      plane.material.color.setHex(day?0xffdfad:0xb7cdfc);
      plane.material.opacity=(day?.137:.056)*(.96+.04*Math.cos(seed+t*.45));
      if(sideLight){
        if(mood==='dusk')plane.material.color.setHex(0xffb87d);
        if(ward){
          plane.material.color.setHex(day||c.st?.flags?.dawn?0xcbe4ea:0x91afcc);
          plane.material.opacity*=.72;
        }
        if(school)plane.material.opacity*=.72;
        if(paper)plane.material.opacity*=.54;
        if(mood==='lamp'||mood==='night')plane.material.opacity*=.68;
      }
      dust.position.set(x+.048*Math.sin(seed+t*.38),.05+.049*Math.sin(seed+t*.52),y+.059*Math.sin(t*.45));
      dust.material.opacity=(day?.48:.23)*(.86+.14*Math.cos(seed+t*.63));
      if(sideLight)dust.material.opacity*=day?.65:.22;
    }
    for(const {light,dot,practical,seed,fixture} of lamps){
      dot.visible=light.visible&&light.intensity>.01&&
        (fixture?fixture.some(e=>e.visible&&e.opts?.lit):practical.visible);
      if(!dot.visible)continue;
      dot.position.copy(light.position);
      if(light.parent!==d.roomG)dot.position.sub(d.roomG.position);
      dot.material.opacity=clamp(light.intensity*.2,.02,.4)*(.96+.04*Math.sin(t*4+seed));
    }
  }
  return {start,frame,clear};
})();
