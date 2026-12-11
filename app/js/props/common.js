// 공용 소품: 여러 테마에서 함께 쓰는 것. 방 데이터에서 model: 'common:키' 로 쓴다.
(() => {
  const ID = 'common';
  G.PropLib.theme(ID, { title: '공용', desc: '등장인물·재현 표지처럼 여러 테마에서 함께 쓰는 소품' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const T = G.Toon;

  // 시대 모자: 플레이어 캐릭터 모델 위에 얹는다
  function hat(kind, color) {
    const g = new THREE.Group();
    const c = color || (kind === 'boater' ? 0xd8c08a : 0x23201d);
    if (kind === 'bowler') { g.add(T.cyl(0.165, 0.165, 0.012, c, 0, 0.006, 0, { seg: 24 })); const m = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), T.mat(c)); m.position.y = 0.01; m.scale.y = 1.05; g.add(T.ink(m, 0.008, false)); }
    else if (kind === 'top') { g.add(T.cyl(0.17, 0.17, 0.012, c, 0, 0.006, 0, { seg: 24 })); g.add(T.cyl(0.098, 0.092, 0.17, c, 0, 0.095, 0, { seg: 20 })); g.add(T.cyl(0.094, 0.094, 0.02, 0x4a1f1f, 0, 0.03, 0, { seg: 20, ink: false })); }
    else if (kind === 'boater') { g.add(T.cyl(0.18, 0.18, 0.01, c, 0, 0.005, 0, { seg: 24 })); g.add(T.cyl(0.1, 0.1, 0.07, c, 0, 0.04, 0, { seg: 20 })); g.add(T.cyl(0.101, 0.101, 0.02, 0x2a2a3a, 0, 0.02, 0, { seg: 20, ink: false })); }
    else if (kind === 'cloche') { const m = new THREE.Mesh(new THREE.SphereGeometry(0.125, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), T.mat(c)); m.position.y = -0.03; g.add(T.ink(m, 0.008, false)); }
    else if (kind === 'kepi' || kind === 'cap') { g.add(T.cyl(0.105, 0.1, 0.07, c, 0, 0.035, 0, { seg: 20 })); g.add(T.box(0.15, 0.01, 0.07, 0x111111, 0, 0.004, 0.11)); }
    else if (kind === 'hunting') { const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), T.mat(c)); g.add(T.ink(m, 0.008, false)); g.add(T.box(0.14, 0.01, 0.06, c, 0, 0.004, 0.11)); }
    return g;
  }

  R('person', {
    name: '사람(등장인물·재현 표지)', room: '공용', kind: 'floor', size: [0.62, 1.75, 0.36],
    desc: '방 안의 등장인물이나 시각 재현의 "이 사람이 여기 서 있었다" 표지. 플레이어 캐릭터와 같은 사람 모델에 시대 옷과 모자를 입힌다. '
      + '옵션: o.skin, o.hair(short|bob|long|ponytail|curly|buzz), o.hairColor, o.top(coat|jacket|tshirt|hoodie), o.topColor, o.bottom(pants|skirt|shorts), o.bottomColor, o.shoes, o.glasses, o.scarf, '
      + 'o.hat(bowler|top|boater|cloche|kepi|cap|hunting), o.hatColor, o.height(키 m, 기본 1.7), o.ghost(반투명한 재현 표지), o.ghostColor.',
    build: (o = {}) => {
      if (G.Npc3D && G.Npc3D.usable() && !o.legacy) return G.Npc3D.make(o, o._who || null);
      return legacyPerson(o);
    },
  });
  // 옛 사람 모형(코드로 조립): NPC 모델 파일을 못 읽을 때만 쓴다
  function legacyPerson(o) {
    {
      const cfg = {
        skin: o.skin || '#f0cfae', hair: o.hair || 'short', hairColor: o.hairColor || '#3b2a20', eyes: '#2a1c12',
        top: o.top || 'coat', topColor: o.topColor || '#2c2f36', bottom: o.bottom || 'pants', bottomColor: o.bottomColor || '#2a2a2a', shoes: o.shoes || '#2a2a2a',
        glasses: !!o.glasses, cap: false, headphones: false, scarf: !!o.scarf, backpack: false,
      };
      const body = G.Avatar.build(cfg);
      const wrap = new THREE.Group(); wrap.add(body);
      body.updateWorldMatrix(true, true);
      const bb = new THREE.Box3();
      body.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
      if (o.hat) { const h = hat(o.hat, o.hatColor); h.position.set((bb.min.x + bb.max.x) / 2, bb.max.y - 0.05, (bb.min.z + bb.max.z) / 2 - 0.005); wrap.add(h); }
      const k = (o.height || 1.7) / Math.max(0.5, bb.max.y);
      wrap.scale.setScalar(k);
      if (o.ghost) {
        const col = new THREE.Color(o.ghostColor || '#9fc3ff');
        wrap.traverse((m) => {
          if (m.userData && m.userData.hull) { m.visible = false; return; }
          if (m.isLineSegments) { m.visible = false; return; }
          if (m.isMesh) { m.material = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false }); }
        });
      }
      return wrap;
    }
  }
  if (G.Npc3D) G.Npc3D.fallback = legacyPerson;
})();
