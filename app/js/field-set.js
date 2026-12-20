// Local set dressing stays separate from collision and evidence geometry.
G.dress = function (group, rm, W, D, H, fp) {
  (G.dress.made || []).forEach((x) => x.dispose());   // 앞 방에서 만든 그림·재질(방을 옮겨도 GPU 메모리에 쌓이던 것)
  const made = (G.dress.made = []);
  const T = THREE,
    k = parseInt(rm.theme) || 1,
    cur = G.Play.cur,
    n = cur?.n ?? 1;
  let seed = 101 * k + n,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = [
    '',
    '772e22',
    '562538',
    '354559',
    '16454b',
    '284839',
    '5e453b',
    '116267',
    '52452d',
    '25375a',
    '194458',
    '553754',
    '843632',
    '28203b',
    '6c193c',
    '294a4a',
    '64502d',
    '18403c',
    '383953',
    '213a42',
  ];
  const accent = '#' + colors[k],
    jp = [4, 7, 8, 11, 16, 17, 18].includes(k),
    outside = rm.outdoor;
  let g = new T.Group();
  group.add(g);
  function mesh(geo, mat, x, y, z) {
    let o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.raycast = () => {};
    g.add(o);
    return o;
  }
  let mats = {};
  function box(x, y, z, a, b, c, color) {
    if (!mats[color]) made.push((mats[color] = new T.MeshLambertMaterial({ color })));
    return mesh(new T.BoxGeometry(a, b, c), mats[color], x, y, z);
  }
  function matArt(draw) {
    let c = document.createElement('canvas');
    c.width = c.height = 512;
    draw(c.getContext('2d'));
    let map = new T.CanvasTexture(c);
    map.anisotropy = 4;
    const m = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: T.DoubleSide });
    made.push(map, m);
    return m;
  }
  // A quiet woven runner. Keep the carpet, its shape and its foley surface
  // but replace the oversized central glyph with repeatable loom motifs.
  function brocade(c) {
    const theatre=k===14 && n===1;
    c.save();
    c.fillStyle=theatre?'#4f2731':accent;c.fillRect(0,0,512,512);
    const wash=c.createLinearGradient(0,0,512,0);
    for(const [t,col] of [[0,'#150e178e'],[.28,'#b9957836'],[.47,'#1d111a14'],[.65,'#bd9b7430'],[1,'#120e1a89']])wash.addColorStop(t,col);
    c.fillStyle=wash;c.fillRect(0,0,512,512);
    for(let y=0;y<=512;y+=18)for(let x=0;x<=512;x+=29){
      const u=x+(y%36?14.5:0);
      c.fillStyle=theatre?'#d6b48438':'#dfba8925';
      c.beginPath();c.moveTo(u,y-6);c.quadraticCurveTo(u+7,y+1,u,y+5);
      c.quadraticCurveTo(u-7,y+1,u,y-6);c.fill();
    }
    for(const [i,col,b] of [[4,'#ae8954',2],[9,'#18121b',5],[24,'#ac8250',1],[29,'#d2a670',1],[36,'#281621',5],[41,'#e3b3728c',1]]){
      c.strokeStyle=col;c.lineWidth=b;c.strokeRect(i,i,512-i*2,512-i*2);
    }
    c.lineWidth=1.4;c.strokeStyle='#d0a872b6';
    for(let i=0;i<4;i++){
      for(let j=0;j<22;j++){
        const q=24+j*22;
        c.beginPath();c.moveTo(q,17);c.bezierCurveTo(q+5,8,q+16,25,q+22,17);c.stroke();
      }
      c.translate(512,0);c.rotate(Math.PI/2);
    }
    for(let i=0;i<512;i++){
      c.fillStyle=i%2?'#d9a57d0e':'#120c1415';c.fillRect(0,i,512,1);
    }
    c.restore();
  }
  let pat = matArt((c) => {
    if (!outside) {
      brocade(c);
      for (let i = 0; i < 7000; i++) {
        c.fillStyle = rand() > 0.5 ? '#0002' : '#fff1';
        c.fillRect(rand() * 512, rand() * 512, rand() * 8, 1);
      }
    } else {
      for (let i = 0; i < 290; i++) {
        c.fillStyle =
          k === 9 ? '#efecea99' : ['#e2a240ac', '#a14123ac', '#73502399', '#c8955288'][~~(rand() * 4)];
        c.beginPath();
        c.ellipse(rand() * 512, rand() * 512, rand() * 3 + 0.5, 1.2, rand() * 6, 0, 7);
        c.fill();
      }
    }
  });
  if (
    (outside || /객실|서재|거실|침실|응접|홀|사주실|사무실|베란다|저택|안방|다실|호텔/.test(rm.title)) &&
    !rm.voids?.length &&
    !rm.holes?.length &&
    !/바다|해변|수면|지붕|연못|터널|갱도|철길|선로|동굴|미로|숲길|묘소/.test(rm.title || '')
  ) {
    let broad = outside ? 1 : jp ? 0.27 : 0.44;
    let rug = mesh(new T.PlaneGeometry(W * broad, D * (outside ? 1 : 0.47)), pat, W * 0.5, 0.006, D * 0.53);
    rug.rotation.x = -Math.PI / 2;
    if(!outside)rug.userData.foley='carpet';
    pat.opacity = outside ? 0.95 : k===14&&n===1 ? .91 : .78;
  }
  const free = (x, z) =>
    !(rm.props || []).some((p) => p.at && Math.hypot(p.at[0] - x, p.at[1] - z) < 1.36) &&
    !(rm.buildings || []).some(
      (p) =>
        p.rect && x > p.rect[0] - 0.5 && x < p.rect[2] + 0.5 && z > p.rect[1] - 0.5 && z < p.rect[3] + 0.5,
    );
  if (k === 1 && rm.title === '정원과 떡갈나무 숲') {
    let metal = '#46544b',
      oak = '#65432e',
      stone = '#a89173';
    // Keep the solid south wall intact. The lattice carries no opening.
    box(10.45, 1.41, 10.536, 2.11, 2.14, 0.07, '#796448');
    box(10.45, 1.41, 10.58, 2.02, 2.05, 0.038, '#a5926d');
    for (let j = 0; j < 8; j++) {
      box(9.48 + j * 0.276, 1.4, 10.61, 0.045, 2.17, 0.05, oak);
      box(10.45, 0.44 + j * 0.276, 10.62, 2.05, 0.045, 0.047, oak);
    }
    for (let i = 0; i < 3; i++) {
      let stem = box(9.86 + i * 0.61, 1.31, 10.672, 0.043, 2.35, 0.038, '#4a452a');
      stem.rotation.z = (i - 1) * 0.16;
    }
    // Folded ivy blades on the lattice. A narrow ridge catches the light
    // without making the leaves read as orange fruit from the garden path.
    const blade = new T.BufferGeometry();
    blade.setAttribute('position', new T.Float32BufferAttribute([
      0,1,0, -.77,.6,.02, -1,.09,0, -.56,-.42,.03,
      0,-1.15,.08, .56,-.42,.03, 1,.09,0, .77,.6,.02, 0,.18,.49
    ],3));
    blade.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);
    blade.computeVertexNormals();
    let leaves = new T.InstancedMesh(blade, new T.MeshLambertMaterial({side:T.DoubleSide}), 126),
      dummy = new T.Object3D();
    for (let j = 0; j < 126; j++) {
      let a = j % 3,
        v = rand() * 2.13;
      dummy.position.set(
        9.83 + 0.62 * a + (1 - a) * 0.16 * (v - 1.1) + rand() * 0.49 - 0.22,
        0.39 + v,
        10.74 + rand() * 0.055,
      );
      dummy.scale.set(0.047 + rand() * 0.031, 0.083, 0.044);
      dummy.rotation.z = rand() * 2.5 - 1.25;
      dummy.updateMatrix();
      leaves.setMatrixAt(j, dummy.matrix);
      leaves.setColorAt(
        j,
        new T.Color(['#36462e', '#596038', '#635333', '#765237', '#475834'][~~(rand() * 5)]),
      );
    }
    leaves.raycast = () => {};
    g.add(leaves);
    box(10.45, 0.2, 10.735, 2.23, 0.39, 0.44, oak);
    for (let j = 0; j < 7; j++)
      box(9.54 + j * 0.305, 0.2, 10.97, 0.285, 0.37, 0.046, j % 2 ? '#916344' : '#845535');
    box(10.45, 0.418, 10.76, 2.33, 0.068, 0.49, '#623f2e');
    box(13.38, 2, 10.58, 0.14, 3.79, 0.14, metal);
    for (let y of [0.39, 1.84, 3.55]) box(13.38, y, 10.58, 0.22, 0.072, 0.2, '#272e2e');
    box(13.38, 0.17, 10.745, 0.17, 0.18, 0.48, metal);
    box(10.16, 3.72, 10.54, 7.59, 0.114, 0.19, metal);
    for (let j = 0; j < 7; j++) box(6.54, 0.68 + j * 0.47, 10.51, j % 2 ? 0.38 : 0.51, 0.438, 0.108, stone);
    for (let j = 0; j < 2; j++) {
      let x = 6.96 + j * 1.83;
      box(x, 1.93, 10.6, 0.094, 0.42, 0.27, metal);
      box(x, 1.95, 10.76, 0.214, 0.334, 0.21, '#edc98b');
      box(x, 2.14, 10.76, 0.285, 0.072, 0.265, metal);
      box(x, 1.766, 10.76, 0.237, 0.055, 0.236, metal);
    }
    // Flat outdoor details around the path, away from footprint coordinates.
    let paving = matArt((c) => {
      c.fillStyle = '#ad9473';
      c.fillRect(0, 0, 512, 512);
      for (let j = 0; j < 1800; j++) {
        c.fillStyle = ['#765e48', '#af997d', '#c5b293', '#8c765e'][~~(rand() * 4)];
        c.beginPath();
        c.ellipse(rand() * 512, rand() * 512, 5 + rand() * 5, 4, rand() * 3, 0, 7);
        c.fill();
      }
    });
    paving.opacity = 0.68;
    for (let [x, z, w, l, r] of [
      [7.84, 12.89, 1.44, 3.98, 0],
      [6.39, 13.09, 1.42, 2.9, 1.57],
      [4.97, 11.7, 1.42, 2.88, 0],
    ]) {
      let m = mesh(new T.PlaneGeometry(w, l), paving, x, 0.003, z);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = r;
    }
  }
  if (
    !outside && !rm.voids?.length && !rm.holes?.length &&
    /객실|서재|거실|침실|응접|홀|사주실|사무실|베란다|저택|다실|호텔|식당|하숙|사무소|하인 방|교수실|진료소|도서실|필기실|서양관|큰 방|탐정/.test(rm.title||"") &&
    W > 2.7 &&
    D > 2.4 &&
    !/동굴|갱도|천장 위|미로|열차|철길|골목|바위|지붕|화장터|덤프장|마당|권양장|펌프장|버스 정류장|커브 현장|발착소|터널/.test(
      rm.title,
    )
  ) {
    let base = jp ? '#57402f' : '#45332a';
    box(W / 2, 0.11, 0.019, W, 0.21, 0.037, base);
    box(W / 2, 0.87, 0.023, W, 0.051, 0.052, base);
    for (let i = 0; i < Math.min(20, Math.floor(W / 0.8)); i++)
      box(0.23 + i * 0.8, 0.505, 0.018, 0.034, 0.682, 0.034, base);
    let x = [0.86, W - 0.86, W * 0.48].find((x) => free(x, 0.14));
    if (x && H > 2.23) {
      let frame = matArt((c) => {
        c.fillStyle = '#483120';
        c.fillRect(0, 0, 512, 512);
        c.fillStyle = '#b59a63';
        c.fillRect(17, 17, 478, 478);
        c.fillStyle = '#c4b497';
        c.fillRect(23, 23, 466, 466);
        c.fillStyle = accent;
        c.fillRect(48, 48, 416, 416);
        c.fillStyle = '#c9b98d';
        c.beginPath();
        c.arc(322, 158, 52, 0, Math.PI * 2);
        c.fill();
        for (let j = 0; j < 3; j++) {
          c.fillStyle = ['#8a8069', '#615e4c', '#353931'][j];
          c.beginPath();
          c.moveTo(48, 464);
          for (let i = 0; i <= 26; i++)
            c.lineTo(48 + i * 16, 258 + j * 55 + Math.sin(i * 0.32 + j + k) * 44 + rand() * 20);
          c.lineTo(464, 464);
          c.fill();
        }
        for (let i = 0; i < 1600; i++) {
          c.fillStyle = '#100c0912';
          c.fillRect(48 + rand() * 410, 48 + rand() * 410, 4, 4);
        }
      });
      let art = mesh(new T.PlaneGeometry(0.88, 0.79), frame, x, 1.61, 0.04);
      art.material.transparent = false;
      art.material.depthWrite = true;
    }
  }

  if (!outside && W > 3 && D > 3 && !rm.voids?.length && !rm.holes?.length &&
      !/갱도|갱내|펌프장|수직갱|권양장|막장|천장 위|미로|바위|종유동|채광창|우물|묘소|열차|계단|자동차|축사|기관고/.test(rm.title||'')) {
    let glow = matArt((c) => {
      let grad = c.createRadialGradient(256, 256, 4, 256, 256, 254);
      grad.addColorStop(0, '#ffc98255');
      grad.addColorStop(1, '#f1b84b00');
      c.fillStyle = grad;
      c.fillRect(0, 0, 512, 512);
    });
    glow.blending = T.AdditiveBlending;
    let beam = mesh(new T.PlaneGeometry(W * 0.78, D * 0.82), glow, W * 0.32, 0.014, D * 0.5);
    beam.rotation.x = -Math.PI / 2;
    if (fp && /객실|서재|거실|침실|응접|홀|저택|호텔|식당|제임스|서양관/.test(rm.title||"")) {
      for (let x of [W * 0.17, W * 0.83]) {
        if (!free(x, 0.1)) continue;
        box(x, H * 0.69, 0.08, 0.13, 0.55, 0.13, '#704224');
        const shadeMaterial=new T.MeshBasicMaterial({color:0xffd38c});
        made.push(shadeMaterial);
        mesh(
          new T.CylinderGeometry(0.105, 0.17, 0.27, 8),
          shadeMaterial,
          x,
          H * 0.69,
          0.2,
        );
        mesh(new T.PlaneGeometry(2, 2), glow, x, H * 0.69, 0.29);
      }
    }
  }
};
