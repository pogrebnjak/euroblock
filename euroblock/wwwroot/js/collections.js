document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.collections-container');
    const topRow = container.querySelector('.top-row');
    const bottomRow = container.querySelector('.bottom-row');

    function updateScrollEffect() {
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const start = windowHeight * 0.8;
        const end = -container.offsetHeight;

        const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);

        // Максимальное смещение: 60vw (или px, если нужно точнее)
        const maxShift = 10; // % на сколько уходят за экран коллекции
        const shift = maxShift * progress;

        topRow.style.transform = `translateX(-${shift}%)`;
        bottomRow.style.transform = `translateX(${shift}%)`;
    }

    window.addEventListener('scroll', updateScrollEffect);
    window.addEventListener('resize', updateScrollEffect);
    updateScrollEffect(); // Запуск при загрузке
});
