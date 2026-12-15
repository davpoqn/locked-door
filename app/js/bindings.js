// 그림은 글자 없이 인쇄한다. 서재와 목록에서 같은 제목 위치와 종이색을 쓴다.
window.G = window.G || {};
G.Bindings = (() => {
  const image = t => 'themes/' + t.id + '/binding.jpg?v=183';
  const esc = s => G.UI.esc(s);
  const stock = [
    '#f4e8c9','#c0cbc6','#ddcbbb','#3d3a3d','#e2ddc7','#aeb8b6','#c6d1c7',
    '#483832','#d5dcd6','#273949','#dfcbb4','#d8e0d6','#bcb2a6','#833f36',
    '#e9d6bc','#b4bcb5','#e3d6b7','#c6d4c7','#383d44'
  ];
  function colors(t) {
    const n = Number(t.id.slice(0,2));
    return { paper:stock[n-1] || '#eee3cc', ink:[4,8,10,14,19].includes(n) ? '#f8efd9' : '#24231e' };
  }
  function titleSize(title) {
    const units = [...title].reduce((n,c) => n+(c===' ' ? .36 : /[0-9]/.test(c) ? .64 : 1),0);
    return Math.min(13.3, 82/units).toFixed(2);
  }
  function cover(t) {
    const {paper,ink} = colors(t);
    return `<span class="binding" style="--paper:${paper};--letter:${ink};--type:${titleSize(t.title)}cqw">
      <span class="binding-art" aria-hidden="true" style="background-image:url('${image(t)}')"></span>
      <span class="binding-no" aria-hidden="true">${esc(t.id.slice(0,2))}</span>
      <b class="binding-title">${esc(t.title)}</b>
    </span>`;
  }
  const level = t => '<small class="binding-level">'+G.Honors.level(t)+'</small>';
  function card(t, i, selected) {
    return `<div class="pick-card">
      <button class="pb" type="button" data-read="${i}" aria-label="${esc(t.title)} 줄거리 읽기, 난이도 ${t.diff}단계">${cover(t)}${level(t)}</button>
      <button class="book-tick" type="button" data-pick="${i}" aria-label="${esc(t.title)} 선택" aria-pressed="${selected}"></button>
    </div>`;
  }
  function synopsis(t) {
    return `<div class="binding-detail">
      <div class="binding-volume">${cover(t)}${level(t)}</div>
      <div class="binding-copy">
        <p class="book-era">${esc(t.era)}</p>
        <p class="book-syn">${esc(t.hook)}</p>
        ${t.teaser ? '<p class="binding-teaser">' + esc(t.teaser) + '</p>' : ''}
      </div>
    </div>`;
  }
  function slip(t) {
    return `<div class="binding-row">
      <span class="binding-thumb" aria-hidden="true" style="background-color:${colors(t).paper};background-image:url('${image(t)}')"></span>
      <span><b>${esc(t.title)}</b>${G.Honors.level(t)}</span><span aria-hidden="true">✓</span>
    </div>`;
  }
  function paint(x, t, art, _icon, {locked, revealed, stamp} = {}) {
    const {paper,ink} = colors(t);
    x.save();
    x.scale(x.canvas.width/400, x.canvas.height/560);
    x.fillStyle = paper;
    x.fillRect(0,0,400,560);
    if(art) x.drawImage(art,0,0,400,560);
    const seam = x.createLinearGradient(0,0,29,0);
    for (const [pos,c] of [[0,'#130d0640'],[.21,'#fffdfa14'],[.52,'#1a0f0b25'],[.73,'#ffffff18'],[1,'#ffffff00']]) seam.addColorStop(pos,c);
    x.fillStyle = seam; x.fillRect(0,0,29,560);
    x.textAlign='center'; x.textBaseline='middle';
    x.fillStyle=ink; x.font='400 26px Georgia,serif';
    x.fillText(t.id.slice(0,2),354,40);
    if(locked){
      x.strokeStyle=ink; x.lineWidth=3;
      x.stroke(new Path2D('M40 39V31A10 10 0 0 1 60 31V39 M35 38H65V61H35Z'));
      x.fillRect(48,46,4,8);
    }
    if(!revealed){
      x.font='700 '+Math.round(4*titleSize(t.title))+'px "Gowun Batang","AppleMyungjo",serif';
      x.fillText(t.title,206,117,330);
      x.font='400 19px "Gowun Batang",serif';
      x.fillText([G.COUNTRY?.[t.country],t.era.split(',')[0]].filter(Boolean).join(' · '),206,164,314);
    } else {
      // 라틴 문자 원제는 두 줄까지 낱말 경계에서 나눈다.
      const latin = t.script === 'latin';
      const family = latin ? '"Cormorant Garamond",Georgia,serif' : '"Noto Serif JP","Yu Mincho",serif';
      x.font='600 '+(latin?36:44)+'px '+family;
      const words=t.original.split(' ');
      let lines=[t.original], best=x.measureText(t.original).width;
      if(latin && best>333){
        for(let i=1;i<words.length;i++){
          const pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')];
          const length=Math.max(...pair.map(s=>x.measureText(s).width));
          if(length<best){best=length;lines=pair}
        }
      }
      lines.forEach((s,i)=>x.fillText(s,206,lines.length===2?85+i*36:105,333));
      x.font=(latin?'italic 600 23px ':'500 22px ')+family;
      x.fillText(t.author,206,155,310);
      x.font='400 16px "Gowun Batang",serif';
      x.fillText([G.COUNTRY?.[t.country],t.year].filter(Boolean).join(' · '),206,180,305);
      if(stamp){
        x.translate(308,467);x.rotate(-.18);
        x.fillStyle='#fff6e4f2';x.beginPath();x.arc(0,0,69,0,Math.PI*2);x.fill();
        x.drawImage(stamp,-70,-70,140,140);
      }
    }
    x.restore();
  }
  return {image, card, synopsis, slip, paint, colors};
})();
