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
  return {forRoom};
})();
