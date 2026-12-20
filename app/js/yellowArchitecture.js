// Architectural finishes for The Mystery of the Yellow Room.
// Positions are wall-local metres. Nothing joins the prop or collision trees.
G.YellowArchitecture = G.YellowArchitecture || (() => {
  const theme='01-yellow-room';
  let active=null;
  function clear(){
    if(!active)return;
    const {group,assets}=active;
    active=null;
    group.parent?.remove(group);
    for(const a of assets){
      a.dispose();
      if(a.isTexture && a.image?.getContext)a.image.width=a.image.height=1;
    }
  }

  function dress(env){
    clear();
    const {rm,roomG,n,W,D,H}=env;
    if(!roomG||rm?.theme!==theme||!(n>=1&&n<=10))return;
    const T=THREE,group=new T.Group(),assets=[];
    group.name='YellowArchitecture';
    active={group,assets};roomG.add(group);
    let seed=17891+n;
    const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const pick=a=>a[Math.floor(rand()*a.length)];
    function add(name,g,m){
      const obj=new T.Mesh(g,m);
      assets.push(g,m);obj.name=name;
      obj.userData.noPick=obj.userData.noMeasure=true;
      obj.raycast=()=>{};
      group.add(obj);
    }
    const pos=[],col=[],idx=[],tint=new T.Color();
    function face(a,b,c,d,color,lo=1,hi=lo){
      const i=pos.length/3;
      pos.push(...a,...b,...c,...d);
      tint.setHex(color);
      for(const k of [lo,lo,hi,hi])col.push(tint.r*k,tint.g*k,tint.b*k);
      idx.push(i,i+1,i+2,i,i+2,i+3);
    }
    // The front face is measured from the masonry. Returns and undercuts
    // give cornices a narrow shadow without lights or shadow casters.
    function wall(x,z,dir=0){
      const a=[1,0,-1,0][dir],b=[0,-1,0,1][dir];
      const at=(u,h,k=0)=>[x+a*u-b*k,h,z+b*u+a*k];
      function bar(u,y,w,h,color,t=.018,base=.002){
        const A=at(u,y,t),B=at(u+w,y,t),C=at(u+w,y+h,t),E=at(u,y+h,t);
        face(A,B,C,E,color,.82,1);
        if(t-base<=.003)return;
        const i=at(u,y,base),j=at(u+w,y,base),k=at(u+w,y+h,base),l=at(u,y+h,base);
        face(i,j,B,A,color,.46);face(E,C,k,l,color,1.14);
        face(i,A,E,l,color,.67);face(B,j,k,C,color,.71);
      }
      function border(u,y,w,h,c,t,s=.027){
        bar(u,y,w,s,c,t);bar(u,y+h-s,w,s,c,t);
        bar(u,y+s,s,h-2*s,c,t);bar(u+w-s,y+s,s,h-2*s,c,t);
      }
      function mould(u,y,w,color,gilt,depth=.06){
        bar(u,y,w,.115,color,depth*.56);bar(u,y+.015,w,.012,gilt,depth*.83);
        bar(u,y+.069,w,.032,color,depth);bar(u,y+.101,w,.014,gilt,depth*.9);
      }
      return {at,bar,border,mould};
    }
    const oak=0x513626,walnut=0x36221d,brass=0xb49055,ivory=0xc7b696;

    // Ground stains have no direction or trace symbols. Only cover the
    // rectangle we actually use. Let existing prints render on top.
    function wash(x,z,w,d,paint){
      const canvas=document.createElement('canvas');
      const s=512/Math.max(w,d);
      canvas.width=Math.ceil(w*s);canvas.height=Math.ceil(d*s);
      const ctx=canvas.getContext('2d');
      ctx.scale(canvas.width/w,canvas.height/d);ctx.translate(-x,-z);
      const bloom=(cx,cz,rx,rz,color)=>{
        ctx.save();ctx.translate(cx,cz);ctx.scale(rx,rz);
        const grad=ctx.createRadialGradient(0,0,0,0,0,1);
        grad.addColorStop(0,color);grad.addColorStop(1,color.substring(0,7)+'00');
        ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore();
      };
      paint(ctx,bloom);
      const tex=new T.CanvasTexture(canvas);
      assets.push(tex);
      const g=new T.PlaneGeometry(w,d);
      g.rotateX(-Math.PI/2);g.translate(x+w/2,.0018,z+d/2);
      add('Patina',g,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
      group.children[group.children.length-1].renderOrder=-2;
    }

    if(n===1){
      // The west return of the lodge. Keep the clean apron below the
      // shuttered window free of detail and cast the falloff on the verge.
      const side=wall(6.325,0,3);
      side.mould(.16,2.78,10.14,0x897762,ivory,.082);
      side.mould(6.29,2.51,1.86,0xa59780,ivory,.108);
      for(const u of [6.34,7.98]){
        side.bar(u,2.395,.11,.13,0xb3a589,.064);
        side.bar(u-.015,2.47,.14,.036,ivory,.087);
      }
      wash(2.7,3.3,5.5,8.2,(_,bloom)=>{
        for(let i=0;i<40;i++){
          const z=4.5+5.85*rand();
          bloom(3.69+.19*Math.sin(z),z,.62,.79,'#34281126');
          bloom(5.26+.38*Math.cos(z*.7),z,1.4,.97,'#cda16f0d');
        }
        bloom(6.19,7.06,.41,2.7,'#29190952');
      });
    }

    function cupboard(v,u,y,width,rows,lab){
      // Fixed wall furniture. The bottles and stacked crockery are shallow
      // reliefs inside the open carcass, deliberately without writing.
      const {bar,at,border}=v;
      const h=rows*.36+.11;
      const wood=lab?0x453f36:oak;
      bar(u,y,width,h,lab?0x283637:0x37251e,.019);
      border(u,y,width,h,wood,.144,.055);
      bar(u-.025,y+h,width+.05,.047,wood,.17);
      bar(u-.009,y+h-.016,width+.018,.016,brass,.148);
      for(let j=0;j<rows;j++){
        const base=y+.055+.36*j;
        if(j>0)bar(u+.055,base-.025,width-.11,.025,wood,.151);
        const count=lab?Math.floor((width-.1)/.155):7;
        const step=(width-.11)/count;
        for(let i=0;i<count;i++){
          const cx=u+.055+step*(i+.5);
          if(!lab&&((j===0&&i>=2&&i<=4)||(j===1&&i===5))){
            for(let k=0,l=3+Math.floor(rand()*3);k<l;k++){
              const p=base+k*.033,r=.072+.011*rand();
              face(at(cx-r,p,.084),at(cx+r,p,.084),at(cx+.108,p+.03,.112),at(cx-.108,p+.03,.112),0xc7b994,.42,1);
            }
            continue;
          }
          if(!lab && i===0 && j===1)continue;
          const r=.043+rand()*.013,t=base+(lab?.108:.14)+rand()*.043;
          const color=pick(lab?[0x6c4326,0x52655a,0x725438]:[0x415644,0x483932,0x353d2e]);
          bar(cx-r,base,r*2,t-base,color,.106,.029);
          face(at(cx-r,t,.106),at(cx+r,t,.106),at(cx+.022,t+.04,.084),at(cx-.022,t+.04,.084),color,1.14,1.34);
          const neck=lab?.025:.06;
          bar(cx-.022,t+.04,.044,neck,color,.084,.036);
          bar(cx-.024,t+.04+neck,.048,.018,lab?0xac916b:0x70624e,.089,.038);
          bar(cx-r+.012,base+.018,.008,t-base-.028,0x928464,.108,.106);
        }
      }
    }

    if(n===2){
      // The partition can be cut away at runtime, so its trim is carried
      // by the glass door frame and not by the disappearing wall.
      const v=wall(0,1.75);
      v.mould(2.091,2.152,.918,0x4a524c,0xb29765,.07);
      v.bar(2.08,2.266,.94,.037,0x6d756e,.078);
      for(const x of [2.131,2.905]){
        v.bar(x,2.176,.064,.074,0xb4ab8f,.078);
      }
      wall(0,D,1).mould(0,2.684,D,0x5f6863,ivory);
    }
    if(n===3){
      const v=wall(0,D,1);
      // A pharmacy rack behind the professor's desk. Leave a wide strip
      // of undecorated plaster around the clock and its moving weights.
      cupboard(v,D-4.93,1.56,1.452,2,true);
      v.mould(.04,2.68,D-.08,0x60605a,0xbba886);
      for(const z of [1.8,6.22]){
        v.mould(D-z-.566,2.116,1.132,oak,brass,.087);
        v.border(D-z-.487,2.257,.974,.31,0x87816e,.015,.014);
      }
      // Stepped brass service pipe with dark sleeves above the wall rail.
      for(const y of [2.476,2.552]){
        v.bar(.03,y,2.93,.026,0x917550,.039,.01);
        for(const u of [.25,1.447,2.67,2.914])v.bar(u,y-.008,.047,.042,0x584331,.055);
      }
    }
    if(n===3||n===4){
      // Back the two matching doorways with a dark glimpse of the other
      // room. The plaster relief protrudes 1 cm, the door leaf 6 cm.
      const v=n===3?wall(0,D,1):wall(W,0,3);
      const a=n===3?D-2.2:1.4;
      v.bar(a,.012,.8,1.988,0x241e19,.017);
      v.bar(a+.022,.087,.756,1.888,n===3?0x604423:0x49483c,.019,.017);
      if(n===4){
        v.bar(a+.022,.087,.756,.928,0x343a37,.021,.019);
        v.bar(a+.022,1.009,.756,.043,0x202521,.022,.019);
        for(let i=0;i<4;i++)v.bar(a+.035+.232*i,.09,.006,.91,0x242a28,.023,.021);
        for(let i=0;i<4;i++)v.bar(a+.022,.264+.225*i,.756,.012,0x252c29,.023,.021);
      }
    }
    if(n===4){
      const v=wall(W,0,3);
      for(const [w,l] of [[v,D],[wall(0,0),W],[wall(W,D,2),W],[wall(0,D,1),D]]){
        w.mould(.022,2.561,l-.044,0x784c28,0xd9ad63,.045);
        w.bar(.03,2.505,l-.06,.013,0x8e572b,.013);
      }
    }
    if(n===5){
      // Pegged uprights and braces below the existing roof beams.
      const v=wall(0,0);
      for(const u of [.36,2.688,4.532,7.194,9.982]){
        v.bar(u,.15,.109,H-.15,oak,.079);
        v.bar(u+.008,.173,.012,H-.19,0x866146,.08,.079);
        v.bar(u-.017,.125,.14,.172,walnut,.096);
        for(const sign of [-1,1]){
          const p=u+.055;
          if(p+sign*.627<0||p+sign*.627>W)continue;
          const k=d=>v.at(p+sign*d,H-.788+d,.054);
          face(k(0),k(.64),v.at(p+sign*.64,H-.04,.054),v.at(p,H-.675,.054),0x503627);
        }
      }
      v.mould(.01,H-.22,W-.02,walnut,0x7f6041,.085);
      v.bar(.027,.924,W-.054,.042,0x543523,.025);
    }

    if(n===6){
      // The four water tiles end abruptly at the soil. Irregular tufts
      // break up that outline while leaving the hollow and shore clear.
      const banks=[wall(5,7.8),wall(9,1.8,2),wall(2.9,2.8,3),wall(11.1,6.8,1)];
      wash(1.72,.61,10.56,8.28,(_,bloom)=>{
        for(const v of banks)for(let i=0;i<25;i++){
          const p=v.at(i/6.2,0,rand()*.1);
          bloom(p[0],p[2],.41+rand()*.38,.45+rand()*.15,'#44432666');
        }
      });
      for(const v of banks)for(let i=0;i<34;i++){
        const u=rand()*4,t=rand()*.185;
        if(v===banks[0]&&Math.abs(u-.8)<.37)continue;
        const r=.026+.11*rand(),h=.024+.046*rand();
        const light=pick([0x625539,0x4b492e,0x67573f,0x57452e]);
        face(v.at(u-r,.003,t),v.at(u+r,.003,t),v.at(u+r*.6,h,-.008),v.at(u-r*.45,h,-.037),light,.6,1.12);
        if(i%2)continue;
        for(let j=0;j<6;j++){
          const a=u+rand()*.13-.065,ht=.078+rand()*.153,k=a+rand()*.142-.071;
          const c=pick([0x827543,0x635c2d,0x55552c,0x8e7544]);
          face(v.at(a,.001,t),v.at(a+.023,.001,t),v.at(k,ht,t-.047),v.at(k-.001,ht,t-.047),c,.47,1.2);
        }
      }
    }
    if(n===7){
      const v=wall(W,0,3),back=wall(0,0);
      cupboard(v,.946,1.242,1.92,2,false);
      for(const [p,width] of [[back,W],[v,D]]){
        p.mould(.01,.892,width-.02,walnut,0x946947);
        p.mould(.01,2.265,width-.02,walnut,0x916d4c,.094);
        const count=Math.round(width/.79),r=width/count;
        for(let i=0;i<count;i++){
          const u=.03+i*r;
          p.bar(u,.12,r-.059,.77,0x603f2e,.014);
          p.border(u+.061,.196,r-.181,.616,0x3f2b22,.024);
          p.bar(u+.09,.224,r-.236,.56,oak,.018,.014);
        }
      }
    }
    if(n===8){
      const v=wall(0,4.05);
      for(const [x,w] of [[.514,2.3],[3.971,.608]]){
        v.bar(x,.045,w,.102,0x463a32,.045);
        v.bar(x,1.757,w,.088,walnut,.059);
      }
      for(const sign of [-1,1]){
        const k=3.4+sign*.539;
        for(const t of [.036,.075]){
          face(v.at(k,1.312,t),v.at(k+sign*.43,1.742,t),v.at(k+sign*.274,1.742,t),v.at(k,1.478,t),oak);
        }
        face(v.at(k,1.312,.036),v.at(k+sign*.43,1.742,.036),v.at(k+sign*.43,1.742,.075),v.at(k,1.312,.075),walnut);
        v.bar(k-.032,1.49,.076,.078,0x302b26,.088);
      }
      v.bar(2.81,1.841,1.18,.062,0x51371f,.103);
      wash(0,2.5,6,3.34,(_,bloom)=>{
        for(let i=0;i<19;i++){
          const a=.51+i*.226;
          if(a>2.97&&a<3.81)continue;
          bloom(a,4.114,.444,.64,'#1d150e72');
          bloom(a,4.233,.316,.33,'#4145264d');
        }
      });
    }
    if(n===9){
      // The gallery walls use a variable-height cutaway. Put the repeated
      // oak coffering on the permanent ceiling and leave all sightlines
      // under the beams clear regardless of the current chapter.
      for(const [v,l,w] of [[wall(0,4),16,3],[wall(5,12,1),5,1.6]]){
        for(const depth of [.037,w-.164]){
          v.bar(0,H-.179,l,.176,oak,depth+.127,depth);
          v.bar(0,H-.184,l,.015,brass,depth+.068,depth+.059);
        }
        const count=Math.round(l/1.935);
        for(let i=0;i<=count;i++){
          const u=i*(l-.14)/count;
          v.bar(u,H-.136,.14,.135,walnut,w-.164,.164);
          v.bar(u+.018,H-.145,.104,.018,0x71482c,w-.164,.164);
          for(const k of [.162,w-.316]){
            v.bar(u-.022,H-.224,.184,.174,oak,k+.154,k);
            v.bar(u-.014,H-.23,.168,.012,0x906435,k+.145,k+.009);
          }
        }
      }
    }

    if(n===10){
      // A sober limestone arcade behind the stained steps. No handle,
      // additional evidence or new passage. Do not cover the buckshot
      // or the two actual windows. The lantern is the only nearby light.
      const v=wall(0,4),tower=wall(2.6,9.4,1);
      const calc=[0x827c70,0x8a8274,0x978e7b,0x787468];
      function quoins(q,u,h){
        for(let j=0;j<h;j++){
          const w=j%2?.349:.473;
          q.bar(u,.422+.323*j,w,.312,pick(calc),.038+rand()*.014);
        }
      }
      quoins(v,.021,21);quoins(v,7.89,21);
      quoins(tower,.024,23);quoins(tower,2.91,23);
      for(const [p,w] of [[v,10],[tower,3.4]]){
        p.mould(.015,3.628,w-.03,0x796f60,0xbdb09b,.128);
        p.mould(.02,6.91,w-.04,0x857d70,0xb5aa91,.109);
      }
      for(const x of [3.069,4.696]){
        for(let j=0;j<7;j++)v.bar(x,.47+j*.29,.232,.28,pick(calc),.068);
        v.bar(x-.041,.41,.314,.248,0x736857,.119);
        v.bar(x-.023,2.43,.278,.132,0x938977,.091);
        v.bar(x-.064,2.541,.36,.067,0xb7aa91,.124);
      }
      // Recessed oak panelling that follows the curve of the stonework.
      for(let j=0;j<16;j++){
        const x=j*.087-.696,rise=t=>2.589+Math.sqrt(Math.max(0,.697*.697-t*t));
        face(v.at(x+4,.463,.024),v.at(x+4.086,.463,.024),
          v.at(x+4.086,rise(x+.086),.024),v.at(x+4,rise(x),.024),pick([0x49352a,0x453129,0x3c2b28]),.58,.84);
      }
      for(const x of [3.389,4.051]){
        v.border(x,.584,.56,.713,walnut,.044,.046);
        v.border(x,1.391,.56,1.069,walnut,.044,.046);
      }
      v.bar(3.303,2.54,1.394,.078,walnut,.049);
      v.bar(3.965,.471,.07,2.077,walnut,.051);
      const arc=(t,r,d)=>v.at(4+r*Math.cos(t),2.589+r*Math.sin(t),d);
      for(let i=0;i<15;i++){
        const a=Math.PI*(i+.022)/15,b=Math.PI*(i+.978)/15,k=i===7?.116:.081,r=i===7?1.048:.932;
        face(arc(a,.696,k),arc(a,r,k),arc(b,r,k),arc(b,.696,k),pick(calc));
        face(arc(a,.696,.003),arc(a,.696,k),arc(b,.696,k),arc(b,.696,.003),0x403931);
        face(arc(a,r,.002),arc(b,r,.002),arc(b,r,k),arc(a,r,k),0x766d5c);
      }
      wash(1.6,4,6.3,4,(ctx,bloom)=>{
        bloom(3.72,4.62,1.98,.62,'#18161b7a');
        for(let i=0;i<46;i++){
          const z=4.97+rand()*2.43;
          bloom(4.79+(rand()-.45)*.57,z,.08+.198*rand(),.032+.064*rand(),'#b6915545');
        }
      });
    }
    if(idx.length){
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      add('Architectural relief',geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
    }
  }
  function install(){
    const base=G.Scenery192;
    if(!base||base.dress.yellowArchitecture)return;
    const next=base.dress,release=base.clear;
    base.dress=function(env){
      clear();
      next.call(this,env);
      if(env.rm?.theme===theme)dress(env);
    };
    base.dress.yellowArchitecture=true;
    base.clear=function(){
      clear();
      release.call(this);
    };
  }
  install();
  return {dress,clear,install};
})();
