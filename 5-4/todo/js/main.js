var nextId = 5;
var todos = [
  { id: 1, text: '장보기', done: false },
  { id: 2, text: '강의 4-2 녹화하기', done: false },
  { id: 3, text: '수강생 질문 답변', done: true },
  { id: 4, text: '운동 30분', done: false }
];
var filter = 'all';

var form = document.querySelector('.todo__form');
var input = document.querySelector('.todo__input');
var errorEl = document.querySelector('.todo__error');
var listEl = document.querySelector('.todo__list');
var emptyEl = document.querySelector('.todo__empty');
var statusEl = document.getElementById('todo-status');
var tabs = document.querySelectorAll('.todo__tab');

function announce(msg) {
  statusEl.textContent = '';
  setTimeout(function () { statusEl.textContent = msg; }, 50);
}

function visibleTodos() {
  return todos.filter(function (t) {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });
}

function draw() {
  listEl.textContent = '';
  var items = visibleTodos();
  items.forEach(function (t) {
    var li = document.createElement('li');
    li.className = 'todo__item' + (t.done ? ' todo__item--done' : '');
    li.dataset.id = t.id;

    var check = document.createElement('button');
    check.type = 'button';
    check.className = 'todo__check';
    check.dataset.action = 'toggle';
    check.setAttribute('aria-pressed', t.done ? 'true' : 'false');
    check.setAttribute('aria-label', t.text + ' 완료');

    var txt = document.createElement('span');
    txt.className = 'todo__text';
    txt.textContent = t.text;

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'todo__del';
    del.dataset.action = 'remove';
    del.setAttribute('aria-label', t.text + ' 삭제');
    del.textContent = '삭제';

    li.appendChild(check);
    li.appendChild(txt);
    li.appendChild(del);
    listEl.appendChild(li);
  });
  emptyEl.hidden = items.length > 0;
}

function showError(show) {
  errorEl.hidden = !show;
  if (show) {
    input.setAttribute('aria-invalid', 'true');
    input.classList.add('todo__input--error');
  } else {
    input.removeAttribute('aria-invalid');
    input.classList.remove('todo__input--error');
  }
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  var value = input.value.trim();
  if (value === '') {
    showError(true);
    input.focus();
    return;
  }
  showError(false);
  todos.push({ id: nextId++, text: value, done: false });
  input.value = '';
  draw();
  announce('"' + value + '" 추가됨');
  input.focus();
});

input.addEventListener('input', function () {
  if (input.value.trim() !== '') showError(false);
});

listEl.addEventListener('click', function (e) {
  var btn = e.target.closest('button[data-action]');
  if (!btn) return;
  var li = btn.closest('.todo__item');
  var id = Number(li.dataset.id);
  var idx = todos.findIndex(function (t) { return t.id === id; });
  var t = todos[idx];

  if (btn.dataset.action === 'toggle') {
    t.done = !t.done;
    draw();
    announce('"' + t.text + '" ' + (t.done ? '완료로 표시됨' : '진행 중으로 표시됨'));
    var again = listEl.querySelector('[data-id="' + id + '"] .todo__check');
    if (again) again.focus();
    else input.focus();
  } else {
    var items = visibleTodos();
    var pos = items.findIndex(function (x) { return x.id === id; });
    todos.splice(idx, 1);
    draw();
    announce('"' + t.text + '" 삭제됨');
    var rest = listEl.querySelectorAll('.todo__del');
    if (rest.length) rest[Math.min(pos, rest.length - 1)].focus();
    else input.focus();
  }
});

tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    filter = tab.dataset.filter;
    tabs.forEach(function (s) {
      s.setAttribute('aria-pressed', s === tab ? 'true' : 'false');
    });
    draw();
    announce(tab.textContent + ' 목록, ' + visibleTodos().length + '개');
  });
});

draw();
