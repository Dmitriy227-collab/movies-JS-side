/* Задания на урок:

1) Реализовать функционал, что после заполнения формы и нажатия кнопки "Подтвердить" - 
новый фильм добавляется в список. Страница не должна перезагружаться.
Новый фильм должен добавляться в movieDB.movies.
Для получения доступа к значению input - обращаемся к нему как input.value;
P.S. Здесь есть несколько вариантов решения задачи, принимается любой, но рабочий.

2) Если название фильма больше, чем 21 символ - обрезать его и добавить три точки

3) При клике на мусорную корзину - элемент будет удаляться из списка (сложно)

4) Если в форме стоит галочка "Сделать любимым" - в консоль вывести сообщение: 
"Добавляем любимый фильм"

5) Фильмы должны быть отсортированы по алфавиту */

"use strict";

const movieDB = {
  movies: [
    "Мстители",
    "Люди Икс",
    "Чёрная пантера",
    "Интерстеллар",
    "Субстанция",
    "Аватар",
    "Веном 3",
  ],
};

function deletAdv(param) {
  return param.remove();
}
deletAdv(document.querySelector(".promo__adv"));

let text = document.querySelector(".promo__genre");

function changedText(txt) {
  return (txt.textContent = "ДРАММА");
}
changedText(text);

let bg = document.querySelector(".promo__bg");
function changedGb(backgrounds) {
  backgrounds.style.background = `url('../img/bg.jpg') center center / cover no-repeat`;
}
if (bg) {
  changedGb(bg);
}

function JostkayaFunction() {
  const filmsNow = document.querySelector(".promo__interactive-list");
  const sortMovies = movieDB.movies.sort();

  filmsNow.innerHTML = "";
  sortMovies.forEach((films, i) => {
    filmsNow.innerHTML += ` 
    <li class="promo__interactive-item"> ${i + 1}. ${films} 
    <div class="delete"></div>
    </li>
    `;
    trash();
  });
}
JostkayaFunction();

// внизу будет сразу два задания (1, 2, 4, 5)

function newChagne() {
  let form = document.querySelector(".add"),
    inputValue = document.querySelector(".adding__input"),
    checkboxForm = form.querySelectorAll('input')[1];

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (inputValue.value.length >= 21) {
      inputValue.value = inputValue.value.slice(0, 21) + "...";
    }
    if (checkboxForm.checked) {
        console.log('Добавляем любимый фильм')
    } else {
      console.log('Не то')
    }

    movieDB.movies.push(inputValue.value);
    movieDB.movies.sort();

    console.log(movieDB.movies);
    JostkayaFunction();
  });
}

newChagne();

function trash() {
  const filmsNow = document.querySelector(".promo__interactive-list");
  let deleteList = filmsNow.querySelectorAll(".delete");
  deleteList.forEach((btn, i) => {
   btn.addEventListener('click', (e) => {
     movieDB.movies.splice(i, 1);
     JostkayaFunction();
   })
  });
}

trash();