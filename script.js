// Fast section navigation - Optimized for performance
const sections = document.querySelectorAll('section, footer');
const navLinks = document.querySelectorAll('a[href^="#"]');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');
let currentSection = null;

function setBodyThemeBySection(sectionId) {
    const body = document.body;
    if (!body) {
        return;
    }

    body.classList.remove('bg-about', 'bg-skills', 'bg-projects', 'bg-contact');

    if (sectionId === 'skills') {
        body.classList.add('bg-skills');
    } else if (sectionId === 'projects') {
        body.classList.add('bg-projects');
    } else if (sectionId === 'contact') {
        body.classList.add('bg-contact');
    } else {
        body.classList.add('bg-about');
    }
}

function setActiveSection(targetId) {
    const fallbackSection = document.querySelector('#about');
    const targetElement = document.querySelector(targetId) || fallbackSection;
    if (!targetElement) {
        return;
    }

    if (currentSection) {
        currentSection.classList.remove('active-section');
    }

    requestAnimationFrame(() => {
        targetElement.classList.add('active-section');
        currentSection = targetElement;
        setBodyThemeBySection(targetElement.id);
    });
}

function closeMobileMenu() {
    if (!menuToggle || !navMenu) {
        return;
    }

    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('nav-open');
}

window.addEventListener('DOMContentLoaded', () => {
    const initialHash = window.location.hash || '#about';
    setActiveSection(initialHash);
});

// Efficient section switching
navLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        if (targetId !== window.location.hash) {
            window.history.replaceState(null, '', targetId);
        }

        if (document.querySelector(targetId) !== currentSection) {
            setActiveSection(targetId);
        }

        closeMobileMenu();
        window.scrollTo(0, 0);
    });
});

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const willOpen = !navMenu.classList.contains('nav-open');
        navMenu.classList.toggle('nav-open', willOpen);
        menuToggle.classList.toggle('is-open', willOpen);
        menuToggle.setAttribute('aria-expanded', String(willOpen));
    });
}

// Form submission handling - Google Form Integration
const contactForm = document.getElementById('contactForm');

if (contactForm) {
contactForm.addEventListener('submit', function(e) {
    // Form will submit to Google Form via hidden iframe
    // Show success message after short delay
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        e.preventDefault();
        showMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Get submit button
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin btn-icon"></i>';
    
    // Wait for form submission to complete (via iframe)
    const formElement = this;
    setTimeout(() => {
        // Reset form
        formElement.reset();
        
        // Show success message
        showMessage(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon.`, 'success');
        
        // Update button
        submitBtn.innerHTML = 'Message Sent ✅';
        
        // Restore button after 2 seconds
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }, 2000);
    }, 1000);
});
}

// Helper function to show messages below form
function showMessage(text, type) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message--${type}`;
    messageDiv.textContent = text;
    
    // Add styles
    messageDiv.style.cssText = `
        margin-top: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        text-align: center;
        animation: slideIn 0.3s ease-out;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
        color: ${type === 'success' ? '#10b981' : '#ef4444'};
        border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'};
    `;
    
    // Insert after form
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transition = 'opacity 0.3s';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality for skills section
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
    
    // Add animation to skill cards on scroll
    const skillCards = document.querySelectorAll('.skill-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    skillCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });
    
    // Add a typing effect to the name
    const nameElement = document.querySelector('.name-highlight');
    const originalText = nameElement.textContent;
    nameElement.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            nameElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
});
