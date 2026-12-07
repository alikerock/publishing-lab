// 할 일 목록
const form = document.querySelector('.todo__form');
const input = document.getElementById('todo-input');
const list = document.querySelector('.todo__list');
const filterButtons = document.querySelectorAll('.todo__filter-btn');
const hideDone = document.getElementById('hide-done');
const count = document.getElementById('todo-count');
const error = document.getElementById('todo-error');
const status = document.getElementById('todo-status');

let todos = [
  { id: 1, text: '장보기', done: false },
  { id: 2, text: '강의 4-2 녹화하기', done: false },
  { id: 3, text: '수강생 질문 답변', done: true },
  { id: 4, text: '운동 30분', done: false },
];
let nextId = 5;
let filter = 'all';

// 화면이 바뀐 결과를 스크린리더에 알림 (aria-live)
function announce(message) {
  status.textContent = '';
  window.setTimeout(() => {
    status.textContent = message;
  }, 100);
}

function isVisible(todo) {
  if (hideDone.checked && todo.done) return false;
  if (filter === 'active') return !todo.done;
  if (filter === 'done') return todo.done;
  return true;
}

function render() {
  list.innerHTML = '';
  todos.filter(isVisible).forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.done ? 'todo__item todo__item--done' : 'todo__item';
    item.dataset.id = todo.id;

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'todo__check';
    check.id = `todo-${todo.id}`;
    check.checked = todo.done;

    const label = document.createElement('label');
    label.className = 'todo__text';
    label.htmlFor = check.id;
    label.textContent = todo.text;

    item.append(check, label);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'btn btn--text todo__delete';
    remove.textContent = '삭제';
    remove.setAttribute('aria-label', `${todo.text} 삭제`);
    item.append(remove);
    list.append(item);
  });

  if (!list.children.length) {
    const empty = document.createElement('li');
    empty.className = 'todo__empty';
    empty.innerHTML = '<p>아직 할 일이 없어요</p><p class="todo__empty-desc">위 입력창에 첫 할 일을 추가해 보세요.</p>';
    list.append(empty);
  }

  const left = todos.filter((todo) => !todo.done).length;
  count.textContent = `남은 할 일 ${left}개`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    error.textContent = '할 일을 입력해 주세요';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  error.textContent = '';
  input.removeAttribute('aria-invalid');
  todos.push({ id: nextId, text, done: false });
  nextId += 1;
  input.value = '';
  render();
  announce(`${text} 항목을 추가했습니다.`);
});

list.addEventListener('change', (event) => {
  if (!event.target.matches('.todo__check')) return;
  const id = Number(event.target.closest('.todo__item').dataset.id);
  const todo = todos.find((item) => item.id === id);
  todo.done = event.target.checked;
  render();
  document.getElementById(`todo-${id}`)?.focus();
  announce(`${todo.text} 항목을 ${todo.done ? '완료로' : '진행 중으로'} 바꿨습니다.`);
});

list.addEventListener('click', (event) => {
  if (!event.target.matches('.todo__delete')) return;
  const item = event.target.closest('.todo__item');
  const id = Number(item.dataset.id);
  const index = todos.findIndex((todo) => todo.id === id);
  const [removed] = todos.splice(index, 1);
  render();
  // 지운 항목 대신 입력창으로 포커스를 옮겨 길을 잃지 않게 함
  input.focus();
  announce(`${removed.text} 항목을 삭제했습니다.`);
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    render();
  });
});

hideDone.addEventListener('change', render);

render();
