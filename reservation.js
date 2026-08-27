let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
  document.querySelector('.carousel-container').style.transform = `translateX(-${currentSlide * 100}%)`;
}

setInterval(showNextSlide, 4000);
