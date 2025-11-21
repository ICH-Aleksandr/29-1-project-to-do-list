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

// Добавляем класс при чекe
document
  .querySelectorAll('.todo-block input[type="checkbox"]')
  .forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".todo-block").classList.toggle("completed", cb.checked);
    });
  });

/******************************************/
