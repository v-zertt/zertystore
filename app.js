/**
 * ZERTY APPLICATION CORE
 * ПОВНИЙ КОД БЕЗ СКОРОЧЕНЬ
 */

// Функція для створення порожнього квадрата (SVG)
function getSquareSVG() {
    return `<div class="square-placeholder"></div>`;
}

// Рендеринг каталогу товарів
function renderCatalog(data) {
    const container = document.getElementById('catalog');
    if (!container) return;
    
    // Отримуємо мову (за замовчуванням українська)
    const currentLang = prefs.lang || 'uk';
    const t = LANGUAGES[currentLang];

    container.innerHTML = data.map((i, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.05}s">
            <div class="product-image-container">
                ${i.img ? `<img src="${i.img}" style="width:100%; height:100%; object-fit:cover;">` : getSquareSVG()}
            </div>
            <div class="product-info">
                <h3>${i.name}</h3>
                <p>${formatPrice(i.price)}</p>
                <button class="add-btn" onclick="addItem(${i.id})">${t.add}</button>
            </div>
        </div>
    `).join('');
}

// Додавання товару в кошик
function addItem(id) {
    const product = INVENTORY.find(x => x.id === id);
    if (product) {
        // Створюємо унікальний ID для кожної одиниці в кошику
        cart.push({...product, uid: Date.now() + Math.random()});
        save();
        refresh();
        
        // Легка вібрація при додаванні (для мобільних)
        if (navigator.vibrate) {
            navigator.vibrate(15);
        }
    }
}

// Видалення товару з кошика
function removeItem(uid) {
    cart = cart.filter(x => x.uid !== uid);
    save();
    refresh();
}

// Оновлення всього інтерфейсу (кошик, лічильники)
function refresh() {
    const currentLang = prefs.lang || 'uk';
    const t = LANGUAGES[currentLang];
    
    // Оновлення баджа на іконці кошика
    const badge = document.getElementById('bag-badge');
    if (badge) badge.innerText = cart.length;

    // Рендеринг списку товарів у кошику
    const list = document.getElementById('cart-items-list');
    if (list) {
        if (cart.length === 0) {
            list.innerHTML = `<div style="text-align:center; padding-top:100px; opacity:0.3; font-size:12px; letter-spacing:2px;">${t.empty}</div>`;
        } else {
            list.innerHTML = cart.map(i => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:20px 0; border-bottom:1px solid #eee;">
                    <div style="text-align:left;">
                        <p style="font-size:12px; font-weight:700; margin:0; letter-spacing: -0.5px;">${i.name}</p>
                        <p style="font-size:11px; margin-top:5px; color: #555;">${formatPrice(i.price)}</p>
                    </div>
                    <button onclick="removeItem(${i.uid})" style="cursor:pointer; background: none; border: none; font-size:18px; padding: 10px;">✕</button>
                </div>
            `).join('');
        }
    }

    // Оновлення фінальної ціни
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const finalPriceElement = document.getElementById('final-price');
    if (finalPriceElement) {
        finalPriceElement.innerText = formatPrice(total);
    }

    // Перерендер каталогу (щоб назви кнопок теж оновилися)
    renderCatalog(INVENTORY);
}

// Керування кількістю колонок
function setColumns(n) {
    document.documentElement.style.setProperty('--cols', n);
    prefs.cols = n;
    save();
    
    // Оновлення активного стану кнопок
    const btn1 = document.getElementById('btn-1');
    const btn2 = document.getElementById('btn-2');
    if (btn1 && btn2) {
        btn1.classList.toggle('active', n === 1);
        btn2.classList.toggle('active', n === 2);
    }
}

// Відкриття бокової панелі
function openDrawer(id) {
    const drawer = document.getElementById(id);
    const mask = document.getElementById('ui-mask');
    if (drawer && mask) {
        drawer.classList.add('active');
        mask.classList.add('active');
        document.body.style.overflow = 'hidden'; // Заборона скролу фону
    }
}

// Закриття всіх панелей
function closeAll() {
    const drawers = document.querySelectorAll('.drawer');
    const mask = document.getElementById('ui-mask');
    drawers.forEach(d => d.classList.remove('active'));
    if (mask) mask.classList.remove('active');
    document.body.style.overflow = 'auto'; // Повернення скролу
}

// Функція пошуку
function appSearch(query) {
    const filtered = INVENTORY.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase())
    );
    renderCatalog(filtered);
}

// Ініціалізація при завантаженні вікна
window.onload = () => {
    // Встановлюємо збережену кількість колонок
    setColumns(prefs.cols || 2);
    
    // Логіка приховування лоадера
    setTimeout(() => {
        const loader = document.getElementById('main-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 800);
        }
        // Перший запуск оновлення інтерфейсу
        refresh();
    }, 1200);
};
