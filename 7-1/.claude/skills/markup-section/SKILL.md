---
name: markup-section
description: 시안의 섹션 하나를 CLAUDE.md 규칙대로 마크업하고 확인한 뒤 커밋할 때 사용
---

# 섹션 마크업

## 입력
- 섹션 이름 (예: "쿠폰 영역")
- 구조 설계표 (docs/structure.md 또는 docs/event-structure.md)
- 시안 메모와 스크린샷 (design/ 폴더). Figma를 다시 읽지 않는다.

## 절차
1. 설계표에서 해당 섹션의 태그와 제목을 확인해 보여 주기 (코드 없이)
2. 해당 섹션만 마크업. 다른 섹션은 건드리지 않기
3. 스타일은 css/style.css에 블록 단위로 추가. 값은 css/tokens.css 변수만
4. 이미 있는 컴포넌트(.card, .coupon, .btn)가 있으면 새로 만들지 말고 재사용
5. `npm run lint:html`, `npm run lint:css` 실행
6. 360 / 768 / 1280px에서 시안과 비교한 차이를 목록으로 보고
7. 사용자가 확인하면 "섹션 이름: 마크업" 메시지로 커밋

## 출력
- 바뀐 파일 목록과 추가한 태그 구조 요약
- 시안과 다른 점 목록

## 하지 말 것
- 여러 섹션을 한 번에 만들기
- 인라인 style, ID 선택자, !important
- 시안에 없는 요소를 묻지 않고 추가하기
