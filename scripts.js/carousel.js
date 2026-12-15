const carouselTrack = document.querySelector(".carousel-track");
const previousButton = document.querySelector(".carousel-button--previous");
const nextButton = document.querySelector(".carousel-button--next");

if (carouselTrack && previousButton && nextButton) {
    const slides = carouselTrack.querySelectorAll("img");
    let currentSlide = 0;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
    nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
}
