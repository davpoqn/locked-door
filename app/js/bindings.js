// 아직 풀지 않은 사건의 장정. 원제와 작가는 마지막 장을 덮을 때까지 감춘다.
window.G = window.G || {};
G.Bindings = (() => {
  const image = t => 'themes/' + t.id + '/binding.jpg';
  const esc = s => G.UI.esc(s);

  // 책등 옆 홈과 표지판을 제외한 면의 중심은 208. 그림 위로 가는 금선을 새긴다.
  const frame = `<svg class="binding-frame" viewBox="0 0 400 560" aria-hidden="true" fill="none" stroke="currentColor">
    <path stroke-width="2" d="M51 14H365V26H377V534H365V546H51V534H39V26H51Z"/>
    <path opacity=".88" stroke-width="1.5" d="M74 22H354L369 37V80M47 80V37L62 22H74
      M47 479V523L62 538H354L369 523V479M32 0V560M386 8V552"/>
    <path fill="currentColor" d="M338 18l6-5 6 5-6 5zM66 18l6-5 6 5-6 5z
      M179 542l29-4 29 4-29 4zM376 479l-4 17 4 17 4-17zM40 479l-4 17 4 17 4-17z"/>
    <path stroke-width="2" d="M71 350H177M239 350H345M105 356H169M247 356H311"/>
    <path fill="currentColor" d="M151 350l12-6 12 6-12 6zM241 350l12-6 12 6-12 6z"/>
  </svg>`;

  // 숫자와 띄어쓰기는 한글 한 자보다 좁다. 가장 긴 표제도 금선 안에 한 줄로 맞춘다.
  function titleSize(title) {
    const units = [...title].reduce((n, c) => n + (c === ' ' ? .34 : /[0-9]/.test(c) ? .61 : 1), 0);
    return Math.min(19, 78 / units).toFixed(2);
  }

  function cover(t) {
    return `<span class="binding" style="--cloth:${t.cover.bg};--type:${titleSize(t.title)}cqw">
      <span class="binding-art" aria-hidden="true" style="background-image:url('${image(t)}')"></span>
      ${frame}
      <span class="binding-no" aria-hidden="true">${esc(t.id.slice(0,2))}</span>
      <span class="binding-mark" aria-hidden="true">${G.ICON(t.icon)}</span>
      <b class="binding-title">${esc(t.title)}</b>
      <small class="binding-level">${G.Honors.level(t)}</small>
    </span>`;
  }

  function card(t, i, selected) {
    return `<div class="pick-card">
      <button class="pb" type="button" data-read="${i}" aria-label="${esc(t.title)} 줄거리 읽기, 난이도 ${t.diff}단계">${cover(t)}</button>
      <button class="book-tick" type="button" data-pick="${i}" aria-label="${esc(t.title)} 선택" aria-pressed="${selected}"></button>
    </div>`;
  }

  function synopsis(t) {
    return `<div class="binding-detail">
      ${cover(t)}
      <div class="binding-copy">
        <p class="book-era">${esc(t.era)}</p>
        <p class="book-syn">${esc(t.hook)}</p>
        ${t.teaser ? '<p class="binding-teaser">' + esc(t.teaser) + '</p>' : ''}
      </div>
    </div>`;
  }

  function slip(t) {
    return `<div class="binding-row">
      <span class="binding-thumb" aria-hidden="true" style="background-color:${t.cover.bg};background-image:url('${image(t)}')"></span>
      <span><b>${esc(t.title)}</b>${G.Honors.level(t)}</span><span aria-hidden="true">✓</span>
    </div>`;
  }
  // 서재의 3D 책도 같은 금선과 표제 비율을 쓴다. 잠금은 왼쪽 위의 작은 황동 자물쇠로 표시한다.
  let ornaments;
  function paint(ctx, t, art, icon, {locked, revealed, stamp} = {}) {
    const x = ctx, midpoint = 208, cloth = t.cover.bg;
    x.save();
    x.scale(x.canvas.width / 400, x.canvas.height / 560);
    x.fillStyle = cloth;
    x.fillRect(0, 0, 400, 560);
    if (art) x.drawImage(art, 0, 0, 400, 500);
    const wash = (across, stops) => {
      const g = x.createLinearGradient(0, 0, across ? 400 : 0, across ? 0 : 560);
      for (const [offset, color] of stops) g.addColorStop(offset, color);
      x.fillStyle = g; x.fillRect(0, 0, 400, 560);
    };
    wash(false, [[.44,cloth+'00'],[.87,cloth]]);
    wash(false, [[.37,'#0b060300'],[.49,'#0b060328'],[.64,'#0b0603ba'],[.78,'#090503c4'],[1,'#090503a1']]);
    wash(true, [[0,'#0d0803b0'],[.02,'#fff2bf42'],[.06,'#170a02c7'],[.07,'#fff8cf47'],[.09,'#0000'],[.98,'#0000'],[1,'#fff5d739']]);
    if (!ornaments) {
      const svg = document.createElement('template');
      svg.innerHTML = frame;
      ornaments = [...svg.content.querySelectorAll('path')].map(p => ({
        path:new Path2D(p.getAttribute('d')), width:+p.getAttribute('stroke-width'), filled:p.hasAttribute('fill')
      }));
    }
    x.strokeStyle = x.fillStyle = '#ffe19ad0';
    x.shadowColor = '#170a04'; x.shadowOffsetY = 1; x.shadowBlur = 1;
    for (const part of ornaments) {
      if (part.filled) x.fill(part.path);
      else { x.lineWidth = part.width; x.stroke(part.path); }
    }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#241810';
    x.fill(new Path2D('M300 0H364V94L332 75L300 94Z'));
    x.lineWidth = 2;
    x.stroke(new Path2D('M305 0V89M359 0V89'));
    x.fillStyle = '#ffe19a'; x.font = '600 40px "Cormorant Garamond",Georgia,serif';
    x.fillText(t.id.slice(0,2), 332, 38);
    if (locked) {
      x.fillStyle = '#241810e8';
      x.beginPath(); x.arc(86,66,34,0,2*Math.PI); x.fill(); x.stroke();
      x.lineWidth = 5; x.strokeStyle = '#f6ce7d';
      x.beginPath(); x.arc(86,60,11,Math.PI,0); x.stroke();
      x.fillStyle = '#f6ce7d'; x.fillRect(69,60,34,24);
      x.fillStyle = '#2f1b0e'; x.beginPath(); x.arc(86,70,4,0,2*Math.PI); x.fill(); x.fillRect(84,70,4,9);
    }
    if (icon) x.drawImage(icon, midpoint-30, 320, 60, 60);
    const foil = x.createLinearGradient(0, 385, 0, 452);
    foil.addColorStop(0, '#efc775'); foil.addColorStop(.4, '#fffde5'); foil.addColorStop(1, '#e8b564');
    x.shadowBlur = 4; x.shadowOffsetY = 2;
    x.fillStyle = foil;
    if (!revealed) {
      x.font = '700 '+Math.round(4 * titleSize(t.title))+'px "Gowun Batang","AppleMyungjo",serif';
      x.fillText(t.title, midpoint, 416, 313);
      x.fillStyle = '#fadd9f'; x.font = '400 20px "Gowun Batang",serif';
      x.fillText([G.COUNTRY?.[t.country],t.era.split(',')[0]].filter(Boolean).join(' · '), midpoint, 480, 294);
      x.fillStyle = '#f4ebd3'; x.font = '400 16px "Gowun Dodum",sans-serif';
      x.fillText(locked ? '잠긴 책 · 미리보기' : '사건을 해결하면 원작 공개', midpoint, 512);
    } else {
      const latin = t.script === 'latin';
      x.font = latin ? '600 42px "Cormorant Garamond",Georgia,serif' : '700 48px "Noto Serif JP","Yu Mincho",serif';
      const lines = [];
      for (const word of t.original.split(' ')) {
        const i = lines.length-1;
        if (i < 0 || x.measureText(lines[i]+' '+word).width > 310) lines.push(word);
        else lines[i] += ' '+word;
      }
      lines.forEach((s,i) => x.fillText(s,midpoint,415+(i-(lines.length-1)/2)*41,307));
      x.font = latin ? 'italic 600 25px "Cormorant Garamond",Georgia,serif' : '700 23px "Noto Serif JP","Yu Mincho",serif';
      x.fillStyle = '#fadd9f'; x.fillText(t.author,midpoint,479,302);
      x.font = '400 17px "Gowun Batang",serif'; x.fillText([G.COUNTRY?.[t.country],t.year].filter(Boolean).join(' · '), midpoint,512);
      if (stamp) {
        x.translate(293,274); x.rotate(-.21);
        x.fillStyle = '#fff3d9ee'; x.beginPath(); x.arc(0,0,73,0,2*Math.PI); x.fill();
        x.shadowColor = 'transparent'; x.drawImage(stamp,-74,-74,148,148);
      }
    }
    x.restore();
  }
  return {image, card, synopsis, slip, paint};
})();
