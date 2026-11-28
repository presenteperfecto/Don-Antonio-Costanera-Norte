/* ==================================================
   DON ANTONIO COSTANERA NORTE — JavaScript
   Navegación, animaciones, menú, galería y lightbox
================================================== */

(function () {
    'use strict';

    /* ================================================
                    CONFIGURACIÓN
    ================================================ */

    const CONFIG = {
        instagram: 'https://www.instagram.com/donantoniocostanera/',
        mapsUrl: 'https://www.google.com/maps/place/Don+Antonio+Costanera+Norte/@-34.5531454,-58.4232802,18.6z',
        coords: { lat: -34.5531379, lng: -58.4229145 },
        scrollOffset: 85,
        themeStorageKey: 'don-antonio-theme'
    };


    /* ================================================
                 TEMA CLARO / OSCURO
    ================================================ */

    var themeToggleBtn = document.getElementById('theme-toggle');

    function getSavedTheme() {
        try {
            return localStorage.getItem(CONFIG.themeStorageKey) === 'dark' ? 'dark' : 'light';
        } catch (e) {
            return 'light';
        }
    }

    function applyTheme(theme) {
        var isDark = theme === 'dark';

        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            themeToggleBtn.setAttribute(
                'aria-label',
                isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            );
            themeToggleBtn.setAttribute(
                'title',
                isDark ? 'Modo claro' : 'Modo oscuro'
            );
        }
    }

    // Aplicar tema guardado al cargar (por defecto claro)
    applyTheme(getSavedTheme());

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            var currentIsDark = document.documentElement.getAttribute('data-theme') === 'dark';
            var nextTheme = currentIsDark ? 'light' : 'dark';

            applyTheme(nextTheme);

            try {
                localStorage.setItem(CONFIG.themeStorageKey, nextTheme);
            } catch (e) {}
        });
    }


    /* ================================================
               NAVEGACIÓN — HAMBURGUESA
    ================================================ */

    const toggleBtn = document.getElementById('btn-nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navbar = document.getElementById('navbar');

    // Crear overlay para menú móvil
    const navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);

    function openMenu() {
        navLinks.classList.add('active');
        toggleBtn.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        toggleBtn.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', function () {
            if (navLinks.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Cerrar al hacer clic en un link
        navLinks.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        // Cerrar al hacer clic en el overlay
        navOverlay.addEventListener('click', closeMenu);

        // Cerrar con Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMenu();
            }
        });
    }


    /* ================================================
            NAVBAR STICKY — SCROLL EFFECT
    ================================================ */

    let lastScroll = 0;

    function handleNavbarScroll() {
        var scrollY = window.scrollY || window.pageYOffset;

        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();


    /* ================================================
         NAVEGACIÓN — SECCIÓN ACTIVA (Spy)
    ================================================ */

    var sections = document.querySelectorAll('section[id], header[id], main[id]');
    var navLinksAll = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        var scrollPos = window.scrollY + CONFIG.scrollOffset + 50;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinksAll.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();


    /* ================================================
            BOTÓN VOLVER ARRIBA
    ================================================ */

    var scrollTopBtn = document.getElementById('scroll-top');

    function handleScrollTop() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScrollTop, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    /* ================================================
            REVEAL ON SCROLL (Intersection Observer)
    ================================================ */

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        var revealElements = document.querySelectorAll('.reveal');

        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Si prefiere menos movimiento, hacer visibles todos de entrada
        document.querySelectorAll('.reveal').forEach(function (el) {
            el.classList.add('visible');
        });
    }


    /* ================================================
            MENÚ — FILTRO DE CATEGORÍAS
    ================================================ */

    var menuFilters = document.querySelectorAll('.menu-filter');
    var menuCards = document.querySelectorAll('.menu-card');

    menuFilters.forEach(function (filterBtn) {
        filterBtn.addEventListener('click', function () {
            var category = this.getAttribute('data-category');

            // Actualizar botón activo
            menuFilters.forEach(function (btn) {
                btn.classList.remove('active');
            });
            this.classList.add('active');

            // Filtrar tarjetas con animación
            menuCards.forEach(function (card) {
                var cardCategory = card.getAttribute('data-category');

                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';

                    requestAnimationFrame(function () {
                        requestAnimationFrame(function () {
                            card.style.transition = 'opacity .4s ease, transform .4s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        });
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(function () {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });


    /* ================================================
            GALERÍA — LIGHTBOX
    ================================================ */

    var galeriaItems = document.querySelectorAll('.galeria-item');
    var lightbox = document.getElementById('lightbox');
    var lightboxImage = document.getElementById('lightbox-image');
    var lightboxClose = document.getElementById('lightbox-close');
    var lightboxPrev = document.getElementById('lightbox-prev');
    var lightboxNext = document.getElementById('lightbox-next');
    var lightboxCounter = document.getElementById('lightbox-counter');

    var galleryImages = [];
    var currentImageIndex = 0;

    // Recopilar imágenes de la galería
    galeriaItems.forEach(function (item) {
        var img = item.querySelector('img');
        if (img) {
            galleryImages.push({
                src: img.src,
                alt: img.alt
            });
        }
    });

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxImage() {
        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxImage.alt = galleryImages[currentImageIndex].alt;
        lightboxCounter.textContent = (currentImageIndex + 1) + ' / ' + galleryImages.length;
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxImage();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    }


    // Event listeners
    galeriaItems.forEach(function (item) {
        item.addEventListener('click', function () {
            var index = parseInt(this.getAttribute('data-index'), 10);
            openLightbox(index);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }

    // Cerrar con clic en el fondo
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navegación con teclado
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
            case 'ArrowRight':
                nextImage();
                break;
        }
    });


    /* ================================================
         SMOOTH SCROLL PARA ENLACES INTERNOS
    ================================================ */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offsetTop = target.offsetTop - CONFIG.scrollOffset;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });


})();
