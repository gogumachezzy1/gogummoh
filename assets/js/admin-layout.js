/**
 * Sweet Chezzy Goguma - Admin Panel Layout & Auth Guard (Pure HTML/JS)
 */

function renderAdminLayout(pageTitle, activeNav) {
    if (!requireAdmin()) return false;

    const session = getAdminSession();
    const pendingCount = getOrders().filter(o => o.status === 'Pending').length;
    const year = new Date().getFullYear();

    const sidebarEl = document.getElementById('adminSidebar');
    if (sidebarEl) {
        sidebarEl.innerHTML = `
            <div class="d-flex align-items-center mb-4 pb-3 border-bottom border-secondary px-2">
                <div class="navbar-brand-badge me-2 shadow-sm" style="width: 38px; height: 38px; font-size: 1.2rem;">
                    <span>🍠</span>
                </div>
                <div>
                    <h6 class="fw-bold text-white mb-0">Sweet Chezzy Goguma</h6>
                    <span class="text-white-50 small" style="font-size: 0.72rem;">ADMIN PANEL</span>
                </div>
            </div>

            <ul class="nav nav-pills flex-column mb-auto">
                <li class="nav-item">
                    <a href="index.html" class="nav-link ${activeNav === 'dashboard' ? 'active' : ''}">
                        <i class="bi bi-speedometer2"></i> Dashboard
                    </a>
                </li>
                <li class="nav-item">
                    <a href="produk.html" class="nav-link ${activeNav === 'produk' ? 'active' : ''}">
                        <i class="bi bi-box-seam"></i> Daftar Produk
                    </a>
                </li>
                <li class="nav-item">
                    <a href="produk-tambah.html" class="nav-link ${activeNav === 'produk-tambah' ? 'active' : ''}">
                        <i class="bi bi-plus-circle"></i> Tambah Produk
                    </a>
                </li>
                <li class="nav-item">
                    <a href="kategori.html" class="nav-link ${activeNav === 'kategori' ? 'active' : ''}">
                        <i class="bi bi-tags"></i> Kategori Produk
                    </a>
                </li>
                <li class="nav-item">
                    <a href="pesanan.html" class="nav-link ${activeNav === 'pesanan' ? 'active' : ''} d-flex justify-content-between align-items-center">
                        <div><i class="bi bi-bag-check"></i> Pesanan Masuk</div>
                        ${pendingCount > 0 ? `<span class="badge bg-danger rounded-pill">${pendingCount}</span>` : ''}
                    </a>
                </li>
            </ul>

            <hr class="border-secondary my-3">

            <ul class="nav nav-pills flex-column">
                <li class="nav-item">
                    <a href="../index.html" target="_blank" class="nav-link text-white-50">
                        <i class="bi bi-globe"></i> Lihat Toko Publik
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" id="btnAdminLogoutSide" class="nav-link text-danger">
                        <i class="bi bi-box-arrow-right"></i> Keluar (Logout)
                    </a>
                </li>
            </ul>

            <div class="mt-auto pt-3 border-top border-secondary px-2 text-white-50 small">
                <div>Login sebagai:</div>
                <strong class="text-white">${escapeHtml(session.name)}</strong>
            </div>
        `;
    }

    const topbarEl = document.getElementById('adminTopbar');
    if (topbarEl) {
        topbarEl.innerHTML = `
            <div class="d-flex align-items-center">
                <h5 class="fw-bold mb-0 text-dark">${escapeHtml(pageTitle)}</h5>
            </div>
            <div class="d-flex align-items-center gap-3">
                <a href="../katalog.html" target="_blank" class="btn btn-outline-purple btn-sm rounded-pill px-3">
                    <i class="bi bi-shop me-1"></i> Buka Katalog
                </a>
                <div class="dropdown">
                    <button class="btn btn-light rounded-pill dropdown-toggle d-flex align-items-center gap-2 border" type="button" data-bs-toggle="dropdown">
                        <div class="rounded-circle bg-purple text-white d-flex align-items-center justify-content-center fw-bold" style="width: 28px; height: 28px; font-size: 0.8rem;">
                            A
                        </div>
                        <span class="small fw-semibold">${escapeHtml(session.name)}</span>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 py-2">
                        <li><span class="dropdown-item-text small text-muted">${escapeHtml(session.email)}</span></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger" href="#" id="btnAdminLogoutTop"><i class="bi bi-box-arrow-right me-2"></i> Keluar</a></li>
                    </ul>
                </div>
            </div>
        `;
    }

    const footerEl = document.getElementById('adminFooter');
    if (footerEl) {
        footerEl.innerHTML = `&copy; ${year} <strong>Sweet Chezzy Goguma</strong> - Panel Manajemen Toko & Katalog Ubi Ungu.`;
    }

    const handleLogout = (e) => {
        e.preventDefault();
        if (confirm('Apakah Anda yakin ingin keluar?')) {
            logoutAdmin();
        }
    };
    document.getElementById('btnAdminLogoutSide')?.addEventListener('click', handleLogout);
    document.getElementById('btnAdminLogoutTop')?.addEventListener('click', handleLogout);

    renderFlash('flashContainer');
    return true;
}
