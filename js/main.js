document.addEventListener('DOMContentLoaded', () => {

    //========================================
    // 0. THEME SWITCHER
    //========================================
    const themeToggle = document.querySelector('.theme-toggle-input');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            if(themeToggle) themeToggle.checked = true;
        }
    }

    function switchTheme(e) {
        if (e.target.checked) {
            document.body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    }

    if(themeToggle) {
        themeToggle.addEventListener('change', switchTheme, false);
    }

    //========================================
    // 1. MOBILE MENU TOGGLE
    //========================================
    const hamburger = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');

    if (hamburger && mainNav) {
        hamburger.addEventListener('click', () => {
            mainNav.classList.toggle('is-open');
            hamburger.classList.toggle('is-active');
        });
    }

    //========================================
    // 2. GENERAL SCROLL-TRIGGERED ANIMATIONS
    //========================================
    const animatedElements = document.querySelectorAll('[data-animation]');

    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animation = entry.target.dataset.animation;
                    entry.target.classList.add('animated', animation);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    //========================================
    // 3. STORE CATEGORY FILTER
    //========================================
    const filterContainer = document.querySelector('.category-filters');
    const productCards = document.querySelectorAll('.product-card');

    if (filterContainer && productCards.length > 0) {
        const animationDuration = 400; // Corresponds to $anim-speed-normal

        filterContainer.addEventListener('click', (e) => {
            const filterButton = e.target.closest('.filter-btn');
            if (filterButton && !filterButton.classList.contains('active')) {
                filterContainer.querySelector('.active').classList.remove('active');
                filterButton.classList.add('active');

                const category = filterButton.dataset.category;

                // Hide items
                productCards.forEach(card => {
                    const cardCategory = card.dataset.category;
                    const shouldHide = category !== 'all' && cardCategory !== category;
                    if (shouldHide) {
                        card.classList.add('animated', 'zoomOut');
                    }
                });

                // After hide animation, update layout and show new items
                setTimeout(() => {
                    productCards.forEach(card => {
                        const cardCategory = card.dataset.category;
                        const shouldShow = category === 'all' || cardCategory === category;

                        if (card.classList.contains('zoomOut')) {
                            card.style.display = 'none';
                            card.classList.remove('animated', 'zoomOut');
                        }

                        if (shouldShow) {
                            card.style.display = 'flex';
                            // Add entrance animation
                            card.classList.add('animated', 'zoomIn');
                        }
                        
                        card.addEventListener('animationend', () => {
                            card.classList.remove('animated', 'zoomIn', 'zoomOut');
                        }, { once: true });
                    });
                }, animationDuration);
            }
        });
    }
});
