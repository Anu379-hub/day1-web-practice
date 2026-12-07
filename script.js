
// Change greeting based on time

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.innerText = "Good morning, I am Anusha";
} else if (hour < 18) {
    greeting.innerText = "Good afternoon, I am Anusha";
} else {
    greeting.innerText = "Good evening, I am Anusha";
}


// Dark mode button

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerText = "Light";
    } else {
        themeButton.innerText = "Dark";
    }

});


// Contact form demonstration

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for your message!");

});
