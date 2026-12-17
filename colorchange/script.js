const redButton = document.getElementById("red");
const blueButton = document.getElementById("blue");
const greenButton = document.getElementById("green");
const resetButton = document.getElementById("reset");

const heading = document.querySelector("h1");

// Red button
redButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "red";
    heading.style.color = "white";
    heading.textContent = "Welcome to Red Mode";
});

// Blue button
blueButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "blue";
    heading.style.color = "white";
    heading.textContent = "Welcome to Blue Mode";
});

// Green button
greenButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "green";
    heading.style.color = "white";
    heading.textContent = "Welcome to Green Mode";
});

// Reset button
resetButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "white";
    heading.style.color = "black";
    heading.textContent = "Randomizer of background and buttons color change click a button";
});