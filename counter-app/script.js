"use strict";

const buttonIncrease = document.querySelector(".increase");
const buttonDecrease = document.querySelector(".decrease");
const buttonReset = document.querySelector(".reset");
const displayNumber = document.querySelector(".display-number");

const colorChange = function (count) {
  if (count > 0) {
    displayNumber.style.backgroundImage =
      "linear-gradient(to top left, #39b36c, #9be15d)";
    displayNumber.style.color = "white";
  } else if (count < 0) {
    displayNumber.style.backgroundImage =
      "linear-gradient(to top left, #f10a0ad3, #e74c3a)";
    displayNumber.style.color = "white";
  } else if (count === 0) {
    displayNumber.style.backgroundImage =
      "linear-gradient(to top left, #000100, #04047e)";
    displayNumber.style.color = "white";
  }
};

let counter = 0;
buttonIncrease.addEventListener("click", function () {
  counter += 1;
  document.querySelector(".num").textContent = counter;
  colorChange(counter);
});

buttonDecrease.addEventListener("click", function () {
  counter -= 1;
  document.querySelector(".num").textContent = counter;
  colorChange(counter);
});

buttonReset.addEventListener("click", function () {
  counter = 0;
  document.querySelector(".num").textContent = 0;
  displayNumber.style.backgroundImage =
    "linear-gradient(to top left, #ec8d12, #f8fc08)";
  displayNumber.style.color = "black";
});
