document.addEventListener('DOMContentLoaded', () => {
    const isMobile = () => window.innerWidth < 768;

    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Navbar glassmorphism on scroll
    const navbar = document.getElementById('navbar');
    const handleScrollNavbar = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScrollNavbar);
    handleScrollNavbar();

    // Typewriter effect
    const typewriterElement = document.getElementById('typewriter');
    const titles = ['Android Developer', 'Web Developer', 'GDG Team Member', 'Tech Enthusiast'];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const runTypewriter = () => {
        const currentTitle = titles[titleIndex];
        if (isDeleting) {
            typewriterElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 1500;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500;
        }
        setTimeout(runTypewriter, typingSpeed);
    };

    if (typewriterElement) {
        runTypewriter();
    }

    // 3D tilt effect for project card
    const projectCard = document.getElementById('project-card');
    if (projectCard) {
        projectCard.addEventListener('mousemove', (e) => {
            if (isMobile()) {
                projectCard.style.transform = '';
                return;
            }
            const cardRect = projectCard.getBoundingClientRect();
            const cardWidth = cardRect.width;
            const cardHeight = cardRect.height;
            const mouseX = e.clientX - cardRect.left;
            const mouseY = e.clientY - cardRect.top;

            const rotateX = ((cardHeight / 2 - mouseY) / (cardHeight / 2)) * 12;
            const rotateY = ((mouseX - cardWidth / 2) / (cardWidth / 2)) * 12;

            projectCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        projectCard.addEventListener('mouseleave', () => {
            projectCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            projectCard.style.transition = 'transform 0.5s ease';
        });
        
        projectCard.addEventListener('mouseenter', () => {
            projectCard.style.transition = 'transform 0.1s ease-out';
        });
    }

    // Mobile certificate flip
    const certCards = document.querySelectorAll('.cert-flip-card');
    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const innerCard = card.querySelector('.cert-card-inner');
            if (innerCard && isMobile()) {
                innerCard.classList.toggle('flipped');
            }
        });
    });

    // Active link highlight
    const sections = document.querySelectorAll('section');
    const highlightNavLinks = () => {
        let scrollPos = window.scrollY || document.documentElement.scrollTop;
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', highlightNavLinks);
    highlightNavLinks();

    // AJAX Form submission
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (contactForm && successModal && modalCloseBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name').value;
            const emailInput = document.getElementById('email').value;
            const messageInput = document.getElementById('message').value;

            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const submitBtnText = submitBtn.querySelector('span');
            const originalText = submitBtnText.textContent;
            submitBtnText.textContent = "Sending...";
            submitBtn.disabled = true;

            fetch("https://formsubmit.co/ajax/harshkaushal137@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput,
                    email: emailInput,
                    message: messageInput,
                    _subject: `New Portfolio Message from ${nameInput}`,
                    _captcha: "false"
                })
            })
            .then(response => {
                if (response.ok) {
                    successModal.classList.add('active');
                    contactForm.reset();
                } else {
                    alert("Oops! Something went wrong. Please mail me directly at harshkaushal137@gmail.com");
                }
            })
            .catch(error => {
                console.error(error);
                alert("Oops! Something went wrong. Please mail me directly at harshkaushal137@gmail.com");
            })
            .finally(() => {
                submitBtnText.textContent = originalText;
                submitBtn.disabled = false;
            });
        });

        modalCloseBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // Background particles setup
    if (typeof particlesJS !== 'undefined') {
        const particlesDensity = isMobile() ? 35 : 85;
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": particlesDensity,
                    "density": { "enable": true, "value_area": 800 }
                },
                "color": { "value": ["#8a2be2", "#d465f6", "#ffffff"] },
                "shape": { "type": "circle" },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": { "enable": true, "speed": 0.5, "opacity_min": 0.1, "sync": false }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": { "enable": true, "speed": 2, "size_min": 0.8, "sync": false }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 140,
                    "color": "#8a2be2",
                    "opacity": 0.18,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1.5,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": { "enable": false, "rotateX": 600, "rotateY": 1200 }
                }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": { "enable": true, "mode": "repulse" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "repulse": { "distance": 100, "duration": 0.4 },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }

    // Scroll trigger animations (GSAP)
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const tlHero = gsap.timeline();
        tlHero.from('.profile-wrapper', {
            duration: 1.2,
            scale: 0.5,
            opacity: 0,
            ease: 'back.out(1.7)'
        });
        tlHero.from('.hero-name', {
            duration: 0.8,
            y: 40,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.6');
        tlHero.from('.hero-title-container', {
            duration: 0.6,
            y: 20,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.4');
        tlHero.from('.hero-subtitle', {
            duration: 0.6,
            y: 20,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.4');
        tlHero.from('.hero-cta .btn', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            stagger: 0.15,
            ease: 'back.out(1.5)'
        }, '-=0.3');
        tlHero.from('.navbar', {
            duration: 1,
            y: -80,
            opacity: 0,
            ease: 'power3.out'
        }, '0');

        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(section => {
            gsap.to(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleClass: 'active-reveal',
                    once: true
                }
            });
        });

        gsap.from('.timeline-item.left-item', {
            scrollTrigger: {
                trigger: '.timeline-container',
                start: 'top 70%',
            },
            duration: 1,
            x: -80,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from('.timeline-item.right-item', {
            scrollTrigger: {
                trigger: '.timeline-item.right-item',
                start: 'top 80%',
            },
            duration: 1,
            x: 80,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from('.project-card-3d', {
            scrollTrigger: {
                trigger: '.project-showcase',
                start: 'top 80%',
            },
            duration: 1.2,
            y: 60,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from('.cert-flip-card', {
            scrollTrigger: {
                trigger: '.certificates-grid',
                start: 'top 80%',
            },
            duration: 1,
            y: 50,
            opacity: 0,
            stagger: 0.15,
            ease: 'power3.out'
        });
    } else {
        const revealOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active-reveal');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);
        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    }

    // Skills bar fill and counter animation
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fills = entry.target.querySelectorAll('.skill-bar-fill');
                    fills.forEach(fill => {
                        const percent = fill.getAttribute('data-percent');
                        fill.style.width = percent + '%';
                    });

                    const percentages = entry.target.querySelectorAll('.skill-percentage');
                    percentages.forEach(text => {
                        const target = parseInt(text.getAttribute('data-target'));
                        let current = 0;
                        const duration = 1200;
                        const interval = Math.floor(duration / target);
                        const counter = setInterval(() => {
                            current++;
                            text.textContent = current + '%';
                            if (current >= target) {
                                text.textContent = target + '%';
                                clearInterval(counter);
                            }
                        }, interval);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsContainer);
    }

    // Welcome Audio greeting (male voice / lower pitch)
    const voiceBtn = document.getElementById('voice-intro-btn');
    let voiceHasPlayed = false;

    const playVoiceGreeting = (force = false) => {
        if (voiceHasPlayed && !force) return;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const greetingText = "Hello, I am Harsh Kaushal, a frontend developer. Welcome to my portfolio!";
            const utterance = new SpeechSynthesisUtterance(greetingText);
            
            const voices = window.speechSynthesis.getVoices();
            const maleVoice = voices.find(voice => 
                voice.lang.startsWith('en-') && 
                (voice.name.toLowerCase().includes('male') || 
                 voice.name.toLowerCase().includes('david') || 
                 voice.name.toLowerCase().includes('mark') || 
                 voice.name.toLowerCase().includes('george') || 
                 voice.name.toLowerCase().includes('guy') || 
                 voice.name.toLowerCase().includes('microsoft'))
            ) || voices.find(voice => voice.lang.startsWith('en-'));
            
            if (maleVoice) utterance.voice = maleVoice;
            utterance.rate = 0.95;
            utterance.pitch = 0.85; // deep voice tuning
            
            utterance.onstart = () => {
                voiceHasPlayed = true;
                if (voiceBtn) {
                    voiceBtn.classList.add('playing');
                    voiceBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                }
            };
            utterance.onend = () => {
                if (voiceBtn) {
                    voiceBtn.classList.remove('playing');
                    voiceBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                }
            };
            utterance.onerror = () => {
                if (voiceBtn) {
                    voiceBtn.classList.remove('playing');
                    voiceBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                }
            };
            window.speechSynthesis.speak(utterance);
        }
    };

    const autoPlayVoice = () => {
        if (voiceHasPlayed) {
            cleanupAutoplayListeners();
            return;
        }
        playVoiceGreeting();
        if (voiceHasPlayed) {
            sessionStorage.setItem('voiceIntroPlayed', 'true');
            cleanupAutoplayListeners();
        }
    };

    const cleanupAutoplayListeners = () => {
        document.removeEventListener('click', autoPlayVoice);
        document.removeEventListener('keydown', autoPlayVoice);
        document.removeEventListener('touchstart', autoPlayVoice);
        document.removeEventListener('mousemove', autoPlayVoice);
        document.removeEventListener('scroll', autoPlayVoice);
    };

    const registerAutoplay = () => {
        setTimeout(() => {
            playVoiceGreeting();
        }, 500);
        document.addEventListener('click', autoPlayVoice);
        document.addEventListener('keydown', autoPlayVoice);
        document.addEventListener('touchstart', autoPlayVoice);
        document.addEventListener('mousemove', autoPlayVoice);
        document.addEventListener('scroll', autoPlayVoice);
    };

    if ('speechSynthesis' in window) {
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = registerAutoplay;
        } else {
            registerAutoplay();
        }
    }

    if (voiceBtn) {
        voiceBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            playVoiceGreeting(true);
        });
    }
});
