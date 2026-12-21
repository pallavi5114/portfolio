/* ==============================
   1. DARK / LIGHT THEME
================================ */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
} else {
    document.documentElement.setAttribute("data-theme", "light");
}

// Update theme button
function updateThemeButton() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

updateThemeButton();

// Theme toggle functionality
themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeButton();

});

/* ==============================
   2. SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {

    // Show all sections immediately
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

} else {

    const observerOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        observerOptions
    );

    // Observe each section
    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}

/* ==============================
   3. SMOOTH NAVIGATION
================================ */

const navigationLinks =
    document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        const targetSection =
            document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        }

    });

});

/* ==============================
   4. FOOTER BACK TO TOP
================================ */

const backToTop =
    document.querySelector(".footer a");

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });

}

/* ==============================
   5. CURRENT YEAR
================================ */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} DANGETI PALLAVI`;

}

/* ==============================
   6. EXTERNAL LINKS
================================ */

document.querySelectorAll(
    'a[target="_blank"]'
).forEach((link) => {

    link.setAttribute("rel", "noopener noreferrer");

});