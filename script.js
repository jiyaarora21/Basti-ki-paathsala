const images = ['bg1.jpg', 'bg2.jpg']; // replace with your image file names
let current = 0;

function updateBackground() {
  document.querySelector('.hero').style.backgroundImage = `url(${images[current]})`;
}

function nextSlide() {
  current = (current + 1) % images.length;
  updateBackground();
}

function prevSlide() {
  current = (current - 1 + images.length) % images.length;
  updateBackground();
}
