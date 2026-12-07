# 기획전 문서 구조 설계표 (event.html)

> 7-1에서 design/event-notes.md를 바탕으로 만든 구조입니다. 코드는 아직 없습니다.
> 「확인 필요」 항목을 정한 뒤 이 표를 기준으로 마크업합니다.

## 영역

| 영역 | 태그 · 클래스 | 제목 | 비고 |
|---|---|---|---|
| 본문 바로가기 | a.skip-link | - | body의 첫 요소 |
| 헤더 | header.header | 없음 | 메인과 같은 구조. 로고는 제목이 아닌 `p.header__logo` > a > img alt="이지몰" |
| 주 메뉴 | nav.gnb (aria-label="주 메뉴") | 없음 | ul > li > a, 「기획전」에 aria-current="page" |
| 유틸 메뉴 | ul.header__util | 없음 | 검색, 장바구니, 로그인 |
| 본문 | main#main | - | 아래 4개 section |
| 배너 | section.promo | **h1** 따뜻한 겨울 준비 기획전 | WINTER FESTA, 기간 문구는 p. 사진은 CSS 배경(장식) |
| 쿠폰 | section.coupons | h2 기획전 전용 쿠폰 | 안내 p + ul.coupons__list > li.coupon 3개 |
| 기획 상품 | section.promo-products | h2 기획 상품 | "총 8개"는 h2 밖의 p. ul.card-list > li.card 8개 |
| 유의 사항 | section.notice | h2 유의 사항 | ul > li 4개. "·"는 글자로 쓰지 않고 CSS로 표시 |
| 푸터 | footer.footer | 없음 | 메인과 같은 구조(address) |

## 제목 계층

```
h1 따뜻한 겨울 준비 기획전
├─ h2 기획전 전용 쿠폰
├─ h2 기획 상품
└─ h2 유의 사항
```

- 메인은 로고가 h1이지만, 기획전은 페이지 주제인 배너 제목을 h1로 합니다.
- 쿠폰 이름과 상품명은 메인과 같은 원칙으로 제목이 아닌 p로 둡니다.
- 시안에서 유의 사항 제목은 16px이지만 문서 단계는 h2입니다.

## 쿠폰 카드

```
li.coupon (.coupon--received)
├─ div.coupon__info
│   ├─ p.coupon__value      10%
│   ├─ p.coupon__name       겨울 기획전 전용 쿠폰
│   └─ p.coupon__condition  5만원 이상 구매 시 · 12월 31일까지
└─ button.coupon__button    쿠폰 받기 + span.blind(쿠폰 이름)
output.blind                발급 결과 알림, 목록 밖에 1개
```

| 항목 | 설계 |
|---|---|
| 버튼 이름 | 「쿠폰 받기」가 반복되므로 숨김 글자로 쿠폰 이름을 덧붙임 |
| 받기 동작 | `.coupon--received` 추가, 문구를 「받기 완료」로 변경, `aria-disabled="true"` 설정 후 재클릭 무시 |
| 비활성 방식 | `disabled`는 누른 직후 포커스를 잃을 수 있어 `aria-disabled` 사용. 처음부터 「받음」인 카드도 같은 방식 |
| 알림 | output 영역(기본 역할 status)에 "겨울 기획전 전용 쿠폰을 받았습니다." |
| 저장 | 새로고침하면 처음 상태로 돌아감(서버 없음) |

## 상품 카드

기존 `.card` 컴포넌트(css/style.css, docs/components.html)를 다시 씁니다.

```
li.card (.card--sale | .card--new | .card--soldout)
└─ a (href="#item-번호")
    ├─ div.card__media   img.card__img + span.card__badge 또는 div.card__soldout
    └─ div.card__info
        ├─ p.card__name
        ├─ p.card__price   span.card__rate + 판매가
        └─ del.card__origin
```

- 상품 사진이 없으므로 자리 이미지를 쓰고 `alt=""`로 둡니다(상품명이 바로 아래에 있음).
- 할인율 배지는 가격 줄의 "30%"와 같은 내용이라 `aria-hidden="true"`로 두 번 읽히지 않게 합니다.
- 정가·판매가는 숨김 글자("정가", "판매가")로 구분합니다.
- 품절은 「품절」 라벨이 글자로 읽히게 둡니다.
- 모바일 카드 폭(156)에서 긴 가격이 넘치지 않도록 가격 줄은 줄바꿈을 허용합니다.
- 링크 전체를 감싸는 스타일과 숨김 처리는 기존 `.card`에 없어 추가해야 합니다.

## 반응형

| 항목 | ~767px | 768px~ | 1280px~ |
|---|---|---|---|
| 헤더 | 서랍 메뉴 | 메뉴 노출 | 메인과 같음 |
| 배너 | 왼쪽 정렬, h1 28 | 왼쪽 정렬, h1 28 | 가운데 정렬, h1 40 |
| 쿠폰 목록 | 1열 | 2열 (시안 없음, 제안) | 3열 |
| 상품 목록 | 2열, 간격 16 | 3열, 간격 24 (시안 없음, 제안) | 4열 |
| 섹션 위아래 여백 | 40 | 40 | 64 |

- 768px에서 쿠폰을 3열로 놓으면 칸이 약 224px라 이름·조건이 심하게 줄바꿈됩니다.
- `.card-list`는 지금 768px에서 2열이므로, 3열은 메인 상품 목록에 맞추려는 제안입니다.

## 파일

| 파일 | 할 일 |
|---|---|
| event.html | 새로 만듦 |
| css/style.css | promo, coupons, coupon, promo-products, notice 추가, card 보완 |
| css/tokens.css | `--space-64`, `--color-promo-bg` 추가함 |
| js/main.js | 쿠폰 받기 추가 (모바일 메뉴 코드는 그대로 동작) |
| images/event-banner.jpg | 저장해 둠 |

## 결정 사항

| 번호 | 내용 | 결정 |
|---|---|---|
| 1 | 메뉴 「기획전」 / 「세일」 | 두 페이지 모두 「기획전」(event.html) |
| 2 | 헤더·푸터 차이 | 메인과 똑같이 사용 |
| 3 | 토큰에 없는 64px, #2e1f17 | `--space-64`, `--color-promo-bg` 추가 |
| 4 | WINTER FESTA 대비 미달 | 흰색 글자 |

## 확인 필요

| 번호 | 내용 | 제안 |
|---|---|---|
| 5 | 상품 사진 없음 | images/no-image.png 사용 |
| 6 | 배너 "최대 50%" / 상품은 모두 30% | 시안 문구 유지, 기획 담당자에게 확인 |
