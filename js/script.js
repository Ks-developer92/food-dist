


// Находим элементы слайдера
const slides = document.querySelectorAll(".offer__slide");
const prev = document.querySelector(".offer__slider-prev");
const next = document.querySelector(".offer__slider-next");
const current = document.querySelector("#current");
const total = document.querySelector("#total");

// Начальный индекс слайда
let slideIndex = 0;

// Инициализация счетчика общего количества слайдов
if (slides.length < 10) {
    total.textContent = `0${slides.length}`;
} else {
    total.textContent = slides.length;
}

// Главная функция показа слайда (аналог вашей tabShow)
function showSlides(index) {
    // Проверяем границы: если ушли за последний слайд — возвращаемся к первому
    if (index >= slides.length) {
        slideIndex = 0;
    }
    // Если ушли левее первого слайда — переходим к последнему
    if (index < 0) {
        slideIndex = slides.length - 1;
    }

    // Скрываем все слайды
    slides.forEach(slide => slide.classList.remove('show'));

    // Показываем текущий слайд (можно добавить "fade" для анимации, если этот класс есть в CSS)
    slides[slideIndex].classList.add('show');

    // Обновляем текущий номер слайда на странице
    if (slides.length < 10) {
        current.textContent = `0${slideIndex + 1}`;
    } else {
        current.textContent = slideIndex + 1;
    }
}

// Показываем самый первый слайд при загрузке страницы
showSlides(slideIndex);

// Обработчик для кнопки "Вперед"
next.onclick = () => {
    slideIndex++;
    showSlides(slideIndex);
};

// Обработчик для кнопки "Назад"
prev.onclick = () => {
    slideIndex--;
    showSlides(slideIndex);
};