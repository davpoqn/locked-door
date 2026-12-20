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
  const plans={
    '2.1':library,'4.0':gallery,'4.5':loft,'7.11':well,
    '8.0':alley,'8.7':washroom,'11.8':lab,'11.9':study,'12.2':vestibule,
    '14.1':ballroom,'14.15':tram,'16.1':cafe,'16.5':kitchen,'19.6':yard
  };
  install();
  return {install,dress,clear};
})();
