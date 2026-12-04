// 할 일 목록
const form = document.querySelector('.todo__form');
const input = document.getElementById('todo-input');
const list = document.querySelector('.todo__list');
const filterButtons = document.querySelectorAll('.todo__filter-btn');
const hideDoneSwitch = document.getElementById('hide-done');

let todos = [
  { id: 1, text: '장보기', done: false },
  { id: 2, text: '강의 4-2 녹화하기', done: false },
  { id: 3, text: '수강생 질문 답변', done: true },
  { id: 4, text: '운동 30분', done: false },
];
let nextId = 5;
let filter = 'all';
let hideDone = false;

function isVisible(todo) {
  if (hideDone && todo.done) return false;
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
    list.append(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: nextId, text, done: false });
  nextId += 1;
  input.value = '';
  render();
});

list.addEventListener('change', (event) => {
  if (!event.target.matches('.todo__check')) return;
  const id = Number(event.target.closest('.todo__item').dataset.id);
  const todo = todos.find((item) => item.id === id);
  todo.done = event.target.checked;
  render();
  document.getElementById(`todo-${id}`)?.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    render();
  });
});

hideDoneSwitch.addEventListener('change', () => {
  hideDone = hideDoneSwitch.checked;
  render();
});

// 새로고침 후 브라우저가 스위치 상태를 복원한 경우에도 목록과 맞춘다
hideDone = hideDoneSwitch.checked;
render();
