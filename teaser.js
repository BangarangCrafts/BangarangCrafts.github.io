/* ============================================================
   PRODUCT TEASER
   Renders N random products into #teaserGrid on every page load.
   ============================================================ */

(function () {
    const TEASER_COUNT = 6;

    function shuffle(array) {
        const arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function renderTeaser() {
        const grid = document.getElementById('teaserGrid');
        if (!grid || typeof PRODUCTS === 'undefined') return;

        const picks = shuffle(PRODUCTS).slice(0, TEASER_COUNT);

        grid.innerHTML = picks.map(function (p) {
            const url = p.page ? 'products/' + p.page : 'shop.html';
            return (
                '<div class="product-card" onclick="window.location.href=\'' + url + '\'">' +
                    '<div class="product-image">' +
                        '<img src="' + p.image + '" alt="' + p.title.replace(/"/g, '&quot;') + '" class="product-img" loading="lazy">' +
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

    document.addEventListener('DOMContentLoaded', renderTeaser);
})();