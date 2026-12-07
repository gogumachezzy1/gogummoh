/**
 * Sweet Chezzy Goguma - Public Header & Footer Renderer (Pure HTML/JS)
 */

function renderPublicLayout(activePage = '') {
    const cartCount = getCartCount();
    const categories = getCategories();
    const qParam = getQueryParam('q') || '';

    const catLinksHtml = categories.length > 0
        ? categories.map(c => `
            <li>
                <a class="dropdown-item py-2" href="katalog.html?kategori=${c.id}">
                    <i class="bi ${escapeHtml(c.icon || 'bi-tag')} text-purple me-2"></i> ${escapeHtml(c.nama_kategori)}
                </a>
            </li>`).join('')
        : `<li><a class="dropdown-item py-2" href="katalog.html?kategori=1">Makanan Ringan</a></li>`;

    const headerEl = document.getElementById('appHeader');
    if (headerEl) {
        headerEl.innerHTML = `
        <!-- Top Info Bar -->
        <div class="bg-purple text-white py-1 px-3 d-none d-md-block small" style="background: linear-gradient(90deg, #3e1759, #5e2a84) !important;">
            <div class="container d-flex justify-content-between align-items-center">
                <div>
                    <span><i class="bi bi-patch-check-fill text-warning me-1"></i> 100% Asli Ubi Ungu Alami Tanpa Pewarna Buatan</span>
                    <span class="ms-3 text-white-50">|</span>
                    <span class="ms-3"><i class="bi bi-truck me-1"></i> Pengiriman Cepat ke Seluruh Indonesia</span>
                </div>
                <div>
                    <a href="https://api.whatsapp.com/send?phone=${STORE_CONFIG.PHONE}&text=Halo%20Admin%20Sweet%20Chezzy%20Goguma,%20saya%20butuh%20bantuan" target="_blank" class="text-white text-decoration-none me-3">
                        <i class="bi bi-whatsapp me-1"></i> CS WhatsApp: ${STORE_CONFIG.PHONE_DISPLAY}
                    </a>
                    <a href="admin/login.html" class="text-white-50 text-decoration-none">
                        <i class="bi bi-shield-lock me-1"></i> Admin Area
                    </a>
                </div>
            </div>
        </div>

        <!-- Main Navbar -->
        <nav class="navbar navbar-expand-lg navbar-custom sticky-top">
            <div class="container">
                <a class="navbar-brand d-flex align-items-center" href="index.html">
                    <div class="navbar-brand-badge me-2 shadow-sm">
                        <span>🍠</span>
                    </div>
                    <div>
                        <span class="fw-bolder fs-4 text-purple">Sweet Chezzy</span> <span class="fw-bold fs-4 text-dark">Goguma</span>
                        <span class="d-block small text-muted" style="font-size: 0.68rem; margin-top: -3px; letter-spacing: 0.5px;">KATALOG & OLAHAN UBI UNGU</span>
                    </div>
                </a>

                <div class="d-flex align-items-center d-lg-none gap-2">
                    <a href="keranjang.html" class="btn btn-outline-purple position-relative p-2 rounded-circle" style="width: 40px; height: 40px;" aria-label="Keranjang Belanja">
                        <i class="bi bi-cart3"></i>
                        ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}
                    </a>
                    <button class="navbar-toggler border-0 shadow-none p-1" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
                        <i class="bi bi-list fs-2 text-purple"></i>
                    </button>
                </div>

                <div class="collapse navbar-collapse" id="navbarContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'index' ? 'active' : ''}" href="index.html">
                                <i class="bi bi-house-door me-1"></i> Beranda
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${activePage === 'katalog' ? 'active' : ''}" href="katalog.html">
                                <i class="bi bi-grid me-1"></i> Katalog Produk
                            </a>
                        </li>
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="catDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <i class="bi bi-tags me-1"></i> Kategori
                            </a>
                            <ul class="dropdown-menu border-0 shadow-sm rounded-3 py-2" aria-labelledby="catDropdown">
                                <li><a class="dropdown-item py-2" href="katalog.html"><i class="bi bi-grid-fill text-purple me-2"></i> Semua Kategori</a></li>
                                <li><hr class="dropdown-divider"></li>
                                ${catLinksHtml}
                            </ul>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="index.html#manfaat">
                                <i class="bi bi-heart-pulse me-1"></i> Khasiat Sehat
                            </a>
                        </li>
                    </ul>

                    <form class="d-flex me-3 mb-2 mb-lg-0" action="katalog.html" method="GET">
                        <div class="input-group">
                            <input class="form-control rounded-start-pill border-purple bg-light ps-3" type="search" name="q" placeholder="Cari bolu, keripik, tepung..." aria-label="Search" value="${escapeHtml(qParam)}" style="font-size: 0.9rem; width: 220px;">
                            <button class="btn btn-purple rounded-end-pill px-3" type="submit" aria-label="Cari">
                                <i class="bi bi-search"></i>
                            </button>
                        </div>
                    </form>

                    <div class="d-none d-lg-flex align-items-center">
                        <a href="keranjang.html" class="btn btn-outline-purple position-relative rounded-pill px-3 py-2 d-flex align-items-center">
                            <i class="bi bi-cart3 fs-5 me-2"></i>
                            <span>Keranjang</span>
                            ${cartCount > 0 ? `<span class="badge bg-danger rounded-pill ms-2">${cartCount}</span>` : ''}
                        </a>
                    </div>
                </div>
            </div>
        </nav>`;
    }

    const footerEl = document.getElementById('appFooter');
    if (footerEl) {
        const year = new Date().getFullYear();
        footerEl.innerHTML = `
        <a href="https://api.whatsapp.com/send?phone=${STORE_CONFIG.PHONE}&text=Halo%20Admin%20Sweet%20Chezzy%20Goguma,%20saya%20ingin%20tanya%20produk%20ubi%20ungu" 
           class="btn btn-whatsapp rounded-circle position-fixed shadow-lg d-flex align-items-center justify-content-center text-white" 
           style="bottom: 25px; right: 25px; width: 60px; height: 60px; z-index: 999; font-size: 2rem;" 
           target="_blank" 
           data-bs-toggle="tooltip" 
           data-bs-placement="left" 
           title="Chat WhatsApp Kami"
           aria-label="Hubungi via WhatsApp">
            <i class="bi bi-whatsapp"></i>
        </a>

        <footer class="footer-custom mt-5">
            <div class="container pb-4">
                <div class="row g-4">
                    <div class="col-lg-4 col-md-6">
                        <div class="d-flex align-items-center mb-3">
                            <div class="navbar-brand-badge me-2 shadow-sm bg-white" style="color: #5e2a84;">
                                <span>🍠</span>
                            </div>
                            <span class="fw-bold fs-4 text-white">Sweet Chezzy</span> <span class="fw-bold fs-4 text-warning">Goguma</span>
                        </div>
                        <div class="d-flex gap-2">
                            <a href="#" class="btn btn-sm btn-outline-light rounded-circle" style="width: 36px; height: 36px;" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                            <a href="#" class="btn btn-sm btn-outline-light rounded-circle" style="width: 36px; height: 36px;" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                            <a href="#" class="btn btn-sm btn-outline-light rounded-circle" style="width: 36px; height: 36px;" aria-label="TikTok"><i class="bi bi-tiktok"></i></a>
                            <a href="https://api.whatsapp.com/send?phone=${STORE_CONFIG.PHONE}" class="btn btn-sm btn-outline-light rounded-circle" style="width: 36px; height: 36px;" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-6">
                        <h6 class="text-white fw-bold mb-3">Kategori Produk</h6>
                        <ul class="list-unstyled small">
                            <li class="mb-2"><a href="katalog.html?kategori=1"><i class="bi bi-chevron-right me-1 text-warning"></i> Makanan Ringan</a></li>
                        </ul>
                    </div>

                    <div class="col-lg-2 col-md-6">
                        <h6 class="text-white fw-bold mb-3">Tautan Cepat</h6>
                        <ul class="list-unstyled small">
                            <li class="mb-2"><a href="index.html"><i class="bi bi-chevron-right me-1 text-warning"></i> Beranda</a></li>
                            <li class="mb-2"><a href="katalog.html"><i class="bi bi-chevron-right me-1 text-warning"></i> Semua Katalog</a></li>
                            <li class="mb-2"><a href="keranjang.html"><i class="bi bi-chevron-right me-1 text-warning"></i> Keranjang Belanja</a></li>
                            <li class="mb-2"><a href="index.html#manfaat"><i class="bi bi-chevron-right me-1 text-warning"></i> Manfaat Ubi Ungu</a></li>
                            <li class="mb-2"><a href="admin/login.html"><i class="bi bi-chevron-right me-1 text-warning"></i> Login Admin</a></li>
                        </ul>
                    </div>

                    <div class="col-lg-4 col-md-6">
                        <h6 class="text-white fw-bold mb-3">Hubungi & Layanan Pelanggan</h6>
                        <div class="small text-white-50 mb-3">
                            <div class="mb-2"><i class="bi bi-geo-alt-fill text-warning me-2"></i> ${STORE_CONFIG.LOCATION}</div>
                            <div class="mb-2"><i class="bi bi-whatsapp text-warning me-2"></i> +62 831-7374-2103 (Layanan Cepat WA)</div>
                            <div class="mb-2"><i class="bi bi-envelope-fill text-warning me-2"></i> ${STORE_CONFIG.EMAIL}</div>
                            <div><i class="bi bi-clock-fill text-warning me-2"></i> Buka Setiap Hari: 08.00 - 21.00 WIB</div>
                        </div>

                        <h6 class="text-white fw-bold mb-2">Metode Pembayaran</h6>
                        <div class="d-flex flex-wrap gap-2">
                            <span class="badge bg-light text-dark px-2 py-1"><i class="bi bi-qr-code me-1"></i> QRIS</span>
                            <span class="badge bg-light text-dark px-2 py-1"><i class="bi bi-cash-coin me-1"></i> Bayar di Tempat (COD)</span>
                        </div>
                    </div>
                </div>

                <hr class="border-secondary my-4">

                <div class="row align-items-center">
                    <div class="col-md-6 text-center text-md-start small text-white-50">
                        &copy; ${year} <strong>Sweet Chezzy Goguma</strong>. Dikembangkan untuk UMKM & Pecinta Kuliner Ubi Ungu.
                    </div>
                    <div class="col-md-6 text-center text-md-end small text-white-50 mt-2 mt-md-0">
                        Built with <i class="bi bi-heart-fill text-danger"></i> Bootstrap 5 & Web Storage
                    </div>
                </div>
            </div>
        </footer>`;
    }

    renderFlash('flashContainer');

    if (window.bootstrap) {
        const tooltipList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipList.map(el => new bootstrap.Tooltip(el));
    }
}
