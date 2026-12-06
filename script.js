// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {

    // Welcome message
    console.log("Welcome to Sani's Portfolio!");

    // Typing effect
    const roles = [
        "Computer Science Student",
        "Frontend Developer",
        "Tech Enthusiast",
        "Future Software Engineer"
    ];

    const roleElement = document.querySelector(".typing");

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        if (!roleElement) return;

        const currentRole = roles[roleIndex];

        if (!deleting) {
            roleElement.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            roleElement.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, deleting ? 50 : 100);
    }

    typeEffect();

});

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}
// Dark/Light Mode with Saved Preference
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

// Switch themes
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("portfolio-theme", "light");
            themeToggle.textContent = "🌙";
        } else {
            localStorage.setItem("portfolio-theme", "dark");
            themeToggle.textContent = "☀️";
        }

    });
}
