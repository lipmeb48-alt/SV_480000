const initialTasks = [
  'Проверена структура текущего проекта',
  'Подготовлена базовая страница и стили',
  'Добавлена интерактивность для планирования следующих шагов',
];

const list = document.querySelector('#todo-list');
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');

const renderItem = (text) => {
  const item = document.createElement('li');
  item.textContent = text;
  list.appendChild(item);
};

initialTasks.forEach(renderItem);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (!value) {
    return;
  }

  renderItem(value);
  input.value = '';
  input.focus();
});
