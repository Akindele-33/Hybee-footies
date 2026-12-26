/* ==========================================
   HYBEE FOOTIES
   COMPLETE WEBSITE JAVASCRIPT
========================================== */

"use strict";


// ==========================================
// BUSINESS SETTINGS
// ==========================================

const BUSINESS_NUMBER = "2348123198846";


// ==========================================
// PRODUCT DATABASE
// Replace image paths with your photographs.
// ==========================================

const products = [

    {
        id: 1,
        name: "Hybee Classic Slides",
        category: "Sandals",
        price: 12000,
        image: "img/slides.jpg",
        description: "A stylish everyday slide designed for effortless comfort.",
        featured: true
    },

    {
        id: 2,
        name: "Hybee Comfort Sandals",
        category: "Sandals",
        price: 14000,
        image: "img/sandals 1.jpg",
        description: "Comfortable sandals with a versatile everyday design.",
        featured: true
    },

    {
        id: 3,
        name: "Hybee Classic Sandals",
        category: "Sandals",
        price: 13000,
        image: "img/sandals 12.jpeg",
        description: "A bold slide for people who love simple footwear.",
        featured: true
    },

    {
        id: 4,
        name: "Hybee Urban Sneakers",
        category: "Shoes",
        price: 25000,
        image: "img/sneakers.jpg",
        description: "Versatile sneakers for casual outings and everyday styling.",
        featured: true
    },

    {
        id: 5,
        name: "Hybee Premium Half-Shoes",
        category: "Half-Shoes",
        price: 18000,
        image: "img/hybee halfshoe.jpeg",
        description: "A smart footwear choice for a polished appearance.",
        featured: true
    },

    {
        id: 6,
        name: "Hybee Everyday Slides",
        category: "Sandals",
        price: 11000,
        image: "img/hybee sandals.jpeg",
        description: "Easy-to-wear slides for relaxed days.",
        featured: true
    },

    {
        id: 7,
        name: "Hybee Classic Belt",
        category: "Belts",
        price: 8500,
        image: "img/belts 2.jpg",
        description: "A classic accessory to complete your everyday outfit.",
        featured: false
    },

    {
        id: 8,
        name: "Hybee Street Sneakers",
        category: "Shoes",
        price: 28000,
        image: "img/street sneakers.jpg",
        description: "Modern casual footwear with a street-inspired appearance.",
        featured: false
    },

    {
        id: 9,
        name: "Hybee Everyday Sandals",
        category: "Sandals",
        price: 15000,
        image: "img/sandals 2.jpg",
        description: "Simple, versatile sandals for everyday occasions.",
        featured: false
    },

    {
        id: 10,
        name: "Hybee Formal Shoes",
        category: "Shoes",
        price: 30000,
        image: "img/classic shoes.jpg",
        description: "Smart footwear for formal and special occasions.",
        featured: false
    },

    {
        id: 11,
        name: "Hybee Casual Half-Shoes",
        category: "Half-Shoes",
        price: 20000,
        image: "img/half shoe 2.jpg",
        description: "Relaxed footwear with a neat everyday finish.",
        featured: false
    },

    {
        id: 12,
        name: "Hybee Leather Belt",
        category: "Belts",
        price: 10000,
        image: "img/belt.jpg",
        description: "A versatile belt to bring your outfit together.",
        featured: false
    }

];


// ==========================================
// GLOBAL STATE
// ==========================================

let cart = [];
let wishlist = [];

let activeProduct = null;
let currentSlide = 0;
let activeCategory = "All";

let carouselTimer = null;
let toastTimer = null;
let revealObserver = null;


// ==========================================
// SELECTORS
// ==========================================

const getElement = id => document.getElementById(id);

const featuredProducts = getElement("featuredProducts");
const allProductsGrid = getElement("allProductsGrid");

const productModal = getElement("productModal");
const cartDrawer = getElement("cartDrawer");
const wishlistDrawer = getElement("wishlistDrawer");
const checkoutModal = getElement("checkoutModal");

const drawerOverlay = getElement("drawerOverlay");

const cartItems = getElement("cartItems");
const wishlistItems = getElement("wishlistItems");

const cartCount = getElement("cartCount");
const wishlistCount = getElement("wishlistCount");

const cartSubtotal = getElement("cartSubtotal");


// ==========================================
// SAFE EVENT LISTENERS
// ==========================================

function listen(element, event, callback) {

    if (element) {
        element.addEventListener(event, callback);
    }

}


// ==========================================
// PRICE FORMATTER
// ==========================================

function formatPrice(price) {

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);

}


// ==========================================
// PRODUCT LOOKUP
// ==========================================

