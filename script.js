// Language dropdown functionality (needs to be global for onclick)
function toggleLanguageDropdown() {
    const options = document.getElementById('lang-options');
    options.classList.toggle('show');
}

// Size guide modal functionality (needs to be global for onclick)
function toggleSizeGuide() {
    const modal = document.getElementById('sizeGuideModal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// Wait for DOM to load before adding functionality
document.addEventListener('DOMContentLoaded', function() {
    // Gallery hover functionality to change main hero image
    const heroImage = document.querySelector('.hero-image');
    const galleryImages = document.querySelectorAll('.gallery-image');

    console.log('Gallery images found:', galleryImages.length);
    console.log('Hero image found:', !!heroImage);

    if (heroImage && galleryImages.length > 0) {
        console.log('Setting up gallery event listeners');

        // Change main image on gallery hover or click (permanent change)
        galleryImages.forEach((img, index) => {
            console.log(`Setting up listener for gallery image ${index}:`, img.src);

            img.addEventListener('mouseenter', function() {
                console.log('Gallery hover triggered for:', this.src);
                heroImage.src = this.src;
                heroImage.alt = this.alt;
                console.log('Hero image changed to:', heroImage.src);
            });

            img.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Gallery click triggered for:', this.src);
                heroImage.src = this.src;
                heroImage.alt = this.alt;
                console.log('Hero image changed to:', heroImage.src);
            });
        });
    }


    // Scroll-triggered animations for features and details
    const featureItems = document.querySelectorAll('.feature-item');
    const detailItems = document.querySelectorAll('.details-content p');

    // Size selector functionality
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            sizeOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
        });
    });

    // Create Intersection Observer
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before the element comes into full view
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay for staggered animation effect
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 150); // 150ms delay between each item
            }
        });
    }, observerOptions);

    // Observe feature items and detail items
    featureItems.forEach(item => {
        observer.observe(item);
    });

    detailItems.forEach(item => {
        observer.observe(item);
    });


    // Handle language selection
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function() {
            const selectedLang = this.getAttribute('data-lang');
            document.getElementById('current-lang').textContent = selectedLang;

            // Update active state
            document.querySelectorAll('.lang-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');

            // Close dropdown
            document.getElementById('lang-options').classList.remove('show');

            // Here you could add language switching logic
            console.log('Language changed to:', selectedLang);
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.querySelector('.lang-dropdown');
        const options = document.getElementById('lang-options');

        if (!dropdown.contains(event.target)) {
            options.classList.remove('show');
        }
    });

    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('sizeGuideModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // Shipping CTA button functionality
    const shippingCtaBtn = document.getElementById('shipping-cta-btn');
    if (shippingCtaBtn) {
        shippingCtaBtn.addEventListener('click', function() {
            this.textContent = "Thanks! We'll reply via page messages";
        });
    }

    // FAQs functionality
    const faqArrows = document.querySelectorAll('.faq-arrow');
    faqArrows.forEach(arrow => {
        arrow.addEventListener('click', function() {
            const faqId = this.getAttribute('data-faq');
            const answer = document.getElementById(`faq-answer-${faqId}`);

            // Toggle active class on arrow
            this.classList.toggle('active');

            // Toggle active class on answer
            answer.classList.toggle('active');
        });
    });

    // Cart functionality
    const addToCartBtn = document.querySelector('.cta-button');
    const cartCounter = document.getElementById('cart-counter');
    const mainHeroImage = document.querySelector('.hero-image');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalItemsSpan = document.getElementById('total-items');

    let cartCount = 0;
    let cartItems = [];

    // Cart button click to open modal
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            openCartModal();
        });
    }

    // Add to Cart functionality
    if (addToCartBtn && cartCounter && mainHeroImage) {
        addToCartBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent any default behavior

            // Change button text
            this.textContent = 'Added';

            // Increment cart counter
            cartCount++;
            cartCounter.textContent = cartCount;

            // Add item to cart
            addItemToCart();

            // Create flying animation
            createFlyingAnimation();

            // Reset button text after 2 seconds
            setTimeout(() => {
                this.textContent = 'Add to cart';
            }, 2000);
        });
    }

    function addItemToCart() {
        const item = {
            id: Date.now(), // Simple unique ID
            name: "Women's Jacket - Chic",
            price: "20 JOD",
            image: mainHeroImage.src,
            quantity: 1
        };

        cartItems.push(item);
        updateCartDisplay();
    }

    function updateCartDisplay() {
        cartItemsContainer.innerHTML = '';
        cartItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Price: ${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        totalItemsSpan.textContent = cartItems.length;
    }

    function openCartModal() {
        if (cartModal) {
            cartModal.style.display = 'block';
        }
    }

    // Close cart modal when clicking outside
    if (cartModal) {
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });
    }

    // Global function for close button
    function closeCartModal() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Additional event listener for close button to ensure it works
    const closeBtn = document.querySelector('.cart-close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeCartModal();
        });
    }

    function createFlyingAnimation() {
        // Create a clone of the hero image for animation
        const flyingImage = mainHeroImage.cloneNode(true);
        flyingImage.classList.add('flying-image');
        flyingImage.style.position = 'fixed';
        flyingImage.style.zIndex = '9999';
        flyingImage.style.width = '100px';
        flyingImage.style.height = '100px';
        flyingImage.style.objectFit = 'cover';
        flyingImage.style.borderRadius = '10px';
        flyingImage.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
        flyingImage.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        // Get positions
        const heroImageRect = mainHeroImage.getBoundingClientRect();
        const cartBtnRect = cartBtn.getBoundingClientRect();

        // Set initial position
        flyingImage.style.left = heroImageRect.left + 'px';
        flyingImage.style.top = heroImageRect.top + 'px';
        flyingImage.style.transform = 'scale(0.3)';

        // Add to body
        document.body.appendChild(flyingImage);

        // Trigger animation after a small delay
        setTimeout(() => {
            flyingImage.style.left = (cartBtnRect.left + cartBtnRect.width / 2 - 50) + 'px';
            flyingImage.style.top = (cartBtnRect.top + cartBtnRect.height / 2 - 50) + 'px';
            flyingImage.style.transform = 'scale(0.1) rotate(360deg)';
            flyingImage.style.opacity = '0.8';
        }, 50);

        // Remove the flying image after animation
        setTimeout(() => {
            if (flyingImage.parentNode) {
                flyingImage.parentNode.removeChild(flyingImage);
            }
        }, 850);
    }

    // Theme toggle functionality
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    if (themeToggleBtn && sunIcon && moonIcon) {
        themeToggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');

            // Toggle icon visibility
            sunIcon.classList.toggle('hidden');
            moonIcon.classList.toggle('hidden');
        });
    }
});
