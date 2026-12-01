document.addEventListener('DOMContentLoaded', () => {
    // 1. Инициализация корзины из localStorage (или пустой массив)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // 2. Находим элементы на странице
    const cartContainer = document.getElementById('cart-container');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const cartSummary = document.getElementById('cart-summary');

    // 3. Функция сохранения корзины в localStorage и обновления счетчика
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }

    // 4. Функция обновления счетчика в шапке
    function updateCartCount() {
        if (cartCount) {
            // Считаем общее количество товаров (учитывая quantity)
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }

        // Обработчик кнопки "Оформить заявку" в корзине
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Корзина пуста!');
                return;
            }
            showNotification('Заявка успешно оформлена! (имитация)');
            cart = []; // Очищаем корзину
            saveCart();
            renderCart();
        });
    }

    // 5. Функция отрисовки корзины
    function renderCart() {
        if (!cartContainer) return;
        
        cartContainer.innerHTML = ''; // Очищаем контейнер

        // Если корзина пуста
        if (cart.length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'Ваша корзина пуста. Перейдите в каталог, чтобы добавить товары.';
            emptyMsg.style.padding = '20px';
            emptyMsg.style.background = '#f7f7f7';
            emptyMsg.style.borderLeft = '4px solid #b00020';
            cartContainer.append(emptyMsg);
            
            if (cartSummary) cartSummary.style.display = 'none';
            return;
        }

        if (cartSummary) cartSummary.style.display = 'block';

        // Отрисовываем каждый товар
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.style.display = 'flex';
            cartItem.style.alignItems = 'center';
            cartItem.style.gap = '20px';
            cartItem.style.borderBottom = '1px solid #ddd';
            cartItem.style.padding = '15px 0';

            // Картинка
            const img = document.createElement('img');
            img.src = `images/${item.image}`;
            img.alt = item.title;
            img.style.width = '80px';
            img.style.height = '80px';
            img.style.objectFit = 'cover';
            img.style.borderRadius = '8px';

            // Информация
            const info = document.createElement('div');
            info.style.flex = '1';

            const title = document.createElement('h3');
            title.textContent = item.title;
            title.style.margin = '0 0 5px 0';

            const price = document.createElement('p');
            price.textContent = `${item.price} руб. x ${item.quantity} шт.`;
            price.style.margin = '0';
            price.style.color = '#666';

            info.append(title, price);

            // Кнопка удаления
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Удалить';
            removeBtn.className = 'button button--secondary';
            removeBtn.style.padding = '5px 10px';
            removeBtn.style.fontSize = '14px';
            
            removeBtn.addEventListener('click', () => {
                // Удаляем по индексу
                cart.splice(index, 1);
                saveCart();
                renderCart();
            });

            cartItem.append(img, info, removeBtn);
            cartContainer.append(cartItem);
        });

        // Считаем итоговую сумму через reduce
        const totalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = totalSum;
        }
    }

    // 6. Функция добавления товара (будет вызываться из каталога)
    window.addToCart = function(productId) {
        // Находим товар в массиве products (из data.js)
        const product = products.find(p => p.id === productId);
        
        if (!product) return;

        // Проверяем, есть ли уже такой товар в корзине
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1; // Увеличиваем количество
        } else {
            // Добавляем новый товар с quantity: 1
            cart.push({ ...product, quantity: 1 });
        }

        saveCart();
        
        // Если мы на странице корзины, перерисовываем её
        if (cartContainer) {
            renderCart();
        } else {
            // Если мы в каталоге, просто показываем уведомление (простое)
            showNotification(`Товар "${product.title}" добавлен в корзину!`);
        }
    };

    // 7. Первоначальная инициализация при загрузке страницы
    updateCartCount();
    if (cartContainer) {
        renderCart();
    }

    // Функция для всплывающего уведомления
    function showNotification(message) {
        // Создаем элемент
        const notification = document.createElement('div');
        notification.textContent = message;
        
        // Стилизуем его (фиксируем в правом нижнем углу)
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = '#168a2f';
        notification.style.color = '#fff';
        notification.style.padding = '12px 24px';
        notification.style.borderRadius = '8px';
        notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        notification.style.zIndex = '9999';
        notification.style.transition = 'opacity 0.3s ease';
        
        document.body.append(notification);

        // Удаляем через 3 секунды
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

});