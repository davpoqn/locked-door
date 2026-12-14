// 런처 바탕색은 res/values/ic_launcher_background.xml과 맞춘다.
const night='0x031417';
const resize = n => 'scale='+n+':'+n+':flags=lanczos,format=rgb24';
const pad = (w,h,y='(oh-ih)/2') => 'pad='+w+':'+h+':(ow-iw)/2:'+y+':'+night;
// 가장자리에서 어두운 바탕만 시작 화면 색으로 이어 준다. 금속 테두리와 목도리는 남긴다.
function inset(n) {
  const t = 'clip(min(min(X,W-1-X),min(Y,H-1-Y))/(W*0.12)+clip((max(r(X,Y),max(g(X,Y),b(X,Y)))-36)/55,0,1),0,1)';
  const channel=(c,v)=>c+"='"+v+"+("+c+"(X,Y)-"+v+")*("+t+")'";
  return resize(n)+',geq='+[channel('r',3),channel('g',20),channel('b',23)].join(':')+',format=rgb24';
}
export function iconFilter(n, shape) {
  if(shape==='adaptive') return inset(Math.round(n*0.61))+','+pad(n,n);
  if(shape==='round') return resize(n)+",format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(W/2-hypot(X+0.5-W/2,Y+0.5-H/2),0,1)',format=rgba";
  return resize(n);
}
export function splashFilter(w,h) {
  // iOS는 정사각형의 중앙만 남기는 세로·가로 화면을 모두 고려한다.
  const n=Math.round(Math.min(w,h)*(w===h?0.255:w>h?0.43:0.55));
  const top=Math.round((h-n*1.30)/2);
  const text=(label,size,y,color)=>"drawtext=fontfile=app/vendor/fonts/GowunBatang-Bold.ttf:text='"+label+"':fontsize="+size+":fontcolor="+color+":x=(w-text_w)/2:y="+y;
  return [inset(n),pad(w,h,top),text('탐정의 서재',Math.round(n*.17),top+Math.round(n*1.04),'0xF2E6CB'),
    text('ESCAPE  ·  DEDUCTION',Math.round(n*.047),top+Math.round(n*1.26),'0xD9A449'),'format=rgb24'].join(',');
}
