
// ======================================
// 1. DARK MODE / LIGHT MODE
// ======================================

// Get the theme button
const themeButton = document.getElementById("theme-toggle");

// Function to apply the selected theme
function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeButton) {
        themeButton.textContent = isDark
            ? "Light Mode"
            : "Dark Mode";

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );
    }

    // Save the selected theme
    localStorage.setItem("portfolio-theme", theme);
}


// Get the previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply the saved theme
applyTheme(savedTheme === "dark" ? "dark" : "light");


// Listen for theme button clicks
if (themeButton) {

    themeButton.addEventListener("click", function () {

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        if (isDarkMode) {
            applyTheme("light");
        } else {
            applyTheme("dark");
        }

    });

}


// ======================================
// 2. RESPONSIVE NAVIGATION MENU
// ======================================

// Get the menu button and navigation links
const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


// Function to close the navigation menu
function closeMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    navLinks.classList.remove("show");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


// Open and close the navigation menu
if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.textContent = isOpen ? "×" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });

}
// ======================================
// 3. PROJECT FILTERING
// ======================================

const projectFilterButtons =
    document.querySelectorAll(".filter-button");

const projectCards =
    document.querySelectorAll(".project-card");

projectFilterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        // Update active button
        projectFilterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        // Filter projects
        projectCards.forEach(function(card) {

            const projectCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === projectCategory;

            card.classList.toggle("hidden", !shouldShow);

        });

    });

});
