/* ============================================================
   NAVBAR (satu sumber untuk semua halaman)
   Cara pakai, taruh di tempat navbar berada:
     <script src="components/navbar.js"></script>                       (halaman utama)
     <script src="../components/navbar.js" data-base="../"></script>    (halaman di dalam folder)
   Opsi (atribut data-):
     data-base="../"   awalan path untuk link dan gambar
     data-spa="true"   khusus index.html: Home dan logo tidak pindah halaman
     data-hot="true"   tandai tombol Hot sebagai aktif (best.html)
   ============================================================ */
(function () {
    var d = document.currentScript.dataset;
    var base = d.base || '';
    var spa = d.spa === 'true';
    var hotCls = d.hot === 'true' ? ' active' : '';
    var brandAttrs = spa
        ? 'href="#" onclick="switchView(\'home\', \'All\'); return false;"'
        : 'href="' + base + 'index.html"';
    var homeLink = spa
        ? '<a href="#" onclick="switchView(\'home\', \'All\')">Home</a>'
        : '<a href="' + base + 'index.html">Home</a>';

    document.write(`
    <nav class="navbar" id="navbar">
        <a class="nav-brand" ${brandAttrs}>
            <span>HDV</span><span class="nav-brand-domain">.com</span>
        </a>
        
        <ul class="nav-menu">
            <li>${homeLink}</li>
            
            <li><a href="${base}about.html">About Me</a></li>
			
            <li class="dropdown">
                <button class="dropbtn">Categories</button>
                <ul class="dropdown-content" id="categoriesDropdown"></ul>
            </li>

            <li class="dropdown">
                <button class="dropbtn">Channels</button>
                <ul class="dropdown-content" id="studioDropdown"></ul>
            </li>

            <li class="dropdown">
                <button class="dropbtn">Talent</button>
                <ul class="dropdown-content" id="modelDropdown"></ul>
            </li>
        </ul>

        <div class="nav-right-group">
            <div class="nav-actions">
                <a href="${base}best.html" class="hot-link-btn${hotCls}" title="Hot">Hot</a>
                <a href="${base}article/article.html" class="cart-link-btn" title="News" aria-label="News"><i class="fa-solid fa-newspaper"></i></a>
                <a href="${base}cart.html" class="cart-link-btn" title="Cart"><i class="fa-solid fa-cart-shopping"></i></a>
                <form class="search-group" id="searchForm">
                    <div class="search-container">
                        <input type="text" id="searchInput" placeholder="Search">
                        <button type="button" id="clearSearchBtn" class="clear-search-btn" title="Clear search"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <button type="submit" id="searchIconBtn" class="search-btn" title="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
                </form>
            </div>

            <a href="${base}best.html" class="hot-link-btn${hotCls} mobile-hot-link" title="Hot">Hot</a>
            <a href="${base}article/article.html" class="cart-link-btn mobile-news-link" title="News" aria-label="News"><i class="fa-solid fa-newspaper"></i></a>
            <a href="${base}cart.html" class="cart-link-btn mobile-cart-link" title="Cart"><i class="fa-solid fa-cart-shopping"></i></a>

            <button class="mobile-icon-btn" id="mobileSearchToggle" title="Search">
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>

            <div class="dropdown right-align">
                <button class="flag-btn region-all" id="flagBtn">
                    <img src="${base}img/all.png" alt="Regions" class="flag-icon" id="currentFlag" style="display:none;"> 
                    <span id="currentRegionText">All</span>
                </button>
                <ul class="dropdown-content">
                    <li><a href="#" onclick="filterByRegion('All')">All</a></li>
                    <li><a href="#" onclick="filterByRegion('Japan')"><img src="${base}img/flag-japan.png" class="flag-icon"> Japan</a></li>
                    <li><a href="#" onclick="filterByRegion('China')"><img src="${base}img/flag-china.png" class="flag-icon"> China</a></li>
                    <li><a href="#" onclick="filterByRegion('Korea')"><img src="${base}img/flag-south-korea.png" class="flag-icon"> Korea</a></li>
                    <li><a href="#" onclick="filterByRegion('Indonesia')"><img src="${base}img/flag-indonesia.png" class="flag-icon"> Indonesia</a></li>
                    <li><a href="#" onclick="filterByRegion('Thailand')"><img src="${base}img/flag-thailand.png" class="flag-icon"> Thailand</a></li>
                </ul>
            </div>

            <div class="dropdown right-align profile-menu">
                <button class="dots-btn" title="More Menu">
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </button>
                <ul class="dropdown-content">
                    <li><a href="#" onclick="switchView('home', 'All')"><i class="fa-solid fa-user"></i> <span id="welcomeUserText">Welcome</span></a></li>
                    <li id="masterTokenMenu" style="display: none;"><button type="button" onclick="showMasterTokenModal()"><i class="fa-solid fa-key"></i> Generate Token</button></li>
                    <li><button type="button" onclick="filterView('favorites')"><i class="fa-solid fa-heart"></i> My Favorites</button></li>
                    <li><button type="button" onclick="filterView('recent')"><i class="fa-solid fa-clock-rotate-left"></i> Recent Watch</button></li>
                    <li><button type="button" onclick="exportUserData()"><i class="fa-solid fa-file-arrow-down"></i> Export Data</button></li>
                    <li><button type="button" onclick="triggerImportData()"><i class="fa-solid fa-file-arrow-up"></i> Import Data</button></li>
                    <li><button type="button" onclick="openLocalStorageEditorModal()"><i class="fa-solid fa-database"></i> Editor LocalStorage</button></li>
                    <li><a href="${base}notepad.html"><i class="fa-solid fa-note-sticky"></i> Buka Notepad</a></li>
					<li><a href="#" onclick="logoutUser()" style="color: #e94560;"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></li>
                </ul>
            </div>

            <input type="file" id="importFileinput" accept=".json" style="display: none;" onchange="importUserData(event)">

            <button class="mobile-icon-btn" id="menuToggle" aria-label="Toggle Menu">
                <i class="fa-solid fa-bars"></i>
            </button>
        </div>

        <form class="mobile-search-modal" id="mobileSearchModal">
            <input type="text" id="mobileSearchInput" placeholder="Search">
            <button type="submit" id="mobileSearchSubmitBtn">Search</button>
        </form>
    </nav>
`);
})();
