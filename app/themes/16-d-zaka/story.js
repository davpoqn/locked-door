// 〈D언덕의 헌책방〉 시작 그림책 — 1924년 9월 초 무더운 밤, 도쿄 혼고의 언덕길 상점가 D언덕. 카페 창가에서 본 격자, 빈 가게의 책 도둑, 캄캄한 안방, 지켜보는 눈들, 엇갈린 증언, 남은 흔적, 질문, 탐정(나), 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기·결말은 그리지 않는다.
// 방의 답도 미리 보이지 않는다: 격자가 닫힌 시각과 그때 안방의 불(방 1), 가게 줄의 순서(방 2), 스위치 지문의 주인(방 4), 고바야시의 옷 빛깔(방 9).
G.registerStory('16-d-zaka', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, HEAD } = K;
  const LT = '#efe4cc', L = '#e9dfc8', WOOD = '#2a1f18', ROOF = '#1c1e25', SHOJI = '#ece6d4', AI = '#2c3e63', TATAMI = '#c2ae78', MARBLE = '#e8e6e0', BENT = '#4a2e1e', STRAW = '#b9a06a', CREAM = '#e6dfc8';
  const SPINE = ['#6b2a24', '#2a3550', '#34472f', '#5c3d24', '#d9c9a0', '#8a6a4c', '#a8916c', '#3a2e26', '#7a4a2a'];
  let seq = 0; const uid = (p) => `sb-dz-${p}${++seq}`;
  const n = (v) => Math.round(v * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;

  // ───────── 공통: 흐린 여름밤 하늘, 글씨 띠, 물음표, 손글씨 ─────────
  const DZ = `<defs>
    <linearGradient id="sb-dz-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1120"/><stop offset=".6" stop-color="#1c2238"/><stop offset="1" stop-color="#3a2f3c"/></linearGradient>
    <radialGradient id="sb-dz-haze"><stop offset="0" stop-color="#f6ebc8" stop-opacity=".5"/><stop offset="1" stop-color="#f6ebc8" stop-opacity="0"/></radialGradient>
    <radialGradient id="sb-dz-flame"><stop offset="0" stop-color="#fffbe8" stop-opacity="1"/><stop offset=".35" stop-color="#fff0b8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-dz-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9bccd" stop-opacity=".18"/><stop offset=".5" stop-color="#a9bccd" stop-opacity=".03"/><stop offset="1" stop-color="#a9bccd" stop-opacity=".14"/></linearGradient>
  </defs>`;
  const sky = (mx = 1330, my = 220, seed = 5) => {
    const r = rnd(seed);
    return `${DZ}<rect width="1600" height="900" fill="url(#sb-dz-sky)"/>${Array.from({ length: 16 }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(150 + r() * 260)}" r="${n(1 + r() * 1.6)}" fill="#fff7dd" opacity="${n(0.25 + r() * 0.4)}"/>`).join('')}
      ${mx ? `<circle cx="${mx}" cy="${my}" r="140" fill="url(#sb-dz-haze)"/><circle cx="${mx}" cy="${my}" r="40" fill="#f3e6c4" opacity=".92"/>` : ''}`;
  };
  const chip = (x, y, t, size = 26, fill = INK, color = PAPER) => { const w = t.length * size * 0.9 + 40; return `<rect x="${n(x - w / 2)}" y="${n(y - size * 0.95)}" width="${n(w)}" height="${n(size * 1.75)}" rx="4" fill="${fill}"/><text x="${x}" y="${n(y + size * 0.3)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${size}" fill="${color}">${t}</text>`; };
  const qmark = (x, y, r = 32) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${n(y + r * 0.42)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${n(r * 1.18)}" fill="${PAPER}">?</text>`;
  const pen = (x, y, t, size = 36, color = RED, rot = 0) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${color}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${t}</text>`;
  const note = (x, y, s, c = GOLD) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${s})" fill="${c}"><ellipse rx="10" ry="7" transform="rotate(-20)"/><rect x="6" y="-40" width="3.5" height="40"/><path d="M9.5 -40C20 -33 24 -24 17 -13C19 -24 15 -29 9.5 -31Z"/></g>`;

  // ───────── 장지문: 가운데 이중 세로 격자(격자 장지문) ─────────
  // st: 'open'(살 사이가 비었다) | 'closing'(반쯤 밀림) | 'closed'(틈이 모두 막힘). back: 살 틈 너머 빛깔(불빛을 드러내지 않게 늘 중간 갈색)
  function lattice(x, y, w, h, st, back = '#5a4632') {
    const k = 7, p = w / k, sw = p / 2, off = st === 'closed' ? sw : st === 'closing' ? sw * 0.5 : 0;
    let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${back}"/>`;
    for (let i = 0; i < k; i++) s += `<rect x="${n(x + i * p)}" y="${n(y)}" width="${n(sw)}" height="${n(h)}" fill="#b48a5c"/>`;
    if (off) for (let i = 0; i < k; i++) { const xx = x + i * p + off; s += `<rect x="${n(xx)}" y="${n(y)}" width="${n(Math.min(sw, x + w - xx))}" height="${n(h)}" fill="#9a7550"/>`; }
    return s + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="#6e5238" stroke-width="${n(Math.max(1.5, w * 0.03))}"/>`;
  }
  function shoji(x, y, w, h, st, back) {
    let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${SHOJI}"/>`;
    s += `<g stroke="#c9b48c" stroke-width="${n(Math.max(1, w * 0.014))}">${[1, 2].map((i) => `<path d="M${n(x + w * i / 3)} ${n(y)}V${n(y + h)}"/>`).join('')}${[1, 2, 3, 4, 5, 6].map((i) => `<path d="M${n(x)} ${n(y + h * i / 7)}H${n(x + w)}"/>`).join('')}</g>`;
    s += lattice(x + w * 0.1, y + h * 0.42, w * 0.8, h * 0.24, st, back);
    s += `<rect x="${n(x)}" y="${n(y + h * 0.86)}" width="${n(w)}" height="${n(h * 0.14)}" fill="#d4b88c"/><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="#a07a50" stroke-width="${n(Math.max(2, w * 0.05))}"/>`;
    return s;
  }

  // ───────── 헌책방 가게 안(앞에서 들여다본 모습): 천장까지 책장, 가운데 책 받침대, 안쪽 오른편 가게 보는 자리와 장지문 ─────────
  const shojiBox = (x, y, w, h) => { const bx = x + w * 0.15, bw = w * 0.7, by = y + h * 0.05, bh = h * 0.73; return { x: bx + bw * 0.64, y: by + bh * 0.1, w: bw * 0.16, h: bh * 0.74 }; };
  function bookShop(x, y, w, h, o = {}) {
    const r = rnd(o.seed || 11), id = uid('bs');
    const bx = x + w * 0.15, bw = w * 0.7, by = y + h * 0.05, bh = h * 0.73, fy = by + bh, bk = h * 0.024;
    let s = `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath><g clip-path="url(#${id})">`;
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#6b4a2e"/>`;
    s += `<path d="M${n(x)} ${n(y + h)}L${n(bx)} ${n(fy)}L${n(bx + bw)} ${n(fy)}L${n(x + w)} ${n(y + h)}Z" fill="#9c8766"/>`;
    s += `<rect x="${n(bx)}" y="${n(by)}" width="${n(bw)}" height="${n(bh)}" fill="#4e3824"/>`;
    const rows = 5, rh = bh / rows;
    const shelf = (sx, sw) => {
      let t = '';
      for (let k = 0; k < rows; k++) {
        const base = by + (k + 1) * rh - Math.max(2, rh * 0.07);
        t += `<rect x="${n(sx)}" y="${n(base)}" width="${n(sw)}" height="${n(Math.max(2, rh * 0.07))}" fill="#2e2016"/>`;
        let cx = sx + 1;
        for (;;) { const bwid = bk * (0.7 + r() * 0.9); if (cx + bwid > sx + sw - 1) break; const bh2 = rh * (0.6 + r() * 0.3); t += `<rect x="${n(cx)}" y="${n(base - bh2)}" width="${n(bwid * 0.88)}" height="${n(bh2)}" fill="${SPINE[Math.floor(r() * SPINE.length)]}"/>`; cx += bwid; }
      }
      return t;
    };
    s += shelf(bx + 2, bw * 0.6) + shelf(bx + bw * 0.83, bw * 0.17 - 2);
    // 옆 책장(원근)
    const side = (ox, ix) => {
      let t = ''; const N = 12;
      const P = (u, f) => [ox + (ix - ox) * u, lerp(lerp(y, by, u), lerp(y + h, fy, u), f)];
      for (let k = 0; k < 6; k++) {
        for (let i = 0; i < N; i++) {
          const f = 0.6 + r() * 0.32, u0 = i / N, u1 = (i + 1) / N, b0 = (k + 1) / 6 - 0.012;
          const [xa, ya] = P(u0, b0), [xb, yb] = P(u1, b0), [, ta] = P(u0, b0 - f / 6), [, tb] = P(u1, b0 - f / 6);
          t += `<path d="M${n(xa)} ${n(ta)}L${n(xb)} ${n(tb)}L${n(xb)} ${n(yb)}L${n(xa)} ${n(ya)}Z" fill="${SPINE[Math.floor(r() * SPINE.length)]}"/>`;
        }
        const [xa, ya] = P(0, (k + 1) / 6), [xb, yb] = P(1, (k + 1) / 6);
        t += `<path d="M${n(xa)} ${n(ya)}L${n(xb)} ${n(yb)}" stroke="#2e2016" stroke-width="${n(Math.max(2, h * 0.012))}"/>`;
      }
      return t;
    };
    s += side(x, bx) + side(x + w, bx + bw);
    // 가게 보는 자리(다다미 반 장 높이의 단)와 장지문
    const sb = shojiBox(x, y, w, h);
    s += `<rect x="${n(bx + bw * 0.6)}" y="${n(by)}" width="${n(bw * 0.23)}" height="${n(bh)}" fill="#3a2a1c"/>`;
    s += shoji(sb.x, sb.y, sb.w, sb.h, o.st || 'closed');
    s += `<rect x="${n(bx + bw * 0.61)}" y="${n(sb.y + sb.h)}" width="${n(bw * 0.21)}" height="${n(fy - sb.y - sb.h)}" fill="#2e2016"/><rect x="${n(bx + bw * 0.61)}" y="${n(sb.y + sb.h - 2)}" width="${n(bw * 0.21)}" height="${n(Math.max(3, bh * 0.02))}" fill="${TATAMI}"/>`;
    s += `<rect x="${n(sb.x + sb.w * 0.1)}" y="${n(sb.y + sb.h - bh * 0.07)}" width="${n(sb.w * 0.55)}" height="${n(bh * 0.07)}" fill="#2e2016"/>`;
    // 가운데 책 받침대
    s += `<rect x="${n(x + w * 0.36)}" y="${n(y + h * 0.84)}" width="${n(w * 0.28)}" height="${n(h * 0.12)}" fill="#3a2818"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${n(x + w * (0.37 + i * 0.029))}" y="${n(y + h * (0.815 + (i % 3) * 0.008))}" width="${n(w * 0.026)}" height="${n(h * 0.03)}" fill="${SPINE[(i * 4 + 1) % SPINE.length]}"/>`;
    // 법랑 갓 전등
    s += `<circle cx="${n(x + w / 2)}" cy="${n(y + h * 0.18)}" r="${n(h * 0.62)}" fill="url(#sb-lamp)" opacity=".45"/><path d="M${n(x + w / 2)} ${n(y)}V${n(y + h * 0.13)}" stroke="#1b1512" stroke-width="${n(Math.max(1.5, h * 0.006))}"/>
      <path d="M${n(x + w / 2 - h * 0.06)} ${n(y + h * 0.15)}L${n(x + w / 2 + h * 0.06)} ${n(y + h * 0.15)}L${n(x + w / 2 + h * 0.025)} ${n(y + h * 0.125)}L${n(x + w / 2 - h * 0.025)} ${n(y + h * 0.125)}Z" fill="#f0efe8"/><circle cx="${n(x + w / 2)}" cy="${n(y + h * 0.165)}" r="${n(h * 0.018)}" fill="#fff4d6"/>`;
    return s + '</g>';
  }
  // 다른 가게(무엇을 파는지 알 수 없게, 불빛과 물건 그림자만)
  function goods(x, y, w, h, seed = 3) {
    const r = rnd(seed), id = uid('gd');
    let s = `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath><g clip-path="url(#${id})"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#d59f55"/>
      <rect x="${n(x + w * 0.08)}" y="${n(y + h * 0.08)}" width="${n(w * 0.84)}" height="${n(h * 0.62)}" fill="#9a6a38"/>`;
    for (let k = 0; k < 2; k++) {
      const sy = y + h * (0.32 + k * 0.24);
      s += `<rect x="${n(x + w * 0.08)}" y="${n(sy)}" width="${n(w * 0.84)}" height="3" fill="#5a3c22"/>`;
      let cx = x + w * 0.1;
      while (cx < x + w * 0.86) { const iw = w * (0.05 + r() * 0.06), ih = h * (0.07 + r() * 0.09); s += r() < 0.5 ? `<rect x="${n(cx)}" y="${n(sy - ih)}" width="${n(iw * 0.8)}" height="${n(ih)}" fill="#5a3c22"/>` : `<ellipse cx="${n(cx + iw * 0.4)}" cy="${n(sy - ih / 2)}" rx="${n(iw * 0.4)}" ry="${n(ih / 2)}" fill="#6b4a2a"/>`; cx += iw; }
    }
    s += `<rect x="${n(x)}" y="${n(y + h * 0.74)}" width="${n(w)}" height="${n(h * 0.26)}" fill="#4a3020"/><circle cx="${n(x + w / 2)}" cy="${n(y + h * 0.2)}" r="${n(h * 0.7)}" fill="url(#sb-lamp)" opacity=".45"/></g>`;
    return s;
  }
  // 2층 가게집(다이쇼의 언덕길 셋집 가게 줄): x 왼쪽, b 바닥, w 너비
  function machiya(x, b, w, o = {}) {
    const h1 = o.h1 || 170, h2 = o.h2 || 110, t1 = b - h1, t2 = t1 - h2;
    const ox = x + 12, ow = w - 24, oy = t1 + 24, oh = b - oy;
    let s = `<g filter="url(#sb-cut)"><rect x="${n(x)}" y="${n(t2)}" width="${n(w)}" height="${n(h1 + h2)}" fill="${o.wall || WOOD}"/>
      <path d="M${n(x - 18)} ${n(t2 + 4)}L${n(x + w + 18)} ${n(t2 + 4)}L${n(x + w - 4)} ${n(t2 - 44)}L${n(x + 4)} ${n(t2 - 44)}Z" fill="${ROOF}"/><rect x="${n(x)}" y="${n(t2 - 52)}" width="${n(w)}" height="10" fill="#14151a"/></g>`;
    for (let xx = x + 8; xx < x + w - 4; xx += 16) s += `<path d="M${n(xx)} ${n(t2 - 42)}L${n(xx + (xx - x - w / 2) * 0.08)} ${n(t2 + 2)}" stroke="#2c2e37" stroke-width="3"/>`;
    // 2층 창: 붙박이 세로 격자
    const wx = x + w * 0.14, ww = w * 0.72, wy = t2 + 16, wh = h2 - 44;
    s += `<rect x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}" fill="${o.up ? '#8a6a40' : '#141823'}"/>`;
    if (o.blind) s += `<rect x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh * 0.8)}" fill="#7a6a4a" opacity=".85"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${n(wx)} ${n(wy + wh * 0.13 * (i + 1))}H${n(wx + ww)}" stroke="#5a4a30" stroke-width="2"/>`).join('')}`;
    for (let xx = wx + 3; xx < wx + ww - 2; xx += 9) s += `<rect x="${n(xx)}" y="${n(wy)}" width="4" height="${n(wh)}" fill="${WOOD}"/>`;
    s += `<rect x="${n(wx - 4)}" y="${n(wy + wh)}" width="${n(ww + 8)}" height="6" fill="#3a2a1e"/>`;
    // 아래층 가게 앞
    if (o.shut) s += `<rect x="${n(ox)}" y="${n(oy)}" width="${n(ow)}" height="${n(oh)}" fill="#3a2c22"/>${Array.from({ length: Math.floor(ow / 22) }, (_, i) => `<path d="M${n(ox + 22 * (i + 1))} ${n(oy)}V${n(b)}" stroke="#241a13" stroke-width="3"/>`).join('')}`;
    else s += o.inner ? o.inner(ox, oy, ow, oh) : goods(ox, oy, ow, oh, o.seed || 3);
    s += `<rect x="${n(x)}" y="${n(t1)}" width="12" height="${n(h1)}" fill="#3a2a1e"/><rect x="${n(x + w - 12)}" y="${n(t1)}" width="12" height="${n(h1)}" fill="#3a2a1e"/>`;
    if (o.noren) { const nw = ow / 3; s += Array.from({ length: 3 }, (_, k) => `<rect x="${n(ox + k * nw + 2)}" y="${n(oy)}" width="${n(nw - 4)}" height="${n(oh * 0.3)}" fill="${o.noren}"/>`).join(''); }
    // 차양
    s += `<g filter="url(#sb-cut)"><path d="M${n(x - 14)} ${n(t1 + 26)}L${n(x + w + 14)} ${n(t1 + 26)}L${n(x + w + 4)} ${n(t1 - 6)}L${n(x - 4)} ${n(t1 - 6)}Z" fill="${ROOF}"/></g>`;
    if (o.lantern) { const lx = x + w - 34, ly = t1 + 52; s += `<circle cx="${n(lx)}" cy="${n(ly)}" r="60" fill="url(#sb-lamp)" opacity=".6"/><path d="M${n(lx)} ${n(t1 + 26)}V${n(ly - 22)}" stroke="${INK}" stroke-width="2"/><rect x="${n(lx - 10)}" y="${n(ly - 24)}" width="20" height="5" fill="${INK}"/><ellipse cx="${n(lx)}" cy="${n(ly)}" rx="15" ry="20" fill="#eaa94c"/><rect x="${n(lx - 10)}" y="${n(ly + 19)}" width="20" height="5" fill="${INK}"/>`; }
    return s;
  }

  // ───────── 사람: 유카타·기모노·하카마 실루엣(발끝 0, 키 1, 앞모습) ─────────
  const SLV = {
    down: { r: 'M.1 -.815L.195 -.795L.21 -.53Q.2 -.505.17 -.51L.118 -.53Z' },
    fan: { r: 'M.1 -.815L.2 -.785L.215 -.64Q.2 -.615.17 -.625L.12 -.66Z', arm: 'M.165 -.64L.15 -.72', hand: [0.15, -0.725], fan: true },
    book: { r: 'M.1 -.815L.19 -.79L.175 -.6Q.15 -.575.12 -.6Z', both: true, book: true },
    under: { r: 'M.1 -.815L.195 -.795L.21 -.53Q.2 -.505.17 -.51L.118 -.53Z', tuck: true },
    shock: { r: 'M.1 -.82L.19 -.92L.24 -.8L.16 -.75Z', arm: 'M.11 -.8L.2 -.9L.19 -1.03', hand: [0.19, -1.04], both: true },
    reach: { r: 'M.085 -.83L.12 -1.0L.19 -.88L.15 -.79Z', arm: 'M.1 -.8L.11 -.97L.12 -1.12', hand: [0.12, -1.13] },
    point: { r: 'M.1 -.81L.27 -.75L.26 -.63Q.21 -.6.16 -.64L.11 -.7Z', arm: 'M.1 -.79L.24 -.74L.35 -.72', hand: [0.355, -0.72] },
  };
  const HAT = {
    messy: '<circle cx="-.058" cy="-.955" r=".036"/><circle cx="-.025" cy="-.988" r=".036"/><circle cx=".018" cy="-.992" r=".035"/><circle cx=".056" cy="-.965" r=".032"/><circle cx=".074" cy="-.928" r=".024"/><circle cx="-.078" cy="-.915" r=".026"/><circle cx="-.09" cy="-.96" r=".016"/><circle cx=".045" cy="-1.02" r=".014"/>',
    short: '<path d="M-.066 -.93Q-.064 -.99 0 -.992Q.064 -.99.066 -.93Q.03 -.96 0 -.958Q-.03 -.96-.066 -.93Z"/>',
    cap: `<path d="M-.072 -.935L-.078 -.997L.078 -.997L.072 -.935Z"/><path d="M.03 -.942L.128 -.93L.122 -.918L.03 -.926Z"/><circle cx="0" cy="-.968" r=".012" fill="${GOLD}"/>`,
    boater: `<rect x="-.062" y="-1.022" width=".124" height=".07" fill="${STRAW}"/><rect x="-.062" y="-.988" width=".124" height=".018" fill="#2a2018"/><ellipse cx="0" cy="-.952" rx=".125" ry=".018" fill="${STRAW}"/>`,
    police: `<path d="M-.07 -.94L-.086 -1.0Q0 -1.035.086 -1.0L.07 -.94Z"/><path d="M.0 -.945L.115 -.93L.105 -.918L0 -.93Z"/><circle cx="0" cy="-.985" r=".013" fill="${GOLD}"/>`,
    bun: `<ellipse cx="0" cy="-.94" rx=".086" ry=".046"/><ellipse cx="0" cy="-.997" rx=".058" ry=".04"/><path d="M.03 -1.02L.1 -1.06" stroke="${LT}" stroke-width=".009"/><circle cx=".1" cy="-1.06" r=".011" fill="${LT}"/>`,
    hachi: `<rect x="-.068" y="-.952" width=".136" height=".024" fill="${LT}"/><path d="M-.066 -.945L-.11 -.97L-.105 -.93Z" fill="${LT}"/>`,
    bald: '',
  };
  function wa(o) {
    const { x, y, h, flip = false, color = INK, rot = 0, kind = 'man', pose = 'down', hat = 'short', hakama, stripes, obi, cane, op = 1 } = o;
    const W = kind === 'woman', P = SLV[pose] || SLV.down, Q = P.both ? P : SLV.down;
    const body = W ? 'M-.045 -.85C-.09 -.845-.112 -.82-.115 -.78L-.1 -.3L-.082 -.03L.082 -.03L.1 -.3L.115 -.78C.112 -.82.09 -.845.045 -.85Z'
      : 'M-.05 -.85C-.1 -.845-.128 -.82-.132 -.775L-.115 -.3L-.098 -.035L.098 -.035L.115 -.3L.132 -.775C.128 -.82.1 -.845.05 -.85Z';
    const armS = (d, m) => `<path d="${d}" ${m ? 'transform="scale(-1 1)" ' : ''}stroke="${color}" stroke-width=".045" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    let s = `<path d="${body}"/>`;
    if (stripes) { const id = uid('st'); s += `<clipPath id="${id}"><path d="${body}"/><path d="${P.r}"/><path d="${Q.r}" transform="scale(-1 1)"/></clipPath><g clip-path="url(#${id})" stroke="${stripes}" stroke-width=".022">${[-0.22, -0.17, -0.12, -0.07, -0.02, 0.03, 0.08, 0.13, 0.18, 0.23, 0.28].map((v) => `<path d="M${v} -.95V0"/>`).join('')}</g>`; }
    s += `<path d="M-.045 -.85L.015 -.68L.045 -.85" stroke="${LT}" stroke-width=".012" fill="none" opacity=".5"/>`;
    s += W ? `<rect x="-.11" y="-.65" width=".22" height=".1" fill="${obi || '#8a6a3c'}"/><path d="M-.11 -.6H.11" stroke="${LT}" stroke-width=".008" opacity=".55"/>` : `<rect x="-.12" y="-.6" width=".24" height=".04" fill="${obi || '#4a3a2c'}"/>`;
    if (hakama) s += `<path d="M-.118 -.57L-.168 -.035L.168 -.035L.118 -.57Z" fill="${hakama}"/><g stroke="#6b5b4c" stroke-width=".007" opacity=".7"><path d="M-.06 -.56L-.085 -.04M0 -.5V-.04M.06 -.56L.085 -.04"/></g>`;
    s += '<rect x="-.075" y="-.035" width=".06" height=".017"/><rect x=".015" y="-.035" width=".06" height=".017"/><rect x="-.07" y="-.018" width=".012" height=".018"/><rect x="-.03" y="-.018" width=".012" height=".018"/><rect x=".02" y="-.018" width=".012" height=".018"/><rect x=".06" y="-.018" width=".012" height=".018"/>';
    s += `<rect x="-.022" y="-.878" width=".044" height=".036"/><circle cy="-.915" r="${W ? 0.058 : 0.064}"/>${HAT[hat] || ''}`;
    if (P.arm) s += armS(P.arm) + (P.both ? armS(P.arm, true) : '');
    if (P.hand) s += `<circle cx="${P.hand[0]}" cy="${P.hand[1]}" r=".022"/>`;
    if (P.both && P.hand) s += `<circle cx="${-P.hand[0]}" cy="${P.hand[1]}" r=".022"/>`;
    s += `<path d="${P.r}"/><path d="${Q.r}" transform="scale(-1 1)"/>`;
    if (stripes) { const id = uid('st'); s += `<clipPath id="${id}"><path d="${P.r}"/><path d="${Q.r}" transform="scale(-1 1)"/></clipPath><g clip-path="url(#${id})" stroke="${stripes}" stroke-width=".022">${[-0.27, -0.22, -0.17, -0.12, 0.13, 0.18, 0.23, 0.28, 0.33].map((v) => `<path d="M${v} -1.1V-.4"/>`).join('')}</g>`; }
    if (!P.arm && !P.both) s += '<circle cx=".165" cy="-.5" r=".021"/>';
    if (!P.both) s += '<circle cx="-.165" cy="-.5" r=".021"/>';
    if (P.fan) s += `<path d="M.15 -.72L.172 -.79" stroke="${color}" stroke-width=".014"/><circle cx=".185" cy="-.83" r=".056" fill="${o.fan || '#d8ccae'}" stroke="${color}" stroke-width=".008"/><path d="M.185 -.83L.15 -.86M.185 -.83L.2 -.88M.185 -.83L.235 -.84" stroke="${color}" stroke-width=".005" opacity=".5"/>`;
    if (P.book) s += `<rect x="-.075" y="-.665" width=".15" height=".1" fill="${LT}" transform="rotate(-6)"/><circle cx="-.075" cy="-.6" r=".022"/><circle cx=".075" cy="-.6" r=".022"/>`;
    if (P.tuck) s += `<rect x=".15" y="-.73" width=".055" height=".16" fill="${LT}" transform="rotate(-12 .177 -.65)"/>`;
    if (cane) s += `<path d="M.165 -.5L.235 0" stroke="${color}" stroke-width=".016"/>`;
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${flip ? -h : h} ${h})" fill="${color}"${op < 1 ? ` opacity="${op}"` : ''} filter="url(#sb-cut)">${s}</g>`;
  }
  // 양복 차림(경찰·노점 장수): 키트의 person 위에 모자를 덧그린다
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}">${inner}</g>`;
  // 의자에 앉은 옆모습(오른쪽을 본다): 휜 나무 의자, 기모노와 하카마
  function seatP(o) {
    const { x, y, h, flip = false, color = INK, hair = 'short' } = o;
    const ch = `<g stroke="${BENT}" stroke-width=".018" fill="none" stroke-linecap="round"><path d="M-.11 -.28L-.13 0M.1 -.28L.12 0M-.02 -.28L-.03 0"/><path d="M-.1 -.3Q-.15 -.48-.13 -.64Q-.1 -.7-.07 -.64Q-.09 -.48-.06 -.3"/><ellipse cx="0" cy="-.13" rx=".11" ry=".012"/></g><rect x="-.13" y="-.305" width=".25" height=".025" rx=".01" fill="${BENT}"/>`;
    const hairs = hair === 'messy' ? '<circle cx="-.02" cy="-.79" r=".035"/><circle cx=".025" cy="-.8" r=".033"/><circle cx="-.045" cy="-.76" r=".03"/><circle cx=".06" cy="-.78" r=".024"/>'
      : '<path d="M-.045 -.74Q-.04 -.805.025 -.8Q.075 -.795.085 -.75Q.05 -.775.0 -.768Q-.02 -.74-.045 -.72Z"/>';
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${flip ? -h : h} ${h})" fill="${color}" filter="url(#sb-cut)">${ch}
      <path d="M-.085 -.3L-.08 -.58Q-.07 -.65-.02 -.66L.03 -.66Q.075 -.65.075 -.58L.07 -.4L.09 -.37L.2 -.37Q.235 -.365.235 -.33L.258 -.035L.128 -.035L.148 -.3L-.06 -.285Z"/>
      <rect x="-.002" y="-.69" width=".044" height=".04"/><circle cx=".02" cy="-.735" r=".062"/>${hairs}
      <path d="M.02 -.62L.08 -.47L.2 -.48" stroke="${color}" stroke-width=".045" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-.01 -.63L.06 -.46L.16 -.47L.15 -.39Q.1 -.36.05 -.38L-.01 -.48Z"/><circle cx=".205" cy="-.48" r=".021"/>
      <path d="M.0 -.66L.06 -.56" stroke="${LT}" stroke-width=".01" opacity=".55"/>
      <rect x=".13" y="-.035" width=".12" height=".018"/><rect x=".14" y="-.017" width=".015" height=".017"/><rect x=".22" y="-.017" width=".015" height=".017"/></g>`;
  }
  // 지붕 빨래대에 앉아 퉁소를 부는 옆모습(y = 앉은 바닥)
  function fluteP(o) {
    const { x, y, h, color = INK } = o;
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${h})" fill="${color}" filter="url(#sb-cut)">
      <path d="M-.085 -.06L-.08 -.34Q-.07 -.41-.02 -.42L.03 -.42Q.075 -.41.075 -.34L.07 -.12Z"/><path d="M-.13 -.13L.17 -.13Q.215 -.11.2 -.04L.18 0L-.14 0Q-.16 -.07-.13 -.13Z"/>
      <rect x="-.002" y="-.45" width=".044" height=".04"/><circle cx=".02" cy="-.49" r=".062"/><path d="M-.045 -.5Q-.04 -.565.025 -.56Q.075 -.555.085 -.51Q.05 -.535.0 -.528Q-.02 -.5-.045 -.48Z"/>
      <path d="M.08 -.47L.31 -.2" stroke="#b39a5e" stroke-width=".022" stroke-linecap="round"/>
      <path d="M.03 -.38L.06 -.27L.146 -.385M.02 -.38L.11 -.23L.223 -.293" stroke="${color}" stroke-width=".042" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M.0 -.39L.07 -.26L.1 -.2L.04 -.18Z"/></g>`;
  }

  // ───────── 옆얼굴 카메오(200×240 상자, 오른쪽을 본다) ─────────
  const COLLAR = `<path d="M84 184C104 200 126 218 148 240" stroke="${L}" stroke-width="9" fill="none" opacity=".75"/>`;
  const PR = {
    // 아케치: 길고 엉킨 머리, 굵은 줄무늬 유카타
    t16_akechi: `<path d="${HEAD}"/><path d="M60 130C44 112 44 88 54 74C46 54 62 32 84 32C90 14 114 8 130 18C146 8 168 20 168 40C182 46 182 66 172 76C168 88 158 90 150 88C148 74 138 66 124 68C114 82 102 92 94 100C90 110 88 120 90 132C80 128 70 128 60 130Z"/>
      <circle cx="56" cy="58" r="13"/><circle cx="178" cy="54" r="9"/><circle cx="44" cy="98" r="10"/><circle cx="108" cy="10" r="9"/>
      <g fill="#6b5b4c"><rect x="74" y="206" width="11" height="34"/><rect x="100" y="204" width="11" height="36"/><rect x="126" y="200" width="11" height="40"/><rect x="152" y="208" width="11" height="32"/></g>${COLLAR}`,
    // 헌책방 안주인: 둥글게 틀어 올린 머리, 빗과 비녀
    t16_okami: `<path d="${HEAD}"/><path d="M62 132C46 92 64 48 104 36C134 28 160 40 166 66C150 60 128 60 112 70C98 80 90 96 88 116C86 126 80 132 62 132Z"/>
      <ellipse cx="138" cy="48" rx="30" ry="18"/><ellipse cx="98" cy="30" rx="32" ry="21"/><ellipse cx="62" cy="122" rx="20" ry="22"/>
      <path d="M78 44Q98 24 122 36" stroke="${L}" stroke-width="5" fill="none"/><path d="M104 30L84 14" stroke="${L}" stroke-width="4"/><circle cx="84" cy="14" r="6" fill="${L}"/>${COLLAR}`,
    // 헌책방 주인: 가냘픈 젊은 사내, 단정한 머리
    t16_shujin: `<path d="${HEAD}"/><path d="M66 118C60 72 86 40 122 38C146 38 162 52 165 70C142 62 112 64 94 76C82 86 76 100 78 120Z"/><path d="M118 40C126 50 130 56 140 60" stroke="${L}" stroke-width="2.5" fill="none" opacity=".6"/>${COLLAR}`,
    // 아사히야 주인: 짧게 깎은 머리에 머리띠
    t16_asahiya: `<path d="${HEAD}"/><path d="M68 106C66 66 92 42 124 42C146 42 160 54 164 70C140 64 114 66 96 76C84 84 76 94 76 108Z"/>
      <path d="M70 90C100 76 140 72 166 78L166 92C140 86 104 90 72 104Z" fill="${L}"/><path d="M72 96L50 88L56 108Z" fill="${L}"/>${COLLAR}`,
    // 버선 가게 안주인: 수수하게 틀어 올린 머리, 부채
    t16_tabiya: `<path d="${HEAD}"/><path d="M64 128C48 90 66 46 106 40C136 36 160 48 164 68C142 60 116 62 100 74C88 86 84 104 86 124C80 128 72 130 64 128Z"/><circle cx="66" cy="74" r="24"/>${COLLAR}
      <path d="M150 238L164 206" stroke="#5a4a38" stroke-width="5"/><ellipse cx="172" cy="184" rx="34" ry="36" fill="#cdbf9c" stroke="${INK}" stroke-width="3"/><path d="M172 184L150 160M172 184L172 150M172 184L196 160M172 184L204 186M172 184L142 190" stroke="#8a7a5c" stroke-width="2"/>`,
    // 시계방 주인: 벗어진 머리, 눈에 낀 확대경, 콧수염
    t16_tokeiya: `<path d="${HEAD}"/><path d="M64 132C54 108 58 88 70 76C76 94 84 110 94 124Z"/><path d="M156 128C164 132 174 134 180 130C176 138 166 139 157 134Z"/>
      <rect x="144" y="84" width="24" height="26" rx="4" transform="rotate(-10 156 97)"/><circle cx="162" cy="97" r="10" fill="none" stroke="${L}" stroke-width="3"/>${COLLAR}`,
    // 과자 가게 안주인: 머리에 쓴 수건
    t16_kashiya: `<path d="${HEAD}"/><path d="M60 122C50 74 74 36 114 34C144 32 164 50 168 74L150 70C130 62 108 66 96 80C86 94 84 112 86 128Z" fill="#d8d0bc"/><path d="M62 112L40 104L48 130Z" fill="#d8d0bc"/>${COLLAR}`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c');
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${L}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${n(cx - 118 * s)} ${n(cy - 112 * s)}) scale(${s})" fill="${INK}">${PR[key]}</g></g>
      <rect x="${cx - 130}" y="${n(cy + ry + 22)}" width="260" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${n(cy + ry + 56)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${PAPER}">${name}</text>
      <text x="${cx}" y="${n(cy + ry + 104)}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${line}</text></g>`;
  }
  const tie2 = (x1, y1, x2, y2, label, dashed) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = 40 + label.length * 25;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${dashed ? RED : INK}" stroke-width="5" ${dashed ? 'stroke-dasharray="14 12"' : ''}/>
      <rect x="${mx - w / 2}" y="${my - 25}" width="${w}" height="50" rx="25" fill="${dashed ? RED : INK}"/><text x="${mx}" y="${my + 9}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}">${label}</text>`;
  };
  const paperBg = `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>`;

  // ───────── 카페 하쿠바이켄: 창 너머 길 건너 헌책방 ─────────
  function opposite(b, shopX, shopW, h1, h2, st) {
    return `${machiya(shopX - 300, b, 300, { h1: h1 - 30, h2: h2 - 10, seed: 31, noren: '#5c3d24' })}${machiya(shopX + shopW, b, 300, { h1: h1 - 30, h2: h2 - 10, seed: 37, lantern: true })}
      ${machiya(shopX, b, shopW, { h1, h2, inner: (a, c, d, e) => bookShop(a, c, d, e, { seed: 23, st }) })}`;
  }
  // 유리에 뒤집혀 비치는 금박 글씨(안에서 본 모습)
  const mirrorText = (x, y, t, size) => `<text transform="translate(${x} ${y}) scale(-1 1)" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${size}" fill="${GOLD}" opacity=".9" stroke="#6e5420" stroke-width="1">${t}</text>`;
  const glass = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sb-dz-glass)"/><path d="M${x + w * 0.15} ${y + h}L${x + w * 0.55} ${y}M${x + w * 0.3} ${y + h}L${x + w * 0.7} ${y}" stroke="#ffffff" stroke-width="10" opacity=".05"/>`;
  const tumbler = (x, y, full, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -74L16 -74L13 0L-13 0Z" fill="#cfd8d2" opacity=".55"/>${full ? '<path d="M-15 -56L15 -56L13 0L-13 0Z" fill="#3a2416"/><rect x="-9" y="-62" width="10" height="10" fill="#eef3f0" opacity=".8" transform="rotate(12 -4 -57)"/><path d="M6 -98L2 -40" stroke="#efe4cc" stroke-width="3"/>' : '<path d="M-13.4 -8L13.4 -8L13 0L-13 0Z" fill="#3a2416"/>'}<path d="M-16 -74L16 -74L13 0L-13 0Z" fill="none" stroke="#8a9a94" stroke-width="2"/></g>`;
  function hanging(x, y0, y1, glow = 0.7) {
    return `<circle cx="${x}" cy="${y1 + 10}" r="230" fill="url(#sb-lamp)" opacity="${glow}"/><path d="M${x} ${y0}V${y1 - 26}" stroke="${INK}" stroke-width="3"/><path d="M${x - 54} ${y1 - 6}Q${x} ${y1 + 40} ${x + 54} ${y1 - 6}Q${x} ${y1 - 34} ${x - 54} ${y1 - 6}Z" fill="#f4efe2"/><rect x="${x - 8}" y="${y1 - 30}" width="16" height="14" fill="#b08d4a"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '손님이 책을 품에 넣고 헌책방을 나섰다. 안주인은 어째서 그를 불러 세우지 않았을까?', dark: true, svg: () => {
      const ground = (x) => 596 + x * 0.085, r = rnd(41);
      const H = [[-40, 240, { noren: AI, seed: 3 }], [200, 225, { shut: true }], [425, 235, { lantern: true, seed: 5 }], [660, 280, { book: true }], [940, 225, { noren: '#5c3d24', seed: 9 }], [1165, 235, { blind: true, up: true, seed: 13 }], [1400, 240, { lantern: true, seed: 17 }]];
      let far = '';
      for (let i = 0; i < 13; i++) { const x = i * 135 - 40, top = 392 + i * 9 + r() * 30; far += `<path d="M${n(x)} 760V${n(top + 26)}L${n(x + 14)} ${n(top)}H${n(x + 126)}L${n(x + 140)} ${n(top + 26)}V760Z"/>`; if (r() < 0.6) far += `<rect x="${n(x + 40 + r() * 50)}" y="${n(top + 40)}" width="14" height="10" fill="#c9a45a" opacity=".45"/>`; }
      let road = 'M0 900', houses = '', glow = '', gut = '';
      H.forEach(([x, w, o]) => {
        const b = Math.round(ground(x + w / 2));
        road += `L${Math.max(0, x)} ${b}L${Math.min(1600, x + w)} ${b}`;
        houses += machiya(x, b, w, o.book ? { h1: 185, h2: 115, inner: (a, c, d, e) => bookShop(a, c, d, e, { seed: 21 }) } : o);
        gut += `<rect x="${x}" y="${b}" width="${w}" height="9" fill="#1e1914"/>`;
        if (!o.shut) glow += `<ellipse cx="${x + w / 2}" cy="${b + 46}" rx="${n(w * 0.62)}" ry="44" fill="url(#sb-lamp)" opacity="${o.book ? 0.5 : 0.3}"/>`;
      });
      road += 'L1600 900Z';
      return page(`${sky(1360, 230, 7)}
        <g fill="#1a2034">${far}</g>
        <path d="M0 236Q600 300 1110 214M0 262Q620 330 1110 236M1210 214Q1420 250 1600 232M1210 236Q1430 276 1600 258" stroke="#0e1018" stroke-width="2.5" fill="none"/>
        <path d="${road}" fill="#2e2924"/><path d="M0 900L0 790Q800 760 1600 830V900Z" fill="#26221e" opacity=".7"/>
        ${glow}${houses}${gut}
        <g filter="url(#sb-cut)"><rect x="1150" y="200" width="18" height="640" fill="#2a211b"/><rect x="1090" y="206" width="138" height="10" fill="#2a211b"/>${[1100, 1130, 1188, 1218].map((xx) => `<rect x="${xx - 4}" y="196" width="8" height="12" fill="#cfc6b0"/>`).join('')}
          <path d="M1150 420H1100V430H1150Z" fill="#2a211b"/><path d="M1078 430H1124L1114 446H1088Z" fill="#f0efe8"/></g>
        <circle cx="1101" cy="452" r="170" fill="url(#sb-lamp)" opacity=".7"/><circle cx="1101" cy="450" r="7" fill="#fff4d6"/>
        <g filter="url(#sb-cut)"><rect x="1132" y="500" width="54" height="150" rx="3" fill="#d8ccae"/></g>
        <g font-family="Gowun Batang" font-weight="700" font-size="30" fill="${INK}" text-anchor="middle"><text x="1159" y="540">D</text><text x="1159" y="580">언</text><text x="1159" y="620">덕</text></g>
        ${wa({ x: 820, y: 712, h: 190, hat: 'short', pose: 'book', obi: '#3a2e26' })}
        ${wa({ x: 250, y: 872, h: 262, hat: 'boater', pose: 'fan' })}
        ${wa({ kind: 'woman', x: 396, y: 858, h: 236, hat: 'bun', pose: 'fan', flip: true, fan: '#c9a24f' })}
        ${wa({ x: 1290, y: 884, h: 268, hat: 'cap', hakama: '#3b322b', pose: 'under' })}
        ${wa({ x: 1478, y: 856, h: 236, hat: 'bald', cane: true, flip: true })}`);
    } },

    // 2. 사람들(1)
    { cap: '밤마다 안주인 혼자 가게를 봤다.', people: [['헌책방 주인', '밤마다 야시장에 노점을 낸다'], ['안주인', '밤에 가게를 맡는 주인의 아내'], ['아케치', '내가 찻집에서 알게 된 청년']], svg: () => page(`${paperBg}
        ${tie2(800, 380, 1200, 380, '부부')}${tie2(400, 380, 800, 380, '?', true)}
        ${cam(400, 360, 't16_akechi', '아케치 고고로', '카페에서 알게 된 괴짜 청년')}
        ${cam(800, 360, 't16_okami', '안주인', '밤이면 혼자 가게를 지킨다')}
        ${cam(1200, 360, 't16_shujin', '헌책방 주인', '밤마다 야시장에 노점을 낸다')}
        <path d="M600 406Q590 560 600 650" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(600, 690, 34)}
        ${pen(600, 776, '어릴 적부터 아는 사이?', 40)}`, '#e6d9bd') },

    // 3. 사람들(2)
    { cap: '가게마다 문을 열어 둔 밤이었다.', people: [['시계방 주인', '손님의 시계를 고치던 이웃'], ['아사히야 주인', '메밀국숫집을 꾸리는 이웃'], ['과자 가게 안주인', '근처에서 과자를 판다'], ['버선 가게 안주인', '문턱에 앉아 부채질하던 이웃']], svg: () => page(`${paperBg}
        <path d="M260 360H1340" stroke="${INK}" stroke-width="5"/>${chip(800, 368, '이웃', 25)}
        ${cam(260, 360, 't16_tokeiya', '시계방 주인', '손님 시계를 고치고 있었다', 0.9)}
        ${cam(620, 360, 't16_asahiya', '아사히야 주인', '메밀국숫집의 얌전한 주인', 0.9)}
        ${cam(980, 360, 't16_kashiya', '과자 가게 안주인', '설탕 냄새 나는 가게를 본다', 0.9)}
        ${cam(1340, 360, 't16_tabiya', '버선 가게 안주인', '문턱에 앉아 부채질하던 이웃', 0.9)}
        <path d="M260 610Q300 720 750 716M1340 610Q1300 720 850 716" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(800, 716, 34)}
        ${pen(800, 802, '정말 아무 소리도 없었을까?', 40)}`, '#e6d9bd') },

    // 4. 그날 밤(1): 카페 창가에서 본 격자
    { cap: '1924년 9월 초, 도쿄 D언덕의 무더운 밤. 찻집 하쿠바이켄 창가에서 보니 길 건너 헌책방의 격자가 탁 닫혔다.', svg: () => {
      const sb = shojiBox(572, 384, 456, 256), lx = sb.x + sb.w / 2, ly = sb.y + sb.h * 0.54, id = uid('co');
      const wall = `M0 0H1600V900H0Z M150 170V660H560V170Z M600 170V760H1000V170Z M1040 170V660H1450V170Z`;
      return page(`${sky(0)}
        <path d="M0 640H1600V900H0Z" fill="#26211c"/>${opposite(640, 560, 480, 280, 160, 'closing')}
        <ellipse cx="800" cy="680" rx="420" ry="50" fill="url(#sb-lamp)" opacity=".35"/>
        ${glass(150, 170, 410, 490)}${glass(600, 170, 400, 590)}${glass(1040, 170, 410, 490)}
        ${mirrorText(800, 246, '하쿠바이켄', 52)}${mirrorText(355, 236, '양식다방', 36)}
        <path d="${wall}" fill="${CREAM}" fill-rule="evenodd"/><rect y="660" width="1600" height="100" fill="#5c3d24"/><rect x="600" y="660" width="400" height="100" fill="none"/>
        <rect y="760" width="1600" height="140" fill="#6b4a30"/><path d="M0 760H1600" stroke="#3e2a1a" stroke-width="6"/>
        <g fill="none" stroke="${BENT}"><rect x="150" y="170" width="410" height="490" stroke-width="18"/><rect x="1040" y="170" width="410" height="490" stroke-width="18"/><rect x="600" y="170" width="400" height="590" stroke-width="18"/>
          <path d="M355 170V660M150 330H560M1245 170V660M1040 330H1450M600 560H1000" stroke-width="10"/></g><rect x="609" y="560" width="382" height="191" fill="#5c3d24"/>
        <rect x="140" y="654" width="430" height="14" fill="#4a2e1e"/><rect x="1030" y="654" width="430" height="14" fill="#4a2e1e"/>
        ${hanging(1300, 0, 120, 0.55)}
        <path d="M${n(sb.x + sb.w)} ${n(ly)}L1100 470" stroke="${PAPER}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="${n(lx)}" cy="${n(ly)}" r="34" fill="none" stroke="${PAPER}" stroke-width="3" stroke-dasharray="8 6"/>
        <g filter="url(#sb-cut)"><circle cx="1250" cy="460" r="162" fill="${GOLD}"/></g><clipPath id="${id}"><circle cx="1250" cy="460" r="150"/></clipPath>
        <g clip-path="url(#${id})"><rect x="1090" y="300" width="320" height="320" fill="#4e3824"/>${shoji(1150, 270, 200, 380, 'closing')}
          <g stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M1180 560h70m-16 -12l16 12-16 12"/></g></g>
        <text x="1250" y="370" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="64" fill="${INK}" transform="rotate(-6 1250 370)">탁!</text>
        <rect x="150" y="700" width="440" height="20" rx="4" fill="${MARBLE}" filter="url(#sb-cut)"/><rect x="360" y="720" width="20" height="180" fill="${BENT}"/>${tumbler(500, 700, true)}
        <g transform="translate(300 556)" fill="${INK}" filter="url(#sb-cut)"><path d="M-150 344L-142 164Q-132 104-62 90L-26 74L26 74L62 90Q132 104 142 164L150 344Z"/><path d="M-142 164L-190 210L-198 344L-150 344Z"/><path d="M142 164L190 210L198 344L150 344Z"/>
          <rect x="-26" y="30" width="52" height="54"/><circle cx="0" cy="0" r="56"/><path d="M-58 6Q-64 -52 -10 -60Q50 -64 60 -4Q40 -30 0 -32Q-40 -30 -58 6Z"/><path d="M-30 82Q0 96 30 82" stroke="${LT}" stroke-width="6" fill="none" opacity=".5"/></g>
        <g fill="none" stroke="${BENT}" stroke-linecap="round"><path d="M190 900Q172 760 300 750Q428 760 410 900" stroke-width="18"/><ellipse cx="300" cy="840" rx="56" ry="48" stroke-width="12"/></g>`);
    } },

    // 5. 그날 밤(2): 열리지 않는 장지문, 책 도둑 넷
    { cap: '책을 품에 넣은 손님이 나간 뒤에도 안주인은 모습을 보이지 않았다.', dark: true, svg: () => page(`${sky(0)}
        <rect x="100" y="0" width="1400" height="810" fill="${WOOD}" filter="url(#sb-cut)"/>
        <rect x="190" y="30" width="1220" height="120" fill="#141823"/>${Array.from({ length: 120 }, (_, i) => `<rect x="${194 + i * 10.2}" y="30" width="4.5" height="120" fill="${WOOD}"/>`).join('')}
        ${bookShop(130, 230, 1340, 580, { seed: 29, st: 'closed' })}
        <rect x="100" y="230" width="30" height="580" fill="#3a2a1e"/><rect x="1470" y="230" width="30" height="580" fill="#3a2a1e"/>
        <g filter="url(#sb-cut)"><path d="M60 236H1540L1520 174H80Z" fill="${ROOF}"/></g>${Array.from({ length: 90 }, (_, i) => `<path d="M${90 + i * 16} 178L${86 + i * 16 + (i - 45) * 0.6} 232" stroke="#2c2e37" stroke-width="3"/>`).join('')}
        <path d="M0 810H1600V900H0Z" fill="#2e2924"/><ellipse cx="800" cy="830" rx="760" ry="60" fill="url(#sb-lamp)" opacity=".35"/>
        <g filter="url(#sb-cut)"><rect x="160" y="716" width="300" height="16" fill="#5a3c22"/><rect x="172" y="732" width="14" height="78" fill="#3a2818"/><rect x="434" y="732" width="14" height="78" fill="#3a2818"/>
          ${['#d9c9a0', '#6b2a24', '#2a3550', '#a8916c', '#34472f'].map((c, i) => `<rect x="${174 + i * 56}" y="${700 - (i % 2) * 4}" width="50" height="16" fill="${c}" transform="rotate(${(i % 3) - 1} ${199 + i * 56} 708)"/>`).join('')}</g>
        ${wa({ x: 330, y: 884, h: 320, hat: 'boater', pose: 'under', op: 0.42 })}
        ${wa({ kind: 'woman', x: 640, y: 884, h: 300, hat: 'bun', pose: 'under', flip: true, op: 0.6 })}
        ${wa({ x: 960, y: 884, h: 320, hat: 'cap', hakama: '#3b322b', pose: 'book', op: 0.8 })}
        ${wa({ x: 1270, y: 884, h: 330, hat: 'hachi', pose: 'under', flip: true })}
        ${[[330, '하나'], [640, '둘'], [960, '셋'], [1270, '넷']].map(([x, t], i) => `<g filter="url(#sb-cut)"><rect x="${x - 54}" y="${468 - (i % 2) * 18}" width="108" height="56" rx="6" fill="${PAPER}"/></g>${pen(x, 510 - (i % 2) * 18, t, 46, RED)}`).join('')}`) },

    // 6. 그날 밤(3): 캄캄한 안방
    { cap: '아케치와 나는 길을 건너 헌책방에 들어섰다. 묵은 종이 냄새가 훅 끼쳤다. 불러도 대답이 없었다.', dark: true, sfx: 'thud', svg: () => {
      const r = rnd(53); let spines = '';
      for (let k = 0; k < 6; k++) { let x = 162; const by = 236 + k * 84; spines += `<rect x="150" y="${by + 70}" width="470" height="8" fill="#2e2016"/>`; while (x < 610) { const w = 14 + r() * 14, hh = 46 + r() * 22; spines += `<rect x="${n(x)}" y="${n(by + 70 - hh)}" width="${n(w - 2)}" height="${n(hh)}" fill="${SPINE[Math.floor(r() * SPINE.length)]}"/>`; x += w; } }
      return page(`<rect width="1600" height="900" fill="url(#sb-night)"/>
        <g filter="url(#sb-cut)"><path d="M100 196L800 150L1500 196V790H100Z" fill="#2a2433"/></g>
        <rect x="130" y="210" width="510" height="550" fill="#7a5634"/>${spines}<circle cx="390" cy="330" r="300" fill="url(#sb-lamp)" opacity=".55"/>
        <path d="M390 210V272" stroke="${INK}" stroke-width="3"/><path d="M360 286H420L405 272H375Z" fill="#f0efe8"/><circle cx="390" cy="292" r="7" fill="#fff4d6"/>
        <rect x="130" y="740" width="510" height="22" fill="#6e6658"/>
        <rect x="700" y="210" width="770" height="510" fill="#a8916c"/><rect x="700" y="210" width="770" height="510" fill="#0b0d16" opacity=".8"/>
        <rect x="700" y="720" width="770" height="42" fill="${TATAMI}"/>${[700, 900, 1100, 1300].map((x) => `<rect x="${x}" y="720" width="8" height="42" fill="${INK}"/>`).join('')}<rect x="700" y="720" width="770" height="42" fill="#0b0d16" opacity=".55"/>
        <circle cx="1040" cy="420" r="380" fill="url(#sb-lamp)" opacity=".62"/>
        <path d="M700 300L700 720L960 720Z" fill="#ffe3a0" opacity=".16"/>
        <rect x="640" y="210" width="60" height="552" fill="#3a2a1e"/>${shoji(646, 300, 44, 420, 'closed')}<rect x="688" y="300" width="12" height="420" fill="#0b0d16"/>
        <g transform="translate(1250 712) rotate(-8)" filter="url(#sb-cut)"><rect x="-52" y="-10" width="104" height="12" rx="3" fill="#3a3a52"/></g>
        <g transform="translate(1168 708) rotate(20)"><path d="M0 0L-30 10" stroke="${INK}" stroke-width="4"/><ellipse cx="-44" cy="14" rx="22" ry="20" fill="#cdbf9c" stroke="${INK}" stroke-width="2"/></g>
        ${wa({ kind: 'woman', x: 1452, y: 690, h: 252, rot: -90, hat: 'bun' })}
        ${wa({ x: 990, y: 720, h: 290, hat: 'messy', pose: 'reach', stripes: '#6b5b4c' })}
        <path d="M1040 210V380" stroke="${INK}" stroke-width="4"/><rect x="1030" y="378" width="20" height="22" fill="#b08d4a"/><path d="M1004 382L1032 386" stroke="#1a1816" stroke-width="7" stroke-linecap="round"/><path d="M990 414Q1040 390 1090 414L1078 426Q1040 412 1002 426Z" fill="#efeee6"/><circle cx="1040" cy="418" r="12" fill="#fff8e0"/>
        ${wa({ x: 590, y: 760, h: 290, hat: 'short', pose: 'shock', hakama: '#3b322b' })}
        <text x="800" y="380" font-family="Gowun Batang" font-weight="700" font-size="76" fill="#fff4d6" transform="rotate(-6 800 380)">앗!</text>`);
    } },

    // 7. 지켜보는 눈들
    { cap: '가게 앞엔 찻집 손님이, 골목 어귀엔 노점상이 있었다. 지붕 위엔 퉁소 부는 이웃도 있었다.', dark: true, svg: () => {
      const inset = (cx, cy, r, inner, label) => { const id = uid('in'); return `<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy}" r="${r + 12}" fill="${GOLD}"/></g><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g>${chip(cx, cy + r + 48, label, 26)}`; };
      const cafe = `<rect x="90" y="400" width="320" height="320" fill="${CREAM}"/><rect x="290" y="430" width="120" height="200" fill="#141a2a"/><rect x="306" y="540" width="80" height="60" fill="${WARM}" opacity=".85"/>${lattice(336, 556, 28, 16, 'closed')}
        <rect x="290" y="430" width="120" height="200" fill="none" stroke="${BENT}" stroke-width="10"/><path d="M350 430V630" stroke="${BENT}" stroke-width="6"/><rect x="90" y="630" width="320" height="90" fill="#5c3d24"/>
        <rect x="190" y="612" width="110" height="8" fill="${MARBLE}"/>${tumbler(272, 612, true, 0.5)}${seatP({ x: 170, y: 712, h: 240 })}`;
      const roof = `<rect x="1180" y="150" width="300" height="300" fill="#121a30"/><circle cx="1410" cy="232" r="90" fill="url(#sb-dz-haze)"/><circle cx="1410" cy="232" r="26" fill="#f3e6c4"/>
        <path d="M1180 400L1480 356V450H1180Z" fill="${ROOF}"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${1190 + i * 26} ${398 - i * 3.8}L${1196 + i * 26} 450" stroke="#2c2e37" stroke-width="3"/>`).join('')}
        <g fill="#5a4232"><rect x="1236" y="352" width="10" height="44"/><rect x="1392" y="346" width="10" height="40"/><rect x="1222" y="338" width="196" height="12"/><rect x="1236" y="288" width="8" height="52"/><rect x="1396" y="288" width="8" height="52"/><rect x="1232" y="286" width="176" height="7"/></g>
        <path d="M1240 268H1420" stroke="#b39a5e" stroke-width="5"/><rect x="1360" y="268" width="34" height="46" fill="#d8d0bc" opacity=".9"/>
        ${fluteP({ x: 1290, y: 338, h: 250 })}${note(1366, 236, 0.9)}${note(1396, 190, 0.7)}`;
      const alley = `<rect x="1180" y="540" width="300" height="300" fill="#0e1220"/><path d="M1180 760L1290 640H1340L1480 760V840H1180Z" fill="#3a3028"/><path d="M1290 640H1340V560H1290Z" fill="#06080e"/>
        <rect x="1180" y="540" width="90" height="230" fill="#2a211b"/>${[1196, 1216, 1236, 1256].map((x) => `<path d="M${x} 540V770" stroke="#1a140f" stroke-width="3"/>`).join('')}<ellipse cx="1300" cy="790" rx="50" ry="10" fill="#5a6a7a" opacity=".4"/>
        <circle cx="1392" cy="650" r="110" fill="url(#sb-dz-flame)"/>
        <g filter="url(#sb-cut)"><rect x="1346" y="690" width="120" height="62" fill="#4a3424"/><rect x="1360" y="672" width="40" height="22" fill="#8c8f8c"/><circle cx="1366" cy="768" r="18" fill="none" stroke="#2a1d12" stroke-width="7"/><circle cx="1446" cy="768" r="18" fill="none" stroke="#2a1d12" stroke-width="7"/>
          <rect x="1448" y="580" width="5" height="110" fill="#2a1d12"/><rect x="1453" y="584" width="28" height="80" fill="#e9dfc8"/><rect x="1386" y="640" width="5" height="50" fill="#2a1d12"/></g>
        <path d="M1388 630Q1380 642 1388 650Q1396 642 1388 630Z" fill="#fffbe8"/>
        ${person({ kind: 'man', x: 1316, y: 800, h: 170, pose: 'stand', acc: 'cap' })}`;
      return page(`${sky(0)}<circle cx="790" cy="560" r="330" fill="url(#sb-lamp)" opacity=".22"/>
        <text x="790" y="380" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="240" fill="#fff4d6" opacity=".09">?</text>
        <g opacity=".55">${machiya(420, 840, 140, { shut: true, h1: 220, h2: 140 })}${machiya(1030, 840, 140, { shut: true, h1: 220, h2: 140 })}</g>
        ${machiya(560, 840, 470, { h1: 250, h2: 150, inner: (a, c, d, e) => bookShop(a, c, d, e, { seed: 47, st: 'closed' }) })}
        <rect y="840" width="1600" height="60" fill="#2e2924"/>
        <g stroke="${GOLD}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" fill="none"><path d="M410 600Q520 640 640 700"/><path d="M1182 380Q1030 400 900 420"/><path d="M1180 700Q1100 700 1010 690"/></g>
        ${inset(250, 560, 150, cafe, '카페 창가의 나')}${inset(1330, 300, 135, roof, '지붕 위의 퉁소')}${inset(1330, 690, 135, alley, '골목 어귀의 노점')}`);
    } },

    // 8. 엇갈린 증언
    { cap: '헌책방 앞을 지나던 학생 둘이 격자 안을 보았다. 그런데 옷 빛깔을 두고 말이 달랐다.', dark: true, svg: () => {
      const bub = (x, y, w, t, dark, tx, ty) => `<g filter="url(#sb-cut)"><path d="M${x - w / 2 + 16} ${y - 40}H${x + w / 2 - 16}Q${x + w / 2} ${y - 40} ${x + w / 2} ${y - 24}V${y + 24}Q${x + w / 2} ${y + 40} ${x + w / 2 - 16} ${y + 40}H${tx + 26}L${tx} ${ty}L${tx - 4} ${y + 40}H${x - w / 2 + 16}Q${x - w / 2} ${y + 40} ${x - w / 2} ${y + 24}V${y - 24}Q${x - w / 2} ${y - 40} ${x - w / 2 + 16} ${y - 40}Z" fill="${dark ? INK : PAPER}" stroke="${dark ? PAPER : INK}" stroke-width="3"/></g>
        <text x="${x}" y="${y + 11}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="32" fill="${dark ? PAPER : INK}">${t}</text>`;
      return page(`${sky(220, 230, 9)}
        <circle cx="280" cy="420" r="260" fill="url(#sb-lamp)" opacity=".35"/>
        ${machiya(560, 800, 1100, { h1: 420, h2: 190, inner: (a, c, d, e) => bookShop(a, c, d, e, { seed: 61, st: 'closed' }) })}
        <rect y="800" width="1600" height="100" fill="#2e2924"/><ellipse cx="1100" cy="814" rx="520" ry="40" fill="url(#sb-lamp)" opacity=".4"/>
        <g filter="url(#sb-cut)"><rect x="620" y="716" width="300" height="16" fill="#5a3c22"/><rect x="632" y="732" width="14" height="68" fill="#3a2818"/><rect x="894" y="732" width="14" height="68" fill="#3a2818"/>
          ${['#d9c9a0', '#6b2a24', '#2a3550', '#a8916c', '#34472f'].map((c, i) => `<rect x="${634 + i * 56}" y="${700 - (i % 2) * 4}" width="50" height="16" fill="${c}"/>`).join('')}</g>
        ${wa({ x: 1010, y: 880, h: 330, hat: 'cap', hakama: '#3b322b', pose: 'down' })}
        ${wa({ x: 1124, y: 880, h: 330, hat: 'cap', hakama: '#3b322b', pose: 'down', flip: true })}
        ${person({ kind: 'man', x: 180, y: 872, h: 350, pose: 'stand' })}${wear({ x: 180, y: 872, h: 350 }, `${HAT.police}<path d="M-.1 -.46L-.21 -.08" stroke="${INK}" stroke-width=".018"/><rect x="-.125" y="-.47" width=".25" height=".025" fill="#3a2e26"/>`)}
        ${person({ kind: 'man', x: 410, y: 872, h: 340, pose: 'book', book: true })}${wear({ x: 410, y: 872, h: 340 }, HAT.boater)}
        ${chip(180, 470, '사법 주임', 26)}${chip(410, 470, '고바야시 형사', 26)}
        ${bub(800, 320, 400, '옷은 검은 것이었습니다', true, 990, 532)}
        ${bub(1310, 320, 520, '분명히 흰 옷을 입고 있었습니다', false, 1140, 532)}
        ${qmark(1028, 320, 30)}${pen(1028, 252, '둘 중 누가 맞을까?', 42, '#ffd9b0')}`);
    } },

    // 9. 남은 것들
    { cap: '창가와 골목 어귀, 지붕 위. 가게를 빠져나가는 사람을 봤다는 이는 없었다.', svg: () => {
      const lens = (x, y, inner) => { const id = uid('ln'); return `<g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
      const r = rnd(71);
      const powder = Array.from({ length: 70 }, () => { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 95; return `<circle cx="${n(345 + Math.cos(a) * d)}" cy="${n(440 + Math.sin(a) * d * 0.8)}" r="${n(1.5 + r() * 3)}" fill="#f6f2e6" opacity="${n(0.55 + r() * 0.4)}"/>`; }).join('');
      const sw = `<rect x="130" y="230" width="400" height="400" fill="#8a6a4c"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M130 ${250 + i * 80}H530" stroke="#6e523a" stroke-width="4"/>`).join('')}
        <path d="M322 230C318 270 330 300 326 340M334 230C338 270 326 300 334 340" stroke="#1b1512" stroke-width="7" fill="none"/>
        <rect x="290" y="340" width="80" height="34" rx="6" fill="#1a1816"/><rect x="284" y="372" width="92" height="92" rx="10" fill="#b08d4a"/><path d="M296 390H364M296 410H364" stroke="#8a6a32" stroke-width="4"/>
        <path d="M376 406H420Q438 406 438 424Q438 442 420 442H376Z" fill="#1a1816"/><rect x="420" y="396" width="34" height="58" rx="8" fill="#1a1816"/>
        <path d="M230 470H430L470 560H190Z" fill="#efeee6"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${215 + i * 36} 470L${200 + i * 45} 560" stroke="#cfcabd" stroke-width="3"/>`).join('')}${powder}`;
      const moth = `<rect x="600" y="230" width="400" height="400" fill="#6e6658"/>${shoji(640, 120, 320, 330, 'closed')}
        <rect x="600" y="440" width="400" height="120" fill="#b48a5c"/><rect x="600" y="470" width="400" height="20" fill="#5a4232"/><rect x="600" y="514" width="400" height="20" fill="#5a4232"/><rect x="600" y="560" width="400" height="80" fill="#c2ae78"/><path d="M600 600H1000" stroke="#a89464" stroke-width="2"/>
        <g transform="translate(800 480) scale(1.9)"><path d="M0 0L-58 -10Q-70 4-52 12L0 6Z" fill="#9a8a6a"/><path d="M0 0L52 -14Q66 0 48 10L0 6Z" fill="#8a7a5a"/><ellipse cx="0" cy="3" rx="16" ry="6" fill="#5a4a38"/><path d="M14 0Q26 -16 34 -18M14 4Q28 -8 38 -6" stroke="#3a2e22" stroke-width="2" fill="none"/>${[-36, -22, 26, 40].map((x) => `<circle cx="${x}" cy="0" r="3" fill="#6a5a40"/>`).join('')}</g>`;
      const fan = `<rect x="1070" y="230" width="400" height="400" fill="${TATAMI}"/>${Array.from({ length: 30 }, (_, i) => `<path d="M1070 ${236 + i * 13}H1470" stroke="#a8925c" stroke-width="2"/>`).join('')}<rect x="1070" y="300" width="400" height="26" fill="#2b2722"/>
        <g transform="translate(1390 560) rotate(-18)" filter="url(#sb-cut)"><rect x="-120" y="-90" width="240" height="220" rx="14" fill="${AI}"/></g>
        <g transform="translate(1250 440) rotate(-28)" filter="url(#sb-cut)"><rect x="-8" y="70" width="16" height="130" rx="4" fill="#7a5a36"/><circle r="104" fill="#f1ede2" stroke="#7a5a36" stroke-width="6"/>${Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i - 6) * 0.24; return `<path d="M0 80L${n(Math.cos(a) * 100)} ${n(Math.sin(a) * 100 + 0)}" stroke="#d8ccae" stroke-width="3"/>`; }).join('')}
          <path d="M-60 -20Q-30 -50 0 -20T60 -20M-70 20Q-35 -10 0 20T70 20" stroke="${AI}" stroke-width="8" fill="none"/><circle cx="30" cy="-55" r="14" fill="#c04848" opacity=".85"/></g>`;
      return page(`<rect width="1600" height="900" fill="#e6d9bd"/>${lens(330, 430, sw)}${lens(800, 430, moth)}${lens(1270, 430, fan)}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="728">흰 가루를 뿌린 검은 스위치</text><text x="800" y="728">문지방 홈 속의 나방</text><text x="1270" y="728">다다미에 떨어진 부채</text></g>`, '#e6d9bd');
    } },

    // 10. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="706" y="300" width="188" height="250" fill="#3a2a1c"/></g>${shoji(722, 314, 156, 222, 'closed')}
        <circle cx="800" cy="306" r="12" fill="${RED}"/>
        ${chip(800, 598, '격자 장지문', 26)}
        ${[[300, 230, '범인은 어디로|사라졌을까?', -4], [1300, 230, '검은 옷일까,|흰 옷일까?', 3], [300, 650, '안방의 불은 왜|꺼져 있었을까?', 2], [1300, 650, '아케치는 무엇을|알고 있을까?', -3]].map(([x, y, t, rr]) => `
          <g transform="rotate(${rr} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${rr} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정(나)
    { cap: '막 학교를 나온 서생, 나. 먼저 창가의 빈 잔과 벽시계로 그때를 되짚어 보자.', svg: () => {
      const id = uid('wv');
      const hand = (a, len, w) => `<path d="M0 0L${n(Math.sin(a) * len)} ${n(-Math.cos(a) * len)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
      const oct = (r) => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${i ? 'L' : 'M'}${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}`; }).join('') + 'Z';
      return page(`${DZ}<rect width="1600" height="900" fill="${CREAM}"/><rect y="640" width="1600" height="120" fill="#5c3d24"/><rect y="760" width="1600" height="140" fill="#6b4a30"/><path d="M0 760H1600" stroke="#3e2a1a" stroke-width="6"/>
        <clipPath id="${id}"><rect x="1000" y="160" width="480" height="480"/></clipPath>
        <g clip-path="url(#${id})">${sky(0)}<rect x="1000" y="560" width="480" height="80" fill="#26211c"/>${machiya(1060, 600, 360, { h1: 220, h2: 140, inner: (a, c, d, e) => bookShop(a, c, d, e, { seed: 83, st: 'closed' }) })}${machiya(1420, 600, 200, { h1: 190, h2: 130, seed: 5, noren: AI })}${machiya(860, 600, 200, { h1: 190, h2: 130, shut: true })}${glass(1000, 160, 480, 480)}</g>
        ${mirrorText(1240, 226, '하쿠바이켄', 44)}
        <g fill="none" stroke="${BENT}"><rect x="1000" y="160" width="480" height="480" stroke-width="18"/><path d="M1240 160V640M1000 330H1480" stroke-width="10"/></g><rect x="990" y="634" width="500" height="16" fill="#4a2e1e"/>
        ${hanging(700, 0, 150, 0.8)}
        <g transform="translate(250 330)" filter="url(#sb-cut)"><rect x="-22" y="60" width="44" height="190" fill="#4a2e1e"/><rect x="-46" y="80" width="92" height="170" rx="6" fill="#5c3d24"/><rect x="-30" y="96" width="60" height="130" fill="#e9dfc8" opacity=".35"/><path d="M0 96V196" stroke="#b08d4a" stroke-width="4"/><circle cx="0" cy="206" r="16" fill="#b08d4a"/>
          <path d="${oct(88)}" fill="#5c3d24"/><circle r="70" fill="#f4efe2"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${n(Math.sin(a) * 58)}" cy="${n(-Math.cos(a) * 58)}" r="${i % 3 ? 2.5 : 4.5}" fill="${INK}"/>`; }).join('')}${hand(8.5 * Math.PI / 6, 36, 7)}${hand(Math.PI, 54, 4)}<circle r="6" fill="${INK}"/></g>
        <g filter="url(#sb-cut)"><ellipse cx="880" cy="650" rx="190" ry="20" fill="${MARBLE}"/></g><rect x="868" y="668" width="24" height="210" fill="${BENT}"/><path d="M820 884Q880 860 940 884" stroke="${BENT}" stroke-width="12" fill="none"/>
        ${tumbler(780, 648, false, 0.9)}${tumbler(830, 646, false, 0.9)}${tumbler(880, 646, false, 0.9)}${tumbler(950, 648, true, 0.95)}
        ${seatP({ x: 640, y: 884, h: 540 })}`);
    } },

    // 12. 빈 진상 페이지
    { cap: '첫 장에는 내가 창가에서 직접 본 일만 적기로 했다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['9월의 무더운 밤', '장지문 너머', '출구 하나의 골목', '열흘 뒤'].map((t, i) => { const x = 290 + i * 340; return `
          <g filter="url(#sb-cut)"><rect x="${x - 125}" y="200" width="250" height="330" rx="6" fill="#e6d9bd"/></g><rect x="${x - 108}" y="217" width="216" height="296" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="410" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="124" fill="#c9b892">?</text>
          <text x="${x}" y="588" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
