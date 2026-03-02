document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    
    // Preloader Animation
    if (document.querySelector('.preloader')) {
        const tl = gsap.timeline();
        
        tl.to('.preloader-logo', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        })
        .to('.preloader-tagline', {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out'
        }, '-=0.3')
        .to('.preloader', {
            opacity: 0,
            duration: 0.5,
            delay: 1.2,
            onComplete: () => {
                document.querySelector('.preloader').style.display = 'none';
            }
        });
    }
    
    // Hero animations (homepage)
    if (document.querySelector('.hero')) {
        gsap.from('.hero-tag', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.2,
            ease: 'power2.out'
        });
        
        gsap.from('.hero h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.4,
            ease: 'power2.out'
        });
        
        gsap.from('.hero p', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.6,
            ease: 'power2.out'
        });
        
        gsap.from('.hero-buttons', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.8,
            ease: 'power2.out'
        });
        
        gsap.from('.hero-stats', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 1,
            ease: 'power2.out'
        });
    }

    // Page header animations (other pages)
    if (document.querySelector('.page-header')) {
        gsap.from('.page-header .section-tag', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.2,
            ease: 'power2.out'
        });
        
        gsap.from('.page-header h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.4,
            ease: 'power2.out'
        });
    }

    // Section headers - ensure visible
    gsap.from('.section-header', {
        scrollTrigger: {
            trigger: '.section-header',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: 'power2.out'
    });

    // Feature cards - ensure visible
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });

    // Class cards - ensure visible
    gsap.utils.toArray('.class-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out'
        });
    });

    // Pricing cards - ensure visible
    gsap.utils.toArray('.pricing-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: i * 0.15,
            ease: 'power2.out'
        });
    });

    // Contact section - ensure visible
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-wrapper',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -40,
        duration: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-wrapper',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: 40,
        duration: 0.6,
        delay: 0.2,
        ease: 'power2.out'
    });

    // Story section - ensure visible
    gsap.from('.story-image', {
        scrollTrigger: {
            trigger: '.story-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -40,
        duration: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.story-content', {
        scrollTrigger: {
            trigger: '.story-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: 40,
        duration: 0.6,
        delay: 0.2,
        ease: 'power2.out'
    });

    // Footer - ensure visible
    gsap.from('.footer-brand', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.footer-links, .footer-hours', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power2.out'
    });

    // Hover animations for cards - CSS fallback instead of GSAP
    const cards = document.querySelectorAll('.feature-card, .class-card, .pricing-card');
    cards.forEach(card => {
        card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
});
