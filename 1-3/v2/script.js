const form = document.querySelector(".todo__form");
const input = document.querySelector(".todo__input");
const list = document.querySelector(".todo__list");
const count = document.querySelector(".todo__count");
const filter = document.querySelector(".filter");
const hideDone = document.querySelector(".switch__input");
const template = document.querySelector("#item-template");

let currentFilter = "all";

// 필터와 숨기기 설정에 맞춰 목록과 남은 개수를 갱신
function render() {
  let remaining = 0;

  list.querySelectorAll(".item").forEach((item) => {
    const done = item.querySelector(".item__checkbox").checked;
    const matches =
      currentFilter === "all" || (currentFilter === "done") === done;

    item.classList.toggle("item--done", done);
    item.hidden = !matches || (hideDone.checked && done);

    if (!done) remaining += 1;
  });

  count.textContent = `남은 할 일 ${remaining}개`;
}

function createItem(text) {
  const item = template.content.firstElementChild.cloneNode(true);

  item.querySelector(".item__text").textContent = text;
  item.querySelector(".item__delete").setAttribute("aria-label", `${text} 삭제`);

  return item;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  list.append(createItem(text));
  form.reset();
  input.focus();
  render();
});

list.addEventListener("change", render);

list.addEventListener("click", (event) => {
  const button = event.target.closest(".item__delete");
  if (!button) return;

  button.closest(".item").remove();
  render();
});

filter.addEventListener("click", (event) => {
  const selected = event.target.closest(".filter__button");
  if (!selected) return;

  currentFilter = selected.dataset.filter;

  filter.querySelectorAll(".filter__button").forEach((button) => {
    const active = button === selected;
    button.classList.toggle("filter__button--active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  render();
});

hideDone.addEventListener("change", render);

render();
