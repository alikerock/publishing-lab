// 주 메뉴 열기/닫기 (768px 미만: 햄버거 버튼으로 여는 패널)
(function () {
  var header = document.querySelector('.header');
  var button = document.querySelector('.header__menu-btn');
  var nav = document.getElementById('gnb');
  if (!header || !button || !nav) return;

  var desktop = window.matchMedia('(min-width: 768px)');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('gnb--open', open);
  }

  button.addEventListener('click', function () {
    var open = button.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) nav.querySelector('a').focus();
  });

  // Esc: 닫고 버튼으로 포커스 복귀
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  // 헤더 밖을 누르면 닫기
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });

  // 768px 이상이 되면 상태 초기화
  desktop.addEventListener('change', function () {
    setOpen(false);
  });
})();
