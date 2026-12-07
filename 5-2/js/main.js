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

// 2) 카테고리 탭: WAI-ARIA 탭 패턴 (자동 활성화)
(function () {
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function select(tab, moveFocus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1; // 선택된 탭만 Tab 순서에
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        select(tab, false);
      });

      tab.addEventListener('keydown', function (e) {
        var next;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        else return;
        e.preventDefault();
        select(next, true);
      });
    });
  });
})();
