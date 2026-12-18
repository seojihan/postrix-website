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

  // ---------- 상단 바 ----------
  const menu = [
    { key: 'home', label: '홈', href: 'index.html' },
    { key: 'about', label: '회사 소개', items: [
      ['about', '회사 개요', 'about/index.html'],
      ['about-greeting', '대표 인사말', 'about/greeting.html'],
      ['about-values', '비전·핵심 가치', 'about/values.html'],
      ['about-ceo', '대표 경력', 'about/ceo.html'],
      ['about-history', '연혁', 'about/history.html']
    ]},
    { key: 'services', label: '사업 분야', items: [
      ['services', '사업 분야 전체', 'services/index.html'],
      ...SERVICES.map(([id, l]) => ['', l, 'services/index.html#' + id]),
      ['services-process', '진행 절차', 'services/process.html']
    ]},
    { key: 'portfolio', label: '포트폴리오', href: 'portfolio/index.html' },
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
    <a class="logo" href="${u('index.html')}" aria-label="POSTRIX 홈으로"><img src="${u('assets/img/logo.svg')}" alt=""><span>POSTRIX</span></a>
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
      <div class="about"><a class="logo" href="${u('index.html')}"><img src="${u('assets/img/logo.svg')}" alt=""><span>POSTRIX</span></a>
        <p>고객의 목소리에 귀 기울이고 신뢰를 지키는 소프트웨어 개발사. 업무 자동화부터 SaaS 개발, 사이트 운영까지 맡습니다.</p></div>
      ${col('회사 소개', [['회사 개요', 'about/index.html'], ['대표 인사말', 'about/greeting.html'], ['비전·핵심 가치', 'about/values.html'], ['대표 경력', 'about/ceo.html'], ['연혁', 'about/history.html']])}
      ${col('사업 분야', [...SERVICES.map(([id, l]) => [l, 'services/index.html#' + id]), ['진행 절차', 'services/process.html']])}
      ${col('포트폴리오', [['전체 프로젝트', 'portfolio/index.html'], ['학교 노트북 대여·관리 프로그램', 'portfolio/school-laptop.html'], ['포스트릭스 공식 홈페이지', 'portfolio/index.html#homepage']])}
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
    <div class="sb"><div class="lg"><img src="${u('assets/img/logo.svg')}" alt="">POSTRIX</div><i>홈</i><i class="on">승인 관리</i><i>대여 기록</i><i>노트북 현황</i><i>알림</i></div>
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
