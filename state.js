const INVENTORY = [
    { id: 501, name: "LAPTOP PRO 14", price: 78000, specs: "M3 Pro, 16GB, 512GB", stock: 3, img: "q.png", type: "laptop", cpu: "M3 Pro", ram: "16GB", screen: "14.2 Liquid Retina", battery: "18 годин" },
    { id: 502, name: "PHONE 15 ULTRA", price: 52000, specs: "A17 Pro, 256GB, Black", stock: 12, img: "w.png", type: "phone", cpu: "A17 Pro", ram: "8GB", screen: "6.7 OLED", battery: "29 годин" },
    { id: 503, name: "HEADPHONES MAX", price: 24000, specs: "Active Noise Cancelling", stock: 5, img: "e.png", type: "audio", cpu: "H1 Chip", ram: "N/A", screen: "N/A", battery: "20 годин" },
    { id: 504, name: "WATCH SERIES 9", price: 18500, specs: "45mm, GPS, Midnight", stock: 0, img: "r.png", type: "watch", cpu: "S9 SiP", ram: "N/A", screen: "1.9 Always-on", battery: "18 годин" },
    { id: 505, name: "TABLET AIR 11", price: 29000, specs: "M2 Chip, 128GB, Blue", stock: 8, img: "t.png", type: "tablet", cpu: "M2", ram: "8GB", screen: "11 Liquid Retina", battery: "10 годин" },
    { id: 506, name: "SMART SPEAKER G2", price: 4200, specs: "High-Fidelity Sound", stock: 20, img: "y.png", type: "audio", cpu: "A8", ram: "N/A", screen: "N/A", battery: "Mains" },
    { id: 601, name: "LAPTOP AIR 15", price: 62000, specs: "M3, 8GB, 256GB", stock: 5, img: "l1.png", type: "laptop", cpu: "M3", ram: "8GB", screen: "15.3 Liquid Retina", battery: "18 годин" },
    { id: 602, name: "LAPTOP STUDIO", price: 115000, specs: "M3 Max, 32GB, 1TB", stock: 2, img: "l2.png", type: "laptop", cpu: "M3 Max", ram: "32GB", screen: "16.2 Liquid Retina", battery: "22 години" },
    { id: 603, name: "PHONE 15 BASE", price: 34000, specs: "A16, 128GB, Blue", stock: 15, img: "p1.png", type: "phone", cpu: "A16", ram: "6GB", screen: "6.1 OLED", battery: "20 годин" },
    { id: 604, name: "PHONE SE NEXT", price: 21000, specs: "A15, 64GB, White", stock: 10, img: "p2.png", type: "phone", cpu: "A15", ram: "4GB", screen: "4.7 LCD", battery: "15 годин" },
    { id: 605, name: "WATCH ULTRA 2", price: 39000, specs: "49mm, Titanium", stock: 4, img: "w1.png", type: "watch", cpu: "S9 SiP", ram: "N/A", screen: "2.1 Sapphire", battery: "36 годин" },
    { id: 606, name: "WATCH SE 2", price: 12000, specs: "40mm, Aluminium", stock: 20, img: "w2.png", type: "watch", cpu: "S8", ram: "N/A", screen: "1.6 Retina", battery: "18 годин" }
];

let cart = JSON.parse(localStorage.getItem('z_cart')) || [];
let prefs = JSON.parse(localStorage.getItem('z_prefs')) || { lang: 'uk', currency: 'UAH', cols: 2 };

function save() {
    localStorage.setItem('z_cart', JSON.stringify(cart));
    localStorage.setItem('z_prefs', JSON.stringify(prefs));
}

function formatPrice(n) {
    return n.toLocaleString('uk-UA') + " " + (prefs.currency || 'UAH');
}

const LANGUAGES = {
    uk: { add: "ДОДАТИ" },
    en: { add: "ADD" }
};

function addItem(id) {
    cart.push(id);
    save();
    const badge = document.getElementById('bag-badge');
    if (badge) badge.innerText = cart.length;
}
