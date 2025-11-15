
const slider = document.querySelector('.slider-body');
const slides = document.querySelectorAll('.slider-item');
const content = document.querySelector('.slider-content');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

// Функция для переключения слайда
function goToSlide(index) {
    currentIndex = index;
    content.style.transform = `translateX(${-index * 1440}px)`;

    // Обновляем активные точки
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');

    // Обновляем активные слайды
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

// Обработчик для точек навигации
document.querySelector('.slider-nav').addEventListener('click', (e) => {
    if (e.target.classList.contains('dot')) {
        const index = Array.from(dots).indexOf(e.target);
        goToSlide(index);
    }
});

// Автопереключение каждые 3 секунды
setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    goToSlide(currentIndex);
}, 3000);


let faq = document.querySelector('.faq');
faq.addEventListener('click', function (e) {
    let targetItem = e.target.closest('.faq-summary');
    if (!targetItem) return;
    let currentText = targetItem.nextElementSibling;
    targetItem.classList.toggle('active');
    if (targetItem.classList.contains('active')) {
        currentText.style.maxHeight = currentText.scrollHeight + 'px';
    } else {
        currentText.style.maxHeight = 0;
    }
})
