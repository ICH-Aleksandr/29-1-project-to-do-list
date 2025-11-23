/*************** header *********************/

const weekdayDiv = document.getElementById("weekday");
const dateDiv = document.getElementById("date");

const now = new Date();

// День недели
const weekday = now.toLocaleDateString("ru-RU", {
  weekday: "long",
});

// День + месяц
const dayMonth = now.toLocaleDateString("ru-RU", {
  day: "numeric",
  month: "long",
});

weekdayDiv.textContent = weekday.charAt(0).toUpperCase() + weekday.slice(1); // С заглавной
dateDiv.textContent = dayMonth;

/****************** КНОПКИ  ********************/

// Функция при клике по любой кнопке:

function splitButtonClickHandler(clickedButton) {
  // Находим все кнопки с классом split-button__button
  const splitButtons = document.querySelectorAll(".split-button__button");

  // Убираем у всех кнопок класс split-button__button--active (класс активной кнопки)
  splitButtons.forEach((button) =>
    button.classList.remove("split-button__button--active")
  );

  // Ставим класс активной кнопки именно на ту по которой кликнули
  clickedButton.classList.add("split-button__button--active");
}

/***********/
// Добавляем класс при чекe
document
  .querySelectorAll('.todo-block input[type="checkbox"]')
  .forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".todo-block").classList.toggle("completed", cb.checked);
    });
  });

/*********************************************************/
/************** Получение элементов ******************/

const getTodos = () => {
  const localStorageTodos = JSON.parse(localStorage.getItem("todosStorage"));
  //выведем результат в консоль для проверки
  return localStorageTodos;
};

// ===== Рендер элементов:

const renderTodos = () => {
  const localStorageTodos = JSON.parse(localStorage.getItem("todosStorage"));
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    //получаем контейнер элементов
    const container = document.querySelector("#todo-list");
    //обнуляем содержимое
    container.innerHTML = "";
    //проходим по массиву элементов и по одному добавляем в контейнер
    localStorageTodos.forEach((todo) => {
      const startDate = new Date(todo.startDate).toLocaleString("ru-RU", {
        day: "numeric",
        month: "long",
        hour: "numeric",
        minute: "numeric",
      });
      const id = todo.id;

      //разметка элемента
      container.insertAdjacentHTML(
        "beforeend",
        `
        <li class="todo-block">
        <label class="checkbox" for="${id}"
        onclick="toggleTodoDone('${id}')">
        <input type="checkbox" name="${id}" id="${id}" ${
          todo.done ? "checked" : ""
        }/>
        <span class="material-symbols-rounded checkbox__check-icon">
        check
        </span>
        </label>
        <div class="todo-block__data">
        <p class="todo-block__date">${startDate}</p>
        <h3 class="todo-block__title">${todo.description}</h3>
        </div>
        </li>
        `
      );
    });
  }
};

/************** Создание элемента ******************/

const createTodo = (e) => {
  e.preventDefault();
  const startDate = document.querySelector("#startDate").value;
  const description = document.querySelector("#description").value;
  //получаем текущее значение из localStorage
  const localStorageTodos = getTodos();

  //создаем объект новой записи
  const newTodo = {
    //создаем случайный id, чтобы иметь возможность без проблем найти необходимую запись
    id: "todo_" + Math.random().toString(16).slice(2),
    //текущая дата
    createdAt: new Date(),
    startDate,
    description,
    done: false,
  };

  //проверка на то, что localStorage имеет такой объект и он является массивом
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    //если условие истинно, добавляем новыу запись в массив и записываем в localStorage;
    localStorageTodos.push(newTodo);
    localStorage.setItem("todosStorage", JSON.stringify(localStorageTodos));
  } else {
    //если условие ложно, записываем массив с одним элементов в localStorage
    localStorage.setItem("todosStorage", JSON.stringify([newTodo]));
  }

  //вызываем функцию рендера для обновления списка
  renderTodos();
};

/*************** Редактирование элемента: ****************/

const toggleTodoDone = (todoId) => {
  const localStorageTodos = getTodos();
  //проверка на то, что localStorage имеет такой объект и он является массивом
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    //фильтруем массив, удаляя необходимую запись
    const todoIndex = localStorageTodos.findIndex((todo) => todo.id === todoId);
    //присваиваем значение противоположное текущему
    localStorageTodos[todoIndex].done = !localStorageTodos[todoIndex].done;
    //записываем новый массив в localStorage
    localStorage.setItem("todosStorage", JSON.stringify(localStorageTodos));
  }
  //вызываем функцию рендера для обновления списка
  renderTodos();
};

/************* Удаление элемента: ****************/

const deleteTodo = (todoId) => {
  //получаем текущее значение из localStorage
  const localStorageTodos = getTodos();
  //проверка на то, что localStorage имеет такой объект и он является массивом
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    //фильтруем массив, удаляя необходимую запись
    const newTodos = localStorageTodos.filter((todo) => todo.id !== todoId);
    //записываем новый массив в localStorage
    localStorage.setItem("todosStorage", JSON.stringify(newTodos));
  }
  //вызываем функцию рендера для обновления списка
  renderTodos();
};

/*********************************************************/
