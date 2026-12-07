/**
 * Sweet Chezzy Goguma - Pure Client-Side Data Store & Helpers (No PHP/MySQL Required)
 */

const STORE_CONFIG = {
    PHONE: '6283173742103',
    PHONE_DISPLAY: '0831-7374-2103',
    NAME: 'Sweet Chezzy Goguma',
    TAGLINE: 'Pusat Olahan Ubi Ungu Alami & Berkualitas',
    EMAIL: 'info@sweetchezzygoguma.id',
    LOCATION: 'UBSI Karawang, Jawa Barat',
    ADMIN_EMAIL: 'admin@pedia.com',
    ADMIN_PASS: 'admin321',
    ADMIN_NAME: 'Administrator Sweet Chezzy Goguma'
};

const STORAGE_KEYS = {
    CATEGORIES: 'scg_categories_v1',
    PRODUCTS: 'scg_products_v1',
    CART: 'scg_cart_v1',
    ORDERS: 'scg_orders_v1',
    ADMIN_SESSION: 'scg_admin_session_v1',
    FLASH: 'scg_flash_v1'
};

const DEFAULT_CATEGORIES = [
    {
        id: 1,
        nama_kategori: 'Makanan Ringan',
        slug: 'makanan-ringan',
        deskripsi: 'Camilan renyah dan gurih berbahan dasar ubi ungu asli',
        icon: 'bi-cup-hot'
    }
];

const DEFAULT_PRODUCTS = [
    {
        id: 3,
        kategori_id: 1,
        nama_produk: 'Sweet Cheese Goguma',
        slug: 'sweet-cheese-goguma',
        deskripsi: 'Stik camilan bertekstur kriuk dengan paduan rasa manis gurih yang pas di lidah. Dikemas higienis dengan ziplock praktis untuk menjaga kerenyahan kapan saja.',
        harga: 16000,
        stok: 10,
        berat: 140,
        gambar: 'ubi_1796602482_665.jpeg',
        is_featured: 0,
        created_at: '2026-11-16T19:19:23'
    },
    {
        id: 9,
        kategori_id: 1,
        nama_produk: 'Sweet Choco Goguma',
        slug: 'sweet-choco-goguma',
        deskripsi: 'Variant Coklat',
        harga: 15000,
        stok: 10,
        berat: 140,
        gambar: 'ubi_1796602666_393.jpeg',
        is_featured: 0,
        created_at: '2026-12-04T17:11:33'
    },
    {
        id: 10,
        kategori_id: 1,
        nama_produk: 'Sweet Choco Cheese Goguma',
        slug: 'sweet-choco-cheese-goguma',
        deskripsi: 'Varian Cokelat dan Keju',
        harga: 18000,
        stok: 10,
        berat: 140,
        gambar: 'ubi_1796602603_712.jpeg',
        is_featured: 0,
        created_at: '2026-12-07T07:16:43'
    }
];

function initStoreDefaults() {
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify({}));
    }
}

initStoreDefaults();

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function rupiah(angka) {
    const num = Math.round(Number(angka) || 0);
    return 'Rp ' + num.toLocaleString('id-ID');
}

function formatTanggal(isoString) {
    if (!isoString) return '-';
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    const bulanIndo = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const tgl = String(d.getDate()).padStart(2, '0');
    const bln = bulanIndo[d.getMonth()];
    const thn = d.getFullYear();
    const jam = String(d.getHours()).padStart(2, '0');
    const mnt = String(d.getMinutes()).padStart(2, '0');
    return `${tgl} ${bln} ${thn}, ${jam}:${mnt} WIB`;
}

function slugify(text) {
    return String(text || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function whatsappUrl(phone, text) {
    let clean = String(phone || '').replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) {
        clean = '62' + clean.slice(1);
    }
    return `https://api.whatsapp.com/send?phone=${encodeURIComponent(clean)}&text=${encodeURIComponent(text)}`;
}

function getProductImageUrl(gambar, basePrefix = '') {
    if (!gambar) return `${basePrefix}assets/img/hero-ubi.png`;
    if (gambar.startsWith('data:') || gambar.startsWith('http://') || gambar.startsWith('https://')) {
        return gambar;
    }
    return `${basePrefix}assets/img/produk/${gambar}`;
}

// ========================================================
// Categories CRUD
// ========================================================
function getCategories() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES)) || [];
    } catch {
        return [];
    }
}

function saveCategories(cats) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(cats));
}

function getCategoryById(id) {
    return getCategories().find(c => Number(c.id) === Number(id)) || null;
}

// ========================================================
// Products CRUD
// ========================================================
function getProducts() {
    try {
        const prods = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
        const cats = getCategories();
        return prods.map(p => {
            const cat = cats.find(c => Number(c.id) === Number(p.kategori_id));
            return {
                ...p,
                nama_kategori: cat ? cat.nama_kategori : 'Tanpa Kategori',
                cat_icon: cat ? cat.icon : 'bi-tag'
            };
        });
    } catch {
        return [];
    }
}

function saveProducts(prods) {
    const clean = prods.map(({ nama_kategori, cat_icon, ...rest }) => rest);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(clean));
}

