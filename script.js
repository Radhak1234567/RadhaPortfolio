
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Hamburger menu
if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after selecting a page
    mainNav.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

}

// Automatically update footer year
document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});
