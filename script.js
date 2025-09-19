// Digital Learning Platform - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initializeNavigation();
    initializeDropdowns();
    initializeCharts();
    initializeProgressBars();
    initializeAnimations();
    initializeAccessibility();
    initializeLanguageSwitcher();
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('section[id]');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update active nav link
                    navLinks.forEach(nav => nav.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Dropdown functionality
function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (toggle && menu) {
            // Toggle dropdown on click
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Close other dropdowns
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        otherDropdown.querySelector('.dropdown-menu').classList.remove('show');
                    }
                });
                
                // Toggle current dropdown
                menu.classList.toggle('show');
            });
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.querySelector('.dropdown-menu').classList.remove('show');
            });
        }
    });
    
    // Close dropdowns on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            dropdowns.forEach(dropdown => {
                dropdown.querySelector('.dropdown-menu').classList.remove('show');
            });
        }
    });
}

// Chart initialization (for teacher dashboard)
function initializeCharts() {
    // This function is called from the teacher dashboard page
    // Charts are initialized using Chart.js in the HTML file
    console.log('Charts initialized');
}

// Progress bar animations
function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const animateProgressBar = (progressBar) => {
        const width = progressBar.style.width;
        progressBar.style.width = '0%';
        
        setTimeout(() => {
            progressBar.style.width = width;
        }, 100);
    };
    
    // Animate progress bars when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                animateProgressBar(progressBar);
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Animation effects
function initializeAnimations() {
    // Fade in animation for cards
    const animatedElements = document.querySelectorAll('.about-card, .feature-card, .story-card, .subject-card, .achievement-badge');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeInObserver.observe(element);
    });
    
    // Counter animation for statistics
    const counters = document.querySelectorAll('.stat-content h3');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Accessibility features
function initializeAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--navy-blue);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main landmark
    const main = document.querySelector('main') || document.querySelector('.dashboard-main');
    if (main && !main.id) {
        main.id = 'main';
    }
    
    // Keyboard navigation for cards
    const interactiveCards = document.querySelectorAll('.subject-card, .action-card, .achievement-badge');
    interactiveCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a');
                if (link) {
                    link.click();
                }
            }
        });
    });
    
    // Announce live regions for dynamic content
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.style.cssText = `
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    `;
    document.body.appendChild(liveRegion);
    
    // Store reference for announcements
    window.announceToScreenReader = function(message) {
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    };
}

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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimization
const optimizedScrollHandler = throttle(function() {
    // Handle scroll events efficiently
    const scrollTop = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// Add scrolled class styles
const style = document.createElement('style');
style.textContent = `
    .header.scrolled {
        background: rgba(30, 58, 138, 0.95);
        backdrop-filter: blur(10px);
    }
    
    .dropdown-menu.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error reports to analytics service
});

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Language Switcher functionality
function initializeLanguageSwitcher() {
    const languageDropdown = document.querySelector('.dropdown-menu');
    const languageLinks = document.querySelectorAll('.dropdown-menu a');
    
    // Language content data
    const languageContent = {
        en: {
            // Navigation
            'nav-home': 'Home',
            'nav-about': 'About',
            'nav-features': 'Features',
            'nav-resources': 'Resources',
            'nav-contact': 'Contact',
            
            // Hero Section
            'hero-title': 'Empowering Rural Students with Digital Learning in Nabha',
            'hero-subtitle': 'Bridging the digital divide through accessible, offline-first education technology',
            'hero-get-started': 'Get Started',
            'hero-learn-more': 'Learn More',
            
            // About Section
            'about-title': 'About the Project',
            'about-subtitle': 'Transforming education in rural areas through innovative digital solutions',
            'about-rural-title': 'Rural Focus',
            'about-rural-desc': 'Specifically designed for rural schools in Nabha district, addressing unique challenges of remote education.',
            'about-community-title': 'Community Driven',
            'about-community-desc': 'Built with input from local teachers, students, and community leaders to ensure relevance and usability.',
            'about-impact-title': 'Measurable Impact',
            'about-impact-desc': 'Track progress and learning outcomes with comprehensive analytics and reporting tools.',
            
            // Features Section
            'features-title': 'Key Features',
            'features-subtitle': 'Designed for accessibility and effectiveness in rural settings',
            'feature-offline-title': 'Works Offline',
            'feature-offline-desc': 'Access lessons and content without internet connection, perfect for areas with limited connectivity.',
            'feature-language-title': 'Local Language Lessons',
            'feature-language-desc': 'Content available in English, Hindi, and Punjabi to ensure comprehension and cultural relevance.',
            'feature-digital-title': 'Digital Literacy for All',
            'feature-digital-desc': 'Comprehensive digital skills training for both students and teachers to bridge the technology gap.',
            'feature-teacher-title': 'Teacher Dashboard',
            'feature-teacher-desc': 'Advanced analytics and tools for teachers to monitor student progress and customize learning paths.',
            
            // Success Stories
            'stories-title': 'Success Stories',
            'stories-subtitle': 'Real impact from our rural education initiative',
            'story-priya-name': 'Priya Sharma',
            'story-priya-role': 'Student, Class 8',
            'story-priya-text': '"The offline lessons helped me continue studying even when our village had no internet. I can now access quality education anytime!"',
            'story-rajesh-name': 'Rajesh Kumar',
            'story-rajesh-role': 'Teacher, Nabha Primary School',
            'story-rajesh-text': '"The teacher dashboard helps me track each student\'s progress. I can now provide personalized attention to every child."',
            'story-aman-name': 'Aman Singh',
            'story-aman-role': 'Student, Class 10',
            'story-aman-text': '"Learning in Punjabi made everything so much easier to understand. I feel more confident in my studies now."',
            
            // Announcements
            'announcements-title': 'Announcements',
            'announcements-subtitle': 'Latest updates and important information',
            'announcement-1-title': 'New Offline Content Available',
            'announcement-1-desc': 'Mathematics and Science modules for classes 6-10 are now available for offline download.',
            'announcement-2-title': 'Teacher Training Workshop',
            'announcement-2-desc': 'Digital literacy workshop for teachers scheduled for December 20th at Nabha District Office.',
            'announcement-3-title': 'Punjabi Language Support',
            'announcement-3-desc': 'All primary level content is now available in Punjabi language for better comprehension.',
            
            // Footer
            'footer-about': 'About Us',
            'footer-resources': 'Resources',
            'footer-government': 'Government',
            'footer-contact': 'Contact',
            'footer-copyright': '© 2024 Digital Learning Platform for Rural School Students in Nabha. Government of India Initiative.'
        },
        
        hi: {
            // Navigation
            'nav-home': 'होम',
            'nav-about': 'हमारे बारे में',
            'nav-features': 'विशेषताएं',
            'nav-resources': 'संसाधन',
            'nav-contact': 'संपर्क',
            
            // Hero Section
            'hero-title': 'नाभा में ग्रामीण छात्रों को डिजिटल शिक्षा से सशक्त बनाना',
            'hero-subtitle': 'सुलभ, ऑफलाइन-प्रथम शिक्षा प्रौद्योगिकी के माध्यम से डिजिटल विभाजन को पाटना',
            'hero-get-started': 'शुरू करें',
            'hero-learn-more': 'और जानें',
            
            // About Section
            'about-title': 'परियोजना के बारे में',
            'about-subtitle': 'नवाचारी डिजिटल समाधानों के माध्यम से ग्रामीण क्षेत्रों में शिक्षा को बदलना',
            'about-rural-title': 'ग्रामीण फोकस',
            'about-rural-desc': 'नाभा जिले के ग्रामीण स्कूलों के लिए विशेष रूप से डिज़ाइन किया गया, दूरस्थ शिक्षा की अनूठी चुनौतियों को संबोधित करता है।',
            'about-community-title': 'समुदाय-संचालित',
            'about-community-desc': 'प्रासंगिकता और उपयोगिता सुनिश्चित करने के लिए स्थानीय शिक्षकों, छात्रों और समुदाय के नेताओं के इनपुट के साथ निर्मित।',
            'about-impact-title': 'मापनीय प्रभाव',
            'about-impact-desc': 'व्यापक विश्लेषण और रिपोर्टिंग उपकरणों के साथ प्रगति और सीखने के परिणामों को ट्रैक करें।',
            
            // Features Section
            'features-title': 'मुख्य विशेषताएं',
            'features-subtitle': 'ग्रामीण सेटिंग्स में पहुंच और प्रभावशीलता के लिए डिज़ाइन किया गया',
            'feature-offline-title': 'ऑफलाइन काम करता है',
            'feature-offline-desc': 'इंटरनेट कनेक्शन के बिना पाठ और सामग्री तक पहुंचें, सीमित कनेक्टिविटी वाले क्षेत्रों के लिए आदर्श।',
            'feature-language-title': 'स्थानीय भाषा पाठ',
            'feature-language-desc': 'समझ और सांस्कृतिक प्रासंगिकता सुनिश्चित करने के लिए अंग्रेजी, हिंदी और पंजाबी में सामग्री उपलब्ध है।',
            'feature-digital-title': 'सभी के लिए डिजिटल साक्षरता',
            'feature-digital-desc': 'प्रौद्योगिकी अंतर को पाटने के लिए छात्रों और शिक्षकों दोनों के लिए व्यापक डिजिटल कौशल प्रशिक्षण।',
            'feature-teacher-title': 'शिक्षक डैशबोर्ड',
            'feature-teacher-desc': 'शिक्षकों के लिए छात्र प्रगति की निगरानी और सीखने के रास्तों को अनुकूलित करने के लिए उन्नत विश्लेषण और उपकरण।',
            
            // Success Stories
            'stories-title': 'सफलता की कहानियां',
            'stories-subtitle': 'हमारी ग्रामीण शिक्षा पहल से वास्तविक प्रभाव',
            'story-priya-name': 'प्रिया शर्मा',
            'story-priya-role': 'छात्रा, कक्षा 8',
            'story-priya-text': '"ऑफलाइन पाठों ने मुझे तब भी पढ़ाई जारी रखने में मदद की जब हमारे गाँव में इंटरनेट नहीं था। अब मैं कभी भी गुणवत्तापूर्ण शिक्षा तक पहुंच सकती हूं!"',
            'story-rajesh-name': 'राजेश कुमार',
            'story-rajesh-role': 'शिक्षक, नाभा प्राथमिक स्कूल',
            'story-rajesh-text': '"शिक्षक डैशबोर्ड मुझे हर छात्र की प्रगति को ट्रैक करने में मदद करता है। अब मैं हर बच्चे को व्यक्तिगत ध्यान दे सकता हूं।"',
            'story-aman-name': 'अमन सिंह',
            'story-aman-role': 'छात्र, कक्षा 10',
            'story-aman-text': '"पंजाबी में सीखना सब कुछ इतना आसान बना दिया। अब मैं अपनी पढ़ाई में अधिक आत्मविश्वास महसूस करता हूं।"',
            
            // Announcements
            'announcements-title': 'घोषणाएं',
            'announcements-subtitle': 'नवीनतम अपडेट और महत्वपूर्ण जानकारी',
            'announcement-1-title': 'नई ऑफलाइन सामग्री उपलब्ध',
            'announcement-1-desc': 'कक्षा 6-10 के लिए गणित और विज्ञान मॉड्यूल अब ऑफलाइन डाउनलोड के लिए उपलब्ध हैं।',
            'announcement-2-title': 'शिक्षक प्रशिक्षण कार्यशाला',
            'announcement-2-desc': 'शिक्षकों के लिए डिजिटल साक्षरता कार्यशाला 20 दिसंबर को नाभा जिला कार्यालय में निर्धारित है।',
            'announcement-3-title': 'पंजाबी भाषा समर्थन',
            'announcement-3-desc': 'बेहतर समझ के लिए सभी प्राथमिक स्तर की सामग्री अब पंजाबी भाषा में उपलब्ध है।',
            
            // Footer
            'footer-about': 'हमारे बारे में',
            'footer-resources': 'संसाधन',
            'footer-government': 'सरकार',
            'footer-contact': 'संपर्क',
            'footer-copyright': '© 2024 नाभा में ग्रामीण स्कूली छात्रों के लिए डिजिटल लर्निंग प्लेटफॉर्म। भारत सरकार की पहल।'
        },
        
        pa: {
            // Navigation
            'nav-home': 'ਘਰ',
            'nav-about': 'ਸਾਡੇ ਬਾਰੇ',
            'nav-features': 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
            'nav-resources': 'ਸਰੋਤ',
            'nav-contact': 'ਸੰਪਰਕ',
            
            // Hero Section
            'hero-title': 'ਨਾਭਾ ਵਿੱਚ ਪੇਂਡੂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਡਿਜੀਟਲ ਸਿੱਖਿਆ ਨਾਲ ਸਸ਼ਕਤ ਬਣਾਉਣਾ',
            'hero-subtitle': 'ਸੁਲਭ, ਆਫਲਾਈਨ-ਪਹਿਲੀ ਸਿੱਖਿਆ ਤਕਨਾਲੋਜੀ ਦੁਆਰਾ ਡਿਜੀਟਲ ਵੰਡ ਨੂੰ ਪਾਟਣਾ',
            'hero-get-started': 'ਸ਼ੁਰੂ ਕਰੋ',
            'hero-learn-more': 'ਹੋਰ ਜਾਣੋ',
            
            // About Section
            'about-title': 'ਪ੍ਰੋਜੈਕਟ ਬਾਰੇ',
            'about-subtitle': 'ਨਵੀਨਤਾਕਾਰੀ ਡਿਜੀਟਲ ਹੱਲਾਂ ਦੁਆਰਾ ਪੇਂਡੂ ਖੇਤਰਾਂ ਵਿੱਚ ਸਿੱਖਿਆ ਨੂੰ ਬਦਲਣਾ',
            'about-rural-title': 'ਪੇਂਡੂ ਫੋਕਸ',
            'about-rural-desc': 'ਨਾਭਾ ਜ਼ਿਲ੍ਹੇ ਦੇ ਪੇਂਡੂ ਸਕੂਲਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਤੌਰ \'ਤੇ ਡਿਜ਼ਾਈਨ ਕੀਤਾ ਗਿਆ, ਦੂਰ-ਦੁਰਾਡੇ ਸਿੱਖਿਆ ਦੀਆਂ ਵਿਲੱਖਣ ਚੁਣੌਤੀਆਂ ਨੂੰ ਸੰਬੋਧਿਤ ਕਰਦਾ ਹੈ।',
            'about-community-title': 'ਕਮਿਊਨਿਟੀ-ਚਲਾਇਆ',
            'about-community-desc': 'ਪ੍ਰਸੰਗਿਕਤਾ ਅਤੇ ਉਪਯੋਗਤਾ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਸਥਾਨਕ ਅਧਿਆਪਕਾਂ, ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਕਮਿਊਨਿਟੀ ਨੇਤਾਵਾਂ ਦੇ ਇਨਪੁੱਟ ਨਾਲ ਬਣਾਇਆ ਗਿਆ।',
            'about-impact-title': 'ਮਾਪਣਯੋਗ ਪ੍ਰਭਾਵ',
            'about-impact-desc': 'ਵਿਆਪਕ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਰਿਪੋਰਟਿੰਗ ਟੂਲਾਂ ਨਾਲ ਤਰੱਕੀ ਅਤੇ ਸਿੱਖਣ ਦੇ ਨਤੀਜਿਆਂ ਨੂੰ ਟ੍ਰੈਕ ਕਰੋ।',
            
            // Features Section
            'features-title': 'ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
            'features-subtitle': 'ਪੇਂਡੂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਪਹੁੰਚ ਅਤੇ ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ ਲਈ ਡਿਜ਼ਾਈਨ ਕੀਤਾ ਗਿਆ',
            'feature-offline-title': 'ਆਫਲਾਈਨ ਕੰਮ ਕਰਦਾ ਹੈ',
            'feature-offline-desc': 'ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਪਾਠ ਅਤੇ ਸਮਗਰੀ ਤੱਕ ਪਹੁੰਚ, ਸੀਮਿਤ ਕਨੈਕਟੀਵਿਟੀ ਵਾਲੇ ਖੇਤਰਾਂ ਲਈ ਸੰਪੂਰਨ।',
            'feature-language-title': 'ਸਥਾਨਕ ਭਾਸ਼ਾ ਪਾਠ',
            'feature-language-desc': 'ਸਮਝ ਅਤੇ ਸੱਭਿਆਚਾਰਕ ਸੰਬੰਧਿਤਤਾ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਅਤੇ ਪੰਜਾਬੀ ਵਿੱਚ ਸਮਗਰੀ ਉਪਲਬਧ ਹੈ।',
            'feature-digital-title': 'ਸਭ ਲਈ ਡਿਜੀਟਲ ਸਾਖਰਤਾ',
            'feature-digital-desc': 'ਤਕਨਾਲੋਜੀ ਦੇ ਫਰਕ ਨੂੰ ਪਾਟਣ ਲਈ ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਅਧਿਆਪਕਾਂ ਦੋਵਾਂ ਲਈ ਵਿਆਪਕ ਡਿਜੀਟਲ ਹੁਨਰ ਸਿਖਲਾਈ।',
            'feature-teacher-title': 'ਅਧਿਆਪਕ ਡੈਸ਼ਬੋਰਡ',
            'feature-teacher-desc': 'ਅਧਿਆਪਕਾਂ ਲਈ ਵਿਦਿਆਰਥੀ ਤਰੱਕੀ ਦੀ ਨਿਗਰਾਨੀ ਅਤੇ ਸਿੱਖਣ ਦੇ ਰਸਤੇ ਨੂੰ ਅਨੁਕੂਲ ਬਣਾਉਣ ਲਈ ਉੱਨਤ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਟੂਲ।',
            
            // Success Stories
            'stories-title': 'ਸਫਲਤਾ ਦੀਆਂ ਕਹਾਣੀਆਂ',
            'stories-subtitle': 'ਸਾਡੀ ਪੇਂਡੂ ਸਿੱਖਿਆ ਪਹਿਲ ਤੋਂ ਅਸਲ ਪ੍ਰਭਾਵ',
            'story-priya-name': 'ਪ੍ਰਿਯਾ ਸ਼ਰਮਾ',
            'story-priya-role': 'ਵਿਦਿਆਰਥੀ, ਕਲਾਸ 8',
            'story-priya-text': '"ਆਫਲਾਈਨ ਪਾਠਾਂ ਨੇ ਮੈਨੂੰ ਉਦੋਂ ਵੀ ਪੜ੍ਹਾਈ ਜਾਰੀ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ ਜਦੋਂ ਸਾਡੇ ਪਿੰਡ ਵਿੱਚ ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਸੀ। ਹੁਣ ਮੈਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਗੁਣਵੱਤਾਪੂਰਨ ਸਿੱਖਿਆ ਤੱਕ ਪਹੁੰਚ ਸਕਦੀ ਹਾਂ!"',
            'story-rajesh-name': 'ਰਾਜੇਸ਼ ਕੁਮਾਰ',
            'story-rajesh-role': 'ਅਧਿਆਪਕ, ਨਾਭਾ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲ',
            'story-rajesh-text': '"ਅਧਿਆਪਕ ਡੈਸ਼ਬੋਰਡ ਮੈਨੂੰ ਹਰ ਵਿਦਿਆਰਥੀ ਦੀ ਤਰੱਕੀ ਨੂੰ ਟ੍ਰੈਕ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਹੁਣ ਮੈਂ ਹਰ ਬੱਚੇ ਨੂੰ ਨਿੱਜੀ ਧਿਆਨ ਦੇ ਸਕਦਾ ਹਾਂ।"',
            'story-aman-name': 'ਅਮਨ ਸਿੰਘ',
            'story-aman-role': 'ਵਿਦਿਆਰਥੀ, ਕਲਾਸ 10',
            'story-aman-text': '"ਪੰਜਾਬੀ ਵਿੱਚ ਸਿੱਖਣਾ ਸਭ ਕੁਝ ਇੰਨਾ ਆਸਾਨ ਬਣਾ ਦਿੱਤਾ। ਹੁਣ ਮੈਂ ਆਪਣੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਵਧੇਰੇ ਆਤਮਵਿਸ਼ਵਾਸ ਮਹਿਸੂਸ ਕਰਦਾ ਹਾਂ।"',
            
            // Announcements
            'announcements-title': 'ਘੋਸ਼ਣਾਵਾਂ',
            'announcements-subtitle': 'ਤਾਜ਼ੇ ਅਪਡੇਟ ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਜਾਣਕਾਰੀ',
            'announcement-1-title': 'ਨਵੀਂ ਆਫਲਾਈਨ ਸਮਗਰੀ ਉਪਲਬਧ',
            'announcement-1-desc': 'ਕਲਾਸ 6-10 ਲਈ ਗਣਿਤ ਅਤੇ ਵਿਗਿਆਨ ਮੋਡੀਊਲ ਹੁਣ ਆਫਲਾਈਨ ਡਾਉਨਲੋਡ ਲਈ ਉਪਲਬਧ ਹਨ।',
            'announcement-2-title': 'ਅਧਿਆਪਕ ਸਿਖਲਾਈ ਵਰਕਸ਼ਾਪ',
            'announcement-2-desc': 'ਅਧਿਆਪਕਾਂ ਲਈ ਡਿਜੀਟਲ ਸਾਖਰਤਾ ਵਰਕਸ਼ਾਪ 20 ਦਸੰਬਰ ਨੂੰ ਨਾਭਾ ਜ਼ਿਲ੍ਹਾ ਦਫਤਰ ਵਿੱਚ ਨਿਰਧਾਰਤ ਹੈ।',
            'announcement-3-title': 'ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਸਹਾਇਤਾ',
            'announcement-3-desc': 'ਬਿਹਤਰ ਸਮਝ ਲਈ ਸਾਰੀ ਪ੍ਰਾਇਮਰੀ ਪੱਧਰ ਦੀ ਸਮਗਰੀ ਹੁਣ ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਵਿੱਚ ਉਪਲਬਧ ਹੈ।',
            
            // Footer
            'footer-about': 'ਸਾਡੇ ਬਾਰੇ',
            'footer-resources': 'ਸਰੋਤ',
            'footer-government': 'ਸਰਕਾਰ',
            'footer-contact': 'ਸੰਪਰਕ',
            'footer-copyright': '© 2024 ਨਾਭਾ ਵਿੱਚ ਪੇਂਡੂ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਡਿਜੀਟਲ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ। ਭਾਰਤ ਸਰਕਾਰ ਦੀ ਪਹਿਲ।'
        }
    };
    
    // Current language (default to English)
    let currentLanguage = localStorage.getItem('selectedLanguage') || 'en';
    
    // Apply language on page load
    applyLanguage(currentLanguage);
    
    // Add click handlers to language links
    languageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const selectedLang = this.textContent.trim();
            let langCode = 'en';
            
            // Determine language code based on text content
            if (selectedLang === 'हिंदी') {
                langCode = 'hi';
            } else if (selectedLang === 'ਪੰਜਾਬੀ') {
                langCode = 'pa';
            }
            
            // Update current language
            currentLanguage = langCode;
            localStorage.setItem('selectedLanguage', langCode);
            
            // Apply language
            applyLanguage(langCode);
            
            // Close dropdown
            const dropdown = document.querySelector('.dropdown');
            dropdown.querySelector('.dropdown-menu').classList.remove('show');
            
            // Announce language change
            if (window.announceToScreenReader) {
                window.announceToScreenReader(`Language changed to ${selectedLang}`);
            }
        });
    });
    
    function applyLanguage(langCode) {
        const content = languageContent[langCode];
        if (!content) return;
        
        // Update navigation
        updateElementText('[data-translate="nav-home"]', content['nav-home']);
        updateElementText('[data-translate="nav-about"]', content['nav-about']);
        updateElementText('[data-translate="nav-features"]', content['nav-features']);
        updateElementText('[data-translate="nav-resources"]', content['nav-resources']);
        updateElementText('[data-translate="nav-contact"]', content['nav-contact']);
        
        // Update hero section
        updateElementText('[data-translate="hero-title"]', content['hero-title']);
        updateElementText('[data-translate="hero-subtitle"]', content['hero-subtitle']);
        updateElementText('[data-translate="hero-get-started"]', content['hero-get-started']);
        updateElementText('[data-translate="hero-learn-more"]', content['hero-learn-more']);
        
        // Update about section
        updateElementText('[data-translate="about-title"]', content['about-title']);
        updateElementText('[data-translate="about-subtitle"]', content['about-subtitle']);
        updateElementText('[data-translate="about-rural-title"]', content['about-rural-title']);
        updateElementText('[data-translate="about-rural-desc"]', content['about-rural-desc']);
        updateElementText('[data-translate="about-community-title"]', content['about-community-title']);
        updateElementText('[data-translate="about-community-desc"]', content['about-community-desc']);
        updateElementText('[data-translate="about-impact-title"]', content['about-impact-title']);
        updateElementText('[data-translate="about-impact-desc"]', content['about-impact-desc']);
        
        // Update features section
        updateElementText('[data-translate="features-title"]', content['features-title']);
        updateElementText('[data-translate="features-subtitle"]', content['features-subtitle']);
        updateElementText('[data-translate="feature-offline-title"]', content['feature-offline-title']);
        updateElementText('[data-translate="feature-offline-desc"]', content['feature-offline-desc']);
        updateElementText('[data-translate="feature-language-title"]', content['feature-language-title']);
        updateElementText('[data-translate="feature-language-desc"]', content['feature-language-desc']);
        updateElementText('[data-translate="feature-digital-title"]', content['feature-digital-title']);
        updateElementText('[data-translate="feature-digital-desc"]', content['feature-digital-desc']);
        updateElementText('[data-translate="feature-teacher-title"]', content['feature-teacher-title']);
        updateElementText('[data-translate="feature-teacher-desc"]', content['feature-teacher-desc']);
        
        // Update success stories
        updateElementText('[data-translate="stories-title"]', content['stories-title']);
        updateElementText('[data-translate="stories-subtitle"]', content['stories-subtitle']);
        updateElementText('[data-translate="story-priya-name"]', content['story-priya-name']);
        updateElementText('[data-translate="story-priya-role"]', content['story-priya-role']);
        updateElementText('[data-translate="story-priya-text"]', content['story-priya-text']);
        updateElementText('[data-translate="story-rajesh-name"]', content['story-rajesh-name']);
        updateElementText('[data-translate="story-rajesh-role"]', content['story-rajesh-role']);
        updateElementText('[data-translate="story-rajesh-text"]', content['story-rajesh-text']);
        updateElementText('[data-translate="story-aman-name"]', content['story-aman-name']);
        updateElementText('[data-translate="story-aman-role"]', content['story-aman-role']);
        updateElementText('[data-translate="story-aman-text"]', content['story-aman-text']);
        
        // Update announcements
        updateElementText('[data-translate="announcements-title"]', content['announcements-title']);
        updateElementText('[data-translate="announcements-subtitle"]', content['announcements-subtitle']);
        updateElementText('[data-translate="announcement-1-title"]', content['announcement-1-title']);
        updateElementText('[data-translate="announcement-1-desc"]', content['announcement-1-desc']);
        updateElementText('[data-translate="announcement-2-title"]', content['announcement-2-title']);
        updateElementText('[data-translate="announcement-2-desc"]', content['announcement-2-desc']);
        updateElementText('[data-translate="announcement-3-title"]', content['announcement-3-title']);
        updateElementText('[data-translate="announcement-3-desc"]', content['announcement-3-desc']);
        
        // Update footer
        updateElementText('[data-translate="footer-about"]', content['footer-about']);
        updateElementText('[data-translate="footer-resources"]', content['footer-resources']);
        updateElementText('[data-translate="footer-government"]', content['footer-government']);
        updateElementText('[data-translate="footer-contact"]', content['footer-contact']);
        updateElementText('[data-translate="footer-copyright"]', content['footer-copyright']);
        
        // Update document language attribute
        document.documentElement.lang = langCode;
        
        // Update page title based on language
        if (langCode === 'hi') {
            document.title = 'नाभा में ग्रामीण स्कूली छात्रों के लिए डिजिटल लर्निंग प्लेटफॉर्म';
        } else if (langCode === 'pa') {
            document.title = 'ਨਾਭਾ ਵਿੱਚ ਪੇਂਡੂ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਡਿਜੀਟਲ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ';
        } else {
            document.title = 'Digital Learning Platform for Rural School Students in Nabha';
        }
    }
    
    function updateElementText(selector, text) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = text;
        }
    }
}

// Export functions for use in other scripts
window.DigitalLearningPlatform = {
    announceToScreenReader: window.announceToScreenReader,
    debounce: debounce,
    throttle: throttle
};
