// Navigation
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Scroll effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

// Smooth scroll
var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            if (mobileMenu) mobileMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// Skills animation
var skillBars = document.querySelectorAll('.skill-progress');
var skillsAnimated = false;

function animateSkills() {
    var skillsSection = document.getElementById('skills');
    if (!skillsSection) return;
    
    var sectionTop = skillsSection.getBoundingClientRect().top;
    var windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100 && !skillsAnimated) {
        skillsAnimated = true;
        for (var j = 0; j < skillBars.length; j++) {
            var width = skillBars[j].getAttribute('data-width');
            if (width) {
                skillBars[j].style.width = width + '%';
            }
        }
    }
}

window.addEventListener('scroll', animateSkills);
animateSkills();

// Contact form
var contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var btn = this.querySelector('button');
        var originalText = btn.innerHTML;
        
        btn.innerHTML = 'Sending...';
        btn.disabled = true;

        setTimeout(function() {
            btn.innerHTML = 'Sent!';
            btn.style.background = '#22c55e';
            contactForm.reset();
            
            setTimeout(function() {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// Parallax for orbs
var orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', function(e) {
    var mouseX = e.clientX / window.innerWidth;
    var mouseY = e.clientY / window.innerHeight;

    for (var k = 0; k < orbs.length; k++) {
        var speed = (k + 1) * 15;
        var x = (mouseX - 0.5) * speed;
        var y = (mouseY - 0.5) * speed;
        orbs[k].style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    }
});

// Reveal animations on scroll
function reveal() {
    var reveals = document.querySelectorAll('.skill-card, .project-card, .service-card, .section-header, .about-content, .contact-content');
    
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('revealed');
        }
    }
}

// Add CSS for reveal animation
var style = document.createElement('style');
style.textContent = `
    .skill-card, .project-card, .service-card, .section-header, .about-content, .contact-content {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease;
    }
    .revealed {
        opacity: 1;
        transform: translateY(0);
    }
    .skill-card:nth-child(1), .project-card:nth-child(1), .service-card:nth-child(1) { transition-delay: 0.1s; }
    .skill-card:nth-child(2), .project-card:nth-child(2), .service-card:nth-child(2) { transition-delay: 0.2s; }
    .skill-card:nth-child(3), .project-card:nth-child(3), .service-card:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(style);

window.addEventListener('scroll', reveal);
reveal(); // Initial call

// Tilt effect for cards
function initTilt() {
    var cards = document.querySelectorAll('.project-card, .service-card, .skill-card');
    
    for (var i = 0; i < cards.length; i++) {
        cards[i].addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            var centerX = rect.width / 2;
            var centerY = rect.height / 2;
            var rotateX = (y - centerY) / 10;
            var rotateY = (centerX - x) / 10;
            
            this.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
        });
        
        cards[i].addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    }
}

// Initialize tilt on desktop only
if (window.innerWidth > 768) {
    initTilt();
}

// Cursor following glow effect
document.addEventListener('mousemove', function(e) {
    var glow = document.querySelector('.hero-glow');
    if (!glow) {
        var newGlow = document.createElement('div');
        newGlow.className = 'hero-glow';
        newGlow.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(165,180,252,0.15) 0%, transparent 70%);
            pointer-events: none;
            z-index: 0;
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(newGlow);
        var glowEl = document.querySelector('.hero-glow');
        glowEl.style.left = (e.clientX - 150) + 'px';
        glowEl.style.top = (e.clientY - 150) + 'px';
    } else {
        glow.style.left = (e.clientX - 150) + 'px';
        glow.style.top = (e.clientY - 150) + 'px';
    }
});

// Add float animation to profile image
var profileImg = document.querySelector('.profile-img');
if (profileImg) {
    profileImg.style.animation = 'floatProfile 6s ease-in-out infinite';
    var style2 = document.createElement('style');
    style2.textContent = `
        @keyframes floatProfile {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
        }
    `;
    document.head.appendChild(style2);
}

// Add staggered animation to nav links
var navLinks = document.querySelectorAll('.nav-link');
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].style.opacity = '0';
    navLinks[i].style.animation = 'fadeInNav 0.5s ease forwards';
    navLinks[i].style.animationDelay = (i * 0.1 + 0.5) + 's';
}

var style3 = document.createElement('style');
style3.textContent = `
    @keyframes fadeInNav {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style3);

// Button ripple effect
var buttons = document.querySelectorAll('.btn');
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function(e) {
        var rect = this.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        
        var ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            width: 100px;
            height: 100px;
            left: ${x - 50}px;
            top: ${y - 50}px;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;
        
        var style4 = document.createElement('style');
        style4.textContent = `
            @keyframes rippleEffect {
                to { transform: scale(4); opacity: 0; }
            }
        `;
        document.head.appendChild(style4);
        
        this.appendChild(ripple);
        setTimeout(function() { ripple.remove(); }, 600);
    });
}

console.log('Portfolio loaded!');

