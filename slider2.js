const sekiller = [
  'biuld1.jpg',
  'biuld2.jpg',
  'biuld3.jpg',
  'biuld4.jpg',
  'biuld5.jpg',
  'biuld6.jpg',
  'biuld7.jpg'
];

const otelAdlari = [
  'Sarabski Plaza',
  'Sabah Residence',
  'Şeredil Hotel',
  'Hilton Garden INN',
  'Agdam City Hotel',
  'Delte Telecom New Data Center',
  'Sevinc Mall AVM'
];  

const slaytIcerik = document.getElementById('slayt-icerik');
const indicatorWrapper = document.querySelector('.indicator-wrapper');

let indeks = 0;

const toplam = sekiller.length;
const toplamGorunen = 3;

// Объединяем массивы с копиями для бесконечного эффекта слайдера
const tumSekiller = sekiller.concat(sekiller.slice(0, 3));
const tumAdlar = otelAdlari.concat(otelAdlari.slice(0, 3));

// Создаем карточки с изображением, названием, кнопкой и оверлеем
tumSekiller.forEach((ad, i) => {
  const kart = document.createElement('div');
  kart.className = 'slayt-kart';
  kart.innerHTML = `
    <img src="img/${ad}" alt="${ad}">
    <div class="otel-basligi">${tumAdlar[i]}</div>
    <button class="etraf-btn">Ətraflı</button>
    <div class="etraf-overlay"></div>
  `;
  slaytIcerik.appendChild(kart);
});

// Создаем индикаторы
for (let i = 0; i < toplam; i++) {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');

  dot.addEventListener('click', () => {
    indeks = i;
    slaytIcerik.style.transition = 'transform 0.5s ease';
    slaytIcerik.style.transform = `translateX(-${indeks * (100 / toplamGorunen)}%)`;
    updateIndicators();
  });

  indicatorWrapper.appendChild(dot);
}

function updateIndicators() {
  const dots = document.querySelectorAll('.indicator-wrapper .dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === indeks % toplam);
  });
}

function ileriSur() {
  indeks++;
  slaytIcerik.style.transition = 'transform 0.5s ease';
  slaytIcerik.style.transform = `translateX(-${indeks * (100 / toplamGorunen)}%)`;
  updateIndicators();

  if (indeks === toplam) {
    setTimeout(() => {
      slaytIcerik.style.transition = 'none';
      indeks = 0;
      slaytIcerik.style.transform = 'translateX(0)';
      slaytIcerik.offsetHeight; // перезапуск transition
      slaytIcerik.style.transition = 'transform 0.5s ease';
      updateIndicators();
    }, 500);
  }
}

// Автоматическое переключение слайдов
setInterval(ileriSur, 3000);
