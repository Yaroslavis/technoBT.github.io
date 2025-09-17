// animations.js – оптимизированная версия

function initializeAnimations() {
    console.log('Инициализация анимаций...');
    setupScrollAnimations();
    setupHoverAnimations();
    setupLoadAnimations();
    setupClickAnimations();
}

// ✅ Оптимизированная анимация при скролле (один слушатель)
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animation]');

    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;

        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) {
                const animationType = element.dataset.animation;
                element.classList.add(animationType);
            }
        });
    });
}

// ✅ Hover-анимации карточек
function handleCardMouseEnter(e) {
    const target = e.currentTarget;
    target.style.cssText = `
        transform: translateY(-10px) scale(1.02);
        box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        transition: all 0.4s ease;
    `;

    const image = target.querySelector('.product-image');
    if (image) image.style.transform = 'scale(1.1)';

    const button = target.querySelector('.add-to-cart');
    if (button) button.style.background = '#218838';
}

function handleCardMouseLeave(e) {
    const target = e.currentTarget;
    target.style.cssText = `
        transform: translateY(0) scale(1);
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: all 0.4s ease;
    `;

    const image = target.querySelector('.product-image');
    if (image) image.style.transform = 'scale(1)';

    const button = target.querySelector('.add-to-cart');
    if (button) button.style.background = '#28a745';
}

function setupHoverAnimations() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', handleCardMouseEnter);
        card.addEventListener('mouseleave', handleCardMouseLeave);
    });
}

// ✅ Анимации при загрузке страницы
function setupLoadAnimations() {
    const header = document.querySelector('.header');
    const heroContent = document.querySelector('.hero-content');

    if (header) {
        header.style.cssText = 'opacity:0; transform:translateY(-50px); transition: all 1s ease;';
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 500);
    }

    if (heroContent) {
        heroContent.style.cssText = 'opacity:0; transform:scale(0.8); transition: all 1.2s ease;';
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'scale(1)';
        }, 800);
    }
}

