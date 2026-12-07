
// 1. GREETING BASED ON TIME

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {

    greeting.innerText = "Good morning, I am Anusha";

} else if (hour < 18) {

    greeting.innerText = "Good afternoon, I am Anusha";

} else {

    greeting.innerText = "Good evening, I am Anusha";

}


// 2. DARK MODE

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.innerText = "Light Mode";

    } else {

        themeButton.innerText = "Dark Mode";

    }

});


// 3. CONTACT FORM

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.innerText =
        "Thank you, " + name + "! Your message was received.";

    contactForm.reset();

});
