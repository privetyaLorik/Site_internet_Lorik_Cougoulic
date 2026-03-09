const stars = document.querySelectorAll(".star");
const infoBox = document.querySelector(".info-box");
const title = document.getElementById("info-title");
const text = document.getElementById("info-text");
const imageLeft = document.querySelector(".image-left");
const imageRight = document.querySelector(".image-right");

let hasScrolled = false; // scroll unique

stars.forEach(star => {
    star.addEventListener("mouseenter", () => {
        // texte
        title.textContent = star.dataset.title;
        text.textContent = star.dataset.text;
        infoBox.classList.add("active");

        // scroll unique
        if(!hasScrolled){
            infoBox.scrollIntoView({ behavior: 'smooth', block: 'end' });
            hasScrolled = true;
        }

        // images comme le texte
        imageLeft.style.backgroundImage = `url(${star.dataset.imgLeft})`;
        imageRight.style.backgroundImage = `url(${star.dataset.imgRight})`;
        imageLeft.classList.add("active");
        imageRight.classList.add("active");
    });

    star.addEventListener("mouseleave", () => {
        infoBox.classList.remove("active");
        imageLeft.classList.remove("active");
        imageRight.classList.remove("active");
    });
});