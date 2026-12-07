# 이지몰 퍼블리싱 가이드

결과물을 넘겨받는 개발자·유지보수 담당자용 문서입니다. 현재 코드를 기준으로 씁니다.

**연동 전에 꼭 확인할 것**

- 메인의 **카테고리는 필터가 아니라 링크**입니다. 지금은 `href="#"`이므로 실제 주소를 넣어야 합니다. ([6.4](#64-카테고리-링크))
- 빠른 보기 모달은 **`li.product`의 `data-id`**로 상품을 구분합니다. 상품을 출력할 때 꼭 넣으세요. ([6.2](#62-빠른-보기-모달-indexhtml))
- 상품 카드는 메인·기획전 모두 **링크에 상품명만** 넣고 CSS로 클릭 영역을 카드 전체로 넓힙니다. ([4.4](#44-메인-상품-category-products-product), [4.7](#47-상품-카드-card--기획전))

## 1. 현재 상태

작성일: 2026-12-07 · 실행: `npm run check` · 종합 **모두 통과**

| 검사 | 결과 |
|---|---|
| `lint:html` | 통과 |
| `lint:css` | 통과 |
| `test:a11y` (index, event × 360/768/1280px) | 위반 0건 |
| `test:lighthouse` (index, event, 모바일) | 접근성 100 / 권장사항 100 |
| `test:screen` (index, event × 360/768/1280px) | 가로 스크롤 0건 |

자동 검사 통과가 문제 없음을 뜻하지는 않습니다. 열린 메뉴·모달, 포커스 표시, 그라디언트 위 글자 대비, 글자 확대는 자동 검사 범위 밖입니다. [8. 남은 항목](#8-남은-항목)을 함께 보세요.

## 2. 폴더 구조

정적 HTML/CSS/JS이고 빌드 단계가 없습니다. npm은 검사 도구에만 씁니다.

```
index.html            메인
event.html            겨울 기획전
css/
  tokens.css          디자인 변수
  base.css            리셋, 기본 요소, 포커스 표시, .blind, .skip-link
  style.css           컴포넌트와 반응형
js/main.js            모바일 메뉴, 빠른 보기 모달, 쿠폰 받기
images/               logo.svg, event-banner.jpg, no-image.png,
                      item-101~108.jpg(+@2x), item-201~208.jpg
design/               시안 스크린샷과 메모
docs/                 설계표, components.html(카드 예시), 검수 보고서, 이 문서
scripts/              check.mjs, a11y.mjs, lighthouse.mjs
tests/                screens.cjs(화면 검수), a11y.cjs(현재 안 씀)
capture/              화면 검수 캡처 (test:screen이 만듦, 저장소에는 넣지 않음)
.claude/              Claude Code 설정, 저장 후 lint Hook, Skill
.htmlvalidate.json    HTML 검사 규칙
.stylelintrc.json     CSS 검사 규칙
CLAUDE.md             마크업·CSS·접근성 규칙
```

서비스 화면에 필요 없는 것: `todo/`(별도 TodoList 접근성 실습), `_MCP_대체자료/`, `7-3 산출물 정리와 전달.txt`.

CSS는 `tokens.css` → `base.css` → `style.css` 순서로 불러옵니다. `main.js`는 `body` 끝에서 불러옵니다. 글꼴(Noto Sans KR)은 Google Fonts를 씁니다.

## 3. 디자인 토큰

`css/tokens.css`의 `:root` 변수입니다. ★은 Figma 변수에 아직 없는 값입니다.

### 색

| 변수 | 값 | 용도 |
|---|---|---|
| `--color-primary` | `#f15a2b` | 큰 글자(24px 이상), 테두리, 장식 |
| `--color-primary-dark` | `#c2410c` | 작은 주황 글자, 버튼 배경, 포커스 표시 |
| `--color-text` | `#1f1f1f` | 본문 글자, 선택된 칩 배경 |
| `--color-text-sub` | `#6b6b6b` | 보조 글자 |
| `--color-bg` | `#fff` | 배경, 어두운 배경 위 글자 |
| `--color-bg-muted` | `#f2f2f2` | 푸터, 유의 사항, 이미지 자리 |
| `--color-border` | `#e0e0e0` | 테두리 |
| `--color-error` | `#d93025` | 오류 (현재 `style.css`에서 안 씀) |
| `--color-backdrop` ★ | `rgb(0 0 0 / 0.5)` | 모달 배경막 |
| `--color-dim` ★ | `rgb(0 0 0 / 0.7)` | 모바일 메뉴 뒤 막 |
| `--color-promo-bg` ★ | `#2e1f17` | 기획전 PC 배너 바탕 |
| `--gradient-hero` ★ | `#f15a2b` → `#f7934c` | 메인 배너 (768px~) |
| `--gradient-promo` ★ | `#2b211d` → `#5a3426` | 기획전 배너 (~1279px) |

### 간격과 모서리

| 변수 | 값 | 주 용도 |
|---|---|---|
| `--space-8` | 0.5rem | 작은 간격 |
| `--space-16` | 1rem | 기본 간격, 모바일 좌우 여백 |
| `--space-24` | 1.5rem | 태블릿 좌우 여백, 목록 간격 |
| `--space-32` ★ | 2rem | 모달 안쪽 여백 |
| `--space-40` | 2.5rem | PC 좌우 여백, 섹션 여백 |
| `--space-56` ★ | 3.5rem | 모바일·태블릿 섹션·배너 여백 |
| `--space-64` ★ | 4rem | 기획전 PC 섹션 여백 |
| `--space-80` | 5rem | PC 배너·섹션 여백 |
| `--radius-sm` | 0.5rem | 버튼, 입력 |
| `--radius-card` | 0.75rem | 카드, 쿠폰 |
| `--radius-lg` ★ | 1rem | 모달 |

### 글꼴

| 변수 | 값 | 주 용도 |
|---|---|---|
| `--font-family-base` | Noto Sans KR, Malgun Gothic, sans-serif | 전체 |
| `--font-size-xs` ★ | 0.75rem | 배지, 모바일·태블릿 푸터 |
| `--font-size-small` | 0.875rem | 보조 글자 |
| `--font-size-body` | 1rem | 본문 |
| `--font-size-price` | 1.125rem | 가격 |
| `--font-size-lg` ★ | 1.25rem | 모바일·태블릿 섹션 제목 |
| `--font-size-title` | 1.5rem | PC 섹션 제목, 모달 제목 |
| `--font-size-xl` ★ | 1.75rem | 모바일·태블릿 배너 제목, 쿠폰 혜택 |
| `--font-size-hero` | 2.5rem | PC 배너 제목 |

### 사용법

```css
.example {
  padding: var(--space-16);
  font-size: var(--font-size-small);
  color: var(--color-primary-dark);
  border-radius: var(--radius-sm);
}
```

- 색은 `tokens.css` 밖에서 hex, `rgb()`, `hsl()`, 색 이름을 쓰면 `lint:css`가 실패합니다. (select 화살표의 data URI 안 색은 검사에 걸리지 않습니다.)
- `font-size`는 변수나 `rem`만, `height`는 `auto`·`100%`·`1px`·`0`·`inherit`만 허용합니다.
- 작은 주황 글자에는 `--color-primary`를 쓰지 마세요. 흰 배경 대비가 본문 기준(4.5:1)에 못 미칩니다.
- 새 값은 `tokens.css`에 추가하고 Figma 변수 추가를 요청합니다.

## 4. 컴포넌트와 사용 예

클래스는 BEM(`block__element--modifier`)입니다. 예시의 SVG와 반복 항목은 줄였습니다.

### 4.1 공통

| 클래스 | 역할 |
|---|---|
| `.inner` | 최대 폭 80rem, 가운데 정렬, 좌우 여백 `--gutter` |
| `.blind` | 화면에서 숨기고 스크린 리더에는 읽힘 |
| `.skip-link` | 본문 바로가기. `body`의 첫 요소, 대상은 `main#main` |
| `.btn`, `.btn--primary`, `.btn--outline` | 버튼·버튼 모양 링크 |

```html
<button class="btn btn--primary" type="button">장바구니 담기</button>
<a class="btn btn--outline" href="#">상세 보기</a>
```

### 4.2 헤더, 주 메뉴, 푸터

| 블록 | 요소 | 변형·상태 |
|---|---|---|
| `.header` | `__inner` `__menu-btn` `__logo` `__util` `__link` `__label` `__badge` | `__util-item--pc`(768px~만 표시) |
| `.gnb` | `__close` `__list` `__link` | `.gnb--open`(서랍 열림), `__link--point`(강조), `__item--util`(~767px만 표시) |
| `.dim` | - | `.dim--show` |
| `.footer` | `__logo` `__info` | - |

```html
<button class="header__menu-btn" type="button" aria-expanded="false" aria-controls="gnb">
  <svg aria-hidden="true" focusable="false">…</svg>
  <span class="blind">메뉴</span>
</button>
<nav class="gnb" id="gnb" aria-label="주 메뉴">
  <button class="gnb__close" type="button">…<span class="blind">메뉴 닫기</span></button>
  <ul class="gnb__list">
    <li><a class="gnb__link gnb__link--point" href="event.html">기획전</a></li>
    <li class="gnb__item--util"><a class="gnb__link" href="#login">로그인</a></li>
  </ul>
</nav>
<!-- header 바깥 -->
<div class="dim"></div>
```

- 현재 페이지의 메뉴 링크에는 `aria-current="page"`를 붙입니다. (`event.html` 참고)
- 페이지당 `h1`은 하나입니다. 메인은 로고가 `h1`, 기획전은 로고가 `p`이고 배너 제목이 `h1`입니다.

### 4.3 배너 (`.hero`, `.promo`)

| 블록 | 요소 | 페이지 |
|---|---|---|
| `.hero` | `__inner` `__eyebrow` `__title` `__desc` `__cta` | 메인 |
| `.promo` | `__inner` `__eyebrow` `__title` `__desc` | 기획전 |

```html
<section class="hero" aria-labelledby="hero-title">
  <div class="inner hero__inner">
    <p class="hero__eyebrow">WINTER SALE</p>
    <h2 class="hero__title" id="hero-title">겨울 시즌 최대 50%</h2>
    <p class="hero__desc">12월 31일까지 아우터·니트 전 품목</p>
    <a class="hero__cta" href="event.html">기획전 보러 가기</a>
  </div>
</section>
```

`.promo`의 배경 사진은 CSS에서 `images/event-banner.jpg`를 불러옵니다. 1279px 이하의 불투명도 0.32는 글자 대비를 위한 값이니 올리지 마세요.

### 4.4 메인 상품 (`.category`, `.products`, `.product`)

| 블록 | 요소 | 상태 |
|---|---|---|
| `.products` | `__head` `__title` `__more` | - |
| `.category` | `__list` `__tab` `__panel` | `__tab[aria-current="true"]`(현재 카테고리 모양) |
| `.product-list` | - | 2 / 3 / 4열 |
| `.product` | `__name` `__link` `__price` `__rate` `__media` `__img` `__quick` | - |

```html
<li class="product" data-id="103">
  <h3 class="product__name"><a class="product__link" href="#item-103">다운 숏 패딩</a></h3>
  <p class="product__price"><span class="product__rate">30%</span> 111,300원 <del><span class="blind">정가</span> 159,000원</del></p>
  <picture class="product__media">
    <source media="(max-width: 1279px)" srcset="images/item-103@2x.jpg">
    <img class="product__img" src="images/item-103.jpg" alt="" width="280" height="280">
  </picture>
  <button class="product__quick" type="button">빠른 보기<span class="blind"> 다운 숏 패딩</span></button>
</li>
```

- `li.product`의 `data-id`는 상품 번호입니다. 모달이 이 값으로 설명과 색상을 찾습니다.
- 링크에는 상품명만 넣습니다. `.product__link::after`가 카드 전체를 덮습니다. 마크업은 상품명이 먼저이고 CSS `order`로 이미지가 위에 옵니다. 이미지는 상품명이 바로 있어 `alt=""`입니다.
- `__quick`은 `a` 바깥에 두고, 링크 덮개보다 위(`z-index: 2`)에 있어야 눌립니다. 숨김 글자에 상품명을 넣어야 버튼이 서로 구분됩니다.
- 품절은 상품명 끝에 `" (품절)"`을 붙입니다. 모달은 이 문자열을 지우고 제목을 만듭니다.
- 상품명은 2줄을 넘으면 말줄임합니다.

### 4.5 빠른 보기 모달 (`.quick`)

요소: `__body` `__close` `__img` `__info` `__title` `__price` `__rate` `__sale` `__origin` `__desc` `__field` `__label` `__select` `__qty` `__qty-btn` `__qty-value` `__actions` `__cart` `__detail`

마크업은 `index.html`의 `dialog#quick` 전체를 그대로 씁니다. `id`(`quick`, `quick-title`, `quick-color`, `quick-qty-label`)와 클래스를 JS가 찾으므로 바꾸지 마세요. 열려 있는 동안 `body.is-modal-open`이 붙습니다.

### 4.6 쿠폰 (`.coupons`, `.coupon`)

| 블록 | 요소 | 변형 |
|---|---|---|
| `.coupons` | `__head` `__title` `__desc` `__list` `__status` | - |
| `.coupon` | `__info` `__value` `__name` `__condition` `__button` `__label` | `.coupon--received`(받음) |

```html
<li class="coupon">
  <div class="coupon__info">
    <p class="coupon__value">10%</p>
    <p class="coupon__name">겨울 기획전 전용 쿠폰</p>
    <p class="coupon__condition">5만원 이상 구매 시 · 12월 31일까지</p>
  </div>
  <button class="btn btn--primary coupon__button" type="button">
    <span class="coupon__label">쿠폰 받기</span>
    <span class="blind">겨울 기획전 전용 쿠폰</span>
  </button>
</li>
<!-- 목록 뒤에 한 번만 -->
<output class="blind coupons__status"></output>
```

이미 받은 쿠폰을 서버에서 그릴 때는 세 가지를 함께 넣습니다: `li`에 `coupon--received`, 버튼에 `aria-disabled="true"`, 라벨 "받기 완료".

### 4.7 상품 카드 (`.card`) · 기획전

| 블록 | 요소 | 변형 |
|---|---|---|
| `.card` | `__link` `__media` `__img` `__badge` `__soldout` `__soldout-label` `__info` `__name` `__price` `__rate` `__origin` | `.card--soldout`(글자 흐림), `.card--sale`·`.card--new`(구분용, 전용 스타일 없음), `__badge--new` |
| `.card-list` | - | 2열, 1280px~ 4열 |
| `.promo-products` | `__head` `__title` `__count` `__list` | `__list`는 `.card-list`와 함께 쓰며 768px~ 3열 |

**구조**: 링크에는 상품명만 넣고, `.card__link::after`가 카드 전체를 덮습니다. 마크업은 정보가 먼저이고 CSS `order`로 이미지가 위에 옵니다.

```html
<li>
  <article class="card card--sale">
    <div class="card__info">
      <h3 class="card__name"><a class="card__link" href="#item-2">울 블렌드 머플러</a></h3>
      <p class="card__price"><span class="card__rate">30%</span> 27,300원</p>
      <p class="card__origin"><span class="blind">정가 </span><del>39,000원</del></p>
    </div>
    <div class="card__media">
      <img class="card__img" src="../images/no-image.png" alt="" width="600" height="600">
      <span class="card__badge">30%<span class="blind"> 할인</span></span>
    </div>
  </article>
</li>
```

`event.html`은 `li.card`를 쓰고, `docs/components.html`은 `li > article.card`를 씁니다. 품절은 링크 안에 `<span class="blind"> (품절)</span>`을 넣고 화면의 "품절" 라벨은 `aria-hidden="true"`로 둡니다.

### 4.8 유의 사항 (`.notice`)

```html
<section class="notice" aria-labelledby="notice-title">
  <div class="inner">
    <div class="notice__box">
      <h2 class="notice__title" id="notice-title">유의 사항</h2>
      <ul class="notice__list"><li>…</li></ul>
    </div>
  </div>
</section>
```

## 5. 반응형 기준점

모바일 우선이고 `min-width: 768px`, `min-width: 1280px`만 씁니다. 다른 값은 `lint:css`가 막습니다.

| 영역 | ~767px | 768px~ | 1280px~ |
|---|---|---|---|
| 좌우 여백 | 16px | 24px | 40px |
| 주 메뉴 | 햄버거 + 왼쪽 서랍 | 가로 메뉴 | 가로 메뉴, 간격 24px |
| 유틸 메뉴 | 장바구니 아이콘 | 검색, 장바구니, 로그인 | 장바구니 글자도 표시 |
| 메인 배너 | 단색 | 그라디언트 | 제목 40px, 위아래 80px |
| 기획전 배너 | 흐린 사진 배경 | 같음 | 가운데 정렬, 오른쪽 사진 |
| 카테고리 | 가로 스크롤 | 같은 방식, 끝 여백 제거 | 간격 확대 |
| 상품 목록 | 2열 | 3열 | 4열 |
| 쿠폰 | 1열 | 2열 | 3열 |
| 모달 | 세로 배치 | 이미지·정보 가로 배치 | 같음 |
| 섹션 제목 | 20px | 20px | 24px |
| 푸터 글자 | 12px | 12px | 14px |

그 밖의 미디어 조건: `hover: hover`(마우스 기기에서만 빠른 보기 버튼을 숨겼다가 표시), `prefers-reduced-motion: reduce`(서랍·막 전환 끔).

## 6. JS 동작

`js/main.js`는 서로 독립한 즉시 실행 함수 3개입니다. 필요한 요소가 없는 페이지에서는 그냥 끝납니다. 프레임워크로 옮겨 목록을 다시 그린다면, 빠른 보기는 `document`, 쿠폰은 `.coupons__list`에 이벤트를 위임한 점에 유의하세요.

### 6.1 모바일 메뉴 (두 페이지, ~767px)

| 대상 | 동작 | 바뀌는 것 |
|---|---|---|
| `.header__menu-btn` | 열고 닫기. 열면 닫기 버튼으로 포커스 | `aria-expanded`, `.gnb--open`, `.dim--show`, `body.is-menu-open` |
| `.gnb__close`, `.dim` | 닫고 햄버거 버튼으로 포커스 | 위와 같음 |
| 메뉴 안 링크 | 닫기 (포커스 이동 없음) | 위와 같음 |
| 768px 경계를 넘을 때 | 닫힘 상태로 초기화 | 위와 같음 |

키보드: Enter·Space로 열기, Esc로 닫기, Tab·Shift+Tab은 서랍 안에서 순환.

### 6.2 빠른 보기 모달 (`index.html`)

| 대상 | 동작 |
|---|---|
| `.product__quick` | 카드의 DOM에서 상품명·이미지·가격을 복사해 채우고 `showModal()`, 제목으로 포커스 |
| `.quick__qty-btn[data-step]` | 수량 1~99 |
| `.quick__close`, 배경 클릭, Esc | 닫기, 눌렀던 버튼으로 포커스 |
| `.quick__cart` | **닫기만 합니다.** 장바구니에 담는 기능은 없습니다 |
| `.quick__detail` | 상품 링크의 `href`를 그대로 복사해 두고, 누르면 닫기 |

**연동할 때**

- 상품 번호는 `li.product`의 `data-id`에서 읽습니다. `href`는 주소 형식과 상관없이 바꿀 수 있습니다.
- 설명과 색상은 JS의 `DETAIL` 객체에 있는 **샘플 데이터**입니다(101~108). `data-id`가 없거나 목록에 없는 번호면 설명이 비고 색상은 "기본"입니다.
- 가격은 `.product__price`에서 `.product__rate`와 `del`을 뺀 나머지 글자를 판매가로 씁니다. 가격 줄에 다른 글자를 넣으면 판매가에 섞입니다.
- 품절 상품도 "장바구니 담기" 버튼이 눌립니다.

### 6.3 쿠폰 받기 (`event.html`)

| 대상 | 동작 | 바뀌는 것 |
|---|---|---|
| `.coupon__button` | 받음 처리. 이미 받은 버튼은 무시 | `.coupon--received`, `aria-disabled="true"`, `.coupon__label`, `.coupons__status` 문구 |

키보드: Enter·Space. 서버 요청과 상태 저장이 없어 새로고침하면 초기화됩니다. 연동할 때는 **요청이 성공한 뒤에** 상태를 바꾸고, 실패 알림도 같은 `output`에 넣으세요. 알림 문구는 `쿠폰 이름 + "을 받았습니다."`라서 이름이 받침 없이 끝나면 조사가 어색해집니다.

### 6.4 카테고리 링크

카테고리는 화면 안에서 목록을 거르는 필터나 탭이 아니라 **페이지를 이동하는 링크**로 정했습니다. JS 동작은 없고, 탭용 `role`도 붙이지 않습니다.

```html
<ul class="category__list">
  <li><a class="category__tab" href="#" aria-current="true">전체</a></li>
  <li><a class="category__tab" href="#">아우터</a></li>
</ul>
```

- `href="#"`는 임시 값입니다. 지금 누르면 페이지 맨 위로 이동합니다.
- 이동한 페이지에서는 해당 링크에 `aria-current`를 옮깁니다. 선택 스타일이 `[aria-current="true"]`를 보므로 값은 `true`를 씁니다.
- 클래스 이름은 `__tab`이지만 탭이 아닙니다.
- `index.html`의 `panel-1`~`panel-5`는 `hidden`이고 보여 주는 코드가 없습니다. 카테고리 페이지의 상품 예시로 필요하지 않으면 지워도 됩니다.

### 6.5 접근성 처리 주의점

**모달**

- `div`로 바꾸지 말고 `dialog` + `showModal()`을 유지합니다. 뒤쪽 비활성화와 Esc 닫기를 브라우저가 처리합니다. `show()`나 `open` 속성으로 열면 둘 다 사라집니다.
- 제목의 `tabindex="-1"`과 `aria-labelledby="quick-title"`을 유지합니다.
- 닫는 방법이 늘어도 `dialog.close()`를 거치게 하세요. 스크롤 잠금 해제와 포커스 복귀가 `close` 이벤트에 있습니다.
- 열었던 버튼이 닫기 전에 다시 렌더링되면 포커스를 돌려줄 곳이 없어집니다.
- 배경 클릭 판정은 `.quick`의 `padding: 0`에 의존합니다. 여백은 `.quick__body`에 줍니다.

**모바일 메뉴**

- `dialog`가 아니라 직접 만든 서랍입니다. Tab은 안에 가두지만 뒤쪽 내용에 `inert`가 없어, 스크린 리더의 탐색 커서는 벗어날 수 있습니다(읽기 확인 안 함).
- 닫힌 서랍은 `visibility: hidden`으로 Tab 순서에서 빠집니다. `transform`만으로 숨기도록 바꾸지 마세요.
- Tab 순환 대상은 `a[href]`와 `button`입니다. 서랍에 입력창을 넣으면 `FOCUSABLE` 선택자를 넓혀야 합니다.

**aria-live**

| 위치 | 방식 | 알리는 내용 |
|---|---|---|
| `.coupons__status` | `<output>` (기본 역할 `status`) | 쿠폰 발급 문장 |
| `.quick__qty-value` | `aria-live="polite"` | 바뀐 수량(숫자만) |

- 알림 영역은 **처음부터 DOM에 있어야 하고**, 내용만 바꿉니다. 요소를 새로 만들거나 `display: none`·`hidden`에서 꺼내며 넣으면 읽히지 않을 수 있습니다.
- `<output>`에 `role="status"`나 `aria-live`를 덧붙이지 않아도 됩니다.
- 장바구니 담기를 구현하면 결과 알림과 헤더 개수(`.header__badge`) 갱신을 함께 넣으세요. 지금은 둘 다 없습니다.

**쿠폰 버튼**

- `disabled` 대신 `aria-disabled="true"`를 씁니다. `disabled`는 누른 직후 포커스를 잃게 합니다.
- `aria-disabled`는 클릭을 막지 않으므로 중복 요청 방지는 JS에서 합니다.

**그 밖**

- `:focus-visible`의 outline을 없애지 마세요.
- 숨김 글자(`.blind`)는 버튼·링크 이름을 구분하는 데 씁니다. 템플릿에서 빠뜨리지 마세요.

## 7. 검사 명령

처음 한 번 `npm install`이 필요합니다.

| 명령 | 도구 | 대상 | 실패 조건 |
|---|---|---|---|
| `npm run lint:html` | html-validate | 루트의 `*.html` | 규칙 위반 (`docs/`, `todo/`는 제외) |
| `npm run lint:css` | stylelint | `css/**/*.css` | BEM, 기준점, 색·단위·높이 규칙 위반 |
| `npm run test:a11y` | axe + Puppeteer, `file://` | index, event × 360/768/1280px (WCAG 2.2 AA + best-practice) | 위반 1건 이상 |
| `npm run test:lighthouse` | Lighthouse, 모바일, 포트 8089 | index, event (접근성, 권장사항) | 100점 미만 |
| `npm run test:screen` | Puppeteer | index, event × 360/768/1280px, `capture/`에 저장 | 가로 스크롤 발생 |
| `npm run check` | 위 5개를 차례로 | - | 하나라도 실패 (중간에 실패해도 끝까지 실행) |

- 검사 대상 페이지는 `scripts/a11y.mjs`, `scripts/lighthouse.mjs`, `tests/screens.cjs`의 `pages` 배열에 각각 적혀 있습니다. 페이지를 추가하면 세 곳을 고칩니다.
- 세 검사 모두 처음 열린 상태만 봅니다.
- Claude Code로 HTML·CSS를 수정하면 Hook이 해당 lint를 자동 실행합니다.

### 검수 보고서

| 문서 | 내용 |
|---|---|
| [review.md](review.md) | 자동·수동 접근성 검수와 수정 기록 (주 보고서) |
| [code-review.md](code-review.md) | 코드 검토 결과 |
| [visual-diff.md](visual-diff.md) | 시안과 화면 비교 (메인) |
| [responsive.md](responsive.md) | 기준점 정리표 (일부가 코드와 다름) |
| [token-gaps.md](token-gaps.md) | 토큰에 없는 값 |
| [todo-a11y.md](todo-a11y.md) | TodoList 실습 (쇼핑몰과 별개) |
| [수동체크리스트.md](수동체크리스트.md) | 수동 검수 양식 |

## 8. 남은 항목

### 높음: 기능을 쓸 수 없거나 접근성 기준 미달

| # | 항목 | 위치 | 비고 |
|---|---|---|---|
| 1 | 갈 곳 없는 링크 | 두 페이지 | 카테고리(`#`), `#new·best·outer·knit·search·cart·login`, `#item-*`, "더보기", 상세 보기. 주소 결정 필요 |
| 3 | 배너 버튼의 포커스 표시가 안 보이거나 흐림 | `.hero__cta` | outline 색이 배너 배경과 같거나 비슷함 |
| 4 | 메인 배너 흰 글자 대비 부족 (768px~) | `.hero` | 작은 글자 약 3.0~3.4:1 (검수 때 추정, 기준 4.5:1). 디자인 결정 필요 |
| 5 | 글자만 200%일 때 상품 가격 잘림 | `.card`, `.product` | 디자인 결정 필요 |

### 중간

| # | 항목 | 위치 | 비고 |
|---|---|---|---|
| 7 | 장바구니 담기 미구현, 품절 상품도 버튼 활성 | 빠른 보기 모달 | 설명·색상은 샘플 데이터 |
| 8 | 글자만 200%일 때 PC 주 메뉴가 세로로 쌓임 | `.gnb__link` | 디자인 결정 필요 |
| 9 | 기획 상품 8개가 모두 `no-image.png` | `event.html` | `images/item-201~208.jpg` 파일은 있으나 연결 안 됨. 사진 내용 확인 필요 |
| 10 | 배너는 "최대 50%", 할인 상품은 30% | 두 페이지 | 기획 확인 필요 |
| 11 | 반응형 문서가 코드와 다름 | `docs/responsive.md` | 문서는 768~1279px에서 햄버거·장바구니만, 768px~ 섹션 제목 24px·푸터 14px. 코드는 [5장](#5-반응형-기준점) |
| 12 | 이름이 오타인 옛 계획 문서가 남아 있음 | `docs/repsponsive.md` | 메뉴 동작 설명이 현재 코드와 다름. 삭제 여부 결정 |

### 낮음

| # | 항목 | 위치 | 비고 |
|---|---|---|---|
| 13 | 좁은 화면·큰 글자에서 어색한 줄바꿈 | 쿠폰 날짜·혜택, 메인 상품 가격·이름 | 읽을 수는 있음 |
| 14 | 글자 200%에서 가로 스크롤 | `docs/components.html` | 확인 필요 (검수 기록 값, 이번에 재측정 안 함) |
| 15 | 파비콘 없음 | 두 페이지 | `data:,`로 요청만 막음 |
| 16 | 빠른 보기 버튼 위치의 `0.125rem` 보정 | `.product__quick` | 필요한 값인지 확인 필요 |
| 17 | 토큰 정리 | `css/` | ★ 값의 Figma 등록, 안 쓰는 `--color-error`, `.card__badge`의 `0.75rem` 직접 입력 |
| 18 | 안 쓰는 검사 파일 | `tests/a11y.cjs` | npm 명령에 연결되지 않았고 필요한 `playwright`가 `package.json`에 없음 |
| 19 | 디자이너 확인 | - | "WINTER FESTA" 색과 배너 사진 불투명도 변경, 태블릿 기획전 시안 없음, 기획전 헤더·푸터 차이, 빠른 보기 버튼은 시안에 없음 |
| 20 | 화면에 나오지 않는 상품 패널 | `index.html` `panel-1`~`panel-5` | 카테고리를 링크로 정해 쓰지 않음. 삭제 여부 결정 |

### 확인하지 않은 것

- 스크린 리더 읽기 (읽기 순서, 쿠폰·수량 알림, 모바일 메뉴가 열렸을 때 뒤쪽 접근)
- Chromium 외 브라우저, 실제 휴대폰과 터치
- 브라우저의 글자 크기 설정
- 빠른 보기 모달의 열기·Tab·Esc·포커스 복귀는 `data-id` 변경 후 360/768/1280px(Chromium)에서 확인. 그 밖의 키보드 조작은 코드와 `review.md` 기록을 따름
