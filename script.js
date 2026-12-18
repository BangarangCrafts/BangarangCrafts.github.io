/* ============================================================
   GOOGLE ANALYTICS AUTO-LOADER
   Injects GA on pages that don't already have it in <head>.
   Skips root pages that already load GA via <head>.
   ============================================================ */
if (typeof gtag === 'undefined') {
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-8G2WBWYCPF';
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-8G2WBWYCPF');
}

/* ============================================================
   BANGARANG CRAFTS — MAIN SCRIPT
   Consolidated, cleaned-up version.
   Product modals have been removed (all products now link to
   individual product pages). Service and project modals remain.
   ============================================================ */

/* ============================================================
   1. MOBILE NAVIGATION TOGGLE
   ============================================================ */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-link').forEach(function (n) {
    n.addEventListener('click', function () {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});


/* ============================================================
   2. HERO LOGO SCROLL ANIMATION (index.html only)
   ============================================================ */
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    const heroLogo = document.querySelector('.hero-logo');
    const smallLogo = document.querySelector('.nav-small-logo');
    const scrollThreshold = 100;
    const scrollY = window.scrollY;

    const progress = Math.min(1, scrollY / scrollThreshold);

    // Navbar background effect
    if (navbar && scrollY > scrollThreshold) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else if (navbar) {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }

    // Hero logo shrink + fade
    if (heroLogo) {
        if (progress > 0) {
            const scale = 1 - (progress * 0.6);
            const translateY = progress * -80;
            const heroOpacity = 1 - progress;
            heroLogo.style.transform = 'scale(' + scale + ') translateY(' + translateY + 'px)';
            heroLogo.style.opacity = heroOpacity;
        } else {
            heroLogo.style.transform = '';
            heroLogo.style.opacity = '';
        }
    }

    // Small navbar logo fade in
    if (smallLogo) {
        smallLogo.style.opacity = Math.min(1, progress * 1.2);
    }
});


/* ============================================================
   3. SMOOTH SCROLLING FOR ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


/* ============================================================
   4. LOAD MORE & FILTER LOGIC (shop.html)
   ============================================================ */
let currentVisible = 16;
const step = 16;
let totalProducts = 0;
let filterActive = false;
let loadMoreBtn = null;
let productsGrid = null;
let productCards = [];