// ✅ Анимации кликов (эффект ripple)
function handleButtonClick(e) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255,255,255,0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
    `;

    e.target.style.position = 'relative';
    e.target.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

function setupClickAnimations() {
    const allButtons = document.querySelectorAll('button, .cta-button, .add-to-cart');
    allButtons.forEach(btn => btn.addEventListener('click', handleButtonClick));

    // Добавляем CSS для ripple один раз
    if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes ripple-animation {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ✅ Дополнительные полезные функции
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = timestamp => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function createFloatingElements() {
    for (let i = 0; i < 10; i++) {
        const floatingElement = document.createElement('div');
        floatingElement.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: rgba(0, 123, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation: float-animation ${Math.random() * 10 + 5}s infinite linear;
        `;
        document.body.appendChild(floatingElement);
    }

    if (!document.querySelector('#float-style')) {
        const floatStyle = document.createElement('style');
        floatStyle.id = 'float-style';
        floatStyle.textContent = `
            @keyframes float-animation {
                0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
                50% { transform: translateY(-100px) rotate(180deg); opacity: 0.5; }
                100% { transform: translateY(-200px) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(floatStyle);
    }
}

// cart.js – оптимизированная версия

const cartInstance = {
    items: [],
    total: 0,
    count: 0,
    isVisible: false,
    element: null
};

function initializeCart() {
    console.log('Инициализация корзины...');
    createCartElement();
    loadCartFromStorage();
    updateCartDisplay();
    setupCartEvents();
}

// ✅ Создание корзины в DOM (CSS добавляется один раз)
function createCartElement() {
    if (document.querySelector('#shopping-cart')) return;

    const cartHTML = `
        <div id="shopping-cart" class="cart-sidebar">
            <div class="cart-header">
                <h3>Корзина покупок</h3>
                <button class="close-cart">&times;</button>
            </div>
            <div class="cart-items-list"></div>
            <div class="cart-footer">
                <div class="cart-total">
                    <strong>Итого: <span id="cart-total-amount">0</span> ₽</strong>
                </div>
                <button class="checkout-btn">Оформить заказ</button>
            </div>
        </div>
        <div class="cart-overlay"></div>
    `;

    document.body.insertAdjacentHTML('beforeend', cartHTML);
    cartInstance.element = document.getElementById('shopping-cart');

    // События закрытия и оформления заказа
    document.querySelector('.close-cart').addEventListener('click', closeCart);
    document.querySelector('.cart-overlay').addEventListener('click', closeCart);
    document.querySelector('.checkout-btn').addEventListener('click', proceedToCheckout);

    // CSS добавляется один раз
    if (!document.querySelector('#cart-style')) {
        const cartStyles = document.createElement('style');
        cartStyles.id = 'cart-style';
        cartStyles.textContent = `
            .cart-sidebar {
                position: fixed;
                right: -400px;
                top: 0;
                width: 400px;
                height: 100vh;
                background: white;
                box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                z-index: 9999;
                transition: right 0.3s ease;
                display: flex;
                flex-direction: column;
            }
            .cart-sidebar.active { right: 0; }
            .cart-overlay {
                position: fixed; top: 0; left: 0;
                width: 100vw; height: 100vh;
                background: rgba(0,0,0,0.5);
                z-index: 9998;
                opacity: 0; visibility: hidden;
                transition: all 0.3s ease;
            }
            .cart-overlay.active { opacity: 1; visibility: visible; }
            .cart-header {
                padding: 20px; border-bottom: 1px solid #eee;
                display: flex; justify-content: space-between; align-items: center;
            }
            .close-cart {
                background: none; border: none; font-size: 24px; cursor: pointer;
            }
            .cart-items-list { flex: 1; overflow-y: auto; padding: 20px; }
            .cart-footer { padding: 20px; border-top: 1px solid #eee; }
            .checkout-btn {
                width: 100%; padding: 15px; background: #007bff; color: white;
                border: none; border-radius: 5px; font-size: 16px; cursor: pointer;
                margin-top: 10px;
            }
        `;
        document.head.appendChild(cartStyles);
    }
}

// ✅ Добавление товара в корзину
function addItemToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Товар не найден');
        return;
    }

    const existingItem = cartInstance.items.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartInstance.items.push({ ...product, quantity: 1 });
    }

    updateCartDisplay();
    saveCartToStorage();
    showCartNotification('Товар добавлен в корзину!');
    animateCartIcon();
}

// ✅ Удаление товара
function removeItemFromCart(productId) {
    cartInstance.items = cartInstance.items.filter(item => item.id !== productId);
    updateCartDisplay();
    saveCartToStorage();
    showCartNotification('Товар удален из корзины');
}

// ✅ Обновление количества
function updateItemQuantity(productId, newQuantity) {
    const item = cartInstance.items.find(i => i.id === productId);
    if (!item) return;

    if (newQuantity <= 0) {
        removeItemFromCart(productId);
    } else {
        item.quantity = newQuantity;
        updateCartDisplay();
        saveCartToStorage();
    }
}

// ✅ Обновление UI корзины
function updateCartDisplay() {
    updateCartCounter();
    updateCartTotal();
    renderCartItems();
}

function updateCartCounter() {
    cartInstance.count = cartInstance.items.reduce((sum, i) => sum + i.quantity, 0);

    const counter = document.querySelector('.cart-counter');
    if (counter) {
        counter.textContent = cartInstance.count;
        counter.style.display = cartInstance.count > 0 ? 'block' : 'none';
    }
}

function updateCartTotal() {
    cartInstance.total = cartInstance.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const totalElement = document.getElementById('cart-total-amount');
    if (totalElement) totalElement.textContent = formatPrice(cartInstance.total);
}

function renderCartItems() {
    const itemsList = document.querySelector('.cart-items-list');
    if (!itemsList) return;

    if (cartInstance.items.length === 0) {
        itemsList.innerHTML = '<p>Корзина пуста</p>';
        return;
    }

    itemsList.innerHTML = cartInstance.items.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-price">${formatPrice(item.price)} ₽</p>
                <div class="quantity-controls">
                    <button class="decrease-qty">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty">+</button>
                </div>
            </div>
            <button class="remove-item">×</button>
        </div>
    `).join('');

    // События для кнопок
    itemsList.querySelectorAll('.cart-item').forEach(itemEl => {
        const id = +itemEl.dataset.id;
        itemEl.querySelector('.decrease-qty').addEventListener('click', () => updateItemQuantity(id, getItemQuantity(id) - 1));
        itemEl.querySelector('.increase-qty').addEventListener('click', () => updateItemQuantity(id, getItemQuantity(id) + 1));
        itemEl.querySelector('.remove-item').addEventListener('click', () => removeItemFromCart(id));
    });
}

function getItemQuantity(productId) {
    const item = cartInstance.items.find(i => i.id === productId);
    return item ? item.quantity : 0;
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// ✅ Управление отображением
function showCart() {
    cartInstance.element.classList.add('active');
    document.querySelector('.cart-overlay').classList.add('active');
    cartInstance.isVisible = true;
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartInstance.element.classList.remove('active');
    document.querySelector('.cart-overlay').classList.remove('active');
    cartInstance.isVisible = false;
    document.body.style.overflow = '';
}

function clearCart() {
    cartInstance.items = [];
    cartInstance.total = 0;
    cartInstance.count = 0;
    updateCartDisplay();
    saveCartToStorage();
    showCartNotification('Корзина очищена');
}

// ✅ Хранилище
function saveCartToStorage() {
    try {
        localStorage.setItem('shopping-cart', JSON.stringify(cartInstance.items));
    } catch (e) {
        console.error('Ошибка сохранения корзины:', e);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('shopping-cart');
        if (savedCart) {
            cartInstance.items = JSON.parse(savedCart);
            updateCartDisplay();
        }
    } catch (e) {
        console.error('Ошибка загрузки корзины:', e);
    }
}

// ✅ События
function setupCartEvents() {
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && cartInstance.isVisible) closeCart();
    });
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    if (!cartIcon) return;

    cartIcon.style.transform = 'scale(1.2)';
    cartIcon.style.transition = 'transform 0.2s ease';

    setTimeout(() => { cartIcon.style.transform = 'scale(1)'; }, 200);
}

