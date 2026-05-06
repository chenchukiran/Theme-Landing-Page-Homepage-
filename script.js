const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
});

prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
});
// Auto slide
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 4000);

/* =============== HAMBURGER MENU FUNCTIONALITY =============== */
const hamburgerMenu = document.getElementById("hamburgerMenu");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

if (hamburgerMenu) {
    hamburgerMenu.addEventListener("click", () => {
        hamburgerMenu.classList.add("active");
        mobileMenu.classList.add("active");
        mobileMenuBackdrop.classList.add("active");
    });
}

if (closeMenu) {
    closeMenu.addEventListener("click", () => {
        hamburgerMenu.classList.remove("active");
        mobileMenu.classList.remove("active");
        mobileMenuBackdrop.classList.remove("active");
    });
}

if (mobileMenuBackdrop) {
    mobileMenuBackdrop.addEventListener("click", () => {
        hamburgerMenu.classList.remove("active");
        mobileMenu.classList.remove("active");
        mobileMenuBackdrop.classList.remove("active");
    });
}

mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
        hamburgerMenu.classList.remove("active");
        mobileMenu.classList.remove("active");
        mobileMenuBackdrop.classList.remove("active");
    });
});

/* =============== SCROLL NAVIGATION BUTTONS =============== */
const scrollUpBtn = document.getElementById("scrollUpBtn");
const scrollDownBtn = document.getElementById("scrollDownBtn");

if (scrollUpBtn) {
    scrollUpBtn.addEventListener("click", () => {
        window.scrollBy({
            top: -window.innerHeight * 0.8,
            behavior: "smooth"
        });
    });
}

if (scrollDownBtn) {
    scrollDownBtn.addEventListener("click", () => {
        window.scrollBy({
            top: window.innerHeight * 0.8,
            behavior: "smooth"
        });
    });
}