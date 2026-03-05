function getSquareSVG() {
    return `
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" stroke="black" stroke-opacity="0.1"/>
    </svg>`;
}

function renderCatalog() {
    const container = document.getElementById('catalog');
    if (!container) return;
    
    const currentLang = prefs.lang || 'uk';
    const t = LANGUAGES[currentLang];

    // Рендеримо весь масив INVENTORY
    container.innerHTML = INVENTORY.map((i, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.03}s">
            <div class="product-image-container">
                ${i.img ? `<img src="${i.img}" alt="${i.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="square-placeholder" style="display:none;">${getSquareSVG()}</div>` : getSquareSVG()}
            </div>
            <div class="product-info">
                <h3>${i.name}</h3>
                <p class="price">${formatPrice(i.price)}</p>
                <button class="add-btn" onclick="addItem(${i.id})">${t.add}</button>
            </div>
        </div>
    `).join('');
}

function setColumns(n) {
    document.documentElement.style.setProperty('--cols', n);
    prefs.cols = n;
    save();
    const btn1 = document.getElementById('btn-1');
    const btn2 = document.getElementById('btn-2');
    if (btn1 && btn2) {
        btn1.classList.toggle('active', n === 1);
        btn2.classList.toggle('active', n === 2);
    }
}

function openDrawer(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    const mask = document.getElementById('ui-mask');
    if (mask) mask.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAll() {
    document.querySelectorAll('.drawer').forEach(d => d.classList.remove('active'));
    const mask = document.getElementById('ui-mask');
    if (mask) mask.classList.remove('active');
    document.body.style.overflow = 'auto';
}

window.addEventListener('DOMContentLoaded', () => {
    setColumns(prefs.cols);
    renderCatalog();
    
    const badge = document.getElementById('bag-badge');
    if (badge) badge.innerText = cart.length;

    setTimeout(() => {
        const loader = document.getElementById('main-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
        }
    }, 1200);
});
