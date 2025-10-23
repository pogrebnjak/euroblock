// wwwroot/js/contacts.js
// Анимации и обработка формы для страницы "Контакты"
document.addEventListener('DOMContentLoaded', function () {
    // Анимация появления секций при скролле
    const sections = document.querySelectorAll('.contacts-section');
    if (sections.length > 0) {
        console.log('Contacts page: Found', sections.length, 'sections for scroll animation');

        const observerOptions = {
            root: null,
            threshold: 0.2,
            rootMargin: '0px'
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    console.log('Contacts page: Section visible', entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    } else {
        console.error('Contacts page: No sections with .contacts-section found!');
    }

    // Анимация горизонтального сдвига и масштабирования для контактов и соцсетей
    const horizontalSections = document.querySelectorAll('.contacts-info, .contacts-social');
    if (horizontalSections.length > 0) {
        console.log('Contacts page: Found', horizontalSections.length, 'horizontal sections for animation');

        const itemObserverOptions = {
            root: null,
            threshold: 0.3,
            rootMargin: '0px'
        };

        const itemObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    console.log('Contacts page: Horizontal section visible', entry.target);

                    // Анимация масштабирования для дочерних элементов
                    const items = entry.target.querySelectorAll('.contact-item, .social-link');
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
        console.error('Contacts page: No horizontal sections found!');
    }

    // Обработка формы (логирование в консоль)
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            console.log('Form submitted:', { name, email, message });
            alert('Форма отправлена! Данные выведены в консоль.');
            form.reset();
        });
    } else {
        console.error('Contacts page: Form not found!');
    }
});