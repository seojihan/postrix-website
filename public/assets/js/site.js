/* POSTRIX 공통 스크립트: 상단 바, 하단, 그림, 문의 양식 */
{
  // 회사 정보: 값이 정해지면 여기만 고치면 모든 페이지에 반영됩니다.
  const CONFIG = {
    name: '포스트릭스',
    nameEn: 'POSTRIX',
    ceo: '서지한',
    bizNo: '',      // 사업자등록번호 예: 123-45-67890
    address: '',    // 사업장 주소
    email: '',      // 문의 받을 이메일
    phone: ''       // 공개할 전화번호 (선택)
  };
  window.POSTRIX = CONFIG;

  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || '';
  const u = p => root + p;
  const tbd = '<em class="tbd">준비 중</em>';
  const val = v => v ? v.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) : tbd;

  // 사업 분야 (메뉴와 하단에 함께 쓰입니다)
  const SERVICES = [
    ['automation', '업무 자동화'],
    ['system', '업무용 웹 프로그램'],
    ['saas', 'SaaS 개발'],
    ['web', '홈페이지·광고 페이지'],
    ['extension', '확장 프로그램 개발'],
    ['operation', '사이트 운영·관리']
  ];

  // 로고: 겹쳐 붙인 포스트잇 + postrix 글씨 (글씨와 뒤 메모는 주변 글자색을 따릅니다)
  const LOGO = `<svg class="lg" viewBox="6 11 261 80" aria-hidden="true" focusable="false"><g transform="rotate(-9 50 50)" class="bk"><path d="M21.0 16.0H67.0a9.0 9.0 0 0 1 9.0 9.0V60.8L56.8 80.0H21.0a9.0 9.0 0 0 1 -9.0 -9.0V25.0a9.0 9.0 0 0 1 9.0 -9.0z" fill="currentColor"/><path d="M76.0 60.8L60.3 64.3L56.8 80.0z" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></g><g transform="rotate(5 50 50)"><path d="M35.0 22.0H81.0a9.0 9.0 0 0 1 9.0 9.0V66.8L70.8 86.0H35.0a9.0 9.0 0 0 1 -9.0 -9.0V31.0a9.0 9.0 0 0 1 9.0 -9.0z" fill="#FFC928"/><path d="M90.0 66.8L74.3 70.3L70.8 86.0z" fill="#E9A900" stroke="#E9A900" stroke-width="1.9" stroke-linejoin="round"/><path d="M40 54l10 10 20-21" fill="none" stroke="#142036" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g><path transform="translate(107.3 62.35) scale(0.0475)" fill="currentColor" d="M140 189Q98 189 75.0 166.0Q52 143 52 99V-412Q52 -455 74.5 -478.0Q97 -501 139 -501Q182 -501 204.5 -478.0Q227 -455 227 -412V-354L216 -403Q230 -448 274.5 -475.5Q319 -503 376 -503Q440 -503 488.5 -472.0Q537 -441 564.0 -384.0Q591 -327 591 -246Q591 -167 564.0 -109.0Q537 -51 488.5 -20.0Q440 11 376 11Q321 11 277.0 -15.0Q233 -41 218 -83H230V99Q230 143 206.5 166.0Q183 189 140 189ZM320 -120Q347 -120 367.5 -133.5Q388 -147 400.0 -174.5Q412 -202 412 -246Q412 -313 386.0 -342.5Q360 -372 320 -372Q293 -372 272.0 -359.0Q251 -346 239.0 -318.5Q227 -291 227 -246Q227 -180 253.0 -150.0Q279 -120 320 -120Z M911 11Q829 11 768.0 -20.0Q707 -51 673.0 -109.0Q639 -167 639 -246Q639 -306 658.0 -353.5Q677 -401 713.0 -434.5Q749 -468 799.0 -485.5Q849 -503 911 -503Q993 -503 1054.0 -472.0Q1115 -441 1148.5 -383.5Q1182 -326 1182 -246Q1182 -187 1163.0 -139.0Q1144 -91 1108.5 -57.5Q1073 -24 1022.5 -6.5Q972 11 911 11ZM911 -120Q938 -120 959.0 -133.5Q980 -147 991.5 -174.5Q1003 -202 1003 -246Q1003 -313 977.0 -342.5Q951 -372 911 -372Q884 -372 863.0 -359.0Q842 -346 830.0 -318.5Q818 -291 818 -246Q818 -180 844.0 -150.0Q870 -120 911 -120Z M1450 11Q1406 11 1360.5 4.5Q1315 -2 1278 -19Q1253 -29 1242.5 -46.0Q1232 -63 1232.5 -82.0Q1233 -101 1243.5 -116.5Q1254 -132 1271.5 -138.5Q1289 -145 1311 -137Q1353 -122 1386.5 -115.5Q1420 -109 1451 -109Q1488 -109 1504.0 -119.5Q1520 -130 1520 -147Q1520 -162 1509.5 -170.0Q1499 -178 1480 -181L1369 -199Q1307 -210 1273.0 -244.5Q1239 -279 1239 -335Q1239 -387 1268.5 -424.5Q1298 -462 1349.5 -482.5Q1401 -503 1468 -503Q1513 -503 1550.0 -496.5Q1587 -490 1622 -473Q1644 -464 1653.0 -447.0Q1662 -430 1660.0 -411.5Q1658 -393 1647.5 -377.5Q1637 -362 1619.0 -356.5Q1601 -351 1577 -359Q1544 -372 1518.5 -378.0Q1493 -384 1471 -384Q1430 -384 1413.0 -373.0Q1396 -362 1396 -345Q1396 -332 1405.0 -323.5Q1414 -315 1433 -312L1544 -293Q1608 -283 1642.5 -249.5Q1677 -216 1677 -159Q1677 -78 1615.0 -33.5Q1553 11 1450 11Z M1998 11Q1923 11 1874.5 -12.0Q1826 -35 1802.0 -81.5Q1778 -128 1778 -198V-361H1744Q1712 -361 1694.5 -378.0Q1677 -395 1677 -427Q1677 -459 1694.5 -475.5Q1712 -492 1744 -492H1778V-554Q1778 -598 1801.0 -621.0Q1824 -644 1867 -644Q1910 -644 1933.0 -621.0Q1956 -598 1956 -554V-492H2038Q2071 -492 2088.5 -475.5Q2106 -459 2106 -427Q2106 -395 2088.5 -378.0Q2071 -361 2038 -361H1956V-204Q1956 -167 1973.5 -149.5Q1991 -132 2029 -132Q2043 -132 2056.0 -135.0Q2069 -138 2080 -138Q2096 -139 2106.0 -128.5Q2116 -118 2116 -81Q2116 -51 2107.0 -30.5Q2098 -10 2075 -1Q2061 4 2037.0 7.5Q2013 11 1998 11Z M2247 9Q2203 9 2179.5 -14.0Q2156 -37 2156 -81V-412Q2156 -455 2178.5 -478.0Q2201 -501 2243 -501Q2285 -501 2307.0 -478.0Q2329 -455 2329 -412V-371H2319Q2329 -431 2370.5 -466.0Q2412 -501 2474 -503Q2503 -504 2517.5 -488.5Q2532 -473 2533 -431Q2533 -395 2518.0 -374.0Q2503 -353 2461 -349L2438 -347Q2385 -342 2361.0 -317.5Q2337 -293 2337 -245V-81Q2337 -37 2314.0 -14.0Q2291 9 2247 9Z M2668 9Q2626 9 2603.0 -16.0Q2580 -41 2580 -88V-404Q2580 -451 2603.0 -476.0Q2626 -501 2668 -501Q2711 -501 2734.5 -476.0Q2758 -451 2758 -404V-88Q2758 -41 2735.0 -16.0Q2712 9 2668 9ZM2668 -572Q2621 -572 2595.5 -594.0Q2570 -616 2570 -658Q2570 -699 2595.5 -721.0Q2621 -743 2668 -743Q2717 -743 2742.0 -721.0Q2767 -699 2767 -658Q2767 -616 2742.0 -594.0Q2717 -572 2668 -572Z M2920 8Q2887 8 2867.0 -10.0Q2847 -28 2846.5 -56.0Q2846 -84 2869 -113L3017 -293V-214L2881 -380Q2858 -410 2858.5 -437.5Q2859 -465 2879.0 -483.0Q2899 -501 2932 -501Q2964 -501 2984.5 -490.5Q3005 -480 3024 -456L3117 -336H3055L3148 -456Q3167 -480 3188.0 -490.5Q3209 -501 3240 -501Q3274 -501 3293.5 -483.0Q3313 -465 3313.5 -437.0Q3314 -409 3290 -380L3154 -214V-293L3303 -113Q3327 -85 3326.0 -57.0Q3325 -29 3305.0 -10.5Q3285 8 3251 8Q3220 8 3199.0 -2.5Q3178 -13 3159 -37L3055 -170H3116L3011 -37Q2993 -14 2972.5 -3.0Q2952 8 2920 8Z"/></svg>`;

  // 대표 프로젝트 (메뉴와 하단에 함께 쓰입니다)
  const PROJECTS = [
    ['school-laptop', '학교 노트북 대여·관리 웹사이트'],
    ['bidradar', '공공입찰정보 자동화'],
    ['cinebom', '씨네봄 홈페이지·모집 사이트'],
    ['postrix-extension', 'Postrix 확장 프로그램'],
    ['ai-workforce', 'AI 워크포스 플랫폼'],
    ['classon', '학원 관리 서비스 데모'],
    ['synccareer', 'SyncCareer 커리어 플랫폼'],
    ['consoleai', 'ConsoleAI 개발자 도구']
  ];

  // ---------- 상단 바 ----------
  const menu = [
    { key: 'home', label: '홈', href: 'index.html' },
    { key: 'about', label: '회사 소개', items: [
      ['about', '회사 개요', 'about/index.html'],
      ['about-greeting', '대표 인사말', 'about/greeting.html'],
      ['about-values', '비전·핵심 가치', 'about/values.html'],
      ['about-history', '연혁', 'about/history.html']
    ]},
    { key: 'services', label: '사업 분야', items: [
      ['services', '사업 분야 전체', 'services/index.html'],
      ...SERVICES.map(([id, l]) => ['', l, 'services/index.html#' + id]),
      ['services-process', '진행 절차', 'services/process.html']
    ]},
    { key: 'portfolio', label: '포트폴리오', items: [
      ['portfolio', '전체 프로젝트', 'portfolio/index.html'],
      ...PROJECTS.map(([id, l]) => ['portfolio-' + id, l, 'portfolio/' + id + '.html'])
    ]},
    { key: 'contact', label: '고객 지원', items: [
      ['contact', '프로젝트 문의', 'contact/index.html'],
      ['contact-faq', '자주 묻는 질문', 'contact/faq.html']
    ]}
  ];
  const group = page.split('-')[0];
  const navHtml = menu.map((m, i) => {
    const on = group === m.key ? ' class="on"' : '';
    if (!m.items) return `<li${on}><a href="${u(m.href)}"${group === m.key ? ' aria-current="page"' : ''}>${m.label}</a></li>`;
    return `<li${on}><button type="button" aria-expanded="false" aria-controls="dd${i}">${m.label}</button>
      <ul class="drop" id="dd${i}">${m.items.map(([k, l, h]) => `<li><a href="${u(h)}"${k && k === page ? ' class="on" aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></li>`;
  }).join('');

  const hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML = `<div class="wrap">
    <a class="logo" href="${u('index.html')}" aria-label="포스트릭스 홈으로">${LOGO}</a>
    <nav aria-label="주요 메뉴" style="margin-left:auto"><ul class="nav" id="nav">${navHtml}<li class="mcta"><a class="btn y arr" href="${u('contact/index.html')}">프로젝트 문의하기</a></li></ul></nav>
    <a class="btn y sm cta" href="${u('contact/index.html')}">문의하기</a>
    <button class="burger" type="button" aria-label="메뉴 열기" aria-controls="nav" aria-expanded="false"><span></span></button>
  </div>`;
  document.body.prepend(hd);

  const burger = hd.querySelector('.burger');
  burger.addEventListener('click', () => {
    const open = hd.classList.toggle('menu');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  hd.querySelectorAll('.nav>li>button').forEach(b => b.addEventListener('click', () => {
    const li = b.parentElement, open = !li.classList.contains('open');
    hd.querySelectorAll('.nav>li.open').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', e => { if (!hd.contains(e.target)) hd.querySelectorAll('.nav>li.open').forEach(x => x.classList.remove('open')); });
  hd.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { hd.classList.remove('menu'); document.body.style.overflow = ''; }));
  const solid = () => hd.classList.toggle('solid', scrollY > 10);
  addEventListener('scroll', solid, { passive: true }); solid();

  // ---------- 하단 ----------
  const ft = document.createElement('footer');
  ft.className = 'ft';
  const col = (t, items) => `<div><h4>${t}</h4><ul>${items.map(([l, h]) => `<li><a href="${u(h)}">${l}</a></li>`).join('')}</ul></div>`;
  ft.innerHTML = `<div class="wrap">
    <div class="top">
      <div class="about"><a class="logo" href="${u('index.html')}" aria-label="포스트릭스 홈으로">${LOGO}</a>
        <p>고객의 목소리에 귀 기울이고 신뢰를 지키는 소프트웨어 개발사. 업무 자동화부터 SaaS 개발, 사이트 운영까지 맡습니다.</p></div>
      ${col('회사 소개', [['회사 개요', 'about/index.html'], ['대표 인사말', 'about/greeting.html'], ['비전·핵심 가치', 'about/values.html'], ['연혁', 'about/history.html']])}
      ${col('사업 분야', [...SERVICES.map(([id, l]) => [l, 'services/index.html#' + id]), ['진행 절차', 'services/process.html']])}
      ${col('포트폴리오', [['전체 프로젝트', 'portfolio/index.html'], ...PROJECTS.slice(0, 6).map(([id, l]) => [l, 'portfolio/' + id + '.html'])])}
      ${col('고객 지원', [['프로젝트 문의', 'contact/index.html'], ['자주 묻는 질문', 'contact/faq.html'], ['개인정보 처리방침', 'privacy.html']])}
    </div>
    <div class="bot">
      <dl>
        <div><dt>상호</dt><dd>${CONFIG.name}</dd></div>
        <div><dt>대표</dt><dd>${CONFIG.ceo}</dd></div>
        <div><dt>사업자등록번호</dt><dd>${val(CONFIG.bizNo)}</dd></div>
        <div><dt>주소</dt><dd>${val(CONFIG.address)}</dd></div>
        <div><dt>이메일</dt><dd>${val(CONFIG.email)}</dd></div>
      </dl>
      <p class="copy"><span>© 2026 POSTRIX. All rights reserved.</span><a href="${u('privacy.html')}">개인정보 처리방침</a></p>
    </div>
  </div>`;
  document.body.append(ft);

  // 회사 정보 표시 칸 (data-cfg="email" 등)
  document.querySelectorAll('[data-cfg]').forEach(el => { el.innerHTML = val(CONFIG[el.dataset.cfg]); });

  // ---------- 그림 ----------
  const ui = () => `<div class="ui" aria-hidden="true">
    <div class="sb"><div class="lg">POSTRIX</div><i>홈</i><i class="on">승인 관리</i><i>대여 기록</i><i>노트북 현황</i><i>알림</i></div>
    <div class="mn">
      <div class="tt">노트북 대여 관리<span>+ 새 승인 3건</span></div>
      <div class="st"><div><small>대여 중</small><b>12</b></div><div><small>승인 대기</small><b>3</b></div><div><small>남은 노트북</small><b>18</b></div></div>
      <table><thead><tr><th>신청자</th><th>기기</th><th>대여 기간</th><th>상태</th></tr></thead><tbody>
        <tr><td>김○○</td><td>12번</td><td>12.15 ~ 12.18</td><td><span class="chip">대여 중</span></td></tr>
        <tr><td>이○○</td><td>21번</td><td>12.16 ~ 12.19</td><td><span class="chip w">승인 대기</span></td></tr>
        <tr><td>박○○</td><td>7번</td><td>12.16 ~ 12.20</td><td><span class="chip">대여 중</span></td></tr>
        <tr><td>최○○</td><td>3번</td><td>12.12 ~ 12.15</td><td><span class="chip g">반납 완료</span></td></tr>
      </tbody></table>
    </div></div>`;

  document.querySelectorAll('[data-ui]').forEach(el => { el.innerHTML = ui(); });

  // n8n 워크플로 그림 (공공 입찰 정보 자동화)
  const G = {
    clock: '<circle r="16"/><path d="M0-9V0l7 5"/>',
    list: '<path d="M-14-10h28M-14 0h28M-14 10h18"/>',
    api: '<circle r="3.5" fill="#fff" stroke="none"/><path d="M-9-9a13 13 0 0 0 0 18M9-9a13 13 0 0 1 0 18M-15-15a21 21 0 0 0 0 30M15-15a21 21 0 0 1 0 30"/>',
    code: '<path d="M-7-12l-10 12 10 12M7-12l10 12-10 12"/>',
    db: '<ellipse cy="-10" rx="14" ry="5"/><path d="M-14-10v20c0 3 6 5 14 5s14-2 14-5v-20M-14 0c0 3 6 5 14 5s14-2 14-5"/>',
    ai: '<path d="M0-17C2-5 5-2 17 0 5 2 2 5 0 17-2 5-5 2-17 0-5-2-2-5 0-17z" fill="#fff" stroke="none"/>',
    doc: '<path d="M-11-16h14l9 9v23h-23zM3-16v9h9"/>',
    mail: '<rect x="-16" y="-11" width="32" height="22" rx="3"/><path d="M-15-9l15 11 15-11"/>',
    check: '<path d="M-12 1l8 8 16-17"/>'
  };
  const NODES = [
    ['clock', '#ff6d5a', '일정 실행', '하루 네 번 자동'], ['list', '#3ecf8e', '키워드 불러오기', 'Supabase'], ['api', '#5b8cff', '나라장터 API', '5가지 정보 동시 조회'],
    ['code', '#6b7488', '응답 합치기', '공고 한 건으로 정리'], ['db', '#3ecf8e', '공고 저장', 'Supabase'], ['ai', '#8b6cff', 'Gemini 분석', '공고문과 교차 검증', 1],
    ['doc', '#e0a400', 'PDF 보고서', 'Google Drive'], ['mail', '#ea4335', '메일 발송', 'Gmail'], ['check', '#3ecf8e', '발송 완료 표시', 'Supabase']
  ];
  const flow = () => {
    const X = [80, 490, 900], Y = [130, 360, 590];
    let lines = '', nodes = '';
    NODES.forEach(([g, c, t, sub, hi], i) => {
      const x = X[i % 3], y = Y[Math.floor(i / 3)];
      if (i % 3 < 2) lines += `<path d="M${x + 300} ${y + 52}H${x + 410}"/><circle cx="${x + 300}" cy="${y + 52}" r="6"/><circle cx="${x + 410}" cy="${y + 52}" r="6"/>`;
      else if (i < 8) lines += `<path d="M${x + 150} ${y + 104}C${x + 150} ${y + 180} 230 ${y + 150} 230 ${y + 230}"/><circle cx="${x + 150}" cy="${y + 104}" r="6"/><circle cx="230" cy="${y + 230}" r="6"/>`;
      nodes += `<g transform="translate(${x} ${y})"><rect width="300" height="104" rx="18" fill="#171d2b" stroke="${hi ? '#ffc928' : '#2c3548'}" stroke-width="${hi ? 3 : 1.5}"/><rect x="20" y="22" width="60" height="60" rx="14" fill="${c}"/><g transform="translate(50 52)" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${G[g]}</g><text x="98" y="48" fill="#fff" font-size="24" font-weight="800">${t}</text><text x="98" y="78" fill="#8d95a6" font-size="17">${sub}</text></g>`;
    });
    return `<svg viewBox="0 0 1280 800" role="img" aria-label="일정 실행부터 나라장터 API 조회, Gemini 분석, 메일 발송까지 이어지는 n8n 워크플로" style="font-family:inherit">
      <defs><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#252d3f"/></pattern></defs>
      <rect width="1280" height="800" fill="#0f1420"/><rect width="1280" height="800" fill="url(#dots)"/>
      <text x="80" y="76" fill="#fff" font-size="26" font-weight="800">BidRadar AI</text>
      <rect x="248" y="50" width="150" height="36" rx="18" fill="rgba(255,201,40,.14)"/><text x="323" y="75" fill="#ffc928" font-size="17" font-weight="700" text-anchor="middle">n8n 워크플로</text>
      <text x="1200" y="76" fill="#8d95a6" font-size="18" text-anchor="end">매일 01 · 08 · 12 · 19시</text>
      <g fill="none" stroke="#4b5568" stroke-width="3">${lines}</g><g fill="#4b5568">${lines.match(/<circle[^>]*>/g).join('')}</g>
      ${nodes}
      <text x="80" y="752" fill="#8d95a6" font-size="18">아침 8시에는 모은 공고를 분석한 보고서를 PDF로 만들어 메일로 보냅니다</text>
    </svg>`;
  };
  document.querySelectorAll('[data-art="bidradar"]').forEach(el => { el.innerHTML = flow(); });

  // 포트폴리오 분류 버튼
  document.querySelectorAll('.pffilter').forEach(bar => {
    const cards = [...document.querySelectorAll('[data-cat]')];
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.f;
      cards.forEach(c => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
    });
    const pick = () => { const h = location.hash.slice(1); const b = h && bar.querySelector(`button[data-f="${h}"]`); if (b) b.click(); };
    addEventListener('hashchange', pick); pick();
  });

  // 블로그형 글: 사진 크게 보기
  document.querySelectorAll('.post-body figure img, .post-cover img').forEach(img => {
    img.tabIndex = 0; img.title = '눌러서 크게 보기';
    const open = () => {
      const d = document.createElement('div'); d.className = 'lb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', img.alt || '사진 크게 보기');
      d.innerHTML = `<img src="${img.currentSrc || img.src}" alt="${img.alt}"><button type="button" aria-label="닫기">×</button>`;
      const close = () => { d.remove(); removeEventListener('keydown', esc); img.focus(); };
      const esc = e => { if (e.key === 'Escape') close(); };
      d.addEventListener('click', close); addEventListener('keydown', esc);
      document.body.appendChild(d); d.querySelector('button').focus();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  // 블로그형 글: 읽기 진행 막대
  if (document.querySelector('.post')) {
    const bar = document.createElement('div'); bar.className = 'readbar'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const body = document.querySelector('.post-body');
    const upd = () => { const r = body.getBoundingClientRect(); const t = Math.min(1, Math.max(0, (innerHeight * .35 - r.top) / r.height)); bar.style.transform = `scaleX(${t})`; };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  // 아이콘 (노란색)
  const Y = '#ffc928', K = '#1b1b1f';
  const icons = {
    web: `<svg viewBox="0 0 48 48"><rect x="3" y="7" width="42" height="28" rx="4" fill="${Y}"/><path d="M18 41h12M24 35v6" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M18 16l-5 5 5 5M30 16l5 5-5 5M26 14l-4 14" stroke="${K}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    automation: `<svg viewBox="0 0 48 48"><g fill="${Y}">${[0,45,90,135].map(a => `<rect x="20" y="2" width="8" height="44" rx="3" transform="rotate(${a} 24 24)"/>`).join('')}<circle cx="24" cy="24" r="15"/></g><circle cx="24" cy="24" r="7" fill="none" stroke="${K}" stroke-width="3"/><path d="M21 24l2 2 4-4" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
    software: `<svg viewBox="0 0 48 48"><path d="M24 4l18 9v22l-18 9-18-9V13z" fill="#ffdb57"/><path d="M24 24l18-11v22l-18 9z" fill="${Y}"/><path d="M24 24L6 13v22l18 9z" fill="#f2ad00"/><path d="M6 13l18 11 18-11M24 24v20" stroke="${K}" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`,
    talk: `<svg viewBox="0 0 40 40"><path d="M6 8h28a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H17l-8 6v-6H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="${Y}" stroke="${K}" stroke-width="2"/><path d="M12 18h16" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    plan: `<svg viewBox="0 0 40 40"><path d="M27 5l8 8-19 19-10 2 2-10z" fill="${Y}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M5 37h30" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    code: `<svg viewBox="0 0 40 40"><path d="M13 11l-9 9 9 9M27 11l9 9-9 9" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 7l-6 26" stroke="${Y}" stroke-width="4" stroke-linecap="round"/></svg>`,
    launch: `<svg viewBox="0 0 40 40"><path d="M23 5c7 0 12 5 12 12L22 30l-12-12z" fill="${Y}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="15" r="3" fill="${K}"/><path d="M10 18l-5 2 4-8 7-1M22 30l-2 5 8-4 1-7M9 31l-4 4" stroke="${K}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    care: `<svg viewBox="0 0 40 40"><path d="M7 22v-3a13 13 0 0 1 26 0v3" stroke="${K}" stroke-width="2.4" fill="none"/><rect x="4" y="20" width="8" height="12" rx="3" fill="${Y}" stroke="${K}" stroke-width="2"/><rect x="28" y="20" width="8" height="12" rx="3" fill="${Y}" stroke="${K}" stroke-width="2"/><path d="M32 32c0 3-4 5-9 5" stroke="${K}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    shield: `<svg viewBox="0 0 48 48"><path d="M24 4l17 7v11c0 11-8 18-17 22C15 40 7 33 7 22V11z" fill="${Y}"/><path d="M16 24l6 6 11-12" stroke="${K}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    field: `<svg viewBox="0 0 48 48"><circle cx="24" cy="20" r="14" fill="${Y}"/><path d="M24 34v10M17 44h14" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M19 20l4 4 7-8" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    system: `<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="5" fill="${Y}"/><path d="M16 7v34" stroke="${K}" stroke-width="2.6"/><path d="M9 15h3M9 21h3" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/><path d="M22 16h15M22 24h15M22 32h9" stroke="${K}" stroke-width="3" stroke-linecap="round"/></svg>`,
    saas: `<svg viewBox="0 0 48 48"><path d="M12 39a8.5 8.5 0 0 1-1.6-16.9A13 13 0 0 1 35.6 18 9.6 9.6 0 0 1 36 39z" fill="${Y}"/><path d="M16 27l8-4.5 8 4.5-8 4.5z" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 31.5l8 4.5 8-4.5" stroke="${K}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ad: `<svg viewBox="0 0 48 48"><path d="M13 29l3 11h6l-2.5-11" fill="#fff" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 18h10l18-9v30l-18-9H6z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 18v12" stroke="${K}" stroke-width="2.4"/><path d="M39 17c2.2 2 3.3 4.4 3.3 7s-1.1 5-3.3 7" stroke="${K}" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`,
    extension: `<svg viewBox="0 0 48 48"><path d="M7 14h8a5 5 0 1 1 10 0h8v8a5 5 0 1 1 0 10v8H25a5 5 0 1 0-10 0H7z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    operation: `<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="28" rx="4" fill="${Y}"/><path d="M18 41h12M24 35v6" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M9 22h7l3-6 5 12 4-8 2 2h9" stroke="${K}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    listen: `<svg viewBox="0 0 48 48"><path d="M8 6h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="${Y}"/><path d="M24 28s-8-5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-8 10-8 10z" fill="${K}"/></svg>`,
    contract: `<svg viewBox="0 0 48 48"><path d="M9 4h20l9 9v31H9z" fill="${Y}"/><path d="M29 4v9h9" fill="#f2ad00"/><path d="M15 19h17M15 25h17M15 31h9" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/><path d="M15 39c3-3 5 1 8-1s4-2 7 0" stroke="${K}" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
    front: `<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="5" fill="${Y}"/><path d="M4 15h40" stroke="${K}" stroke-width="2.4"/><circle cx="9.5" cy="11" r="1.6" fill="${K}"/><circle cx="14.5" cy="11" r="1.6" fill="${K}"/><rect x="10" y="20" width="28" height="8" rx="2" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M10 34h12M27 34h11" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    back: `<svg viewBox="0 0 48 48"><path d="M8 11v26c0 3.3 7.2 6 16 6s16-2.7 16-6V11" fill="${Y}" stroke="${K}" stroke-width="2.2"/><path d="M8 20c0 3.3 7.2 6 16 6s16-2.7 16-6M8 29c0 3.3 7.2 6 16 6s16-2.7 16-6" stroke="${K}" stroke-width="2.2" fill="none"/><ellipse cx="24" cy="11" rx="16" ry="6" fill="#ffdb57" stroke="${K}" stroke-width="2.2"/></svg>`,
    flow: `<svg viewBox="0 0 48 48"><path d="M15 24h5c5 0 5-12 10-12h3M20 24c5 0 5 12 10 12h3" stroke="${K}" stroke-width="2.2" fill="none"/><rect x="3" y="18" width="12" height="12" rx="3" fill="${Y}" stroke="${K}" stroke-width="2"/><rect x="33" y="6" width="12" height="12" rx="3" fill="${Y}" stroke="${K}" stroke-width="2"/><rect x="33" y="30" width="12" height="12" rx="3" fill="${Y}" stroke="${K}" stroke-width="2"/></svg>`,
    deploy: `<svg viewBox="0 0 48 48"><path d="M12 39a8.5 8.5 0 0 1-1.6-16.9A13 13 0 0 1 35.6 18 9.6 9.6 0 0 1 36 39z" fill="${Y}"/><path d="M24 34V22M19 27l5-5 5 5" stroke="${K}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    idea: `<svg viewBox="0 0 48 48"><path d="M24 4a14 14 0 0 0-8.4 25.2c1.5 1.1 2.4 2.8 2.4 4.6V36h12v-2.2c0-1.8.9-3.5 2.4-4.6A14 14 0 0 0 24 4z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 41h10M21 45h6" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/><path d="M19 20l5 5 5-5M24 25v11" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    person: `<svg viewBox="0 0 48 48"><circle cx="24" cy="15" r="9" fill="${Y}" stroke="${K}" stroke-width="2.4"/><path d="M7 43c1-9.5 8-16 17-16s16 6.5 17 16z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    store: `<svg viewBox="0 0 48 48"><rect x="7" y="20" width="34" height="23" fill="#fff" stroke="${K}" stroke-width="2.4"/><rect x="20" y="29" width="9" height="14" fill="${Y}" stroke="${K}" stroke-width="2.2"/><path d="M4 6h40v10a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 43h42" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    company: `<svg viewBox="0 0 48 48"><rect x="8" y="5" width="22" height="38" rx="2" fill="${Y}" stroke="${K}" stroke-width="2.4"/><rect x="30" y="18" width="11" height="25" fill="#fff" stroke="${K}" stroke-width="2.4"/><path d="M14 13h3M21 13h3M14 20h3M21 20h3M14 27h3M21 27h3" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/><path d="M17 43v-7h4v7M3 43h42" stroke="${K}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
    school: `<svg viewBox="0 0 48 48"><path d="M24 14V4h9l-2.5 3.5L33 11h-9" fill="${Y}" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 23l19-10 19 10v20H5z" fill="${Y}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M19.5 43v-8a4.5 4.5 0 0 1 9 0v8" fill="#fff" stroke="${K}" stroke-width="2.4"/><path d="M10 30h4M34 30h4M3 43h42" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    hand: `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="5" fill="${Y}"/><path d="M14 20h20M14 28h12" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="36" r="8" fill="#fff" stroke="${K}" stroke-width="2.6"/><path d="M32.5 36l2.5 2.5 4.5-5" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
  };
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icons[el.dataset.icon] || ''; });

  // ---------- 나타나기, 숫자 올라가기 ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !still) {
    const targets = document.querySelectorAll('[data-rv], .pb, .cap, .box, .pcard, .feat li, .steps li, .flow li, .tl li, .figs, .vals li, .plist li, .valcard, .vm>div, .proc>li, .svcrow, .shotfig');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el, i) => {
      el.classList.add('rv');
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
      io.observe(el);
    });
    const counter = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      counter.unobserve(e.target);
      const el = e.target, end = Number(el.dataset.count), unit = el.querySelector('span'), t0 = performance.now();
      const step = now => {
        const k = Math.min((now - t0) / 1200, 1), v = Math.round(end * (1 - (1 - k) ** 3));
        el.firstChild.nodeValue = String(v);
        if (k < 1) requestAnimationFrame(step);
      };
      if (unit !== null || el.firstChild) requestAnimationFrame(step);
    }), { threshold: 0.4 });
    document.querySelectorAll('[data-count]').forEach(el => counter.observe(el));
  }

  // ---------- 문의 양식 ----------
  const form = document.getElementById('inquiry');
  if (form) {
    const msg = document.getElementById('msg');
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const f = id => document.getElementById(id).value.trim();
      const body = [`이름: ${f('q-name')}`, `소속: ${f('q-org')}`, `이메일: ${f('q-email')}`, `연락처: ${f('q-phone')}`, `문의 유형: ${f('q-type')}`, '', f('q-body')].join('\n');
      msg.classList.add('show');
      if (!CONFIG.email) {
        msg.textContent = '문의 이메일 주소를 준비하고 있어 아직 보낼 수 없습니다. 조금만 기다려 주세요.';
        return;
      }
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`[POSTRIX 문의] ${f('q-type')} - ${f('q-org') || f('q-name')}`)}&body=${encodeURIComponent(body)}`;
      msg.textContent = `메일 앱에서 내용을 확인하고 보내 주세요. 메일 앱이 열리지 않으면 ${CONFIG.email} 으로 직접 보내 주셔도 됩니다.`;
    });
  }
}
