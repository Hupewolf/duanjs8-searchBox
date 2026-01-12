const input = document.getElementById("search");
const baseText = "Search";
let dots = 0;

setInterval(() => {
    dots = (dots + 1) % 4;
    input.placeholder = baseText + ".".repeat(dots);
}, 500);

const box = document.querySelector(".box");
const icon = box.querySelector(".img");

icon.classList.toggle("bo");
icon.addEventListener("click", () => {
    box.classList.toggle("active");
    if (box.classList.contains("active")) {
        input.focus();
        icon.classList.remove("bo");
    } 
    else {
        input.value = "";
        icon.classList.add("bo");
    }
});