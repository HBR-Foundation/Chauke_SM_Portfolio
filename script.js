/* ========================================
   PORTFOLIO INTERACTIVE SCRIPT
   Handles animations, navigation, and user interactions
   ======================================== */

// ========================================
// CONFIGURATION & CONSTANTS
// ========================================

const config = {
    typingText: "Hello, I'm Surprise Mayana Chauke",
    typingSpeed: 80, // milliseconds per character
    typingDelay: 500, // delay before starting
};

// ========================================
// DOM ELEMENT REFERENCES
// ========================================

const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const typingText = document.querySelector('.typing-text');
const scrollIndicator = document.querySelector('.scroll-indicator');
const backToTopBtn = document.querySelector('.back-to-top');
const skillFills = document.querySelectorAll('.progress-fill');
const revealElements = document.querySelectorAll('.reveal');

// ========================================
// TYPING ANIMATION EFFECT
// ========================================

/**
 * Implements a typing animation effect in the hero section
 * Simulates real-time text entry with cursor
 */
function initTypingAnimation() {
    let index = 0;
    let isDeleting = false;

    function type() {
        const currentText = config.typingText.substring(0, index);
        typingText.textContent = currentText;

        if (!isDeleting && index < config.typingText.length) {
            index++;
            setTimeout(type, config.typingSpeed);
        } else if (isDeleting && index > 0) {
            index--;
            setTimeout(type, config.typingSpeed / 2);
        } else if (index === config.typingText.length) {
            // Pause at the end before deleting
            setTimeout(() => {
                isDeleting = true;
                type();
            }, 3000);
        } else if (index === 0 && isDeleting) {
            // Pause before typing again
            isDeleting = false;
            setTimeout(type, 500);
        }
    }

    // Start typing after initial delay
    setTimeout(type, config.typingDelay);
}

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================

/**
 * Toggles the mobile navigation menu
 */
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

/**
 * Closes the mobile navigation menu
 */
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

/**
 * Handles navigation link clicks
 * Closes mobile menu and updates active state
 */
function setupNavigation() {
    hamburger.addEventListener('click', toggleMobileMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

/**
 * Updates navigation bar styling on scroll
 * Adds background and shadow when scrolling
 */
function handleNavbarScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active navigation link based on scroll position
        updateActiveNavLink();
    });
}

/**
 * Determines and updates the active navigation link
 * based on which section is currently visible
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    navLinks.forEach(link => link.classList.remove('active'));

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

/**
 * Implements scroll-triggered reveal animations
 * Elements fade and slide up as they come into view
 */
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Calculate animation delay based on element position
                const delay = Array.from(revealElements).indexOf(entry.target) % 6;
                entry.target.style.animationDelay = `${delay * 0.1}s`;
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// PROGRESS BAR ANIMATIONS
// ========================================

/**
 * Animates progress bars for skills section
 * Bars fill from 0% to their target width when scrolled into view
 */
function setupProgressBars() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const progressObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillCategory = entry.target.closest('.skill-category');
                if (skillCategory) {
                    const fills = skillCategory.querySelectorAll('.progress-fill');
                    fills.forEach(fill => {
                        const targetWidth = fill.getAttribute('data-width');
                        fill.style.width = targetWidth + '%';
                    });
                    progressObserver.unobserve(skillCategory);
                }
            }
        });
    }, observerOptions);

    // Observe skill categories
    document.querySelectorAll('.skill-category').forEach(category => {
        progressObserver.observe(category);
    });
}

// ========================================
// BACK TO TOP BUTTON
// ========================================

/**
 * Shows/hides and handles back-to-top button
 * Button appears when user scrolls down the page
 */
function setupBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

/**
 * Enables smooth scrolling for all anchor links
 * Fallback for browsers that don't support CSS scroll-behavior
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#" or empty
            if (href === '#' || href === '') {
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - navbar.offsetHeight;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// SCROLL INDICATOR
// ========================================

/**
 * Hides the scroll indicator when user starts scrolling
 */
function setupScrollIndicator() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ========================================
// LAZY LOADING & PERFORMANCE
// ========================================

/**
 * Implements lazy loading for images and content
 * Improves initial page load performance
 */
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

/**
 * Handles keyboard navigation
 * Allows users to navigate using Tab and Enter keys
 */
function setupKeyboardNavigation() {
    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
}

/**
 * Ensures focus is visible for keyboard users
 * Improves accessibility for keyboard navigation
 */
function setupFocusStyles() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ========================================
// PERFORMANCE MONITORING
// ========================================

/**
 * Logs performance metrics to console (development only)
 */
function logPerformanceMetrics() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    }
}

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initializes all functionality when DOM is loaded
 * Coordinates all setup functions
 */
function initializePortfolio() {
    console.log('🚀 Portfolio initializing...');

    // Core functionality
    initTypingAnimation();
    setupNavigation();
    handleNavbarScroll();
    setupScrollReveal();
    setupProgressBars();
    setupBackToTop();
    setupSmoothScrolling();
    setupScrollIndicator();
    
    // Enhancements
    setupLazyLoading();
    setupKeyboardNavigation();
    setupFocusStyles();
    
    // Debugging
    logPerformanceMetrics();

    console.log('✅ Portfolio ready!');
}

// ========================================
// EVENT LISTENERS
// ========================================

// Initialize when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
    // DOM is already loaded (e.g., script loaded after DOMContentLoaded)
    initializePortfolio();
}

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Window resized');
        // Optionally reinitialize certain features on resize
    }, 250);
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Debounce function to limit event firing
 * Useful for scroll and resize events
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function to limit event firing frequency
 * Useful for scroll events that need consistent timing
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// ANALYTICS & USER INTERACTION TRACKING
// ========================================

/**
 * Tracks user interactions for analytics
 * Logs when users click important elements
 */
function setupAnalytics() {
    // Track button clicks
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log(`Button clicked: ${buttonText}`);
        });
    });

    // Track section views
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                console.log(`Section viewed: ${sectionId}`);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });
}

// Call analytics setup
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupAnalytics);
} else {
    setupAnalytics();
}

// ========================================
// EXPORT FOR EXTERNAL USE (if needed)
// ========================================

window.Portfolio = {
    scrollToSection: (sectionId) => {
        const section = document.querySelector(`#${sectionId}`);
        if (section) {
            window.scrollTo({
                top: section.offsetTop - navbar.offsetHeight,
                behavior: 'smooth'
            });
        }
    },
    toggleMenu: toggleMobileMenu,
    closeMenu: closeMobileMenu
};