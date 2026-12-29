/* =========================================
   IEEE STUDENT BRANCH MGIT
   Main JavaScript
   ========================================= */

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const header = document.querySelector("header");

// Mobile navigation

function closeNavigation() {
    header.classList.remove("nav-open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
}

navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");

    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
        closeNavigation();
        navToggle.focus();
    }
});

// Highlight the active navigation link

const navLinks = mainNav.querySelectorAll("a");
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navLinks.forEach((link) => {
                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("is-active", isActive);
                });
            }
        });
    },
    {
        threshold: 0,
        rootMargin: "-30% 0px -60% 0px"
    }
);

sections.forEach((section) => observer.observe(section));

// Automatically update the footer year

document.getElementById("current-year").textContent =
    new Date().getFullYear();
