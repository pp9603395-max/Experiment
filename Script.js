function changeText() {
    document.getElementById("text").innerText = "The text has been changed using JavaScript!";
}
function changeColor() {
    document.getElementById("title").style.color = "red";
}
function toggleImage() {
    let img = document.getElementById("demoImg");
    img.style.display = (img.style.display === "none") ? "block" : "none";
}

const button = document.querySelector("#colorBtn");
const card = document.querySelector(".h1");
const p = document.querySelector(".p");

const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange",
    "lightblue",
    "brown"
];

let index = 0;

button.addEventListener("click", function () {
    document.body.style.backgroundColor = colors[index];
    card.textContent = colors[index];
    p.textContent = "color is changes into " + colors[index];

    index++;

    if (index === colors.length) {
        index = 0;
    }
});

function changeHTML() {
    document.getElementsByClassName("container")[1].innerHTML = "<p>JavaScript is a high-level, interpreted programming language that is a core technology of the web, alongside HTML and CSS.</p>";
}

