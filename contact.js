// Carousel auto défilement
let currentIndex = 0;
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');

function showNextSlide() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

setInterval(showNextSlide, 3000);

// Optionnel : soumission de formulaire simple
document.getElementById('formContact').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Votre message a bien été envoyé !');
    this.reset();
});
