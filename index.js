const colorBox = document.getElementById("colorBox");
const resetBtn = document.getElementById("resetBtn");

colorBox.addEventListener("click", () => {
    colorBox.style.backgroundColor = "blue";
});

colorBox.addEventListener("mouseenter", () => {
    colorBox.style.backgroundColor = "lightgreen";
});

resetBtn.addEventListener("click", () => {
    colorBox.style.backgroundColor = "white";
});