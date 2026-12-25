
// 1. DARK MODE AND LIGHT MODE

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});


// 2. CONTACT FORM EMAIL VALIDATION

const contactForm = document.getElementById("contactForm");

const emailInput = document.getElementById("email");

const emailError = document.getElementById("emailError");

const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent = "";
    successMessage.textContent = "";

    if (email === "") {

        emailError.textContent = "Please enter your email address.";

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

    } else {

        successMessage.textContent = "Form submitted successfully!";

        contactForm.reset();

    }

});


// 3. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 250) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
