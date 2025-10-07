let currentSlide = 0;
const slides = document.querySelectorAll('.slideshow .slide');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

showSlide(currentSlide);
  // Change slide every 3 seconds
  setInterval(nextSlide, 7000);