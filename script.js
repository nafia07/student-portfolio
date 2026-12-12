
// Select the theme button
const themeToggle = document.getElementById("theme-toggle");

// Check previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Dark / Light Mode Toggle
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "light");
    }

});

// Smooth navigation
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigating to:", link.textContent);
    });
});

// Welcome message
console.log("Welcome to my Portfolio Website!");
console.log("Website loaded successfully!");
