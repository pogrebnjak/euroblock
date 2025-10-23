// wwwroot/js/main.js
// Скрипты для слайдера, бургер-меню, текста и 3x3 блока
document.addEventListener('DOMContentLoaded', function () {
    // Проверка инициализации Swiper
    const swiperContainer = document.querySelector('.mySwiper');
    if (!swiperContainer) {
        console.error('Swiper container (.mySwiper) not found! Check _HeroSlider.cshtml and Swiper.js inclusion.');
        return;
    }

    // Инициализация Swiper
    var swiper = new Swiper('.mySwiper', {
        loop: true,
        autoplay: {
            delay: 3000, // Пауза между слайдами
        },
        speed: 1000, // Скорость переключения слайда
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        on: {
            init: function () {
                console.log('Swiper initialized');
                // Добавляем рамку на первый слайд
                const wrapper = document.querySelector('.slider-frame-animation-wrapper');
                if (wrapper) {
                    console.log('Adding initial border-appear class');
                    wrapper.classList.add('border-appear');
                    setTimeout(() => {
                        wrapper.classList.remove('border-appear');
                        wrapper.classList.add('border-exit');
                        setTimeout(() => {
                            wrapper.classList.remove('border-exit');
                        }, 600); // Время анимации ухода рамки (0.6с)
                    }, 600); // Время анимации появления рамки (0.6с)
                } else {
                    console.error('Slider frame wrapper not found! Check _HeroSlider.cshtml.');
                }
            },
            slideChangeTransitionStart: function () {
                const wrapper = document.querySelector('.slider-frame-animation-wrapper');
                if (wrapper) {
                    console.log('Adding border-appear class for slide transition');
                    wrapper.classList.remove('border-exit'); // Убираем класс ухода
                    wrapper.classList.add('border-appear'); // Рамка заходит
                } else {
                    console.error('Slider frame wrapper not found! Check _HeroSlider.cshtml.');
                }
            },
            slideChangeTransitionEnd: function () {
                const wrapper = document.querySelector('.slider-frame-animation-wrapper');
                if (wrapper) {
                    console.log('Adding border-exit class for slide transition');
                    wrapper.classList.remove('border-appear'); // Убираем класс появления
                    wrapper.classList.add('border-exit'); // Рамка уходит
                    setTimeout(() => {
                        wrapper.classList.remove('border-exit'); // Очищаем класс
                    }, 600); // Время анимации ухода рамки (0.6с)
                }
            },
        }
    });

    // Бургер-меню
    const burgerBtn = document.getElementById('burgerToggle');
    const topMenu = document.querySelector('.top-menu');
    if (burgerBtn && topMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('open');
            topMenu.classList.toggle('active');
            console.log('Burger menu toggled');
        });
    } else {
        console.error('Burger button or top menu not found! Check _Header.cshtml.');
    }
});

// Надпись перед 3x3
document.addEventListener("DOMContentLoaded", function () {
    const textEl = document.getElementById("animated-text");
    if (textEl) {
        const text = textEl.innerText;
        textEl.innerHTML = ""; // Очистить
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement("span");
            span.className = "scroll-letter";
            span.innerText = text[i];
            textEl.appendChild(span);
        }
        const letters = document.querySelectorAll(".scroll-letter");
        window.addEventListener("scroll", () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const textOffset = textEl.offsetTop;
            const progress = Math.min(Math.max((scrollY + windowHeight - textOffset) / 600, 0), 1);
            const total = letters.length;
            const visibleCount = Math.floor(progress * total);
            letters.forEach((el, i) => {
                if (i <= visibleCount) {
                    el.style.color = "#fff";
                } else {
                    el.style.color = "#777";
                }
            });
        });
    }
});

// Плавный скролл 3x3
document.addEventListener("scroll", () => {
    const videoBlock = document.getElementById("zoom-video-container");
    if (videoBlock) {
        const video = document.getElementById("zoom-video");
        const rect = videoBlock.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const middle = windowHeight / 2;
        const distanceFromCenter = (middle - rect.top) / windowHeight;
        if (distanceFromCenter >= 0 && distanceFromCenter <= 1.2) {
            const scale = 1 + distanceFromCenter * 1.5;
            video.style.transform = `scale(${scale})`;
        }
        if (distanceFromCenter < 0) {
            video.style.transform = `scale(1)`;
        }
    }
});

// Обработчик события прокрутки страницы
document.addEventListener("scroll", () => {
    // Получаем основной блок по его ID
    const block = document.getElementById("zoomBlock");

    // Если блок существует, выполняем дальнейшие действия
    if (block) {
        // Получаем необходимые элементы внутри блока
        const grid = block.querySelector(".zoom-grid");
        const overlay = document.getElementById("zoomOverlay");
        const target = document.getElementById("zoomTarget");

        // Получаем размеры и положение блока и целевого элемента
        const blockRect = block.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        // Высота окна браузера
        const windowHeight = window.innerHeight;
        // Центр окна по вертикали
        const centerY = windowHeight / 2;
        // Центр целевого элемента по вертикали
        const targetCenter = targetRect.top + targetRect.height / 2;

        // Расстояние от центра окна до центра целевого элемента
        const distanceFromCenter = Math.abs(centerY - targetCenter);

        // Проверка, находится ли целевой элемент в пределах 200px от центра окна
        if (distanceFromCenter < 200) {
            // Нормализуем значение от 0 до 1, чтобы плавно изменять эффекты
            const normalized = 1 - (distanceFromCenter / 200);
            // Вычисляем масштаб, увеличение от 1 до 2.5
            const scale = 1 + normalized * 1.5;

            // Применяем масштаб к элементу Grid
            grid.style.transform = `scale(${scale})`;
            // Регулируем прозрачность наложения (эффект фокуса)
            overlay.style.opacity = normalized.toFixed(2);
            // Меняем позицию overlay для эффекта "поднимающегося" элемента
            overlay.style.bottom = `${10 + normalized * 40}%`;

            // Проходим по всем элементам внутри grid, кроме элементов с классом "center-video"
            grid.querySelectorAll(".zoom-item:not(.center-video)").forEach(item => {
                // Уменьшаем прозрачность элементов по мере приближения к центру
                item.style.opacity = `${1 - normalized * 1.2}`;
            });

            // Если внутри целевого элемента есть видео, трансформируем его в масштабе
            const video = target.querySelector("video");
            if (video) {
                // Применяем масштаб с центровкой
                video.style.transform = `translate(-50%, -50%) scale(${scale})`;
            }

            // Если масштаб достигает или превышает 2.5, фиксируем элемент изображения
            if (scale >= 2.5) {
                target.classList.add("fixed-video");
            } else {
                target.classList.remove("fixed-video");
            }
        } else {
            // Если целевой элемент вне области 200px, сбрасываем эффекты назад
            grid.style.transform = "scale(1)";
            overlay.style.opacity = 0;
            overlay.style.bottom = "-100%";

            // Восстанавливаем полноту прозрачности у элементов
            grid.querySelectorAll(".zoom-item:not(.center-video)").forEach(item => {
                item.style.opacity = "1";
            });

            // Сброс трансформации видео (если есть)
            const video = target.querySelector("video");
            if (video) {
                video.style.transform = `translate(-50%, -50%) scale(1)`;
            }

            // Удаляем класс фиксирования, если он был добавлен
            target.classList.remove("fixed-video");
        }
    }
});