const ledRed = document.getElementById("led-red");
const ledBlue = document.getElementById("led-blue");
const ledGreen = document.getElementById("led-green");


ledRed.addEventListener("click", function() {
    ledRed.classList.toggle("red");
});
ledBlue.addEventListener("click", function() {
    ledBlue.classList.toggle("blue");
});
ledGreen.addEventListener("click", function() {
    ledGreen.classList.toggle("green");
});
