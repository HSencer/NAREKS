
  const images = [
    "./img/NarSlider1.jpg",
    "./img/NarSlider2.jpg",
    "./img/NarSlider3.jpg",
    "./img/NarSlider4.jpg",
    "./img/NarSlider5.jpg"
  ];

  const texts = [
    "Nareks ilə layihələrinizə təcrübə və keyfiyyət qatın!",
    "Texnologiyaya mühəndislik toxunuşu!",
    "Mühəndisliklə keyfiyyət və innovasiyanın qovuşduğu yer!",
    "Ehtiyacınız olan güvənli elektrik həlli",
    "Prosesləri optimallaşdır, gəlirliliyi artır"
  ];

  let currentIndex = 0;

  const sliderImage = document.getElementById("slider-image");
  const sliderText = document.querySelector(".slider-text");

  function updateSlider() {
    sliderImage.src = images[currentIndex];
    sliderText.textContent = texts[currentIndex];
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateSlider();
  }

  document.querySelector(".next").addEventListener("click", nextSlide);
  document.querySelector(".prev").addEventListener("click", prevSlide);

  setInterval(nextSlide, 2000);