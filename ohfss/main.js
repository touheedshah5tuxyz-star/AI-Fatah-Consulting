// ========================================
// INITIALIZE AOS ANIMATIONS
// ========================================

AOS.init({
    duration: 800,
    once: true,
    offset: 50,
});

// ========================================
// NAVIGATION & SCROLL
// ========================================

const navbar = document.querySelector('.navbar');
const hamburgerMenu = document.getElementById('hamburger-menu');
const navbarMenu = document.getElementById('navbar-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll detection
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    updateActiveNavLink();
});

// Mobile menu toggle
hamburgerMenu.addEventListener('click', () => {
    hamburgerMenu.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburgerMenu.classList.remove('active');
        navbarMenu.classList.remove('active');
    });
});

// Update active nav link based on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.clientHeight;
        const link = document.querySelector(`a[href="#${section.id}"]`);
        
        if (link) {
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
}

// ========================================
// VANILLA TILT FOR SERVICE CARDS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        VanillaTilt.init(card, {
            max: 8,
            scale: 1.03,
            speed: 400,
            glare: true,
            "max-glare": 0.15
        });
    });
});

// ========================================
// COUNTER ANIMATIONS
// ========================================

const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            statNumbers.forEach((element, index) => {
                // Trigger flip-in animation
                element.parentElement.classList.add('flip-in');
                element.style.animationDelay = `${index * 0.15}s`;
                
                const target = parseInt(element.dataset.target) || 0;
                const options = {
                    startVal: 0,
                    endVal: target,
                    duration: 2.5,
                    delay: index * 150,
                };
                
                if (target > 0) {
                    const counter = new CountUp(element, target, options);
                    counter.start();
                }
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    counterObserver.observe(heroStats);
}

// ========================================
// TESTIMONIALS SLIDER
// ========================================

let currentSlide = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
}

// Auto-rotate testimonials
setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
}, 5000);

// Manual dots navigation
dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        currentSlide = parseInt(e.target.dataset.slide);
        showSlide(currentSlide);
    });
});

// ========================================
// FAQ ACCORDION
// ========================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});

// ========================================
// CONTACT FORM WHATSAPP INTEGRATION
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        if (!fullName || !phone || !email || !service) {
            alert('Please fill in all required fields');
            return;
        }
        
        const whatsappMessage = `Hello Al Fatah! 
Name: ${fullName}
Phone: ${phone}
Email: ${email}
Service: ${service}
Message: ${message || 'No additional message'}

I would like more information about this service.`;
        
        const whatsappURL = `https://wa.me/923148013720?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappURL, '_blank');
        
        contactForm.reset();
    });
}

// ========================================
// AOS INITIALIZATION
// ========================================

AOS.init({
    duration: 800,
    once: true,
    offset: 50,
});

// ========================================
// PAGE VISIBILITY API
// ========================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden && heroRenderer) {
        // Pause Three.js rendering
        console.log('Page hidden - pausing animations');
    } else if (!document.hidden && heroRenderer) {
        // Resume Three.js rendering
        console.log('Page visible - resuming animations');
    }
});

// ========================================
// SMOOTH SCROLL ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            const targetPosition = targetElement.offsetTop - 80;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// INITIALIZE THREE.JS ON LOAD
// ========================================

window.addEventListener('load', () => {
    initThreeJS();
});

// Handle errors gracefully
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// ========================================
// CLOSE MOBILE MENU ON OUTSIDE CLICK
// ========================================

document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-menu') && !e.target.closest('.hamburger-menu')) {
        if (navbarMenu.classList.contains('active')) {
            hamburgerMenu.classList.remove('active');
            navbarMenu.classList.remove('active');
        }
    }
});