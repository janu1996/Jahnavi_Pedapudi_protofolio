
/* =========================================
   THEME MANAGEMENT
========================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme = savedTheme || (
    prefersDark ? "dark" : "light"
);


// Apply theme

function applyTheme(theme) {

    root.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);

    themeIcon.textContent = theme === "dark" ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}


// Initialize theme

applyTheme(initialTheme);


// Theme toggle event

themeToggle.addEventListener("click", () => {

    const currentTheme = root.getAttribute("data-theme");

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    applyTheme(newTheme);

});



/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-links a");


// Open / close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after clicking navigation links

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


// Close menu when pressing Escape

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.focus();

    }

});



/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


const revealElements = document.querySelectorAll(
    ".section-label, " +
    ".about-content, " +
    ".about-bottom, " +
    ".skills-content, " +
    ".projects-heading, " +
    ".project-row, " +
    ".contact-content, " +
    ".social-links"
);


// Add reveal animation only when reduced motion is not requested

if (!prefersReducedMotion) {

    revealElements.forEach((element) => {

        element.classList.add("reveal");

    });


    // Observe elements entering the viewport

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    // Start observing all reveal elements

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}



/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section");


const navObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach((link) => {

                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    if (isActive) {

                        link.setAttribute(
                            "aria-current",
                            "location"
                        );

                    } else {

                        link.removeAttribute("aria-current");

                    }

                });

            }

        });

    },

    {
        threshold: 0.35
    }

);


// Observe all main sections

sections.forEach((section) => {

    navObserver.observe(section);

});



/* =========================================
   CURRENT YEAR
========================================= */

const footerYear = document.getElementById("footerYear");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} PEDAPUDI JAHNAVI`;

}
