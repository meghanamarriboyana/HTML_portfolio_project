
// 1. Dark and Light Mode
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
});


// 2. Contact Form Validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const errorMessage = document.getElementById("errorMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        errorMessage.textContent = "Please enter your email address.";
        return;
    }

    if (!emailPattern.test(email)) {
        errorMessage.textContent = "Please enter a valid email address.";
        return;
    }

    errorMessage.textContent = "Message submitted successfully!";
    contactForm.reset();
});


// 3. Back to Top Button
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
