// Woodwork, pressed earth and foliage, in room metres. Batches belong to the
// room (or the prop being hidden) and do not add investigation or walking targets.
window.G = window.G || {};
G.Artisan = (() => {
  const T=THREE, V=T.Vector3, PI=Math.PI, TAU=2*PI;
  const garden=rm=>rm.theme==='01-yellow-room' && rm.title==='정원과 떡갈나무 숲';
  // Each shot starts at the authored position. Columns are bounce palette,
  // practical exposure (%), vertical angle and pan. First-person pan is in
  // degrees to the right, overview pan / depth in % of the follow half-span.
  // The optional final field replaces only the initial overview zoom.
  const shots={
    '1.1': ['leaf',97,32,1,-6], // 정원·창틀의 금빛 유지
    '1.2': ['enamel',88,-15,-5], // 계단과 현관의 높이
    '1.3': ['linen',76,-14,-9], // 실험대 모서리·타일 반사
    '1.4': ['lamp',77,-17,7], // 방문과 바닥 흔적 보존
    '1.5': ['oak',77,52,16,-13,.005], // 서랍장과 침대 사이 바닥
    '1.6': ['mist',100,-20,4], // 물가의 돌과 연못
    '1.7': ['oak',89,-14,-42], // 카운터와 벽걸이
    '1.8': ['leaf',94,36,-16,-13], // 오두막·골목의 높이
    '1.9': ['linen',92,42,15,-17], // 갤러리의 문과 계단
    '1.10': ['blue',103,-12,-81], // 별채 옆과 열린 창
    '2.1': ['oak',98,-10,33], // 침대와 현관 홀
    '2.2': ['linen',78,-13,4], // 샹들리에와 객실 원근
    '2.3': ['mist',98,43,10,-13], // 창문·복도 경계
    '2.4': ['enamel',81,-13,-20], // 난로와 창가 가구
    '2.5': ['blue',106,-13,-44], // 작은 방 문간
    '2.6': ['linen',90,-20,4], // 남자와 빈 방
    '2.7': ['oak',93,-15,5], // 다락 천장과 사람
    '3.1': ['iron',92,-14,0], // 감시소·궤도 수렴점
    '3.2': ['coal',106,47,-4,-23,.095], // 막장 분기
    '3.3': ['coal',94,41,8,-10], // 방화문·탄차 궤도
    '3.4': ['colliery',92,46,21,-15,.125], // 사무소와 갱도
    '3.5': ['coal',98,-20,-17], // 항아리와 판벽
    '3.6': ['coal',88,43,-10,-10], // 봉쇄벽과 인부
    '3.7': ['iron',87,-8,-15,-13], // 벽석과 불탄 갱목
    '3.8': ['iron',103,-11,6], // 덤프장 먼 벽
    '3.9': ['iron',95,-10,0], // 승강기 상단
    '4.0': ['lamp',85,-13,0], // 불상 전시대
    '4.1': ['paper',47,-18,5], // 하숙방 창과 다다미
    '4.2': ['linen',88,-14,-29], // 테이블과 방문객
    '4.3': ['paper',79,-17,32], // 미닫이와 방석
    '4.4': ['paper',78,-12,-98], // 시계와 시즈코
    '4.5': ['blue',98,47,-12,-7], // 좁은 대들보
    '4.6': ['iron',102,44,-9,-6], // 헛간 가장자리
    '4.7': ['mist',94,39,14,-8], // 지붕과 부두
    '4.8': ['blue',78,-4,17], // 운전석과 등받이
    '4.9': ['oak',92,-15,8], // 서재의 손님
    '4.10': ['lamp',84,-16,-7], // 침대와 등잔
    '4.11': ['paper',89,-9,-21], // 복도 끝과 달력
    '4.12': ['iron',106,-18,16], // 창고의 들보
    '4.13': ['paper',49,-22,-18], // 첫 하숙방보다 잦아든 등빛
    '5.0': ['oak',91,-15,12], // 사주와 책상
    '5.1': ['leaf',84,39,6,-13], // 베란다 차양
    '5.2': ['enamel',72,-16,18], // 진료대와 창가
    '5.3': ['leaf',94,38,13,-12], // 헛간 지붕과 정원
    '5.4': ['oak',91,-14,12], // 책상 너머 문틀
    '5.5': ['linen',88,41,12,-14], // 타일과 커튼
    '5.6': ['linen',88,-14,-6], // 창과 방문객
    '5.7': ['paper',75,-16,-10], // 침대와 하인
    '5.8': ['linen',85,-13,46], // 침실과 증인
    '5.9': ['oak',85,-15,-8], // 비서와 문
    '5.10': ['iron',90,-13,13], // 차체 결
    '5.11': ['lamp',87,42,-9,-9], // 양쪽 객실 경계
    '5.12': ['oak',83,-11,19], // 피아노와 방문객
    '5.13': ['lamp',77,-13,81], // 서랍과 아파트
    '5.14': ['blue',91,38,12,-19], // 울타리와 잔디
    '5.15': ['linen',86,-17,9], // 창가와 웨이터
    '5.16': ['lamp',48,-13,-4], // 홀 원근과 종업원
    '6.1': ['blue',74,-17,63], // 부엌의 등잔과 뒷문
    '6.2': ['blue',95,41,-18,-9], // 계단과 좁은 복도
    '6.3': ['lamp',84,46,-22,-17,.13], // 층계의 인물 겹침
    '6.4': ['iron',106,37,-8,-15], // 건물 입면
    '6.5': ['linen',76,-18,131], // 침대와 옷장
    '6.6': ['linen',84,-13,13], // 증인과 심리장
    '6.7': ['lamp',58,-18,12], // 탁상과 벽 수건
    '6.8': ['oak',89,-23,-7], // 벤치와 서류
    '6.9': ['blue',78,-14,-14], // 방문과 방주인
    '6.10': ['lamp',83,41,0,-18], // 중앙 통로와 무대
    '6.11': ['oak',84,-12,23], // 법정과 책상
    '6.12': ['lamp',69,-13,9], // 장관과 벽난로
    '7.0': ['iron',96,-17,6], // 유리창과 사무원
    '7.1': ['blue',98,-14,-27], // 창과 테이블
    '7.2': ['paper',83,50,18,-22], // 입구와 다다미
    '7.3': ['paper',93,48,-10,-15], // 층계와 마루
    '7.4': ['linen',84,-14,12], // 간이침대와 창
    '7.5': ['mist',84,45,5,-14,0.41], // 해안 망대와 사람
    '7.6': ['blue',76,-10,14], // 소파와 방문객
    '7.7': ['paper',88,-24,-10], // 벽과 밥상
    '7.8': ['lamp',95,39,8,-14], // 마당과 저택
    '7.9': ['iron',96,41,-18,12], // 창고 옆 골목
    '7.10': ['mist',103,-8,-23], // 멀리 있는 사당과 수평선
    '7.11': ['leaf',99,-5,-29], // 인물과 숲 가장자리
    '7.12': ['coal',76,42,15,9], // 암벽 밝기
    '8.0': ['blue',107,41,13,-13,0.26], // 벽과 벤치가 있는 골목
    '8.1': ['paper',88,-22,-4], // 다락방 문틀
    '8.2': ['lamp',90,53,11,-9,0.06], // 겹치는 들보 방향
    '8.3': ['blue',102,-4,7], // 다락의 다음 들보
    '8.4': ['paper',55,-21,-10], // 낮은 찻상과 사람
    '8.5': ['paper',51,-20,13], // 사부로 방의 등잔
    '8.6': ['blue',96,48,-10,-15], // 희미한 불빛의 바닥
    '8.7': ['mist',74,-11,-78], // 벽 대신 보이는 계단과 복도
    '8.8': ['paper',52,-20,-12], // 현장 검증과 목격자
    '8.9': ['paper',62,-23,-6], // 마지막 창살
    '9.0': ['oak',97,43,7,-16], // 복도 깊이
    '9.1': ['lamp',78,-12,-14], // 침실과 안락의자
    '9.2': ['mist',79,-14,-7], // 침대·사람 명도차
    '9.3': ['mist',94,37,-18,-12,0.34], // 바깥 돌난간
    '9.4': ['lamp',78,-12,-2], // 책상과 샹들리에
    '9.5': ['linen',92,-10,22,-18,0.18], // 난간에서 복도와 리넨 벽장 쪽
    '9.6': ['oak',86,-13,-11], // 책장과 방문
    '9.7': ['blue',104,-12,3], // 잠긴 서재 중앙
    '9.8': ['lamp',75,-11,16], // 시녀와 문
    '9.9': ['oak',79,-12,-7], // 침대와 뒷문
    '10.0': ['lamp',80,-19,-4], // 실험대 표면
    '10.1': ['blue',104,39,15,-9,0.16], // 등대 가는 길
    '10.2': ['lamp',91,-13,-61], // 등대 계단의 회전축 옆
    '10.3': ['blue',72,-10,6], // 등실 렌즈와 근무자
    '10.4': ['mist',102,-17,27], // 바위 사이로 보이는 해안
    '10.5': ['lamp',79,-20,5], // 창고의 벽과 가까운 바닥
    '10.6': ['lamp',72,-16,-22], // 무전 장비와 방문객
    '10.7': ['blue',101,43,-12,-10], // 회랑 안쪽
    '10.8': ['lamp',67,46,8,-9], // 관사 복도
    '11.1': ['police',83,35,-12,-17], // 대문과 순사 옆얼굴
    '11.2': ['paper',80,49,6,-9], // 다실의 창호
    '11.3': ['leaf',90,41,-7,-12], // 정원과 대청
    '11.4': ['paper',75,-23,-21], // 창과 서안
    '11.5': ['police',93,33,-11,4,0.065], // 돌담과 순사
    '11.6': ['police',80,-15,-2], // 경찰서 창구와 얼굴
    '11.7': ['paper',78,-23,14], // 화로와 미닫이
    '11.8': ['linen',80,-19,14], // 의자와 시험관
    '11.9': ['jurist',77,-17,-131], // 서재의 등잔과 책상
    '12.0': ['blue',99,-11,6], // 식당으로 이어지는 유리 고정창과 통로
    '12.1': ['linen',95,-15,12], // 문 옆 침대
    '12.2': ['blue',82,-10,0], // 현관과 정원문
    '12.3': ['lamp',78,-17,12], // 서재의 책상
    '12.4': ['blue',65,-15,-28], // 하인 방 창문과 침대
    '12.5': ['blue',95,-16,17], // 침대 옆 가구
    '12.6': ['oak',84,-12,-35], // 난로와 서재로 가는 통로
    '12.7': ['mist',104,38,-13,7], // 성채의 문과 우물
    '12.8': ['blue',99,42,15,-12], // 절벽 가장자리
    '12.9': ['lamp',75,-20,-8], // 지하 테이블과 등
    '12.10': ['lamp',64,-17,20], // 호텔 창가와 벽면
    '12.11': ['linen',83,-15,82], // 호텔 탁자와 벽난로
    '12.12': ['oak',95,-16,16], // 경찰청 책상
    '13.1': ['iron',104,-1,1], // 석조 예배당과 분수
    '13.2': ['gala',85,-5,-3], // 큰 홀과 대계단 아치
    '13.3': ['lamp',72,-13,-33], // 장막과 진열장 사이
    '13.4': ['lamp',85,49,-18,-10], // 대계단 뒤 문
    '13.5': ['lamp',91,41,0,-15], // 축을 맞춘 아치
    '13.6': ['iron',94,-18,5], // 종루 그림자
    '13.7': ['blue',102,-9,-46], // 복도에서 보이는 옻칠 강철문
    '13.8': ['enamel',85,-14,-22], // 창가의 탁자
    '13.9': ['oak',93,-22,-110], // 복도와 책상
    '13.10': ['lamp',90,40,-16,-13], // 예배당 좌석과 단상
    '13.11': ['blue',88,39,8,-14], // 묘소의 백석
    '14.1': ['gala',87,-9,0], // 무대와 악단
    '14.2': ['blue',79,52,17,-9,0], // 화장대와 옷장 경계
    '14.3': ['blue',105,-8,-52], // 담장 옆을 따라 보이는 골목
    '14.4': ['oak',93,-18,9], // 의자와 문틀
    '14.5': ['linen',91,40,-13,-15], // 강당 단상과 좌우 객석
    '14.6': ['enamel',53,-13,0], // 석고 표면과 조각대
    '14.7': ['lamp',85,-14,10], // 침실 문·머리맡
    '14.8': ['oak',82,-20,13], // 수집실의 바닥 질감
    '14.9': ['leaf',92,-9,65], // 나무와 벤치
    '14.10': ['oak',101,-15,-7], // 응접실 창과 의자
    '14.11': ['enamel',85,-19,-1], // 교장실의 낮은 탁자
    '14.12': ['blue',102,-16,18], // 서재 벽과 탁상
    '14.13': ['lamp',78,-22,-14], // 술집 상과 등잔
    '14.14': ['blue',108,39,9,9,0.27], // 해안의 암석과 인물
    '14.15': ['iron',89,42,15,-15], // 네거리 차량
    '14.16': ['linen',78,-14,58], // 테이블 너머 증인
    '14.17': ['paper',90,47,13,-9], // 좁은 객차의 등받이
    '14.18': ['mist',95,40,15,-14], // 옥상의 난간과 기둥
    '14.19': ['lamp',95,42,-11,-16], // 초가와 마당
    '15.0': ['oak',88,-10,6], // 열차 통로와 맞은편 노인
    '15.1': ['rail',100,37,-21,-15,0.191], // 기관차 운전실과 승무원
    '15.2': ['rail',101,-9,13], // 기관고 차체와 하늘
    '15.3': ['iron',95,42,13,-16], // 선로와 지면 경계
    '15.4': ['police',88,-13,-5], // 파출소 조명
    '15.5': ['iron',108,37,9,-16], // 축사 처마
    '15.6': ['blue',112,37,-17,-13], // 나무 아래 인물
    '15.7': ['iron',93,-16,30], // 기관고 서류와 책상
    '15.8': ['paper',90,-11,-13], // 낮은 상과 장의사
    '15.9': ['mist',92,-18,-30], // 온실 유리와 인물
    '15.10': ['paper',61,-18,10], // 안방의 다다미와 사람
    '15.11': ['rail',93,-11,8], // 대합실 벤치
    '15.12': ['yard',96,-7,-24,12,0.31], // 역 선로와 승강장
    '16.1': ['lamp',47,-16,2], // 찻집 창가 밝기
    '16.2': ['blue',108,38,13,-9,0.19], // 큰길 맞은편 상점
    '16.3': ['lamp',65,-17,8], // 서가·책등·고서
    '16.4': ['paper',53,-21,11], // 안방의 짚결
    '16.5': ['blue',94,-18,-10], // 개수대와 뒷문
    '16.6': ['blue',93,34,8,-11], // 좁은 마당의 처마
    '16.7': ['blue',76,-14,49], // 창살과 마주 선 인물
    '16.8': ['blue',108,-13,9], // 골목의 인물과 등불
    '16.9': ['paper',54,-16,23], // 왼쪽에 책 둑을 남기고 오른쪽 어깨까지 담는다.
    '16.10': ['iron',96,43,-10,-13], // 가게 통로 그늘
    '17.0': ['oak',94,-16,12], // 공장 지배인
    '17.1': ['enamel',71,-21,-6], // 계산실 지폐와 작업대
    '17.2': ['lamp',95,37,-8,-9], // 여관 문과 인물
    '17.3': ['oak',88,-17,9], // 사다리와 가게
    '17.4': ['paper',78,-21,-11], // 오후 창가와 서안
    '17.5': ['lamp',68,-23,-17], // 창구와 바닥
    '17.6': ['paper',57,-12,44], // 이부자리 곁의 손님
    '17.7': ['blue',109,36,19,-16], // 길가의 인물과 가판대
    '17.8': ['iron',80,-13,-7], // 인쇄대의 종이
    '17.9': ['paper',82,-21,-8], // 아침의 창과 방석
    '18.0': ['leaf',96,40,-13,-15], // 대합 벤치와 버스 정류장
    '18.1': ['blue',96,-17,15], // 침대와 동행
    '18.2': ['linen',86,-13,-18], // 기둥과 출입문
    '18.3': ['linen',77,-11,8,-3,.13], // 복도와 시민
    '18.4': ['oak',82,-18,6], // 주방의 창빛
    '18.5': ['paper',89,-17,-17], // 침실 미닫이
    '18.6': ['lamp',80,-20,-18], // 서재의 방문객
    '18.7': ['mist',94,41,-9,-16], // 길·수레
    '18.8': ['linen',93,49,10,-16], // 내부 복도와 난간
    '18.9': ['blue',106,37,8,-13], // 정원 석등과 벤치
    '18.10': ['blue',78,-13,-6], // 식탁보 반사
    '18.11': ['paper',80,-12,3], // 여관에 서 있는 안내인과 창호
    '18.12': ['linen',83,-12,7], // 침실의 창
    '19.1': ['ward',74,-21,-24], // 청색 문과 머리맡
    '19.2': ['ward',80,39,24,-21,.045], // 복도의 소실점
    '19.3': ['mist',82,-20,7], // 욕실 타일
    '19.4': ['blue',87,-31,84], // 간병인 자리에서 보이는 가림막
    '19.5': ['linen',80,-12,0], // 교수실 아침의 원근
    '19.6': ['leaf',95,39,11,-14], // 야외의 나뭇잎
    '19.7': ['blue',100,45,-10,-12], // 창고와 절의 경계
    '19.8': ['enamel',91,47,6,-13], // 해부실 벽과 작업대
    '19.9': ['lamp',73,-12,0], // 교수실 밤의 원근
    '19.10': ['blue',101,-22,-18], // 돌아온 병실의 달빛
  };
  // Sky bounce, light reflected off the ground, warm key, and relative strengths.
  const swatches={
    leaf:  [0xb9d0df,0x564b39,0xffdda5,1.04,.98],
    mist:  [0xb5c9d3,0x404143,0xeee4d0,1.11,.92],
    linen: [0xb6cad5,0x594c43,0xfbe7cb,1.05,.92],
    enamel:[0xacbfcf,0x4c4f4b,0xf7e6d5,1.02,.87],
    iron:  [0xaec1d0,0x393239,0xf4d29f,1.11,.97],
    colliery:[0xb2c2d8,0x584334,0xffdfac,1.21,.90],
    yard:  [0xafcadc,0x514840,0xecdcc4,1.11,.88],
    blue:  [0x91abce,0x343142,0xf2cf9d,1.16,.96],
    coal:  [0x849cb5,0x423024,0xffbd76,1.12,.91],
    paper: [0xacc1cf,0x554438,0xf5dfc4,.96,.83],
    oak:   [0xc0cbd6,0x523b31,0xffd6a0,1.03,.96],
    lamp:  [0x939fb7,0x4a3024,0xffc689,1.06,.92],
    gala:  [0x9e9ab9,0x582b2a,0xffda9d,1.16,1.12],
    rail:  [0xacc5d3,0x464048,0xffddac,1.23,1.03],
    jurist:[0xcedce9,0x5a3d31,0xffdcad,1.04,.79],
    ward:  [0x95b2c9,0x36484b,0xe6d7bf,1.02,.82],
    police:[0xb6ccde,0x634a3c,0xf8dfc2,1.13,.86]
  };
  // In landscape the canopy, carriage and figures would exceed the
  // short side of the viewport. Widen only the default near framing.
  const wideClose={'5.1':1.34,'15.1':1.90,'11.9':1.13,'19.2':1.12,'6.3':1.14};
  // Cool returns preserve the silhouette of ink and timber in warm rooms.
  // [sky, underside, key, sky/ambient/key gain, camera light gain].
  // These are incident light colours, never a tint over the final image.
  const returns={
    vellum:[0xd3e4eb,0x936749,0xffebc2,1.11,1.08,.94,1],
    silk:  [0xc7dcf3,0x8a5650,0xffedcd,1.09,1.08,.96,1],
    shed:  [0xabc1d9,0x765754,0xfac599,1.15,1.13,.94,.95],
    brass: [0xb4c9dc,0x905434,0xffc27b,1.08,1.08,.93,.88],
    straw: [0xd7e5e4,0x937444,0xffefd9,1.12,1.06,.91,.87],
    quay:  [0xb5d4de,0x565863,0xffdaaf,1.08,1.12,.93,1],
    beam:  [0xa8bfd4,0x795648,0xfac289,1.16,1.16,.91,1.04],
    moon:  [0x92add6,0x464968,0xb6cfed,1.17,1.16,.89,.92],
    coral: [0x9cbed2,0x8a553d,0xffb168,1.12,1.04,.94,.90],
    stone: [0xc1d7e5,0x645f50,0xffdeaa,1.06,1.08,.96,1],
    ink:   [0xc1d8e3,0x776251,0xffead1,1.14,1.12,.94,1],
    cedar: [0xb0c5d4,0x995431,0xffca8c,1.12,1.04,.91,.85],
    lane:  [0x93accd,0x694650,0xffbf85,1.18,1.11,.92,.95],
    coach: [0xb1c6d5,0x715b4c,0xffdfb8,1.00,1.02,.96,.89],
    chalk: [0xc4dfe9,0x797968,0xffecc4,1.08,1.06,.94,.82],
    gas:   [0x94a2b1,0x7d5644,0xffc280,1.12,1.09,.93,.68],
    frost: [0xbfdaed,0x68798a,0xffeed3,1.07,1.08,.90,.74],
    slate: [0x8fa6c3,0x465066,0xacc5da,1.12,1.15,.86,.59],
    salt:  [0xa1c7d3,0x496575,0xc2daf0,1.13,1.12,.91,.77],
    nickel:[0xb5cdd7,0x71604a,0xffdfb5,1.08,1.06,.91,.73],
    soot:  [0xa8bbcd,0x655854,0xffd9a8,1.13,1.12,.94,.76],
    rush:  [0xc7d6da,0x987953,0xffe5b6,1.07,1.05,.93,.68],
    seam:  [0x8daac4,0x655047,0xe1b282,1.21,1.16,.83,.86],
    smoke: [0x8598ae,0x614843,0xdda684,1.17,1.16,.82,.73],
    tide:  [0x78abbb,0x43576e,0x9cbcd3,1.15,1.18,.80,.84],
    chalkRock:[0xb2cddd,0x62675e,0xffdbb2,1.10,1.08,.92,.80],
    pewter:[0x96b0c8,0x5d5564,0xffdfb4,1.14,1.10,.93,.81],
    nave:  [0x839ec5,0x694857,0xffb675,1.15,1.09,.93,.68],
    gala:  [0xb8bde2,0x8d4f4e,0xffce90,1.08,1.07,.93,.74],
    hearth:[0xabbbd1,0x805c47,0xffcd8e,1.09,1.07,.89,.78],
    ward:  [0xbad2d4,0x6d776d,0xe3e1cc,1.06,1.09,.88,.72],
    gauze: [0xcbdfe7,0x708383,0xd8e9eb,1.12,1.08,.90,.78]
  };
  // Keyed by the authored room number. Injuu and Yaneura start at zero.
  const byRoom={
    '03-koki':[null,'soot','seam','smoke','nickel','seam','smoke','smoke','soot','seam'],
    '07-kotou-no-oni':['ink','slate','chalk','rush','vellum','chalkRock','nave','rush','cedar','shed','chalkRock','tide','seam'],
    '12-crystal-stopper':['moon','frost','slate','brass','pewter','slate','ink','chalkRock','tide','pewter','hearth','chalk','nickel'],
    '13-kokushikan':[null,'pewter','nave','pewter','beam','pewter','shed','slate','pewter','ink','nave','slate'],
    '14-main':[null,'gala','silk','lane','ink','brass','chalk','silk','vellum','chalkRock','hearth','ink','slate','hearth','tide','chalk','silk','coach','coral','straw'],
    '18-furenzoku':['chalkRock','slate','hearth','silk','nickel','rush','ink','chalkRock','rush','moon','hearth','chalk','silk'],
    '19-dogura-magura':[null,'ward','ward','gauze','pewter','ink','chalk','slate','ward','gas','slate'],
    '02-leavenworth':[null,'vellum','silk','silk','vellum','shed','vellum','shed'],
    '04-injuu':['brass','straw','silk','straw','straw','beam','quay','quay','moon','vellum','brass','straw','shed','brass'],
    '05-trent':['ink','chalk','frost','chalk','vellum','silk','silk','vellum','silk','vellum','nickel','shed','silk','gas','slate','nickel','gas'],
    '06-big-bow':[null,'slate','slate','gas','quay','frost','ink','gas','shed','slate','gas','ink','gas'],
    '08-yaneura':['lane','straw','beam','beam','brass','coral','beam','straw','brass','coral'],
    '09-greene':['frost','silk','silk','frost','gas','vellum','ink','slate','silk','silk'],
    '10-toudaiki':['nickel','salt','salt','nickel','salt','shed','nickel','salt','gas'],
    '11-shinri-shiken':[null,'stone','straw','stone','straw','stone','ink','straw','ink','vellum'],
    '15-tomurai':['coach','soot','soot','nickel','ink','shed','slate','ink','rush','chalk','rush','soot','soot'],
    '16-d-zaka':[null,'cedar','lane','brass','cedar','moon','moon','lane','lane','vellum','cedar'],
    '17-nisen-douka':['ink','vellum','quay','rush','rush','shed','gas','lane','nickel','chalk']
  };
  function reflectedLight(take,sky,ambient,sun,hand,t){
    const {surface,moodBy,key}=take;
    const st=G.Play?.cur?.st;
    const mood=moodBy?.[st?.phase];
    let which=surface;
    if(mood==='night')which=key==='11.5'?'lane':'moon';
    else if(mood==='lamp')which='brass';
    else if(mood==='dusk')which=key==='4.7'?'coral':key==='11.9'?'brass':'shed';
    else if(mood==='day'&&key==='2.5')which='vellum';
    // Read the existing puzzle state only. The club gas, bedroom lamps,
    // archive candle and lighthouse beam must be legible when extinguished.
    const phase=st?.phase;
    const flags=st?.flags;
    if(key==='3.2'&&flags?.boom)which=flags.fell?'smoke':'coral';
    if(key==='7.6'&&flags?.shot)which=flags.got_lantern?'brass':'slate';
    if(key==='7.10')which=mood==='dusk'?'coral':'chalkRock';
    if(key==='7.12')which=phase==='dark'?'slate':phase==='flood'?'tide':'seam';
    if(key==='12.1'&&flags?.sun)which='chalk';
    if(key==='13.3'&&flags?.uvon)which='gauze';
    if((key==='13.10'&&flags?.blackout)||(key==='14.11'&&flags?.dark))which='slate';
    if(key==='19.1'&&flags?.dawn)which='gauze';
    if(key==='19.8'&&flags?.lamps)which='nickel';
    if(key==='6.10'||key==='6.12'||key==='9.1'||key==='9.7')
      which=mood==='night'?'slate':phase==='day'?'frost':'gas';
    if(key==='6.3')which=mood==='night'?'slate':mood==='dusk'?'quay':'gas';
    if(key==='10.0'&&st?.flags?.out)which='salt';
    // With the faulty bulb fitted, light should come from the doorway.
    // Keep the actual switch and point light entirely under room control.
    const outage=key==='16.4'&&st?.flags?.oldin&&!st.flags.rejoin;
    if(outage)which='moon';
    const [a,b,c,h,f,k,near]=returns[which];
    sky.color.lerp(t.setHex(a),.42);
    sky.groundColor.lerp(t.setHex(b),.37);
    sun.color.lerp(t.setHex(c),.46);
    sky.intensity*=h;ambient.intensity*=f;sun.intensity*=k;
    if(hand)hand.intensity*=near;
    // Reflected light can follow a practical but must not take its place.
    // Leave a floor of ambient light for the doors and the return route.
    if(key==='3.2'&&flags?.boom){
      sun.intensity*=flags.fell?.63:.92;
      if(hand)hand.intensity*=flags.fell?.8:.68;
    }
    if(key==='3.7'){
      // Cold reflected light from the pale fire door, behind the debris.
      sky.intensity*=1.12;
      if(hand)hand.intensity*=1.08;
    }
    if(key==='7.12'&&phase==='dark'){
      sky.intensity*=.88;sun.intensity*=.70;
      if(hand)hand.intensity*=.83;
    }
    if(key==='13.10'&&flags?.blackout){
      sky.intensity*=.69;sun.intensity*=.47;
      if(hand)hand.intensity*=.48;
    }
    if(key==='14.11'&&flags?.dark){
      sky.intensity*=.76;sun.intensity*=.55;
      if(hand)hand.intensity*=.59;
    }
    if(key==='19.1'&&flags?.dawn){
      sky.intensity*=1.12;sun.color.lerp(t.setHex(0xb7d8eb),.45);
    }
    if(key==='6.10'&&mood==='night'){
      // Leave enough cool sidelight to find the chairs and exit.
      sky.intensity*=.68;sun.intensity*=.59;
      if(hand)hand.intensity*=.36;
    }
    if((key==='9.1'&&mood==='night')||(key==='9.7'&&phase==='dark')){
      sky.intensity*=.83;sun.intensity*=.76;
      if(hand)hand.intensity*=.55;
    }
    if(key==='5.8'&&mood==='night'){
      // The point light from the open doorway should lead the eye.
      // The near-camera light was bleaching the adjacent wardrobe too.
      sky.intensity*=.79;sun.intensity*=.76;
      if(hand)hand.intensity*=.44;
    }
    if(key==='10.0'&&st?.flags?.out){
      // The research desk still has its own lamp.
      sky.intensity*=.86;
      if(hand)hand.intensity*=.74;
    }
    if(key==='5.14'&&phase==='2230')sun.color.lerp(t.setHex(0xccb896),.32);
    // A full eye-height fill is brighter at night than the roof apertures
    // by day. Keep the practical shaft and knot light as the main sources.
    const roof=key==='8.3'||key==='8.6'||key==='8.2'&&mood==='night';
    if(roof){
      sky.intensity*=.83;
      sun.color.lerp(t.setHex(0xabc0d8),.55);
      if(hand)hand.intensity*=.23;
    }
    if(key==='4.5'&&hand)hand.intensity*=.60;
    if(key==='4.4'&&mood==='lamp'&&hand)hand.intensity*=.57;
    if(key==='16.4'&&!outage&&hand)hand.intensity*=.68;
    if(outage){
      ambient.color.lerp(t.setHex(0x535f78),.8);
      sky.intensity*=.70;sun.intensity*=.61;
      if(hand)hand.intensity*=.25;
    }
  }
  function shot(rm,n){
    if(!rm || !rm.theme || !/^\d\d-/.test(rm.theme))return null;
    const key=parseInt(rm.theme,10)+'.'+n,raw=shots[key];
    if(!raw)return null;
    const [tone,power,angle,pan,depth=0,zoom]=raw;
    const wideAngle=key==='15.1'?26:key==='1.5'?46:angle;
    const take={key,tone,power:power/100,angle,pan,depth,zoom,wide:wideClose[key]||1,wideAngle};
    if(byRoom[rm.theme]?.[n]){
      take.surface=byRoom[rm.theme][n];take.moodBy=rm.moodBy;
    }
    return take;
  }
  // Always start with the phase's original light values. Never change the
  // on/off state or bake a temporary source (e.g. a torch) into a surface.
  function illuminate(take,sky,ambient,sun,hand){
    if(!take)return;
    const [a,b,c,s,k]=swatches[take.tone],t=new T.Color();
    sky.color.lerp(t.setHex(a),.43);sky.groundColor.lerp(t.setHex(b),.41);
    sun.color.lerp(t.setHex(c),.33);
    sky.intensity*=s;sun.intensity*=k;
    ambient.intensity*=1+(s-1)*.55;
    if(hand)hand.intensity*=take.power;
    if(take.surface)reflectedLight(take,sky,ambient,sun,hand,t);
    // Preserve the contrast between the two *real* candle positions. The
    // near-eye fill would otherwise swamp both on the white spiral wall.
    if(take.key==='10.2'){
      sky.color.lerp(t.setHex(0x8296a7),.46);
      sun.intensity*=.72;
      if(hand)hand.intensity*=G.Play?.cur?.st?.flags?.lit ? .35 : .25;
    }
    if(take.key==='3.3'&&hand)hand.intensity*=.71;
    if(take.key==='14.3'&&hand)hand.intensity*=.56;
    if(take.key==='15.1'){
      sky.color.lerp(t.setHex(0x91abcb),.3);
      sky.intensity*=1.09;
    }
  }

  // Velvet drops and gilt passementerie painted in wall space behind the
  // orchestra. The bandshell meets the stage but does not extend into the hall.
  function bandshell(x,w,h,H) {
    x.save();x.translate(w*.5,h);x.scale(w/9,-h/H);
    const r=seed(1938);
    const rect=(a,b,c,d,col)=>{x.fillStyle=col;x.fillRect(a,b,c,d)};
    rect(-2.65,.26,5.3,3.43,'#221318b8');
    const cloth=x.createLinearGradient(0,.34,0,3.6);
    for(const [at,col] of [[0,'#240f19'],[.41,'#66232d'],[.75,'#802639'],[1,'#3c1821']])cloth.addColorStop(at,col);
    rect(-2.43,.35,4.86,3.21,cloth);
    for(let i=0;i<29;i++){
      const a=-2.43+i*4.86/29,d=4.86/29;
      const g=x.createLinearGradient(a,0,a+d,0);
      for(const [t,c] of [[0,'#190c18c0'],[.4,'#b9574545'],[.6,'#ef8f6421'],[1,'#130d1aab']])g.addColorStop(t,c);
      rect(a,.35,d+.003,3.2,g);
    }
    for(let j=0;j<1000;j++)rect(4.82*(r()-.5),.4+r()*3.06,.003,.014+r()*.08,r()>.5?'#f8cfb01d':'#1108182d');
    for(let i=0;i<3;i++){
      const a=-2.43+1.62*i;
      for(let k=0;k<7;k++){
        x.beginPath();x.moveTo(a,3.56);x.quadraticCurveTo(a+.81,1.94+.156*k,a+1.62,3.56);
        x.lineTo(a,3.56);x.closePath();x.fillStyle=k%2?'#732334':'#501928';x.fill();
        x.strokeStyle=k===0?'#e0b267':k===1?'#bc7848':'#ba535564';x.lineWidth=k===0?.028:.012;x.stroke();
      }
      for(let j=1;j<30;j++){
        const t=j/30;rect(a+1.62*t,3.535-3.24*t*(1-t),.017,-.067-r()*.025,'#d09c54');
      }
    }
    for(const side of [-1,1]){
      x.save();x.scale(side,1);
      rect(2.41,.22,.20,3.39,'#352026');
      for(const u of [2.435,2.48,2.517,2.57]){
        rect(u,.25,.017,3.29,'#bf8645');rect(u+.012,.25,.006,3.29,'#f6d996');
      }
      for(const v of [.22,.31,3.27,3.42])rect(2.38,v,.26,.05,'#ad7843');
      x.restore();
    }
    for(const [v,d,c] of [[3.48,.17,'#392026'],[3.51,.025,'#d5965a'],[3.6,.05,'#b48b58'],[3.65,.019,'#f5d38a']])rect(-2.69,v,5.38,d,c);
    for(let i=-19;i<=19;i++)rect(i*.131,3.55,.052,.042,'#edba75');
    x.restore();
  }
  function stageLights(group){
    // Static footlights sit on the existing fascia, clear of the right steps.
    const band=relief(group,'Orchestra footlights');
    for(let i=0;i<10;i++){
      const u=3.36+i*.326;
      band.box(u,.389,10.735,.144,.065,.046,0x37242a);
      band.box(u,.424,10.729,.158,.011,.068,0xb18048);
      band.box(u,.384,10.706,.116,.037,.016,0xffd9a0);
      for(const s of [-1,1])band.box(u+s*.048,.384,10.695,.006,.039,.013,0x7a4e2a);
    }
    band.finish();
  }

  function seed(n) {
    return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
  }
  function paint(w,h) {
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    return cv.getContext('2d');
  }
  function map(x){
    const m=new T.CanvasTexture(x.canvas);m.anisotropy=2;return m;
  }
  function pool(x,u,v,a,b,col,angle=0) {
    x.save();x.translate(u,v);x.rotate(angle);x.scale(a,b);
    const g=x.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,col);g.addColorStop(1,'transparent');
    x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore();
  }

  // Single draw for many independent profiles. Tapered cylinders are also
  // used for rootlets and for the ironwork around the lamps.
  function relief(parent,name,cast=false) {
    const pos=[],color=[],c=new T.Color(),v=new V(),o=new T.Object3D();
    const cube=new T.BoxGeometry(),stem=new T.CylinderGeometry(.62,1,1,6),up=new V(0,1,0);
    function emit(g,tint,k) {
      o.updateMatrix();c.set(tint).multiplyScalar(k);
      const p=g.attributes.position;
      for (const i of g.index.array) {
        v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);
        pos.push(v.x,v.y,v.z);color.push(c.r,c.g,c.b);
      }
    }
    function box(x,y,z,w,h,d,tint,rz=0,ry=0,k=1) {
      o.position.set(x,y,z);o.rotation.set(0,ry,rz);o.scale.set(w,h,d);emit(cube,tint,k);
    }
    function line(x,y,z,a,b,d,w,tint,k=1) {
      v.set(a-x,b-y,d-z);
      o.position.set((x+a)/2,(y+b)/2,(z+d)/2);o.scale.set(w,v.length(),w);
      o.quaternion.setFromUnitVectors(up,v.normalize());emit(stem,tint,k);
    }
    function finish() {
      cube.dispose();stem.dispose();
      if(!pos.length)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(color,3));
      g.computeVertexNormals();
      const m=new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0x171614,shininess:19,userData:{fieldwork:true}}));
      m.name=name;m.userData.noPick=true;m.userData.noMeasure=true;
      m.castShadow=cast;m.receiveShadow=true;parent.add(m);
    }
    return {box,line,finish};
  }

  // Four little watercolour sprays share a cutout atlas. The lower leaves are
  // in shade. Each spray has a different stem direction, edge and vein pattern.
  function sprigs() {
    const x=paint(512,512),r=seed(918);
    for(let row=0;row<2;row++) for(let col=0;col<2;col++){
      x.save();x.translate(col*256,row*256);
      x.strokeStyle='#574936';x.lineWidth=4;
      x.beginPath();x.moveTo(127,251);x.quadraticCurveTo(90,174,141,63);x.stroke();
      for(let j=0;j<68;j++){
        const angle=r()*TAU,d=Math.sqrt(r())*95,u=128+Math.cos(angle)*d,v=128+Math.sin(angle)*d;
        const l=10+r()*24,w=l*(row?.52:.76);
        const hue=Math.min(255,Math.floor((.83-v*.0017+r()*.42)*240));
        x.save();x.translate(u,v);x.rotate(angle+r()*1.6-.8);
        x.fillStyle='rgb('+hue+','+hue+','+Math.floor(hue*.91)+')';
        x.beginPath();x.moveTo(-l*.82,0);x.quadraticCurveTo(-l*.26,w,l,0);
        x.quadraticCurveTo(l*.15,-w,-l*.82,0);x.fill();
        x.fillStyle='#3f372450';x.beginPath();x.moveTo(-l*.82,0);
        x.quadraticCurveTo(-l*.26,w,l,0);x.fill();
        if(col){x.fillStyle='#fffad685';x.fillRect(-l*.68,-1,l*1.3,1.6)}
        x.restore();
      }
      x.restore();
    }
    return map(x);
  }
  function leaves(parent,r,name,shade,canopy=false) {
    const pos=[],uv=[],color=[],normal=[],idx=[],c=new T.Color();
    // Tilt leaf cards individually, with rounded normals following the crown.
    function leaf(x,y,z,w,h,tint,light=1,yaw=r()*TAU,tilt=.25+r()*1.1,nx=0,ny=1,nz=0) {
      const n=pos.length/3,a=Math.cos(yaw),b=Math.sin(yaw),f=Math.sin(tilt),e=Math.cos(tilt);
      const i=r()>.5?.5:0,j=r()>.5?.5:0;
      c.set(tint).multiplyScalar(light);
      for(let p=0;p<4;p++) {
        const l=p===1||p===2?.5:-.5,t=p>1?.5:-.5;
        pos.push(x+l*w*a-t*h*b*f,y+t*h*e,z-l*w*b-t*h*a*f);
        uv.push(i+.25+l*.497,j+.25+t*.497);
        const k=1+t*.46;
        color.push(k*c.r,k*c.g,k*c.b);normal.push(nx,ny,nz);
      }
      idx.push(n,n+1,n+2,n,n+2,n+3);
    }
      function finish(atlas) {
        if(!pos.length)return;
        const g=new T.BufferGeometry();
      for(const [key,src] of [['position',pos],['uv',uv],['color',color],['normal',normal]])
        g.setAttribute(key,new T.Float32BufferAttribute(src,key==='uv'?2:3));
      g.setIndex(idx);
        const mat=new T.MeshLambertMaterial({map:atlas||sprigs(),alphaTest:.44,side:T.DoubleSide,vertexColors:true,userData:{fieldwork:true,sprigs:true,studio:!!atlas}});
      const m=new T.Mesh(g,mat);
      m.name=name;m.userData.noPick=true;m.userData.canopy=canopy;
        m.castShadow=shade;m.receiveShadow=true;parent.add(m);return m;
    }
    return {leaf,finish};
  }

  function verge(group,rm){
    const n=parseInt(rm.theme,10)||0,r=seed(7119+47*n);
    const bed=leaves(group,r,'Roadside shrubs, grasses and autumn leaves',false);
    const autumn=[0,1,8,16,19].includes(n);
    const cols=autumn?[0x535839,0x707039,0x827536,0x777a3b,0x9d6230]:[0x324940,0x465f3c,0x495332,0x6b7743,0x85734a];
    function strip(start,end,at){
      const phase=r()*TAU;
      for(let u=start;u<end;u+=.29+r()*.19){
        const height=.55+.18*Math.cos(phase+u*1.9)+.19*r();
        // Mounded sprays share a slow colour drift. Varying their tilt keeps
        // the ground covered when the viewing angle changes on rotation.
        for(let j=0;j<25;j++){
          const v=j<5?2.43+r()*.53:j<19?2.94+r()*2.56:5.61+r()*6.45;
          const [x,z]=at(u+r()*.44,v);
          const k=j<5?.33:.65+r()*.77;
          const h=(j<5?.16:height)*(.61+.63*r());
          const tone=cols[j%7===0?4:Math.floor((.5+.47*Math.sin(u*2+phase)+r())*2)];
          const angle=r()*TAU;
          bed.leaf(x,h,z,k,k*.91,tone,(.73+.61*r())*(1-.044*(v-2.43)),angle,.61+.88*r(),.27*Math.cos(angle),.96,.27*Math.sin(angle));
        }
      }
    }
    return {strip,finish:bed.finish};
  }
  function foliage(group,p,opts){
    const hedge=p.model.split(':').pop()==='hedge-ditch';
    const sources=[];
    group.traverse(m=>{
      if(m.isMesh&&!m.userData.hull&&(m.userData.canopy||(hedge&&m.geometry.type==='SphereGeometry')))sources.push(m);
    });
    if(!sources.length)return;
    const oak=p.model.endsWith('oak-tree'),r=seed(738+Math.round(77*p.at[0])+17*(+opts.seed||0));
    const out=leaves(group,r,'Layered leaf sprays',true,!hedge);
    const proxy=new T.MeshBasicMaterial({visible:false,userData:{fieldwork:true}});
    group.updateMatrixWorld(true);
    const bb=new T.Box3(),v=new V(),s=new V();
    if(hedge){
      for(let i=0;i<167;i++){
        const x=4*r()-2,z=.73+r()*.56;
        out.leaf(x,.384+r()*.131,z,.36,.34,[0x676025,0x4d5325,0x9f6329,0x695527][i%4],.77+r()*.42);
      }
    }
    for(const m of sources) {
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
      bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
      bb.getCenter(v);bb.getSize(s).multiplyScalar(.45);
      const material=m.material;
      const tint=material.color || new T.Color(0x526732);
      // Keep each original mesh as a bounds and picking proxy, including after
      // the bush is parted. The new foliage never changes the collision hull.
      m.material=proxy;
      for(const ch of m.children)if(ch.userData.hull)ch.visible=false;
      const count=hedge?48:sources.length>20?18:34;
      for(let j=0;j<count;j++){
        const b=r()*TAU,h=r()*2-1,d=Math.sqrt(1-h*h)*(.52+r()*.42);
        const dx=d*Math.cos(b),dz=d*Math.sin(b);
        const k=(.69+.56*r())*(.91+h*.21);
        const col=oak&&r()<.42?[0xe1a039,0xb3581e,0xae742b,0xedb74a][Math.floor(r()*4)]:tint;
        const size=(s.x+s.z)*(.32+r()*.31);
        out.leaf(v.x+dx*s.x,v.y+s.y*h*.79,v.z+dz*s.z,size,size*.97,col,k*1.35,b+.5,.44+r()*.9,dx,.68+h*.65,dz);
      }
    }
    out.finish();
    const crown=group.children[group.children.length-1];
    crown.userData.noMeasure=true;
    // Photographs use the leaves themselves, while navigation still uses the proxies.
    crown.userData.portrait=true;
  }

  function pavilion(group,b,roof,wall) {
    const [x,z,X,Z]=b.rect,h=b.h,over=b.overhang??.35;
    const ox=(X+x)/2,oz=(Z+z)/2,span=(X-x)/2+over;
    const r=seed(233),m=relief(group,'Cut limestone, copper and cast iron',true);
    const {box,line}=m, metal=0x32443f, copper=0x88704c, gilt=0xca9954;
    // Darker moss at the bottom courses, a lifted cold edge on irregular slates.
    const sx=roof.map.image.getContext('2d'),w=sx.canvas.width,d=sx.canvas.height;
    for(let i=0;i<124;i++){
      const a=w*r(),b=d*(1-r()**3);
      pool(sx,a,b,9+r()*40,2+r()*20,i%3?'#273a33a6':'#8277448c',-.27);
      for(let j=0;j<10;j++){
        sx.fillStyle=j%4?'#2e362ef5':'#b6ad818a';
        sx.fillRect(a+(r()-.5)*32,b+r()*10,.5+r()*4,r()*2);
      }
    }
    roof.map.needsUpdate=true;roof.color.setHex(0x838f98);
    roof.specular.setHex(0x242c36);roof.shininess=24;
    roof.bumpMap=roof.map;roof.bumpScale=.038;
    const wx=wall.image.getContext('2d');
    pool(wx,wall.image.width*1.525/(X-x),183,175,206,'#2519138c');
    wall.needsUpdate=true;
    // Rolled zinc hips, folded seams and a finial on each end of the ridge.
    for(const side of [-1,1]){
      const z0=oz+side*((Z-z)/2+over-span);
      for(const sign of [-1,1]){
        const ax=ox+sign*span,bz=z0+side*span;
        line(ax,h,bz,ox,h+b.roofH,z0,.088,metal);
        for(let j=0;j<13;j++){
          const t=(j+.25)/13,e=t+.012;
          line(ax-sign*span*t,h+b.roofH*t,bz-side*span*t,ax-sign*span*e,h+b.roofH*e,bz-side*span*e,.108,j%4?0x58615e:copper);
        }
      }
      const Y=h+b.roofH;
      line(ox,Y,z0,ox,Y+.49,z0,.045,metal);
      for(const [dy,wide] of [[.01,.119],[.09,.087],[.27,.073],[.4,.039]])
        line(ox,Y+dy,z0,ox,Y+dy+.067,z0,wide,copper);
      box(ox,h-.092,z0+side*span,X-x+over*2+.12,.114,.113,metal);
      box(ox,h-.033,z0+side*(span+.046),X-x+over*2+.12,.022,.05,0x827c66);
      box(ox+side*span,h-.09,oz,.113,.114,Z-z+2*over,metal);
      for(let u=x;u<X;u+=.48) box(u,h-.095,z0+side*(span+.055),.034,.134,.045,copper);
    }
    // A segmental pediment above a solid door. There must be no extra
    // openings in the facade of the locked room.
    const door=7.85;
    for(let i=-6;i<=6;i++){
      const a=.167*i,co=Math.cos(a),si=Math.sin(a);
      box(door+si*.812,2.067+co*.812,Z+.109,.128,i===0?.378:.236,i===0?.254:.167,i===0?0xdfc297:0xb7a78c,-a,0,.86+.13*r());
      box(door+si*.971,2.067+co*.971,Z+.105,.157,.05,.223,0xcbba99,-a);
      box(door+si*.70,2.067+co*.70,Z+.098,.12,.052,.174,0x6d5b4a,-a);
    }
    for(const [y,width,height,deep,col] of [[2.454,1.69,.068,.256,0xab9b81],[2.516,1.53,.053,.21,0xd5c39d],[2.33,1.44,.047,.17,0x938264]])
      box(door,y,Z+.084,width,height,deep,col);
    for(const dir of [-1,1]){
      const a=door+dir*.58;
      for(let j=0;j<6;j++)box(a,.265+j*.339,Z+.094,.182,.326,.088,0xb4a994,0,0,.86+r()*.2);
      for(const y of [.58,2.21,2.27]) box(a,y,Z+.122,.254,.053,.17,0x90846c);
      const u=door+dir*.915;
      for(const offset of [-1,1])for(const dz of [-1,1]){
        line(u+offset*.108,1.765,10.76+dz*.107,u+offset*.108,2.13,10.76+dz*.107,.019,metal);
        line(u+offset*.139,2.17,10.76+dz*.135,u,2.31,10.76,.027,metal);
      }
      line(u,2.27,10.76,u,2.39,10.76,.04,copper);
      line(u,1.66,10.76,u,1.76,10.76,.043,copper);
      for(const y of [1.81,2.099])box(u,y,10.873,.235,.014,.018,copper);
    }
    for(const y of [.95,1.55]){
      for(const dir of [-1,1]){
        box(door+.314*dir,y,Z+.088,.023,.487,.033,0x697259);
        box(door,y+.242*dir,Z+.088,.621,.023,.033,0x697259);
      }
    }
    box(door,1.533,Z+.12,.115,.115,.05,gilt,PI/4);
    box(door,1.533,Z+.16,.075,.075,.045,0x8c643a,PI/4);
    for(const [x1,z1] of b.chimneys){
      for(let j=0;j<14;j++){
        const y=h+b.roofH+.79-j*.167;
        for(let k=0;k<2;k++)box(x1-.15+.30*k,y,z1+.246,.29,.15,.041,0x9c5030,0,0,.64+.41*r());
      }
      for(const dir of [-1,1]){
        const a=x1+.147*dir,base=h+b.roofH+1.16;
        line(a,base,z1,a,base+.358,z1,.128,0x9d5333);
        line(a,base+.345,z1,a,base+.446,z1,.123,0x5f4034);
        line(a,base+.44,z1,a,base+.46,z1,.085,0x221912);
      }
    }
    for(const [y,len,thick,depth] of [[.846,1.58,.095,.231],[2.52,1.68,.105,.201],[2.614,1.76,.071,.246]])
      box(x-depth/2,y,7.22,depth,thick,len,0xaf9c7e);
    for(const dir of [-1,1]){
      box(x-.075,.75,7.22+dir*.55,.14,.137,.15,0x897b69);
      box(x-.044,1.68,7.22+dir*.728,.092,1.55,.126,0xcfc3a7);
    }
    line(x-.135,.15,9.86,x-.135,3.62,9.86,.068,metal);
    line(x-.135,3.62,9.86,x-.359,3.83,9.86,.061,metal);
    for(const y of [.16,.65,1.87,3.55])line(x-.135,y,9.86,x-.135,y+.063,9.86,.092,copper);
    m.finish();

    // Virginia creeper climbs the corner, frames the entrance and overtakes
    // the original trellis. All ivy hangs off the masonry when it fades.
    const ivy=leaves(group,r,'Virginia creeper',false);
    for(let i=0;i<152;i++){
      const z=2+r()*8.2;
      const amount=z>6.49&&z<8.04?.5:1.89;
      ivy.leaf(x-.119,3.66-r()**3*amount,z,.394,.445,
        [0x6e7333,0x784721,0x475b2e][i%3],1.34,-1.47,.11,-1,.48,.1);
    }
    for(const [a,y,z0,num,drift] of [[6.47,3.68,10.644,11,.08],[9.69,3.69,10.676,13,.48],[11.06,3.7,10.68,8,.42],[13.86,3.73,10.60,12,.13]]){
      for(let i=0;i<num;i++){
        const u=a+(r()-.5)*drift*2,h=.18+r()**2*2.51;
        for(let v=0;v<h;v+=.086){
          ivy.leaf(u+Math.sin(v*6+i)*.088,y-v,z0+r()*.13,.247,.278,
            [0x4a6134,0x777437,0x603d2c,0x795633,0x31462c][i%5],1.25+r()*.52,(r()-.5)*1.2,.3,0,.37,1);
        }
      }
    }
    for(let i=0;i<160;i++)ivy.leaf(9.51+r()*1.91,.52+r()*2,10.83,.26,.245,
      i%5?0x4b652d:0x6a562d,.68+r(),r()-.55,.23,0,.5,1);
    ivy.finish();
  }

  // Earth and gravel share one colour map. Composite in ground coordinates so
  // paths receive sunlight, tree shadows and footprints in the same order.
  function lane(rm,group,floor) {
    const [W,D]=rm.size,mat=floor.material,x=mat.map.image.getContext('2d');
    const a=x.canvas.width/W,b=x.canvas.height/D,r=seed(68472);
    const wet=mat.specularMap?.image.getContext('2d');
    group.traverse(o=>{
      if(o.geometry?.type==='PlaneGeometry'&&o.position.y===.003&&o.material?.opacity===.68)o.visible=false;
    });
    mat.color.setHex(0xeae4dd);
    x.save();x.scale(a,b);
    x.fillStyle='#88664630';x.fillRect(0,0,W,D);
    if(wet){wet.save();wet.scale(wet.canvas.width/W,wet.canvas.height/D)}
    for(const [u,v,w,h] of [[5.4,5.4,.61,.35],[3.75,8.7,1.15,.62],[6.5,11.69,.58,.29],
      [9.33,13.85,.71,.34],[3.4,11.56,.64,.36],[4.53,14.38,.66,.24],[12.24,12.6,.59,.44],[2.38,4.76,.55,.24]]){
      x.save();x.translate(u,v);
      x.beginPath();
      for(let i=0;i<74;i++){
        const t=i*TAU/74,rho=.85+r()*.17+.117*Math.sin(t*5)+Math.sin(t*9)*.073;
        x.lineTo(Math.cos(t)*w*rho+Math.sin(t)*w*.28,Math.sin(t)*h*rho);
      }
      x.closePath();x.lineWidth=.062;x.strokeStyle='#302319bb';x.stroke();
      x.lineWidth=.018;x.strokeStyle='#907a56';x.stroke();x.clip();
      const light=x.createLinearGradient(0,-h,0,h);
      light.addColorStop(0,'#1a2120cc');light.addColorStop(.62,'#9caeafa3');light.addColorStop(1,'#716a5177');
      x.fillStyle=light;x.fillRect(-w*2,-h*2,4*w,4*h);
      for(let j=0;j<7;j++){
        x.beginPath();x.moveTo((r()-.6)*w*2,h);x.lineTo((r()-.5)*w*2,-h);
        x.strokeStyle='#1b251f6b';x.lineWidth=.012+r()*.035;x.stroke();
      }
      for(let j=0;j<65;j++){
        const px=w*(r()-.5)*2,pz=h*(r()-.5)*2;
        if(j<26)pool(x,px,pz,.041+r()*.18,.036+r()*.1,'#101e18c9');
        else {x.fillStyle=j%2?'#eadacb77':'#171b1585';x.fillRect(px,pz,.018+r()*.16,.013)}
      }
      x.restore();
      if(wet) pool(wet,u,v,w*1.35,h*1.35,'#fffffff0');
    }
    // One continuous Y-shaped path, shouldered with compacted stones.
    const stone=relief(group,'Worn kerbstones');
    for(const ctx of [x,wet])if(ctx){
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(7.85,10.98);ctx.quadraticCurveTo(7.76,12.88,7.94,15.65);
      ctx.moveTo(7.82,13.35);ctx.bezierCurveTo(5.62,13.34,4.31,13.53,5.48,10.69);
      for(const [width,col] of [[1.63,'#3c301d8a'],[1.48,'#877359'],[1.22,'#9c8b71'],[.96,'#a69478']]){
        ctx.lineWidth=width;ctx.strokeStyle=ctx===wet?'#000':col;ctx.stroke();
      }
    }
    for(let j=0;j<5300;j++){
      const branch=j%2, t=r(),falloff=(r()-.5)*1.72;
      const u=branch?7.85+.11*t*t+falloff:7.82*(1-t)**3+3*5.62*t*(1-t)**2+3*4.31*t*t*(1-t)+5.48*t**3+falloff*Math.sin(t*PI*.65);
      const v=branch?10.91+4.25*t:13.35*(1-t)**3+3*13.34*t*(1-t)**2+3*13.53*t*t*(1-t)+10.69*t**3+falloff*Math.cos(t*PI*.65);
      const size=.01+r()**3*.044;
      x.fillStyle=['#4e3c2e87','#d8bf997d','#968264a0','#463827ac','#d6c29dbc'][j%5];
      x.beginPath();x.ellipse(u,v,size,size*.74,r()*PI,0,TAU);x.fill();
      if(j%4===0){x.fillStyle='#f8e9b886';x.fillRect(u-size*.6,v,size,.009)}
    }
    for(const sign of [-1,1])for(let i=0;i<16;i++){
      const v=11.24+i*.255;
      if(sign<0&&v>12.5&&v<14.22)continue;
      const u=7.84+sign*.773+.095*((v-11)/4)**2;
      stone.box(u,.011,v,.123,.049+r()*.02,.235,0x958369,0,r()*.23-.14,.62+r()*.39);
      pool(x,u,v,.184,.327,'#181407b3');
    }
    for(const [u,v] of [[5.83,8.7],[4.65,5.35],[9.6,12.4]])pool(x,u,v,.75,1.73,'#98734952',u>8?1.4:u<5?-.69:0);
    // Pockets of ferns and litter in the lee of the low wall.
    const plants=leaves(group,r,'Bracken and leaf litter',false);
    for(let i=0;i<310;i++){
      const u=r()*14,v=r()*15;
      if(u>6.18&&v<10.97||u>=3.96&&v>9.19&&u<10.7||u>2.9&&u<6.24&&v<9.58)continue;
      pool(x,u,v,.25+r()*.6,.26+r()*.4,'#4653209e');
      for(let j=0;j<5;j++){
        const q=.18+r()*.32;
        plants.leaf(u+r()*.37,q*.23,v+r()*.32,q,q,j%3?0x66702f:0xb08c35,.73+r()*.39);
      }
    }
    for(let i=0;i<28;i++){
      const u=3.2+r()*7,v=10.81+r()*4;
      if(u>4.14&&u<8.93 || u>=8.93&&v<13.75)continue;
      for(let j=0;j<12;j++) {
        const angle=j*2.4,u1=u+Math.cos(angle)*.19,v1=v+Math.sin(angle)*.19;
        plants.leaf(u1,.077,v1,.2,.326,0x828841,.8+r()*.54,angle,.53);
      }
    }
    for(let i=0;i<820;i++){
      const u=r()*14,v=r()*15;
      if((u>6.33&&v<10.5)||(v<=10.3&&u>=3.4))continue;
      x.save();x.translate(u,v);x.rotate(r()*TAU);x.scale(.52+r()*.66,.59+r()*.73);
      x.fillStyle='#25180a7c';x.fillRect(-.072,-.018,.12,.057);
      x.fillStyle=['#9e601d','#c68b27','#8c5022','#6d5d24','#da9944'][i%5];
      x.beginPath();x.moveTo(-.1,0);x.lineTo(-.028,-.03);x.lineTo(.02,-.047);x.lineTo(.067,-.015);
      x.lineTo(.08,.024);x.lineTo(0,.046);x.closePath();x.fill();
      x.fillStyle='#e5b465a1';x.fillRect(-.1,0,.17,.009);x.restore();
    }
    x.restore();mat.map.needsUpdate=true;
    if(wet){wet.restore();mat.specularMap.needsUpdate=true}
    park(group,plants,stone,r);
    plants.finish();stone.finish();
  }

  function park(group,plants,stone,r) {
    const floor=paint(512,512);
    floor.fillStyle='#23332c';floor.fillRect(0,0,512,512);
    for(let i=0;i<164;i++)pool(floor,r()*512,r()*512,8+r()*45,9+r()*47,i%2?'#121921cf':'#7460349f');
    for(let i=0;i<3200;i++){
      const u=512*r(),v=512*r();
      floor.fillStyle=['#b9934761','#9f582c6d','#392f2080','#141a18a7'][i%4];
      floor.beginPath();floor.ellipse(u,v,1+r()*4,1+r()*1.78,r()*PI,0,TAU);floor.fill();
    }
    const tex=map(floor);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(8,8);
    const ground=new T.Mesh(new T.PlaneGeometry(48,48),new T.MeshLambertMaterial({map:tex,userData:{fieldwork:true}}));
    ground.rotation.x=-PI/2;ground.position.set(7,-.011,7.5);ground.receiveShadow=true;group.add(ground);
    // Beyond the gravel path a low retaining wall and a cast iron rail.
    const {box,line}=stone,iron=0x273234;
    for(let i=-24;i<48;i++){
      const a=.48*i;
      for(let j=0;j<3;j++)box(a+.24*(j%2),.022,15.174+.338*j,.467,.074,.332,0x8b7961,0,0,.67+.29*r());
      box(a,.116,16.17,.475,.228,.31,0x685748,0,0,.72+r()*.24);
      box(a,.25,16.17,.473,.06,.356,0x918168);
      for(const u of [a-.12,a+.12]){
        box(u,.537,16.17,.025,.536,.025,iron);
        box(u,.802,16.17,.067,.067,.05,0x7d6944,PI/4);
      }
      if(i%5===0){
        box(a,.421,16.17,.343,.814,.416,0x776754);
        box(a,.86,16.17,.435,.093,.498,0x978671);
        box(a,.951,16.17,.324,.089,.349,0x726048);
        line(a,.996,16.17,a,1.159,16.17,.109,iron);
      }
      for(let j=0;j<28;j++){
        const u=a+r()*.51,v=16.56+r()*4.35;
        const size=.41+r()*1.19;
        plants.leaf(u,.23+r()*.49,v,size,size,[0x4e622f,0x485a35,0x735028,0x29391e][j%4],(.61+r()*.38)*(1-(v-16.4)*.113));
      }
      for(let j=0;j<2;j++){
        const u=a+r(),z=-1-r()*4,h=2.7+r()*4;
        line(u,0,z,u-.4,h,z,.165,0x423829);
        for(let k=0;k<10;k++) {
          const size=1.46+r()*2;
          plants.leaf(u+(r()-.5)*2,h+r()*1.82,z-.11,size,size,[0x354332,0x886230,0x3d4e2e][k%3],.87);
        }
      }
      for(const side of [-1,1])for(let k=0;k<8;k++){
        const size=.71+r()*1.42;
        plants.leaf(7+side*(7.53+r()*2.9),.14+r()*.57,a,size,size,0x516133,.64+r()*.49);
      }
    }
    for(const y of [.364,.696])box(5,y,16.17,34.46,.031,.045,iron);
  }

  function cornice(rm,group,H,fp) {
    if(H<2.2)return;
    const [W,D]=rm.size,cut=fp?null:rm.cut||'s';
    const industrial=/갱도|갱내|권양장|막장|펌프장|기관고|지하|광산|공장|터널|창고|발전실|석탄|차고|다락/.test(rm.title);
    const formal=/무도|저택|호텔|서재|응접|사무실|사주실|경의 방|거실|부인|객실|살롱|서양관|식당|현관|노란 방/.test(rm.title);
    const frame=relief(group,'Perimeter joinery');
    const dark=industrial?0x343232:0x473329,trim=industrial?0x796a59:formal?0xc7b18b:0x886849;
    for(const [side,x,z,len] of [['n',W/2,0,W],['e',W,D/2,D],['s',W/2,D,W],['w',0,D/2,D]]){
      if(cut===side)continue;
      const along=side==='n'||side==='s',direction=side==='n'||side==='w'?1:-1;
      function rail(y,h,d,col,width=len,off=0) {
        const k=direction*d*.5;
        frame.box(x+(along?off:k),y,z+(along?k:off),along?width:d,h,along?d:width,col);
      }
      rail(H-.061,.074,.106,dark);rail(H-.096,.028,.094,trim);
      rail(H-.14,.062,.043,dark);rail(H-.163,.03,.062,trim);
      if(formal) rail(H-.185,.015,.054,0x856539);
      if((formal||industrial)&&len<22){
        const n=Math.round(len/(industrial?.71:.168));
        for(let i=0;i<n;i++)rail(H-.131,.049,.074,trim,.066,len*((i+.5)/n-.5));
      }
    }
    frame.finish();
  }

  // Period surfaces are painted onto the existing room maps. A finish prop,
  // inscription or clue always renders in front of these layers.
  function styleOf(rm){
    const title=rm.title||'';
    if(/박물관|진열실|미술관/.test(title))return 'museum';
    if(rm.theme==='03-koki'||/갱도|갱내|권양장|막장|펌프장|기관고|지하실|광산|공장|터널|창고|발전실|석탄|차고|기계실/.test(title))return 'steel';
    if(/병실|병동|실험|해부|연구실|세면|욕실|치료|부엌|주방|진료/.test(title))return 'glaze';
    if(/다락|천장 위|여관|툇마루|다다미|안방|다실|일본|일식|오두막|신사|행랑|불당|다다미/.test(title))return 'cedar';
    if(/무도|저택|호텔|서재|응접|사무실|사주실|경의 방|거실|부인|객실|살롱|서양관|식당|현관|침실|홀|갤러리|양실/.test(title))return 'silk';
    return 'wood';
  }
  const tones=['583d2d','794531','693749','384852','30504a','384c40','734a34','265354','665238','354960',
               '335160','693b55','843834','4d3857','762e40','3b4d49','705440','285045','4a4b6a','385b55'];

  function panel(x,a,y,w,h,shade,gold) {
    for(const [inset,col,weight] of [[0,'#21130e78',2],[2,gold,1.6],[5,shade,1],[7,'#120f1157',1]]){
      x.strokeStyle=col;x.lineWidth=weight;
      x.strokeRect(a+inset,y+inset,w-2*inset,h-2*inset);
    }
  }
  // Leaf-and-dart border. Japanese gallery bays instead use a gilded fan.
  function frieze(x,width,y,height,spacing,col,gilt,fan) {
    const n=Math.max(2,Math.min(80,Math.round(width/spacing))),pitch=width/n;
    x.fillStyle=col;x.fillRect(0,y,width,height);
    for(const [v,c,h] of [[y,'#150f0bb5',2],[y+2,gilt,1],[y+height-3,gilt,1],[y+height-2,'#0a090a85',2]]){
      x.fillStyle=c;x.fillRect(0,v,width,h);
    }
    for(let j=0;j<n;j++){
      x.save();x.translate((j+.5)*pitch,y+height*.5);x.scale(pitch,height);
      x.fillStyle=gilt;
      if(fan) {
        for(let i=-3;i<=3;i++){
          x.save();x.translate(0,.26);x.rotate(i*.34);x.beginPath();
          x.moveTo(-.008,0);x.lineTo(-.064,-.51);x.quadraticCurveTo(0,-.58,.064,-.51);
          x.lineTo(.008,0);x.fill();x.restore();
        }
      } else {
        for(const dir of [-1,1]){
          x.save();x.scale(dir,1);x.beginPath();x.moveTo(0,.32);
          x.bezierCurveTo(.16,-.14,.37,.19,.47,-.16);
          x.bezierCurveTo(.13,-.22,.13,-.03,0,.32);x.fill();x.restore();
        }
        x.beginPath();x.moveTo(0,.1);x.lineTo(-.075,-.14);x.lineTo(0,-.34);x.lineTo(.075,-.14);x.fill();
      }
      x.restore();
    }
  }

  function wall(rm,texture,len,H,side) {
    const style=styleOf(rm),k=parseInt(rm.theme)||0,steel=style==='steel',silk=style==='silk';
    const x=texture.image.getContext('2d'),{width:w,height:h}=x.canvas;
    const r=seed((k+1)*773+Math.round(len*71)+side.charCodeAt(0));
    const color='#'+(tones[k]||tones[0]),gold='#edc785aa';
    const bay=(pitch)=>w/Math.max(1,Math.round(len/pitch));
    const band=(v,size,tint)=>{x.fillStyle=tint;x.fillRect(0,h*v,w,h*size)};
    if(H<1.8)return;
    x.save();
    if(steel){
      // Tide marks at the footing, iron oxide below each seam and cold
      // vertical seepage catching the mine lamps.
      for(let i=0;i<128;i++){
        const u=w*r(),v=h*r(),t=r()**2;
        pool(x,u,v,1+r()*13,h*(.07+t*.32),i%4?'#25191550':'#a55b324e');
        if(i%4===0){
          x.fillStyle='#c5d2c439';x.fillRect(u,v,.5+r(),12+r()*h*.36);
        }
      }
      for(let i=0;i<52;i++)pool(x,w*r(),h,2+r()*42,r()*h*.32,'#0f1b1cc9');
      const step=bay(1.54);
      for(let u=0;u<w-1;u+=step)for(const y of [h*.2,h*.79]){
        const a=step*.27,b=12;
        x.fillStyle='#141d1dcf';x.fillRect(u,y-b*.5,a,b*1.8);
        x.fillStyle='#968069a0';x.fillRect(u,y-b*.5,a,1.6);
        for(const shift of [.24,.76])for(const v of [y-1,y+10]){
          x.fillStyle='#0d0e0f';x.beginPath();x.arc(u+a*shift,v,2.4,0,TAU);x.fill();
          x.fillStyle='#ebbf7baf';x.fillRect(u+a*shift-1.2,v-1.6,2,1.5);
          pool(x,u+a*shift,v+7,3,11+r()*36,'#ab512b73');
        }
      }
    }else if(style==='glaze'){
      // Enamel dado and hairline crazing between glazed ceramic tiles.
      const cap=1-Math.min(.39,1.24/H),unit=bay(.28);
      frieze(x,w,cap*h-13,18,unit,'#254649bc','#f4d6a5be',false);
      band(cap-.055,.007,'#17363088');band(cap+.031,.009,'#f2e6c7a8');
      for(let j=0;j<54;j++)pool(x,w*r(),h*(cap+r()*(1-cap)),r()*unit,r()*18,'#cee5d431');
      const step=bay(.98);
      for(let u=0;u<w-1;u+=step)panel(x,u+3,h*.135,step-6,h*(cap-.215),'#60736d6e','#fff6d374');
      frieze(x,w,h*.067,18,bay(.22),'#29474483','#ffebbd97',false);
    }else if(style==='museum'){
      const step=bay(2.56);
      band(.12,.37,'#254b4acd');
      for(let u=0;u<w-1;u+=step){
        panel(x,u+3,h*.139,step-6,h*.334,'#704a2e8c','#f9d087c8');
        pool(x,u+step*.5,h*.27,step*.52,h*.22,'#b2d1cc67');
        for(let i=0;i<3;i++) {
          x.strokeStyle=i%2?'#160d0790':'#ffcf7bd2';x.lineWidth=1;
          x.beginPath();x.arc(u+step/2,.31*h,step*(.195+i*.016),0,TAU);x.stroke();
        }
        x.save();x.translate(u+step/2,.31*h);x.fillStyle='#f9d499ad';
        for(let j=0;j<14;j++) {
          x.beginPath();x.ellipse(0,step*.095,step*.017,step*.082,0,0,TAU);x.fill();x.rotate(TAU/14);
        }
        x.restore();
      }
      frieze(x,w,h*.474,22,bay(.49),'#39271eee','#ffd789d5',true);
      // The only source is the south clerestory. Keep the pendant lamps dark.
      if(side==='n')for(const cx of [2.5,6,9.5]){
        const px=cx*w/len;
        pool(x,px,h*.45,1.96*w/len,h*.58,'#d9ecfe88',.12);
        for(let i=-1;i<=1;i++){
          x.fillStyle='#d3edff22';x.fillRect(px+(i-.46)*w/len*.48,h*.16,.42*w/len,h*.37);
        }
      }
    }else if(style==='cedar'){
      const pitch=bay(.93);
      for(let u=0;u<w-.1;u+=pitch){
        x.fillStyle='#39251795';x.fillRect(u,0,pitch*.071,h);
        x.fillStyle='#e2be825d';x.fillRect(u+1,0,1.6,h);
        for(let j=0;j<10;j++)pool(x,u+r()*pitch,h*r(),r()*4,.24*h,'#3821091e');
      }
      band(.162,.034,'#352114a5');band(.193,.003,'#f4d6a69a');
      for(let u=0;u<w;u+=pitch*.2){
        x.fillStyle='#30201587';x.fillRect(u,h*.064,2.1,h*.1);
      }
    }else {
      const cap=1-Math.min(.39,.89/H),pitch=bay(silk?1.37:1.11);
      for(let u=0;u<w-1;u+=pitch){
        panel(x,u+5,h*.147,pitch-10,h*(cap-.18),color+'86',silk?gold:'#ebd4b464');
        if(!silk)continue;
        for(const side of [-1,1])for(const end of [-1,1]){
          x.save();x.translate(u+pitch*.5+side*(pitch*.5-16),end===1?h*(cap-.033)-11:h*.147+11);
          x.scale(-side,-end);x.strokeStyle='#daba7fa3';x.lineWidth=1.35;
          x.beginPath();x.moveTo(0,28);x.bezierCurveTo(0,-4,18,20,17,5);x.quadraticCurveTo(14,-3,8,5);x.stroke();
          x.restore();
        }
      }
      if(silk||H>2.48)frieze(x,w,h*.067,17,bay(.27),color+'ab',silk?gold:'#e0c39e7f',false);
      band(cap-.015,.014,'#1f100c8d');band(cap-.009,.004,'#dfb57699');
    }
    if(side==='s' && k===14 && rm.title==='명수대 무도회 홀')bandshell(x,w,h,H);
    if(k===19&&rm.title==='병동 복도'){
      // Enamel skirting and trowelled plaster, continuing the subdued
      // two-tone concrete walls around the end of the corridor.
      x.fillStyle='#929e98';x.fillRect(0,0,w,h);
      const joint=h*.6;
      x.fillStyle='#475d5d';x.fillRect(0,joint,w,h-joint);
      for(let i=0;i<180;i++){
        const a=r()*w,b=r()*h;
        pool(x,a,b,r()*16+7,r()*32+6,i%3?'#2e41441a':'#c7c3ae20');
      }
      for(let i=0;i<2800;i++){
        x.fillStyle=i%3?'#3b343023':'#c9c4ae42';x.fillRect(r()*w,r()*h,1.7,1.4);
      }
      for(const [v,n,c] of [[joint-2,3,'#213334'],[joint+2,1,'#c8b89f'],[h-11,11,'#202727']]){
        x.fillStyle=c;x.fillRect(0,v,w,n);
      }
    }
    if(k===12&&rm.title==='지하 방'){
      // Coursed blocks under the vault, laid in broken bond. The old
      // upstairs panelling did not belong in a damp stone cellar.
      const courses=Math.round(H/.33),a=bay(.62),b=h/courses;
      x.fillStyle='#393833';x.fillRect(0,0,w,h);
      for(let j=0;j<courses;j++)for(let u=j%2?-a/2:0;u<w;u+=a){
        const v=j*b,shade=80+Math.floor(25*r());
        x.fillStyle='rgb('+(shade+7)+','+(shade+4)+','+(shade-2)+')';
        x.fillRect(u+.5,v+.7,a-1,b-1);
        x.fillStyle='#c8b28c66';x.fillRect(u+1,v+1,a-2,1);
        x.fillStyle='#14171760';x.fillRect(u,v+b-2,a,1.8);
        for(let i=0;i<16;i++){
          x.fillStyle=i%3?'#23191631':'#c4baa742';x.fillRect(u+r()*a,v+r()*b,1+r()*2,.7+r());
        }
        if(r()<.17)pool(x,u+a*.56,v+b*.68,a*.45,b*.71,'#32413d52');
      }
      for(let i=0;i<92;i++)pool(x,w*r(),h,3+a*r(),h*r()*.32,'#16232347');
      // Capillary damp rises from the footing, without discrete marks
      // at reading height. Preserve the mortar lines and stone relief.
      const tide=x.createLinearGradient(0,h-4.7*b,0,h);
      for(const [y,c] of [[0,'#21373700'],[.46,'#1229292a'],[.84,'#13292c65'],[1,'#0a181980']])tide.addColorStop(y,c);
      x.fillStyle=tide;x.fillRect(0,h-4.7*b,w,4.7*b);
      const phase=r()*6;
      for(let u=0;u<w;u+=a*.26){
        const rise=(1.4+.6*Math.sin(phase+u/a)+.22*Math.cos(u/a*2.4))*b;
        pool(x,u,h,.87*a,rise*1.43,'#0e22242c');
        pool(x,u,h-rise,a*.59,b*.45,'#a9997217');
      }
    }
    // Raking illumination and corner shadows vary with the existing practicals.
    const [W,D]=rm.size;
    for(const l of rm.lights||[]){
      if(l.if)continue;
      const [u,y,v]=l.at,distance={n:v,s:D-v,e:W-u,w:u}[side];
      if(distance>1.7)continue;
      const px={n:u,s:W-u,e:v,w:D-v}[side]*w/len;
      pool(x,px,h*(1-y/H),w/len*1.56,h/H*1.8,steel?'#efb06283':'#f9e6b450');
    }
    const grad=x.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#160f139e');grad.addColorStop(.18,'#0e0d1100');
    grad.addColorStop(.76,'#18101700');grad.addColorStop(1,'#160c0b6e');
    x.fillStyle=grad;x.fillRect(0,0,w,h);x.restore();texture.needsUpdate=true;
  }

  // Short partition walls are visible from both sides and have exposed ends.
  function partition(rm,original,L,H) {
    const glaze=styleOf(rm)==='glaze',x=paint(Math.max(80,Math.min(512,Math.round(225*L))),256);
    const {width:w,height:h}=x.canvas,r=seed(Math.round(L*113));
    x.drawImage(original.image,0,0,w,h);
    const cols=Math.max(1,Math.round(L/(glaze?.211:.65))),rows=glaze?Math.max(2,Math.round(H/.154)):1;
    const pitch=w/cols,tile=(h-42)/rows;
    if(glaze){
      x.fillStyle='#80978d68';x.fillRect(0,0,w,h);
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        const a=i*pitch,b=24+tile*j;
        x.fillStyle=r()>.5?'#f5ecd135':'#5c85752f';x.fillRect(a,b,pitch,tile);
        x.strokeStyle='#13281c87';x.lineWidth=1.8;x.strokeRect(a,b,pitch,tile);
        x.fillStyle='#f7f8dfce';x.fillRect(a+2,b+2,pitch-4,1.8);x.fillRect(a+2,b+2,1.8,tile-3);
        pool(x,a+pitch*.43,b+tile*.31,pitch*.54,tile*.38,'#ffffff75');
      }
      frieze(x,w,0,24,pitch,'#254944','#f0d5a4ca',false);
    }else{
      x.fillStyle='#49281838';x.fillRect(0,0,w,h);
      if(rm.title==='도서실과 약품실'){
        // Oiled oak wainscot, below the plain plaster. The uninterrupted
        // rail does not imply a door or a hidden compartment.
        const y=120;
        x.fillStyle='#462d24';x.fillRect(0,y,w,h-y);
        for(let i=0;i<1250;i++){
          x.fillStyle=i%3?'#160a061f':'#c7986630';
          x.fillRect(w*r(),y+(h-y)*r(),.7,1+r()*46);
        }
        for(let i=0;i<cols;i++)panel(x,i*pitch+5,y+11,pitch-10,h-y-37,'#1d110ff5','#efb27b99');
        for(const [e,a,c] of [[-2,11,'#1e110e'],[-3,2,'#92674d'],[2,2,'#d3a577'],[7,1,'#92674d']]){
          x.fillStyle=c;x.fillRect(0,y+e,w,a);
        }
        const shade=x.createLinearGradient(0,0,0,y);
        shade.addColorStop(0,'#1b0e0c8c');shade.addColorStop(.65,'#64473239');shade.addColorStop(1,'#44251762');
        x.fillStyle=shade;x.fillRect(0,0,w,y);
      }else for(let i=0;i<cols;i++)panel(x,i*pitch+5,17,pitch-10,h-48,'#332112af','#e6c98e7d');
      x.fillStyle='#2613098e';x.fillRect(0,0,w,13);
      x.fillStyle='#e8bf8687';x.fillRect(0,11,w,2);
    }
    x.fillStyle='#251a15ad';x.fillRect(0,h-19,w,19);x.fillStyle='#ceb88a97';x.fillRect(0,h-18,w,2);
    return map(x);
  }

  // All water on the rail bed shares a single specular mask.
  function railbed(rm,group,floor) {
    const rails=(rm.props||[]).filter(p=>p.model==='rail-straight'&&!p.if);
    const mat=floor.material;
    if(!rails.length||!mat?.isMeshPhongMaterial||!mat.map||rm.voids?.length)return;
    const x=mat.map.image.getContext('2d'),[W,D]=rm.size,r=seed(Math.round(W*D*723));
    const spec=paint(512,512),stone=relief(group,'Scattered coal and oxidised spikes');
    spec.fillStyle='#080808';spec.fillRect(0,0,512,512);spec.scale(512/W,512/D);
    x.save();x.scale(x.canvas.width/W,x.canvas.height/D);
    x.fillStyle='#11151940';x.fillRect(0,0,W,D);
    for(const [i,p] of rails.slice(0,54).entries()){
      const [u,v]=p.at,angle=-(p.rot||0)*PI/180;
      for(const c of [x,spec]){c.save();c.translate(u,v);c.rotate(angle)}
      pool(x,0,0,1.19,2.5,'#0a1013b5');
      if(!p.opts?.twisted)for(let j=0;j<4;j++){
        const z=j*.5-.75;
        pool(x,0,z,.83,.192,'#080808e9');
        x.fillStyle='#0f0f0ddd';x.fillRect(-.45,z-.085,.90,.17);
      }
      for(let j=0;j<195;j++){
        const side=j%2?1:-1,a=side*(.27+r()**1.7*.93),z=r()*2-1;
        const s=.009+r()**3*.064;
        x.fillStyle='#100f10da';x.fillRect(a-s,z-s*.42,s*2,s);
        x.fillStyle=['#383635','#20222a','#464740','#393434','#29262a'][j%5];
        x.beginPath();x.moveTo(a-s,z);x.lineTo(a-s*.43,z-s*.82);x.lineTo(a+s*.42,z-s*.69);
        x.lineTo(a+s,z);x.lineTo(a,z+s*.33);x.fill();
        x.fillStyle='#d1bea164';x.fillRect(a-.39*s,z-.65*s,s*.7,s*.2);
        if(j<14&&i<24&&Math.abs(a)>.45)stone.box(u+a*Math.cos(angle)-z*Math.sin(angle),.011,v+z*Math.cos(angle)+a*Math.sin(angle),s+.025,s*.85,s*1.66,0x292935,r()*.73,r()*TAU);
      }
      if(!p.opts?.twisted&&i%3!==1){
        const a=i%2?-.84:.82,b=r()*.42-.22;
        const edge=new Path2D();
        for(let j=0;j<62;j++){
          const t=j*TAU/62,d=.87+r()*.17+.12*Math.cos(t*9)+.19*Math.sin(t*5);
          edge.lineTo(a+.54*Math.cos(t)*d+.15*Math.sin(t),b+.83*Math.sin(t)*d);
        }
        edge.closePath();spec.fillStyle='#ededed';spec.fill(edge);
        x.lineWidth=.047;x.strokeStyle='#0a0f10d9';x.stroke(edge);
        x.lineWidth=.013;x.strokeStyle='#89745394';x.stroke(edge);
        x.save();x.clip(edge);x.fillStyle='#172124cc';x.fill(edge);
        pool(x,a,b,.54,.88,'#899c9d98');
        for(let j=0;j<58;j++){
          const y=b+(r()-.5)*1.38;
          x.fillStyle=j%3?'#161d2382':'#b7c9ca95';x.fillRect(a+(r()-.5)*.73,y,.031+r()*.37,.005+r()*.011);
        }
        for(const sign of [-1,1]){
          const t=a+.19*sign;
          x.strokeStyle='#0e1619b1';x.lineWidth=.036;x.beginPath();x.moveTo(t,b-.8);x.lineTo(t+.18,b+.85);x.stroke();
        }
        if(i%2){
          pool(x,a,b,.079,.72,'#ffbf63c9');
          for(let j=0;j<23;j++){
            x.fillStyle='#ffd99798';x.fillRect(a-.03+r()*.035,b+(r()-.5)*.87,.014+r()*.082,.009);
          }
        }
        for(let j=0;j<3;j++){
          x.beginPath();x.strokeStyle='#c2d5d478';x.lineWidth=.008;
          x.ellipse(a-.108,b-.25,.081+.054*j,.065+.047*j,0,.14*j,4.26+j*.6);x.stroke();
        }
        x.restore();
      }
      x.restore();spec.restore();
    }
    x.restore();mat.map.needsUpdate=true;mat.specularMap?.dispose();
    mat.specularMap=map(spec);mat.shininess=21;mat.specular.setHex(0xa4b5b6);stone.finish();
  }

  function rafters(rm,group,H,fp){
    if(!fp||H<2.22)return;
    const [W,D]=rm.size,style=styleOf(rm),steel=style==='steel',wood=style==='cedar';
    if(!steel&&!wood&&style!=='glaze'&&style!=='silk')return;
    if(!steel&&!wood&&H<2.89)return;
    const frame=relief(group,'Ceiling beams and brackets'),{box,line}=frame;
    const along=W>D,length=along?D:W,depth=along?W:D;
    const n=Math.min(13,Math.max(2,Math.round(depth/(steel?2.48:wood?1.43:2.64))));
    const tint=steel?0x3e4444:wood?0x54382b:style==='glaze'?0x7a7869:0x6c5037;
    const edge=steel?0x796c56:wood?0x8d6945:0xc7ad78;
    const beam=(v,h,w,l,col)=>box(along?v:W/2,h,along?D/2:v,along?w:length,l,along?length:w,col);
    for(let j=1;j<n;j++){
      const v=j*depth/n;
      beam(v,H-.081,.133,.16,tint);beam(v,H-.164,.173,.023,edge);
      beam(v,H-.176,.126,.017,tint);
      if(steel||wood){
        for(const end of [-1,1]){
          const a=length/2+end*(length/2-.063),b=a-end*.65;
          const A=along?[v,H-.71,a]:[a,H-.71,v],B=along?[v,H-.138,b]:[b,H-.138,v];
          line(...A,...B,.061,tint);
          box(A[0],H-.425,A[2],.145,.659,.145,tint);
          for(const y of [H-.68,H-.224])box(A[0],y,A[2],.176,.065,.176,edge);
        }
      }
    }
    if(steel){
      for(const side of [-1,1]) {
        const a=W/2+side*(W/2-.11);
        line(a,H-.284,0,a,H-.284,D,.067,0x5c4938);
        for(let i=.51;i<D;i+=1.47)box(a,H-.289,i,.156,.147,.058,0x766249);
      }
      if(H>3.2){
        for(let t=0;t<2;t++){
          const y=H-.38-t*.078;
          let v=y;
          for(let k=1;k<=28;k++){
            const cy=y-Math.sin(PI*k/28)*(.63+t*.25);
            line(W*(k-1)/28,v,.23,W*k/28,cy,.23,.021,0x1c1b1a);v=cy;
          }
        }
      }
    }
    frame.finish();
  }

  function gallery(rm,group,floor){
    const mat=floor.material;
    if(!mat?.map||!mat.isMeshPhongMaterial)return;
    const x=mat.map.image.getContext('2d'),[W,D]=rm.size;
    x.save();x.scale(x.canvas.width/W,x.canvas.height/D);
    const frame=relief(group,'Mahogany pilasters and gallery brass'),{box}=frame;
    for(const p of rm.props||[]) {
      const [u,v]=p.at;
      if(p.model==='museum-window'){
        x.save();x.translate(u,v-.04);
        const g=x.createLinearGradient(0,-.35,0,-7.51);
        g.addColorStop(0,'#b9d9f36d');g.addColorStop(.53,'#d7e9f659');g.addColorStop(1,'#eef6ff00');
        x.fillStyle=g;
        for(let j=-1;j<=1;j++)for(let i=0;i<4;i++)x.fillRect(j*.45-.204,-i*1.73-.3,.41,-1.67);
        x.restore();
      }
      if(p.model==='museum-center-case'){
        x.save();x.translate(u,v);
        for(const [a,line,col] of [[1.83,.19,'#1c2022ac'],[1.92,.014,'#edc583'],[1.75,.021,'#dcc49e'],[1.39,.04,'#493328']]){
          x.beginPath();x.strokeStyle=col;x.lineWidth=line;x.arc(0,0,a,0,TAU);x.stroke();
        }
        for(let i=0;i<64;i++){
          x.rotate(TAU/64);x.fillStyle=i%4?'#c69e5a':'#f8dca4';
          x.beginPath();x.moveTo(-.055,1.83);x.lineTo(0,1.78);x.lineTo(.055,1.83);x.lineTo(0,1.88);x.fill();
        }
        x.restore();
      }
    }
    for(const a of [1.51,4.88,7.12,10.49]){
      box(a,2.79,.09,.173,5.58,.177,0x59382a);
      for(const t of [-1,1])box(a+t*.059,2.79,.188,.022,5.58,.022,0xa37842);
      for(const y of [.23,2.74,2.81,5.49])box(a,y,.146,.279,.073,.291,0xb19462);
    }
    for(const y of [2.835,3.146])box(W/2,y,.09,W,.064,.179,0x915e3d);
    frame.finish();x.restore();mat.map.needsUpdate=true;
    mat.specular.setHex(0x393531);mat.shininess=28;
  }

  // Draw-only batches. Never reparent or replace a gameplay mesh. They stay
  // available to ray tests, collision, evidence photos, highlight and animation.
  // A batch spans one rigid prop (or a run of unchanging outdoor wall pieces).
  function fixedPass(scene){
    if(!scene?.isScene)return null;
    const layer=new T.Group(), books=new Map(), hidden=[];
    const prior=scene.onBeforeRender,after=scene.onAfterRender;
    layer.name='Static surface pass';layer.visible=false;
    scene.add(layer);
    const inv=new T.Matrix4(),local=new T.Matrix4(),normal=new T.Matrix3();
    const v=new T.Vector3();
    function combine(parent,parts,lines){
      let count=0,indices=0;
      for(const m of parts){
        count+=m.geometry.attributes.position.count;
        indices+=m.geometry.index?.count??m.geometry.attributes.position.count;
      }
      // Small rigid primitives only, and no 32-bit index requirement.
      if(count>60000 || count>parts.length*144)return;
      const xyz=new Float32Array(count*3),uv=lines?null:new Float32Array(count*2);
      const normals=lines?null:new Float32Array(count*3),order=new Uint16Array(indices);
      let off=0,at=0;
      inv.copy(parent.matrixWorld).invert();
      for(const m of parts){
        const {attributes:a,index}=m.geometry;
        local.multiplyMatrices(inv,m.matrixWorld);
        if(local.determinant()<=0)return;
        if(normals)normal.getNormalMatrix(local);
        for(let i=0;i<a.position.count;i++){
          v.fromBufferAttribute(a.position,i).applyMatrix4(local).toArray(xyz,(off+i)*3);
          if(!lines){
            v.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal).toArray(normals,(off+i)*3);
            uv[(off+i)*2]=a.uv.getX(i);uv[(off+i)*2+1]=a.uv.getY(i);
          }
        }
        const n=index?index.count:a.position.count;
        for(let i=0;i<n;i++)order[at++]=off+(index?index.getX(i):i);
        off+=a.position.count;
      }
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.BufferAttribute(xyz,3));
      if(!lines){
        geom.setAttribute('normal',new T.BufferAttribute(normals,3));
        geom.setAttribute('uv',new T.BufferAttribute(uv,2));
      }
      geom.setIndex(new T.BufferAttribute(order,1));
      geom.computeBoundingSphere();
      const first=parts[0],copy=lines?new T.LineSegments(geom,first.material):new T.Mesh(geom,first.material);
      copy.castShadow=first.castShadow;copy.receiveShadow=first.receiveShadow;
      copy.matrixAutoUpdate=false;copy.visible=false;
      copy.userData.noPick=true;copy.userData.noMeasure=true;
      copy.name='Static '+(parent.userData.spaceEntry?.p?.model||'wall');
      layer.add(copy);
      return {copy,parts,geometry:parts.map(m=>m.geometry),transforms:parts.map(m=>m.matrix.clone()),
        faces:parts.map(m=>m.parent!==parent?m.parent.matrix.clone():null)};
    }
    function add(owner,only){
      if(!owner || books.has(owner) || owner.userData.npc)return;
      const batches=[];
      owner.updateWorldMatrix(true,true);
      // Shutters, doors and folding screens retain their hinge. Compile
      // their static leaves in hinge-local coordinates, never across hinges.
      if(only)collect(owner,only,batches);
      else owner.traverse(parent=>{
        if(parent.isGroup && parent.children.length>=3 && !parent.userData.npc)collect(parent,null,batches);
      });
      if(!batches.length)return;
      books.set(owner,batches);
      owner.addEventListener('removed',removed);
    }
    function collect(parent,only,batches){
      const pending=new Map();
      for(const part of only||parent.children){
        // Child transforms below a separate group may be animated. Do not
        // flatten them into the parent. Toon outlines follow their own face.
        if(!part.isMesh || part.parent!==parent || part.isSkinnedMesh || part.isInstancedMesh ||
          !part.visible || part.renderOrder || part.morphTargetInfluences || part.userData.noMeasure ||
          part.userData.noPick || part.userData.canopy || part.userData.imprint || part.userData.hull)continue;
        const mt=part.material;
        if(!mt || !mt.visible || mt.transparent || mt.opacity!==1 || mt.alphaTest || mt.vertexColors ||
          !(mt.isMeshToonMaterial || mt.isMeshPhongMaterial || mt.isMeshLambertMaterial || mt.isMeshBasicMaterial))continue;
        for(const m of [part,...part.children]){
          const line=m.isLineSegments;
          if(m!==part && !(m.userData.hull||line&&m.userData.ink))continue;
          const g=m.geometry,s=m.material;
          if(!s || !s.visible || s.transparent || s.vertexColors || s.isShaderMaterial || m.renderOrder ||
             !m.visible || m.layers.mask!==1 || !g?.attributes?.position || (!line&&(!g.attributes.uv||!g.attributes.normal)) ||
             g.drawRange.start || g.drawRange.count!==Infinity || g.attributes.position.count>1600)continue;
          const k=[line?1:0,s.id,+m.castShadow,+m.receiveShadow].join('/');
          if(!pending.has(k))pending.set(k,[]);
          pending.get(k).push(m);
        }
      }
      for(const parts of pending.values()){
        if(parts.length<3)continue;
        const b=combine(parent,parts,parts[0].isLineSegments);
        if(b){b.host=parent;batches.push(b)}
      }
    }
    function removed(){
      this.removeEventListener('removed',removed);
      for(const b of books.get(this)||[]){layer.remove(b.copy);b.copy.geometry.dispose()}
      books.delete(this);
    }
    function restore(){
      for(const m of hidden)m.layers.mask=1;
      hidden.length=0;layer.visible=false;
    }
    function eligible(owner,b){
      const root=b.host,mat=b.copy.material;
      if(!mat.visible || mat.transparent || mat.opacity!==1)return false;
      for(let p=root;p!==owner;p=p.parent)if(!p?.visible || p.renderOrder || p.userData.npc)return false;
      for(let i=0;i<b.parts.length;i++){
        const m=b.parts[i],face=m.parent;
        if(!face || !m.visible || m.layers.mask!==1 || m.renderOrder || m.material!==mat || m.geometry!==b.geometry[i] ||
           m.geometry.drawRange.start || m.geometry.drawRange.count!==Infinity || !m.matrix.equals(b.transforms[i]) ||
           m.castShadow!==b.copy.castShadow || m.receiveShadow!==b.copy.receiveShadow ||
           (face!==root && (!b.faces[i] || !face.visible || face.parent!==root || !face.matrix.equals(b.faces[i]))))return false;
      }
      return true;
    }
    function begin(renderer,s,camera){
      restore();
      prior?.apply(this,arguments);
      if(camera.layers.mask!==1 || s.overrideMaterial)return;
      layer.visible=true;
      for(const [root,batches] of books){
        let skip=root.userData.spaceEntry?.faded;
        for(let p=root;p!==scene;p=p.parent){
          if(!p?.visible || p.renderOrder){skip=true;break}
        }
        for(const b of batches){
          const obj=b.copy;
          obj.visible=!skip && eligible(root,b);
          if(!obj.visible)continue;
          obj.matrixWorld.copy(b.host.matrixWorld);
          for(const m of b.parts){m.layers.mask=0;hidden.push(m)}
        }
      }
    }
    function end(){restore();after?.apply(this,arguments)}
    scene.onBeforeRender=begin;scene.onAfterRender=end;
    return {add,dispose(){
      restore();
      if(scene.onBeforeRender===begin)scene.onBeforeRender=prior;
      if(scene.onAfterRender===end)scene.onAfterRender=after;
      for(const root of books.keys())removed.call(root);
      scene.remove(layer);
    }};
  }

  // Period finishes use room-owned canvases only on known, non-text-bearing
  // surfaces. Keep the authored states, glazing, light switches and decals.
  function clothPattern(x,w,h,r,study){
    const ink=study?'#1f3030':'#202736',field=study?'#712e22':'#672832';
    const gold=study?'#af8555':'#ad9162',jade=study?'#57665a':'#40575b';
    const rect=(inset,c)=>{x.fillStyle=c;x.fillRect(inset,inset,w-inset*2,h-inset*2)};
    rect(ink);
    for(const [a,c] of [[4,gold],[6,field],[12,gold],[14,ink],[43,gold],[45,field],[52,gold],[54,field]])rect(a,c);
    function leaf(a,b,angle,k,color){
      x.save();x.translate(a,b);x.rotate(angle);x.scale(k,k);
      x.fillStyle=color;x.beginPath();x.moveTo(-1,0);x.quadraticCurveTo(0,-.84,1,0);
      x.quadraticCurveTo(0,.84,-1,0);x.fill();x.restore();
    }
    function flower(a,b,k){
      for(let j=0;j<8;j++){
        const t=j*PI*.25;
        leaf(a+Math.cos(t)*k*.58,b+Math.sin(t)*k*.58,t,k*.51,j%2?jade:gold);
      }
      x.fillStyle='#c3a474';x.fillRect(a-k*.15,b-k*.15,k*.30,k*.30);
    }
    for(let i=0;i<2;i++){
      const px=i?28:w-28,py=i?28:h-28;
      for(let a=28;a<w-20;a+=28)flower(a,py,10);
      for(let b=56;b<h-38;b+=28)flower(px,b,10);
    }
    x.save();x.beginPath();x.rect(55,55,w-110,h-110);x.clip();
    for(let row=0;row<12;row++){
      const y=62+row*28;
      for(let a=54+(row%2)*24;a<w-44;a+=48){
        if(study){leaf(a-6,y,-.8,7,'#a36646');leaf(a+6,y,.8,7,'#a36646')}
        else flower(a,y,5);
      }
    }
    x.restore();
    const n=study?8:12;
    for(let layer=0;layer<3;layer++){
      x.save();x.translate(w/2,h/2);x.scale(1.24,1);
      x.beginPath();
      for(let i=0;i<n*2;i++){
        const a=i*PI/n,l=(86-layer*9)*(i%2?.75:1);
        x.lineTo(l*Math.cos(a),l*Math.sin(a));
      }
      x.closePath();x.fillStyle=[ink,field,jade][layer];x.fill();
      x.strokeStyle=gold;x.lineWidth=1.3;x.stroke();x.restore();
    }
    flower(w/2,h/2,34);
    for(let v=0;v<h;v+=2){x.fillStyle=v%4?'#fff1be21':'#150a102d';x.fillRect(0,v,w,.75)}
    for(let j=0;j<12400;j++){
      x.fillStyle=j%3?'#17100f22':'#d7bf8829';x.fillRect(r()*w,r()*h,1+r()*6,.87);
    }
    for(let i=0;i<16;i++)pool(x,r()*w,r()*h,17+r()*78,21+r()*76,'#b5986f20');
  }
  function windowView(x,w,h,r,city,night){
    const sky=x.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,night?'#142134':'#839aa2');
    sky.addColorStop(.59,night?'#495363':'#d2c8aa');
    sky.addColorStop(1,night?'#212f3c':'#748775');
    x.fillStyle=sky;x.fillRect(0,0,w,h);
    for(let i=0;i<42;i++)pool(x,r()*w,r()*h*.48,45+r()*135,3+r()*18,'#ebe8d91a');
    for(let j=0;j<3;j++){
      const hue=(night?['#344253','#243441','#152431']:['#859397','#637777','#455955'])[j];
      x.fillStyle=hue;
      if(city){
        for(let a=-12;a<w;){
          const b=h*(.39+.135*j+r()*.15),len=31+r()*49;
          x.fillRect(a,b,len,h-b);x.fillRect(a-3,b-4,len+6,5);
          x.fillRect(a+len*.32,b-21,10,21);x.fillRect(a+len*.32-1,b-22,12,2);
          x.fillStyle='#131c232b';for(let v=b+13;v<h;v+=33)for(let u=a+6;u<a+len-8;u+=17)x.fillRect(u,v,9,18);
          x.fillStyle=hue;a+=len;
        }
      }else{
        for(let a=-4;a<w+15;a+=2){
          const u=h*(.39+.155*j+Math.cos(a*.02-j*1.2)*.06+r()*.08);
          x.fillRect(a,u,3,h-u);
          if(r()<.2){
            const d=10+r()*42;
            x.fillRect(a,u-d,1,d);
            for(let l=0;l<d;++l)x.fillRect(a-l*.19,u-d+l,l*.38*(.65+r()*.48),1.3);
          }
        }
      }
    }
    // Only sky, masonry and trees. No silhouettes or points of light that
    // could be confused with the position of a witness or a signal.
    for(let i=0;i<210;i++){
      x.fillStyle=i%3?'#faf8d60c':'#292a2d0c';x.fillRect(r()*w,r()*h,1,8+r()*120);
    }
    const reflection=x.createLinearGradient(0,0,w,h);
    for(const [t,c] of [[0,'#15242c73'],[.25,'#f7edd923'],[.42,'#b7c0ce00'],[.86,'#e7d7a81d'],[1,'#14192744']])reflection.addColorStop(t,c);
    x.fillStyle=reflection;x.fillRect(0,0,w,h);
  }
  function linen(x,w,h,r,flat){
    x.fillStyle='#c0b9a9';x.fillRect(0,0,w,h);
    for(let i=0;i<w;i+=3){
      x.fillStyle=i%2?'#4934231a':'#fffff22c';x.fillRect(i,0,1,h);x.fillRect(0,i,w,1);
    }
    if(!flat){
      for(let a=0;a<w;a+=30+r()*55){
        pool(x,a,h*.64,12+r()*22,h*.94,'#27190c64',.03);
        pool(x,a+17,h*.65,12,h*.84,'#fff1cf70',.03);
      }
    }else{
      for(let j=0;j<4;j++){
        const a=(j+.5)*w/4;
        pool(x,a,h/2,w*.16,h, j%2?'#66554630':'#fff7db62');
      }
    }
    for(const gap of [5,8,16,18]){
      x.lineWidth=gap<10?1.5:1;x.strokeStyle='#765e4f7d';
      x.strokeRect(gap,gap,w-2*gap,h-2*gap);
    }
  }
  // Embroidered silk, distinct from the folded shawl and the wool carpet.
  function embroidery(x,w,h,r){
    x.fillStyle='#57212b';x.fillRect(0,0,w,h);
    for(let j=0;j<16;j++)pool(x,w*r(),h/2,17+r()*34,h*.94,j%2?'#270f17a1':'#cf826948',.04*r());
    for(let j=0;j<4;j++){
      const k=[7,11,18,24][j];
      x.strokeStyle=j%2?'#a38253':'#3d5148';x.lineWidth=j===2?8:2;
      x.strokeRect(k,k,w-k*2,h-k*2);
    }
    for(let u=23;u<w-16;u+=9)for(const v of [18,h-18]){
      x.fillStyle='#c8a765';x.fillRect(u,v-1,4,2);
    }
    for(let j=0;j<6;j++)for(let i=0;i<7;i++){
      x.save();x.translate(49+i*64+(j%2)*28,51+j*55);
      x.rotate((j+i)%2?.6:-.6);
      x.strokeStyle='#ba925f';x.lineWidth=1.7;x.beginPath();
      x.moveTo(1,14);x.quadraticCurveTo(-15,-4,3,-17);x.quadraticCurveTo(-5,-9,4,-5);
      x.bezierCurveTo(12,2,8,11,1,14);x.stroke();
      x.fillStyle=j%2?'#587568':'#ad6652';x.fill();
      x.fillStyle='#d8b773';x.beginPath();x.ellipse(1,4,2.4,4,0,0,TAU);x.fill();
      x.restore();
    }
    for(let i=0;i<4800;i++){
      x.fillStyle=i%2?'#09110b2c':'#ffebbe1e';x.fillRect(r()*w,r()*h,1+r()*9,.85);
    }
  }
  function finishDetails(theme,id,root,p,stock,sheets){
    const key=theme+'/'+id;
    if(!['2/sash-window','4/garasu-shoji','5/sheppard-table','9/east-indian-rug','9/greene-great-bed',
        '11/shosai-tsukue','12/study-carpet','18/yokan-window','18/dining-table',
        '19/jinzoseki-floor'].includes(key))return;
    function make(name,draw,basic=false){
      if(!stock.has(name)){
        const w=512,h=384,x=paint(w,h),r=seed(theme*777+17);
        draw(x,w,h,r);
        const tx=map(x);
        sheets.set(name,tx);
        const opts={map:tx,userData:{studio:true}};
        const mat=basic?new T.MeshBasicMaterial(opts):new T.MeshPhongMaterial({...opts,specular:0x090809,shininess:12});
        stock.set(name,mat);
      }
      return stock.get(name);
    }
    root.traverse(m=>{
      if(!m.isMesh || m.userData.hull || !m.geometry.attributes.uv || m.material?.transparent || !m.material?.color)return;
      const color=m.material.color.getHex(),g=m.geometry.parameters;
      const plane=m.geometry.type==='PlaneGeometry';
      if(key==='9/greene-great-bed'&&plane&&g.width===2&&g.height===1.66){
        m.material=make('silk',embroidery);
      }else if((theme===9||theme===12)&&plane&&m.material.map&&g.width>3.9){
        m.material=make('loom',(x,w,h,r)=>clothPattern(x,w,h,r,theme===12));
      }else if(theme===2&&(color===0x1b2433||color===0x9db2c0)&&g?.depth===.004 ||
        theme===4&&plane&&(color===0x161c26||color===0xc6cfd2) ||
        key==='18/yokan-window'&&plane&&g.width===1.6&&g.height===1.5&&m.material.isMeshBasicMaterial){
        const night=theme===18?!!p.opts?.night:color===0x1b2433||color===0x161c26;
        m.material=make(night?'dusk':'mist',(x,w,h,r)=>windowView(x,w,h,r,theme===2,night),true);
      }else if(key==='18/dining-table'&&color===0xf0ece0 ||
               theme===5&&color===0xf2eee6&&g?.depth===.005){
        const flat=g.height<.01;
        m.material=make(flat?'linen':'hem',(x,w,h,r)=>linen(x,w,h,r,flat));
      }else if(theme===11&&g?.width===1.12&&g.height===.004){
        m.material=make('felt',(x,w,h,r)=>{
          x.fillStyle='#2d4b3d';x.fillRect(0,0,w,h);
          pool(x,w*.44,h*.58,w*.51,h*.58,'#c1aa7065');
          for(let j=0;j<11000;j++){
            x.fillStyle=j%2?'#cec4a623':'#0d1d1435';x.fillRect(r()*w,r()*h,1+r()*3,1);
          }
          for(const d of [5,9]){x.strokeStyle='#b99a6587';x.lineWidth=1.6;x.strokeRect(d,d,w-2*d,h-2*d)}
        });
      }else if(theme===19&&g?.width===1.82&&g.height===.028&&m.material.map){
        const old=m.material.map.image;
        // Brass divider stays in place. Wax haze and aggregate are surface
        // colour only. No added scuff trails in a room about footsteps.
        m.material=make('terrazzo',(x,w,h,r)=>{
          x.drawImage(old,0,0,w,h);
          x.fillStyle='#24374473';x.fillRect(0,0,w,h);
          for(let i=0;i<3800;i++){
            const u=r()*w,v=r()*h,d=.4+r()*2.6;
            x.fillStyle=['#d5d3bd8a','#4340429f','#80674778','#ede0b573'][i%4];
            x.beginPath();x.moveTo(u,v);x.lineTo(u+d*1.6,v+d*.37);x.lineTo(u+d,v+d*1.3);x.closePath();x.fill();
          }
          for(const d of [2,7]){
            x.strokeStyle=d===2?'#312a23a8':'#d2b989a3';x.lineWidth=2;x.strokeRect(d,d,w-2*d,h-2*d);
          }
          pool(x,w*.5,h*.5,w*.67,h*.68,'#e8ddb425');
        });
      }
    });
  }

  function finishes(rm,scene){
    const pass=scene && shot(rm,G.Play?.cur?.n)?fixedPass(scene):null;
    const stock=new Map(),sheets=new Map(),theme=parseInt(rm.theme,10)||0;
    const roomFinish=byRoom[rm.theme]?.[G.Play?.cur?.n];
    const place=styleOf(rm),cool=place==='steel'||place==='glaze';
    const dye=new T.Color('#'+tones[theme]),dusty=rm.outdoor||place==='steel';
    const identity=Array.from(rm.title||'').reduce((n,c)=>Math.imul(n,33)^c.charCodeAt(0),theme+9173);
    function paintSurface(kind){
      if(sheets.has(kind))return sheets.get(kind);
      const n=kind==='oak'||kind==='upright'?512:256,x=paint(n,n),r=seed(identity+kind.length*7);
      x.fillStyle='#f6f4f0';x.fillRect(0,0,n,n);
      if(kind==='oak'||kind==='upright'){
        if(kind==='upright'){x.translate(n,0);x.rotate(PI/2)}
        // Grain bends around two small knots; edge polish follows the cut.
        const knots=[[.17+r()*.19,.14+r()*.24],[.61+r()*.26,.59+r()*.28]];
        for(let i=-12;i<n+12;i+=.52+r()*.52){
          x.lineWidth=.42+1.78*r();
          x.strokeStyle=i%6<1?'#fff7d591':r()<.65?'#40221138':'#7e542719';
          const u0=r()<.3?r()*n:0,len=n*(.13+r()*1.55);
          x.beginPath();
          for(let u=u0;u<=Math.min(n+4,u0+len);u+=4){
            let v=i+Math.sin(.02*u+.09*i)*2.45+Math.sin(u*.047+i*.023)*1.28+r()*.6;
            for(const [a,b] of knots){
              const du=(u-a*n)/51,dv=(v-b*n)/16;
              v+=dv*17*Math.exp(-(du*du+dv*dv));
            }
            x.lineTo(u,v);
          }
          x.stroke();
        }
        for(const [a,b] of knots)pool(x,a*n,b*n,19,4,'#3318048e',-.11);
      }else if(kind==='cloth'){
        for(let i=1;i<n;i+=3){
          x.fillStyle='#54363036';x.fillRect(i,0,.82,n);x.fillRect(0,i,n,.74);
          x.fillStyle='#fffacccc';x.fillRect(i+1,0,.9,n);
        }
        for(let i=0;i<n;i+=14)pool(x,i,139,12,232,'#50332737',.04);
      }else{
        for(let i=0;i<142;i++){
          const l=.8+r()*25;
          pool(x,r()*n,r()*n,l,l*(kind==='brass'?.46:.91),i%3?'#4733251c':'#31493932',r()*TAU);
        }
        if(kind==='brass'||kind==='iron')for(let i=0;i<490;i++){
          x.fillStyle=i%3?'#25191542':'#fff8e6ab';x.fillRect(r()*n,r()*n,r()*47,.28+.51*r());
        }
      }
      for(let j=0;j<4;j++){
        const shade=x.createLinearGradient(0,0,0,n*.17);
        shade.addColorStop(0,'#24150b96');shade.addColorStop(.055,'#f6dd9e89');
        shade.addColorStop(.12,'#4a2e1c43');shade.addColorStop(1,'#4a2e1c00');
        x.fillStyle=shade;x.fillRect(0,0,n,n*.17);
        for(let i=0;i<(dusty?159:75);i++){
          x.fillStyle=i%3?'#5c321952':'#fff1c89d';x.fillRect(r()*n,r()**3*9,1+r()*7,.55+r());
        }
        x.translate(n,0);x.rotate(PI/2);
      }
      const t=map(x);sheets.set(kind,t);return t;
    }
    // Width and height select the grain direction in the model's local frame.
    const size=new V();
    // Real clipped hedges have an uneven shell of smaller leaves. Keep
    // the original volume for touch, collision, flowers and sight lines.
    // One atlas per active room and one draw call per planted strip.
    function hedgeSurface(root,p,road){
      const gate=p.model==='small-white-gate',n=gate?2:road?4:1.82;
      const r=seed(identity+Math.round(100*p.at[0]+913*p.at[1]));
      if(!sheets.has('evergreen'))sheets.set('evergreen',sprigs());
      const out=leaves(root,r,'Clipped evergreen',false);
      const tint=road?[0x566835,0x364427,0x4b6536,0x748143]:[0x405d39,0x344d39,0x66703d,0x3c5b45];
      // Give gaps between the outer sprays a dark, dappled understorey.
      // A single tile also covers the hedge core in side/close views.
      if(!stock.has('privet')){
        const x=paint(512,192),pr=seed(915);
        x.fillStyle=road?'#23311e':'#142b20';x.fillRect(0,0,512,192);
        for(let j=0;j<170;j++){
          const u=pr()*512,v=pr()*192;
          pool(x,u,v,27,23,pr()>.53?'#81825297':'#09170fc6');
          for(let k=0;k<41;k++){
            const b=pr()*TAU,d=pr()*24;
            x.fillStyle=pr()>.47?'#7684515b':'#101a1185';
            x.beginPath();x.ellipse(u+Math.cos(b)*d,v+Math.sin(b)*d,2+pr()*3,1+pr(),b,0,TAU);x.fill();
          }
        }
        const tx=map(x);
        sheets.set('privet',tx);
        stock.set('privet',new T.MeshLambertMaterial({map:tx, userData:{studio:true}}));
      }
      const bank=p.model==='rhododendron-bank';
      if(bank){
        // Follow each existing lobe. In the open state no lobes (or new
        // leaves) are generated across the missing section of the hedge.
        for(const m of root.children){
          const rad=m.geometry?.parameters?.radius;
          if(!m.isMesh || m.userData.hull || !(rad>=.49 && rad<.81))continue;
          m.material=stock.get('privet');
          for(const edge of m.children)if(edge.userData.hull)edge.visible=false;
          const count=Math.ceil(rad*rad*390),start=r()*TAU;
          for(let j=0;j<count;j++){
            const b=j*2.39996+start,y=(j+.5)*2/count-1,d=Math.sqrt(1-y*y);
            const x=d*Math.sin(b),z=d*Math.cos(b),k=rad+.02+r()*.034,w=.29+r()*.17;
            const v=m.position,s=m.scale;
            out.leaf(v.x+x*k*s.x,v.y+y*k*s.y,v.z+z*k*s.z,w,w*.87,tint[j%4],
              .79+r()*.42+y*.15,b,Math.asin(y),x,y,z);
          }
        }
      }else for(let j=0;j<Math.round(n*184);j++){
        const u=gate?(j%4<2?-1:1)*(.697+r()*.808):(r()-.5)*(n-.075);
        const cap=j%3===0,sign=j%2?1:-1;
        const y=(cap?1.534+r()*.068:(road?.10:.41)+r()*(road?1.421:1.11))-(gate?.05:0);
        const z=cap?(r()-.5)*(road?.75:.46):sign*((road?.389:.248)+.048*r());
        const d=.236+r()*.173;
        out.leaf(u,y,z,d,d*.91,tint[j%4],(.68+y*.25)*(.77+r()*.47),
          cap?r()*TAU:r()*.61-.31,cap?.96+r()*.61:.03+r()*.23,0,cap?1:.54,cap?0:sign*.84);
      }
      const coat=out.finish(sheets.get('evergreen'));
      stock.set(coat.uuid,coat.material);
      coat.userData.noMeasure=true;
      coat.userData.imprint=true;
      if(bank)return;
      root.traverse(m=>{
        if(!m.isMesh||m.userData.hull||m===coat)return;
        if(road&&m.position.y===(gate?1.45:1.5))m.visible=false;
        // Strip ink only on the core. Leave flowers and canes untouched.
        if(m.position.y===(gate?.725:road?.75:1.52)){
          m.material=stock.get('privet');
          for(const edge of m.children)if(edge.userData.hull)edge.visible=false;
        }
      });
    }
    function reversePanels(m){
      if(!stock.has('corridor')){
        const x=paint(384,640),r=seed(913);
        x.fillStyle='#68442e';x.fillRect(0,0,384,640);
        for(let i=0;i<2;i++)for(const [a,b] of [[36,302],[359,233]]){
          const u=i*192+22;
          x.fillStyle='#563527';x.fillRect(u,a,148,b);
          const veneer=x.createLinearGradient(u,0,u+148,0);
          for(const [off,col] of [[0,'#291812'],[.44,'#67412b'],[.53,'#603824'],[1,'#351e18']])veneer.addColorStop(off,col);
          x.fillStyle=veneer;x.fillRect(u+12,a+12,124,b-24);
          x.save();x.translate(u+74,a+b*.5);
          for(const side of [-1,1]){
            x.save();x.scale(side,1);
            for(let j=0;j<29;j++){
              x.strokeStyle=j%3?'#bd865533':'#351d1488';x.lineWidth=2;x.beginPath();
              x.moveTo(j*1.9,19-b*.5);x.quadraticCurveTo(5+j*1.15,-8,j*1.9,b*.5-19);x.stroke();
            }
            x.restore();
          }
          x.restore();
          x.strokeStyle='#b88353';x.lineWidth=1.8;x.strokeRect(u+21,a+21,106,b-42);
          for(const [gap,c] of [[0,'#301d1a'],[4,'#966442'],[9,'#4a2f23'],[14,'#795238']]){
            x.strokeStyle=c;x.lineWidth=4;x.strokeRect(u+gap,a+gap,148-gap*2,b-gap*2);
          }
        }
        for(let j=0;j<3000;j++){
          x.fillStyle=j%3?'#1b100c24':'#edbc8429';x.fillRect(r()*384,r()*640,1,r()*109);
        }
        x.fillStyle='#170c09';x.fillRect(190,0,5,640);
        x.fillStyle='#a8794b';x.fillRect(195,0,2,640);
        const tx=map(x);
        sheets.set('corridor',tx);
        stock.set('corridor',new T.MeshPhongMaterial({map:tx,specular:0x231911,shininess:18,userData:{studio:true}}));
      }
      m.material=stock.get('corridor');
    }
    function greenSurface(root){
      // The putting green is moonlit turf. The flag and cup are separate
      // meshes with authored states and are intentionally left alone.
      const turf=root.children.find(m=>m.geometry?.type==='CircleGeometry' && m.geometry.parameters?.radius===7);
      if(!turf)return;
      if(!stock.has('green')){
        const x=paint(512,512),r=seed(514);
        for(let j=0;j<16;j++){
          x.fillStyle=j%2?'#526340':'#5b7046';x.fillRect(0,j*32,512,32);
        }
        for(let i=0;i<44;i++)pool(x,512*r(),512*r(),24+r()*82,16+r()*57,i%3?'#23372756':'#d6d08229');
        for(let j=0;j<18000;j++){
          x.fillStyle=j%4?'#22361c45':'#bcca9368';x.fillRect(r()*512,r()*512,1+r()*2,1);
        }
        const tx=map(x);
        sheets.set('green',tx);
        stock.set('green',new T.MeshLambertMaterial({map:tx,userData:{studio:true}}));
      }
      turf.material=stock.get('green');
    }
    // The veranda floor sits 12 cm above the terrain, so ground contact
    // shadows cannot reach it. Bake shade onto the receiving boards instead.
    function veranda(root,p){
      const table=(rm.props||[]).find(q=>q.model==='veranda-breakfast-set');
      const breakfast=p.model==='veranda-breakfast-set';
      const middle=!!table&&Math.abs(table.at[0]-p.at[0])<1.3;
      function surface(name,w,h,draw){
        if(stock.has(name))return stock.get(name);
        const x=paint(w,h);
        draw(x,w,h,seed(identity+name.length));
        const tx=map(x);
        sheets.set(name,tx);
        const m=new T.MeshPhongMaterial({map:tx,specular:name==='zinc'?0x1b211d:0x090604,
          shininess:13,userData:{studio:true}});
        stock.set(name,m);return m;
      }
      function roof(x,w,h,r){
        // Standing-seam zinc. The folds run down the roof's slope.
        x.fillStyle='#6d817e';x.fillRect(0,0,w,h);
        for(let i=0;i<43;i++)pool(x,r()*w,r()*h,26+r()*90,23+r()*128,i%2?'#20333253':'#bcbb9e56');
        for(let j=0;j<750;j++){
          x.fillStyle=j%4?'#1026221c':'#d2c6ab2d';
          x.fillRect(w*r(),h*r(),.36+r()*1.13,14+r()*100);
        }
        for(let j=0;j<=6;j++){
          const u=6+j*(w-12)/6;
          for(const [a,b,c] of [[-4,8,'#2d4144'],[-3,2,'#cad2bb'],[0,3,'#789188'],[4,4,'#14252b59']]){
            x.fillStyle=c;x.fillRect(u+a,0,b,h);
          }
          for(let y=12;y<h;y+=37){
            x.fillStyle='#d9dbbf';x.fillRect(u-1,y,1,2);
            x.fillStyle='#333c39';x.fillRect(u,y+1,1,2);
          }
        }
        for(const y of [0,h*.55,h-9]){
          x.fillStyle='#2433358f';x.fillRect(0,y,w,5);
          x.fillStyle='#c3d0b8b5';x.fillRect(0,y+4,w,1);
        }
      }
      function deck(x,w,h,r){
        x.save();x.scale(w/3.6,h/3);x.translate(1.8,1.5);
        for(let i=0;i<12;i++){
          const y=-1.5+i*.25;
          x.fillStyle=['#b4a894','#aca492','#b6aa94','#b2a592'][i%4];
          x.fillRect(-1.8,y,3.6,.26);
          for(let j=0;j<55;j++){
            x.fillStyle=j%4?'#413e3420':'#efead437';
            x.fillRect(-1.8+r()*3.6,y+r()*.246,.14+r()*.87,.004);
          }
          x.fillStyle='#6159489f';x.fillRect(-1.8,y+.11,3.6,.014);
          x.fillStyle='#ffefd291';x.fillRect(-1.8,y+.124,3.6,.007);
        }
        const shade=x.createLinearGradient(0,-1.5,0,1.5);
        shade.addColorStop(0,'#19172097');shade.addColorStop(.64,'#24222b44');shade.addColorStop(1,'#35201500');
        x.fillStyle=shade;x.fillRect(-1.8,-1.5,3.6,3);
        if(middle){
          x.translate(table.at[0]-p.at[0],table.at[1]-p.at[1]);
          pool(x,.06,-.035,1.37,.66,'#20170ee0');
          pool(x,.18,-.14,.8,.63,'#180f09b6');
          for(const s of [-1,1]){
            pool(x,s*.72,0,.43,.44,'#231a14e0');
            for(const z of [-1,1]){
              pool(x,s*.388,z*.388,.103,.085,'#1e140aff');
              for(const d of [-1,1])pool(x,s*.72+d*.18,z*.195,.082,.06,'#1e140af2');
            }
          }
        }
        x.restore();
      }
      function hem(x,w,h,r){
        x.fillStyle='#e4dac4';x.fillRect(0,0,w,h);
        for(let j=0;j<380;j++){
          x.fillStyle=j%3?'#69594421':'#f8f4dc6e';
          x.fillRect(w*r(),0,.8,h);
        }
        for(const a of [4,8,w-5,w-9]){
          x.fillStyle='#71634fa9';x.fillRect(a,0,1,h);
        }
      }
      for(const m of root.children){
        const c=m.material?.color?.getHex();
        if(!m.isMesh||m.userData.hull)continue;
        if(breakfast){
          if(c===0xeee8da)m.material=surface('linen',256,256,hem);
        }else if(c===0x7a8a8a)m.material=surface('zinc',512,384,roof);
        else if(c===0xcfc8b6&&Math.abs(m.position.y-.06)<.001)m.material=surface(middle?'deck-seated':'deck',512,384,deck);
      }
    }
    // Secondary finishes only on broad faces of known, non-interactive
    // materials. Keep text, state decals and the original UV layout.
    const nearNames=[
      '', 'oak-door', 'library-table', 'bench', 'tatami-8jo', 'mutton-trolley',
      'platform', '', 'yaneura-bay', 'greene-great-bed', 'lantern-room',
      'dantsu', 'daubrecq-desk', '', '', '', '', 'kansou-dana', 'dining-chair', 'ward7-wall'
    ];
    function special(root,id){
      if(!nearNames[theme]||id!==nearNames[theme])return;
      root.traverse(m=>{
        const g=m.geometry?.parameters,src=m.material;
        if(!m.isMesh||!g||!src?.color||m.userData.hull||m.userData.canopy||
           !m.visible||src.transparent||src.alphaMap||src.vertexColors||!m.geometry.attributes.uv)return;
        const col=src.color.getHex(),plane=m.geometry.type==='PlaneGeometry';
        let face='';
        switch(theme){
          case 1:
            // The raised panels were cut to 0.8 minus 0.2 metres.
            if(Math.abs(g.width-.6)<1e-6&&g.depth===.01&&g.height>.3)face='oak';
            break;
          case 2: case 6: case 12:
            if(g.width>1 && g.height===.004 && g.depth>.65 && !src.map)face='baize';
            if(theme===6&&g.width===1.84&&g.depth===.004)face='baize';
            if(theme===6&&plane&&g.width===5&&src.map)face='drape';
            break;
          case 3: if(g.width===1.8&&g.depth===.34)face='plank';break;
          case 4: if(plane&&g.width>1.7&&g.height>.86&&src.map)face='rush';break;
          case 5: if(col===0xbdbab2)face='nickel';break;
          case 8: if(g.height===.012&&g.depth===1.82&&src.map)face='attic';break;
          case 9: if(plane&&g.width===2&&g.height===1.66)face='cover';break;
          case 10: if(g.radiusTop!==undefined&&Math.max(g.radiusTop,g.radiusBottom)>1.85&&g.height>.7)face='copper';break;
          case 11: if(plane&&g.width===2.7&&g.height===1.8&&src.map)face='tapestry';break;
          case 17: if(plane&&g.width===.33&&g.height===.22&&src.map)face='stock';break;
          case 18: if(g.width===.45&&g.height===.04&&src.map)face='velvet';break;
          case 19: if(g.width===1.82&&g.height===3.6&&src.map)face='lime';break;
        }
        if(!face)return;
        const key='detail/'+face+'/'+(src.map?.id||col);
        if(!stock.has(key)){
          const W=['rush','baize','cover','nickel','copper','drape'].includes(face)?512:256;
          const H=face==='lime'||face==='cover'?512:256;
          const x=paint(W,H),rnd=seed(theme*1003+117);
          const rect=(u,v,a,b,c)=>{x.fillStyle=c;x.fillRect(u,v,a,b)};
          const border=(i,c,s)=>{x.strokeStyle=c;x.lineWidth=s;x.strokeRect(i,i,W-i*2,H-i*2)};
          const fleck=(n,c,d,a,b)=>{
            for(let i=0;i<n;i++)rect(rnd()*W,rnd()*H,.3+rnd()*a,.5+rnd()*b,i%3?c:d);
          };
          if(src.map?.image)x.drawImage(src.map.image,0,0,W,H);
          else rect(0,0,W,H,'#efebe3');
          if(face==='nickel'){
            // Brushed bands follow the lathed lid. No scene reflection map.
            const g=x.createLinearGradient(0,0,W,0);
            for(const [v,c] of [[0,'#a89d88'],[.12,'#f0e9d6'],[.23,'#847867'],[.29,'#d0bc94'],
              [.38,'#a19582'],[.53,'#6d6459'],[.6,'#e5ddc6'],[.68,'#ad9d86'],[.71,'#e1d2b9'],[.84,'#635c50'],[1,'#a89d88']])g.addColorStop(v,c);
            x.fillStyle=g;x.fillRect(0,0,W,H);
            fleck(5500,'#31292117','#fffbef47',24,.35);
          }else if(face==='drape'){
            const folds=x.createLinearGradient(0,0,W,0);
            for(let u=0;u<W;u+=32){
              for(const [t,c] of [[0,'#351419'],[5,'#481820'],[11,'#782d31'],[19,'#712530'],[26,'#551a26'],[31,'#341116']]){
                folds.addColorStop((u+t)/W,c);
              }
            }
            x.fillStyle=folds;x.fillRect(0,0,W,H);
            fleck(6800,'#ffd7a612','#24120c27',1,4);
            for(const v of [13,H-23]){
              rect(0,v,W,9,'#cda06799');rect(0,v+11,W,3,'#cda06780');
            }
          }else if(face==='baize'){
            rect(0,0,W,H,theme===6?'#c8bcb0':'#c9c6b9');
            fleck(12000,'#342d2350','#f8e9c979',2,.6);
            for(const [w,c] of [[2,'#251605db'],[6,'#fff3cebf'],[10,'#69461e9e']])border(w,c,2);
            for(const u of [17,W-17])for(const v of [17,H-17]){
              x.strokeStyle='#fff2c7d4';x.beginPath();x.arc(u,v,9,0,TAU);x.stroke();
            }
          }else if(face==='copper'){
            rect(0,0,W,H,'#9bb6ad6e');
            for(let i=0;i<28;i++){
              const u=i*W/28;
              rect(u,0,2,H,'#1f2324ba');rect(u+2,0,1.6,H,'#d9c79da0');
              for(let j=0;j<17;j++)rect(u+rnd()*16,rnd()*H,1,rnd()*47,'#39655b56');
            }
            fleck(4100,'#19393138','#c4b89a44',2,3);
          }else if(face==='rush'||face==='attic'){
            for(let u=0;u<W;u+=16)rect(u,0,16,H,rnd()<.5?'#92683919':'#f0dca51e');
            if(face==='rush'){
              for(let v=0;v<H;v+=18)for(let u=0;u<W;u+=3){
                rect(u,v,1,16,'#4d361967');rect(u+1,v,1,16,'#ffffcf62');
              }
              rect(0,0,W,H,'#61512138');
            }else{
              // Along the grain only. No dark nail dots beside a peephole.
              for(let i=0;i<530;i++)rect(rnd()*W,rnd()*H,.7,rnd()*33,'#3e2f1d46');
              for(const u of [0,W-8])rect(u,0,8,H,'#28150e70');
            }
          }else if(face==='lime'){
            // Fine aggregate and mineral bloom at the bottom of the wall.
            fleck(5400,'#41372a17','#f6f5de3c',1.7,1.9);
            rect(0,H*.6,W,H*.4,'#2442475c');rect(0,H*.6,W,4,'#353d37d2');rect(0,H*.6+4,W,1,'#e8e5ce');
            for(let j=0;j<68;j++)pool(x,rnd()*W,H-8,rnd()*48+2,rnd()*110+4,'#67583e2b');
          }else if(face==='stock'){
            // Keep the original ink and cut lines under the paper tint.
            rect(0,0,W,H,'#76562d16');
            fleck(2300,'#563b1d17','#e9dfc72c',2,1);
          }else if(face==='cover'||face==='tapestry'||face==='velvet'){
            if(face==='tapestry')rect(0,0,W,H,'#26213239');
            if(face==='velvet')rect(0,0,W,H,'#461d2c66');
            for(let v=0;v<H;v+=3)rect(0,v,W,1,'#38231c31');
            for(let u=0;u<W;u+=4)rect(u,0,1,H,'#e9dcb023');
            for(const [inset,c,weight] of [[3,'#2d191997',4],[7,'#e0bc80bf',1.6],[11,'#41261cce',2],[14,'#e8cea289',1]])border(inset,c,weight);
            if(face==='cover')for(let u=17;u<W-17;u+=7){
              rect(u,18,3,1.8,'#d9b473c7');rect(u,H-19,3,1.8,'#d9b473c7');
            }
          }else{
            fleck(1200,'#7f613b35','#f7ce9426',face==='oak'?1:16,face==='oak'?18:1);
            if(face==='oak'){
              for(const [inset,c,weight] of [[2,'#311f14be',5],[6,'#f6c38889',3],[12,'#36231799',5],[17,'#fbc68c79',1.8]])border(inset,c,weight);
            }else{
              for(const y of [H*.32,H*.67]){rect(0,y,W,4,'#190f0bb7');rect(0,y+4,W,2,'#be945ba0')}
            }
          }
          const tx=map(x);sheets.set(key,tx);
          const next=face==='nickel'?new T.MeshPhongMaterial({color:0x887f76,shininess:48,specular:0x443b30}):src.clone();
          next.map=tx;next.userData.studio=true;
          if(face==='stock')next.color.multiplyScalar(.71);
          if(face==='copper')next.color.multiplyScalar(1.15);
          if(face==='oak')next.color.lerp(new T.Color(0x946743),.39);
          stock.set(key,next);
        }
        m.material=stock.get(key);
      });
    }
    // Room-local finishes. Reuse the original face, UVs and picking tree.
    // The sheets and materials belong to the room cache, never the model.
    function faced(m,id,w,h,draw,tint=0xffffff){
      const key='189/'+id;
      if(!stock.has(key)){
        const x=paint(w,h);
        draw(x,w,h,seed(identity+id.length*29));
        const surface=m.material.clone(),tx=map(x);
        surface.color.setHex(tint);surface.map=tx;surface.userData.studio=true;
        sheets.set(key,tx);stock.set(key,surface);
      }
      m.material=stock.get(key);
    }
    function corridorStone(m,rear,bay){
      // The original slabs overlap by half a bay. Map their shared half
      // from the same sheet to avoid conflicting seams and grain.
      const id='ward-floor-'+(rear?'s':'n')+bay;
      if(stock.has('189/'+id)){m.material=stock.get('189/'+id);return}
      const x=paint(512,768),r=seed(322);
      const stripe=(v,h,c)=>{x.fillStyle=c;x.fillRect(0,v,512,h)};
      stripe(0,768,'#878781');
      for(const flip of [false,true]){
        x.save();
        if(flip){x.translate(0,768);x.scale(1,-1)}
        stripe(0,141,'#343f43');stripe(107,30,'#566567');
        stripe(104,3,'#bca78a');stripe(135,2,'#d4b584');
        stripe(141,9,'#3d484b');stripe(150,4,'#cab594');
        stripe(32,48,'#253031');
        for(let u=0;u<512;u+=64){
          x.fillStyle='#080d1369';x.fillRect(u,0,2,138);
          x.fillStyle='#c3c8b03e';x.fillRect(u+2,0,1,138);
        }
        x.restore();
      }
      for(let i=0;i<14900;i++){
        const u=r()*512,v=r()*768,b=.44+2.8*r();
        x.fillStyle=['#1a1f237c','#e0d6c464','#65554993','#a4b7aa88','#34383371'][i%5];
        x.beginPath();x.moveTo(u-b,v);x.lineTo(u,v-b);x.lineTo(u+b,v-b*.55);x.lineTo(u+b*.41,v+b);x.fill();
      }
      for(let i=0;i<55;i++)pool(x,r()*512,230+r()*300,9+r()*82,6+r()*45,i%2?'#efede414':'#28231b12');
      for(const u of [0,256,510]){
        x.fillStyle='#212b2dbb';x.fillRect(u,0,2,768);
        x.fillStyle='#d2b995aa';x.fillRect(u+1,0,1,768);
      }
      const fall=x.createLinearGradient(0,0,0,768);
      for(const [p,c] of [[0,'#121923e4'],[.17,'#18303638'],[.54,'#9ba9b011'],[.83,'#18303638'],[1,'#121923e4']])fall.addColorStop(p,c);
      x.fillStyle=fall;x.fillRect(0,0,512,768);
      // A recessed sill only along each actual door opening. The two
      // staggered banks use the same trim without marking a particular room.
      x.save();
      if(bay){x.translate(512,768);x.rotate(Math.PI)}
      for(const [v,n,col] of [[38,40,'#26373b'],[44,18,'#667272'],[60,3,'#b6a584'],[65,8,'#2c3535']]){
        x.fillStyle=col;x.fillRect(45,v,254,n);
      }
      x.restore();
      for(const side of [false,true]){
        faced(m,'ward-floor-'+(side?'s':'n')+bay,512,512,
          ctx=>ctx.drawImage(x.canvas,0,side?256:0,512,512,0,0,512,512),0xacb9bc);
        // View-dependent glints break up on the same terrazzo chips,
        // including the overlapped half of each slab.
        const finish=m.material;
        if(finish.isMeshPhongMaterial){
          finish.specular.setHex(0x555655);finish.shininess=18;
          finish.specularMap=finish.map;
        }
      }
      m.material=stock.get('189/'+id);
    }
    // Supply depth at the source of a room's first impression. Only the
    // specified faces are treated. No labels, glass, state sprites or clues.
    const craft={
      1:['별채 다락','jacques-commode',g=>g.width===.86&&g.height===.22,'chest'],
      2:['빈 거실','pine-table',g=>g.width===1.22&&g.height===.004,'pine'],
      3:['일곱 번째 막장','rail-points',g=>g.width===1.7&&g.height===.09,'tie'],
      4:['서양관 응접실','yokan-mado',(g,s)=>g.width===.9&&s.color.getHex()===0xc6d0d3,'garden'],
      5:['햄스테드 응접실','boudoir-grand-piano',g=>g.width===1.4&&g.height===.1,'piano'],
      6:['계단과 2층 거실','sitting-table',g=>g.width>.93&&g.height<.005,'cotton'],
      7:['이케부쿠로 응접실','easy-chair',g=>g.width>.51&&g.height>.1,'sage'],
      8:['이튿날 아침의 복도','rouka-yuka',g=>g.height===.018&&g.depth===1.82,'elm'],
      9:['체스터의 방','sleepy-hollow-chair',g=>g.width>.5&&g.height>.1,'oxblood'],
      10:['등실','lamp-apparatus',g=>g.radiusTop===.4&&g.height===.77,'bronze'],
      11:['심리시험실','yotaku',g=>g.width===1.5&&g.height===.035,'oakcloth'],
      12:['지하 방','grabat',g=>Math.abs(g.width-1.82)<1e-5&&g.height===.1,'sack'],
      13:['큰 홀과 대계단','salon-fireplace',g=>g.width===2.6&&g.height===.06,'stone'],
      14:['명수대 무도회 홀','band-dan',g=>g.width===4&&g.height===.05,'stage'],
      15:['대합실','ticket-window',g=>g.width===2.4&&g.height===.08,'stone'],
      16:['찻집 창가','hakubaiken-table',g=>g.width===.9&&g.height===.025,'stone'],
      17:['담배 가게','tabakoya-agari',g=>Math.abs(g.width-1.34)<1e-5&&Math.abs(g.height-1.26)<1e-5,'mat'],
      18:['2층 복도','corridor-runner',g=>g.width===1.82&&g.height===.006,'mullion']
    };
    function craftFinish(root,p){
      const spec=craft[theme];
      if(!spec||rm.title!==spec[0]||p.model.split(':').pop()!==spec[1])return;
      const [,model,test,kind]=spec;
      root.traverse(m=>{
        const src=m.material,g=m.geometry?.parameters;
        if(!m.isMesh||!g||!src?.color||m.userData.hull||src.transparent||src.alphaMap||
           src.vertexColors||!m.visible||!m.geometry.attributes.uv||!test(g,src))return;
        // Coordinates follow the mesh. A long face needs more samples along
        // its length. The texture is shared by matching instances in this room.
        const upright=kind==='elm'||kind==='garden',tall=kind==='garden'||kind==='elm'||kind==='mat';
        const key=model+(kind==='garden'&&p.deco?'-east':'');
        faced(m,key,upright?192:384,tall?384:208,(x,w,h,r)=>{
          const fill=(a,b,c,d,col)=>{x.fillStyle=col;x.fillRect(a,b,c,d)};
          function rim(offset,col,weight){
            x.strokeStyle=col;x.lineWidth=weight;x.strokeRect(offset,offset,w-2*offset,h-2*offset);
          }
          function flecks(n,a,b,c,d){
            for(let i=0;i<n;i++)fill(r()*w,r()*h,.4+r()*a,.4+r()*b,i%3?c:d);
          }
          if(kind==='garden'){
            const sky=x.createLinearGradient(0,0,0,h);
            sky.addColorStop(0,'#93a7ad');sky.addColorStop(.43,'#d6ceae');sky.addColorStop(.8,'#7d8874');
            fill(0,0,w,h,sky);
            if(p.deco){x.translate(w,0);x.scale(-1,1)}
            // Diffuse layers of garden foliage seen through the sash.
            for(let k=0;k<3;k++){
              for(let i=0;i<230;i++){
                const u=r()*w,v=93+k*78+r()*170+Math.sin(u*.017)*47;
                x.fillStyle=['#82917c70','#586d5d8e','#364e48a6'][k];
                x.beginPath();x.ellipse(u,v,5+r()*25,4+r()*26,r()*.5,0,TAU);x.fill();
              }
            }
            for(let i=0;i<19;i++){
              const v=88+r()*240;
              x.strokeStyle='#37463c89';x.lineWidth=1+r()*3;
              x.beginPath();x.moveTo(0,v+70);x.quadraticCurveTo(28,v+50,r()*88,v);x.stroke();
            }
            fill(0,0,w,h,'#c1c7bb44');flecks(620,2,2,'#fcecca33','#8ca6982d');
          }else if(kind==='mat'){
            fill(0,0,w,h,'#ba9b67');
            for(let v=0;v<h;v+=13)for(let u=0;u<w;u+=4){
              fill(u,v,2,12,r()<.5?'#78603696':'#81693a70');fill(u+2,v,1,12,'#fff0aeaa');
            }
            for(const u of [0,w-16]){
              fill(u,0,16,h,'#37372f');
              for(let v=0;v<h;v+=8){fill(u+2,v,12,1,'#af955caa');fill(u+5,v+2,6,3,'#847c55aa')}
            }
            flecks(2200,1,6,'#50352018','#fff8bf28');
          }else if(kind==='stone'){
            fill(0,0,w,h,theme===13?'#9f917c':theme===16?'#b6b4ac':'#776650');
            for(let i=0;i<30;i++){
              const a=r()*w,b=r()*h;
              x.beginPath();x.moveTo(a-140,b-57);x.bezierCurveTo(a-15,b-4,a+5,b-35,a+113,b+78);
              x.strokeStyle=i%3?'#62534338':'#fdfce878';x.lineWidth=.45+r()*1.7;x.stroke();
            }
            flecks(4800,2,1,'#3e372c1a','#ffffff35');rim(3,'#5e493f8c',3);
          }else if(kind==='bronze'){
            const brass=x.createLinearGradient(0,0,w,0);
            for(const [v,c] of [[0,'#29281e'],[.26,'#655c40'],[.37,'#c8a96e'],[.51,'#3c4031'],[.88,'#616046'],[1,'#29281e']])brass.addColorStop(v,c);
            fill(0,0,w,h,brass);flecks(5400,1,4,'#22494860','#18181955');
            for(const v of [6,h-10]){fill(0,v,w,4,'#281e14a9');fill(0,v,w,1,'#d9c47aab')}
          }else if(['sage','oxblood','cotton','sack','mullion'].includes(kind)){
            const cloth={sage:'#59664e',oxblood:'#673531',cotton:'#a7a093',sack:'#968457',mullion:'#713b36'}[kind];
            fill(0,0,w,h,cloth);
            for(let v=0;v<h;v+=3)fill(0,v,w,1,'#2a201a2f');
            for(let u=0;u<w;u+=4)fill(u,0,1,h,'#fcd99531');
            if(kind==='sage'||kind==='mullion'){
              for(let v=0;v<h;v+=26)for(let u=0;u<w;u+=32){
                x.strokeStyle='#d0c49042';x.lineWidth=1.2;
                x.beginPath();x.moveTo(u,v);x.lineTo(u+16,v+13);x.lineTo(u+32,v);x.lineTo(u+16,v-13);x.closePath();x.stroke();
              }
            }
            if(kind==='oxblood'){
              for(let i=0;i<12;i++)pool(x,w*r(),r()*h,r()*65,25,'#d8a16a21');
              flecks(5800,2,1,'#451a2470','#e9c07a3a');
            }
            if(kind==='sack')flecks(3200,6,1,'#3929155d','#b59e6d50');
            for(const v of [3,10,14]){
              const col=v===10?'#dbc18aba':'#301d19a0';
              if(kind==='mullion'){
                fill(0,v,w,2,col);fill(0,h-v,w,2,col);
              }else rim(v,col,2.4);
            }
          }else{
            const colors={chest:'#754a33',pine:'#866244',tie:'#463229',piano:'#432319',elm:'#a27753',stage:'#86583b',oakcloth:'#755136'};
            fill(0,0,w,h,colors[kind]);
            if(kind==='elm'){x.translate(w,0);x.rotate(Math.PI/2)}
            const a=upright?h:w,b=upright?w:h;
            for(let i=0;i<400;i++){
              const v=r()*b;
              x.strokeStyle=i%3?'#230f0d26':'#fde1a724';x.lineWidth=.4+r()*1.3;
              x.beginPath();x.moveTo(0,v);x.bezierCurveTo(a*.52,v-10,a*.68,v+10,a,v+r()*3);x.stroke();
            }
            if(kind==='chest'||kind==='piano'||kind==='oakcloth'||kind==='pine'){
              rim(5,'#301913b6',5);rim(12,'#d8ac73b3',2);rim(16,'#341907ed',2);
            }
            if(kind==='elm')fill(0,0,a,b*.045,'#3d201770');
            if(kind==='stage'||kind==='tie'){
              for(let v=0;v<b;v+=kind==='stage'?20:56){
                fill(0,v,a,1.5,'#281916d9');fill(0,v+2,a,1,'#e1b46e91');
              }
            }
            if(kind==='stage'){
              // Contact shade in the existing four-by-2.4 m stage atlas.
              // On a box top +Z runs down the canvas. No extra shadow casters.
              const shade=(x0,z,rx,rz,c)=>pool(x,a*(.5+x0/4),b*(.5+z/2.4),a*rx/4,b*rz/2.4,c);
              shade(-1.1,-.79,1.04,.51,'#160f12dc');
              shade(.5,-.6,.46,.38,'#201117ed');
              shade(1.55,-.65,.3,.21,'#1a0d13c0');
              [-1.28,-.58,.012,.94].forEach((u,i)=>{
                const z=.69+(i%2)*.14;
                shade(u,z-.55,.42,.35,'#23151dbb');
                shade(u,z,.28,.2,'#200f18c7');
              });
            }
          }
        });
      });
    }
    function wardFinish(m,p,g,id){
      const bay=Math.floor(p.at[0]/1.82);
      if(id==='jinzoseki-floor'&&g.height===.028){
        corridorStone(m,p.at[1]>1.37,bay%2);return;
      }
      if(!['ward7-wall','ward7-door'].includes(id))return;
      const old=m.material.map,variant=(bay+(p.rot?2:0))%3;
      if(g.depth===.15&&m.userData.wallLining&&old){
        // The pour around the food hatch and the blind bays wrap at
        // the same height. A ragged repainted edge marks cart wear.
        const hatch=id==='ward7-door';
        faced(m,'corridor-lime-'+Number(hatch)+variant,256,512,(x,w,h)=>{
          const r=seed(406+variant*149);
          x.drawImage(old.image,0,0,w,h);
          x.fillStyle='#a2a79de0';x.fillRect(0,0,w,307);
          x.fillStyle='#48676cb3';x.fillRect(0,307,w,205);
          for(let i=0;i<122;i++){
            pool(x,r()*w,r()*h,4+r()*13,6+r()*20,i%3?'#17292b1a':'#e7dfc527');
          }
          for(const [y,n,c] of [[304,3,'#2e4546'],[307,1,'#c0ac87'],[309,2,'#324445'],[491,4,'#1c3032']]){
            x.fillStyle=c;x.fillRect(0,y,w,n);
          }
          for(let i=0;i<260;i++){
            const a=r()*w,b=379+r()*17;
            x.fillStyle=i%3?'#bac4b128':'#0f292732';x.fillRect(a,b,.7+r()*9,.4+r()*.6);
          }
          for(let i=0;i<95;i++)pool(x,r()*w,504-r()*11,5+r()*14,12+r()*27,'#1a232643');
          if(hatch){
            // Door recess and scuffs along the actual tray opening.
            pool(x,86,368,94,198,'#10161cd0');
            pool(x,199,486,58,50,'#0a1114c4');
            for(let i=0;i<118;i++){
              x.fillStyle=i%4?'#c4be9360':'#1f1d1e66';
              x.fillRect(166+r()*62,467+r()*6,r()*6,.5+r());
            }
          }
          for(let i=0;i<1750;i++){
            x.fillStyle=i%4?'#161d211a':'#d2c6ac41';x.fillRect(r()*w,r()*h,.5+r(),.5+r());
          }
        });
      }else if(id==='ward7-door'&&g.depth===.05&&g.height>1.98&&old){
        faced(m,'blue-planks-'+variant,256,512,(x,w,h)=>{
          const r=seed(678+variant*71);
          x.fillStyle='#426478';x.fillRect(0,0,w,h);
          x.globalAlpha=.38;x.drawImage(old.image,0,0,w,h);x.globalAlpha=1;
          for(let i=0;i<790;i++){
            x.fillStyle=i%3?'#071f321b':'#cde1de18';x.fillRect(r()*w,r()*h,.3+r(),r()*107);
          }
          for(let i=0;i<7;i++){
            const u=Math.round(w*i/7);
            x.fillStyle='#172533b0';x.fillRect(u,0,2,h);
            x.fillStyle='#aec4c362';x.fillRect(u+2,0,1,h);
          }
          for(const [u,v] of [[224,211],[206,141],[24,56],[24,256],[24,457]]){
            pool(x,u,v,46,42,'#14232aa3');
            for(let i=0;i<36;i++){
              x.fillStyle=i%2?'#dfbe8790':'#38282380';x.fillRect(u+r()*45-22,v+r()*26-13,r()*3+.5,r()*2+.5);
            }
          }
          for(let i=0;i<88;i++)pool(x,r()*w,518-r()*27,8+r()*33,r()*28+6,'#1018234b');
          for(let i=0;i<340;i++){
            x.fillStyle=i%2?'#b6a18173':'#192e3270';x.fillRect(r()*w,460+r()*50,1+8*r(),.5+r());
          }
        });
      }
    }
    function interior(root,p){
      const id=p.model.split(':').pop();
      const study=theme===11&&rm.title==='판사의 서재';
      const ward=theme===19&&rm.title==='병동 복도';
      const attic=theme===1&&rm.title==='별채 다락'&&id==='attic-skylight';
      const lodging=theme===4&&rm.title==='하숙 2층'&&id==='garasu-shoji'&&p.opts?.night;
      const cellar=theme===12&&rm.title==='지하 방'&&id==='notebook-981'&&p.id==='page';
      const landing=theme===18&&rm.title==='2층 복도'&&id==='yokan-stair';
      if(!study&&!ward&&!attic&&!lodging&&!cellar&&!landing)return;
      // Room 9 reuses the upright desk notebook. Here the authored
      // object is a single fallen leaf. Keep its origin, identifier and
      // pickup action, and leave the written desk notebook alone.
      if(cellar){
        const leaf=root.children.find(c=>Math.abs(c.rotation.x+.12)<.001);
        if(leaf){
          leaf.rotation.x=-Math.PI/2+.09;leaf.position.set(0,.004,.105);leaf.scale.z=.26;
        }
      }
      root.traverse(m=>{
        const g=m.geometry?.parameters,src=m.material;
        if(!m.isMesh||!g||!src?.color||m.userData.hull||m.userData.canopy||
           !m.visible||src.transparent||src.alphaMap||src.vertexColors||!m.geometry.attributes.uv)return;
        if(ward)wardFinish(m,p,g,id);
        if(cellar&&m.geometry.type==='PlaneGeometry'&&src.map){
          faced(m,'dropped-leaf',160,210,(x,w,h,r)=>{
            x.fillStyle='#baad96';x.fillRect(0,0,w,h);
            for(let i=0;i<18;i++)pool(x,w*r(),h,12+r()*28,r()*43,'#765d3a45');
            for(let v=21;v<185;v+=9){
              x.fillStyle='#595149ac';
              for(let u=14;u<w-16;u+=3+r()*6)x.fillRect(u,v+r()*1.8,3+r()*3,.9+r()*2);
            }
            x.fillStyle='#71594475';x.fillRect(0,102,w,2);
            x.fillStyle='#f4e4cb97';x.fillRect(0,104,w,1);
          });
        }
        if(attic&&g.depth===.02&&g.width>.54&&g.height>.7){
          faced(m,'loft-shutter',192,256,(x,w,h,r)=>{
            x.fillStyle='#925b39';x.fillRect(0,0,w,h);
            for(let i=0;i<620;i++){
              x.fillStyle=i%3?'#442c202d':'#eeb16d39';x.fillRect(r()*w,r()*h,.45+r(),r()*72);
            }
            for(let u=47;u<w;u+=48){
              x.fillStyle='#371f19';x.fillRect(u,0,2,h);
              x.fillStyle='#bf8256';x.fillRect(u+2,0,1,h);
            }
            for(const v of [58,211])pool(x,94,v,168,20,'#221317a6');
          });
        }
        if(landing&&g.width===2&&g.depth===.75&&g.height>1.5&&src.map){
          faced(m,'under-landing',256,208,(x,w,h,r)=>{
            x.fillStyle='#8f826c';x.fillRect(0,0,w,h);
            x.globalAlpha=.24;x.drawImage(src.map.image,0,0,w,h);x.globalAlpha=1;
            x.fillStyle='#4f3527';x.fillRect(0,89,w,h-89);
            for(let u=0;u<w;u+=32){
              x.fillStyle='#2c2018';x.fillRect(u,90,2,118);
              x.fillStyle='#a1775075';x.fillRect(u+2,90,1,118);
            }
            for(let i=0;i<720;i++){
              x.fillStyle=i%2?'#351f152a':'#ba936823';x.fillRect(r()*w,93+r()*111,.66,r()*36);
            }
            for(const [v,n,c] of [[0,7,'#3e281ba6'],[82,7,'#39261c'],[83,2,'#947050'],[191,17,'#291b15']]){
              x.fillStyle=c;x.fillRect(0,v,w,n);
            }
            pool(x,112,h,246,88,'#231719a8');
          });
        }
        if(lodging&&m.geometry.type==='PlaneGeometry'&&g.width<1&&g.height<.85){
          // Interior light falls away from the pendant into the paper.
          const near=Math.abs(p.at[0]-m.parent.position.x-1.82)<.92;
          faced(m,near?'lit-washi':'cool-washi',192,128,(x,w,h,r)=>{
            const dusk=x.createLinearGradient(0,0,0,h);
            dusk.addColorStop(0,near?'#6c6f74':'#454e62');dusk.addColorStop(.6,near?'#c7ae88':'#7a7672');dusk.addColorStop(1,'#786858');
            x.fillStyle=dusk;x.fillRect(0,0,w,h);
            for(let i=0;i<1280;i++){
              x.fillStyle=i%2?'#28212927':'#e5dfb430';x.fillRect(r()*w,r()*h,.6+r()*2,.7);
            }
            for(const v of [0,h])pool(x,w*.5,v,w,13,'#241c227a');
          });
        }
        if(study&&id==='kabe'&&g.depth===.06&&g.height>2&&src.map){
          faced(m,'suna'+g.width,320,512,(x,w,h,r)=>{
            x.drawImage(src.map.image,0,0,w,h);
            x.fillStyle='#83663d4c';x.fillRect(0,0,w,h);
            const fade=x.createLinearGradient(0,0,0,512);
            for(const [v,c] of [[0,'#23150a9e'],[.14,'#97723c18'],[.27,'#33200b59'],[.47,'#fee29018'],[1,'#42241ecb']])fade.addColorStop(v,c);
            x.fillStyle=fade;x.fillRect(0,0,w,h);
            for(let i=0;i<5600;i++){
              x.fillStyle=i%3?'#49321e2a':'#f1dfa755';x.fillRect(r()*w,r()*h,.7+r()*.9,.6+r()*2);
            }
            // Narrow dado and timber ring rail below the sand plaster.
            x.fillStyle='#46291f';x.fillRect(0,338,w,174);
            for(let u=0;u<w;u+=40){
              x.fillStyle='#210e0dd9';x.fillRect(u,338,3,174);
              x.fillStyle='#bc885552';x.fillRect(u+3,338,2,174);
            }
            for(const [v,c] of [[330,'#26130a'],[335,'#8d603a'],[339,'#261310'],[347,'#795233']]){
              x.fillStyle=c;x.fillRect(0,v,w,6);
            }
            for(let i=0;i<290;i++){
              x.fillStyle=i%4?'#9b6f4424':'#140b0a30';x.fillRect(w*r(),343+150*r(),1,r()*60);
            }
          });
        }
        if(study&&id==='shosai-tsukue'&&g.width===.25&&g.height===.005&&!src.map){
          faced(m,'blotting-paper',96,128,(x,w,h,r)=>{
            x.fillStyle='#c6bba3';x.fillRect(0,0,w,h);
            for(let i=0;i<260;i++){
              x.fillStyle=i%3?'#77523929':'#faf2cd52';x.fillRect(r()*w,r()*h,1,.5);
            }
          });
        }
        if(study&&id==='shosai-tsukue'&&g.height===.004){
          faced(m,'writing',384,192,(x,w,h,r)=>{
            x.fillStyle='#24473c';x.fillRect(0,0,w,h);
            for(let i=0;i<5900;i++){
              x.fillStyle=i%2?'#0d221348':'#fbecb02c';x.fillRect(r()*w,r()*h,1.7,.88);
            }
            for(const i of [5,10]){
              x.strokeStyle=i===5?'#cca56e':'#8b7145';x.lineWidth=1.8;x.strokeRect(i,i,w-2*i,h-2*i);
            }
          });
        }
        if(study&&id==='sakutaku'&&g.radiusTop===.3){
          faced(m,'walnut',256,256,(x,w,h,r)=>{
            x.fillStyle='#6b3921';x.fillRect(0,0,w,h);
            for(let i=0;i<490;i++){
              const u=w*r();x.beginPath();x.moveTo(u,0);x.bezierCurveTo(u+6,72,u-7,176,u+3,h);
              x.strokeStyle=i%3?'#ffd99b26':'#250f186d';x.lineWidth=.3+r();x.stroke();
            }
            for(const radius of [106,110,117]){
              x.beginPath();x.arc(128,128,radius,0,TAU);x.lineWidth=radius===110?3:2;
              x.strokeStyle=radius===110?'#cc994f':'#2b1011';x.stroke();
            }
          });
        }
      });
    }
    // Optical finishes. Work on room-local copies of known surfaces only.
    // Materials bearing text, portraits, state overlays or puzzle marks are
    // not repainted. The original meshes, pick masks and bounds stay intact.
    const roomNo=G.Play?.cur?.n;
    function tone(m,name,hex,edit){
      const old=m.material,key='local/'+name+'/'+old.id;
      if(!stock.has(key)){
        const next=old.clone();
        next.userData.studio=true;
        if(hex!=null)next.color.setHex(hex);
        edit?.(next);
        stock.set(key,next);
      }
      m.material=stock.get(key);
    }
    function surface(m,name,w,h,draw){
      const key='view/'+name;
      if(!stock.has(key)){
        const x=paint(w,h);
        draw(x,w,h,seed(identity+name.length*37));
        const tex=map(x);
        sheets.set(key,tex);
        stock.set(key,new T.MeshBasicMaterial({map:tex,side:m.material.side,userData:{studio:true}}));
      }
      m.material=stock.get(key);
    }
    function silver(x,w,h,r){
      // Aged mercury mirror, with a soft wash of opposite curtain colour.
      const g=x.createLinearGradient(0,0,w,h*.52);
      for(const [u,c] of [[0,'#38444b'],[.21,'#6a717b'],[.36,'#99a4ac'],[.4,'#c1c9c6'],[.46,'#a5b0bd'],
        [.58,'#84919e'],[.62,'#87929f'],[.64,'#a2acb8'],[.85,'#615360'],[1,'#453643']])g.addColorStop(u,c);
      x.fillStyle=g;x.fillRect(0,0,w,h);
      pool(x,.36*w,.63*h,w*.45,h*.39,'#edb38366');
      pool(x,.63*w,h,w*.84,h*.28,'#2a1622ac');
      x.strokeStyle='#ffe8bfb3';x.lineWidth=1;x.strokeRect(3,3,w-6,h-6);
      x.strokeStyle='#20172297';x.lineWidth=3;x.strokeRect(0,0,w,h);
      for(let i=0;i<290;i++){
        x.fillStyle=i%3?'#16222473':'#dbe1d535';
        x.fillRect((i%2?w:0)+(i%2?-1:1)*r()**4*12,r()*h,1+r(),1+r()*2);
      }
    }
    function alleyWall(x,w,h,r){
      // Concrete cast in shallow lifts. Rain streaks start under the coping,
      // damp accumulates along the paving. Avoid bright, repeated seams.
      x.fillStyle='#8a8983';x.fillRect(0,0,w,h);
      for(let i=0;i<54;i++)pool(x,r()*w,r()*h,11+r()*62,24+r()*65,i%2?'#bdb6a432':'#36363e27');
      for(let y=0;y<h;y+=h/7){
        x.fillStyle='#33262255';x.fillRect(0,y,w,1.2);
        x.fillStyle='#f1e6c73d';x.fillRect(0,y+1.2,w,1);
        for(let a=w/8;a<w;a+=w/4){
          pool(x,a,y+9,2,2,'#2a2824aa');
          pool(x,a,y+17,1.5,9,'#5846345c');
        }
      }
      for(let i=0;i<4200;i++){
        x.fillStyle=i%3?'#fffded29':'#3a3c376b';
        x.fillRect(r()*w,r()*h,.3+r(),.45+r());
      }
      for(let i=0;i<160;i++){
        const a=r()*w;
        pool(x,a,0,.7+r()*4,12+r()*130,'#3438395c');
        pool(x,a,h,2+r()*10,6+r()*32,i%3?'#4e502b74':'#43352e4d');
      }
      const g=x.createLinearGradient(0,0,0,h);
      for(const [v,c] of [[0,'#231c21b9'],[.14,'#28222700'],[.7,'#463c3200'],[1,'#1c2925cb']])g.addColorStop(v,c);
      x.fillStyle=g;x.fillRect(0,0,w,h);
    }
    function stairShade(x,w,h,r){
      // Rear backing of the ivy stair. The real curtain moves independently.
      x.fillStyle='#131618';x.fillRect(0,0,w,h);
      pool(x,w*.3,h,90,207,'#504c41e0');
      for(let i=0;i<5;i++){
        const y=h-i*11;
        x.fillStyle='#100f0e88';x.fillRect(0,y-9,w,10);
        x.fillStyle='#b5aa8752';x.fillRect(0,y-10,w,1);
      }
      for(let j=0;j<2;j++){
        for(let i=0;i<11;i++){
          x.fillStyle=i%2?'#3e3932':'#363633';
          x.fillRect(j?w-9:0,24*i,9,23);
        }
      }
      for(let i=0;i<160;i++){
        const a=r()*w,b=r()**2*(188*Math.pow(Math.abs(a/w-.5)*2,4)+40);
        x.fillStyle=['#3c492d','#26331e','#566043'][i%3];
        x.beginPath();x.ellipse(a,b,2+r()*3,4+r()*4,r()-.5,0,TAU);x.fill();
      }
    }
    function shoji(x,w,h,r){
      const g=x.createLinearGradient(0,0,0,h);
      for(const [u,c] of [[0,'#bdb397'],[.25,'#eee1bf'],[.69,'#ded4bc'],[1,'#97958b']])g.addColorStop(u,c);
      x.fillStyle=g;x.fillRect(0,0,w,h);
      for(let j=0;j<36;j++)pool(x,w*r()*.46,h*r()*.55,6+r()*13,3+r()*7,'#2438242e',r()*3);
      for(let j=0;j<900;j++){
        x.strokeStyle=j%3?'#8f795322':'#fff9e35a';
        const a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+r()*10,b+r()*3);x.stroke();
      }
    }
    function bark(x,w,h,r){
      x.fillStyle='#685643';x.fillRect(0,0,w,h);
      for(let i=0;i<360;i++){
        const a=r()*w,b=r()*h;
        x.lineWidth=.5+2*r();x.strokeStyle=i%3?'#2b25217d':'#bb9b7460';
        x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a-6+r()*13,b+14,a+r()*4-2,b+6+r()*48);x.stroke();
      }
      for(let i=0;i<22;i++)pool(x,w*r(),h*(.2+r()*.8),8+r()*21,7+r()*19,'#39462b88');
    }
    function garden(x,w,h,r){
      x.fillStyle='#1d312e';x.fillRect(0,0,w,h);
      for(let i=0;i<540;i++){
        const a=r()*w,b=r()*h;
        x.fillStyle=['#4c663d','#345639','#718045','#293b2b','#596c43'][i%5];
        x.beginPath();x.ellipse(a,b,1+r()*3,1+r(),r()*PI,0,TAU);x.fill();
      }
      const g=x.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#cabe7573');g.addColorStop(.32,'#49583300');g.addColorStop(1,'#102222c6');
      x.fillStyle=g;x.fillRect(0,0,w,h);
    }
    // The six windows on each side sample one continuous vista, with
    // the direction reversed on the return wall. Keep it in the portal.
    function country(m,p){
      const side=p.rot>0?1:-1,slot=Math.round((p.at[1]-.9)/1.7);
      const key='nozomi/'+side;
      if(!sheets.has(key)){
        const w=1024,h=160,x=paint(w,h),r=seed(183+side);
        const grad=x.createLinearGradient(0,0,0,h);
        for(const [v,c] of [[0,'#809ead'],[.48,'#e7d9bb'],[1,'#657046']])grad.addColorStop(v,c);
        x.fillStyle=grad;x.fillRect(0,0,w,h);
        for(let i=0;i<30;i++)pool(x,r()*w,r()*52,r()*150,2+r()*8,'#f7f4df73');
        for(let j=0;j<3;j++){
          x.fillStyle=['#8f9f9e','#697f7c','#415e54'][j];
          for(let a=0;a<w;a++){
            const b=57+j*17+13*Math.sin(a*.017+side+j)+6*Math.cos(a*.048-j)+r()*4;
            x.fillRect(a,b,1,h-b);
            if(j===2&&r()<.22){
              const n=3+r()*11;
              x.beginPath();x.moveTo(a-n*.32,b+4);x.lineTo(a,b-n);x.lineTo(a+n*.32,b+4);x.fill();
            }
          }
        }
        for(let i=0;i<106;i++){
          const a=r()*w,y=112+r()*45;
          x.fillStyle=['#96a57a','#899263','#ad9a5b','#68764f'][i%4];x.fillRect(a-66,y,90+r()*190,8);
        }
        for(let i=0;i<220;i++){
          x.fillStyle=i%3?'#323d318c':'#eee4ad89';x.fillRect(r()*w,118+r()*42,6+r()*60,.8);
        }
        sheets.set(key,map(x));
      }
      const id=key+'/'+slot;
      if(!stock.has(id)){
        const tx=sheets.get(key).clone();
        tx.repeat.x=.078;tx.offset.x=((side>0?5-slot:slot)+.5)/6-.039;
        tx.needsUpdate=true;sheets.set(id,tx);
        stock.set(id,new T.MeshBasicMaterial({map:tx,side:m.material.side,userData:{studio:true}}));
      }
      m.material=stock.get(id);
    }
    function riverside(x,w,h,r){
      const g=x.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#667e98');g.addColorStop(.6,'#f3cea6');g.addColorStop(1,'#738492');
      x.fillStyle=g;x.fillRect(0,0,w,h);
      for(let j=0;j<2;j++){
        x.fillStyle=j?'#596569':'#969398';
        for(let i=0;i<w;i++)x.fillRect(i,186+30*j+16*Math.cos(i*.019+j)+r()*6,1,84);
      }
      x.fillStyle='#798b97';x.fillRect(0,240,w,h);
      for(let i=0;i<110;i++){
        x.fillStyle=i%2?'#ffe4b374':'#404d6456';x.fillRect(w*r(),240+(h-240)*r(),8+r()*64,1.6);
      }
      // Willow bough described at the open casement over the Han.
      for(let i=0;i<21;i++){
        const a=r()**1.9*w,b=(1-a/w)*h*(.19+r()*.67);
        x.strokeStyle='#374a40';x.beginPath();x.moveTo(a,0);x.quadraticCurveTo(a-7,b*.72,a+5,b);x.stroke();
        for(let y=2;y<b;y+=4){
          x.fillStyle=y%3?'#485e47':'#233334';
          x.beginPath();x.ellipse(a-1+3*Math.cos(y/11),y,1.7,6+r()*5,r()-.5,0,TAU);x.fill();
        }
      }
    }
    // These four small sash pulls are part of a merged wooden frame. Reuse
    // the geometry and its one draw call, adding colour only at the pulls.
    function sashPulls(m,open){
      const g=m.geometry,pos=g.attributes.position,col=new Float32Array(pos.count*3);
      const y=.78+.75*.5-.12+(open ? .3 : 0);
      const brass=new T.Color(0xc7955b),edge=new T.Color(0x725139);
      for(let i=0;i<pos.count;i++){
        const u=pos.getX(i),v=pos.getY(i);
        const handle=Math.abs(Math.abs(u)-1.455/4)<.036&&Math.abs(v-y)<.013;
        (handle?(v>y?brass:edge):m.material.color).toArray(col,3*i);
      }
      g.setAttribute('color',new T.BufferAttribute(col,3));
      tone(m,'pulls',0xffffff,t=>{t.vertexColors=true});
    }
    function localColour(root,p,opts){
      const id=p.model;
      if(!coloured[theme]?.includes(id))return;
      const variant=(Math.round(10*p.at[0]+37*p.at[1])%3+3)%3;
      root.traverse(m=>{
        const src=m.material;
        if(!m.isMesh||!src?.color||m.userData.hull||!m.visible||m.isSkinnedMesh||src.transparent||src.alphaMap)return;
        const g=m.geometry.parameters||{},plane=m.geometry.type==='PlaneGeometry',rgb=src.color.getHex();
        // Reduce diffuse albedo on light-facing sheets, not their printed
        // textures. The paper fibres, numbers and watch markings stay intact.
        if(theme===2&&roomNo===2&&id==='parlor-center-table'&&rgb===0xe7e2d7){
          tone(m,'inquest',0xa5a3a0);
        }else if(theme===8&&roomNo===0&&id==='barrack-kabe'&&plane&&src.map&&g.width===.5&&g.height===.75){
          tone(m,'broadside',0xb5bdc6);
        }else if(plane&&src.map&&src.isMeshToonMaterial&&theme===11&&roomNo===8&&
           ['tango-card','rensou-hyou','myakuhaku-kiroku'].includes(id)){
          tone(m,'blotter',0xa3b0bd);
        }else if(plane&&src.map&&theme===16&&roomNo===1&&id==='hakubaiken-table'&&g.width===.88){
          tone(m,'veins',0x99a6ae);
        }else if(plane&&src.map&&src.isMeshToonMaterial&&
          (theme===4&&roomNo===4&&id==='fusuma-2'||theme===16&&roomNo===4&&id==='fusuma-4')){
          tone(m,'mulberry',0xbcbab5);
        }else if(plane&&src.map&&theme===16&&roomNo===4&&id==='tatami-6jo'){
          tone(m,'rush',0xd5d2cb);
        }else if(id==='tower-wall'&&m.geometry.type==='CylinderGeometry'&&src.map){
          tone(m,'lime',0xaeb8bf);
        }else if(plane&&src.map&&src.isMeshToonMaterial&&!src.transparent&&rgb===0xffffff&&
          ['entry-log','nurse-log','threat-letter','loot-list-113','daubrecq-letter','therese-note','shukumei-paper','masaki-postcard'].includes(id)){
          // Avoid clipping the highlights on white stationery. Keep ink,
          // stamps and the authored print texture visible in dim light.
          tone(m,'rag paper',theme===7||theme===18?0xd7d4ca:0xe8e3d7);
        }else if(theme===12&&roomNo===0&&id==='enghien-dining-table'&&!src.map&&(rgb===0xece6d6||rgb===0xf2efe6)){
          tone(m,'linen under gaslight',0xbcb29a);
        }else if(theme===13&&roomNo===1&&id==='chapel-plinth'&&src.map?.image?.width===768){
          tone(m,'sandstone',0xb9c5cf);
        }else if(theme===13&&roomNo===1&&rgb===0xaf877b&&(id==='chapel-great-door'||id==='zodiac-rose-window')){
          // The rose arch was classified as red timber. Use stone grain on
          // the frame alone, leaving the twelve coloured panes untouched.
          tone(m,'rose stone',0x937f7a,t=>{
            t.map=paintSurface('stone');
            t.specular?.setHex(0x09090a);
          });
        }else if(theme===13&&roomNo===3&&id==='jonah-rug-floor'&&
          src.map?.image?.width===300&&src.map.image.height===200){
          // Linen only. The wheel mosaic and the two footprint masks use
          // distinct maps and must keep their original contrast.
          tone(m,'tapestry',0xc4c3be);
        }else if(theme===13&&roomNo===3&&id==='velvet-curtain'&&rgb===0x151214){
          const front=m.position.z>.09;
          tone(m,front?'fold face':'fold return',front?0x302837:0x221f27);
        }else if(theme===13&&roomNo===3&&id==='cabinet-memo-set'&&
          (rgb===0xe8e0c8||(plane&&src.map&&rgb===0xffffff))){
          tone(m,'memo pad',0xb8b6ab);
        }else if(theme===14&&roomNo===11&&['golmok-yakdo','iseonbae-myeongham','jeonbo'].includes(id)&&
          (rgb===0xe8e0cc||rgb===0xf4f1e8||rgb===0xefe6d0||(plane&&src.map&&rgb===0xffffff))){
          tone(m,'blotting paper',0xc3c1b8);
        }else if(theme===19&&roomNo===8&&id==='marble-autopsy-table'&&m.geometry.type==='CylinderGeometry'&&src.map){
          tone(m,'honed marble',0x848f94);
        }else if(theme===19&&roomNo===8&&['autopsy-door','yoroido-window','glassware-shelf','covered-coffin'].includes(id)&&
          (src.map&&rgb===0xffffff||rgb===0xd8d6cc||rgb===0xe2e0d6||rgb===0xd2d0c6)){
          tone(m,'ward enamel',id==='covered-coffin'?0xadaca6:0xb2bcb9);
        }else if(id==='clay-basket'&&m.geometry.type==='LatheGeometry'&&src.map){
          tone(m,'osier',0x9e8975);
        }else if(id==='shoji-2'&&plane&&src.isMeshBasicMaterial&&!src.map&&opts?.lit){
          surface(m,'paper',144,256,shoji);
        }else if(id==='sammyeongyeong'&&plane&&rgb===0xaebcc2){
          const wing=g.width<.4,flip=wing&&m.position.x<0;
          surface(m,wing?(flip?'silver-west':'silver-east'):'silver',192,320,(x,w,h,r)=>{
            if(flip){x.translate(w,0);x.scale(-1,1)}
            silver(x,w,h,r);
            if(wing){x.fillStyle='#251c3455';x.fillRect(0,0,w,h)}
          });
        }else if(id==='sammyeongyeong'&&!plane){
          // Powder, bottles and velvet sit in the vanity's strongest light.
          if(rgb===0xcaa6a6)tone(m,'velvet',0x8b4a58);
          else if(rgb===0xd9b8c8)tone(m,'rose glass',0x9c647a);
          else if(rgb===0xb8d0c8)tone(m,'sage glass',0x537f76);
          else if(rgb===0xe8d8c4)tone(m,'compact',0xaa916e);
          else if(rgb===0xf2e8ec||g.radiusTop===.035)tone(m,'cream',0xb2a8a0);
        }else if(id==='gaekcha-chang'&&plane&&src.isMeshBasicMaterial&&opts?.view==='country'&&roomNo===17){
          country(m,p);
        }else if(id==='yang-deulchang'&&plane&&src.isMeshBasicMaterial&&roomNo===16&&opts?.view==='dawn'){
          surface(m,'river',320,384,riverside);
        }else if(id==='golmok-dam'&&plane&&src.map&&g.width===3&&g.height>3&&m.position.z<.16){
          faced(m,'concrete',320,384,alleyWall,0xb5bfcb);
          m.userData.imprint=true;
        }else if(id==='eunhaeng-namu'&&rgb===0x5a4c40){
          faced(m,'ginkgo',128,256,bark,0xc3c0b9);
        }else if((id==='laurel-bush'||id==='niwa-matsu')&&m.geometry.type==='IcosahedronGeometry'){
          faced(m,'laurel',128,128,garden);
        }else if(id==='shrub'&&rgb===0x2e4a30){
          tone(m,'brush'+variant,[0x546139,0x344e37,0x375744][variant]);
        }else if(id==='pine-tree'&&src.map&&m.geometry.type==='BufferGeometry'&&rgb===0xffffff){
          tone(m,'pine'+variant,[0xddd9bc,0xbdd2ce,0xfff4cb][variant]);
        }else if(id==='servant-window-balcony'){
          if(plane&&src.map&&g.width===.9)surface(m,'garden',192,384,(x,w,h,r)=>windowView(x,w,h,r,false,true));
          if(g.width===.45&&g.height===2&&g.depth===.01&&rgb===0xffffff){
            tone(m,'balcony glass',0xa8bbcd,t=>{t.transparent=true;t.opacity=.16;t.depthWrite=false});
            m.userData.imprint=true;
          }
          if(rgb===0xe8e2d4)tone(m,'balcony sash',0x938977);
          if(rgb===0xece6d6)tone(m,'balcony drape',0xb9af9b);
        }else if(id==='ivy-stair'&&g.width===.9&&g.height===1.75&&rgb===0x0a0908){
          surface(m,'ivy stair shade',128,256,stairShade);
        }else if(id==='lucarne-tunnel'&&g.depth===3.4&&src.map){
          tone(m,'damp limestone',0xa7b1b8);
        }else if((id==='catafalque'||id==='sanetsu-bier')&&m.geometry.type==='BoxGeometry'&&(rgb===0xe6e0d2||src.map)){
          tone(m,'stonework',0xa2a5a7);
        }else if(id==='screened-nook'&&src.map&&rgb===0xffffff&&m.geometry.type==='BoxGeometry'){
          tone(m,'screen',0xe4d1b8);
        }else if(id==='coach-bay'&&m.geometry.type==='BufferGeometry'&&src.userData.surface==='oak'&&rgb===0x4a3322){
          sashPulls(m,opts?.open);
        }else if((id==='d50-loco'||id==='d50-tender')&&src.userData.surface==='iron'){
          tone(m,'blue steel',null,t=>{
            t.color.lerp(new T.Color(0x61707d),.23);
            t.specular.setHex(0x232831);
          });
        }else if(id==='staff-timetable'&&plane&&src.map&&g.width===.1){
          // Only the existing lettering texture. The bracket stays in shadow.
          tone(m,'timetable',null,t=>{t.emissiveMap=t.map;t.emissive.setHex(0x191612)});
        }else if((roomNo===4||roomNo===6)&&(id==='shinbun-shinshi'||id==='shinbun-yohaku')&&plane&&src.map){
          // Matte newsprint in the strip of direct sunlight. Keep the page,
          // the margin and the original ink on the same face and UVs.
          tone(m,'newsprint',roomNo===4?0xc8c7c2:0xd1cecb);
        }else if(id==='keisan-dai'&&rgb===0xe8e2d2&&g.width===1.18){
          tone(m,'desk pad',0x9b8f79);
        }else if(id==='keisan-dai'&&rgb===0xece6d2&&g.width===.2){
          tone(m,'time sheets',0x938d77);
        }else if(id==='time-card'&&roomNo===1&&(plane||rgb===0xece6d2)){
          tone(m,'time card',0x9b988c);
        }else if((id==='keisan-dai'||id==='kyuryo-bukuro')&&plane&&src.map&&g.width===.11){
          tone(m,'wage envelopes',0xb8a888);
        }else if(id==='nikai-mado'&&plane&&src.isMeshBasicMaterial&&src.map&&!opts?.night){
          surface(m,'street',384,256,(x,w,h,r)=>windowView(x,w,h,r,true,false));
        }else if(id==='iron-bed'&&src.isMeshLambertMaterial&&src.userData.fieldwork&&rgb===0xcbd6df){
          // This material is created per quilt. Keep its own disposal path.
          if(roomNo===10)src.color.setHex(0x9facbf);
          else if(roomNo===1)src.color.setHex(0xcccabe);
        }
      });
    }
    const coloured={
      2:['parlor-center-table'],8:['barrack-kabe'],
      3:['clay-basket','entry-log','nurse-log'],4:['shoji-2','fusuma-2'],7:['threat-letter'],10:['tower-wall'],
      11:['niwa-matsu','tango-card','rensou-hyou','myakuhaku-kiroku'],
      16:['hakubaiken-table','fusuma-4','tatami-6jo'],
      12:['servant-window-balcony','laurel-bush','lucarne-tunnel','ivy-stair','loot-list-113','daubrecq-letter','enghien-dining-table'],
      13:['screened-nook','catafalque','sanetsu-bier','therese-note','cabinet-memo-set','chapel-plinth','chapel-great-door','zodiac-rose-window','jonah-rug-floor','velvet-curtain'],
      14:['sammyeongyeong','gaekcha-chang','yang-deulchang','golmok-dam','eunhaeng-namu','golmok-yakdo','iseonbae-myeongham','jeonbo'],
      15:['coach-bay','d50-loco','d50-tender','staff-timetable','shrub','pine-tree'],
      17:['keisan-dai','kyuryo-bukuro','time-card','nikai-mado','shinbun-shinshi','shinbun-yohaku'],
      18:['shukumei-paper'],
      19:['iron-bed','masaki-postcard','marble-autopsy-table','autopsy-door','yoroido-window','glassware-shelf','covered-coffin']
    };
    // A transparent pane is rendered into the depth map as a solid panel.
    // Exclude only undecorated glass from the caster pass. Mullions, lamp
    // housings and the impact drawing on the lighthouse lens stay in place.
    const glass={
      3:/^(lookout-booth|wolf-lamp|lamp-rack|lamp-121|wall-clock|orsat|medicine-cabinet|pump-panel)$/,
      7:/^parlor-window$/,
      12:/^(cave-a-liqueur|wine-carafe-glass|champagne-lunch)$/,
      13:/^(wine-jar-cabinet|lemonade-glass|doll-clock|long-pendulum-clock|clock-vitrine|litharge-jar|grand-chandelier)$/,
      14:/^nampo-deung$/,
      18:/^(yokan-window|oil-lamp|flask|kitchen-window|sugar-jar|medicine-shelf|dining-door|hanare-window|water-glass)$/,
      19:/^(prof-window|specimen-showcase|electric-wall-clock|yoroido-window|nickel-sterilizer|ether-bottle|glassware-shelf|medicine-cabinet|pillar-clock-cage)$/,
      5:/window$|^cut-glass-decanter$|^teeth-glass-bowl$|^instrument-cabinet$/,
      6:/^(paraffin-lamp|medicine-shelf|sulfonal-phial)$/,
      9:/^ada-(sash-window|french-doors)$|^citrocarbonate-set$/,
      10:/^(lab-window|lantern-room|lamp-apparatus)$/,
      15:/^(coach-bay|glass-showcase|greenhouse-bay|staff-timetable|station-clock)$/,
      17:/^(hashira-dokei|teigaku-dentou)$/
    }[theme];
    const clearPanes=glass?new WeakMap():null;
    function clarity(root,p){
      const name=p.model.split(':').pop();
      const bed=theme===15&&(name==='track-curve'||name==='track-straight');
      const paintwork=theme===5&&roomNo===8&&(name==='connecting-door'||name==='built-in-wardrobe');
      if(!bed&&!paintwork&&!glass.test(name))return;
      const panes=[];
      root.traverse(m=>{
        if(!m.isMesh||m.userData.hull||m.userData.ink)return;
        const src=m.material;
        if(paintwork){
          if(src?.isMeshToonMaterial&&!src.map&&src.color.getHex()===0xe9e4d6)
            tone(m,'eggshell',name==='connecting-door'?0xb4aa93:0xbdb5a1);
          return;
        }
        if(!bed){
          if(src?.transparent&&src.opacity<.55&&!src.alphaTest&&!src.map&&!src.alphaMap)panes.push(m);
          return;
        }
        // Only the repeated ballast sheet, never the sleepers or frost.
        // The bed is continuous. Its 5 m construction seams were outlined
        // in black in the middle of the stones, even between abutting beds.
        const sheet=src?.map;
        if(sheet?.wrapS!==T.RepeatWrapping||sheet.image?.width!==256||sheet.image.height!==256)return;
        if(m.geometry.type==='ExtrudeGeometry')for(const edge of m.children)
          if(edge.isLineSegments&&edge.userData.ink)edge.visible=false;
        tone(m,'track-bed',null,mt=>{
          const key='stone/'+sheet.id;
          if(!sheets.has(key)){
            const x=paint(256,256);
            x.drawImage(sheet.image,0,0);
            x.fillStyle='rgba(91,85,79,.26)';x.fillRect(0,0,256,256);
            const tex=map(x);
            tex.wrapS=sheet.wrapS;tex.wrapT=sheet.wrapT;
            tex.repeat.copy(sheet.repeat);tex.minFilter=T.LinearMipmapLinearFilter;
            sheets.set(key,tex);
          }
          mt.map=sheets.get(key);
        });
      });
      if(panes.length)clearPanes.set(root,panes);
    }
    function apply(root,p,opts=p.opts){
      // Each one-metre slab already has a six-by-six joint pattern.
      // The additional contour made every sixth joint a thick black stripe.
      // Leave the slab, its footprint, wetness and evidence decals in place.
      if(theme===1 && p.model==='tomette-floor'){
        root.traverse(m=>{
          if(!m.userData.hull&&!m.userData.ink)return;
          const box=m.parent?.geometry?.parameters;
          if(box?.width===1&&box.depth===1&&box.height===.025)m.visible=false;
        });
      }
      applyBase(root,p,opts);
      special(root,p.model.split(':').pop());
      interior(root,p);
      craftFinish(root,p);
      localColour(root,p,opts);
      if(glass)clarity(root,p);
    }
    function applyBase(root,p,opts){
      const id=p.model.split(':').pop();
      // In Akechi's lodging the two lowest banks on the east wall met
      // through his legs. Recess the facing stacks, keeping the outer
      // extent on their immediate neighbours. The searchable bank is north.
      if(theme===16&&rm.title==='아케치의 하숙'&&id==='hon-dote'&&p.deco&&p.rot===-90){
        const end=p.at[1]<1 ? 1 : -1,parts=root.children;
        const shelves=parts.filter(o=>o.geometry?.type==='BoxGeometry'&&o.geometry.parameters.width>.4);
        const depth=o=>o.geometry.parameters.depth;
        function trim(o,d){
          const facing=parts[parts.indexOf(o)+1];
          if(facing?.geometry?.type!=='PlaneGeometry')return;
          o.scale.z=d/depth(o);o.position.z=d/2;facing.position.z=d+.002;
        }
        for(const shelf of shelves){
          if(end*shelf.position.x<.25 || depth(shelf)<=.39)continue;
          const next=shelves.find(o=>Math.abs(o.position.x)<.15&&Math.abs(o.position.y-shelf.position.y)<.05);
          if(next&&depth(next)<depth(shelf))trim(next,depth(shelf));
          trim(shelf,.39-Math.min(.085,shelf.position.y*.045));
        }
        for(const o of parts)if(o.geometry?.parameters?.width===.17 && end*o.position.x>.1 && o.position.z>.23)o.position.z=.21;
      }
      // Daylight in the judge's study. A white, opaque glass shade
      // covered the seated guest's face in the overhead view. Keep its
      // fitting, silhouette, bounds and the second lamp's evening state.
      if(theme===11&&rm.title==='판사의 서재'&&id==='denki-kasa'&&p.deco&&p.at?.[0]===1.82&&!opts?.lit){
        root.traverse(m=>{
          if(!m.isMesh || m.material?.color?.getHex()!==0xe9e6dc)return;
          m.traverse(part=>{
            if(!part.material || Array.isArray(part.material))return;
            const key='frosted/'+part.material.id;
            if(!stock.has(key)){
              const glass=part.material.clone();
              glass.transparent=true;glass.depthWrite=false;glass.opacity=part===m ? .17 : .32;
              glass.userData.studio=true;stock.set(key,glass);
            }
            part.material=stock.get(key);
          });
        });
      }
      finishDetails(theme,id,root,{opts},stock,sheets);
      if(theme===5&&(id==='hotel-veranda-bay'||id==='veranda-breakfast-set')){
        veranda(root,p);return;
      }
      if(theme===5&&['road-hedge','small-white-gate','rhododendron-bank'].includes(id)||theme===11&&id==='ikegaki'){
        hedgeSurface(root,p,id==='road-hedge'||id==='small-white-gate');return;
      }
      if(theme===5&&id==='eighth-green'){greenSurface(root);return}
      const joinery=/(desk|draw|bench|chair|table|door|shelf|case|cabinet|chest|cupboard|wardrobe|frame|stair|window|crate|rail|clock|fence|trunk|gate|stove|sofa|piano|organ|stand|pillar|post|altar|curtain|counter|ladder|dresser|ward|lattice|plank|platform|book|screen|shutter|tansu|lounge|radio-set|band-dan|pipe|column|cart|beam|bed|rack|hatch|mantel|stool|mirror|bunk|locker|boat|panel|sconce|machine|pump|fountain|stone|statue|timber|brick|balcony|bamboo|shrine|fireplace)/.test(id);
      const fittings=/(oshii?re|zabuton|futon|buton|shoji|fusuma|tokonoma|hibachi|fuzukue|tsukue|zakue|chabudai|honbako|hondana|hashira|engawa|mado|iriguchi|saobuchi|dokei|shinkabe|denchu|dansu|byobu|dana|tana|koushido|yotaku|butsudan|tokowaki|genkan|kaidan|yaneura|ishigaki|ishidoro|yatai|omote|kinko|(-|^)isu|(-|^)doa|(-|^)dai)/.test(id);
      const joseon=/(teibeul|chaeksang|uija|jang$|jang-|ot-jang|deulchang|panmun|chimdae|meorimat-tak|jwasang|bulsang|seokgo-sang|golmok-dam|ondol-bang|cheungcheungdae|sulsang|yang-gwan|anbang|choga|ssarimun|namdaemun|jeoncha|nanggan|sigye|gwedo)/.test(id);
      const structures=/(tenjo-ura|koya-bari|tsurigi-ne|terrace-front|pavement|street-lamp|diving-tower|cream-stall|onigawara|dobei-wall|well-grove|old-well|gallery-deck|lantern-room|lucarne-tunnel|coach-bay|box-seat|pigsty|pig-trough|hon-dote|hon-yama)/.test(id);
      const machine=/rail|radio|stove|pump|machine|sconce|clock|iron|pipe|gate|beam|locker|hatch|winch|lamp-apparatus|elevator-soe|jeondeung|deungjan|street-lamp|tamjodeung|gwedo|nanggan|kinko/.test(id);
      const stone=/stone|plinth|fountain|statue|pillar|column|brick|ishigaki|ishidoro|rock|boulder|well-bottom|old-well|lighthouse-tower|bubuam|bawi|byeorang|cave-|pavement|seokgo-sang|golmok-dam/.test(id);
      const engine=theme===15&&/^d50-(loco|tender|backhead)$/.test(id);
      const carpentry=/^(seat-row|papered-wall|bench|drafting-table|katsuji-uma|kumihan-dai|kansou-dana|seihin-tana|futo-insatsuki|stack-shelf|ura-nagaya|itabei|dobu-ita|kabe|shoka|saobuchi-tenjo|yaneura-bay|sash-window)$/.test(id);
      if(p.finish||!(carpentry||engine||joinery||fittings||joseon||structures||machine||stone))return;
      const soft=/chair|sofa|bed|curtain|lounge|band-dan|zabuton|buton|futon|(-|^)isu|uija|chimdae/.test(id);
      root.traverse(m=>{
        const src=m.material,g=m.geometry;
        if(!m.isMesh||m.isSkinnedMesh||m.userData.hull||m.userData.canopy||m.userData.npcShared||!src?.isMeshToonMaterial||src.map||src.transparent||src.alphaMap||src.opacity<1||src.visible===false||src.emissive?.getHex()||src.vertexColors||src.side!==T.FrontSide||!g?.attributes?.uv)return;
        if(!g.boundingBox)g.computeBoundingBox();
        g.boundingBox.getSize(size);
        const long=Math.max(size.x,size.y,size.z);
        if(id==='library-door' && theme===2 && src.color.getHex()===0x17130f && size.z<.005){
          reversePanels(m);return;
        }
        if(long<.12||Math.min(size.x,size.y,size.z)<.009)return;
        const {r,g:green,b}=src.color,hi=Math.max(r,green,b),lo=Math.min(r,green,b);
        const wood=r>green*1.1&&green>b*1.06,painted=green>r&&green>b;
        let kind;
        const blanket=id==='guest-bed'&&src.color.getHex()===0x7a6e5e;
        if(theme===3&&id.startsWith('rail-')&&src.color.getHex()===0x463728)kind='oak';
        else if(theme===14&&id==='golmok-dam'&&size.y>.5&&size.x>1)kind='stone';
        else if(carpentry&&wood&&r>.08&&r<.87)kind=size.y>size.x*1.28?'upright':'oak';
        else if(soft&&(blanket||(r>green*1.65&&b>green*.67)||green>r*1.28||b>r*1.24||lo>.62||/buton|futon/.test(id)))kind='cloth';
        else if(wood&&r>.52&&green>.27&&r<green*1.39&&green>b*1.56&&long<.45)kind='brass';
        else if(stone&&hi-lo<.24)kind='stone';
        else if((machine||engine)&&hi-lo<.095&&hi<.56)kind='iron';
        else if((wood||painted)&&lo>.038&&hi<.86)kind=size.y>size.x*1.28?'upright':'oak';
        else return;
        const chair=id==='seat-row'&&src.color.getHex()===0x9a7350;
        const key=kind+'-'+src.color.getHex()+(chair?'-beech':'');
        if(!stock.has(key)){
          const metal=kind==='brass'||kind==='iron',matte=kind==='cloth'||kind==='stone';
          const tex=paintSurface(kind);
          const color=src.color.clone();
          const neutral=(.28*r+.60*green+.12*b);
          const grey=new T.Color(neutral,neutral,neutral);
          color.lerp(grey,metal?.05:painted?.085:cool?.19:.13);
          color.lerp(dye,.047);
          // Cold, oil-burnished plate. Lift only near-black locomotive
          // sheetwork. Leave labels, decals, glass and brass untouched.
          if(engine && kind==='iron' && hi<.20)color.lerp(new T.Color(0x565f6c),.41);
          if(chair)color.lerp(new T.Color(0x683c2b),.74);
          const plate=engine&&kind==='iron';
          const mtl=new T.MeshPhongMaterial({color,map:tex,specular:plate?0x17191e:metal?0x605442:matte?0x060605:0x20170f,
            shininess:plate?19:metal?54:matte?8:32,userData:{studio:true,surface:kind}});
          // Room-local materials only. Printed diagrams, glass, decals, ink
          // and skin have already left this path. No new texture or batch.
          if(roomFinish&&!plate){
            if(kind==='oak'||kind==='upright'){
              const dry=roomFinish==='beam'||roomFinish==='shed'||roomFinish==='stone'||roomFinish==='lane'
                ||roomFinish==='salt'||roomFinish==='soot'||roomFinish==='rush'||roomFinish==='smoke'||roomFinish==='seam';
              const lacquer=roomFinish==='cedar'||roomFinish==='silk'||roomFinish==='gas'||roomFinish==='gala';
              mtl.specular.setHex(dry?0x0f0b09:lacquer?0x342217:0x1a1612);
              mtl.shininess=dry?12:lacquer?44:26;
              if(dry)mtl.color.lerp(new T.Color(0x9b8b79),.09);
              else if(roomFinish==='ink'||roomFinish==='vellum'||roomFinish==='nickel'){
                // Keep pale papers separated from the horizontal writing surface.
                mtl.color.multiplyScalar(kind==='oak'?.90:1.04);
              }
            }else if(kind==='iron'||kind==='brass'){
              mtl.specular.setHex(kind==='iron'?0x354453:0x564126);
              mtl.shininess=kind==='iron'?34:44;
              if(roomFinish==='soot'||roomFinish==='salt'||roomFinish==='smoke'||roomFinish==='seam'){
                mtl.specular.setHex(kind==='iron'?0x1b222a:0x392e1c);
                mtl.shininess=17;
              }else if(roomFinish==='ward'||roomFinish==='gauze'){
                mtl.specular.setHex(kind==='iron'?0x34423f:0x48412e);
                mtl.shininess=22;
              }else if(roomFinish==='gala'||roomFinish==='nave'){
                mtl.specular.setHex(kind==='iron'?0x352e33:0x74552e);
                mtl.shininess=38;
              }
            }else if(kind==='cloth'){
              mtl.specular.setHex(0x030302);mtl.shininess=6;
            }
          }
          stock.set(key,mtl);
        }
        m.material=stock.get(key);
      });
    }
    function dispose(){
      pass?.dispose();
      for(const m of stock.values())m.dispose();
      for(const t of sheets.values())t.dispose();
      stock.clear();sheets.clear();
    }
    function batch(root,only){
      // Space sets its default cast flags after the material pass. Set the
      // glass exception here, before grouping by shadow state and material.
      const panes=clearPanes?.get(root);
      if(panes)for(const m of panes)m.castShadow=false;
      // The annular walk boundary uses 1 mm partitions. Their standard
      // 30 mm caps break through the 30 mm linoleum by 1 mm. Leave all
      // walls and collision meshes in place. Skip trim *before* merging
      // so the static wall pass remains eligible in the lighthouse.
      if(theme===10 && (roomNo===2||roomNo===3) && only)for(const trim of only){
        if(trim.geometry?.parameters?.height===.03 && Math.abs(trim.position.y-.016)<1e-6 &&
            trim.material?.color?.getHex()===0x15171d)trim.visible=false;
      }
      pass?.add(root,only);
    }
    return {apply,dispose,batch};
  }

  // The lower red floor uses the repeated half-metre tile from Patina, not
  // the separate evidence slabs above. Compress both black borders into
  // one thin join. Work on the existing room canvas, retaining its dirt,
  // age variation and edge shading. Never modify the shared source swatch.
  function firedClay(rm,mat){
    const cv=mat?.map?.image;
    if(!cv?.getContext||!mat.isMeshPhongMaterial||mat.userData.firedClay)return;
    const x=cv.getContext('2d'),w=cv.width,h=cv.height;
    const cols=Math.round(rm.size[0]/rm.floorTile),rows=Math.round(rm.size[1]/rm.floorTile);
    const tw=w/cols,th=h/rows;
    const copy=paint(w,h);copy.drawImage(cv,0,0);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const a=i*tw,b=j*th,l=Math.round(a),top=Math.round(b);
      const width=Math.round(a+tw)-l,height=Math.round(b+th)-top;
      x.drawImage(copy.canvas,a+.032*tw,b+.032*th,.936*tw,.936*th,l,top,width,height);
      x.fillStyle='#4c241766';x.fillRect(l,top,width,.95);x.fillRect(l,top,.95,height);
      x.fillStyle='#ffc38c40';x.fillRect(l+1,top+1,width-1,.72);
    }
    mat.userData.firedClay=true;mat.map.needsUpdate=true;
  }
  function dress(rm,group,floor,scene,H,fp){
    if(rm.theme==='14-main' && rm.title==='명수대 무도회 홀')stageLights(group);
    if(rm.theme==='16-d-zaka'&&rm.title==='뒷골목'){
      // At both ends of the long tenement, distant rooflines lie beyond
      // the walkable strip. Keep the skyline unlit: no false door or clue.
      const x=paint(512,256),r=seed(168);
      for(let row=0;row<3;row++){
        const c=['#182236','#171d28','#101522'][row];
        for(let u=-30;u<544;){
          const y=56+row*45+r()*32,d=53+r()*90;
          x.fillStyle=c;x.fillRect(u,y,d+1,256-y);
          x.beginPath();x.moveTo(u-9,y+3);x.lineTo(u+d*.35,y-21);x.lineTo(u+d-14,y-21);
          x.lineTo(u+d+8,y+3);x.fill();
          x.strokeStyle='#4552688e';x.lineWidth=1.5;x.beginPath();x.moveTo(u-9,y+3);x.lineTo(u+d+8,y+3);x.stroke();
          for(let k=1;k<9;k++){x.fillStyle='#0a0d1370';x.fillRect(u+k*d*.1,y+14,d*.062,22)}
          u+=d;
        }
      }
      const m=new T.MeshBasicMaterial({map:map(x),alphaTest:.4,side:T.DoubleSide,userData:{fieldwork:true}});
      for(const a of [-1,1]){
        const q=new T.Mesh(new T.PlaneGeometry(18,8),m);
        q.position.set(a<0?-2:rm.size[0]+2,2.6,4.8);q.rotation.y=-a*PI/2;
        q.userData.noPick=q.userData.noMeasure=true;group.add(q);
      }
    }
    if(rm.theme==='13-kokushikan'&&rm.title==='앞뜰과 분수'){
      const stone=relief(group,'Carved dripstones and rain chains');
      const {box,line}=stone;
      const rand=seed(1301);
      for(const u of [1.6,14.4,16.6]){
        for(const side of [-1,1]){
          const px=u+side*.858;
          for(let i=0;i<12;i++){
            box(px,.63+i*.327,2.449,.137,.317,.099,0x706960,0,0,.72+rand()*.31);
            box(px-side*.043,.63+i*.327,2.506,.019,.312,.022,0xa79b79);
          }
          for(const y of [.54,4.17])box(px,y,2.50,.212,.095,.17,0x968768);
          line(px,4.21,2.492,u,4.86,2.492,.067,0x84795f);
          line(px,4.28,2.48,u,4.93,2.48,.034,0xa59978);
        }
        for(const [y,m,d] of [[.485,1.95,.246],[.39,1.79,.153],[4.18,1.93,.16]]){
          box(u,y,2.467,m,.07,d,0x8e8067);
          box(u,y+.032,2.475,m+.018,.021,d+.018,0xb4a88e);
        }
        for(let i=0;i<22;i++){
          const t=(i-10.5)*.075;
          line(u+t,.36,2.54,u+t+.015*rand(),.35-rand()*.176,2.54,.008+rand()*.009,0x535139);
        }
      }
      for(const px of [12.04,17.82]){
        box(px,4.58,2.47,.11,9.03,.105,0x413c36);
        for(let y=.29;y<9;y+=1.39)box(px,y,2.486,.174,.07,.142,0x947450);
        box(px,.11,2.572,.136,.12,.24,0x544539);
      }
      stone.finish();
    }
    if(garden(rm)){
      scene.fog=new T.Fog(0x9caca8,15,30);
      lane(rm,group,floor);
    } else if(!rm.outdoor) {
      cornice(rm,group,H,fp);
      rafters(rm,group,H,fp);
      if(rm.theme==='03-koki')railbed(rm,group,floor);
      if(rm.theme==='04-injuu'&&rm.title==='박물관 진열실')gallery(rm,group,floor);
    }
    const mat=floor.material;
    if(rm.theme==='01-yellow-room'&&rm.floor==='#9a4b33'&&rm.floorStyle==='tile'&&rm.floorTile===.5)
      firedClay(rm,mat);
    if(mat?.isMeshPhongMaterial&&mat.map&&['earth','gravel','boards','tile'].includes(rm.floorStyle)){
      mat.bumpMap=mat.map;
      mat.bumpScale=rm.floorStyle==='boards'?.014:rm.floorStyle==='tile'?.009:.023;
      if(rm.theme==='01-yellow-room'&&mat.userData.firedClay)mat.bumpScale=.003;
      const surface=byRoom[rm.theme]?.[G.Play?.cur?.n];
      if(['03-koki','12-crystal-stopper','13-kokushikan','14-main'].includes(rm.theme)&&rm.floorStyle==='gravel'){
        const mine=rm.theme==='03-koki';
        mat.bumpScale=mine?.004:.003;
        mat.specular.setHex(mine?0x0b0d10:0x10100f);mat.shininess=11;
      }else if((rm.theme==='10-toudaiki'||rm.theme==='15-tomurai'||rm.theme==='17-nisen-douka')&&rm.floorStyle==='gravel'){
        // The colour grain already resolves individual stones at eye
        // height. A full-strength relief flashes on a moving horizon.
        mat.bumpScale=.003;
        mat.color.multiplyScalar(.86);
        mat.specular.setHex(0x090907);mat.shininess=9;
      }else if(surface&&rm.floorStyle==='boards'){
        const dry=surface==='beam'||surface==='shed';
        const waxed=surface==='silk'||surface==='cedar'||surface==='vellum'||surface==='gala';
        mat.bumpScale=dry?.011:.007;
        mat.specular.setHex(dry?0x090807:waxed?0x241b12:0x131210);
        mat.shininess=dry?12:waxed?41:23;
      }else if(rm.floorStyle==='tile'&&['12-crystal-stopper','13-kokushikan','14-main','18-furenzoku','19-dogura-magura'].includes(rm.theme)){
        const sterile=surface==='ward'||surface==='gauze';
        mat.bumpScale=.003;
        mat.specular.setHex(sterile?0x131c1a:0x1b1918);mat.shininess=sterile?22:17;
      }else if(rm.floorStyle==='earth'&&['03-koki','07-kotou-no-oni','13-kokushikan','14-main','18-furenzoku','19-dogura-magura'].includes(rm.theme)){
        const damp=surface==='moon'||surface==='tide';
        mat.bumpScale=damp?.006:.004;
        mat.specular.setHex(damp?0x262c34:0x120e0d);mat.shininess=damp?15:9;
      }else if(surface&&rm.outdoor&&rm.floorStyle==='earth'){
        const track=rm.theme==='15-tomurai';
        mat.bumpScale=track?.004:.014;
        mat.specular.setHex(track?0x11100f:surface==='lane'?0x706964:0x67716c);
      }
    }
  }
  return {garden,pavilion,foliage,dress,wall,partition,verge,finishes,shot,illuminate};
})();
