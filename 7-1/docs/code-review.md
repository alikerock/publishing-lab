# 3-4 코드 검토 결과

> Claude Code의 자기 점검 목록과 직접 읽고 찾은 목록을 합친 결과입니다.

## 1. Claude Code 자기 점검 (CLAUDE.md 기준)

| 파일 | 위치 | 어긴 규칙 | 수정 |
|---|---|---|---|
| index.html | 메인 배너 section | 인라인 style 속성 금지 (`style="height:480px"`) | 삭제, 높이는 padding으로 |
| css/style.css | `.product__name` | 같은 선택자가 두 번 선언됨 (중복 CSS) | 하나로 합침 |
| index.html | 상품 목록 | 불필요한 래퍼 `div.products-wrap` | 삭제 |
| css/style.css | `.products-wrap .products-inner .product-list` | 선택자가 너무 깊음 | `.product-list`로 단순화 |

## 2. 직접 읽고 찾은 것 (AI가 놓친 것)

| 파일 | 위치 | 문제 | 수정 |
|---|---|---|---|
| index.html | 본문 시작 | 본문 바로가기 링크가 없음 (접근성 기준) | `a.skip-link` 추가 |
| index.html | 신상품 "더보기" | 무엇을 더 보는지 알 수 없는 링크 텍스트 | 숨김 텍스트 "신상품" 추가 |

## 3. 차이 메모

- AI는 규칙 문장에 직접 적힌 것(인라인 스타일, 중복)은 잘 찾았습니다.
- 규칙에 "왜"가 빠진 항목(링크 텍스트의 뜻, 건너뛰기 링크 위치)은 사람이 찾았습니다.
- 그래서 CLAUDE.md 접근성 기준에 건너뛰기 링크 문장이 들어가 있는지 다시 확인했습니다.