function getProduct(id) {

    return products.find(product => product.id === Number(id));

}


// ==========================================
// ANIMATION SYSTEM
// IMPORTANT: MATCHES CSS data-reveal
// AND .is-visible
// ==========================================

function initialiseRevealAnimations() {

    const revealElements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;

    }

    if (revealObserver) {
        revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"

    });


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


// Animate dynamically created content

function animateNewContent(container) {

    if (!container) return;

    const elements = container.querySelectorAll("[data-reveal]");

    elements.forEach(element => {

        if (revealObserver) {
            revealObserver.observe(element);
        } else {
            element.classList.add("is-visible");
        }

    });

}


// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

function showToast(message) {

    const toast = getElement("toast");
    const toastMessage = getElement("toastMessage");

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);

}


// ==========================================
// BODY SCROLL CONTROL
// ==========================================

function updateBodyScroll() {

    const modalOpen =
        productModal?.classList.contains("active") ||
        checkoutModal?.classList.contains("active");

    const drawerOpen =
        cartDrawer?.classList.contains("active") ||
        wishlistDrawer?.classList.contains("active");

    document.body.classList.toggle(
        "no-scroll",
        Boolean(modalOpen || drawerOpen)
    );

}


// ==========================================
// HEADER ANIMATION
// ==========================================

const header = getElement("header");

window.addEventListener("scroll", () => {

    header?.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

}, { passive: true });


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const mobileMenuBtn = getElement("mobileMenuBtn");
const mobileNav = getElement("mobileNav");

listen(mobileMenuBtn, "click", () => {

    mobileNav.classList.toggle("active");

    const opened = mobileNav.classList.contains("active");

    mobileMenuBtn.innerHTML = opened
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


mobileNav?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mobileNav.classList.remove("active");

        mobileMenuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ==========================================
// SEARCH
// ==========================================

const searchToggle = document.querySelector(".search-toggle");
const searchPanel = getElement("searchPanel");
const searchInput = getElement("searchInput");
const searchButton = getElement("searchButton");


listen(searchToggle, "click", () => {

    searchPanel.classList.toggle("active");

    if (searchPanel.classList.contains("active")) {
        searchInput.focus();
    }

});


function searchProducts() {

    const value = searchInput.value.trim().toLowerCase();

    if (!value) {

        showToast("Enter a product name to search.");

        return;

    }

    activeCategory = "All";

    document.querySelectorAll(".category-tab").forEach(tab => {

        tab.classList.toggle(
            "active",
            tab.dataset.category === "All"
        );

    });


    const results = products.filter(product => {

        return (
            product.name.toLowerCase().includes(value) ||
            product.category.toLowerCase().includes(value) ||
            product.description.toLowerCase().includes(value)
        );

    });


    renderAllProducts(results);

    getElement("all-products").scrollIntoView({
        behavior: "smooth"
    });

    searchPanel.classList.remove("active");

}


listen(searchButton, "click", searchProducts);

listen(searchInput, "keydown", event => {

    if (event.key === "Enter") {
        searchProducts();
    }

});


// ==========================================
// PRODUCT IMAGE PLACEHOLDER
// ==========================================

function productImageMarkup(product, extraClass = "") {

    return `
        <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.hidden = true"
        >
    `;

}


// ==========================================
// PRODUCT CARD
// ==========================================

function productCard(product, featured = false) {

    const saved = wishlist.includes(product.id);

    return `

        <article class="${featured ? "featured-card" : "all-product-card"}">

            <div
                class="product-image"
                onclick="openProduct(${product.id})"
                style="cursor:pointer;"
            >

                ${productImageMarkup(product)}

                <button
                    class="card-wishlist ${saved ? "saved" : ""}"
                    onclick="event.stopPropagation(); toggleWishlist(${product.id})"
                    aria-label="Add to wishlist"
                >

                    <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>

                </button>

            </div>


            <div class="product-info">

                ${featured ? "" : `
                    <div class="product-category-label">
                        ${product.category}
                    </div>
                `}

                <h3 onclick="openProduct(${product.id})"
                    style="cursor:pointer;">
                    ${product.name}
                </h3>

                <div class="product-price">
                    ${formatPrice(product.price)}
                </div>

                <div class="product-meta">
                    <i class="fa-solid fa-circle-check"></i>
                    Available for enquiry
                </div>

                ${featured ? `

                    <div class="card-actions">

                        <button
                            class="card-add-btn"
                            onclick="openProduct(${product.id})"
                        >
                            <i class="fa-solid fa-bag-shopping"></i>
                            Add To Cart
                        </button>

                    </div>

                ` : `

                    <button
                        class="view-product-btn"
                        onclick="openProduct(${product.id})"
                    >
                        View Product
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>

                `}

            </div>

        </article>

    `;

}


// ==========================================
// FEATURED CAROUSEL
// THREE PRODUCTS PER SLIDE
// ==========================================

function renderFeaturedProducts() {

    const featured = products.filter(product => product.featured);

    const totalSlides = Math.ceil(featured.length / 3);

    if (!totalSlides) return;

    currentSlide = currentSlide % totalSlides;

    const start = currentSlide * 3;

    const visibleProducts = featured.slice(start, start + 3);

    featuredProducts.innerHTML = visibleProducts
        .map(product => productCard(product, true))
        .join("");

    const progress = getElement("carouselProgress");

    if (progress) {

        progress.style.width =
            `${((currentSlide + 1) / totalSlides) * 100}%`;

    }

    animateNewContent(featuredProducts);

}


// NEXT SLIDE

function nextSlide() {

    const featured = products.filter(product => product.featured);

    const totalSlides = Math.ceil(featured.length / 3);

    if (totalSlides <= 1) return;

    currentSlide = (currentSlide + 1) % totalSlides;

    featuredProducts.style.opacity = "0";
    featuredProducts.style.transform = "translateY(12px)";

    setTimeout(() => {

        renderFeaturedProducts();

        featuredProducts.style.opacity = "1";
        featuredProducts.style.transform = "translateY(0)";

    }, 200);

}


// PREVIOUS SLIDE

function previousSlide() {

    const featured = products.filter(product => product.featured);

    const totalSlides = Math.ceil(featured.length / 3);

    if (totalSlides <= 1) return;

    currentSlide =
        (currentSlide - 1 + totalSlides) % totalSlides;

    renderFeaturedProducts();

}


// AUTOMATIC SLIDING

function startCarousel() {

    clearInterval(carouselTimer);

    carouselTimer = setInterval(() => {

        nextSlide();

    }, 3000);

}


listen(getElement("nextProducts"), "click", () => {

    nextSlide();

    startCarousel();

});


listen(getElement("previousProducts"), "click", () => {

    previousSlide();

    startCarousel();

});


// ==========================================
// ALL PRODUCTS
// ==========================================

function renderAllProducts(list = products) {

    if (!list.length) {

        allProductsGrid.innerHTML = "";

        getElement("emptyProducts").hidden = false;

        return;

    }

    getElement("emptyProducts").hidden = true;

    allProductsGrid.innerHTML = list
        .map(product => productCard(product, false))
        .join("");

}


// ==========================================
// CATEGORY FILTER
// ==========================================

document.querySelectorAll(".category-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".category-tab").forEach(item => {

            item.classList.remove("active");

        });

        tab.classList.add("active");

        activeCategory = tab.dataset.category;

        const filtered = activeCategory === "All"
            ? products
            : products.filter(product => {
                return product.category === activeCategory;
            });

        renderAllProducts(filtered);

    });

});


