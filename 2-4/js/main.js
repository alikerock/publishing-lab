// 할 일 목록
const form = document.querySelector('.todo__form');
const input = document.getElementById('todo-input');
const list = document.querySelector('.todo__list');
const filterButtons = document.querySelectorAll('.todo__filter-btn');
const hideDone = document.getElementById('hide-done');

let todos = [
  { id: 1, text: '장보기', done: false },
  { id: 2, text: '강의 4-2 녹화하기', done: false },
  { id: 3, text: '수강생 질문 답변', done: true },
  { id: 4, text: '운동 30분', done: false },
];
let nextId = 5;
let filter = 'all';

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

    // 버튼마다 이름이 구분되도록 할 일 내용을 숨김 텍스트로 넣음
    const target = document.createElement('span');
    target.className = 'blind';
    target.textContent = `${todo.text} `;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'btn btn--text todo__delete';
    remove.append(target, '삭제');

    item.append(check, label, remove);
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

list.addEventListener('click', (event) => {
  const button = event.target.closest('.todo__delete');
  if (!button) return;
  const item = button.closest('.todo__item');
  const id = Number(item.dataset.id);
  const index = Array.from(list.children).indexOf(item);
  todos = todos.filter((todo) => todo.id !== id);
  render();
  // 포커스를 잃지 않게 다음 항목, 없으면 이전 항목, 목록이 비면 입력창으로 이동
  const buttons = list.querySelectorAll('.todo__delete');
  (buttons[index] ?? buttons[index - 1] ?? input).focus();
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
