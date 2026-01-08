const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");

let index = 0;

document.querySelector(".next").addEventListener("click", () => {
    index++;

    if(index >= images.length){
        index = 0;
    }

    slides.style.transform = `translateX(-${index * 500}px)`;  // images ko left side move krna
});

document.querySelector(".prev").addEventListener("click", () => {
    index--;

    if(index < 0){
        index = images.length - 1;
    }

    slides.style.transform = `translateX(-${index * 500}px)`;
});
