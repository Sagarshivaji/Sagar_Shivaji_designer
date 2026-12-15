(function () {
    const navContainer = document.querySelector('.navbar .nav-container');
    if (!navContainer) return;

    const navLinks = navContainer.querySelector('.nav-links');
    if (!navLinks) return;

    const style = document.createElement('style');
    style.textContent = `
        /* Consistent Navbar across all pages */
        .navbar {
            position: sticky !important;
            top: 0 !important;
            background-color: rgba(255, 255, 255, 0.94) !important;
            backdrop-filter: blur(14px) !important;
            border-bottom: 1px solid var(--border-color, #dadce0) !important;
            z-index: 100 !important;
        }
        .navbar .nav-container {
            position: relative;
            max-width: 1240px !important;
            margin: 0 auto !important;
            padding: 16px 24px !important;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
        }
        .navbar .logo {
            font-family: var(--font-heading, 'Google Sans', 'Outfit', sans-serif) !important;
            font-size: 1.45rem !important;
            font-weight: 700 !important;
            color: var(--text-main, #202124) !important;
            text-decoration: none !important;
        }
        .navbar .nav-links {
            display: flex;
            gap: 16px !important;
            align-items: center !important;
        }
        .navbar .nav-links a:not(.btn) {
            font-size: 0.95rem !important;
            color: var(--text-muted, #5f6368) !important;
            font-weight: 500 !important;
            text-decoration: none !important;
            transition: color 0.2s !important;
        }
        .navbar .nav-links a:not(.btn):hover {
            color: var(--text-main, #202124) !important;
        }
        .navbar .nav-links a.active:not(.btn) {
            color: #1a73e8 !important;
            font-weight: 600 !important;
        }
        .navbar .nav-links .btn {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 8px 20px !important;
            border-radius: 9999px !important;
            font-family: var(--font-heading, 'Google Sans', 'Outfit', sans-serif) !important;
            font-size: 0.95rem !important;
            font-weight: 500 !important;
            text-decoration: none !important;
            transition: all 0.2s ease !important;
        }
        .navbar .nav-links .btn-outline {
            background-color: transparent !important;
            color: var(--text-main, #202124) !important;
            border: 1px solid var(--border-color, #dadce0) !important;
        }
        .navbar .nav-links .btn-outline:hover {
            background-color: #f1f3f4 !important;
            transform: translateY(-2px);
        }
        .navbar .nav-links .btn-primary {
            background-color: #1a73e8 !important;
            color: #ffffff !important;
            border: 1px solid #1a73e8 !important;
        }
        .navbar .nav-links .btn-primary:hover {
            background-color: #1557b0 !important;
            box-shadow: 0 4px 12px rgba(26, 115, 232, 0.3) !important;
            transform: translateY(-2px);
        }
        .navbar .nav-links .btn + .btn {
            margin-left: -4px;
        }
        .menu-toggle {
            display: none;
            width: 44px;
            height: 44px;
            border: 1px solid var(--border-color, #dadce0);
            border-radius: 50%;
            background: var(--bg-color, #fff);
            color: var(--text-main, #202124);
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
        }
        .menu-toggle span {
            width: 18px;
            height: 2px;
            border-radius: 2px;
            background: currentColor;
            transition: transform 0.25s ease, opacity 0.25s ease;
        }
        .menu-toggle.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .menu-toggle.active span:nth-child(2) { opacity: 0; }
        .menu-toggle.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
        @media (max-width: 768px) {
            .navbar .menu-toggle { display: flex !important; }
            .navbar .nav-links {
                display: none !important;
                position: absolute;
                top: calc(100% + 8px);
                left: 16px;
                right: 16px;
                padding: 12px;
                flex-direction: column;
                align-items: stretch !important;
                gap: 6px !important;
                background: rgba(255, 255, 255, 0.98);
                border: 1px solid var(--border-color, #dadce0);
                border-radius: 16px;
                box-shadow: 0 16px 40px rgba(32, 33, 36, 0.12);
                z-index: 200;
            }
            .navbar .nav-links.open { display: flex !important; }
            .navbar .nav-links a:not(.btn) {
                display: block;
                padding: 12px 14px;
                border-radius: 10px;
            }
            .navbar .nav-links a:not(.btn)::after { display: none; }
            .navbar .nav-links .btn { width: 100%; margin-top: 2px; margin-left: 0 !important; }
        }
    `;
    document.head.appendChild(style);

    const mobileStyle = document.createElement('style');
    mobileStyle.textContent = `
        @media (max-width: 768px) {
            html, body { max-width: 100%; overflow-x: hidden; }
            img, video, canvas, svg { max-width: 100%; }
            .container, .nav-container { width: 100% !important; padding-left: 16px !important; padding-right: 16px !important; }
            .section, .work-section, .sketchbook-section { padding-top: 48px !important; padding-bottom: 48px !important; }
            .cs-hero { padding: 40px 16px 24px !important; }
            .cs-hero h1 { font-size: clamp(1.9rem, 8.5vw, 2.7rem) !important; line-height: 1.12 !important; }
            .cs-hero p { font-size: 1.05rem !important; }
            .hero-actions { flex-direction: column; }
            .hero-actions .btn { width: 100%; }
            .meta-grid { grid-template-columns: 1fr 1fr !important; gap: 16px !important; }
            .meta-item { min-width: 0; }
            .meta-item p { font-size: 0.95rem !important; }
            .grid-2, .grid-3, .metrics-grid, .persona-grid, .tech-grid,
            .cs-csr-grid, .related-grid, .related-case-studies .grid-3,
            .project-section-grid, .cs-grid-2, .cs-grid-3, .cs-grid-auto {
                grid-template-columns: 1fr !important;
            }
            .cs-csr-grid { display: flex !important; flex-direction: column !important; gap: 24px !important; }
            .cs-csr-col { display: flex !important; flex-direction: column !important; padding: 0 !important; }
            .cs-csr-col + .cs-csr-col { border-left: 0 !important; border-top: 0 !important; }
            .cs-csr-section-title { font-size: 2.1rem !important; margin-bottom: 12px !important; }
            .cs-csr-subheading { min-height: 0 !important; margin-bottom: 10px !important; }
            .cs-csr-highlight-box { margin-top: 16px !important; }
            .cs-overview-card { margin: 0 !important; }
            .cs-overview-top-bar { align-items: stretch !important; }
            .cs-overview-links { width: 100%; }
            .btn-cs-link, .btn-full-story { width: 100%; }
            .case-study-split, .project-content-section { display: block !important; }
            .case-study-heading { margin-bottom: 24px; }
            .content-block h2, .section-title { font-size: 1.9rem !important; }
            .content-block p { font-size: 1rem !important; }
            .grid-2, .grid-3 { gap: 16px !important; }
            .cs-img-frame, .project-hero-image-wrapper, .hero-banner-image { margin: 20px 0 28px !important; border-radius: 12px; }
            .metric-card, .persona-card, .other-card { min-width: 0; }
            .metric-card { padding: 24px 16px !important; }
            .metric-card h3 { font-size: 2.2rem !important; }
            .nda-card { align-items: stretch; }
            .nda-card .btn { width: 100%; }
            .footer-bottom { align-items: center !important; }
            .footer-legal { flex-wrap: wrap; justify-content: center; gap: 12px 18px !important; }
            .hero-behance-badge { left: 12px; right: 12px; bottom: 12px; justify-content: center; }
        }
        @media (max-width: 480px) {
            .meta-grid { grid-template-columns: 1fr !important; }
            .cs-hero h1 { font-size: 2rem !important; }
            .badge-pill { max-width: 100%; text-align: center; }
            .nav-container { padding-left: 12px !important; padding-right: 12px !important; }
            .card-carousel-shell { margin-left: 0; margin-right: 0; }
        }
    `;
    document.head.appendChild(mobileStyle);

    let menuToggle = navContainer.querySelector('.menu-toggle');
    if (!menuToggle) {
        menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.type = 'button';
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-controls', 'mobile-nav');
        menuToggle.innerHTML = '<span></span><span></span><span></span>';
        navContainer.appendChild(menuToggle);
    }

    navLinks.id = navLinks.id || 'mobile-nav';

    const setMenuOpen = (open) => {
        menuToggle.classList.toggle('active', open);
        navLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', event => {
        if (!event.target.closest('.nav-container')) setMenuOpen(false);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setMenuOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) setMenuOpen(false);
    });

    if (!document.querySelector('link[href*="mobile-responsive.css"]')) {
        const mobileCss = document.createElement('link');
        mobileCss.rel = 'stylesheet';
        mobileCss.href = window.location.pathname.includes('/work/')
            ? '../mobile-responsive.css'
            : window.location.pathname.includes('/research/')
                ? '../mobile-responsive.css'
                : 'mobile-responsive.css';
        document.head.appendChild(mobileCss);
    }
})();
