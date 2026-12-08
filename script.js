// Open birthday surprise

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", function () {

    document.getElementById("index").scrollIntoView({
        behavior: "smooth"
    });

    openBtn.innerHTML = "Your little surprise is open! ♡";

});


// Reveal sections while scrolling

const sections = document.querySelectorAll(
    ".paper, .memory-card, .friendship-card, .final-card, .ending-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.1
});

sections.forEach((section) => {

    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";

    observer.observe(section);

});


// Floating decorations

const style = document.createElement("style");

style.innerHTML = `
.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
    transition: opacity 1s ease, transform 1s ease;
}
`;

document.head.appendChild(style);


// Smooth navigation

document.querySelectorAll(".index-grid a").forEach((link) => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});