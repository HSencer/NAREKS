
  const imagePaths = [
    './img/Thumbs1.png',
    './img/Thumbs2.png',
    './img/Thumbs3.png',
    './img/Thumbs4.png',
    './img/Thumbs5.png',
    './img/Thumbs6.png',
    './img/Thumbs7.png',
    './img/Thumbs8.png',
    './img/Thumbs9.png'
  ];

  const visibleCount = 5;
  const slider = document.getElementById('slider');

  // 1. Создаем карточки из массива
  imagePaths.forEach(path => {
    const card = document.createElement('div');
    card.className = 'img-card ';

    const img = document.createElement('img');
    img.src = path;

    card.appendChild(img);
    slider.appendChild(card);
  });

  // 2. Клонируем первые 5 карточек в конец (для бесконечности)
  for (let i = 0; i < visibleCount; i++) {
    const clone = slider.children[i].cloneNode(true);
    slider.appendChild(clone);
  }
  
  let index = 0;

  function nextSlide() {
    index++;
    slider.style.transition = 'transform 0.5s ease-in-out';
    slider.style.transform = `translateX(-${index * 20}%)`;

    // Когда дошли до конца, быстро возвращаемся в начало
    if (index === imagePaths.length) {
      setTimeout(() => {
        slider.style.transition = 'none';
        slider.style.transform = 'translateX(0%)';
        index = 0;
      }, 500); // должно совпадать с CSS transition
    }
  }

  setInterval(nextSlide, 3000);
