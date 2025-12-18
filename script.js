// Common JavaScript for all pages

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

// Mobile menu toggle
if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function () {
        mainNav.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mainNav.classList.remove('active');
        }
    });

    // Close mobile menu when clicking a link
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            mainNav.classList.remove('active');
        });
    });
}

// Update current year in footer
document.addEventListener('DOMContentLoaded', function () {
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('#currentYear');

    yearElements.forEach(element => {
        element.textContent = currentYear;
    });

    // Set active nav link based on current page
    setActiveNavLink();
});

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('#mainNav a');

    navLinks.forEach(link => {
        link.classList.remove('active');

        const linkPage = link.getAttribute('href');

        // Check if this link matches the current page
        if (linkPage === currentPage ||
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Only handle anchor links that start with #
        if (href === '#') return;

        // Check if it's an anchor link on the same page
        if (href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            const targetElement = document.querySelector(href);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// WhatsApp order function
function orderOnWhatsApp(productName) {
    const phoneNumber = "9150188404";
    const message = productName ?
        `அன்னை எண்டர்பிரைசஸ் - ${productName} ஆர்டர் செய்ய விரும்புகிறேன். தயவு செய்து தொடர்பு கொள்ளுங்கள்.` :
        `அன்னை எண்டர்பிரைசஸ் பொருட்களை ஆர்டர் செய்ய விரும்புகிறேன். தயவு செய்து தொடர்பு கொள்ளுங்கள்.`;

    window.open(`https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

// Initialize WhatsApp order buttons
document.addEventListener('DOMContentLoaded', function () {
    const orderButtons = document.querySelectorAll('.whatsapp-order-btn');

    orderButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productName = this.getAttribute('data-product') || '';
            orderOnWhatsApp(productName);
        });
    });
});