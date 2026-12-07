# publishing-lab

퍼블리셔를 위한 Claude Code 실습 저장소입니다. 최종 결과물은 [`7-3/`](7-3/)의 「이지몰」 쇼핑몰입니다.

## 포트폴리오 소개

1. 가상의 쇼핑몰 「이지몰」의 메인과 겨울 기획전을 Figma 시안으로 퍼블리싱한 프로젝트입니다.
2. 빌드 도구 없이 시맨틱 HTML, BEM CSS, 바닐라 JS를 사용했고, 360 / 768 / 1280px에 맞춘 모바일 우선 반응형을 적용했습니다.
3. Figma 변수를 디자인 토큰 CSS로 옮겨 색·간격·글꼴을 한곳에서 관리합니다.
4. 모바일 메뉴, 빠른 보기 모달, 쿠폰 받기에 키보드 조작·포커스 관리·상태 알림을 구현했습니다.
5. Claude Code의 CLAUDE.md, Skill, Hook과 검사 스크립트로 작성부터 검수까지의 흐름을 자동화했습니다.

## 패키지 구성

### 챕터 폴더

폴더마다 해당 단계의 결과물이 독립적으로 들어 있습니다.

| 폴더 | 주제 |
|---|---|
| `1-3` ~ `1-4` | TodoList 만들기 |
| `2-1` ~ `2-4` | CLAUDE.md, 마크업 규칙, CSS 구조, 접근성 기준 |
| `3-1` ~ `3-4` | 구조 설계, 섹션 마크업, 시안 대조, 코드 검토 |
| `4-1` ~ `4-4` | Figma MCP, 디자인 토큰, 컴포넌트 마크업 |
| `5-1` ~ `5-4` | 반응형, 탭·메뉴, 모달, 동적 콘텐츠 접근성 |
| `6-1` ~ `6-4` | 검사 도구, 화면 확인 자동화, Skills, Hook |
| `7-1` ~ `7-3` | 새 시안 적용, 수동 검수, 산출물 전달 |

### 최종 결과물 (`7-3/`)

```
index.html      메인
event.html      겨울 기획전
css/            tokens.css, base.css, style.css
js/main.js      모바일 메뉴, 빠른 보기 모달, 쿠폰 받기
images/         로고, 배너, 상품 이미지
design/         시안 스크린샷과 메모
docs/           퍼블리싱 가이드, 설계표, 검수 보고서
scripts/        전체 검사, 접근성 검사, Lighthouse 검사
tests/          화면 검수
todo/           TodoList 접근성 실습
.claude/        Claude Code 설정, Hook, Skill
```

### npm 패키지

화면을 보는 데는 필요 없고 검사에만 씁니다.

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

```bash
git clone https://github.com/alikerock/publishing-lab.git
```

`7-3/index.html`을 VS Code Live Server로 엽니다.

### 검사하기

Node.js 22.22.2 이상의 22.x, 24.15 이상의 24.x, 또는 26 이상이 필요합니다.

```bash
cd publishing-lab/7-3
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

자세한 내용은 [퍼블리싱 가이드](7-3/docs/guide.md)를 참고하세요.
