// 천 표지에 제목까지 인쇄한다. 글자는 그림이 도착하기 전 또는 로드 실패 시에만 드러난다.
window.G = window.G || {};
G.Bindings = (() => {
  const image = t => 'themes/' + t.id + '/binding.jpg?v=184';
  const esc = s => G.UI.esc(s);
  const stock = [
    ['#bf8c37','#241e16'],
    ['#a95537','#211b16'],
    ['#30434b','#e1d2ad'],
    ['#562c34','#e9cfaa'],
    ['#263f57','#e4c792'],
    ['#82837a','#191c1c'],
    ['#315752','#ebd7ac'],
    ['#5c4432','#eddcba'],
    ['#223d34','#e3d6b6'],
    ['#335368','#efdfb4'],
    ['#555338','#ede0b7'],
    ['#154945','#e5ce96'],
    ['#312d34','#dac399'],
    ['#813e35','#f2dcb3'],
    ['#3c3f40','#eadab8'],
    ['#9a8968','#1e221c'],
    ['#384539','#ebd7a9'],
    ['#6c755a','#f5edce'],
    ['#2a303d','#e2d5b7']
  ];
  function colors(t) {
    const [paper,ink] = stock[Number(t.id.slice(0,2))-1] || ['#eee3cc','#24231e'];
    return {paper,ink};
  }
  function titleSize(title) {
    const units = [...title].reduce((n,c) => n+(c===' ' ? .36 : /[0-9]/.test(c) ? .64 : 1),0);
    return Math.min(13.3, 82/units).toFixed(2);
  }
  function cover(t) {
    const {paper,ink} = colors(t);
    return `<span class="binding" style="--paper:${paper};--letter:${ink};--type:${titleSize(t.title)}cqw">
      <span class="binding-art" aria-hidden="true" style="background-image:url('${image(t)}')"></span>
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
    x.textAlign='center'; x.textBaseline='middle'; x.fillStyle=ink;
    if(locked){
      x.strokeStyle=ink; x.lineWidth=3;
      x.stroke(new Path2D('M40 39V31A10 10 0 0 1 60 31V39 M35 38H65V61H35Z'));
      x.fillRect(48,46,4,8);
    }
    if(!art){
      x.font='700 '+Math.round(4*titleSize(t.title))+'px "Gowun Batang","AppleMyungjo",serif';
      x.fillText(t.title,206,117,330);
      x.font='400 19px "Gowun Batang",serif';
      x.fillText([G.COUNTRY?.[t.country],t.era.split(',')[0]].filter(Boolean).join(' · '),206,164,314);
    }
    if(revealed){
      // 라틴 문자 원제는 두 줄까지 낱말 경계에서 나눈다.
      // 해결한 권은 장서표에 원제와 작가를 기록한다. 위쪽에 인쇄된 한국어 제목은 남긴다.
      // 7·8권의 세로 제목은 y=394까지 내려온다.
      x.fillStyle='#27170845'; x.fillRect(29,405,350,146);
      x.fillStyle='#f7edcf'; x.fillRect(27,402,350,146);
      x.strokeStyle='#987b51'; x.lineWidth=1.3; x.strokeRect(34,409,336,132);
      x.fillStyle='#30251b';
      const latin = t.script === 'latin';
      const family = latin ? '"Cormorant Garamond",Georgia,serif' : '"Noto Serif JP","Yu Mincho",serif';
      x.font='600 '+(latin?33:41)+'px '+family;
      const words=t.original.split(' ');
      let lines=[t.original], best=x.measureText(t.original).width;
      if(latin && best>333){
        for(let i=1;i<words.length;i++){
          const pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')];
          const length=Math.max(...pair.map(s=>x.measureText(s).width));
          if(length<best){best=length;lines=pair}
        }
      }
      lines.forEach((s,i)=>x.fillText(s,202,lines.length===2?432+i*32:448,315));
      x.font=(latin?'italic 600 23px ':'500 22px ')+family;
      x.fillText(t.author,202,497,309);
      x.font='400 16px "Gowun Batang",serif';
      x.fillText([G.COUNTRY?.[t.country],t.year].filter(Boolean).join(' · '),202,524,305);
      if(stamp){
        x.translate(123,340);x.rotate(-.18);
        x.fillStyle='#fff6e4f2';x.beginPath();x.arc(0,0,65,0,Math.PI*2);x.fill();
        x.drawImage(stamp,-66,-66,132,132);
      }
    }
    x.restore();
  }
  return {image, card, synopsis, slip, paint, colors};
})();