// CATEGORY CARDS

document.querySelectorAll("[data-category-link]").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.categoryLink;

        document.querySelectorAll(".category-tab").forEach(tab => {

            const active = tab.dataset.category === category;

            tab.classList.toggle("active", active);

        });

        activeCategory = category;

        renderAllProducts(
            products.filter(product => product.category === category)
        );

    });

});


// ==========================================
// PRODUCT MODAL
// ==========================================

function openProduct(id) {

    const product = getProduct(id);

    if (!product) return;

    activeProduct = product;

    const modalImage = getElement("modalProductImage");

    // Reset the image before loading another product.
    modalImage.hidden = false;
    modalImage.style.display = "block";

    modalImage.onerror = () => {
        modalImage.hidden = true;
    };

    modalImage.src = product.image;
    modalImage.alt = product.name;


    getElement("modalProductName").textContent = product.name;

    getElement("modalProductPrice").textContent =
        formatPrice(product.price);

    getElement("modalProductDescription").textContent =
        product.description;


    getElement("productSize").value = "";

    getElement("productColour").value = "";

    getElement("productQuantity").value = 1;

    getElement("deliveryLocation").value = "";


    productModal.classList.add("active");

    updateBodyScroll();

}


// CLOSE PRODUCT MODAL

listen(getElement("closeProductModal"), "click", () => {

    productModal.classList.remove("active");

    updateBodyScroll();

});


listen(productModal, "click", event => {

    if (event.target === productModal) {

        productModal.classList.remove("active");

        updateBodyScroll();

    }

});


// ==========================================
// QUANTITY CONTROLS
// ==========================================