function getProductById(id) {
    return getProducts().find(p => Number(p.id) === Number(id)) || null;
}

// ========================================================
// Cart Management
// ========================================================
function getCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || {};
    } catch {
        return {};
    }
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function getCartCount() {
    const cart = getCart();
    return Object.values(cart).reduce((sum, item) => sum + (parseInt(item.qty, 10) || 1), 0);
}

function getCartTotal() {
    const cart = getCart();
    return Object.values(cart).reduce((sum, item) => sum + (Number(item.harga) * (parseInt(item.qty, 10) || 1)), 0);
}

function addToCart(productId, qty = 1) {
    const prod = getProductById(productId);
    if (!prod) return { ok: false, message: 'Produk tidak ditemukan.' };
    if (Number(prod.stok) <= 0) {
        setFlash('danger', 'Maaf, stok produk ini sedang habis.');
        return { ok: false };
    }

    const cart = getCart();
    const key = String(prod.id);
    const currentQty = cart[key] ? parseInt(cart[key].qty, 10) : 0;
    let newQty = currentQty + Math.max(1, parseInt(qty, 10) || 1);

    if (newQty > Number(prod.stok)) {
        newQty = Number(prod.stok);
        setFlash('warning', `Jumlah disesuaikan dengan sisa stok maksimal yang tersedia (${prod.stok} item).`);
    } else {
        setFlash('success', `Produk "${prod.nama_produk}" berhasil dimasukkan ke keranjang!`);
    }

    cart[key] = {
        id: prod.id,
        nama_produk: prod.nama_produk,
        harga: Number(prod.harga),
        gambar: prod.gambar,
        berat: Number(prod.berat),
        stok: Number(prod.stok),
        qty: newQty
    };
    saveCart(cart);
    return { ok: true };
}

function removeFromCart(productId) {
    const cart = getCart();
    const key = String(productId);
    if (cart[key]) {
        const name = cart[key].nama_produk;
        delete cart[key];
        saveCart(cart);
        setFlash('warning', `Produk "${name}" telah dihapus dari keranjang.`);
    }
}

function clearCart() {
    saveCart({});
    setFlash('info', 'Keranjang belanja telah dikosongkan.');
}

// ========================================================
// Orders Management
// ========================================================
function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
    } catch {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function getOrderById(id) {
    return getOrders().find(o => Number(o.id) === Number(id)) || null;
}

function generateOrderCode() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `UBI-${y}${m}${d}-${rand}`;
}

// ========================================================
// Flash Messages
// ========================================================
function setFlash(type, message) {
    localStorage.setItem(STORAGE_KEYS.FLASH, JSON.stringify({ type, message }));
}

function renderFlash(containerId = 'flashContainer') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const raw = localStorage.getItem(STORAGE_KEYS.FLASH);
    if (!raw) return;
    localStorage.removeItem(STORAGE_KEYS.FLASH);
    try {
        const flash = JSON.parse(raw);
        let icon = 'bi-info-circle';
        if (flash.type === 'success') icon = 'bi-check-circle-fill';
        if (flash.type === 'danger') icon = 'bi-exclamation-triangle-fill';
        if (flash.type === 'warning') icon = 'bi-exclamation-circle-fill';

        el.innerHTML = `
            <div class="alert alert-${escapeHtml(flash.type)} alert-dismissible fade show d-flex align-items-center shadow-sm" role="alert">
                <i class="bi ${icon} me-2 fs-5"></i>
                <div>${escapeHtml(flash.message)}</div>
                <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        setTimeout(() => {
            const alertEl = el.querySelector('.alert-dismissible');
            if (alertEl && window.bootstrap) {
                const bsAlert = bootstrap.Alert.getOrCreateInstance(alertEl);
                if (bsAlert) bsAlert.close();
            }
        }, 4000);
    } catch {}
}

// ========================================================
// Admin Auth
// ========================================================
function isAdminLoggedIn() {
    try {
        const sess = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION));
        return Boolean(sess && sess.loggedIn);
    } catch {
        return false;
    }
}

function getAdminSession() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION)) || {
            name: STORE_CONFIG.ADMIN_NAME,
            email: STORE_CONFIG.ADMIN_EMAIL
        };
    } catch {
        return { name: STORE_CONFIG.ADMIN_NAME, email: STORE_CONFIG.ADMIN_EMAIL };
    }
}

function loginAdmin(email, password) {
    if (email.trim().toLowerCase() === STORE_CONFIG.ADMIN_EMAIL && password === STORE_CONFIG.ADMIN_PASS) {
        localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify({
            loggedIn: true,
            name: STORE_CONFIG.ADMIN_NAME,
            email: STORE_CONFIG.ADMIN_EMAIL
        }));
        return true;
    }
    return false;
}

function logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    setFlash('info', 'Anda telah berhasil keluar dari sistem administrator.');
    window.location.href = 'login.html';
}

function requireAdmin() {
    if (!isAdminLoggedIn()) {
        setFlash('warning', 'Silakan masuk terlebih dahulu untuk mengakses panel administrator.');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}
