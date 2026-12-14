// Miniature enamel brooches. Each SVG has its own paint servers, including in the 3D texture.
window.G=window.G||{};
G.Insignia=(()=>{
  let serial=0;
  const designs=[
    ['밀실의 열쇠','#075956','#031e29','M-5 -8a11 11 0 1 1 10 0L4 -5V21H-4V-5ZM-3 6H-12V12H-4M0 -21v5'],
    ['저택의 촛불','#90243b','#300d22','M0 -25Q-17 -8 -1 -6Q12 -8 0 -25ZM-7 -3H7V17H-7ZM-18 17H18M-11 22H11M8 3Q26 -2 12 12'],
    ['갱도의 불빛','#a95116','#341313','M-14 20H14M-11 16L-14 -7H14L11 16ZM-17 -8L-9 -14H9L17 -8M-6 -14V-19Q0 -26 6 -19V-14M0 -3Q-10 9 0 11Q9 10 0 -3Z'],
    ['밤의 나방','#843f86','#231332','M0 -9V19M-1 -4Q-11 -20 -23 -16Q-23 3 -10 3Q-21 13 -11 19Q-3 19 0 6Q4 19 11 19Q21 13 10 3Q23 3 23 -16Q11 -20 1 -4M-6 -16L0 -9L6 -16'],
    ['멈춘 초침','#285191','#0b1738','M0 -14a17 17 0 1 0 .1 0M0 -22V-14M-5 -22H5M-15 -16L-11 -12M0 -8V4L9 9M-12 3h2M10 3h2M0 13v3'],
    ['두 개의 빗장','#964426','#301424','M-16 -13H16V21H-16ZM-9 -13V-17Q0 -27 9 -17V-13M-20 -5H20M-20 13H20M-5 1H5V7H-5Z'],
    ['해무의 나침반','#087284','#07243d','M-16 -4A17 17 0 0 1 5 -16M16 4A17 17 0 0 1 -5 16M-16 19L-6 -4L16 -19L6 4ZM-6 -4L6 4M-23 0H-16M16 0H23'],
    ['천장의 눈','#305f50','#101c2c','M-23 0Q0 -25 23 0Q0 25 -23 0ZM0 -8A8 8 0 1 1 -.1 -8M0 -22V-17M-15 -17L-12 -13M15 -17L12 -13M0 17V22'],
    ['서리 내린 창','#365b99','#0b2034','M0 -23V23M-20 -12L20 12M-20 12L20 -12M-7 -18L0 -12L7 -18M-7 18L0 12L7 18M-18 -4L-11 -6L-12 -14M18 -4L11 -6L12 -14M-18 4L-11 6L-12 14M18 4L11 6L12 14'],
    ['등대지기','#336b91','#101d30','M-14 19H14M-10 18L-6 -6H6L10 18M-9 -7H9M-6 -7V-16H6V-7M-10 -15L0 -22L10 -15M-12 -12L-22 -9M12 -12L22 -9M-7 9L7 1'],
    ['침묵의 저울','#8c2543','#270f22','M0 -22V17M-10 20H10M-18 -12H18M-14 -11L-22 6H-6L-14 -11M14 -11L6 6H22L14 -11M-22 6Q-14 16 -6 6M6 6Q14 16 22 6'],
    ['수정의 봉인','#258c83','#072a37','M-22 -6L-12 -17H12L22 -6L0 21ZM-22 -6H22M-12 -17L-7 -6L0 21L7 -6L12 -17M-7 -6L0 -17L7 -6'],
    ['흑장미','#9c1232','#170d1b','M0 -22L9 -16L18 -14L20 2L13 14L0 21L-16 13L-21 -2L-15 -16ZM-15 -16L2 -10L13 -3L8 9L-4 11L-11 0L-4 -7L5 -3L1 3L-3 1M8 9L13 14M2 -10L9 -16M-11 0L-21 -2'],
    ['가면무도회','#833058','#1c1127','M0 -10Q10 -16 22 -16L19 5L7 16L0 11L-7 16L-19 5L-22 -16Q-10 -16 0 -10ZM-15 -6Q-6 -5 -4 3Q-13 5 -15 -6ZM15 -6Q6 -5 4 3Q13 5 15 -6Z'],
    ['심야 급행','#4d6777','#131d29','M-15 10V-14Q0 -23 15 -14V10L10 15H-10ZM-10 -10H10V-3H-10ZM0 -9V-4M-10 16L-16 22M10 16L16 22M-8 5h2M6 5h2M-11 20H11'],
    ['숨은 책장','#907044','#2d1b18','M0 -10Q-10 -17 -21 -14V13Q-9 10 0 17Q9 10 21 13V-14Q10 -17 0 -10V17M-15 -7L-7 -5M-15 1L-7 3M8 -13V2L12 -2L15 0V-14'],
    ['암호 화폐','#916029','#302014','M0 -20a20 20 0 1 0 .1 0M-13 -1Q-12 -14 -2 -12V-5M13 1Q12 14 2 12V5M-5 -5H5V5H-5ZM-13 6l4 4M13 -6l-4 -4'],
    ['끊어진 고리','#753f86','#1a132b','M-4 3Q-10 -4 -3 -11L4 -18Q12 -26 19 -18Q25 -12 17 -4L12 1M4 -3Q10 4 3 11L-4 18Q-12 26 -19 18Q-25 12 -17 4L-12 -1M-18 -13L-13 -8M13 8L18 13'],
    ['기억의 미궁','#564c98','#160f32','M-21 1L-15 -14L0 -22L16 -14L22 1L14 17L0 22L-13 15L-14 0L-8 -10L3 -13L12 -5L12 6L3 12L-5 8L-6 0L0 -5L5 0L1 3']
  ];
  const design=b=>designs[parseInt(b.id,10)-1]||designs[0];
  const title=b=>design(b)[0];
  function svg(b,attrs=''){
    const [,hi,lo,d]=design(b),id='brooch'+(++serial),u=k=>'url(#'+id+k+')';
    const gold=u('g'),edge=u('e'),ink=u('i');
    const stops=cs=>cs.map((c,i)=>'<stop offset="'+i/(cs.length-1)+'" stop-color="'+c+'"/>').join('');
    const ring=Array.from({length:24},(_,i)=>'<circle transform="rotate('+i*15+')" cy="-42" r="'+(i%3?1.05:1.8)+'" fill="#ffe7a2"/>').join('');
    const crown=Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+')"><path d="M-14 -41L0 -'+(i%2?59:69)+'L14 -41Z" fill="'+gold+'" stroke="#40210e" stroke-width="2"/><path d="M0 -'+(i%2?56:66)+'V-43H-10Z" fill="#fff4bf"/></g>').join('');
    const wing='<path d="M-144 -35L-48 -24L-40 27L-94 34L-108 20L-102 19L-121 9L-129 -5L-121 -6L-138 -16Z" fill="'+gold+'" stroke="#351b0f" stroke-width="3"/>'+
      '<path d="M-137 -29L-47 -19L-48 21L-93 27L-99 21L-67 11L-118 3L-122 -3L-81 -6L-133 -19Z" fill="'+ink+'"/>'+
      '<path d="M-139 -32L-49 -21M-124 -5L-50 1M-104 17L-56 10" stroke="#fff2c1" stroke-width="2"/>'+
      '<path d="M-126 -21L-59 -10M-111 1L-59 6M-92 21L-57 13" stroke="'+gold+'" stroke-width="3"/>'+
      '<path d="M-95 -18L-82 -13L-95 -10L-106 -15Z" fill="#fff1be"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -73 300 146" '+attrs+'><defs>'+
      '<linearGradient id="'+id+'g" x2=".24" y2="1">'+stops(['#85441d','#fff1ad','#b87e38','#fff8c7','#c28941','#73411f','#edc073'])+'</linearGradient>'+
      '<linearGradient id="'+id+'e" x1=".2" y1="0" x2=".9" y2=".9">'+stops(['#fffad4','#b16c29','#ffdc7e','#783909','#fff4bf'])+'</linearGradient>'+
      '<radialGradient id="'+id+'i" cx=".36" cy=".23" r=".81">'+stops([hi,lo,'#090c14'])+'</radialGradient></defs>'+
      wing+'<g transform="scale(-1 1)">'+wing+'</g>'+crown+
      '<circle r="49" stroke="#42220e" stroke-width="3" fill="'+edge+'"/><circle r="45" fill="#361f13"/>'+ring+
      '<circle r="39" fill="'+gold+'"/><circle r="35.5" fill="'+ink+'" stroke="#170d0a" stroke-width="2"/>'+
      '<path d="M-32 -7Q-17 -46 22 -24Q-8 -23 -32 6Z" fill="#fff" opacity=".1"/>'+
      '<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path transform="translate(0 2) scale(1.14)" d="'+d+'" stroke="#070605" stroke-width="4"/>'+
      '<path transform="scale(1.14)" d="'+d+'" stroke="#ffdf91" stroke-width="3"/></g>'+
      '<path d="M-8 47L0 38L8 47L0 57Z" fill="'+hi+'" stroke="#ffdc91" stroke-width="2"/><path d="M-5 47L0 42V47Z" fill="white"/></svg>';
  }
  return {svg,title};
})();
