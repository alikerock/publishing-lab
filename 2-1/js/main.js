// 할 일 목록
const form = document.querySelector('.todo__form');
const input = document.getElementById('todo-input');
const list = document.querySelector('.todo__list');
const filterGroup = document.querySelector('.todo__filter');
const filterButtons = filterGroup.querySelectorAll('.todo__filter-btn');

let todos = [
  { id: 1, text: '장보기', done: false },
  { id: 2, text: '강의 4-2 녹화하기', done: false },
  { id: 3, text: '수강생 질문 답변', done: true },
  { id: 4, text: '운동 30분', done: false },
];
let nextId = 5;
let filter = 'all'; // 'all' | 'active' | 'done'

function getVisibleTodos() {
  if (filter === 'active') return todos.filter((todo) => !todo.done);
  if (filter === 'done') return todos.filter((todo) => todo.done);
  return todos;
}

function render() {
  list.innerHTML = '';
  getVisibleTodos().forEach((todo) => {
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
  // 필터 때문에 항목이 사라졌으면 선택된 필터 버튼으로 포커스를 옮긴다
  const target = document.getElementById(`todo-${id}`)
    ?? filterGroup.querySelector('[aria-pressed="true"]');
  target.focus();
});

filterGroup.addEventListener('click', (event) => {
  const button = event.target.closest('.todo__filter-btn');
  if (!button) return;
  filter = button.dataset.filter;
  filterButtons.forEach((item) => {
    item.setAttribute('aria-pressed', String(item === button));
  });
  render();
});

render();