function updateProductVisibility() {
    if (filterActive) return;

    productCards.forEach(function (card, index) {
        if (index < currentVisible) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function loadMoreProducts() {
    if (filterActive) return;
    if (currentVisible >= totalProducts) {
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        return;
    }
    currentVisible = Math.min(currentVisible + step, totalProducts);
    updateProductVisibility();

    if (currentVisible >= totalProducts && loadMoreBtn) {
        loadMoreBtn.style.display = 'none';
    }
}

function resetToLimitedView() {
    filterActive = false;
    currentVisible = Math.min(step, totalProducts);
    updateProductVisibility();
    if (loadMoreBtn) {
        loadMoreBtn.style.display = currentVisible < totalProducts ? 'block' : 'none';
    }
}

function applyFilter(category) {
    if (category === 'all') {
        resetToLimitedView();
        return;
    }

    filterActive = true;
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';

    productCards.forEach(function (card) {
        const cardCategories = card.getAttribute('data-category').split(' ');
        if (cardCategories.includes(category)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function initFiltersAndLoadMore() {
    productsGrid = document.querySelector('.products-grid');
    loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!productsGrid) return;

    productCards = Array.from(document.querySelectorAll('.product-card'));
    totalProducts = productCards.length;

    if (loadMoreBtn) {
        loadMoreBtn.style.display = totalProducts <= step ? 'none' : 'block';
    }

    filterActive = false;
    currentVisible = Math.min(step, totalProducts);
    updateProductVisibility();

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            applyFilter(filter);

            setTimeout(function () {
                const productsSection = document.querySelector('#products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        });
    });

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            loadMoreProducts();
        });
    }
}


/* ============================================================
   5. PROJECTS DATA (index.html)
   ============================================================ */
const projects = {
    'project1': {
        images: [
            'LL001.webp', 'LL002.webp', 'LL003.webp',
            'LL004.webp', 'LL005.webp', 'LL006.webp'
        ],
        title: 'Word Practice App',
        description: 'This little project started as a simple idea: What if I could practise new words without getting lost in clutter or ads? So I built a lightweight vocabulary tool that lets you create your own word lists, test yourself quickly, and track how you improve over time. It is clean, simple, and focused, perfect for learners who just want to practise words and actually remember them. The app is still a work in progress, and I am adding new features as I go, but it is already fully usable and great for daily practice. Download it, try it out, and feel free to send feedback if you have ideas for improvements!',
        features: [
            'Windows Application',
            'Create & Manage Your Own Word Lists',
            'Smart Practice Mode',
            'Automatic Progress Tracking',
            'User Profiles',
            'Built-In Database System',
            'Compact & Beginner Friendly'
        ],
        button: {
            type: 'download',
            text: 'Free Download',
            link: 'Word_Practice.exe',
            download: 'Word_Practice.exe'
        }
    },
    'project2': {
        images: ['KD001.webp', 'KD002.webp', 'KD003.webp'],
        title: 'Knight vs Dragon',
        description: 'This game began as a fun experiment: What if I could create a whole adventure using just one custom 3D printed dice? And so Knight vs Dragon was born, a quick, table friendly battle between bravery and fire, where every roll shapes the story. The rules are simple, the pace is fast, and the charm comes from that chunky little 3D printed dice that decides your fate. Will your knight strike true, or will the dragon roast you on the spot? The game is still a work in progress, and I am refining the balance and adding new ideas as I go. But it is already fully playable, fun, and perfect for a coffee table clash of hero vs monster. Download it, print the dice, and enjoy the fight!',
        features: [
            'Custom 3D Printed Dice Gameplay',
            'Quick to Learn, Fast to Play',
            'Print and Play Friendly',
            'Replayable Mini Battle',
            'Small Game, Big Character',
            'Actively Being Updated'
        ],
        button: {
            type: 'download',
            text: 'Free Download',
            link: 'KNIGHT vs DRAGON.zip',
            download: 'KNIGHT vs DRAGON.zip'
        }
    },
    'project3': {
        images: ['drabraxisfotune.webp', 'DrAbraxis.webp'],
        title: 'Dr. Abraxis Seer of Fates',
        description: 'Step into the mystical world of Dr. Abraxis, the enigmatic Seer of Fates who brings a touch of the unknown to your everyday life. Whether you are seeking a moment of divination, a spark of inspiration, or simply a conversation starter, Dr. Abraxis delivers cryptic insights and lucky numbers that feel plucked from the cosmos itself. This handcrafted project blends esoteric charm with playful mystery, making it the perfect addition to any curious soul\'s collection. Let the fates guide you. Are you ready to see what they have in store?',
        features: [
            'Mystic Fortune Generator',
            'Lucky Number Dispenser',
            'Hand Coded Divination Magic',
            'Responsive & Ritual Ready',
            'Endless Replayability'
        ],
        button: {
            type: 'url',
            text: 'Visit Dr. Abraxis',
            link: 'https://bangarangcrafts.co.za/abraxis.github.io/',
            download: null
        }
    },
    'project4': {
        images: ['Hnefatafl001.webp', 'Hnefatafl.webp'],
        title: 'Hnefatafl - Viking Board Game',
        description: 'Step into the world of Norse strategy with this digital adaptation of Hnefatafl, the classic Viking board game. Play against the computer or a friend, and experience the ancient clash between attackers and defenders. The game is fully functional, with a clean interface and engaging AI. Perfect for a quick brain teaser or a deep strategic session.',
        features: [
            'Authentic Viking board game rules',
            'Play against AI or local multiplayer',
            'Clean, responsive design for all devices',
            'Free to play, no installation needed',
            'Directly accessible from your browser'
        ],
        button: {
            type: 'url',
            text: 'Play Hnefatafl online',
            link: 'https://bangarangcrafts.co.za/hnefatafl/',
            download: null
        }
    }
};


/* ============================================================
   6. PROJECT MODAL FUNCTIONS (index.html)
   ============================================================ */
let currentProjectSlide = 0;

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const project = projects[projectId];

    if (!project || !modal) {
        console.error('Project not found or modal missing:', projectId);
        return;
    }

    document.getElementById('projectModalTitle').textContent = project.title;
    document.getElementById('projectModalDescription').textContent = project.description;

    const featuresList = document.getElementById('projectModalFeatures');
    featuresList.innerHTML = '';
    project.features.forEach(function (feature) {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    buildProjectCarousel(project.images, project.title);

    const buttonContainer = document.getElementById('projectButtonContainer');
    buttonContainer.innerHTML = '';

    const button = document.createElement('button');
    button.className = 'btn btn-primary';
    button.textContent = project.button.text;

    switch (project.button.type) {
        case 'url':
            button.onclick = function () {
                window.open(project.button.link, '_blank');
            };
            break;
        case 'download':
            button.onclick = function () {
                const link = document.createElement('a');
                link.href = project.button.link;
                link.download = project.button.download || 'download';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            };
            break;
        case 'contact':
            button.onclick = function () {
                closeProjectModal();
                setTimeout(function () {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }, 100);
            };
            break;
    }

    buttonContainer.appendChild(button);

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) modalContent.scrollTop = 0;
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        const modalContent = modal.querySelector('.modal-content');
        const modalInfo = modal.querySelector('.modal-info');
        if (modalContent) modalContent.scrollTop = 0;
        if (modalInfo) modalInfo.scrollTop = 0;
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Project modal — click outside to close
const projectModal = document.getElementById('projectModal');
if (projectModal) {
    projectModal.addEventListener('click', function (e) {
        if (e.target === this) closeProjectModal();
    });
}

// Escape key closes project modal
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeProjectModal();
});


/* ============================================================
   7. PROJECT CAROUSEL
   ============================================================ */
function buildProjectCarousel(images, title) {
    const carousel = document.getElementById('projectCarousel');
    const dotsContainer = document.getElementById('projectCarouselDots');
    if (!carousel || !dotsContainer) return;

    carousel.innerHTML = '';
    dotsContainer.innerHTML = '';

    images.forEach(function (image, index) {
        const carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item' + (index === 0 ? ' active' : '');
        carouselItem.innerHTML = '<img src="' + image + '" alt="' + title + ' - Image ' + (index + 1) + '" class="carousel-img">';
        carousel.appendChild(carouselItem);

        const dot = document.createElement('span');
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('data-index', index);
        dot.addEventListener('click', function () { goToProjectSlide(index); });
        dotsContainer.appendChild(dot);
    });

    currentProjectSlide = 0;
    updateProjectCarousel();
}

function nextProjectSlide() {
    const items = document.querySelectorAll('#projectCarousel .carousel-item');
    currentProjectSlide = (currentProjectSlide + 1) % items.length;
    updateProjectCarousel();
}

function prevProjectSlide() {
    const items = document.querySelectorAll('#projectCarousel .carousel-item');
    currentProjectSlide = (currentProjectSlide - 1 + items.length) % items.length;
    updateProjectCarousel();
}

function goToProjectSlide(index) {
    currentProjectSlide = index;
    updateProjectCarousel();
}

function updateProjectCarousel() {
    const items = document.querySelectorAll('#projectCarousel .carousel-item');
    const dots = document.querySelectorAll('#projectCarouselDots .carousel-dot');
    items.forEach(function (item) { item.classList.remove('active'); });
    dots.forEach(function (dot) { dot.classList.remove('active'); });
    if (items[currentProjectSlide]) {
        items[currentProjectSlide].classList.add('active');
        dots[currentProjectSlide].classList.add('active');
    }
}


/* ============================================================
   8. SERVICES DATA + MODAL (index.html)
   ============================================================ */
let selectedPackage = null;

const services = {
    'service1': {
        image: 'BangCard.png',
        title: 'Custom NFC Business Card',
        description: 'Transform your networking game with our cutting-edge Custom NFC Business Cards. These sleek, tech-savvy cards allow you to share your contact details, social media profiles, websites, and more instantly! Perfect for professionals, entrepreneurs, and creatives who want to make a memorable impression.',
        features: [
            'Instant Sharing - Exchange contact details and links with just a tap',
            'Smart & Sleek - Modern design meets next-gen technology',
            'Eco Friendly - Go paperless and reduce waste',
            'Fully Customizable - Tailor your card to match your brand and style',
            'Quick Setup - Easy to program and start using immediately'
        ],
        packages: [
            {
                name: 'The Digital Tap',
                price: 'R500',
                subtitle: 'Card + digital page',
                features: [
                    '3D printed NFC card',
                    'Personalized digital business page',
                    'Business name and up to five links'
                ],
                idealFor: 'Ideal for businesses that already have a logo.'
            },
            {
                name: 'The Custom Tap',
                price: 'R650',
                subtitle: 'Card + custom logo + digital page',
                features: [
                    'Everything in The Digital Tap',
                    'Custom logo incorporated into the physical card',
                    'A personalized digital profile page'
                ],
                idealFor: 'Ideal for businesses wanting a branded, personalized card.'
            }
        ]
    },
    'service2': {
        image: '3d.webp',
        title: '3D Printing',
        description: 'Turn your ideas into reality with our Custom 3D Printing Services! Using eco-friendly PLA (Polylactic Acid), we create durable, high-quality, and precision-crafted 3D prints perfect for prototypes, creative projects, or functional parts. Whether you need a single prototype or a small batch, we deliver exceptional results.',
        features: [
            'Precision Printing - High-quality, detailed results for any project',
            'Eco Friendly Materials - Made with sustainable PLA filament',
            'Versatile Applications - Ideal for prototypes, art, and functional parts',
            'Bring Ideas to Life - Turn your concepts into tangible creations',
            'Fast Turnaround - Quick production without compromising quality'
        ]
    },
    'service3': {
        image: 'Tufting.webp',
        title: 'Custom Tufting',
        description: 'Bring your creative visions to life with our handcrafted tufted creations! Using high-quality yarns and expert techniques, we design vibrant, textured, and durable tufted pieces, perfect for custom rugs, wall hangings, home decor, or unique gifts. Whether you want a personalized design, a bold statement piece, or a cozy addition to your space, our tufting services deliver artistry and craftsmanship in every stitch.',
        features: [
            'Handcrafted Artistry - Each piece made with care, skill, and creativity',
            'Premium Quality - Durable, vibrant designs using high-grade yarns',
            'Custom Made for You - From rugs to wall art, tailored to your vision',
            'Texture That Tells a Story - Add warmth, personality, and style to any space',
            'Unique Designs - No two pieces are exactly alike'
        ]
    }
};

function openServiceModal(serviceId) {
    const modal = document.getElementById('serviceModal');
    const service = services[serviceId];

    if (!service || !modal) return;

    document.getElementById('serviceModalTitle').textContent = service.title;
    document.getElementById('serviceModalDescription').textContent = service.description;
    document.getElementById('serviceModalImage').src = service.image;
    document.getElementById('serviceModalImage').alt = service.title;

    const featuresList = document.getElementById('serviceModalFeatures');
    featuresList.innerHTML = '';
    service.features.forEach(function (feature) {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    // Packages section
    const packagesContainer = document.getElementById('serviceModalPackages');
    if (packagesContainer) {
        if (service.packages && service.packages.length > 0) {
            packagesContainer.innerHTML = '<h4>Choose Your Package:</h4><div class="packages-grid">' +
                service.packages.map(function (pkg, index) {
                    return '<div class="package-card" ' +
                        'data-package-index="' + index + '" ' +
                        'data-package-name="' + pkg.name + '" ' +
                        'data-package-price="' + pkg.price + '" ' +
                        'data-package-subtitle="' + pkg.subtitle + '" ' +
                        'onclick="selectPackage(this)">' +
                        '<span class="package-badge">Selected</span>' +
                        '<h3 class="package-name">' + pkg.name + '</h3>' +
                        '<p class="package-price">' + pkg.price + '</p>' +
                        '<p class="package-subtitle">' + pkg.subtitle + '</p>' +
                        '<ul class="package-features">' +
                        pkg.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') +
                        '</ul>' +
                        '<p class="package-ideal">' + pkg.idealFor + '</p>' +
                        '</div>';
                }).join('') + '</div>';
            packagesContainer.style.display = 'block';
            selectedPackage = null;
        } else {
            packagesContainer.innerHTML = '';
            packagesContainer.style.display = 'none';
            selectedPackage = null;
        }
    }

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) modalContent.scrollTop = 0;
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        selectedPackage = null;
        const packagesContainer = document.getElementById('serviceModalPackages');
        if (packagesContainer) {
            packagesContainer.querySelectorAll('.package-card').forEach(function (c) {
                c.classList.remove('selected');
            });
        }
    }
}

function closeServiceModalAndScrollToContact() {
    const serviceTitle = document.getElementById('serviceModalTitle').textContent;
    const pkg = selectedPackage;

    closeServiceModal();

    setTimeout(function () {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            const messageField = document.querySelector('.contact-form textarea[name="message"]');
            if (messageField) {
                if (pkg) {
                    messageField.value =
                        'Hi Bangarang Crafts,\n\n' +
                        'I\'m interested in getting a quote for your "' + serviceTitle + '" service.\n\n' +
                        'Selected Package: ' + pkg.name + ' - ' + pkg.price + '\n' +
                        '(' + pkg.subtitle + ')\n\n' +
                        'Could you please provide me with more information?\n\n' +
                        'Thank you!';
                } else {
                    messageField.value =
                        'Hi Bangarang Crafts,\n\n' +
                        'I\'m interested in getting a quote for your "' + serviceTitle + '" service.\n\n' +
                        'Could you please provide me with more information?\n\n' +
                        'Thank you!';
                }

                messageField.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease';
                messageField.style.borderColor = 'var(--primary-color)';
                messageField.style.boxShadow = '0 0 0 3px rgba(44, 90, 160, 0.15)';
                setTimeout(function () {
                    messageField.style.borderColor = '';
                    messageField.style.boxShadow = '';
                }, 1800);
            }
        }
    }, 100);
}

function selectPackage(card) {
    document.querySelectorAll('#serviceModalPackages .package-card').forEach(function (c) {
        c.classList.remove('selected');
    });
    card.classList.add('selected');

    selectedPackage = {
        name: card.getAttribute('data-package-name'),
        price: card.getAttribute('data-package-price'),
        subtitle: card.getAttribute('data-package-subtitle')
    };
}

function openServiceWhatsApp() {
    const serviceTitle = document.getElementById('serviceModalTitle').textContent;
    let message;

    if (selectedPackage) {
        message = 'Hi Bangarang Crafts!\n\n' +
            'I\'m interested in getting a quote for your "' + serviceTitle + '" service.\n\n' +
            '  Selected Package: ' + selectedPackage.name + ' - ' + selectedPackage.price + '\n' +
            selectedPackage.subtitle + '\n\n' +
            'Could you please provide me with more information and pricing?\n\n' +
            'Thank you!';
    } else {
        message = 'Hi Bangarang Crafts!\n\n' +
            'I\'m interested in getting a quote for your "' + serviceTitle + '" service.\n\n' +
            'Could you please provide me with more information and pricing?\n\n' +
            'Thank you!';
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = 'https://wa.me/27765202303?text=' + encodedMessage;

    closeServiceModal();
    setTimeout(function () {
        window.open(whatsappUrl, '_blank');
    }, 100);
}

// Service modal — click outside to close
const serviceModal = document.getElementById('serviceModal');
if (serviceModal) {
    serviceModal.addEventListener('click', function (e) {
        if (e.target === this) closeServiceModal();
    });
}

// Escape key closes service modal
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeServiceModal();
});


/* ============================================================
   9. STICKY WHATSAPP BUTTON
   ============================================================ */
function openStickyWhatsApp() {
    const message = "Hi, I'm interested in your products and would like to know more!";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = 'https://wa.me/27765202303?text=' + encodedMessage;
    window.open(whatsappUrl, '_blank');
}


/* ============================================================
   10. PRODUCT & SERVICE CARD ANIMATION (IntersectionObserver)
   ============================================================ */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .service-card').forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});


/* ============================================================
   11. CONTACT FORM (Formspree)
   ============================================================ */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const name = contactForm.querySelector('input[name="name"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();

        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                showNotification('Thank you! Your message has been sent.', 'success');
                contactForm.reset();
            } else {
                const data = await response.json();
                if (data.errors) {
                    showNotification(data.errors.map(function (error) { return error.message; }).join(', '), 'error');
                } else {
                    showNotification('Oops! Something went wrong. Please try again.', 'error');
                }
            }
        } catch (error) {
            showNotification('Network error. Please check your connection and try again.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}


/* ============================================================
   12. NOTIFICATION SYSTEM
   ============================================================ */
function showNotification(message, type) {
    type = type || 'info';

    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.innerHTML = '<span class="notification-message">' + message + '</span>' +
                             '<button class="notification-close">&times;</button>';

    notification.style.cssText =
        'position: fixed; top: 100px; right: 20px;' +
        'background: ' + (type === 'error' ? '#f44336' : type === 'success' ? '#4CAF50' : '#2196F3') + ';' +
        'color: white; padding: 15px 20px; border-radius: 5px;' +
        'box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 3000;' +
        'display: flex; align-items: center; gap: 15px; max-width: 400px;' +
        'animation: slideInRight 0.3s ease;';

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText =
        'background: none; border: none; color: white; font-size: 1.2rem;' +
        'cursor: pointer; padding: 0; width: 24px; height: 24px;' +
        'display: flex; align-items: center; justify-content: center;' +
        'border-radius: 50%; transition: background-color 0.2s ease;';

    closeBtn.addEventListener('mouseenter', function () {
        this.style.backgroundColor = 'rgba(255,255,255,0.2)';
    });
    closeBtn.addEventListener('mouseleave', function () {
        this.style.backgroundColor = 'transparent';
    });
    closeBtn.addEventListener('click', function () {
        notification.remove();
    });

    document.body.appendChild(notification);
    setTimeout(function () {
        if (notification.parentNode) notification.remove();
    }, 5000);
}


/* ============================================================
   13. IMAGE LOADING ANIMATION
   ============================================================ */
document.querySelectorAll('img').forEach(function (img) {

    // If already loaded (from cache, or fast enough that the load
    // event already fired), show it immediately — otherwise it
    // would stay stuck at opacity 0 forever.
    if (img.complete && img.naturalWidth !== 0) {
        img.style.opacity = '1';
        return;
    }

    // Fade in on load
    img.addEventListener('load', function () {
        this.style.opacity = '1';
    });

    // Broken image: still show it so alt text is visible
    img.addEventListener('error', function () {
        this.style.opacity = '1';
    });

    // Hidden until load fires
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
});


/* ============================================================
   14. STICKY FILTER ENHANCEMENT (shop.html)
   ============================================================ */
function initStickyFilters() {
    const filterContainer = document.querySelector('.filter-container');
    const productsSection = document.querySelector('.products');

    if (!filterContainer || !productsSection) return;

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    filterContainer.classList.add('scrolled');
                } else {
                    filterContainer.classList.remove('scrolled');
                }
            });
        },
        { rootMargin: '-80px 0px 0px 0px', threshold: 0 }
    );

    observer.observe(productsSection);

    window.addEventListener('scroll', function () {
        const productsTop = productsSection.getBoundingClientRect().top;
        if (productsTop < 80) {
            filterContainer.classList.add('scrolled');
        } else {
            filterContainer.classList.remove('scrolled');
        }
    });
}


/* ============================================================
   15. CONSOLIDATED DOM READY HANDLER
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

    // Copyright year
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }

    // Products load more & filters (shop.html)
    initFiltersAndLoadMore();

    // Sticky filter bar (shop.html)
    initStickyFilters();

    // Optional preload functions (kept guarded for backward compatibility)
    if (typeof preloadCriticalImages === 'function') preloadCriticalImages();
    if (typeof ImageLoader !== 'undefined' && ImageLoader && typeof ImageLoader.init === 'function') {
        setTimeout(function () { ImageLoader.init(); }, 100);
    }

    console.log('Bangarang Crafts website loaded successfully!');
});
