/* POSTRIX 공통 스크립트: 상단 바, 하단, 슬라이더, 그림, 문의 양식 */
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

  // ---------- 상단 바 ----------
  const menu = [
    { key: 'home', label: '홈', href: 'index.html' },
    { key: 'about', label: '회사 소개', items: [
      ['about', '회사 개요', 'about/index.html'],
      ['about-greeting', '대표 인사말', 'about/greeting.html'],
      ['about-ceo', '대표 경력', 'about/ceo.html'],
      ['about-history', '연혁', 'about/history.html']
    ]},
    { key: 'services', label: '서비스', items: [
      ['services', '서비스 전체', 'services/index.html'],
      ['', '웹사이트 제작', 'services/index.html#web'],
      ['', '업무 자동화 시스템', 'services/index.html#automation'],
      ['', '응용 소프트웨어 개발', 'services/index.html#software']
    ]},
    { key: 'portfolio', label: '포트폴리오', href: 'portfolio/index.html' },
    { key: 'contact', label: '문의', href: 'contact/index.html' }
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
        <p>학교와 기관의 반복 업무를 웹으로 옮기는 소프트웨어 개발사. 상담부터 개발, 인수인계까지 끝까지 책임집니다.</p></div>
      ${col('회사 소개', [['회사 개요', 'about/index.html'], ['대표 인사말', 'about/greeting.html'], ['대표 경력', 'about/ceo.html'], ['연혁', 'about/history.html']])}
      ${col('서비스', [['웹사이트 제작', 'services/index.html#web'], ['업무 자동화 시스템', 'services/index.html#automation'], ['응용 소프트웨어 개발', 'services/index.html#software']])}
      ${col('포트폴리오', [['전체 사례', 'portfolio/index.html'], ['노트북 대여·관리 포털', 'portfolio/school-laptop.html']])}
      ${col('문의', [['프로젝트 문의', 'contact/index.html'], ['개인정보 처리방침', 'privacy.html']])}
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

  const folder = `<svg viewBox="0 0 300 250" aria-hidden="true">
    <defs>
      <linearGradient id="fy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe37f"/><stop offset="1" stop-color="#ffbb10"/></linearGradient>
      <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8b400"/><stop offset="1" stop-color="#e08f00"/></linearGradient>
      <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cb7ff"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
    </defs>
    <g stroke="#ffc928" stroke-width="6" stroke-linecap="round"><line x1="248" y1="40" x2="260" y2="16"/><line x1="264" y1="58" x2="288" y2="46"/><line x1="232" y1="30" x2="234" y2="6"/></g>
    <path d="M20 62q0-12 12-12h72q8 0 12 8l8 12h120q12 0 12 12v128q0 12-12 12H32q-12 0-12-12z" fill="url(#fb)"/>
    <g transform="rotate(-9 125 95)"><rect x="66" y="28" width="112" height="132" rx="9" fill="#fff"/>
      <path d="M84 58l7 7 14-15M84 90l7 7 14-15" stroke="#22b35e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="114" y="54" width="48" height="7" rx="3.5" fill="#e4e7ec"/><rect x="114" y="86" width="40" height="7" rx="3.5" fill="#e4e7ec"/><rect x="84" y="118" width="78" height="7" rx="3.5" fill="#eef0f3"/></g>
    <g transform="rotate(7 190 100)"><rect x="134" y="38" width="110" height="122" rx="9" fill="#fff"/>
      <rect x="146" y="54" width="86" height="62" rx="6" fill="#dceafe"/><circle cx="214" cy="70" r="7" fill="#fbbf24"/>
      <path d="M146 116l26-30 18 18 14-13 28 25z" fill="#3b82f6"/><rect x="146" y="128" width="60" height="7" rx="3.5" fill="#e4e7ec"/></g>
    <rect x="44" y="96" width="32" height="32" rx="4" fill="#f9a8d4" transform="rotate(-14 60 112)"/>
    <rect x="56" y="128" width="26" height="26" rx="4" fill="#93c5fd" transform="rotate(8 69 141)"/>
    <path d="M8 114q-2-12 10-12h252q12 0 10 12l-14 106q-2 12-14 12H34q-12 0-14-12z" fill="url(#fy)"/>
    <path d="M22 110h246" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
    <line x1="242" y1="206" x2="270" y2="234" stroke="#2b2b30" stroke-width="15" stroke-linecap="round"/>
    <circle cx="214" cy="176" r="40" fill="url(#mg)" stroke="#fff" stroke-width="8"/>
    <path d="M190 160a30 30 0 0 1 22-14" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="210" cy="172" r="12" stroke="#fff" stroke-width="5" fill="none"/><path d="M219 181l10 10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </svg>`;

  const mui = () => `<div class="mui" aria-hidden="true">
    <div class="top">POSTRIX<i></i></div>
    <h5>내 대여</h5>
    <div class="card"><small>대여 중인 노트북</small><b>12번</b><small>반납 예정 12월 18일</small><span>반납 신청</span></div>
    <div class="row"><div><b>교과 대여</b><small>3~4교시</small></div><span class="chip">승인</span></div>
    <div class="row"><div><b>가정 대여</b><small>12.22 ~ 12.26</small></div><span class="chip w">대기</span></div>
  </div>`;
  document.querySelectorAll('[data-ui]').forEach(el => { el.innerHTML = ui(); });
  document.querySelectorAll('[data-ui-m]').forEach(el => { el.innerHTML = mui(); });
  document.querySelectorAll('[data-folder]').forEach(el => { el.innerHTML = folder; });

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
    hand: `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="5" fill="${Y}"/><path d="M14 20h20M14 28h12" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="36" r="8" fill="#fff" stroke="${K}" stroke-width="2.6"/><path d="M32.5 36l2.5 2.5 4.5-5" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
  };
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icons[el.dataset.icon] || ''; });

  // ---------- 히어로 슬라이더 ----------
  const hero = document.querySelector('.hero');
  if (hero && hero.querySelector('.slides')) {
    const slides = [...hero.querySelectorAll('.slide')];
    const dots = hero.querySelector('.dots');
    dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="${i + 1}번째 소개 보기"></button>`).join('');
    const db = [...dots.children];
    let cur = 0, timer = null;
    const show = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, j) => { s.classList.toggle('on', j === cur); s.setAttribute('aria-hidden', j !== cur); s.inert = j !== cur; });
      db.forEach((d, j) => { d.classList.toggle('on', j === cur); d.setAttribute('aria-current', j === cur); });
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = () => { if (!calm) { clearInterval(timer); timer = setInterval(() => show(cur + 1), 7000); } };
    const stop = () => clearInterval(timer);
    db.forEach((d, i) => d.addEventListener('click', () => { show(i); play(); }));
    hero.querySelector('.pv').addEventListener('click', () => { show(cur - 1); play(); });
    hero.querySelector('.nx').addEventListener('click', () => { show(cur + 1); play(); });
    hero.addEventListener('mouseenter', stop); hero.addEventListener('mouseleave', play);
    hero.addEventListener('focusin', stop); hero.addEventListener('focusout', play);
    hero.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { show(cur - 1); } if (e.key === 'ArrowRight') { show(cur + 1); } });
    show(0); play();
  }

  // ---------- 포트폴리오 띠 슬라이더 ----------
  document.querySelectorAll('.pf').forEach(pf => {
    const track = pf.querySelector('.track');
    const go = d => track.scrollBy({ left: d * track.clientWidth, behavior: 'smooth' });
    const wrapAround = d => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (d > 0 && track.scrollLeft >= max) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (d < 0 && track.scrollLeft <= 2) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else go(d);
    };
    pf.querySelector('.pv')?.addEventListener('click', () => wrapAround(-1));
    pf.querySelector('.nx')?.addEventListener('click', () => wrapAround(1));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') wrapAround(-1); if (e.key === 'ArrowRight') wrapAround(1); });
  });

  // ---------- 나타나기, 숫자 올라가기 ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !still) {
    const targets = document.querySelectorAll('[data-rv], .card, .box, .pcard, .feat li, .steps li, .flow li, .tl li, .figs, .ba .side, .nums, .feature .vis, .svcrow, .shotfig');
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