listen(getElement("quantityMinus"), "click", () => {

    const input = getElement("productQuantity");

    input.value = Math.max(1, Number(input.value) - 1);

});


listen(getElement("quantityPlus"), "click", () => {

    const input = getElement("productQuantity");

    input.value = Math.min(50, Number(input.value) + 1);

});


// ==========================================
// PRODUCT OPTIONS VALIDATION
// ==========================================

function getProductOptions() {

    const size = getElement("productSize").value;

    const colour = getElement("productColour").value;

    const quantity = Number(getElement("productQuantity").value);

    const location = getElement("deliveryLocation").value.trim();


    if (!size) {

        showToast("Please select your size.");

        return null;

    }

    if (!colour) {

        showToast("Please select your preferred colour.");

        return null;

    }

    if (!location) {

        showToast("Please enter your delivery location.");

        return null;

    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {

        showToast("Please enter a valid quantity.");

        return null;

    }

    return {
        size,
        colour,
        quantity,
        location
    };

}


// ==========================================
// SHOPPING CART
// ==========================================

function addToCart(product, options) {

    const existing = cart.find(item => {

        return (
            item.id === product.id &&
            item.size === options.size &&
            item.colour === options.colour &&
            item.location.toLowerCase() === options.location.toLowerCase()
        );

    });


    if (existing) {

        existing.quantity += options.quantity;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,

            size: options.size,
            colour: options.colour,
            quantity: options.quantity,
            location: options.location

        });

    }


    updateCart();

    showToast("Product added to your shopping bag!");

}


// ADD TO CART

listen(getElement("modalAddToCart"), "click", () => {

    if (!activeProduct) return;

    const options = getProductOptions();

    if (!options) return;

    addToCart(activeProduct, options);

    productModal.classList.remove("active");

    updateBodyScroll();

});


// ==========================================
// CART RENDERING
// ==========================================

