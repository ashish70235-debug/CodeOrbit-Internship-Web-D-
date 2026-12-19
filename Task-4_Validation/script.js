const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    let isValid = true;

    // Clear previous errors
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll("input, textarea").forEach(input => {
        input.classList.remove("invalid");
    });

    successMessage.textContent = "";


    // Name validation
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required.");
        isValid = false;
    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required.");
        isValid = false;
    }
    else if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Enter a valid email address.");
        isValid = false;
    }


    // Phone validation
    const phonePattern = /^\d{10}$/;

    if (!phonePattern.test(phoneInput.value.trim())) {
        showError(phoneInput, "Enter a valid 10-digit phone number.");
        isValid = false;
    }


    // Subject validation
    if (subjectInput.value.trim() === "") {
        showError(subjectInput, "Subject is required.");
        isValid = false;
    }


    // Message validation
    if (messageInput.value.trim() === "") {
        showError(messageInput, "Message is required.");
        isValid = false;
    }


    // Success message
    if (isValid) {

        successMessage.textContent =
            "Your message has been submitted successfully!";

        form.reset();
    }

});


// Reusable error function
function showError(input, message) {

    const parent = input.parentElement;
    const error = parent.querySelector(".error");

    error.textContent = message;

    input.classList.add("invalid");
}