document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Hamburger Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking any nav item link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    // --- 2. Dynamic Scroll Actions: Navbar Hide/Show & Back-to-Top visibility ---
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('backToTop');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Scrolled class for styling
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide navbar when scrolling DOWN, show when scrolling UP
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down — hide navbar
            navbar.classList.add('navbar--hidden');
            // Also close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const mobileMenuBtn = document.getElementById('mobile-menu');
            if (navMenu) navMenu.classList.remove('active');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        } else {
            // Scrolling up — show navbar
            navbar.classList.remove('navbar--hidden');
        }

        lastScrollY = currentScrollY;

        if (currentScrollY > 400) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- 3. Active Navbar Item Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // --- 4. Button Ripple Animation Effect ---
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rippleCircle = document.createElement('span');
            rippleCircle.classList.add('ripple');
            rippleCircle.style.left = `${x}px`;
            rippleCircle.style.top = `${y}px`;

            this.appendChild(rippleCircle);

            setTimeout(() => {
                rippleCircle.remove();
            }, 600);
        });
    });


    // --- 5. Gallery Lightbox Logic ---
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightboxModal = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            lightboxModal.style.display = 'flex';
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
        });
    });

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.style.display = 'none';
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.style.display = 'none';
            }
        });
    }


    // --- 6. Review Slider Animation Mechanics ---
    const reviewWrapper = document.getElementById('reviews-wrapper');
    const reviewCards = document.querySelectorAll('.review-card');
    const dotsContainer = document.getElementById('slider-dots');
    let currentIndex = 0;
    let sliderInterval;

    if (reviewWrapper && reviewCards.length > 0) {
        // Build navigation pagination dots programmatically
        reviewCards.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(index) {
            currentIndex = index;
            reviewWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            dots[currentIndex].classList.add('active');
        }

        function startAutoplay() {
            sliderInterval = setInterval(() => {
                let nextIndex = (currentIndex + 1) % reviewCards.length;
                goToSlide(nextIndex);
            }, 4000); // Transitions slide every 4 seconds
        }

        function resetAutoplay() {
            clearInterval(sliderInterval);
            startAutoplay();
        }

        startAutoplay();
    }


    // --- 8. Modern Smooth Scroll Reveal Animation Implementation ---
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Stops tracking once loaded to save processes
            }
        });
    }, {
        threshold: 0.10 // Element reveals when 10% of it enters screen view viewport
    });

    revealElements.forEach(element => {
        revealOnScrollObserver.observe(element);
    });
});