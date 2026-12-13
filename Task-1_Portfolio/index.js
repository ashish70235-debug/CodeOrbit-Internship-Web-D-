let words = [
    "Front-end developer",
    "Problem solver",
    "Lifelong learner"
];

// 2. Declare variables
let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;

// 3. Select the HTML element
let typedElement = document.getElementById("typeEffect");


// 4. Create the typing animation function
function typeEffect() {

    // Get the current phrase
    let currentWord = words[wordIndex];


    // 5. Increase or decrease characterIndex
    if (isDeleting === false) {
        characterIndex++;
    } 
    else {
        characterIndex--;
    }


    // 6. Display the current characters
    typedElement.textContent = currentWord.substring(0, characterIndex);


    // 7. Set animation speed
    let delay;

    if (isDeleting === true) {
        delay = 40;
    } 
    else {
        delay = 90;
    }


    // 8. Check if typing is completed
    if (isDeleting === false && characterIndex === currentWord.length) {

        isDeleting = true;

        delay = 1400;
    }


    // 9. Check if deleting is completed
    else if (isDeleting === true && characterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        // If we reach the last phrase, start again
        if (wordIndex === words.length) {
            wordIndex = 0;
        }

        delay = 300;
    }


    // 10. Call the function again after the delay
    setTimeout(typeEffect, delay);

}


// 11. Start the animation
typeEffect();


// Animation web page loading
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(".reveal").forEach((section) => {
    observer.observe(section);
});


//Hamburger btn

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
});



navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
    });

});

// Dark mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    if (document.documentElement.dataset.theme === "dark") {
        document.documentElement.dataset.theme = "light";
    } 
    else {
        document.documentElement.dataset.theme = "dark";
    }

});


// Store theme in browser
const themToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("theme") || "light";

document.documentElement.dataset.theme = currentTheme;

themeToggle.addEventListener("click", () => {

    currentTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.dataset.theme = currentTheme;

    localStorage.setItem("theme", currentTheme);

});


// form Submission

let toast = document.getElementById("toast");
let toastMessage = document.getElementById("toastMessage");

let toastTimer;

function showToast(message, type) {

    clearTimeout(toastTimer);

    toastMessage.textContent = message;

    toast.className = "";
    toast.classList.add(type);

    // Display notification
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    // Automatically hide after 3 seconds
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}


let form = document.getElementById("form");
let submitBtn = form.querySelector("button[type='submit']");


form.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Loading state
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {

        // Send form data
        let response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        // Check response
        if (response.ok) {

            showToast("Message sent successfully!", "success");

            form.reset();

        } else {

            showToast("Something went wrong. Please try again.", "error");

        }

    } catch (error) {

        showToast("Network error! Check your connection.", "error");

    } finally {

        // Restore button
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";

    }

});


// Modal 
const modal = document.getElementById("certificateModal");
const frame = document.getElementById("certificateFrame");
const closeBtn = document.getElementById("closeModal");

const credentialLinks = document.querySelectorAll(".viewCredential");

credentialLinks.forEach(link => {

    link.addEventListener("click", (e) => {

        e.preventDefault();

        frame.src = link.href;

        modal.showModal();

    });

});

closeBtn.addEventListener("click", () => {
    modal.close();
    frame.src = "";
});