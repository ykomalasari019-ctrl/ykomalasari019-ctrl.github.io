const button = document.getElementById("helloButton");
const intro = document.getElementById("introduction");

const sayThanks = function () {
    intro.textContent = "Hello! Thanks for visiting my Webpage!";
};

button.addEventListener("click", sayThanks);