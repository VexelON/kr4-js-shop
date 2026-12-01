document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.querySelector('.order-form'); 
    const successMessage = document.getElementById('success-message');

    if (!orderForm) return;

    // Функция для вывода ошибки
    function showError(input, message) {
        const parent = input.parentElement;
        let errorElement = parent.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.style.color = '#b00020';
            errorElement.style.fontSize = '13px';
            errorElement.style.display = 'block';
            errorElement.style.marginTop = '4px';
            parent.appendChild(errorElement);
        }
        errorElement.textContent = message;
        input.classList.add('is-invalid');
        input.style.borderColor = '#b00020';
    }

    // Функция для очистки ошибки
    function clearError(input) {
        const parent = input.parentElement;
        const errorElement = parent.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
        input.classList.remove('is-invalid');
        input.style.borderColor = '';
    }

    orderForm.addEventListener('submit', (event) => {
        event.preventDefault(); // ВАЖНО: отменяем перезагрузку страницы
        let isValid = true;

        // Ищем поля (для страницы order.html)
        const nameInput = document.getElementById('order-name-page');
        const emailInput = document.getElementById('order-email-page');
        const phoneInput = document.getElementById('order-phone-page');

        // Валидация Имени
        if (nameInput) {
            if (nameInput.value.trim().length < 2) {
                showError(nameInput, 'Введите имя (мин. 2 символа)');
                isValid = false;
            } else {
                clearError(nameInput);
            }
        }

        // Валидация Email
        if (emailInput) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Введите корректный e-mail');
                isValid = false;
            } else {
                clearError(emailInput);
            }
        }

        // Валидация Телефона
        if (phoneInput) {
            const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                showError(phoneInput, 'Введите корректный номер телефона');
                isValid = false;
            } else {
                clearError(phoneInput);
            }
        }

        // Если всё ок
        if (isValid) {
            orderForm.reset(); // Очищаем форму
            if (successMessage) {
                successMessage.hidden = false;
                setTimeout(() => { successMessage.hidden = true; }, 3000);
            }
            
            // Закрываем модалку, если она открыта (для index.html)
            const dialog = document.getElementById('order-dialog');
            if (dialog && dialog.open) {
                dialog.close();
            }
        }
    });

    // Очистка ошибок при вводе
    orderForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => clearError(input));
    });
});