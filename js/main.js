// Navigation active state management
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.scroll-section');
    const scrollContainer = document.querySelector('.scroll-container');
    const header = document.querySelector('header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const prevProjectBtn = document.getElementById('prev-project');
    const nextProjectBtn = document.getElementById('next-project');
    const projectsContainer = document.getElementById('projects-container');

    // Header scroll effect
    let lastScroll = 0;
    scrollContainer.addEventListener('scroll', function() {
        const currentScroll = scrollContainer.scrollTop;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Active navigation link on scroll
    function updateActiveNav() {
        const scrollPosition = scrollContainer.scrollTop + 100;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    scrollContainer.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Eğer link farklı bir sayfaya gidiyorsa, normal navigasyona izin ver
            if (href && (href.includes('.html') || href.startsWith('http'))) {
                return; // Normal link davranışına izin ver
            }
            
            // Sadece aynı sayfa içindeki anchor linkler için smooth scroll
            e.preventDefault();
            const targetId = href.startsWith('#') ? href : `#${href}`;
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.querySelector('.mobile-menu');
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                mobileMenu.innerHTML = `
                    <nav>
                        <a href="index.html#hero">Ana Sayfa</a>
                        <a href="about.html">Hakkımda</a>
                        <a href="vision.html">Vizyon</a>
                        <a href="projects.html">Projeler</a>
                        <a href="contact.html">İletişim</a>
                    </nav>
                `;
                document.body.appendChild(mobileMenu);
                
                // Add click handlers to mobile menu links
                mobileMenu.querySelectorAll('a').forEach(link => {
                    link.addEventListener('click', function(e) {
                        const href = this.getAttribute('href');
                        // If it's a link to another page, allow normal navigation
                        if (href.includes('.html')) {
                            return; // Allow normal navigation
                        }
                        // Otherwise, handle smooth scroll
                        e.preventDefault();
                        const targetId = href;
                        const targetSection = document.querySelector(targetId);
                        
                        if (targetSection) {
                            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            mobileMenu.classList.remove('active');
                        }
                    });
                });
            }
            
            mobileMenu.classList.toggle('active');
            
            // Update icon
            const icon = this.querySelector('.material-symbols-outlined');
            if (mobileMenu.classList.contains('active')) {
                icon.textContent = 'close';
            } else {
                icon.textContent = 'menu';
            }
        });
    }

    // Project carousel navigation
    if (prevProjectBtn && nextProjectBtn && projectsContainer) {
        prevProjectBtn.addEventListener('click', function() {
            projectsContainer.scrollBy({
                left: -650,
                behavior: 'smooth'
            });
        });

        nextProjectBtn.addEventListener('click', function() {
            projectsContainer.scrollBy({
                left: 650,
                behavior: 'smooth'
            });
        });
    }

    // CV Download button
    const cvButtons = document.querySelectorAll('button');
    cvButtons.forEach(button => {
        if (button.textContent.includes('CV İndir')) {
            button.addEventListener('click', function() {
                // Add your CV download logic here
                console.log('CV indirme işlemi başlatıldı');
                // Example: window.open('/path/to/cv.pdf', '_blank');
            });
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for animations
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // Create animated stars for cosmos effect
    function createStars() {
        const starsContainer = document.getElementById('stars-container');
        if (!starsContainer) return;

        const numStars = 150;
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            const size = Math.random() * 2 + 0.5;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            
            star.style.position = 'absolute';
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.backgroundColor = '#ffffff';
            star.style.borderRadius = '50%';
            star.style.boxShadow = `0 0 ${size * 2}px rgba(255, 255, 255, 0.8)`;
            star.style.opacity = Math.random() * 0.8 + 0.2;
            star.style.animation = `twinkle ${duration}s ease-in-out infinite`;
            star.style.animationDelay = `${delay}s`;
            
            starsContainer.appendChild(star);
        }
    }

    // Add twinkle animation to CSS if not exists
    if (!document.getElementById('cosmos-styles')) {
        const style = document.createElement('style');
        style.id = 'cosmos-styles';
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.2; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }

    createStars();
});

