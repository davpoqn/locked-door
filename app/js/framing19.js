// First-person framing. Targets are in room metres. Never move the player's
// feet, the contact point or a room's interactive objects to dress a shot.
G.Framing19 = (() => {
  // Space applies negative pitches only to a first visit without a saved
  // heading. Keep the authored light, zoom and overhead angle intact.
  // Each pair is the opening pan from the room's base heading and pitch.
  const arrivals={
    '2.3':[22,-8],       // keep the corridor witness clear of the partition
    '4.8':[21,-7],       // back seat, mirror and right-hand drive
    '6.4':[-37,-1],      // put the numbered terrace and its upper windows together
    '7.9':[-14,-7],      // look down the wall from the hiding place
    '7.11':[114,-.3],    // align the hiding rock and the end of the gable wall
    '9.0':[0,-8],        // corridor balustrade beyond Chester's shoulder
    '10.2':[-46,-10.3],  // tower keeper on the left, expose the inner stair
    '10.4':[6,-5],       // wet rocks against the sea horizon
    '11.1':[-16,-7],     // look through the gate rather than into the hedge
    '12.0':[51,-9],      // down the entrance hall, clear of the glass mullion
    '12.2':[-18,-8],     // garden door and landing
    '14.5':[-22,-5],      // a view across the aisle to the wedding piano
    '14.15':[19,-.3],    // gate above the tracks, keeping the signal in sight
    '19.6':[42,-8]       // sight line past the paulownia trunks
  };
  const art=G.Artisan;
  if(art?.shot && !art.shot.arrivals19){
    const shot=art.shot;
    art.shot=function(rm,n){
      const take=shot.call(this,rm,n), opening=arrivals[take?.key];
      return opening ? {...take,pan:opening[0],angle:opening[1]} : take;
    };
    art.shot.arrivals19=true;
  }
  const clamp = (a, lo, hi) => Math.max(lo, Math.min(a, hi));
  const valid = p => p && Number.isFinite(p.x+p.y+p.z);
  const short = a => Math.atan2(Math.sin(a), Math.cos(a));

  // A few props are seen only through a gap at the end of the approach.
  // These are fractions of the live bounds measured from the centre, never
  // a second hit target. Check the real sight line again after a state change.
  const unmasked={
    '10-toudaiki:3:tank':[-.28,0,-.34],
    '14-main:17:mid':[.28,0,0]
  };

  // A wall decoration can have air in the middle. Do not centre on a hole,
  // or move the sight line from the tapped surface onto a second object.
  // Broad-phase on measured local bounds before touching any triangles.
  function lineOfSight(entry, eye, target, margin=.04) {
    const root=entry.group?.parent;
    if (!root || !entry.box) return false;
    const ray=new THREE.Ray(eye,target.clone().sub(eye).normalize());
    const cast=new THREE.Raycaster(eye.clone().applyMatrix4(root.matrixWorld),
      ray.direction.clone().transformDirection(root.matrixWorld), .02, eye.distanceTo(target)+margin);
    const meshes=[];
    for(const g of root.children){
      const other=g.userData.spaceEntry;
      if(!g.visible || !other?.visible || !other.box || !ray.intersectsBox(other.box)) continue;
      if(other!==entry && other.box.distanceToPoint(eye)>cast.far) continue;
      g.traverseVisible(m=>{
        if(!m.isMesh || m.isSkinnedMesh || m.userData.hull || m.userData.noPick) return;
        if(other.p.model==='common:person' && !m.userData.npcBox) return;
        if(!m.userData.npcBox && m.material?.transparent && m.material.opacity<.4) return;
        meshes.push(m);
      });
    }
    const hit=cast.intersectObjects(meshes,false)[0];
    if(!hit)return false;
    let g=hit.object;
    while(g && !g.userData.spaceEntry)g=g.parent;
    return g===entry.group;
  }

  // Project in the same YXZ basis as Space. Fit the projected footprint on
  // both axes. For very large structures the tapped detail takes precedence.
  function projected(eye, yaw, pitch, aspect) {
    const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
    const v=clamp(Math.tan(31*Math.PI/180)/Math.max(.3,aspect),
      Math.tan(Math.PI/6),Math.tan(48*Math.PI/180));
    return (x,y,z)=>{
      const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z;
      const f=-sy*dx-cy*dz, depth=f*cp+dy*sp;
      return depth<.018 ? Infinity :
        Math.max(Math.abs(dx*cy-dz*sy)/aspect,Math.abs(dy*cp-f*sp))/(depth*v);
    };
  }

  // The band's players belong to the animated cast, outside the dais mesh.
  // Use its low score racks as sight lines. The taller centre rack masks
  // its player's eyes even from straight on. Keep the original contact
  // point for walking and for approaches obstructed by other furniture.
  function bandView(entry, origin, point, wide) {
    const stage=entry.group;
    const local=point.clone().sub(stage.position).applyQuaternion(stage.quaternion.clone().invert());
    const left=[-.58+.14*wide,.88,.83],right=[.94-.14*wide,.96,.83];
    const racks=local.x>.48 ? [right,left] : [left,right];
    if(local.x<-.98)racks.unshift([-1.28,1,.69]);
    for(const [x,height,z] of racks){
      const rack=new THREE.Vector3(x,.45+height+.078,z).applyQuaternion(stage.quaternion).add(stage.position);
      if(lineOfSight(entry,origin,rack,.12))return rack;
    }
  }

  // At these stops the original contact can be a coat hem or a seat rail.
  // A joint is a framing reference only. The ray must still reach the
  // selected person's proxy, in particular above the engine tender.
  const portraits=new Set(['8.7:sugi','8.7:kimi1','11.2:g4old','15.1:osada','18.5:yae','18.12:keibu']);
  function portrait(e,origin,wide){
    const joint=e.group?.userData.npc?.B?.head;
    if(!joint || !e.group.parent)return;
    const head=e.group.parent.worldToLocal(joint.getWorldPosition(new THREE.Vector3()));
    if(!valid(head) || e.box.distanceToPoint(head)>.2)return;
    // Landscape titles sit over the first 64 px. Leave air above hats.
    for(const drop of [.17-.1*wide,.08,.28]){
      const target=head.clone();target.y-=drop;
      if(lineOfSight(e,origin,target,.24))return {target,head};
    }
  }

  // Prefer the lip, page, bridge or roof joint to empty space inside the
  // object's bounds. Work in fractions of the current, transformed bounds.
  function detailView(key,e,origin){
    let samples;
    switch(key){
      case '4.7:hole':
        // Only at the authorised doorway stop. The panel rotates away
        // during the approach, so its current ray still hits the door.
        if(e.visible && !e.behindDoor && Math.abs(origin.z-e.center.z)<.1 &&
          origin.x<e.center.x && e.center.x-origin.x<1.6)
          return e.center.clone().setY(e.box.max.y-.024);
        samples=[[0,.44,0],[0,.08,0]];break;
      case '6.9:brad': samples=[[0,.44,0],[0,0,0],[0,.25,.31]];break;
      case '12.12:specs': samples=[[0,.12,0],[0,0,0],[0,0,-.34],[0,0,.34],[-.32,0,0],[.32,0,0]];break;
      case '8.6:cNW': case '8.6:cNE':
        samples=[[0,.02,0],[0,0,0],[0,-.1,0]];break;
      default:return;
    }
    const size=e.box.getSize(new THREE.Vector3());
    for(const offsets of samples){
      const target=new THREE.Vector3(...offsets).multiply(size).add(e.center);
      if(lineOfSight(e,origin,target,size.y+.04))return target;
    }
  }

  // A deep enclosure's geometric centre may be behind the seat back or
  // below the well lip. Fit the working surface and the actual contact
  // together. A side approach or a tap on the base may need its own ray.
  function workingFace(key,e,origin,point,pitchMax,aspect){
    let focus,zoom;
    if(key==='14.15:signal' && point.y>1.4){
      focus=e.center.clone().setY(e.box.min.y+2.55);zoom=1.54;
    }else if(key==='7.11:well'){
      focus=e.center.clone().setY(e.box.max.y-.10);zoom=1.28;
    }else if(key==='4.8:front' && point.y>.85 && origin.z>1.23){
      focus=e.center.clone().set(.87,1.117,.102);zoom=1.32;
    }else return;
    const distance=Math.hypot(origin.x-focus.x,origin.z-focus.z);
    if(distance<.25)return;
    const yaw=Math.atan2(origin.x-focus.x,origin.z-focus.z);
    const pitch=Math.atan2(focus.y-origin.y,distance);
    if(pitch>pitchMax || pitch< -1.34)return;
    const extent=projected(origin,yaw,pitch,aspect);
    const scale=Math.min(zoom,.82/extent(point.x,point.y,point.z));
    if(!(scale>=1) || !lineOfSight(e,origin,focus,.63))return;
    return {yaw,pitch,zoom:scale};
  }

  function aim({room,n,entry:e,point,x,z,eye,yaw,pitch,pitchMax=.94,zoom,aspect}) {
    if(!/^(0[1-9]|1[0-9])-/.test(room?.theme)||!valid(point)||!valid(e?.center)||
      !valid(e.box?.min)||!valid(e.box.max)||!(aspect>0)||!Number.isFinite(x+z+eye+yaw+pitch+zoom+aspect))return;
    const origin=new THREE.Vector3(x,eye,z);
    const {min,max}=e.box, w=max.x-min.x,h=max.y-min.y,d=max.z-min.z;
    const span=Math.max(w,d,h), model=e.p.model;
    const actor=model==='common:person',front=room.theme==='01-yellow-room' && +n===1 &&
      model==='pavilion-door' && !e.opts?.open;
    const trail=model.endsWith('boot-prints') || model==='pavilion-steps' || (max.y<.22 && span>.6);
    const compact=span<.75, center=e.center.clone();
    // On the raised tender only a strip of the driver is clear of the rail.
    // The manuscript behind the specimen cabinet is similarly viewed through
    // a gap. Keep that exact line instead of targeting the full object centre.
    const aperture=(actor && min.y>eye) || model==='manuscript-dogura-magura';
    // Both states of the book on the desk share a narrow visible edge.
    // Keep its hit point, but still enlarge it like other small evidence.
    const keepHit=aperture || model==='yaneura-no-yugi';
    const wide=clamp((aspect-.6)/.65,0,1);
    const rack=room.theme==='14-main' && +n===1 && model==='band-dan' && bandView(e,origin,point,wide);
    const seated=room.theme==='15-tomurai' && +n===0 && actor && e.opts?.seatedDoze;
    const key=parseInt(room.theme,10)+'.'+n+':'+e.id;
    // At arm's length the window is above the pitch limit. Keep the
    // original high contact, but leave room for the eaves in landscape.
    if(key==='7.11:gable' && pitch>=pitchMax-.001)return {yaw,pitch,zoom:1};
    const working=workingFace(key,e,origin,point,pitchMax,aspect);
    if(working)return working;
    const person=actor && portraits.has(key) && portrait(e,origin,wide);
    const detail=!actor && detailView(key,e,origin);
    let focus=point;
    if(person){
      focus=person.target;
    }else if(detail){
      focus=detail;
    }else if(rack){
      focus=rack;
    }else if(seated){
      // The sleeping passenger's animated bounds still include the standing
      // rig. Frame the space between cap and folded hands from the seat.
      center.set(0,.94+.04*wide,.11).applyQuaternion(e.group.quaternion).add(e.group.position);
      focus=center;
    }else if(front){
      // The landing is just 1.5 m from the panel. In landscape prioritise
      // the closer and strike over the bottom step. A side approach can
      // still be necessary when the landing route is obstructed.
      center.x+=clamp((center.x-x)*.28,-.22,.22);
      center.y=Math.abs(z-center.z)<.8 ? .91 : 1.26+.22*clamp((aspect-.65)/.55,0,1);
      focus=center;
    }else if(actor && !keepHit){
      // Bias the portrait towards the chest. On a wide screen at arm's
      // length leave extra clearance for the hat above the nominal proxy.
      const near=clamp((.9-Math.hypot(center.x-x,center.z-z))/.68,0,1);
      center.y=min.y+h*(.728+.054*near+wide*(.057+.025*near));
      focus=center;
    }else if(!keepHit && !trail && !e.foot && span<2.55 && e.box.containsPoint(point.clone().lerp(center,.1))){
      if(e.def.kind==='floor' && h<1.4 && !compact)center.y+=h*.18;
      const candidate=center.lerp(point,compact ? .12 : span<1.5 ? .32 : .56);
      if(candidate.distanceToSquared(origin)>.015 && lineOfSight(e,origin,candidate))focus=candidate;
    }

    const edge=unmasked[room.theme+':'+n+':'+e.id];
    if(edge){
      const peek=e.center.clone().add(new THREE.Vector3(w*edge[0],h*edge[1],d*edge[2]));
      // An open-backed seat or loop of rope may have air at this depth.
      // Follow the ray to the back of its bounds, respecting the first hit.
      if(lineOfSight(e,origin,peek,span) && (!lineOfSight(e,origin,focus) ||
          (point.distanceToSquared(peek)<span*span*.36 && focus===point)))focus=peek;
    }
    const horizontal=Math.hypot(x-focus.x,z-focus.z);
    if(horizontal<.001 && Math.abs(focus.y-eye)<.01)return;
    const direction=horizontal<.02 ? yaw : yaw+short(Math.atan2(x-focus.x,z-focus.z)-yaw);
    const elevation=clamp(Math.atan2(focus.y-eye,horizontal),-1.34,pitchMax);
    const extent=projected(origin,direction,elevation,aspect);
    let fit=0;
    for(const X of [min.x,max.x])for(const Y of [min.y,max.y])for(const Z of [min.z,max.z])
      fit=Math.max(fit,extent(X,Y,Z));
    let scale=zoom;
    if(person){
      const a=person.head;
      const cap=extent(a.x,a.y+.31,a.z), chest=extent(a.x,a.y-.55,a.z);
      const side=t=>extent(a.x+t*Math.cos(direction),a.y-.34,a.z-t*Math.sin(direction));
      scale=Math.min(2.06,.81/Math.max(cap,chest,side(.34),side(-.34)));
    }else if(detail){
      scale=compact ? 2.65 : trail ? 1.9 : 1;
    }else if(rack){
      scale=(1.48-.48*wide)*clamp(horizontal/1.72,.72,1.23);
    }else if(seated){
      scale=(1.94-.41*wide)*clamp(horizontal/1.48,.58,1.18);
    }else if(aperture){
      scale=Math.min(1.58,Math.max(1.24,.86/fit));
    }else if(actor){
      // Tall portraits leave air around hats. Wide screens need more
      // vertical room even when the player is already within reach.
      const face=extent(center.x,max.y+h*.035,center.z);
      const chest=extent(center.x,min.y+h*.48,center.z);
      const width=extent(center.x+Math.cos(direction)*.31,center.y,center.z-Math.sin(direction)*.31);
      scale=Math.min(1.74,.82/Math.max(face,chest,width));
    }else if(trail){
      scale=span>.95 ? 1.25 : 1.72;
    }else if(front || span<2.55){
      scale=Math.min(span<.25 ? 2.65 : compact ? 2.22 : 1.56,.86/fit);
    }else scale=1.09;
    const hit=extent(point.x,point.y,point.z);
    if(!actor && !front && !rack && !detail){
      if(hit>.84 && focus!==point)return {yaw,pitch,zoom:1};
      scale=Math.min(scale,.84/hit);
    }
    return {yaw:direction,pitch:elevation,zoom:clamp(scale,1,2.65)};
  }
  return {aim};
})();
