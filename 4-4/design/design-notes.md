# 시안 메모: 쇼핑몰 메인

> 4-2에서 Figma MCP로 「02 쇼핑몰 메인 / 쇼핑몰 메인 — PC 1280」 프레임을 한 번 읽어 정리했습니다.
> 스크린샷: design/screens/main.png
> 이후에는 Figma를 다시 읽지 말고 이 파일을 참고합니다.

## 영역 구조 (위에서 아래로)

| 영역 | 레이어 이름 | 주요 내용 |
|---|---|---|
| 헤더 | header | 높이 80, 아래 테두리 1px #e0e0e0, 로고 + GNB(간격 32) + 유틸(검색, 장바구니, 로그인) |
| 메인 배너 | hero | 위아래 여백 80, 좌우 40, 주황 그라디언트(#f15a2b → #f7934c) |
| 카테고리 | category-nav | 위 여백 40, 칩 간격 12, 칩 모서리 20 |
| 신상품 | section-new | 제목 24 Bold + 더보기, 상품 카드 4열, 간격 24 |
| 푸터 | footer | 배경 #f2f2f2, 여백 40 |

## 색상

| 이름 | 값 | 쓰임 |
|---|---|---|
| color/primary | #f15a2b | 로고, 배너, 큰 글자, 테두리 |
| color/primary-dark | #c2410c | 작은 주황 글자(세일, 할인율), 주황 버튼 배경 |
| color/text | #1f1f1f | 본문 |
| color/text-sub | #6b6b6b | 보조 글자, 정가 |
| color/bg | #ffffff | 배경 |
| color/bg-muted | #f2f2f2 | 이미지 자리, 푸터 |
| color/border | #e0e0e0 | 카드·헤더 테두리 |

## 글꼴

- Noto Sans KR (Regular 400, Medium 500, Bold 700)
- 배너 제목 40 Bold, 섹션 제목 24 Bold, 가격 18 Bold, 상품명 16 Medium, 보조 14 Regular

## 주요 간격

- 콘텐츠 좌우 여백 40 (1280 기준, 콘텐츠 폭 1200)
- 상품 카드: 폭 282, 간격 24, 모서리 12, 이미지 1:1, 정보 영역 좌우 16 · 아래 20
- 섹션 위아래 여백 40 / 80

## 3섹션에서 이미지로 읽은 값과 다른 점

| 항목 | 3섹션(이미지로 추정) | Figma 실제 값 |
|---|---|---|
| 주황색 | #f05a28 | #f15a2b |
| 테두리 | #e5e5e5 | #e0e0e0 |
| 본문 색 | #222 | #1f1f1f |
| 보조 글자 | #777 | #6b6b6b |
| 할인율 색 | 주황(#f05a28) | #c2410c (작은 글자용 진한 주황) |

---

# 시안 메모: 상품 카드 컴포넌트 (4-4)

> Figma 「Product Card」(node 2:39)를 한 번 읽어 정리했습니다. 변형: 기본 / 할인 / 품절 / 신상품.
> Figma 설명: 클래스 `.card`, 할인 `.card--sale`, 품절 `.card--soldout`. 4열 그리드 기준 폭 282, 간격 24, 모서리 12.

## 공통 구조

- 카드: 흰 배경, 테두리 1px `color/border`, 모서리 12(`radius-card`), 세로 배치, 요소 간격 12, 아래 여백 20
- 이미지(image): 1:1, 배경 `color/bg-muted`, 자리 글자 "상품 이미지" 14 `color/text-sub`
- 정보(info): 좌우 16, 간격 6. 상품명 16 Medium `color/text`, 가격 18 Bold `color/text`

## 변형별 차이

| 변형 | 차이 |
|---|---|
| 기본 | 상품명 + 가격 |
| 할인 | 이미지 왼쪽 위(12, 12)에 배지 "30%"(12 Bold 흰 글자, 배경 `primary-dark`, 모서리 4, 패딩 8×4). 가격 줄: "30%"(`primary-dark`) + 할인가, 그 아래 정가 14 Regular `text-sub` 취소선 |
| 품절 | 이미지 위 흰색 60% 덮개 + 가운데 "품절" 알약(배경 `text`, 흰 글자 14 Bold, 모서리 20, 패딩 16×8). 상품명·가격은 `text-sub` 색 |
| 신상품 | 배지 "NEW"(할인 배지와 같은 모양, 배경 `color/text`) |

## 구현 결정

- 클래스: `.card` + `.card--sale` / `.card--soldout` / `.card--new`, 요소 `card__media|img|badge|soldout|info|name|price|rate|origin`
- 정가는 `<del>`, 품절 안내는 `.blind` 텍스트(보이는 "품절" 라벨은 `aria-hidden`)
- 토큰에 없는 값(그대로 사용): 12px 간격, 6px 간격, 20px 아래 여백, 배지 모서리 4px, 알약 모서리 20px, 12px 글자, 흰 덮개 60%(`color-mix`로 `--color-bg` 사용)
- 예시: docs/components.html
