/* ============================================================
   PRODUCT PAGE
   Shared logic for individual product pages.
   Reads data-* attributes from <body> to know which product
   it's rendering, then populates the related-products grid.
   ============================================================ */

(function () {
    const RELATED_COUNT = 4;

    function shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function renderRelated() {
        const grid = document.getElementById('relatedGrid');
        if (!grid || typeof PRODUCTS === 'undefined') return;

        const body = document.body;
        const currentId  = body.dataset.productId;
        const currentCat = body.dataset.category;
        if (!currentId) return;

        const others = PRODUCTS.filter(function (p) { return p.id !== currentId; });
        const sameCat = others.filter(function (p) { return p.category === currentCat; });
        const rest    = others.filter(function (p) { return p.category !== currentCat; });

        // Prefer same-category, then fill with others
        const related = sameCat.concat(rest).slice(0, RELATED_COUNT);

        grid.innerHTML = related.map(function (p) {
            // Product page lives in /products/, so:
            // - another product page → just its filename
            // - a product that only has a modal → link to ../shop.html
            const target = p.page ? p.page : '../shop.html';

            return (
                '<div class="product-card" onclick="window.location.href=\'' + target + '\'">' +
                    '<div class="product-image">' +
                        '<img src="../' + p.image + '" alt="' + p.title.replace(/"/g, '&quot;') + '" class="product-img" loading="lazy">' +
                    '</div>' +
                    '<div class="product-info">' +
                        '<h3 class="product-title">' + p.title + '</h3>' +
                        '<p class="product-description">' + p.desc + '</p>' +
                        '<div class="product-price">' + p.price + '</div>' +
                        '<button class="btn btn-outline">View Details</button>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    document.addEventListener('DOMContentLoaded', renderRelated);
})();

/* ============================================================
   PRODUCT CAROUSEL
   Auto-initialises any [data-carousel] on the page.
   Gracefully hides controls if there's only 1 image.
   ============================================================ */

(function () {
    function initCarousels() {
        document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
            const items = carousel.querySelectorAll('.carousel-item');
            const dots = carousel.querySelectorAll('.carousel-dot');
            const prev = carousel.querySelector('.carousel-prev');
            const next = carousel.querySelector('.carousel-next');
            const dotBox = carousel.querySelector('.carousel-dots');
            const container = carousel.closest('.carousel-container');

            if (container) container.dataset.count = items.length;
            if (items.length <= 1) return;

            let index = 0;
            function show(i) {
                index = (i + items.length) % items.length;
                items.forEach(function (el, k) { el.classList.toggle('active', k === index); });
                dots.forEach(function (el, k) { el.classList.toggle('active', k === index); });
            }

            if (prev) prev.addEventListener('click', function () { show(index - 1); });
            if (next) next.addEventListener('click', function () { show(index + 1); });
            dots.forEach(function (d, k) {
                d.addEventListener('click', function () { show(k); });
            });

            // Touch swipe for mobile
            let startX = null;
            carousel.addEventListener('touchstart', function (e) {
                startX = e.touches[0].clientX;
            }, { passive: true });
            carousel.addEventListener('touchend', function (e) {
                if (startX === null) return;
                const diff = e.changedTouches[0].clientX - startX;
                if (Math.abs(diff) > 40) show(diff > 0 ? index - 1 : index + 1);
                startX = null;
            }, { passive: true });
        });
    }

    document.addEventListener('DOMContentLoaded', initCarousels);
})();