function showCartNotification(message) {
    if (typeof showNotification === 'function') {
        showNotification(message);
    }
}

function proceedToCheckout() {
    if (cartInstance.items.length === 0) {
        alert('Корзина пуста!');
        return;
    }

    alert(
        `Переход к оформлению заказа...\n\n` +
        `Товаров в корзине: ${cartInstance.count}\n` +
        `Общая сумма: ${formatPrice(cartInstance.total)} ₽`
    );
}

// ✅ Инициализация
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeCart, 500);
});


// main.js – оптимизированная версия

// ✅ Глобальные данные
let currentUser = null;
const products = [
  { id: 1, name: "Смартфон XTech Pro", price: 29990, image: "images/product1-large.jpg" },
  { id: 2, name: "Ноутбук GameBook Ultra", price: 89990, image: "images/product2-large.jpg" },
  { id: 3, name: "Наушники AudioMax", price: 12990, image: "images/product3-large.jpg" },
  { id: 4, name: "Планшет TabPro", price: 45990, image: "images/product4-large.jpg" },
  { id: 5, name: "Умные часы WatchSmart", price: 19990, image: "images/product5-large.jpg" },
  { id: 6, name: "Экшн-камера ActionPro", price: 24990, image: "images/product6-large.jpg" }
];

const cartData = { items: [], total: 0, count: 0 };

// ✅ Запуск после загрузки
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM загружен");
  initializeWebsite();
  setupEventListeners();
  updateCartDisplay();
});

// ✅ Инициализация сайта
function initializeWebsite() {
  console.log("Инициализация сайта...");
  document.querySelectorAll(".header, .navigation, .hero-banner, .products-section, .footer")
    .forEach(el => el && (el.style.opacity = "1"));
  console.log("Сайт готов к работе");
}

// ✅ Настройка событий
function setupEventListeners() {
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("resize", handleResize);
  window.addEventListener("load", handlePageLoad);

  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", handleButtonClick);
    btn.addEventListener("mouseover", () => (btn.style.cursor = "pointer"));
    btn.addEventListener("mouseout", () => (btn.style.cursor = ""));
  });
}

function handleButtonClick(e) {
  console.log("Кнопка нажата:", e.target.textContent);
  e.target.style.transform = "scale(0.95)";
  setTimeout(() => (e.target.style.transform = "scale(1)"), 150);
}

// ✅ Прокрутка к товарам
function scrollToProducts() {
  const section = document.getElementById("products");
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ✅ Управление корзиной
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cartData.items.find(i => i.id === productId);
  existing ? existing.quantity++ : cartData.items.push({ ...product, quantity: 1 });

  updateCartDisplay();
  showNotification("Товар добавлен в корзину!");
  animateCartButton(productId);
}

function updateCartDisplay() {
  cartData.total = cartData.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  cartData.count = cartData.items.reduce((sum, i) => sum + i.quantity, 0);
  console.log(`Корзина обновлена: ${cartData.count} товаров, сумма ${cartData.total} ₽`);
}

function animateCartButton(productId) {
  const btn = [...document.querySelectorAll(".add-to-cart")]
    .find(b => b.dataset.id == productId);
  if (!btn) return;

  btn.style.background = "#28a745";
  btn.textContent = "Добавлено!";
  setTimeout(() => {
    btn.style.background = "";
    btn.textContent = "Добавить в корзину";
  }, 2000);
}

// ✅ События окна
function handleScroll() {
  const scrollTop = window.scrollY;
  const header = document.querySelector(".header");
  if (header) header.style.backgroundColor = `rgba(255,255,255,${Math.min(scrollTop / 100, 1)})`;

  const hero = document.querySelector(".hero-image");
  if (hero) hero.style.transform = `translateY(${scrollTop * 0.3}px)`; // параллакс легче
}

function handleResize() {
  document.body.classList.toggle("mobile", window.innerWidth < 768);
}

function handlePageLoad() {
  console.log("Страница загружена");
  checkAllImages();
  preloadResources();
}

// ✅ Проверка изображений
function checkAllImages() {
  document.querySelectorAll("img").forEach(img => {
    if (!img.complete) console.warn("Не загружено:", img.src);
  });
}

// ✅ Предзагрузка ресурсов
function preloadResources() {
  ["images/hero-banner-large.jpg", "images/product1-large.jpg", "images/product2-large.jpg"]
    .forEach(src => new Image().src = src);
}

// ✅ Уведомления
function showNotification(message) {
  const n = document.createElement("div");
  n.className = "notification";
  n.textContent = message;
  n.style.cssText = `
    position: fixed; top: 20px; right: 20px;
    background: #28a745; color: #fff;
    padding: 15px 20px; border-radius: 5px;
    z-index: 9999; font-weight: bold;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    transform: translateX(100%); transition: transform 0.3s ease;
  `;
  document.body.appendChild(n);

  requestAnimationFrame(() => (n.style.transform = "translateX(0)"));
  setTimeout(() => {
    n.style.transform = "translateX(100%)";
    setTimeout(() => n.remove(), 300);
  }, 2500);
}
