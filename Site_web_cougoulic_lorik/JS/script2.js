const html = document.documentElement;
const scrolly = document.querySelector(".timeline");

const item_1 = document.querySelector(".drap1");
const item_2 = document.querySelector(".drap2");
const item_3 = document.querySelector(".drap3");
const item_4 = document.querySelector(".drap4");

window.addEventListener('scroll', () => {

    let scrollRatio = window.scrollY / (html.scrollHeight - window.innerHeight);
    let scrollPercentil = scrollRatio * 100;

    scrolly.style.width = scrollPercentil + '%';

    // DRAPEAU 1 (0 → 25)
    item_1.style.opacity = Math.min(scrollPercentil / 25, 1);

    // DRAPEAU 2 (25 → 50)
    item_2.style.opacity = Math.min(Math.max((scrollPercentil - 25) / 25, 0), 1);

    // DRAPEAU 3 (50 → 75)
    item_3.style.opacity = Math.min(Math.max((scrollPercentil - 50) / 25, 0), 1);

    // DRAPEAU 4 (75 → 100)
    item_4.style.opacity = Math.min(Math.max((scrollPercentil - 75) / 25, 0), 1);

});