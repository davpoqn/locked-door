// Room loops use Sound.ambience's existing cross-fades. Keep authored weather and
// narrative cues in front. Don't turn silence, a prop name or a puzzle into a hint.
window.G=window.G||{};
G.RoomTone=(()=>{
  const electric=/^(wire-lamp|electric-ceiling-light|ceiling-lamp|takujo-lamp)$/;
  function forRoom(room,base=room?.ambience){
    if(!Array.isArray(base)||!base.length)return [];
    const layers=[...new Set(base)].slice(0,3);
    if(!room||layers.length===3||room.theme==='00-tutorial')return layers;
    const add=name=>{
      if(layers.length<3&&!layers.includes(name)&&(!G.Sound?.KINDS||G.Sound.KINDS.includes(name)))layers.push(name);
    };
    const d=G.Space?.debug;
    const items=d?.room===room?d.entries.filter(e=>e.visible).map(e=>[e.p.model,e.opts||{}]):
      (room.props||[]).filter(p=>!p.if&&!p.state).map(p=>[p.model,p.opts||{}]);
    const has=model=>items.some(([m])=>m===model);
    const active=(m,o)=>o.lit===true||m==='wire-lamp'&&o.off!==true&&o.lit!==false;
    // In the mine distinguish ventilated passages and the silent sealed shaft.
    if(room.title==='일곱 번째 막장'&&has('vent-main'))add('wind');
    if(!room.outdoor){
      if(items.some(([m,o])=>electric.test(m)&&active(m,o)))add('hum');
      if(items.some(([m,o])=>m==='gas-bracket'&&o.lit===true))add('gaslamp');
      // Ticking only for a real swinging clock, never for the electric wall dial.
      if(room.title==='갱내 사무소'&&has('wall-clock'))add('clock');
      if(room.title==='골동품상과 마루 밑'&&/가득했다/.test(room.intro))add('crowd');
      if(room.title==='대계단 뒤'&&has('twin-shutter-window'))add('wind');
    }
    // A distant shrine bell, not a village crowd or seasonal insects in December.
    if(room.outdoor&&room.title==='신사 돌담길')add('bell');
    return layers;
  }
  // Panning follows the screen, including a rotated plan view or an FP drag.
  // Space doesn't persist the FP position until the first step. Recover it
  // from the camera in that case, without mutating any THREE transforms.
  function listener(c,d){
    const fp=G.Space?.mode==='fp', st=c.st||{}, a=d.camera?.matrixWorld?.elements;
    const rot=d.roomG?.parent?.rotation?.y||0;
    let x=fp?st.fpx:st.px, z=fp?st.fpz:st.py;
    if(fp&&!Number.isFinite(x+z)&&a){
      x=a[12]+d.W*.5;z=a[14]+d.D*.5;
    }
    if(!Number.isFinite(x+z))return null;
    const yaw=fp?(a?Math.atan2(-a[2],a[0]):st.yaw||0):-rot;
    return {x,z,rightX:Math.cos(yaw),rightZ:-Math.sin(yaw)};
  }
  function location(e,l){
    const x=e.center?.x??e.p.at?.[0], z=e.center?.z??e.p.at?.[1];
    if(!l||!Number.isFinite(x+z))return null;
    const dx=x-l.x,dz=z-l.z, distance=Math.hypot(dx,dz);
    return {distance,side:(dx*l.rightX+dz*l.rightZ)/Math.max(1,distance)};
  }
  const exterior=/^(rain|sea|wind|insects|crowd|bell|tram|train|steam|foghorn|shakuhachi)$/;
  // "kamado" is a stove, not a mado (window).
  const windows=/window|(?:^|-)(?:mado|uramado|amado)(?:-|$)|skylight|deulchang|lucarne|garasu-shoji|gaekcha-chang/;
  function anchor(name,e){
    const m=e.p.model||'';
    if(name==='fire')return !!e.fx||/fireplace|hearth|hibachi|stove/.test(m);
    if(name==='clock')return /clock|dokei|byeoksigye|pendule/.test(m)&&!/electric-wall-clock|pocket|wrist/.test(m);
    if(name==='gaslamp')return /gasolier|gas-bracket|gas-fixture|gas-electric-bracket/.test(m);
    if(name==='hum')return electric.test(m)||/denki-kasa|bulb|electric-heater|dentou?$/.test(m);
    return windows.test(m);
  }
  // The authored soundscape stays intact. Only place a sound at an object
  // when it is present, visible and running. A distant street, for instance,
  // still exists outside a windowless room, but its treble is attenuated.
  function field(name,c=G.Play?.cur,d=G.Space?.debug){
    if(!c||!d?.room||d.room!==c.stage||!d.entries)return null;
    const l=listener(c,d), weather=exterior.test(name);
    const reading=G.UI?.isOpen?.()?.79:1;
    const wide=d.room.outdoor&&!/묘소|온실/.test(d.room.title);
    if(weather&&wide)return {pan:0,level:reading,cut:14500};
    if(!weather&&!/^(fire|clock|hum|gaslamp)$/.test(name))
      return {pan:0,level:reading,cut:11000};
    let nearest=Infinity,weight=0,bearing=0,open=0,present=false,live=false;
    for(const e of d.entries){
      if(!anchor(name,e))continue;
      present=true;
      const o=e.opts||e.p.opts||{};
      if(!e.visible||e.group?.visible===false)continue;
      if(!weather&&(o.off===true||o.lit===false||o.stopped===true||
          (name==='fire'&&!e.fx&&e.fxFor)||(name==='clock'&&o.broken===true)))continue;
      live=true;
      const pos=location(e,l);if(!pos)continue;
      const k=1/(1+pos.distance*pos.distance);
      weight+=k;bearing+=pos.side*k;
      if(o.open||o.opened)open+=k;
      nearest=Math.min(nearest,pos.distance);
    }
    if(!weather&&present&&!live)return {pan:0,level:0,cut:3200};
    if(!weight)return {pan:0,level:reading*(weather?.66:.85),cut:weather?1550:7000};
    const near=1/(1+Math.max(0,nearest-1)*.43);
    const level=weather?.62+.22*near+.16*open/weight:.53+.58*near;
    const cut=weather?1700+near*(2600+6200*open/weight):3500+near*9800;
    return {pan:bearing/weight*(weather?.29:.55),level:reading*level,cut};
  }
  return {forRoom,listener,location,field};
})();
