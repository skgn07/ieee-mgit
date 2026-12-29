
/* =========================================
   IEEE STUDENT BRANCH MGIT
   Main JavaScript
   ========================================= */

// 1. Mobile navigation

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const header = document.querySelector("header");

navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");

    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile navigation after selecting a link

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
    });
});


// 2. Highlight the active navigation link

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

sections.forEach((section) => {
    observer.observe(section);
});


// 3. Automatically update the footer year

const yearElement = document.getElementById("current-year");

yearElement.textContent = new Date().getFullYear();
