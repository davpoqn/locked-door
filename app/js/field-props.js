// Objects here do not touch story flags, navigation or the required evidence list.
(() => {
  const T = THREE;
  function build(type) {
    let g = new T.Group(),
      colors = {},
      wood = 0x755032,
      edge = 0x432f22,
      iron = 0x3d4141,
      gold = 0xb08449,
      linen = 0xd7c9aa,
      sage = 0x546450;
    function add(geo, c, x, y, z, rx = 0, ry = 0, rz = 0) {
      let m = new T.Mesh(
        geo,
        (colors[c] ||= new T.MeshStandardMaterial({
          color: c,
          roughness: 0.83,
          metalness: c === iron || c === gold ? 0.28 : 0,
        })),
      );
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      g.add(m);
      return m;
    }
    const b = (x, y, z, w, h, d, c, r = 0) => add(new T.BoxGeometry(w, h, d), c, x, y, z, 0, r);
    const cyl = (x, y, z, a, d, h, c, r = 0) => add(new T.CylinderGeometry(a, d, h, 14), c, x, y, z, 0, 0, r);
    const ring = (x, y, z, r, c) => add(new T.TorusGeometry(r, 0.015, 7, 20), c, x, y, z);
    const legs = (w, h, d) => {
      for (let i of [-1, 1]) for (let j of [-1, 1]) b(w * i, h / 2, d * j, 0.057, h, 0.058, edge);
    };
    function crate(h = 0) {
      for (let j = 0; j < 3; j++) b(0, h + 0.077 + 0.15 * j, 0, 0.79, 0.144, 0.59, j === 1 ? 0x9b7451 : wood);
      for (let i of [-1, 1]) for (let j of [-1, 1]) b(i * 0.33, h + 0.23, j * 0.302, 0.08, 0.48, 0.04, edge);
      for (let i = -2; i <= 2; i++) b(i * 0.155, h + 0.465, 0, 0.15, 0.028, 0.6, 0xa3784a);
    }
    if (type === 'cart') {
      for (let x of [-0.33, 0.33]) {
        let wheel = ring(x, 0.274, 0, 0.26, iron);
        wheel.rotation.y = 1.571;
        for (let i = 0; i < 5; i++) b(x, 0.274, 0, 0.027, 0.51, 0.029, wood).rotation.x = 0.6283 * i;
        cyl(x, 0.274, 0, 0.065, 0.065, 0.12, edge, 1.57);
        b(x, 0.47, 0.34, 0.048, 0.05, 1.36, wood).rotation.x = -0.09;
      }
      b(0, 0.38, -0.045, 0.65, 0.08, 0.78, edge);
      for (let j of [-1, 1]) {
        b(0.3 * j, 0.55, -0.04, 0.06, 0.3, 0.78, wood);
        b(0, 0.55, -0.04 + j * 0.37, 0.62, 0.3, 0.04, wood);
        b(0.29 * j, 0.24, 0.31, 0.04, 0.48, 0.04, edge);
        b(0.33 * j, 0.009, -0.85, 0.041, 0.012, 1.36, 0x473322);
      }
      for (let i = 0; i < 6; i++) cyl(-0.33, 0.018, -0.45 - i * 0.22, 0.017, 0.017, 0.018, edge);
    } else if (type === 'bench' || type === 'chair') {
      let w = type === 'bench' ? 1.65 : 0.58;
      legs(w / 2 - 0.06, 0.44, 0.21);
      for (let i = -1; i <= 1; i++) b(0, 0.46, i * 0.17, w, 0.055, 0.16, i === 1 ? 0xa17b54 : wood);
      for (let j of [-1, 1]) b(j * (w / 2 - 0.06), 0.71, -0.23, 0.05, 0.54, 0.055, edge);
      for (let j = 0; j < 2; j++) b(0, 0.73 + j * 0.16, -0.235, w, 0.128, 0.047, wood);
      if (w < 1) b(0, 0.51, 0, 0.55, 0.08, 0.46, 0x70342d);
    } else if (type === 'can') {
      cyl(0, 0.205, 0, 0.174, 0.204, 0.39, 0x526e68);
      cyl(0, 0.405, 0, 0.18, 0.18, 0.026, iron);
      ring(0.21, 0.24, 0, 0.144, iron);
      cyl(-0.312, 0.28, 0, 0.038, 0.068, 0.48, 0x59776e, 0.86);
      cyl(-0.516, 0.46, 0, 0.088, 0.034, 0.113, gold, 0.86);
      for (let i = 0; i < 3; i++) cyl(-0.46, 0.009, 0.12 * i, 0.045 - i * 0.007, 0.05, 0.011, 0x713421);
    } else if (type === 'pot') {
      cyl(0, 0.225, 0, 0.28, 0.185, 0.45, 0xa04e32);
      cyl(0, 0.438, 0, 0.31, 0.31, 0.07, 0xc0704d);
      cyl(0, 0.48, 0, 0.27, 0.27, 0.02, edge);
      for (let j = 0; j < 9; j++) {
        let a = j * 2.4;
        let l = add(
          new T.SphereGeometry(1, 6, 5),
          j % 2 ? sage : 0x375138,
          0.19 * Math.cos(a),
          0.617,
          0.19 * Math.sin(a),
        );
        l.scale.set(0.1, 0.24, 0.065);
        l.rotation.order = 'YXZ';
        l.rotation.y = -a;
        l.rotation.z = -0.94;
      }
      for (let i = 0; i < 5; i++)
        b(-0.17 + i * 0.07, 0.014, 0.35 + Math.sin(i) * 0.1, 0.06, 0.027, 0.088, 0x98462d, i);
      b(0, 0.34, 0.268, 0.014, 0.22, 0.017, edge).rotation.z = 0.18;
    } else if (type === 'lamp') {
      cyl(0, 0.05, 0, 0.161, 0.185, 0.1, iron);
      cyl(0, 0.155, 0, 0.112, 0.134, 0.126, gold);
      cyl(0, 0.327, 0, 0.1, 0.117, 0.25, 0xe7bd78);
      for (let i of [-1, 1]) cyl(i * 0.125, 0.33, 0, 0.014, 0.014, 0.32, iron);
      cyl(0, 0.49, 0, 0.076, 0.167, 0.1, iron);
      ring(0, 0.56, 0, 0.097, iron);
    } else if (type === 'jar') {
      let pts = [
        [0, 0],
        [0.13, 0],
        [0.23, 0.14],
        [0.29, 0.44],
        [0.27, 0.57],
        [0.13, 0.68],
        [0.12, 0.75],
        [0.15, 0.78],
        [0.1, 0.78],
        [0.095, 0.69],
        [0, 0.64],
      ].map((p) => new T.Vector2(...p));
      add(new T.LatheGeometry(pts, 20), 0x456971, 0, 0, 0);
      for (let [y, r] of [
        [0.44, 0.29],
        [0.49, 0.286],
        [0.77, 0.14],
      ])
        ring(0, y, 0, r, gold).rotation.x = 1.57;
    } else if (type === 'screen') {
      for (let i = -1; i <= 1; i++) {
        b(i * 0.41, 0.8, Math.abs(i) * 0.105, 0.47, 1.56, 0.055, edge, -i * 0.51);
        b(i * 0.41, 0.81, 0.04 + Math.abs(i) * 0.105, 0.408, 1.38, 0.02, 0xb6a074, -i * 0.51);
        for (let j = 0; j < 4; j++)
          b(i * 0.41, 0.36 + 0.27 * j, 0.06 + Math.abs(i) * 0.105, 0.398, 0.016, 0.01, wood, -i * 0.51);
      }
    } else if (type === 'desk') {
      legs(0.45, 0.71, 0.25);
      b(0, 0.73, 0, 1.06, 0.086, 0.64, wood);
      b(0, 0.57, 0, 0.93, 0.19, 0.51, edge);
      b(0, 0.58, 0.27, 0.11, 0.037, 0.03, gold);
      for (let i = 0; i < 3; i++) b(-0.1, 0.784 + i * 0.008, 0.046, 0.34, 0.008, 0.245, linen, 0.16 * i);
      cyl(0.31, 0.84, -0.13, 0.055, 0.075, 0.135, iron);
      cyl(0.31, 0.98, -0.13, 0.008, 0.016, 0.3, wood, 0.27);
    } else crate();
    g.userData.fieldMaterials=Object.values(colors);
    return g;
  }
  for (let k of ['cart', 'bench', 'chair', 'can', 'crate', 'pot', 'lamp', 'desk', 'jar', 'screen'])
    G.PropLib.register('common', 'astra-' + k, {
      name: '현장의 흔적',
      size: [0.82, 1, 0.68],
      build: () => build(k),
    });
  G.traceExamine = function (c, p, refresh) {
    let u = (c.st.astra ||= {}),
      id = p.id,
      o = (u[id] ||= { seen: true }),
      [type, name, first, action, detail, q, a, b, right, conclusion] = p.trace;
    function note() {
      let v = G.Save.theme(c.themeId),
        j = (v.journal ||= []),
        key = c.n + ':' + id;
      let item = j.find((x) => x.k === key);
      if (!item) {
        item = { k: key, n: c.n, name, at: Date.now() };
        j.push(item);
      }
      item.text =
        first +
        (o.exam ? ' ' + detail : '') +
        (o.done ? '　[확인] ' + conclusion : o.choice != null ? '　[가설] ' + [a, b][o.choice] : '');
      G.Save.persist();
      refresh();
    }
    function show(msg = '') {
      note();
      let acts = [];
      if (!o.done) {
        if (!o.exam)
          acts.push({
            label: action,
            primary: true,
            onClick: () => {
              o.exam = true;
              G.Casebook?.react(p);
              show();
            },
          });
        for (let i of [0, 1])
          acts.push({
            label: (o.choice === i ? '◆ ' : '') + [a, b][i],
            onClick: () => {
              o.choice = i;
              if (!o.exam) return show('가설을 적었다. 물건을 한 번 더 살펴보고 검증하자.');
              if (i === +right) {
                o.done = true;
                G.FX?.found?.();
                show();
              } else show('그렇다면 이 흔적을 모두 설명할 수 있을까? 다시 살펴보자.');
            },
          });
      }
      if (o.done) acts.push({ label: '추리 수첩', onClick: () => G.Inquiry.open(c) });
      acts.push({
        label: '돌려 보기',
        quiet: true,
        onClick: () =>
          G.Inspect.show({
            model: p.model,
            kind: 'floor',
            opts: {},
            title: p.name,
            html: o.exam ? detail : first,
            onClose: () => show(),
          }),
      });
      acts.push({ label: '돌아가기', quiet: true });
      G.UI.modal({
        title: name, focus: p,
        html:
          '<p>' +
          first +
          '</p>' +
          (o.exam ? '<p><b>' + action + '</b><br>' + detail + '</p>' : '') +
          (o.done
            ? '<hr><p><b>확인한 사실</b><br>' + conclusion + '</p>'
            : '<hr><p>' + q + ' · ' + (o.exam ? '근거에 맞는 쪽은?' : '어떤 설명이 가능할까?') + '</p>') +
          (msg ? '<p>' + msg + '</p>' : ''),
        actions: acts,
      });
    }
    show();
  };
})();
