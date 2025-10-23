// wwwroot/js/about.js
// Анимации для страницы "О нас" в стиле главной страницы
document.addEventListener('DOMContentLoaded', function () {
    // Анимация появления секций при скролле
    const sections = document.querySelectorAll('.animate-on-scroll');
    if (sections.length > 0) {
        console.log('About page: Found', sections.length, 'sections for scroll animation');

        const observerOptions = {
            root: null,
            threshold: 0.2,
            rootMargin: '0px'
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    console.log('About page: Section visible', entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    } else {
        console.error('About page: No sections with .animate-on-scroll found!');
    }

    // Анимация горизонтального сдвига и масштабирования для статистики, контактов, производства и layout
    const horizontalSections = document.querySelectorAll('.about-stats, .about-contacts, .about-production, .about-layout');
    if (horizontalSections.length > 0) {
        console.log('About page: Found', horizontalSections.length, 'horizontal sections for animation');

        const itemObserverOptions = {
            root: null,
            threshold: 0.3,
            rootMargin: '0px'
        };

        const itemObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    console.log('About page: Horizontal section visible', entry.target);

                    // Анимация масштабирования для дочерних элементов
                    const items = entry.target.querySelectorAll('.stat-item, .contact-item, .production-item, .layout-section');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, index * 200); // Задержка для последовательного появления
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, itemObserverOptions);

        horizontalSections.forEach(section => {
            itemObserver.observe(section);
        });
    } else {
        console.error('About page: No horizontal sections found!');
    }
});