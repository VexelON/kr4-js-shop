document.addEventListener('DOMContentLoaded', () => {

    // Тёмная тема
    const themeToggle = document.getElementById('theme-toggle');
    
    // Проверяем сохраненную тему
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = 'Светлая тема';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            
            // Меняем текст кнопки
            themeToggle.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
            
            // Сохраняем в localStorage
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }



    // --- 1. Логика бургер-меню ---
    const navToggle = document.querySelector('.site-nav__toggle');
    const siteNav = document.getElementById('site-navigation');

    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            siteNav.classList.toggle('site-nav--open');
        });
    }

    // --- 2. Логика модального окна и формы (только для index.html) ---
    const orderDialog = document.getElementById('order-dialog');
    const closeDialogButton = document.getElementById('close-order-dialog');
    const selectedProductInput = document.getElementById('selected-product');
    const orderForm = document.getElementById('order-form');
    const successMessage = document.getElementById('success-message');

    // Делегирование событий для кнопок "Заказать"
    if (orderDialog) {
        document.body.addEventListener('click', (event) => {
            // Проверяем, была ли нажата кнопка "Заказать"
            if (event.target.classList.contains('product-card__button')) {
                // Берем ID или название из data-атрибута
                const productName = event.target.dataset.product || event.target.dataset.id;
                if (selectedProductInput) {
                    selectedProductInput.value = productName;
                }
                orderDialog.showModal();
            }
        });
    }

    if (closeDialogButton && orderDialog) {
        closeDialogButton.addEventListener('click', () => {
            orderDialog.close();
        });
    }

    // Логика отправки формы в модалке (простая, без сложной валидации)
    if (orderForm && successMessage && orderDialog) {
        orderForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Тут можно добавить простую проверку, но для модалки пока оставим так
            successMessage.hidden = false;
            orderForm.reset();
            orderDialog.close();
            
            setTimeout(() => {
                successMessage.hidden = true;
            }, 3000);
        });
    }
});