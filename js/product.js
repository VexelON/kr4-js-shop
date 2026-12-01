document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1; // По умолчанию Товар 1
    
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Меняем заголовок и цену
    const h1 = document.querySelector('h1');
    const priceEl = document.querySelector('.product-card__price');
    
    if (h1) h1.textContent = product.title;
    if (priceEl) priceEl.textContent = `Цена: ${product.price} руб.`;
    
    // Меняем кнопку "Оформить заявку" на "В корзину"
    const btn = document.querySelector('.button--primary');
    if (btn) {
        btn.textContent = 'В корзину';
        btn.addEventListener('click', () => window.addToCart(product.id));
    }
});