function updateCart() {

    const totalItems = cart.reduce((sum, item) => {

        return sum + item.quantity;

    }, 0);


    const totalPrice = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    cartCount.textContent = totalItems;

    cartSubtotal.textContent = formatPrice(totalPrice);

    getElement("checkoutTotal").textContent = formatPrice(totalPrice);


    if (!cart.length) {

        cartItems.innerHTML = `

            <div class="cart-empty">

                <i class="fa-solid fa-bag-shopping"></i>

                <h3>Your bag is empty</h3>

                <p>Find something you love.</p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = cart.map((item, index) => `

        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.style.display='none'"
            >

            <div>

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <small>
                    Size: ${item.size} |
                    Colour: ${item.colour}
                </small>

                <small>Delivery: ${item.location}</small>

                <div class="cart-item-controls">

                    <button onclick="changeCartQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeCartQuantity(${index}, 1)">+</button>

                </div>

            </div>

            <button
                class="remove-cart-item"
                onclick="removeCartItem(${index})"
                aria-label="Remove item"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>

    `).join("");

}


// CHANGE QUANTITY

function changeCartQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// REMOVE CART ITEM

function removeCartItem(index) {

    cart.splice(index, 1);

    updateCart();

    showToast("Item removed from your bag.");

}


// ==========================================
// DRAWERS
// ==========================================

function openCart() {

    wishlistDrawer.classList.remove("active");

    cartDrawer.classList.add("active");

    drawerOverlay.classList.add("active");

    updateBodyScroll();

}


function openWishlist() {

    cartDrawer.classList.remove("active");

    wishlistDrawer.classList.add("active");

    drawerOverlay.classList.add("active");

    renderWishlist();

    updateBodyScroll();

}


function closeDrawers() {

    cartDrawer.classList.remove("active");

    wishlistDrawer.classList.remove("active");

    drawerOverlay.classList.remove("active");

    updateBodyScroll();

}


listen(document.querySelector(".cart-toggle"), "click", openCart);

listen(document.querySelector(".wishlist-toggle"), "click", openWishlist);

listen(getElement("closeCart"), "click", closeDrawers);

listen(getElement("closeWishlist"), "click", closeDrawers);

listen(drawerOverlay, "click", closeDrawers);


// ==========================================
// WISHLIST
// ==========================================

function toggleWishlist(id) {

    id = Number(id);

    const index = wishlist.indexOf(id);

    if (index > -1) {

        wishlist.splice(index, 1);

        showToast("Removed from wishlist.");

    } else {

        wishlist.push(id);

        showToast("Added to your wishlist!");

    }

    updateWishlistCount();

    renderFeaturedProducts();

    const filtered = activeCategory === "All"
        ? products
        : products.filter(product => product.category === activeCategory);

    renderAllProducts(filtered);

    renderWishlist();

}


function updateWishlistCount() {

    wishlistCount.textContent = wishlist.length;

}


function renderWishlist() {

    if (!wishlist.length) {

        wishlistItems.innerHTML = `

            <p class="wishlist-empty">
                You haven't saved any products yet.
            </p>

        `;

        return;

    }


    const savedProducts = products.filter(product => {

        return wishlist.includes(product.id);

    });


    wishlistItems.innerHTML = savedProducts.map(product => `

        <div class="wishlist-item">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.style.display='none'"
            >

            <div>

                <h4>${product.name}</h4>

                <p>${formatPrice(product.price)}</p>

                <button
                    class="view-product-btn"
                    onclick="closeDrawers(); openProduct(${product.id})"
                >
                    View Product
                </button>

            </div>

            <button
                class="wishlist-remove"
                onclick="toggleWishlist(${product.id})"
                aria-label="Remove from wishlist"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>

    `).join("");

}


// ==========================================
// BUY NOW
// ==========================================

listen(getElement("modalBuyNow"), "click", () => {

    if (!activeProduct) return;

    const options = getProductOptions();

    if (!options) return;

    addToCart(activeProduct, options);

    productModal.classList.remove("active");

    openCheckout();

});


// ==========================================
// CHECKOUT
// ==========================================

function openCheckout() {

    if (!cart.length) {

        showToast("Your shopping bag is empty.");

        return;

    }

    closeDrawers();

    checkoutModal.classList.add("active");

    updateBodyScroll();

}


listen(getElement("checkoutButton"), "click", openCheckout);


listen(getElement("closeCheckout"), "click", () => {

    checkoutModal.classList.remove("active");

    updateBodyScroll();

});


listen(checkoutModal, "click", event => {

    if (event.target === checkoutModal) {

        checkoutModal.classList.remove("active");

        updateBodyScroll();

    }

});


// ==========================================
// WHATSAPP ORDER
// ==========================================

listen(getElement("checkoutForm"), "submit", event => {

    event.preventDefault();

    if (!cart.length) {

        showToast("Your shopping bag is empty.");

        return;

    }


    const customerName =
        getElement("customerName").value.trim();

    const customerPhone =
        getElement("customerPhone").value.trim();

    const customerAddress =
        getElement("customerAddress").value.trim();

    const customerNote =
        getElement("customerNote").value.trim();


    if (!customerName || !customerPhone || !customerAddress) {

        showToast("Please complete your details.");

        return;

    }


    const total = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    let message = `HELLO HYBEE FOOTIES!

I WOULD LIKE TO PLACE AN ORDER.

CUSTOMER DETAILS
-------------------------
Name: ${customerName}
Phone: ${customerPhone}
Delivery Address: ${customerAddress}

ORDER DETAILS
-------------------------
`;


    cart.forEach((item, index) => {

        message += `

${index + 1}. ${item.name}
Price: ${formatPrice(item.price)}
Quantity: ${item.quantity}
Size: ${item.size}
Colour: ${item.colour}
Delivery Location: ${item.location}
Item Total: ${formatPrice(item.price * item.quantity)}

`;

    });


    message += `

-------------------------
TOTAL ORDER VALUE: ${formatPrice(total)}

Additional Instructions:
${customerNote || "None"}

Please confirm product availability,
delivery charges and payment details.

Thank you!
`;


    const whatsappURL =
        `https://wa.me/${BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;


    window.open(whatsappURL, "_blank", "noopener,noreferrer");


    checkoutModal.classList.remove("active");

    updateBodyScroll();

    showToast("Your order message is ready on WhatsApp.");

});


// ==========================================
// NEWSLETTER DEMO
// ==========================================

listen(getElement("newsletterForm"), "submit", event => {

    event.preventDefault();

    showToast("Thank you for your interest in Hybee!");

    event.target.reset();

});


// ==========================================
// FOOTER YEAR
// ==========================================

getElement("currentYear").textContent =
    new Date().getFullYear();


// ==========================================
// KEYBOARD CONTROLS
// ==========================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        productModal.classList.remove("active");

        checkoutModal.classList.remove("active");

        closeDrawers();

        searchPanel.classList.remove("active");

        updateBodyScroll();

    }

});


// ==========================================
// INITIALISE WEBSITE
// ==========================================

function initialiseWebsite() {

    renderFeaturedProducts();

    renderAllProducts();

    updateCart();

    updateWishlistCount();

    initialiseRevealAnimations();

    startCarousel();

}


// ==========================================
// START WEBSITE
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiseWebsite,
        { once: true }
    );

} else {

    initialiseWebsite();

}