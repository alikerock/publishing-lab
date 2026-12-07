# 자동 검사 결과 – 사람 판단 필요 항목

실행: `npm run check` (2026-12-07) · 대상: `index.html`, `css/`

| 검사 | 결과 |
|---|---|
| lint:html (html-validate) | 통과 (0건) |
| lint:css (stylelint) | 통과 (0건) — 아래 2건 수정 후 |
| test:a11y (axe, 360/768/1280px) | 위반 0건 |
| test:lighthouse (모바일) | 접근성 100 / 권장사항 100 |

`npm run check` 종합: **모두 통과**

## Lighthouse (`npm run test:lighthouse`, index.html, 모바일 기준)

| 항목 | 점수 |
|---|---|
| 접근성 | 100 |
| 권장사항 | 100 |

- 수정 전 권장사항 96점: `/favicon.ico` 404가 콘솔 오류로 잡힘 → `index.html`에 `<link rel="icon" href="data:,">` 추가해 요청 차단, 100점으로 개선


## 자동 수정한 항목

- `css/style.css:309` `calc(100cqw - 2px - 3.5rem)` → `0.125rem` (루트 16px 기준 동일 값)
- `css/style.css:471` `.quick__qty-btn`의 `height: 2.75rem` → `min-height: 2.75rem`

## 사람 확인 필요

1. **파비콘**: `data:,`로 요청만 막은 상태라 브라우저 탭에는 아이콘이 없음. 실제 서비스 전에는 시안의 파비콘으로 교체 필요.
2. **화면 확인**: 위 두 수정은 시각 변화가 거의 없으나 360/768/1280px에서 빠른 보기 버튼 위치(이미지 하단에서 3.5rem 위)와 수량 버튼 크기를 눈으로 확인.
3. **0.125rem 보정의 의도**: 이미지 테두리 2px 보정으로 추정. 사용자가 글꼴 크기를 키우면 보정도 함께 커짐. 이 보정이 필요한지 확인.

## 검사 한계

- Lighthouse는 접근성·권장사항 2개 카테고리만, 모바일 설정으로 index.html 초기 상태만 측정. 로컬 http-server로 서빙하므로 HTTPS 관련 항목은 localhost 예외로 통과함.
- axe는 `file://`로 로드한 초기 상태만 검사함. 모달, 드로어, 탭 등 열린 상태와 hover/focus 상태는 미검사 → 수동 확인 필요.
- `event.html`은 아직 없어 검사 대상에서 제외.
- 색 대비 자동 검사는 렌더링 결과만 확인하며, 그라디언트 위 글자는 axe가 "판단 불가"로 넘길 수 있음.
- `todo/`를 다시 만들면 검사 대상에 추가하고 규칙을 새로 확인해야 함.
