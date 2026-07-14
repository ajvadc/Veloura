// main.js - Frontend interactions and animations

document.addEventListener('DOMContentLoaded', () => {
    
    // --- NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- MOBILE MENU ---
    const hamburger = document.getElementById('hamburger');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });


    // --- PARTICLES & STARS GENERATION ---
    const isMobile = window.innerWidth < 768;
    const numStars = isMobile ? 60 : 150;
    const numParticles = isMobile ? 12 : 30;

    const starContainer = document.getElementById('star-container');
    const particleContainer = document.getElementById('particle-container');

    // Generate Stars
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 2.5 + 0.5; // 0.5 - 3px
        star.style.width = \`\${size}px\`;
        star.style.height = \`\${size}px\`;
        star.style.left = \`\${Math.random() * 100}vw\`;
        star.style.top = \`\${Math.random() * 100}vh\`;
        
        star.style.opacity = Math.random() * 0.7 + 0.2; // 0.2 - 0.9
        star.style.animationDuration = \`\${Math.random() * 4 + 2}s\`; // 2 - 6s
        star.style.animationDelay = \`\${Math.random() * 2}s\`;
        
        starContainer.appendChild(star);
    }

    // Generate Particles
    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 2; // 2 - 6px
        particle.style.width = \`\${size}px\`;
        particle.style.height = \`\${size}px\`;
        particle.style.left = \`\${Math.random() * 100}vw\`;
        
        particle.style.animationDuration = \`\${Math.random() * 12 + 8}s\`; // 8 - 20s
        particle.style.animationDelay = \`\${Math.random() * 10}s\`;
        
        particleContainer.appendChild(particle);
    }


    // --- REVIEW CAROUSEL ---
    const reviews = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    let currentReview = 0;

    // Auto-advance logic for mobile/tablet where it acts as carousel
    if (window.innerWidth <= 1023 && dots.length > 0) {
        const carouselContainer = document.querySelector('.reviews-carousel');
        
        // Listen to scroll events to update active dot
        carouselContainer.addEventListener('scroll', () => {
            const scrollLeft = carouselContainer.scrollLeft;
            const cardWidth = reviews[0].offsetWidth;
            const index = Math.round(scrollLeft / cardWidth);
            
            if (index !== currentReview && index < dots.length) {
                dots[currentReview].classList.remove('active');
                currentReview = index;
                dots[currentReview].classList.add('active');
            }
        });

        // Click on dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const cardWidth = reviews[0].offsetWidth;
                carouselContainer.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                });
            });
        });

        // Auto advance every 5s
        setInterval(() => {
            let nextIndex = (currentReview + 1) % reviews.length;
            const cardWidth = reviews[0].offsetWidth;
            carouselContainer.scrollTo({
                left: nextIndex * cardWidth,
                behavior: 'smooth'
            });
        }, 5000);
    }
});
