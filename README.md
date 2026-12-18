# POSTRIX(포스트릭스) 회사 홈페이지

빌드 과정이 없는 정적 사이트입니다. `public` 폴더가 사이트 전체입니다.

## 페이지

| 주소 | 파일 |
| --- | --- |
| 홈 | public/index.html |
| 회사 개요 / 대표 인사말 / 비전·핵심 가치 / 대표 경력 / 연혁 | public/about/index.html, greeting.html, values.html, ceo.html, history.html |
| 사업 분야 / 진행 절차 | public/services/index.html (#automation, #system, #saas, #web, #extension, #operation), process.html |
| 포트폴리오 / 노트북 관리 프로그램 사례 | public/portfolio/index.html, school-laptop.html |
| 프로젝트 문의 / 자주 묻는 질문 | public/contact/index.html, faq.html |
| 개인정보 처리방침, 404 | public/privacy.html, public/404.html |

상단 바와 하단은 `public/assets/js/site.js`가 모든 페이지에 그립니다. 메뉴를 바꾸려면 그 파일의 `menu`만 고치면 됩니다.

## 회사 정보 채우기

`public/assets/js/site.js` 맨 위 `CONFIG`의 `bizNo`(사업자등록번호), `address`(주소), `email`(문의 이메일)을 채우면 하단, 회사 개요, 문의, 개인정보 처리방침에 한꺼번에 반영됩니다. 비어 있으면 "준비 중"으로 보입니다. 문의 양식은 `email`이 채워져야 메일 앱으로 보내집니다.

대표 경력의 학력·수상·자격은 `public/about/ceo.html`에서 "준비 중"을 바꾸세요. 학교 이름은 학교 동의를 받은 뒤 `인천 소재 고등학교`를 바꾸세요.

## 확인과 배포

- GitHub Pages: `main`에 올리면 `.github/workflows/pages.yml`이 `public` 폴더를 https://seojihan.github.io/postrix-website/ 에 배포합니다. 저장소 Settings → Pages의 Source가 GitHub Actions여야 합니다.
- 404.html은 GitHub Pages 주소(`/postrix-website/`) 기준으로 경로가 적혀 있습니다. 자체 도메인을 연결하면 `/postrix-website/`를 `/`로 바꾸세요.
- 미리보기: `npx serve public`
- Cloudflare Workers: `npx wrangler deploy` (wrangler.jsonc 사용, 없는 주소는 404.html)
- Vercel: 루트 디렉터리를 `public`으로 지정
