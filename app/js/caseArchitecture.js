// Site-specific trim, separate from the evidence, actors and their hit areas.
// World dimensions are in metres. The public install hook follows the other
// scene decorators and owns just one batched mesh at a time.
G.CaseArchitecture=G.CaseArchitecture||(()=>{
  let mesh;
  function clear(){
    if(!mesh)return;
    mesh.parent?.remove(mesh);
    mesh.geometry.dispose();
    mesh.material.dispose();
    mesh=null;
  }
  function dress(env){
    clear();
    const {rm,roomG,W,D,H}=env;
    const build=plans[parseInt(rm?.theme,10)+'.'+env.n];
    if(!build||!roomG)return;
    const parts=builder(THREE,parseInt(rm.theme,10)*100+Number(env.n));
    build(parts,W,D,H);
    mesh=parts.bake();
    if(mesh)roomG.add(mesh);
  }
  function install(){
    const base=G.Scenery192;
    if(!base||base.dress.caseArchitecture)return;
    const next=base.dress,release=base.clear;
    base.dress=function(env){next.call(this,env);dress(env)};
    base.dress.caseArchitecture=true;
    base.clear=function(){clear();release.call(this)};
  }

  // One vertex colour per corner. Coordinates along each wall increase
  // clockwise in the local (u,height,depth) frame, depth towards the room.
  function builder(T,seed){
    const positions=[],indices=[],colors=[],c=new T.Color();
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const pick=palette=>palette[(random()*palette.length)|0];
    function face(a,b,d,e,color,low=1,high=low){
      const k=positions.length/3;
      positions.push(...a,...b,...d,...e);
      indices.push(k,k+1,k+2,k,k+2,k+3);
      c.setHex(color);
      for(const m of [low,low,high,high])colors.push(c.r*m,c.g*m,c.b*m);
    }
    function bay(x,z,quarter=0){
      const dx=[1,0,-1,0][quarter],dz=[0,-1,0,1][quarter];
      const at=(u,h,t)=>[x+dx*u-dz*t,h,z+dz*u+dx*t];
      function timber(u,y,w,h,t,r,color){
        const l=at(u,y,t),p=at(u+w,y,t),q=at(u+w,y+h,t),v=at(u,y+h,t);
        face(l,p,q,v,color,.82,1);
        if(r<=.004)return;
        const a=at(u,y,t-r),b=at(u+w,y,t-r),d=at(u+w,y+h,t-r),e=at(u,y+h,t-r);
        face(a,b,p,l,color,.49);face(v,q,d,e,color,1.12);
        face(a,l,v,e,color,.69);face(p,b,d,q,color,.71);
      }
      function frame(x,y,w,h,s,t,color){
        timber(x,y,w,s,t,s,color);timber(x,y+h-s,w,s,t,s,color);
        for(const u of [x,x+w-s])timber(u,y+s,s,h-s*2,t,s,color);
      }
      // A braced rail or strip of folded cloth on the face of the wall.
      function bevel(x,y,u,v,w,t,color){
        const g=.5*w/Math.hypot(x-u,y-v),a=(v-y)*g,b=(x-u)*g;
        face(at(x+a,y+b,t),at(u+a,v+b,t),at(u-a,v-b,t),at(x-a,y-b,t),color,.73,1.2);
      }
      return {at,timber,frame,bevel};
    }
    function bake(){
      if(!indices.length)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(indices);g.computeVertexNormals();
      const o=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
      o.name='CaseArchitecture';o.raycast=()=>{};
      o.userData.noPick=o.userData.noMeasure=true;
      return o;
    }
    return {face,bay,random,pick,bake};
  }
  const TAU=Math.PI*2,oak=0x543525,walnut=0x35241d,gilt=0xb48b51,umber=0x674433;

  function well({face,bay,random,pick}){
    // The gable and the loose stone are measured at two distinct times.
    // Stay outside the playable shadow triangle and draw no new path to it.
    const v=bay(6.5,19.5,1);
    for(const x of [.087,5.74]){
      v.timber(x,.15,.17,5.72,.063,.079,0x776354);
      v.timber(x-.033,.115,.236,.617,.083,.098,0x827568);
    }
    v.timber(.042,.54,5.916,.074,.071,.083,0x6f635b);
    v.timber(.03,5.633,5.94,.133,.106,.12,0x463932);
    for(let j=0;j<13;j++)v.timber(.105+j*.471,5.768,.127,.115,.164,.17,0x5b4c3e);

    const at=(a,r,h)=>[31.35+r*Math.cos(a),h,4.49+r*Math.sin(a)];
    // Irregular footing below the granite beams. The inner wall, bucket
    // opening and rope are the original pickable, stateful prop.
    const stones=[0x726957,0x787260,0x68644e,0x554e42,0x665e4e];
    // Chamfered pavers cut to the circular sill. Each slab has a fine
    // inner wet edge, stone flakes and a few small, broken moss patches.
    const pavers=22;
    for(let i=0;i<pavers;i++){
      const a=i*TAU/pavers+.006,b=(i+1)*TAU/pavers-.005;
      const r=.892+random()*.072,h=.026+.027*random(),c=pick(stones);
      const gap=.012+random()*.027;
      const pts=[[a,.606],[a,r-.043],[a+gap,r-.012],[b-gap,r],[b,r-.044],[b,.606]];
      const top=(u,v,off=0)=>at(u,v,h*(1-.52*(v-.606)/(r-.606))+off);
      const edge=pts.map(([u,v])=>top(u,v));
      const foot=pts.map(([u,v])=>at(u,v,.004));
      face(edge[0],edge[1],edge[4],edge[5],c,.65,.78);
      face(edge[1],edge[2],edge[3],edge[4],c,.84,.78);
      for(let j=0;j<5;j++)face(foot[j],foot[j+1],edge[j+1],edge[j],c,.43,.61);
      face(top(a,.609,.001),top(a,.651,.001),top(b,.636,.001),top(b,.607,.001),0x403d2e,.71,.96);
      for(let j=0;j<19;j++){
        const u=a+.043+random()*.151,v=.627+random()*.22;
        const d=.004+random()*.014,k=pick([0x625a45,0x887b63,0x453b30,0x333025,0x394027]);
        face(top(u-d,v,.002),top(u-.001,v+d,.002),top(u+d*.89,v+.003,.002),top(u+d*.21,v-d,.002),k,.61,.93);
      }
      if(random()<.65){
        const u=a+.029,v=.654+random()*.121;
        for(let q=0;q<6;q++){
          const t=u+random()*.034,r0=v+random()*.087,d=.013+random()*.016;
          face(top(t-d,r0,.003),top(t-.007,r0+d,.004),top(t+d,r0,.004),top(t,r0-d*.65,.003),pick([0x48522c,0x384023,0x545539]),.54,.97);
        }
      }
    }
    // Weathered seams on exposed bedrock, never elevated barriers. Keep
    // the measuring stone, rope coil and descend/return area bare.
    for(const [x,z,r] of [[7.2,11.55,1.15],[2.4,6,2.27],[14.4,15.5,2.62],[22.3,12.96,2.11],[18.6,1.05,1.18],[28.8,16.1,1.9],[33.66,11.72,1.15]]){
      for(let i=0;i<11;i++){
        const u=x+r*(random()-.5),k=z+r*(random()-.5),l=.13+r*random()*.47,w=.06+random()*.23;
        const h=.013+random()*.042,c=pick(stones);
        const a=[u-l*.48,.006,k-w],b=[u+l*.5,.006,k-w*.42],d=[u+l*.24,h,k+w],e=[u-l*.5,h,k+w*.54];
        face(a,e,d,b,c,.87,1.09);
        face(e,[u-l*.5,.004,k+w*.53],[u+l*.24,.004,k+w],d,c,.59);
      }
    }
    // The distant headland belongs beyond the free walking boundary.
    let last;
    for(let j=0;j<=64;j++){
      const x=36.88+random()*1.3,z=-4+j*.52,h=.91+random()*.47+.67*Math.sin(.3*j)+.36*Math.cos(.81*j);
      const p=[[x-1.73,-.14,z],[x+.14,h*.54,z-.17],[x+.73,h,z+.13],[x+3,.1,z]];
      if(last)for(let a=0;a<3;a++)face(last[a],p[a],p[a+1],last[a+1],pick(stones),.4+a*.14,.52+a*.17);
      last=p;
    }
  }

  function yard({bay,pick,random,face},W,D){
    // Four 3.64 m timber bays were placed on 4 m centres. Close the
    // daylight between them without painting over the professor's window.
    const v=bay(0,0);
    for(const x of [.08,4,8,12,16.168]){
      const w=x===.08?.212:x>16?.426:.398;
      v.timber(x-w/2,.02,w,.585,.223,.218,0x764334);
      v.timber(x-w/2,.6,w,7.31,.115,.115,0x536f7d);
      v.timber(x-w/2,4.14,w,.125,.169,.054,0xd0ccc1);
      v.timber(x-w/2,7.88,w,.27,.489,.49,0xbfbeb5);
      v.timber(x-.041,.52,.082,7.39,.213,.103,0x475248);
      for(let i=0;i<7;i++){
        const y=.691+i*1.091;
        v.timber(x-.069,y,.138,.07,.236,.127,0x313a36);
        v.timber(x-.044,y+.013,.088,.03,.242,.007,0x9a8c6e);
      }
      v.timber(x-.084,.31,.168,.279,.292,.146,0x594939);
    }
    // Ventilated foundations and salt streaks behind the existing stone
    // drains. The eastern gate stays open and no patients are added here.
    const sides=[[bay(0,D,1),0,D],[bay(W,D,2),0,W],[bay(W,0,3),3.66,D]];
    for(const [wall,lo,hi] of sides){
      const {timber,bevel}=wall;
      for(let j=lo+.65;j<hi-.4;j+=1.82){
        const u=j+.18;
        for(let s=0;s<7;s++){
          const x=u+random()*.3-.15;
          timber(x,.32,.012+random()*.04,.1+random()*.466,.345,.001,pick([0x6d3d2d,0x6c3c25,0x684737]));
        }
      }
      for(let x=lo+1.06;x<hi-1;x+=5.46){
        timber(x-.48,.441,.96,.387,.376,.04,0x8b8170);
        timber(x-.41,.485,.82,.286,.382,.007,0x2d2826);
        for(let j=-5;j<=5;j++)timber(x-.011+j*.071,.49,.022,.277,.407,.026,0x514b40);
        timber(x-.533,.822,1.066,.054,.426,.09,0xa18f76);
      }
      // Rainwater leaders and straps on the far wall. Sits behind
      // the channel lip, away from the three trees and both sets of clues.
      for(let x=lo+1.756;x<hi-.4;x+=5.46){
        timber(x-.051,.175,.102,4.393,.443,.106,0x4b4840);
        timber(x+.013,.175,.021,4.393,.446,.003,0x746958);
        for(const y of [.297,1.51,2.63,3.89]){
          timber(x-.105,y,.21,.053,.453,.106,0x42352a);
          timber(x-.06,y+.006,.124,.039,.461,.008,0x816a50);
        }
        timber(x-.134,4.223,.268,.221,.475,.135,0x624938);
        timber(x-.161,4.43,.322,.052,.497,.144,0x9d7956);
        for(const s of [-1,1])bevel(x,4.102,x+s*.128,4.267,.048,.471,0x59483d);
      }
      // Recessed brick blind arcades, not new doors into the institution.
      for(let u=lo+2.46;u<hi-2.18;u+=5.46){
        const top=2.88;
        for(let k=0;k<18;k++){
          const a=k/18*Math.PI,b=(k+1)/18*Math.PI;
          const pt=(r,t)=>wall.at(u+1.09+Math.cos(t)*r,top+.437*Math.sin(t),.373);
          const inner=t=>wall.at(u+1.09+Math.cos(t),top+.293*Math.sin(t),.374);
          const shade=pick([0x6c382b,0x79402b,0x573125]);
          const sub=.014;
          const far=b-sub,near=a+sub;
          // Same contour with an inset at the springing line.
          face(inner(near),inner(far),pt(1.087,far),pt(1.087,near),shade);
        }
        for(const x of [u,u+2.098])timber(x,1.123,.082,1.758,.367,.027,0x643524);
        timber(u-.032,1.05,2.249,.078,.4,.064,0x877660);
      }
    }
  }

  function vestibule({bay},W,D){
    const v=bay(W,D,2);
    // The vestibule has a furnished seating end and an empty approach
    // from the staircase. Limit joinery to the far panels, clear of doors.
    for(const x of [.84,4.16]){
      v.timber(x-.469,1.53,.938,1.68,.061,.048,0x5a473b);
      v.frame(x-.445,1.556,.89,1.628,.035,.083,0x9b8059);
      v.timber(x-.369,1.651,.738,1.441,.066,.005,0x516060);
      v.timber(x-.437,2.824,.874,.088,.112,.052,walnut);
      for(const k of [-.278,.278]){
        v.timber(x+k-.023,2.719,.046,.163,.148,.074,0x705332);
        v.timber(x+k-.033,2.714,.066,.043,.182,.098,gilt);
        v.timber(x+k-.036,2.747,.072,.047,.182,.031,0x997548);
      }
      v.timber(x-.537,1.493,1.074,.086,.148,.128,walnut);
      v.timber(x-.496,1.552,.992,.018,.158,.019,gilt);
    }
    for(const side of [bay(W,0,3),bay(0,D,1)]){
      side.timber(.03,3.43,D-.06,.121,.055,.048,walnut);
      side.timber(.03,3.514,D-.06,.021,.078,.039,0xb89a66);
    }
  }
  function ballroom({bay,face},W,D,H){
    // Proscenium with a pair of shallow side curtains. Leave the stage,
    // pocket programme, chandeliers, guest floor and orchestra untouched.
    const v=bay(W,D,2);
    for(const s of [-1,1]){
      const x=W/2+s*2.55;
      const drape=(tick,y,width,delta=0)=>v.at(x+delta+(tick/20-.5)*width,y,tick%2?.118:.046);
      for(let j=0;j<20;j++){
        const a=drape(j,1.466,.484),b=drape(j+1,1.466,.484);
        const c=j%2?0x6b202e:0x571826;
        face(drape(j,.245,.726),drape(j+1,.245,.726),b,a,c,.68,.9);
        face(a,b,drape(j+1,3.7,1.382,-s*.18),drape(j,3.7,1.382,-s*.18),c,.89,1.1);
      }
      v.timber(x-.321,1.435,.642,.072,.146,.114,0xbd9653);
      const p=x+s*.954;
      v.timber(p-.15,.16,.30,3.514,.079,.08,0x714934);
      for(let k=-2;k<=2;k++)v.timber(p+k*.054-.012,.47,.024,2.922,.094,.023,0x9f794f);
      for(const y of [.181,3.456]){
        v.timber(p-.218,y,.436,.148,.139,.134,walnut);
        v.timber(p-.236,y+.134,.472,.048,.16,.155,gilt);
      }
    }
    for(const [b,l] of [[v,W],[bay(0,D,1),D],[bay(W,0,3),D]]){
      b.timber(.031,H-.52,l-.062,.204,.075,.078,walnut);
      for(const h of [H-.523,H-.343])b.timber(.045,h,l-.09,.027,.118,.053,gilt);
      for(let i=.267;i<l-.24;i+=.4){
        const y=H-.42;
        face(b.at(i-.106,y,.078),b.at(i,y-.066,.078),b.at(i+.106,y,.078),b.at(i,y+.066,.078),0x906d48,.69,1.18);
      }
    }
  }
  function tram({bay,face},W){
    // The rails already on the ground continue as contact wires above.
    // Span posts sit beyond the street edge, never in the turning circle.
    for(const side of [-1,1]){
      const x=side===1?W+1.21:-1.21;
      for(const z of [4.9,12.36]){
        const v=bay(x,z);
        v.timber(-.094,0,.188,5.784,.087,.179,0x3a3632);
        v.timber(-.156,.04,.312,.626,.153,.302,0x4b4540);
        v.timber(-.166,5.211,.332,.096,.155,.299,0x342e29);
      }
    }
    for(const z of [4.9,12.36]){
      for(let k=0;k<16;k++){
        const wire=(i,u)=>[-1.21+i*(W+2.42)/16,5.279-.386*Math.sin(i*Math.PI/16)+u,z];
        face(wire(k,0),wire(k+1,0),wire(k+1,.019),wire(k,.019),0x373430);
      }
    }
    for(const x of [6.9,9.1]){
      face([x,4.82,-9],[x,4.82,25],[x,4.844,25],[x,4.844,-9],0x332d29);
      for(const z of [4.9,12.36])bay(x,z).timber(-.033,4.81,.066,.111,.048,.079,0x47392f);
    }
    // Setts just outside the two carriage tracks, worn away at each end.
    for(const x of [5.731,10.269])for(let j=0;j<16;j++){
      const z=6.012+j*.623;
      face([x-.072,.007,z],[x-.072,.007,z+.592],[x+.072,.007,z+.592],[x+.072,.007,z],j%3?0x4f4840:0x554d43);
    }
  }

  // No invented passages, writing, numbered pieces or loose evidence.
  function library({bay,random,pick},W,D){
    const back=bay(0,0),wall=bay(W,D,2);
    // Inside the study, leave the sash and the passage ventilator clear.
    back.timber(2.61,1.05,1.08,1.857,.05,.047,0x2d1d18);
    back.frame(2.586,1.017,1.128,1.925,.058,.096,oak);
    for(let j=0;j<4;j++){
      const y=1.093+j*.439;
      back.timber(2.593,y-.036,1.114,.038,.124,.127,umber);
      let x=2.67;
      while(x<3.551){
        const w=.047+random()*.064,h=.26+random()*.131;
        const c=pick([0x733c2c,0x2f4546,0x553129,0x5f5140,0x565037]);
        back.timber(x,y,w-.005,h,.085,.032,c);
        back.timber(x+.002,y+h*.778,w-.009,.012,.087,.002,gilt);
        x+=w;
      }
    }
    back.timber(2.536,2.913,1.228,.085,.141,.141,walnut);
    // Hall upholstery already has rich wallpaper. Keep the sightline
    // along it clean and use the high picture rail for the entry rhythm.
    wall.timber(W-7.85,2.666,7.81,.122,.062,.059,walnut);
    wall.timber(W-7.85,2.681,7.81,.017,.078,.021,gilt);
    for(let i=0;i<6;i++){
      const x=W-7.764+i*1.28;
      wall.frame(x,2.862,1.196,.453,.02,.039,0x86543a);
    }
  }

  function gallery({bay},W,D,H){
    for(const side of [bay(W,0,3),bay(0,D,1)]){
      // Blind panels are confined to the flanking plaster. The exhibition
      // cases, reflected visitor and their glass all remain unobstructed.
      for(let i=0;i<4;i++){
        const x=i*D/4+.159,w=D/4-.318;
        side.frame(x,1.117,w,3.25,.049,.057,0x957452);
        side.frame(x+.103,1.218,w-.206,3.048,.018,.038,0xb8a075);
        side.timber(x-.145,.151,.102,4.39,.069,.068,0x69513d);
        for(const h of [1.015,4.425])side.timber(x-.184,h,.187,.074,.087,.086,0x897053);
      }
      for(const h of [1.003,H-.992])side.timber(0,h,D,.053,.079,.08,oak);
    }
  }
  function loft({bay},W,D){
    for(const side of [bay(0,D,1),bay(W,0,3)]){
      side.timber(.003,1.281,D-.006,.131,.077,.08,walnut);
      for(let j=0;j<7;j++){
        const p=.91+1.82*j;
        side.timber(p-.049,.023,.098,1.31,.046,.052,oak);
        side.timber(p-.058,.876,.116,.12,.068,.07,0x332319);
        for(const s of [-1,1])side.bevel(p,.948,p+s*.448,1.32,.073,.057,umber);
      }
    }
  }

  function alley({bay,face}){
    // Above the corrugated alley only. Never obscure the printed poster
    // or chalk, which must work both with and without the arrow.
    for(const v of [bay(0,3.74,1),bay(1,0,3)]){
      v.timber(0,3.16,3.74,.126,.146,.239,0x45372c);
      for(let i=0;i<8;i++)v.timber(.087+.48*i,3.009,.098,.161,.177,.214,0x48342c);
      v.timber(.05,2.91,3.64,.041,.092,.102,0x554a3c);
    }
    for(let j=0;j<2;j++)for(let i=0;i<10;i++){
      const p=(k,h)=>[-.1+.12*k,3.092-.105*Math.sin(Math.PI*k/10)+h,.61+1.756*j];
      face(p(i,0),p(i+1,0),p(i+1,.022),p(i,.022),0x29251f);
    }
  }
  function washroom({bay},W,D){
    const v=bay(W,D,2);
    const a=W-5.373;
    v.timber(a,1.946,1.655,.083,.116,.124,oak);
    for(const t of [.11,1.535]){
      v.timber(a+t,1.836,.045,.115,.051,.051,0x695237);
      v.timber(a+t,1.914,.045,.042,.144,.142,0x473724);
    }
    for(let j=0;j<3;j++){
      const x=a+.33+j*.284;
      for(let k=0;k<=j;k++)v.timber(x,2.03+.039*k,.255,.037,.123,.116,k%2?0x8b917d:0xb9aa89);
    }
    v.timber(a+1.59,.26,.043,1.555,.058,.043,0x5d6358);
    v.timber(a+1.58,1.783,.06,.046,.074,.065,0x695e40);
  }

  function lab({bay},W,D){
    const v=bay(W,0,3);
    // Early laboratory wiring, carried on paired white ceramic spools.
    for(let n=0;n<2;n++){
      const h=2.69+.099*n;
      v.timber(.11,h,D-.196,.012,.055,.012,0x463b32);
      for(let k=0;k<6;k++)v.timber(.127+k*.81,h-.027,.048,.061,.063,.062,0xbfb5a5);
    }
    v.timber(3.402,1.02,.058,1.761,.058,.057,0x69503a);
    v.timber(3.255,1.412,.346,.545,.063,.064,walnut);
    v.frame(3.282,1.44,.291,.491,.026,.082,0x866245);
    for(let j=0;j<6;j++)v.timber(3.318,1.557+j*.046,.216,.018,.086,.012,0x33241a);
    // Keep the chronoscope and clock independent against bare plaster.
    bay(0,0).timber(.02,2.96,W-.04,.115,.063,.066,0x674e39);
  }

  function study({bay},W,D){
    const v=bay(0,0);
    // Book bay trim is higher than the judge and set against the wall.
    v.timber(1.93,1.942,1.251,.319,.061,.06,0x453228);
    v.frame(1.897,1.915,1.323,.387,.036,.084,walnut);
    for(let i=0;i<9;i++){
      const x=1.957+i*.134;
      v.bevel(x,1.961,x+.109,2.253,.019,.071,0x926c48);
      v.bevel(x,2.253,x+.109,1.961,.019,.071,0x926c48);
    }
    const a=bay(W,D,2);
    a.timber(.032,2.07,2.611,.062,.038,.039,0x46352a);
    for(let k=0;k<11;k++)a.timber(.062+k*.243,2.141,.048,.311,.042,.043,0x6d4b32);
  }

  function cafe({bay,face},W){
    // A plate rail well behind the fan and glass case. No extra glasses
    // at the table and no new time cues on the wall with the clock.
    const v=bay(W,0,3);
    v.timber(4.219,1.67,2.372,.744,.029,.031,0x34251e);
    v.frame(4.194,1.64,2.422,.812,.051,.118,oak);
    v.timber(4.164,2.419,2.489,.062,.155,.158,walnut);
    v.timber(4.21,1.983,2.4,.037,.133,.121,umber);
    for(let i=0;i<9;i++){
      const x=4.38+i*.256;
      if(i%3===0){
        v.timber(x-.07,2.021,.14,.249,.086,.076,0x71513b);
        v.timber(x-.078,2.267,.156,.036,.092,.085,gilt);
      }else{
        for(let j=0;j<4;j++){
          const y=2.023+.047*j;
          face(v.at(x-.066,y,.073),v.at(x+.066,y,.073),v.at(x+.099,y+.042,.113),v.at(x-.099,y+.042,.113),0xbfc0af,.49,1.14);
        }
      }
      v.timber(x-.062,1.702,.124,.18,.065,.033,0x38524e);
      v.timber(x-.069,1.864,.138,.033,.071,.056,0xaa9469);
    }
  }
  function kitchen({bay,face},W){
    const side=bay(W,0,3);
    // A dark scullery, no light source. The utensils are part of the
    // fixed rack opposite the sink and below the ceiling.
    side.timber(.263,1.643,1.159,.071,.066,.067,oak);
    for(const [x,y,r,h,c] of [[.431,1.303,.054,.079,0x936741],[.655,1.237,.073,.079,0x655348],[.927,1.291,.097,.087,0x3c3634],[1.2,1.258,.044,.085,0x887153]]){
      side.timber(x-.012,1.617,.026,.085,.116,.106,0x49413a);
      side.timber(x-.011,y+h*.65,.022,1.644-y-h*.65,.091,.024,c);
      const at=(t,d,k)=>side.at(x+d*r*Math.cos(t),y+d*h*Math.sin(t),k);
      for(let i=0;i<12;i++){
        const a=TAU*i/12,b=TAU*(i+1)/12;
        face(at(a,1,.112),at(b,1,.112),at(b,.813,.101),at(a,.813,.101),c,.86,1.47);
        face(at(a,.813,.101),at(b,.813,.101),at(b,.01,.072),at(a,.01,.072),c,.7,.46);
      }
    }
    side.timber(.121,.095,2.944,.061,.048,.046,0x523b2d);
  }
  // Small fittings follow each building's fabric. Leave interactive shutters,
  // advertisements and notices in the room data, even when the room changes.
  function folded({face},v,u,h,w,drop,depth,color,stripe){
    const at=(a,b)=>v.at(u+a*w,h-b*drop,depth+(a%1)*.009);
    for(let i=0;i<7;i++){
      const a=i/7,b=(i+1)/7;
      const hem=x=>1-.014*Math.sin(x*11)-.038*x;
      face(at(a,hem(a)),at(b,hem(b)),at(b,0),at(a,0),color,i%2?.89:.64,i%2?1.09:.92);
      if(stripe)for(const s of [.06,.085])v.bevel(u+w*a,h-drop*(hem(a)-s),u+w*b,h-drop*(hem(b)-s),.009,depth+.012,stripe);
    }
  }
  function pigeonholes({pick,random},v,x,y,w,cols,rows,colors){
    const h=.213*rows+.04;
    v.timber(x,y,w,h,.062,.045,0x231913);
    v.frame(x,y,w,h,.024,.107,oak);
    for(let i=0;i<rows;i++){
      const a=y+.027+.213*i;
      if(i)v.timber(x+.021,a-.018,w-.042,.016,.102,.047,umber);
      for(let j=0;j<cols;j++){
        const m=(w-.048)/cols,b=x+.026+j*m;
        if(j)v.timber(b-.009,a,m*.046,.193,.102,.047,oak);
        const n=Math.floor(random()*4);
        let base=a;
        for(let k=0;k<n;k++){
          const hh=.028+.029*random();
          const left=b+.023+random()*.03;
          v.timber(left,base,m-.092,hh,.098,.033,pick(colors));
          v.timber(left+m*.38,base,.018,hh,.101,0,0x85694d);
          base+=hh+.002;
        }
      }
    }
    v.timber(x-.022,y+h,w+.044,.038,.124,.10,umber);
    v.timber(x-.022,y-.028,w+.044,.03,.123,.10,oak);
  }
  function newspaper(p,W,D){
    const v=p.bay(0,D,1),office=p.bay(W,D,2);
    // Windows and pulled blinds keep their own catches and sashes.
    v.timber(.66,2.51,3.68,.11,.113,.09,walnut);
    v.timber(.63,2.59,3.74,.047,.136,.121,oak);
    v.timber(.66,2.523,3.68,.012,.116,0,gilt);
    for(const u of [.8,3.93]){
      folded(p,v,u,2.52,.27,2.22,.079,0x435348);
      v.timber(u-.006,1.15,.282,.051,.094,.021,0xa48759);
      v.bevel(u+.15,1.15,u+.08,.98,.018,.093,gilt);
      v.bevel(u+.175,1.15,u+.208,.93,.014,.093,gilt);
    }
    pigeonholes(p,office,1.6,1.16,2.8,7,4,[0xb4a38a,0x746343,0xddcbb2,0xb19a78]);
  }
  function writingRoom(p,W,D){
    const v=p.bay(0,0);
    for(const x of [.5,2.9]){
      pigeonholes(p,v,x,1.09,1.4,4,2,[0xa89472,0xc8b999,0x86775e]);
      v.timber(x-.03,1.61,1.46,.015,.077,.02,gilt);
    }
    const end=p.bay(W,0,3);
    for(const x of [1.18,2.56])folded(p,end,x,2.56,.26,2.13,.086,0x77473a);
    end.timber(1.13,2.55,1.74,.056,.122,.099,umber);
  }
  function surgery(p){
    // Whitewashed curtain rail, pleats gathered to the sides of the couch.
    const v=p.bay(0,0);
    v.timber(.29,2.33,3.77,.034,.114,.03,0xa6916c);
    for(const x of [.32,3.45]){
      for(let i=0;i<7;i++)v.timber(x+.025+.08*i,2.27,.013,.112,.118,.026,0x82684f);
      folded(p,v,x,2.3,.555,1.98,.088,0xabc1b4,0x6b887d);
    }
    v.timber(.08,1.25,4.34,.067,.073,.028,0x524231);
    v.timber(.08,1.31,4.34,.009,.074,0,0xaf9067);
  }
  function bowKitchen(p,W,D){
    const v=p.bay(W,0,3),rear=p.bay(W,D,2);
    // Recessed sink with glazed splash guards. Leave the sash fully clear.
    for(const left of [.46,2.04]){
      v.timber(left,.79,.51,.67,.051,.034,0x706963);
      for(let i=0;i<3;i++)for(let j=0;j<4;j++){
        const x=left+.006+.168*i,y=.796+.165*j;
        v.timber(x,y,.161,.158,.054,0,p.pick([0xc7c8b8,0xb9c4bf,0xb7c2bb]));
        if(j===3){
          const a=v.at;
          p.face(a(x+.019,y+.079,.056),a(x+.081,y+.02,.056),a(x+.142,y+.079,.056),a(x+.081,y+.138,.056),0x526b72);
        }
      }
      v.timber(left-.005,1.455,.52,.031,.061,.044,0x435b5b);
    }
    for(const x of [2.085,2.142]){
      v.timber(x,.044,.024,1.93,.062,.026,0x955c3f);
      v.timber(x+.004,.05,.005,1.911,.064,0,0xc59362);
      for(const y of [.29,.91,1.74])v.timber(x-.012,y,.048,.045,.071,.051,0x544035);
    }
    rear.timber(1.995,1.54,.55,.071,.074,.051,0x65452f);
    for(const x of [2.111,2.329,2.455]){
      rear.timber(x,1.53,.022,.069,.092,.028,0x463934);
      rear.timber(x,1.524,.022,.021,.12,.043,0x88764d);
    }
    folded(p,rear,2.046,1.559,.345,.543,.119,0xc3b79d,0x54707f);
  }
  function cobbler(p,W){
    const v=p.bay(0,0);
    v.timber(.2,2.09,W-.43,.10,.071,.052,oak);
    // Tanned hides clipped to a rail, ragged along the bottom edge.
    for(const [u,w,h,c] of [[.33,.45,.81,0x73452e],[.9,.7,1,0x895838],[1.76,.35,.57,0x4a3026],[3.36,.41,.82,0x6e4630]]){
      const point=(i,y)=>v.at(u+i*w/6,y,.082+i%2*.023);
      let low=2.08-h*.78;
      for(let i=0;i<6;i++){
        const next=2.08-h*(.83+p.random()*.17);
        p.face(point(i,low),point(i+1,next),point(i+1,2.117),point(i,2.117),c,.61,.98);
        low=next;
      }
      for(const x of [u+w*.12,u+w*.82])v.timber(x,2.063,.028,.095,.118,.06,walnut);
    }
  }
  function bailey({bay},W,D){
    // The gallery wall is above the printed notices and witness box.
    for(const [v,length] of [[bay(0,0),W],[bay(W,0,3),D],[bay(0,D,1),D]]){
      v.timber(0,2.88,length,.22,.12,.112,walnut);
      v.timber(0,3.07,length,.081,.157,.14,umber);
      v.timber(0,2.92,length,.027,.126,0,gilt);
      const n=Math.floor(length/2),span=length/n;
      for(let i=0;i<n;i++){
        const x=i*span+.22;
        v.timber(x,3.16,span-.44,2.81,.042,.035,0x4e3830);
        v.frame(x+.054,3.22,span-.548,2.69,.044,.078,umber);
        for(let j=1;j<4;j++)v.timber(x+j*(span-.44)/4-.014,3.29,.028,2.55,.053,0,walnut);
      }
    }
  }
  function greenes({bay},W,D,H){
    // An uninterrupted picture rail ties the opposite wings together. Each
    // pediment sits above a real door. There are no decorative false exits.
    for(const [v,len,doors] of [
      [bay(0,D,1),D,[1.6,7.4,11.6].map(t=>D-t)],
      [bay(W,0,3),D,[1.2,4.4,8,12.2]],[bay(0,0),W,[2.8]],[bay(W,D,2),W,[]]
    ]){
      v.timber(0,H-.63,len,.12,.07,.045,0x383226);
      v.timber(0,H-.59,len,.016,.074,0,0xad8854);
      v.timber(0,H-.52,len,.051,.09,.075,0x604833);
      for(const x of doors){
        v.timber(x-.65,2.28,1.3,.144,.089,.082,walnut);
        v.timber(x-.703,2.407,1.406,.05,.127,.108,0x654433);
        v.timber(x-.66,2.334,1.32,.013,.094,0,0xbd955b);
        for(const d of [-1,1]){
          v.bevel(x+d*.68,2.463,x,2.683,.047,.074,oak);
          v.bevel(x+d*.48,2.46,x,2.615,.013,.075,gilt);
        }
        v.timber(x-.051,2.445,.102,.246,.081,.059,oak);
      }
    }
    const wall=bay(W,D,2);
    for(const x of [1.09,2.8,4.51]){
      wall.timber(x-.51,1.22,1.02,1.384,.041,.025,0x2b4642);
      wall.frame(x-.525,1.21,1.05,1.41,.053,.08,0x483930);
      wall.frame(x-.454,1.281,.908,1.268,.011,.05,0xa48555);
      for(const d of [-1,1]){
        wall.bevel(x,1.49,x+d*.263,1.915,.022,.046,0x8b7753);
        wall.bevel(x,2.34,x+d*.263,1.915,.022,.046,0x8b7753);
      }
    }
  }
  function dressing(p,W,D){
    const v=p.bay(0,D,1);
    // Built-in vanity recess. Satin folds rather than a second loose shawl.
    v.timber(.361,.62,2.079,1.92,.042,.03,0x443026);
    v.frame(.365,.63,2.071,1.91,.055,.085,umber);
    v.timber(.46,.74,1.88,1.693,.055,0,0x667675);
    for(let i=0;i<2;i++)v.bevel(.69+i*.137,1.22,1.25+i*.137,2.314,.039-i*.022,.058,0x82918e);
    for(const x of [.47,1.957])folded(p,v,x,2.437,.376,1.609,.095,0x66505a,0xa7855a);
    v.timber(.31,.79,2.181,.051,.124,.119,oak);
    v.timber(.32,2.5,2.16,.069,.133,.122,oak);
    v.timber(.32,2.526,2.16,.01,.139,0,gilt);
  }
  function stoneFront(p){
    const v=p.bay(0,12.4),stone=0x89867d;
    // Shallow pointed stone surround, entirely clear of the oak door leaf.
    for(const x of [.33,2.55,5.45,8.63,11.035]){
      v.timber(x-.021,.005,.338,.313,.101,.098,0x76736e);
      for(let j=0;j<17;j++){
        const start=.124+j*.486;
        v.timber(x,start,.296,.475,.074,.066,p.pick([0x8c887e,0x74716b,0x85827d]));
      }
      for(const y of [.31,3.98,7.78])v.timber(x-.045,y,.386,.125,.111,.091,stone);
    }
    for(const x of [4.12,7.185,9.978]){
      v.timber(x-.624,1.645,1.248,1.855,.046,.043,0x393f43);
      v.frame(x-.68,1.604,1.36,1.972,.09,.095,stone);
      for(const c of [-.193,.193])v.timber(x+c-.028,1.689,.056,1.794,.072,.038,0x706e66);
      v.timber(x-.61,2.851,1.22,.071,.079,.043,0x78736a);
      v.timber(x-.779,1.544,1.558,.132,.151,.15,0x78736b);
      v.timber(x-.78,1.676,1.56,.048,.16,.149,0xcad0d2);
      for(let j=0;j<3;j++){
        const u=x-.56+.39*j;
        for(let k=0;k<7;k++)v.bevel(u,1.755+k*.151,u+.302,1.79+k*.151,.035,.051,0x535a5b);
        v.timber(u,2.998,.307,.419,.048,0,0x67747a);
      }
    }
    for(const d of [-1,1]){
      const a=v.at;
      p.face(a(1.6,2.93,.069),a(1.6+1.217*d,2.93,.069),a(1.6+.012*d,3.804,.069),a(1.6,3.804,.069),0x565959,.67,1.19);
      v.bevel(1.6+1.248*d,2.929,1.6,3.838,.148,.119,stone);
      v.bevel(1.6+1.265*d,2.987,1.6,3.909,.054,.124,0xdee3e5);
    }
    v.timber(.319,2.824,2.562,.136,.128,.121,0x777571);
    v.timber(.309,2.942,2.582,.047,.133,.11,0xaaa79b);
    v.timber(.008,4.06,11.39,.116,.086,.079,stone);
    v.timber(.008,4.176,11.39,.038,.092,.085,0xd1d7d8);
  }
  function workshopRun(v,x,y,w,ceramic){
    for(const j of [0,1]){
      const h=y+j*.062;
      v.timber(x,h,w,.017,.059,.017,0x423933);
      for(let u=x+.139;u<x+w;u+=.608){
        v.timber(u,h-.019,.032,.053,.048,.047,ceramic);
        v.timber(u-.005,h-.008,.042,.031,.066,.018,0x9a8561);
      }
    }
  }
  function marineLab(p,W,D){
    const v=p.bay(W,D,2),a=v.at,left=W/2-.901,right=W/2+.901;
    // Fixed matte behind both sliding panes. This is dense sea fog at night.
    // No tower, flash or timing marks: the watch owns the observation.
    // The colour of the glass varies with the angle of view. A faint,
    // nonperiodic bank of mist softens the edge of the water.
    const cols=32;
    for(let j=0;j<cols;j++){
      const x=left+(right-left)*j/cols,x1=left+(right-left)*(j+1)/cols;
      const mist=k=>1.406+.029*Math.sin(k*.41)+.015*Math.cos(.74*k);
      const band=(lo,hi,c,l,h)=>p.face(a(x,lo(j),.013),a(x1,lo(j+1),.013),a(x1,hi(j+1),.013),a(x,hi(j),.013),c,l,h);
      band(()=>.849,()=>1.298,0x345272,.16,.66);
      band(()=>1.298,mist,0x345272,.66,1.29);
      band(mist,()=>1.607,0x345272,1.29,.74);
      band(()=>1.607,()=>2.051,0x345272,.74,.15);
    }
    for(let i=0;i<69;i++){
      const x=left+.01+p.random()*1.61,y=.864+p.random()*.41;
      v.bevel(x,y,x+.019+p.random()*.157,y+.003,p.random()*.006+.002,.017,p.pick([0x3a5670,0x41576e,0x1c2938]));
    }
    const rack=p.bay(0,D,1);
    rack.timber(.575,1.422,2.449,.051,.144,.141,0x513724);
    rack.timber(.574,1.438,2.45,.008,.146,0,0xb09568);
    for(const x of [.705,1.789,2.841])rack.timber(x,1.278,.04,.143,.085,.074,0x695437);
    // A row of amber specimen jars on a rail above the secondary bench.
    for(const x of [.779,.912,1.048,1.342,1.479,1.656,2.23,2.359,2.49,2.735]){
      const color=p.pick([0x514228,0x643a18,0x445852]);
      const h=.144+.09*p.random();
      rack.timber(x,1.473,.096,h,.119,.089,color);
      rack.timber(x+.013,1.474+h,.071,.027,.109,.067,0x372d26);
      rack.timber(x+.017,1.495,.01,h-.043,.121,0,0x9d8c67);
      rack.timber(x,1.519,.096,.057,.122,0,0xbeaf8d);
    }
    const back=p.bay(0,0);
    workshopRun(back,.01,2.184,W-.02,0x9d9486);
    for(const x of [1.02,4.26])back.timber(x,.149,.032,2.034,.052,.042,0x6b5941);
  }
  function supply(p,W,D){
    for(const [v,width] of [[p.bay(W,D,2),W],[p.bay(W,0,3),D]]){
      v.timber(.015,.18,width-.028,.126,.069,.057,walnut);
      v.timber(.015,2.175,width-.028,.123,.069,.057,oak);
      for(const x of [.125,width/2-.057,width-.206])v.timber(x,.305,.114,1.87,.069,.053,oak);
      for(const x of [.244,width/2+.062]){
        const right=x+width/2-.284;
        v.bevel(x,.323,right,2.155,.114,.055,0x463421);
        v.bevel(x,.326,right,2.158,.090,.057,0x553b25);
        v.bevel(x,.373,right-.043,2.159,.006,.059,0x89613c);
        for(const t of [.05,.95])v.timber(x+(right-x)*t-.014,.312+1.832*t,.027,.027,.064,.012,0x281e15);
        for(let k=0;k<12;k++){
          const u=x+.121+(width/2-.526)*k/11;
          v.timber(u,1.865,.065,.201,.051,0,0x282622);
          v.timber(u,1.956,.066,.014,.052,0,0x785238);
        }
      }
    }
  }
  function wireless({bay},W,D){
    const v=bay(W,0,3);
    workshopRun(v,.046,2.114,D-.092,0xf3e4c3);
    for(const x of [.88,2.639]){
      v.timber(x,1.576,.019,.538,.053,.02,0x38352d);
      v.timber(x-.083,1.525,.19,.317,.076,.066,0x70513a);
      v.frame(x-.066,1.547,.156,.268,.014,.09,0x302e2e);
      for(let i=0;i<5;i++)v.timber(x-.036,1.601+i*.038,.101,.011,.087,0,0x262421);
    }
  }
  function carriage(p,W,D){
    // Third class. A light valise rests between the actual brass supports
    // of a luggage net. Keep the old man's entire compartment empty above.
    for(const [v,x,len,c] of [
      [p.bay(0,0),1.852,.622,0x87532b],[p.bay(0,0),4.743,.694,0x5b3d28],
      [p.bay(W,D,2),.416,.73,0x74674a],[p.bay(W,D,2),6.214,.633,0x4c564a]
    ]){
      const y=1.853;
      v.timber(x,y,len,.177,.389,.226,c);
      v.timber(x,y+.118,len,.009,.391,0,walnut);
      for(const a of [x+.09,x+len-.123]){
        v.timber(a,y,.033,.18,.395,.007,walnut);
        v.timber(a,y+.174,.033,.01,.395,.227,walnut);
        v.timber(a-.004,y+.082,.041,.029,.397,0,gilt);
      }
      v.timber(x+len/2-.053,y+.085,.106,.023,.411,.022,0x432815);
    }
    for(const v of [p.bay(W,0,3),p.bay(0,D,1)]){
      v.timber(.129,1.128,2.642,.063,.062,.05,oak);
      for(const x of [.189,1.999]){
        v.timber(x,1.405,.712,.365,.037,.029,walnut);
        v.frame(x,1.405,.712,.365,.035,.064,umber);
        for(let i=0;i<8;i++)v.timber(x+.047,1.453+i*.033,.616,.018,.058,0,0x74513a);
      }
      for(const x of [1,1.862])v.timber(x,.061,.043,1.948,.077,.068,oak);
      v.timber(.916,2,.989,.03,.065,.059,0x83583c);
    }
  }
  function constable(p,W,D){
    const v=p.bay(W,0,3);
    pigeonholes(p,v,.49,.958,1.727,5,5,[0x797464,0x918567,0x65513d,0xbca783]);
    const wall=p.bay(0,0);
    wall.timber(0,2.147,W,.103,.076,.071,0x684832);
    wall.timber(0,2.161,W,.013,.079,0,0xa78153);
  }
  function concourse({bay},W,D){
    for(const [v,w] of [[bay(W,0,3),D],[bay(0,0),W],[bay(0,D,1),D]]){
      v.timber(0,2.542,w,.135,.085,.081,oak);
      v.timber(0,2.656,w,.048,.124,.11,umber);
      for(let x=.206;x+1.159<w;x+=1.4){
        v.timber(x,2.795,1.159,.51,.042,.04,0x505959);
        v.frame(x,2.795,1.159,.51,.033,.064,0x503527);
        for(let i=1;i<4;i++)v.timber(x+.284*i,2.815,.017,.465,.058,.016,0x82664e);
        v.timber(x+.032,3.087,1.09,.022,.061,.018,0x6f5841);
      }
      for(const u of [.256,w-.388]){
        v.timber(u,.034,.134,2.509,.088,.075,oak);
        v.timber(u-.044,2.416,.219,.127,.109,.084,umber);
      }
    }
  }
  function electricalWorks(p,W,D){
    const end=p.bay(0,0),side=p.bay(W,0,3);
    workshopRun(end,.013,2.412,W-.026,0xded8bf);
    workshopRun(side,.012,2.412,D-.024,0xded8bf);
    pigeonholes(p,end,1.011,1.355,1.987,6,3,[0xc4ad7f,0xb0a893,0x7a674a,0x726756]);
    for(const x of [3.919,3.991]){
      end.timber(x,.244,.024,2.17,.059,.028,0x544b40);
      for(let j=0;j<5;j++)end.timber(x-.013,.34+j*.473,.05,.052,.072,.063,0xa18562);
    }
    side.timber(.57,1.473,1.512,.423,.042,.032,0x464743);
    side.frame(.57,1.473,1.512,.423,.036,.072,0x584435);
    for(let j=0;j<15;j++){
      const u=.641+j*.094;
      side.timber(u,1.515,.042,.333,.061,.024,0x2e2b26);
      for(const y of [1.544,1.792])side.timber(u-.01,y,.062,.041,.079,.051,0xac9d81);
    }
    // Factory brick courses under the original saw-tooth roofs.
    for(const center of [1.3,3.2]){
      const v=p.bay(W,D,2);
      v.timber(center-.45,.854,.9,.376,.009,0,0x685f56);
      v.timber(center-.45,1.224,.9,.022,.011,0,0x48403c);
      for(let j=0;j<7;j++){
        const x=center-.413+j*.119;
        v.timber(x,.929,.089,.205,.011,0,p.pick([0x424648,0x504c44,0x948365]));
        for(let i=1;i<3;i++)v.timber(x,.929+.068*i,.089,.007,.013,0,0x675e54);
        v.timber(x+.039,.929,.009,.206,.013,0,0x675e54);
      }
    }
  }
  function geta(p,W,D){
    const west=p.bay(0,D,1);
    west.timber(1.245,1.242,3.678,.071,.122,.111,0x694637);
    west.timber(1.245,1.961,3.678,.065,.122,.111,0x573724);
    for(const u of [1.29,2.478,3.664,4.831])west.timber(u,1.313,.06,.648,.075,.065,0x5a402b);
    // Strata of unfinished paulownia stock, paired by the joiner.
    for(let j=0;j<9;j++){
      const x=1.414+Math.floor(j/3)*1.188+(j%3)*.341;
      const n=2+Math.floor(p.random()*5);
      for(let i=0;i<n;i++){
        const y=1.314+i*.059,u=x+p.random()*.038;
        west.timber(u,y,.276,.055,.109,.092,p.pick([0xd5ac75,0xb49065,0x996e45]));
        west.timber(u+.016,y+.014,.243,.005,.111,0,0x976f47);
      }
    }
  }
  function tobacconist(p,W,D){
    const v=p.bay(0,D,1);
    v.timber(.231,1.75,2.27,.064,.062,.058,walnut);
    for(let j=0;j<8;j++){
      const x=.274+j*.269;
      folded(p,v,x,1.768,.263,.451+p.random()*.034,.078,0x4b5557,0xaf9d77);
    }
    for(const x of [.241,2.411])v.timber(x,0,.085,2.5,.074,.063,0x473121);
    const rear=p.bay(0,0);
    rear.timber(1.293,1.575,1.278,.051,.138,.128,oak);
    for(let i=0;i<5;i++){
      const x=1.397+i*.213;
      for(let j=0;j<1+Math.floor(i%3);j++){
        rear.timber(x,1.628+j*.075,.182,.07,.125,.103,0x8f7857);
        rear.timber(x+.076,1.628+j*.075,.011,.07,.127,0,walnut);
      }
    }
  }
  // Below the sea, the pump and the cage share the same cast-iron feed.
  // The rail line and its points remain clear along the whole floor.
  function mainPipe(v,x,y,w){
    v.timber(x,y,w,.123,.108,.092,0x413e36);
    v.timber(x,y+.033,w,.072,.127,.019,0x594d3d);
    v.timber(x,y+.088,w,.006,.13,0,0xa78058);
    for(let b=x+.145;b<x+w-.101;b+=1.76){
      v.timber(b,y-.027,.081,.177,.147,.134,0x282728);
      v.timber(b+.013,y-.026,.015,.175,.151,0,0x7b6444);
      for(const d of [.002,.104])v.timber(b+.036,y+d,.019,.019,.154,.01,0x896d4c);
    }
  }
  function pitGate(p,W,D){
    const h=p.bay(W,D,2);
    // The wagons disappear into a coal-dark recess at the end of the track.
    h.timber(1.11,.008,4.344,3.202,.037,.026,0x19191b);
    for(let i=0;i<11;i++)h.timber(1.16+i*.385,.017,.362,3.133,.05,0,p.pick([0x2c2624,0x302723,0x352e29]));
    for(const x of [1.065,3.116,5.263]){
      h.timber(x,0,.238,3.151,.135,.132,0x423125);
      h.timber(x+.027,.01,.017,3.133,.138,0,0x755440);
      for(const y of [.296,2.749])h.timber(x-.018,y,.274,.103,.153,.15,0x383537);
    }
    h.timber(.95,3.132,4.685,.237,.152,.148,0x433326);
    for(const v of [p.bay(W,0,3),p.bay(0,D,1)]){
      mainPipe(v,.027,3.024,D-.054);
      for(let i=0;i<6;i++){
        const x=.265+i*2.781;
        v.bevel(x,4.56,x+.94,3.19,.029,.055,0x181920);
        v.bevel(x+.94,3.19,x+1.512,3.19,.03,.053,0x181920);
      }
    }
  }
  function drinkingPlace(p,W,D){
    const v=p.bay(0,D,1);
    // Salt and damp below a riveted ventilation panel. No tracks near the lamp.
    for(const x of [.408,1.891,3.885,4.786]){
      v.timber(x,.005,.094,2.166,.076,.073,0x44352c);
      for(const y of [.233,1.622])v.timber(x-.009,y,.112,.142,.093,.082,0x262326);
    }
    v.timber(.267,1.964,4.556,.156,.112,.108,0x513d2e);
    v.timber(2.27,1.305,1.482,.45,.066,.035,0x212122);
    v.frame(2.254,1.288,1.514,.483,.032,.083,0x58483c);
    for(let j=0;j<7;j++)v.timber(2.302,1.353+j*.05,1.402,.023,.082,.028,0x534b3f);
    for(let i=0;i<46;i++){
      const x=.327+p.random()*4.35;
      v.timber(x,.064,p.random()*.038+.009,.05+p.random()*.434,.04,0,p.pick([0x363638,0x3f3830,0x372b25]));
    }
  }
  function pumpHall(p,W,D){
    const v=p.bay(0,0);
    for(const y of [3.34,3.564])mainPipe(v,.072,y,W-.15);
    for(const x of [2.55,3.31,6.495]){
      v.timber(x,.16,.135,3.232,.119,.117,0x48403a);
      v.timber(x+.028,.163,.024,3.227,.123,0,0x796852);
      for(const y of [.232,1.864,3.215])v.timber(x-.032,y,.199,.093,.147,.142,0x252427);
    }
    const h=p.bay(W,D,2);
    mainPipe(h,.034,2.256,W-.062);
    for(const x of [1.32,3.59,5.86,8.13,10.4,12.67]){
      h.timber(x,.036,.042,2.223,.046,.033,0x272726);
      h.timber(x-.2,2.094,.442,.051,.114,.092,0x44382b);
    }
  }
  function accountOffice(p,W,D){
    // The typists face the row of windows; old day books stay on the return
    // wall, out of the gap between the sales ledger and the letter.
    const v=p.bay(0,D,1);
    v.timber(.514,.032,3.612,.399,.132,.106,0x443125);
    for(let i=0;i<4;i++)v.frame(.565+i*.892,.094,.832,.244,.022,.155,0x63432c);
    v.timber(.53,.428,3.576,1.591,.066,.043,0x3e302b);
    v.frame(.514,.414,3.612,1.62,.057,.138,0x60402c);
    for(let i=0;i<4;i++){
      const y=.462+i*.379;
      v.timber(.554,y,3.517,.039,.133,.088,umber);
      for(let j=0;j<23;j++){
        if(p.random()<.12)continue;
        const x=.64+j*.147,h=.257+p.random()*.071;
        v.timber(x,y+.04,.121,h,.113,.044,p.pick([0x685542,0x44322c,0x52473c,0x776451,0x4e5852]));
        v.timber(x+.021,y+.103,.08,.061,.116,0,0xa79978);
        v.timber(x,y+.061,.121,.009,.116,0,0x947e58);
      }
    }
    v.timber(.478,2.024,3.68,.071,.15,.116,oak);
    const rear=p.bay(W,D,2);
    pigeonholes(p,rear,4.57,1.158,2.641,6,3,[0xbaa583,0xc8b693,0x826f56]);
    for(let i=0;i<3;i++)p.bay(0,0).timber(.802+2.5*i,2.443,1.396,.079,.127,.123,0x644530);
  }
  function bathingBeach(p,W,D){
    // The striped screens are set back beyond the dry edge of the beach.
    // The sand, the blade, the swimmers and the exact burial pit stay clear.
    const v=p.bay(W,D+1.174,2),a=v.at;
    // Wooden decking on the landward side. Return both woven sides of
    // each shelter so the screens keep their depth from an oblique angle.
    for(let k=0;k<12;k++)v.timber(4.064+k*.754,.009,.743,.098,.673,1.462,p.pick([0x634e3b,0x705740,0x7b664f]));
    for(let i=0;i<4;i++){
      const x=4.2+i*2.24,c=[0x52697a,0x87604a,0x637a71,0x506476][i];
      for(const u of [x,x+1.993])v.timber(u,.002,.067,2.122,.094,.089,0x756148);
      for(let j=0;j<10;j++){
        const u=x+.057+j*.195,tint=j%2?0xc9b686:c,b=1.869;
        p.face(a(u,.121,.041),a(u+.195,.124,.041),a(u+.195,b,.041),a(u,b,.041),tint,.53,.85);
        p.face(a(u,b,.041),a(u+.195,b,.041),a(u+.195,2.192,-.66),a(u,2.192,-.66),tint,.96,.96);
        v.timber(u,1.742,.194,.125,.103,.022,tint);
      }
      for(const u of [x+.035,x+1.963])p.face(a(u,1.877,.043),a(u,2.192,-.666),a(u,.105,-.666),a(u,.105,.043),c);
    }
    // A low wooden groyne offshore; broken heights and a dark wet band.
    // It neither enters the sand nor points to the buried weapon.
    const sea=p.bay(0,-2.476);
    for(let j=0;j<12;j++){
      const u=12.973+j*.328,h=.17+p.random()*.267;
      sea.timber(u,.005,.236,h,.126,.222,0x554737);
      sea.timber(u,.005,.236,.092,.129,.206,0x343832);
      sea.timber(u-.006,h-.016,.248,.031,.134,.244,0x8f826a);
      if(j<11)sea.timber(u+.227,.039,.113,.083,.035,.051,0x5b5549);
    }
  }
  function promontory(p,W,D){
    // A distant broken ridge at the landward end. The shrine, four
    // timed rocks and sun-shadow measurements get no extra silhouettes.
    const v=p.bay(-1.65,D,1),a=v.at;
    let top=1.036,cut=.125,split=.23;
    for(let i=0;i<26;i++){
      const x=.15+i*.564,x1=x+.564,next=.699+.44*Math.sin(i*.37)+p.random()*.41;
      const depth=p.random()*.9,k=.224+.22*p.random();
      const ledge=(u,h,t,s)=>[
        a(u,.001,t+.073),a(u,h*s,t+.046),a(u,h*(s+.066),t-.097),a(u,h*.672,t-.344),
        a(u,h*.706,t-.502),a(u,h,t-.607),a(u,h+.118,t-1.452)
      ];
      const l=ledge(x,top,cut,split),r=ledge(x1,next,depth,k);
      for(const [j,c] of [[0,0x5d594e],[1,0x948d78],[2,0x6e695b],[3,0x9e977e],[4,0x676654],[5,0x6a714d]]){
        const grad=.71+p.random()*.24;
        p.face(l[j],r[j],r[j+1],l[j+1],c,grad*.87,grad);
      }
      top=next;cut=depth;split=k;
    }
    // Low, wind-bent marram along the distant shoreline.
    const far=p.bay(0,-.823);
    for(const u of [1.2,1.82,2.4,4.02,4.68,7.1,20.1,22.9,23.47,24.34,25.3,25.82]){
      for(let j=0;j<12;j++){
        const x=u+p.random()*.58,h=.113+p.random()*.25;
        far.bevel(x,.002,x+.105+p.random()*.242,h,.021,.011+j*.014,p.pick([0x5a6443,0x8d845b,0x666e4a]));
      }
    }
  }
  function villa(p,W,D){
    // Continue the stained-glass colours in a shallow rail above the service
    // door. The actual garden door, glass partitions and stair remain operable.
    const v=p.bay(0,0);
    v.timber(4.642,2.62,3.113,.109,.085,.073,walnut);
    v.timber(4.641,2.651,3.117,.016,.091,0,gilt);
    for(const u of [4.754,5.182,6.997,7.398]){
      v.timber(u,.102,.183,2.529,.063,.058,0x634531);
      v.timber(u+.024,.254,.137,2.207,.066,0,0x835e3e);
      v.timber(u-.025,2.44,.233,.177,.09,.077,0x5a391f);
      const pt=v.at;
      p.face(pt(u+.015,2.527,.094),pt(u+.09,2.453,.094),pt(u+.165,2.527,.094),pt(u+.09,2.608,.094),0x68877d);
      v.timber(u-.036,.069,.255,.138,.085,.073,oak);
    }
    // Smoke-coloured damask on the inner wall facing the supper table.
    const side=p.bay(0,D,1);
    for(const u of [.428,1.536,2.644]){
      side.timber(u,1.188,.725,1.303,.04,.036,0x414c47);
      side.frame(u,1.188,.725,1.303,.034,.073,oak);
      side.frame(u+.075,1.263,.575,1.153,.01,.054,0xad915a);
      for(const d of [-1,1]){
        side.bevel(u+.361,1.38,u+.361+d*.196,1.878,.012,.056,0xb59e75);
        side.bevel(u+.361,2.302,u+.361+d*.196,1.878,.012,.056,0xb59e75);
      }
    }
  }
  function servants(p,W,D){
    // The letter and the back of the chair are both evidence.
    const rack=p.bay(0,D,1);
    rack.timber(.383,1.774,2.315,.083,.129,.119,umber);
    for(const x of [.487,.856,1.225,1.594,1.963,2.332]){
      rack.timber(x,1.79,.059,.039,.157,.068,0x5a4430);
    }
    for(const [x,w,h,c] of [[.456,.354,.696,0xbeb7a8],[.841,.36,.63,0x92929b],[1.909,.532,.823,0xc1b7a0]])folded(p,rack,x,1.802,w,h,.149,c,0x676d73);
    // Leave the metal bedstead exposed and keep the folded linen on its rail.
  }
  function prefecture(p,W,D){
    const v=p.bay(0,0);
    // Filing bays flank the office desk, not the window used for transmitted light.
    pigeonholes(p,v,.491,1.381,2.432,6,4,[0xad9671,0x7b6951,0x877356,0xbba586]);
    pigeonholes(p,v,3.01,1.381,1.635,4,4,[0xbea783,0x94795a,0x847868]);
    const s=p.bay(W,D,2);
    s.timber(.072,2.788,W-.144,.139,.093,.085,0x6c4932);
    s.timber(.072,2.832,W-.144,.014,.095,0,gilt);
    for(const x of [3.17,4.26,5.35]){
      s.timber(x,1.37,.853,1.094,.058,.043,0x484c40);
      s.frame(x,1.37,.853,1.094,.05,.082,0x765036);
      s.frame(x+.08,1.45,.693,.934,.013,.064,0x97805a);
    }
  }
  // Leaded, pointed lancets. These are decorative recesses, with no crests,
  // numbers, lights or shapes copied from the family seal and its puzzle.
  function lancet(p,v,x,y,w,h,depth,stone,inside){
    const a=v.at,half=w*.5,rise=w*.726,shoulder=y+h-rise;
    v.timber(x-half,y,w,h-rise,depth,.033,inside);
    for(const sign of [-1,1]){
      let prev=x+sign*half,b=shoulder;
      v.timber(prev-.041,y,.082,h-rise,depth+.046,.085,stone);
      for(let i=1;i<=7;i++){
        const t=i/7,pt=x+sign*half*(1-t*t),top=shoulder+rise*(1.356*t-.356*t*t);
        p.face(a(x,b,depth),a(prev,b,depth),a(pt,top,depth),a(x,top,depth),inside,.8,.8);
        v.bevel(prev,b,pt,top,.082,depth+.05,stone);
        v.bevel(prev-sign*.063,b-.032,pt-sign*.047,top-.046,.014,depth+.009,0x332e28);
        prev=pt;b=top;
      }
    }
    v.timber(x-.037,y,.074,h-.054,depth+.028,.055,stone);
    v.timber(x-half-.11,y-.085,w+.22,.096,depth+.079,depth+.071,stone);
  }
  function castle(p){
    const facade=p.bay(0,2.4);
    // The side bays were black above the shutters. Continue the stone
    // courses there; the rose glass and the entrance crest remain original.
    for(const x of [1.591,4,14.41,16.61])lancet(p,facade,x,5.224,1.198,2.878,.103,0x817665,0x303a3d);
    for(const [x,w] of [[.053,6.244],[11.653,6.294]]){
      for(const y of [4.138,8.434]){
        facade.timber(x,y,w,.159,.136,.123,0x776957);
        facade.timber(x,y+.138,w,.052,.166,.151,0xaa9779);
      }
    }
    const v=p.bay(6.4,3.8);
    // Ribbed masonry on the blank panels under the wheel window.
    for(const x of [.96,2.6,4.24]){
      lancet(p,v,x,.941,.826,2.477,.174,0x967e67,0x504943);
      for(let j=0;j<8;j++)v.timber(x-.366,1.069+j*.187,.732,.021,.186,.01,0x685d51);
    }
  }
  function belfry(p,W,D){
    const v=p.bay(W,D,2);
    // Keep the clavier, the dagger and the circular high windows uncovered.
    for(const x of [.61,1.63,2.54,5.46,6.37,7.39]){
      v.timber(x-.111,.19,.222,3.004,.09,.072,0x523220);
      for(let j=-1;j<=1;j++)v.timber(x+j*.055-.014,.437,.028,2.56,.107,.033,0x775337);
      for(const y of [.18,3])v.timber(x-.179,y,.358,.215,.134,.13,0x433127);
    }
    for(const x of [.201,5.071]){
      v.timber(x,3.19,2.728,.153,.13,.108,oak);
      v.timber(x,.242,2.728,.057,.122,.119,0x6f513c);
      for(let i=0;i<24;i++)v.timber(x+.048+i*.112,.317,.017,2.871,.063,.03,0x715440);
    }
  }
  function nave(p,W,D){
    // Opposite the stage. No extra shafts of light on the white garments.
    const v=p.bay(W,D,2),east=p.bay(W,0,3);
    for(const x of [1.66,4.198,6.738,9.27,11.812,14.35])lancet(p,v,x,2.281,1.563,4.931,.054,0x865f4c,0x534044);
    for(const x of [6.671,9.396,12.121])lancet(p,east,x,2.281,1.563,4.931,.054,0x865f4c,0x534044);
    for(const [wall,x,len] of [[v,.04,W-.08],[east,5.18,D-5.21]]){
      wall.timber(x,2.035,len,.143,.083,.08,walnut);
      wall.timber(x,2.109,len,.02,.085,0,0xa88b52);
    }
  }
  function reception(p,W,D,H){
    ballroom(p,W,D,H);
    // Brass palms on the panel at either side of the curtain, with the
    // guest list and the printed music left in their existing light.
    const v=p.bay(W,D,2),front=p.bay(0,0);
    for(const x of [1.42,W-1.42]){
      const centre=x,base=2.141;
      for(let j=-4;j<=4;j++){
        const a=j*.228,len=.49-.031*Math.abs(j),u=centre+Math.sin(a)*len,y=base+Math.cos(a)*len;
        v.bevel(centre,base,u,y,.018,.099,0xb88946);
        v.bevel(u,y,u+Math.sin(a)*.189,y+Math.cos(a)*.189,.074,.098,0x916739);
      }
      v.timber(x-.173,base-.117,.346,.106,.115,.109,0x65462b);
      v.timber(x-.118,base-.027,.236,.036,.107,.08,gilt);
    }
    for(const u of [1.83,4.029,4.557,6.999]){
      folded(p,front,u,3.061,.235,2.746,.102,0x612937,0x9c7446);
      front.timber(u-.024,1.443,.283,.056,.125,.045,gilt);
    }
    front.timber(1.741,3.041,5.495,.122,.16,.148,oak);
    front.timber(1.749,3.099,5.481,.012,.162,0,gilt);
  }
  function auditorium(p,W,D){
    // An open pleated stage travelling curtain frames the wedding dais.
    const v=p.bay(0,0);
    for(const x of [.467,11.845]){
      const edge=x<1?1:-1;
      for(let k=0;k<8;k++){
        const u=x+.674*k;
        folded(p,v,u,4.751,.678,4.51-.024*Math.cos(k*.63),.092,0x69343a,0x9c7d4e);
        v.timber(u,4.618,.679,.14,.138,.092,0x59202c);
      }
      const x1=edge===1?x+5.415:x-.151;
      v.timber(x1,.128,.144,4.832,.122,.108,0x493626);
      v.timber(x1-.061,4.458,.266,.204,.149,.126,0x92714c);
    }
    v.timber(.178,4.742,W-.356,.206,.181,.17,walnut);
    v.timber(.158,4.886,W-.316,.085,.221,.209,0x946940);
    v.timber(.187,4.779,W-.374,.017,.186,0,gilt);
  }
  function villageInn(p){
    const wall=p.bay(0,0);
    wall.timber(.173,1.478,3.273,.067,.125,.118,0x523928);
    for(const x of [.382,1.688,3.194])wall.timber(x,.861,.068,.633,.077,.056,0x64422f);
    // Stacks of plain bowls on the high back shelf.
    for(const u of [1.819,2.066,2.311,2.858]){
      const n=2+Math.floor(p.random()*4);
      for(let k=0;k<n;k++){
        const h=1.548+k*.054,a=wall.at;
        p.face(a(u+.022,h,.109),a(u+.168,h,.109),a(u+.194,h+.052,.117),a(u-.005,h+.052,.117),0xa19b85,.51,1.01);
        wall.timber(u-.005,h+.046,.199,.009,.122,.116,0xbdb39e);
      }
    }
    wall.timber(.155,.056,3.289,.131,.059,.047,0x513426);
    folded(p,wall,1.276,1.486,.344,.509,.132,0x888775,0x514f46);
  }
  // The rails are outside the walkable rectangle. The stop timetable, road,
  // stone monument and luggage stay clear from both directions.
  function ruralRail(p,v,start,n){
    for(let i=0;i<=n;i++){
      const x=start+1.597*i,h=.893+p.random()*.084;
      v.timber(x,.002,.097,h,.122,.096,p.pick([0x644e36,0x635240,0x584836]));
      v.timber(x-.003,h-.033,.103,.035,.127,.105,0x524133);
      for(const y of [.248,.642]){
        if(i<n)v.bevel(x+.031,y,x+1.663,y+.014,.091,.089,0x796246);
        v.timber(x+.037,y,.021,.021,.127,.014,0x302c23);
      }
      if(i<n)for(let j=0;j<7;j++){
        const u=x+.125+p.random()*1.402;
        v.bevel(u,.006,u+.071,.13+p.random()*.189,.029,.18+j*.018,p.pick([0x626c43,0x666d4d,0x7c8052]));
      }
    }
  }
  function busShelter(p,W,D){
    ruralRail(p,p.bay(0,-.476),5.672,6);
    ruralRail(p,p.bay(W,D+.412,2),.23,4);
    // Tuck a second fence line behind the waiting shed, without crossing
    // the torii approach or suggesting a new route through the scene.
    ruralRail(p,p.bay(W+.517,0,3),1.114,5);
  }
  function ruralRoad(p,W,D){
    ruralRail(p,p.bay(-.491,D,1),.532,7);
    ruralRail(p,p.bay(0,-.521),1.21,5);
    // Low timber curb behind the roadside grass.
    const v=p.bay(W+.604,0,3);
    for(let i=0;i<6;i++){
      const x=4.192+i*1.821;
      v.timber(x,.007,.113,.602,.107,.094,0x635746);
      for(const y of [.109,.29,.466])v.timber(x,y,1.815,.139,.081,.065,0x706250);
    }
  }
  function lodging(p,W,D){
    // A shallow ventilating ranma on the long wall facing the inner rooms.
    const v=p.bay(0,0);
    for(let i=0;i<6;i++){
      const x=.051+i*1.82;
      v.timber(x,2.093,1.709,.476,.033,.026,0x34302b);
      v.frame(x,2.093,1.709,.476,.042,.078,0x6a4930);
      for(let j=0;j<15;j++)v.timber(x+.103+j*.106,2.136,.021,.387,.053,.034,0x87603d);
      v.timber(x+.031,2.32,1.643,.027,.064,.035,0x916c45);
      v.timber(x-.018,.047,.068,2.548,.089,.082,0x5a422f);
    }
    v.timber(.007,2.556,W-.014,.102,.097,.094,0x513421);
    v.timber(.007,.127,W-.014,.086,.065,.058,0x5d412d);
  }
  function isolation(p,W,D,H,mirror=false){
    // One room appears both at dawn and after dark. Keep the same joints
    // and finish on both visits. Never cover the actual knocking panel.
    const side=mirror?p.bay(W,0,3):p.bay(0,D,1);
    const x=mirror ? .208 : 1.864;
    const wall=p.bay(0,0);
    for(const v of [side,wall]){
      const u=v===wall ? .187 : x;
      v.timber(u,3.134,1.563,.098,.187,.037,0x3a494e);
      v.timber(u,3.163,1.563,.021,.194,0,0x6e7871);
      for(let j=0;j<5;j++)v.timber(u+.131+j*.32,3.108,.047,.144,.2,.047,0x435056);
    }
    // Same lime wash and irregular hairline cracks on the return visit.
    let seed=mirror?194:191;
    const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    for(let i=0;i<18;i++){
      const u=x+.023+rand()*1.47,v=2.855+rand()*.252;
      side.bevel(u,v,u+.003,3.146,.002+rand()*.003,.155,0x687677);
    }
    for(const [left,top,n] of [[.87,1.479,8],[.745,1.19,4],[.523,1.086,3]]){
      let u=x+left,v=top;
      for(let i=0;i<n;i++){
        const next=u+(i%2?-.055:.011)-.034*rand(),y=v-.041-rand()*.038;
        side.bevel(u,v,next,y,.003+rand()*.001,.155,0x434f52);
        u=next;v=y;
      }
    }
    side.timber(x,.085,1.566,.105,.18,.029,0x344245);
    // A high air return over the bed. No new openings at eye height.
    side.timber(x+.306,2.256,.86,.352,.173,.022,0x333c3d);
    side.frame(x+.29,2.236,.892,.392,.028,.201,0x5e6b68);
    for(let i=0;i<9;i++)side.timber(x+.333,2.288+.035*i,.807,.017,.192,.021,0x76817d);
  }
  function ward(p,W,D,H){
    // The entire tiled wall above each door is also touchable. Keep the
    // return grilles flush with the ceiling instead of skinning the walls.
    const v=p.bay(0,0),a=v.at;
    const pane=(x,z,w,d,y,c)=>p.face(a(x,y,z),a(x+w,y,z),a(x+w,y,z+d),a(x,y,z+d),c);
    for(const z of [.421,D-.421]){
      v.timber(.016,H-.057,W-.032,.056,z+.036,.072,0x465052);
      pane(.016,z-.012,W-.032,.024,H-.059,0x727267);
      for(let i=0;i<10;i++){
        const x=.366+1.82*i,t=z<D/2?z:z-.427;
        pane(x,t+.068,1.088,.291,H-.005,0x6e766f);
        pane(x+.028,t+.095,1.032,.237,H-.008,0x364141);
        for(let j=0;j<5;j++)pane(x+.037,t+.108+j*.045,1.014,.024,H-.012,0x797b6a);
      }
    }
  }
  const plans={
    '3.1':pitGate,'3.5':drinkingPlace,'3.9':pumpHall,
    '7.0':accountOffice,'7.5':bathingBeach,'7.10':promontory,
    '12.0':villa,'12.4':servants,'12.12':prefecture,
    '13.1':castle,'13.6':belfry,'13.10':nave,
    '14.1':reception,'14.5':auditorium,'14.13':villageInn,
    '18.0':busShelter,'18.7':ruralRoad,'18.8':lodging,
    '19.1':isolation,'19.2':ward,'19.4':(p,w,d,h)=>isolation(p,w,d,h,true),
    '19.10':isolation,
    '5.0':newspaper,'5.2':surgery,'5.15':writingRoom,
    '6.1':bowKitchen,'6.8':cobbler,'6.11':bailey,
    '9.0':greenes,'9.3':stoneFront,'9.8':dressing,
    '10.0':marineLab,'10.5':supply,'10.6':wireless,
    '15.0':carriage,'15.4':constable,'15.11':concourse,
    '17.0':electricalWorks,'17.3':geta,'17.5':tobacconist,
    '2.1':library,'4.0':gallery,'4.5':loft,'7.11':well,
    '8.0':alley,'8.7':washroom,'11.8':lab,'11.9':study,'12.2':vestibule,
    '14.15':tram,'16.1':cafe,'16.5':kitchen,'19.6':yard
  };
  install();
  return {install,dress,clear};
})();
