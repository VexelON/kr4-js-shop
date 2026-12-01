document.addEventListener('DOMContentLoaded', () => {
    // Находим контейнер, куда будем вставлять карточки
    const productsContainer = document.querySelector('.products-grid');
    if (!productsContainer) return; // Если мы не на странице каталога, выходим

    // Элементы управления (поиск, фильтр, сортировка)
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');
    const emptyMessage = document.getElementById('empty-message');

    // Функция для создания DOM-элемента карточки (без innerHTML!)
    function createProductCard(product) {
        const article = document.createElement('article');
        article.className = 'product-card';

        // Картинка
        const img = document.createElement('img');
        img.className = 'product-card__image';
        img.src = `images/${product.image}`;
        img.alt = product.title;
        img.loading = 'lazy';
        img.width = 640;
        img.height = 480;

        // Заголовок
        const title = document.createElement('h3');
        title.className = 'product-card__title';
        
        const titleLink = document.createElement('a');
        titleLink.href = `product.html?id=${product.id}`; // Передаем ID в ссылку
        titleLink.textContent = product.title;
        titleLink.style.color = 'inherit'; // Чтобы ссылка не была синей
        titleLink.style.textDecoration = 'none';
        
        title.append(titleLink);

        // Описание
        const desc = document.createElement('p');
        desc.className = 'product-card__description';
        desc.textContent = 'Краткое описание учебного товара.';

        // Цена
        const price = document.createElement('p');
        price.className = 'product-card__price';
        price.textContent = `Цена: ${product.price} руб.`;

        // Обертка для кнопок
        const btnWrapper = document.createElement('div');
        btnWrapper.style.display = 'flex';
        btnWrapper.style.gap = '10px';
        btnWrapper.style.marginTop = 'auto';

        if (product.isAvailable) {
            // Кнопка "В корзину"
            const addToCartBtn = document.createElement('button');
            addToCartBtn.className = 'button button--primary product-card__button';
            addToCartBtn.textContent = 'В корзину';
            addToCartBtn.type = 'button';
            addToCartBtn.addEventListener('click', () => {
                window.addToCart(product.id);
            });

            // Кнопка "Купить"
            const buyBtn = document.createElement('button');
            buyBtn.className = 'button button--secondary';
            buyBtn.textContent = 'Купить';
            buyBtn.type = 'button';
            buyBtn.addEventListener('click', () => {
                window.location.href = 'order.html';
            });

            btnWrapper.append(addToCartBtn, buyBtn);
        } else {
            const noStockBtn = document.createElement('button');
            noStockBtn.className = 'button button--secondary';
            noStockBtn.textContent = 'Нет в наличии';
            noStockBtn.disabled = true;
            noStockBtn.style.opacity = '0.5';
            btnWrapper.append(noStockBtn);
        }

        // Собираем карточку целиком и ВОЗВРАЩАЕМ её
        article.append(img, title, desc, price, btnWrapper);
        return article;
    }

    // Главная функция отрисовки (принимает массив для вывода)
    function renderProducts(productsToRender) {
        productsContainer.innerHTML = ''; // Очищаем контейнер перед новой отрисовкой
        
        if (productsToRender.length === 0) {
            if (emptyMessage) emptyMessage.style.display = 'block';
            return;
        }
        
        if (emptyMessage) emptyMessage.style.display = 'none';

        const fragment = document.createDocumentFragment();
        productsToRender.forEach(product => {
            fragment.append(createProductCard(product));
        });
        productsContainer.append(fragment);
    }

    // Функция фильтрации и сортировки
    function updateCatalog() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const selectedCategory = categorySelect ? categorySelect.value : 'all';
        const sortValue = sortSelect ? sortSelect.value : 'default';

        // 1. Фильтрация (создаем копию массива!)
        let filtered = products.filter(product => {
            const matchesSearch = product.title.toLowerCase().includes(searchTerm);
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });

        // 2. Сортировка (создаем еще одну копию перед сортировкой)
        if (sortValue === 'price-asc') {
            filtered = [...filtered].sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-desc') {
            filtered = [...filtered].sort((a, b) => b.price - a.price);
        } else if (sortValue === 'name') {
            filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
        }

        // 3. Отрисовка
        renderProducts(filtered);
    }

    // Вешаем обработчики событий
    if (searchInput) searchInput.addEventListener('input', updateCatalog);
    if (categorySelect) categorySelect.addEventListener('change', updateCatalog);
    if (sortSelect) sortSelect.addEventListener('change', updateCatalog);

    // Первоначальная отрисовка при загрузке
    updateCatalog();
});