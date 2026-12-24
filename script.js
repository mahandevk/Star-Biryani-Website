const headerContainer = document.querySelector(".header-container");
let previousScrollY = window.scrollY;

if (headerContainer) {
    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;
        const scrollingDown = currentScrollY > previousScrollY;

        if (scrollingDown && currentScrollY > 40) {
            headerContainer.classList.add("is-collapsed");
        } else if (!scrollingDown || currentScrollY <= 40) {
            headerContainer.classList.remove("is-collapsed");
        }

        previousScrollY = currentScrollY;
    }, { passive: true });
}

const slides = document.querySelectorAll(".hero-slide");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let visibleSlide = 0;

if (slides.length > 1 && !prefersReducedMotion) {
    window.setInterval(() => {
        slides[visibleSlide].classList.remove("is-visible");
        visibleSlide = (visibleSlide + 1) % slides.length;
        slides[visibleSlide].classList.add("is-visible");
    }, 3000);
}

