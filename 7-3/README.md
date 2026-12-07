# 이지몰 쇼핑몰 퍼블리싱

## 포트폴리오 소개

1. 가상의 쇼핑몰 「이지몰」의 메인과 겨울 기획전을 Figma 시안으로 퍼블리싱한 실습 프로젝트입니다.
2. 빌드 도구 없이 시맨틱 HTML, BEM CSS, 바닐라 JS로 만들고, 360 / 768 / 1280px에 맞춘 모바일 우선 반응형을 적용했습니다.
3. 색·간격·글꼴은 Figma 변수에서 가져온 디자인 토큰으로 관리합니다(시안에 없는 값은 토큰으로 추가).
4. 모바일 메뉴, 빠른 보기 모달, 쿠폰 받기에 키보드 조작·포커스 관리·상태 알림을 구현했고, 자동 접근성 위반 0건과 Lighthouse 접근성 100점을 확인했습니다.
5. Claude Code의 작업 규칙(CLAUDE.md), Skill, Hook과 검사 스크립트를 묶어 작성부터 검수까지의 흐름을 자동화했습니다.

## 패키지 구성

### 폴더

```
index.html      메인
event.html      겨울 기획전
css/            tokens.css(디자인 변수), base.css(기본), style.css(컴포넌트)
js/main.js      모바일 메뉴, 빠른 보기 모달, 쿠폰 받기
images/         로고, 배너, 상품 이미지
design/         시안 스크린샷과 메모
docs/           퍼블리싱 가이드, 설계표, 검수 보고서
scripts/        전체 검사, 접근성 검사, Lighthouse 검사
tests/          화면 검수
todo/           TodoList 접근성 실습 (쇼핑몰과 별개)
.claude/        Claude Code 설정, Hook, Skill
```

### npm 패키지

화면을 보는 데는 필요 없고, 검사에만 씁니다.

| 패키지 | 용도 |
|---|---|
| `html-validate` | HTML 유효성 검사 |
| `stylelint` | CSS 규칙 검사 |
| `@axe-core/puppeteer` | 자동 접근성 검사 |
| `lighthouse` | 접근성·권장사항 점수 |
| `puppeteer` | 검사용 브라우저, 화면 캡처 |
| `http-server` | 검사용 로컬 서버 |

## 실행 방법

### 화면 보기

`index.html`을 VS Code Live Server로 엽니다.

### 검사하기

Node.js 22.22.2 이상의 22.x, 24.15 이상의 24.x, 또는 26 이상이 필요합니다.

```bash
npm install      # 처음 한 번
npm run check    # 전체 검사
```

| 명령 | 내용 |
|---|---|
| `npm run lint:html` | HTML 유효성 |
| `npm run lint:css` | CSS 규칙 |
| `npm run test:a11y` | 접근성 (360 / 768 / 1280px) |
| `npm run test:lighthouse` | Lighthouse 모바일 (8089 포트 사용) |
| `npm run test:screen` | 가로 스크롤 확인, `capture/`에 화면 저장 |

## 문서

- [퍼블리싱 가이드](docs/guide.md): 토큰, 컴포넌트, JS 동작, 남은 항목
- [접근성 검수 보고서](docs/review.md)

자동 검사는 처음 열린 화면만 확인합니다. 링크 주소와 장바구니 담기는 구현되어 있지 않으며, 남은 접근성 항목은 [가이드의 8장](docs/guide.md#8-남은-항목)에 있습니다.
