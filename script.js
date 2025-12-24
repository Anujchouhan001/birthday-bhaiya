// ==========================================
// BIRTHDAY PORTFOLIO - JAVASCRIPT
// ==========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initPreloader();
    initConfetti();
    initSlideshow();
    initLightbox();
    initScrollAnimations();
    initParticles();
    createFireworks();
});

// ==========================================
// PRELOADER
// ==========================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Trigger confetti after preloader hides
            createConfettiBurst();
        }, 1500);
    });
}

// ==========================================
// CONFETTI SYSTEM
// ==========================================
function initConfetti() {
    // Create initial confetti on load
    setTimeout(createConfettiBurst, 2000);
    
    // Create confetti periodically
    setInterval(createConfettiBurst, 8000);
}

function createConfettiBurst() {
    const container = document.getElementById('confetti');
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#aa96da', '#ffd700', '#ff69b4'];
    const shapes = ['square', 'circle', 'triangle'];
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const left = Math.random() * 100;
            const animationDuration = 3 + Math.random() * 3;
            const size = 8 + Math.random() * 8;
            
            confetti.style.cssText = `
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                animation-duration: ${animationDuration}s;
                animation-delay: ${Math.random() * 0.5}s;
                ${shape === 'circle' ? 'border-radius: 50%;' : ''}
                ${shape === 'triangle' ? 'clip-path: polygon(50% 0%, 0% 100%, 100% 100%);' : ''}
            `;
            
            container.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => confetti.remove(), animationDuration * 1000);
        }, i * 30);
    }
}

// ==========================================
// SLIDESHOW
// ==========================================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let slideInterval;

function initSlideshow() {
    // Create dots
    const dotsContainer = document.querySelector('.slide-dots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    // Auto-advance slides
    startSlideshow();
    
    // Pause on hover
    const slideshow = document.querySelector('.slideshow');
    slideshow.addEventListener('mouseenter', pauseSlideshow);
    slideshow.addEventListener('mouseleave', startSlideshow);
}

function changeSlide(direction) {
    currentSlide += direction;
    
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    
    updateSlideshow();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlideshow();
}

function updateSlideshow() {
    // Update slides
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
    
    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function startSlideshow() {
    slideInterval = setInterval(() => changeSlide(1), 4000);
}

function pauseSlideshow() {
    clearInterval(slideInterval);
}

// ==========================================
// LIGHTBOX
// ==========================================
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.dataset.caption;
            
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special animations for specific elements
                if (entry.target.classList.contains('wish-card')) {
                    animateWishCards();
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.message-card, .gallery-item, .wish-card, .section-header'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

function animateWishCards() {
    const cards = document.querySelectorAll('.wish-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
}

// ==========================================
// FLOATING PARTICLES
// ==========================================
function initParticles() {
    const heroParticles = document.querySelector('.hero-particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = 2 + Math.random() * 4;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = 10 + Math.random() * 20;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${0.2 + Math.random() * 0.3});
            border-radius: 50%;
            left: ${left}%;
            top: ${top}%;
            animation: float-particle ${duration}s ${delay}s infinite linear;
        `;
        
        heroParticles.appendChild(particle);
    }
    
    // Add particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 100}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==========================================
// FIREWORKS
// ==========================================
function createFireworks() {
    const fireworksContainer = document.getElementById('fireworks');
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff69b4', '#aa96da', '#ffd700'];
    
    function createFirework() {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = 10 + Math.random() * 80;
        const top = 10 + Math.random() * 60;
        
        firework.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            background: ${color};
            box-shadow: 0 0 20px ${color}, 0 0 40px ${color}, 0 0 60px ${color};
        `;
        
        fireworksContainer.appendChild(firework);
        
        // Remove after animation
        setTimeout(() => firework.remove(), 1000);
    }
    
    // Create fireworks periodically
    setInterval(createFirework, 800);
}

// ==========================================
// MUSIC TOGGLE
// ==========================================
let isPlaying = false;

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');
    
    if (isPlaying) {
        audio.pause();
        btn.classList.remove('playing');
    } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        btn.classList.add('playing');
    }
    
    isPlaying = !isPlaying;
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// PARALLAX EFFECT
// ==========================================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ==========================================
// SPECIAL BIRTHDAY EFFECT - Typing Animation
// ==========================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==========================================
// EASTER EGG - Click cake for extra confetti
// ==========================================
document.querySelector('.cake-container')?.addEventListener('click', function() {
    createConfettiBurst();
    
    // Add extra celebration
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉🎊🥳🎈🎁';
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 60px;
        z-index: 9999;
        animation: pop 1s ease forwards;
    `;
    document.body.appendChild(celebration);
    
    setTimeout(() => celebration.remove(), 1000);
});

// Add pop animation
const popStyle = document.createElement('style');
popStyle.textContent = `
    @keyframes pop {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(popStyle);

// ==========================================
// CONSOLE MESSAGE
// ==========================================
console.log('%c🎂 Happy Birthday! 🎂', 'font-size: 30px; color: #ff69b4; text-shadow: 2px 2px 4px #000;');
console.log('%cMade with ❤️ for a special person', 'font-size: 16px; color: #ffd700;');
