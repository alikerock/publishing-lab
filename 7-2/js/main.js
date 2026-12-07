// 1) 모바일 메뉴: 768px 미만에서 왼쪽에서 슬라이드 인 되는 서랍
(function () {
  var button = document.querySelector('.header__menu-btn');
  var nav = document.getElementById('gnb');
  var closeBtn = document.querySelector('.gnb__close');
  var dim = document.querySelector('.dim');
  if (!button || !nav || !closeBtn || !dim) return;

  var desktop = window.matchMedia('(min-width: 768px)');
  var FOCUSABLE = 'a[href], button:not([disabled])';

  function isOpen() {
    return button.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('gnb--open', open);
    dim.classList.toggle('dim--show', open);
    document.body.classList.toggle('is-menu-open', open);
  }

  function open() {
    setOpen(true);
    closeBtn.focus();
  }

  function close() {
    setOpen(false);
    button.focus();
  }

  button.addEventListener('click', function () {
    if (isOpen()) close(); else open();
  });
  closeBtn.addEventListener('click', close);
  dim.addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;

    // Esc: 닫고 포커스는 햄버거 버튼으로
    if (e.key === 'Escape') {
      close();
      return;
    }

    // Tab: 서랍 안에서만 순환 (뒤쪽 페이지로 빠져나가지 않게)
    if (e.key === 'Tab') {
      var items = nav.querySelectorAll(FOCUSABLE);
      var first = items[0];
      var last = items[items.length - 1];
      if (!nav.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // 메뉴 안의 링크를 누르면 닫기 (같은 페이지 앵커 이동 시 서랍이 남지 않게)
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // 768px 이상이 되면 상태 초기화 (스크롤 잠금 해제)
  desktop.addEventListener('change', function () {
    setOpen(false);
  });
})();

// 2) 빠른 보기 모달: dialog + showModal()
(function () {
  var dialog = document.getElementById('quick');
  if (!dialog) return;

  var title = document.getElementById('quick-title');
  var img = dialog.querySelector('.quick__img');
  var rate = dialog.querySelector('.quick__rate');
  var sale = dialog.querySelector('.quick__sale');
  var origin = dialog.querySelector('.quick__origin');
  var desc = dialog.querySelector('.quick__desc');
  var select = document.getElementById('quick-color');
  var qtyValue = dialog.querySelector('.quick__qty-value');
  var detail = dialog.querySelector('.quick__detail');
  var closeBtn = dialog.querySelector('.quick__close');
  var cartBtn = dialog.querySelector('.quick__cart');
  var opener = null;
  var quantity = 1;

  // 상품 설명·색상 (상품 번호 기준, 서버 데이터 대신 쓰는 샘플)
  var DETAIL = {
    '101': { desc: '부드러운 울 블렌드 소재의 머플러입니다. 두께감이 있어 한겨울에도 따뜻해요.', colors: ['베이지', '차콜'] },
    '102': { desc: '캐시미어를 섞어 가볍고 보드라운 니트 비니입니다. 머리를 포근하게 감싸 줍니다.', colors: ['블랙', '아이보리', '네이비'] },
    '103': { desc: '가볍고 따뜻한 덕다운 충전재의 숏 패딩입니다. 생활 방수 원단으로 눈 오는 날에도 편하게 입을 수 있어요.', colors: ['차콜', '블랙', '카키'] },
    '104': { desc: '양털 느낌의 포근한 플리스 집업입니다. 안에도 겉에도 입기 좋아요.', colors: ['아이보리', '브라운'] },
    '105': { desc: '도톰한 코듀로이 원단의 와이드 팬츠입니다. 편안한 허리 밴딩 디자인이에요.', colors: ['브라운', '베이지', '블랙'] },
    '106': { desc: '장갑을 낀 채로 스마트폰을 쓸 수 있는 터치스크린 니트 장갑입니다. 현재 품절입니다.', colors: ['블랙', '그레이'] },
    '107': { desc: '가벼운 구스 충전재의 조끼입니다. 겹쳐 입기 좋은 실용적인 아이템이에요.', colors: ['네이비', '블랙'] },
    '108': { desc: '고급스러운 울 혼방 소재의 롱 코트입니다. 단정한 실루엣으로 어디에나 어울려요.', colors: ['카멜', '차콜'] }
  };

  function setQuantity(n) {
    quantity = Math.max(1, Math.min(99, n));
    qtyValue.textContent = quantity;
  }

  function fill(product) {
    var link = product.querySelector('.product__link');
    var id = link.getAttribute('href').replace('#item-', '');
    var info = DETAIL[id] || { desc: '', colors: ['기본'] };
    var thumb = product.querySelector('.product__img');
    var priceEl = product.querySelector('.product__price');
    var rateEl = priceEl.querySelector('.product__rate');
    var delEl = priceEl.querySelector('del');

    title.textContent = product.querySelector('.product__name').textContent.replace(' (품절)', '');
    img.src = thumb.currentSrc || thumb.src;
    img.alt = thumb.alt;
    desc.textContent = info.desc;
    detail.setAttribute('href', '#item-' + id);

    // 가격: 할인율·정가는 있을 때만 보여 줌
    var clone = priceEl.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll('.product__rate, del'), function (el) { el.remove(); });
    sale.textContent = clone.textContent.trim();
    rate.hidden = !rateEl;
    rate.textContent = rateEl ? rateEl.textContent : '';
    origin.hidden = !delEl;
    origin.innerHTML = delEl ? delEl.innerHTML : ''; // 숨김 글자(정가)를 함께 복사

    select.innerHTML = '';
    info.colors.forEach(function (color) {
      var option = document.createElement('option');
      option.textContent = color;
      select.appendChild(option);
    });
    setQuantity(1);
  }

  // 빠른 보기 버튼: 이벤트 위임 (카테고리 패널이 여러 개여도 한 번만 등록)
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.product__quick');
    if (!btn) return;
    opener = btn;
    fill(btn.closest('.product'));
    document.body.classList.add('is-modal-open');
    dialog.showModal();
    title.focus(); // 열면 모달 제목으로 포커스
  });

  closeBtn.addEventListener('click', function () { dialog.close(); });

  // 배경 클릭: dialog 요소 자체가 눌렸을 때(안쪽 .quick__body 밖) 닫기
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  // 수량 조절
  dialog.querySelector('.quick__qty').addEventListener('click', function (e) {
    var step = e.target.closest('[data-step]');
    if (step) setQuantity(quantity + Number(step.dataset.step));
  });

  cartBtn.addEventListener('click', function () { dialog.close(); });
  detail.addEventListener('click', function () { dialog.close(); });

  // 닫히는 모든 경우(버튼, Esc, 배경): 스크롤 잠금 해제 + 눌렀던 버튼으로 포커스 복귀
  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-modal-open');
    if (opener) opener.focus();
    opener = null;
  });
})();

// 3) 쿠폰 받기: 받은 뒤에도 포커스가 남도록 disabled 대신 aria-disabled 사용
(function () {
  var list = document.querySelector('.coupons__list');
  var status = document.querySelector('.coupons__status');
  if (!list || !status) return;

  list.addEventListener('click', function (e) {
    var button = e.target.closest('.coupon__button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;

    var coupon = button.closest('.coupon');
    coupon.classList.add('coupon--received');
    button.setAttribute('aria-disabled', 'true');
    button.querySelector('.coupon__label').textContent = '받기 완료';
    status.textContent = coupon.querySelector('.coupon__name').textContent + '을 받았습니다.';
  });
})();
