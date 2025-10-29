const burger = document.querySelector("#burger");

burger.addEventListener("click", () => {
  const menuClassList = document.querySelector("#menu").classList;

  if (menuClassList.contains("menu-active")) {
    menuClassList.remove("menu-active");
    burger.innerHTML = `<img src="./images/burger.png" alt="Burger button" />`;
    burger.style.width = "40px";
  } else {
    menuClassList.add("menu-active");
    burger.innerHTML = `<img src="./images/close.png" alt="Close button" />`;
    burger.style.width = "30px";
  }
});

const news = [
  {
    src: "./images/factory-4.jpg",
    alt: "Factory",
    p: "НПП «ПИОНЕР» подтвердило свои компетенции в области консультирования и изготовления…",
    a: "Читать далее",
    span: "20.07.2020",
  },

  {
    src: "./images/factory-5.jpg",
    alt: "Factory",
    p: "Поздравляем коллектив регионального представительства «ПИОНЕР» с праздником!",
    a: "Читать далее",
    span: "18.07.2020",
  },

  {
    src: "./images/factory-6.jpg",
    alt: "Factory",
    p: "Перенос сроков проведения запланированных работ в 2020 году",
    a: "Читать далее",
    span: "20.06.2020",
  },
];

let index = 0;

const img = document.querySelector(".news-list .item-header img");
const p = document.querySelector(".news-list .item-body p");
const a = document.querySelector(".news-list .item-footer a");
const span = document.querySelector(".news-list .item-footer span");

function updateContent(i) {
  img.setAttribute("src", news[i].src);
  img.setAttribute("alt", news[i].alt);
  p.textContent = news[i].p;
  a.textContent = news[i].a;
  span.textContent = news[i].span;
}

updateContent(index);

const btnLeft = document.querySelector("#btn-left");
const btnRight = document.querySelector("#btn-right");

btnLeft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateContent(index);
  }
});

btnRight.addEventListener("click", () => {
  if (index < news.length - 1) {
    index++;
    updateContent(index);
  }
});
