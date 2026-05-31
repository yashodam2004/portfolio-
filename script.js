// ============ WAIT FOR PAGE LOAD ============
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    // Hide loader with fade effect
    setTimeout(() => {
        loader.classList.add('hide');
    }, 1500);
});

// ============ DOM CONTENT LOADED ============
document.addEventListener('DOMContentLoaded', function() {

    // ============ TYPING EFFECT ============
    const typingText = document.querySelector('.typing-text');
    const words = ['Yashoda V', 'an AI/ML Enthusiast', 'a Problem Solver'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeEffect, 500);
            return;
        }

        setTimeout(typeEffect, isDeleting ? 50 : 80);
    }

    typeEffect();

    // ============ SCROLL PROGRESS BAR ============
    const progressBar = document.querySelector('.progress-bar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // ============ SMOOTH SCROLL FOR NAV LINKS ============
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
        });
    });

    // ============ HIGHLIGHT ACTIVE SECTION ON SCROLL ============
    window.addEventListener('scroll', () => {
        let current = '';
        
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ============ THEME TOGGLE ============
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Load theme from localStorage or use system preference
    if (localStorage.getItem('theme')) {
        document.body.classList.add(localStorage.getItem('theme'));
        updateThemeIcon();
    } else if (prefersDarkMode) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.add('light-theme');
        updateThemeIcon();
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light-theme');
        } else {
            localStorage.setItem('theme', 'dark-theme');
        }
        
        updateThemeIcon();
    });

    function updateThemeIcon() {
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('light-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // ============ REVEAL ANIMATIONS ON SCROLL ============
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation delay based on element index
                const delayIndex = Array.from(revealElements).indexOf(entry.target);
                entry.target.style.animationDelay = (delayIndex * 0.1) + 's';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // ============ HAMBURGER MENU ============
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (navMenu.style.display === 'flex') {
                if (index === 0) {
                    span.style.transform = 'rotate(45deg) translateY(20px)';
                } else if (index === 1) {
                    span.style.opacity = '0';
                } else {
                    span.style.transform = 'rotate(-45deg) translateY(-20px)';
                }
            } else {
                span.style.transform = 'none';
                span.style.opacity = '1';
            }
        });
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
            hamburger.querySelectorAll('span').forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });

    // ============ FORM SUBMISSION ============
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(contactForm);
            
            // Show success message
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = '✓ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #00ff00, #00ff88)';
            
            // Reset form
            contactForm.reset();
            
            // Restore button after 3 seconds
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // ============ SKILL CARD HOVER EFFECT ============
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            skillCards.forEach(otherCard => {
                if (otherCard !== this) {
                    otherCard.style.opacity = '0.5';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            skillCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
            });
        });
    });

    // ============ PARALLAX EFFECT ============
    const heroImage = document.querySelector('.hero-image');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const heroSection = document.querySelector('.hero');
        const heroOffset = heroSection.offsetTop;

        if (scrollPosition < heroOffset + window.innerHeight) {
            const parallaxValue = (scrollPosition - heroOffset) * 0.5;
            if (heroImage) {
                heroImage.style.transform = `translateY(${parallaxValue}px)`;
            }
        }
    });

    // ============ PROJECT CARD CLICK ============
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const overlay = this.querySelector('.project-overlay');
            if (overlay) {
                // You can add more functionality here
                console.log('Project clicked');
            }
        });
    });

    // ============ SCROLL TO TOP BUTTON ============
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #00f5ff, #9d00ff);
        border: none;
        border-radius: 50%;
        color: white;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 10px 30px rgba(157, 0, 255, 0.3);
    `;

    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollToTopBtn.addEventListener('mouseenter', () => {
        scrollToTopBtn.style.transform = 'scale(1.1)';
    });

    scrollToTopBtn.addEventListener('mouseleave', () => {
        scrollToTopBtn.style.transform = 'scale(1)';
    });

    // ============ GSAP ANIMATIONS (ENHANCED) ============
    // Stagger animation for grid items
    const animateGridItems = (selector) => {
        const items = document.querySelectorAll(selector);
        let delay = 0;
        
        items.forEach(item => {
            item.style.animationDelay = (delay * 0.1) + 's';
            delay++;
        });
    };

    animateGridItems('.skill-card');
    animateGridItems('.project-card');
    animateGridItems('.soft-skill-tag');

    // ============ FLOATING ANIMATION ENHANCEMENT ============
    const floatingCard = document.querySelector('.floating-card');
    
    if (floatingCard) {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            const rotateX = (mouseY - 0.5) * 10;
            const rotateY = (mouseX - 0.5) * 10;
            
            floatingCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        document.addEventListener('mouseleave', () => {
            floatingCard.style.transform = 'rotateX(0) rotateY(0)';
        });
    }

    // ============ TEXT ANIMATION FOR SECTIONS ============
    const observerOptions = {
        threshold: 0.20
    };

    const textObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'revealUp 0.8s ease forwards';
                textObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all section headings
    document.querySelectorAll('.section-title').forEach(title => {
        textObserver.observe(title);
    });

    // ============ MOBILE RESPONSIVE ADJUSTMENTS ============
    const handleResize = () => {
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
        }
    };

    window.addEventListener('resize', handleResize);

    // ============ SCROLL SMOOTHLY TO SECTIONS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============ PERFORMANCE OPTIMIZATION ============
    // Debounce scroll events
    let lastScrollTime = 0;
    const debounceScroll = (callback, delay = 100) => {
        return () => {
            const now = Date.now();
            if (now - lastScrollTime >= delay) {
                callback();
                lastScrollTime = now;
            }
        };
    };

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key.startsWith('Arrow')) {
            const sections = Array.from(document.querySelectorAll('section'));
            const currentSection = sections.find(section => 
                section.offsetTop <= window.scrollY + 100
            );
            const currentIndex = sections.indexOf(currentSection);

            if (e.key === 'ArrowDown' && currentIndex < sections.length - 1) {
                const nextSection = sections[currentIndex + 1];
                window.scrollTo({
                    top: nextSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            } else if (e.key === 'ArrowUp' && currentIndex > 0) {
                const prevSection = sections[currentIndex - 1];
                window.scrollTo({
                    top: prevSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });

    // ============ INTERSECTION OBSERVER FOR LAZY ANIMATIONS ============
    const lazyAnimateElements = document.querySelectorAll('[data-skill]');
    
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                lazyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    lazyAnimateElements.forEach(el => lazyObserver.observe(el));

});
