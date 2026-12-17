const carouselTrack = document.querySelector(".carousel-track");
const previousButton = document.querySelector(".carousel-button--previous");
const nextButton = document.querySelector(".carousel-button--next");

if (carouselTrack && previousButton && nextButton) {
    const slides = carouselTrack.querySelectorAll("img");
    let currentSlide = 0;
    let autoplayTimer;

    function showSlide(index) {
        if (slides.length === 0) {
            return;
        }

        currentSlide = (index + slides.length) % slides.length;
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function startAutoplay() {
        window.clearInterval(autoplayTimer);
        if (slides.length > 1 && !document.hidden) {
            autoplayTimer = window.setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        }
    }

    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startAutoplay();
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startAutoplay();
    });

    document.addEventListener("visibilitychange", startAutoplay);
    startAutoplay();
}
