// 방의 논리: 캐릭터 이동·충돌·조사 대상 판정(칸 좌표). 그리기는 G.R3D 가 맡는다.
// 지도에서 '#'은 벽, '.'은 바닥. 벽 칸 위에 놓인 물건은 벽에 걸린 물건이 된다.
window.G = window.G || {};

G.Room = (() => {
  const RADIUS = 0.28;   // 캐릭터 반지름(칸)
  const SPEED = 3.0;     // 초당 칸
  const REACH = 0.75;    // 조사 가능한 거리(칸)
  let stage = null, st = null, onExamine = null;
  let near = null, target = null, stuck = 0;

  function setup(canvas) {
    G.R3D.init(canvas);
    G.R3D.onTap(onTap);
    window.addEventListener('resize', fit);
  }

  function start(stg, state, examineCb) {
    stage = stg; st = state; onExamine = examineCb;
    near = null; target = null;
    G.R3D.build(stg, state);
  }

  function stop() { stage = null; G.R3D.clear(); }
  function fit() { G.R3D.resize(); }

  const isWall = (x, y) => { const row = stage.map[y]; return !row || row[x] === undefined || row[x] === '#'; };

  function hitsRect(cx, cy, r, x, y, w, h) {
    const nx = Math.max(x, Math.min(cx, x + w));
    const ny = Math.max(y, Math.min(cy, y + h));
    return (cx - nx) ** 2 + (cy - ny) ** 2 < r * r;
  }

  function blocked(px, py) {
    for (let y = Math.floor(py - RADIUS); y <= Math.floor(py + RADIUS); y++)
      for (let x = Math.floor(px - RADIUS); x <= Math.floor(px + RADIUS); x++)
        if (isWall(x, y) && hitsRect(px, py, RADIUS, x, y, 1, 1)) return true;
    for (const o of stage.objects)
      if (o.solid !== false && hitsRect(px, py, RADIUS, o.x, o.y, o.w || 1, o.h || 1)) return true;
    return false;
  }

  function dist(o) {
    const nx = Math.max(o.x, Math.min(st.px, o.x + (o.w || 1)));
    const ny = Math.max(o.y, Math.min(st.py, o.y + (o.h || 1)));
    return Math.hypot(st.px - nx, st.py - ny);
  }

  const interactive = (o) => !o.deco;

  function update(dt, frozen) {
    if (!stage) return;
    let { x, y } = frozen ? { x: 0, y: 0 } : G.Input.dir();
    if (x || y) target = null;
    else if (target && !frozen) {
      if (target.obj && dist(target.obj) < REACH) {
        const o = target.obj; target = null; onExamine(o); return;
      }
      const dx = target.x - st.px, dy = target.y - st.py, d = Math.hypot(dx, dy);
      if (d < 0.08) target = null; else { x = dx / d; y = dy / d; }
    }
    if (x || y) {
      const len = Math.hypot(x, y); x /= len; y /= len;
      const step = Math.min(SPEED * dt, 0.25);
      const bx = st.px, by = st.py;
      if (!blocked(st.px + x * step, st.py)) st.px += x * step;
      if (!blocked(st.px, st.py + y * step)) st.py += y * step;
      st.face = Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up');
      if (target) {
        stuck = (Math.hypot(st.px - bx, st.py - by) < step * 0.2) ? stuck + dt : 0;
        if (stuck > 0.4) { target = null; stuck = 0; }
      }
    }
    near = null;
    let best = REACH;
    for (const o of stage.objects) {
      if (!interactive(o)) continue;
      const d = dist(o);
      if (d < best) { best = d; near = o; }
    }
  }

  function onTap(hit) {
    if (!stage || G.UI.blocking() || !hit) return;
    if (hit.obj) {
      const o = hit.obj;
      if (dist(o) < REACH) { onExamine(o); return; }
      target = { x: o.x + (o.w || 1) / 2, y: o.y + (o.h || 1) / 2, obj: o };
    } else if (hit.x !== undefined) target = { x: hit.x, y: hit.y, obj: null };
  }

  function draw(time) { if (stage) G.R3D.render(time, near); }

  return { setup, start, stop, fit, update, draw, get near() { return near; } };
})();
