const menuButton = document.querySelector(".menu");
const menuBars = document.querySelectorAll(".menu-bar");
const input = document.querySelector(".main-input");
const unorderedList = document.querySelector("ul");

menuButton.addEventListener('mouseenter', () => {
    menuBars.forEach((bar) => {
        bar.classList.add("glow");
    })
})

menuButton.addEventListener('mouseleave', () => {
    menuBars.forEach((bar) => {
        bar.classList.remove("glow");
    })
})

input.addEventListener("click", () => {
    input.classList.add("inputExpand");
})