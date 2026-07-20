// JavaScript for HTML Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Set initial active state
    
    // tsParticles is loaded instead of custom DOM particles
    
    // Create floating orbs
    function createOrbs() {
        const orbsContainer = document.querySelector('.floating-orbs');
        if (!orbsContainer) return;
        
        for (let i = 0; i < 3; i++) {
            const orb = document.createElement('div');
            orb.className = 'orb';
            orbsContainer.appendChild(orb);
        }
    }
    
    // Initialize background effects
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            fpsLimit: 60,
            interactivity: {
                events: {
                    onHover: { enable: true, mode: "grab" },
                    resize: true,
                },
                modes: {
                    grab: { distance: 140, links: { opacity: 0.5 } }
                }
            },
            particles: {
                color: { value: ["#9333ea", "#00ffff"] },
                links: { color: "#a855f7", distance: 150, enable: true, opacity: 0.2, width: 1 },
                move: { enable: true, speed: 1, direction: "none", random: false, straight: false, outModes: "out" },
                number: { density: { enable: true, area: 800 }, value: 40 },
                opacity: { value: 0.3 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
        });
    }
    createOrbs();
    
    // Contact form handling with Formspree integration
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;
            if(formStatus) formStatus.classList.add('hidden');
            
            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    if(formStatus) {
                        formStatus.textContent = 'Thanks for your message! I will get back to you soon.';
                        formStatus.className = 'text-sm mt-4 text-center text-pro-emerald block';
                    }
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    if(formStatus) {
                        if (Object.hasOwn(data, 'errors')) {
                            formStatus.textContent = data.errors.map(error => error.message).join(', ');
                        } else {
                            formStatus.textContent = 'Oops! There was a problem submitting your form';
                        }
                        formStatus.className = 'text-sm mt-4 text-center text-red-500 block';
                    }
                }
            } catch (error) {
                if(formStatus) {
                    formStatus.textContent = 'Oops! There was a problem submitting your form';
                    formStatus.className = 'text-sm mt-4 text-center text-red-500 block';
                }
            }
            
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all .reveal elements for animations
    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
    
    // Parallax effect for background elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.particle, .orb');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index % 3) * 0.2;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Typing animation for hero text
    function typeWriter(element, text, delay = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, delay);
            }
        }
        
        type();
    }
    
    // Initialize typing animation for subtitle
    const subtitle = document.querySelector('#hero h2');
    if (subtitle) {
        const originalText = subtitle.textContent;
        setTimeout(() => {
            typeWriter(subtitle, originalText, 50);
        }, 1000);
    }
    
    // Smooth cursor glow effect
    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, rgba(0, 255, 255, 0.05) 40%, transparent 70%);
        pointer-events: none;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        z-index: 9998;
        mix-blend-mode: screen;
        will-change: transform;
        display: none;
    `;
    document.body.appendChild(cursorGlow);
    
    // Only show on fine pointer devices (desktop)
    if (window.matchMedia("(pointer: fine)").matches) {
        cursorGlow.style.display = 'block';
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
        });
    }

    // Initialize Vanilla-Tilt for 3D card effects
    if (typeof VanillaTilt !== 'undefined') {
        const tiltElements = document.querySelectorAll(".skill-item, #projects .shadow-xl, #certificates .shadow-xl, #bugbounty .shadow-xl");
        VanillaTilt.init(tiltElements, {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.1,
            scale: 1.02
        });
        
        // Remove tailwind scale classes to prevent conflict
        tiltElements.forEach(el => {
            el.classList.remove('hover:scale-105');
        });
    }
    
    // Skills progress animation
    function animateSkillBars() {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    item.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }
    
    // Trigger skills animation when skills section is visible
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        skillsObserver.observe(skillsSection);
    }
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization for scroll events
const optimizedScroll = debounce(() => {
    // Any scroll-based animations can go here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScroll);




















// // JavaScript for HTML Portfolio

// document.addEventListener('DOMContentLoaded', function() {
//     // ... (Your existing code for mobile menu, smooth scrolling, etc.) ...

//     // Intersection Observer for scroll animations
//     const observerOptions = {
//         root: null, // Use the viewport as the root
//         rootMargin: '0px',
//         threshold: 0.2 // Trigger when 20% of the element is visible
//     };

//     const observer = new IntersectionObserver((entries, observer) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 // Add the 'fade-in' class to trigger the animation
//                 entry.target.classList.add('fade-in');

//                 // Stop observing after the animation is triggered once
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, observerOptions);

//     // Observe all sections for animations
//     document.querySelectorAll('section').forEach(section => {
//         // Initially hide the sections so the animation can be applied
//         section.style.opacity = '0'; 
//         observer.observe(section);
//     });

//     // ... (Your existing code for background effects, contact form, etc.) ...
// });