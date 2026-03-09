// ===== ATTENTE CHARGEMENT DOM =====
document.addEventListener('DOMContentLoaded', function() {
    initParticles();
    initScrollToTop();
    initIntersectionObserver();
    initTypingEffect();
    initRippleEffect();
    initClickHandlers();
    initVisitCounter();
    initImageParallax();
});

// ===== GÉNÉRATION PARTICULES =====
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Taille aléatoire
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Position aléatoire
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Animation aléatoire
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Opacité aléatoire
        particle.style.opacity = Math.random() * 0.3 + 0.2;
        
        particlesContainer.appendChild(particle);
    }
}

// ===== BOUTON SCROLL TOP =====
function initScrollToTop() {
    const scrollTop = document.getElementById('scrollTop');
    
    if (!scrollTop) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });
    
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
}

// ===== INTERSECTION OBSERVER =====
function initIntersectionObserver() {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animation spéciale pour les badges
                const badges = entry.target.querySelectorAll('.badge');
                badges.forEach((badge, index) => {
                    setTimeout(() => {
                        badge.style.animation = 'badgePulse 1s';
                        setTimeout(() => {
                            badge.style.animation = '';
                        }, 1000);
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '50px' });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===== EFFET TYPING =====
function initTypingEffect() {
    const title = document.querySelector('.title');
    if (!title) return;
    
    const originalText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500); // Délai réduit car pas de loader
}

// ===== EFFET RIPPLE =====
function initRippleEffect() {
    const cards = document.querySelectorAll('.info-item, .contact-card, .hobby-card, .info-list li');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ===== GESTIONNAIRES DE CLIC =====
function initClickHandlers() {
    // Copie dans le presse-papier
    document.querySelectorAll('[data-copy]').forEach(element => {
        element.addEventListener('click', function() {
            const textToCopy = this.dataset.copy;
            copyToClipboard(textToCopy);
        });
    });
    
    // Liens externes
    document.querySelectorAll('[data-link]').forEach(element => {
        element.addEventListener('click', function() {
            const link = this.dataset.link;
            window.open(link, '_blank');
        });
    });
    
    // Diplômes
    document.querySelectorAll('[data-diploma]').forEach(element => {
        element.addEventListener('click', function() {
            const diploma = this.dataset.diploma;
            showDiploma(diploma);
        });
    });
    
    // Compétences
    document.querySelectorAll('[data-skill]').forEach(element => {
        element.addEventListener('click', function() {
            const skill = this.dataset.skill;
            showSkill(skill);
        });
    });
    
    // Loisirs
    document.querySelectorAll('[data-hobby]').forEach(element => {
        element.addEventListener('click', function() {
            const hobby = this.dataset.hobby;
            showHobby(hobby);
        });
    });
}

// ===== COPIE PRESSE-PAPIER =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`Copié : ${text}`);
    }).catch(() => {
        showToast('Erreur de copie');
    });
}

// ===== AFFICHAGE TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// ===== AFFICHAGE DIPLÔME =====
function showDiploma(diplome) {
    showToast(`Diplôme : ${diplome}`);
    
    // Animation de confirmation
    const elements = document.querySelectorAll('.info-list li');
    elements.forEach(el => {
        if (el.textContent.includes(diplome)) {
            el.style.animation = 'none';
            el.offsetHeight;
            el.style.animation = 'slideInRight 0.5s';
        }
    });
}

// ===== AFFICHAGE COMPÉTENCE =====
function showSkill(skill) {
    showToast(`Compétence : ${skill}`);
    
    // Animation sur les badges
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        if (badge.textContent.includes(skill)) {
            badge.style.transform = 'scale(1.2)';
            setTimeout(() => {
                badge.style.transform = '';
            }, 500);
        }
    });
}

// ===== AFFICHAGE HOBBY =====
function showHobby(hobby) {
    showToast(`Activité : ${hobby}`);
}

// ===== COMPTEUR DE VISITES =====
function initVisitCounter() {
    let visitCount = localStorage.getItem('visitCount') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('visitCount', visitCount);
    
    setTimeout(() => {
        if (visitCount === 1) {
            showToast('👋 Bienvenue sur mon CV !');
        } else {
            showToast(`👋 Bon retour ! (Visite #${visitCount})`);
        }
    }, 1500); // Délai réduit
    
    // Détection hors ligne
    if (!navigator.onLine) {
        showToast('📡 Mode hors ligne');
    }
}

// ===== PARALLAXE SUR LA PHOTO =====
function initImageParallax() {
    const profileImg = document.getElementById('profileImg');
    if (!profileImg) return;
    
    profileImg.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) / centerX * 10;
        const deltaY = (y - centerY) / centerY * 10;
        
        this.style.transform = `scale(1.1) rotate(${deltaX}deg) translate(${deltaX}px, ${deltaY}px)`;
    });
    
    profileImg.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
}

// ===== GESTIONNAIRE D'ERREUR IMAGE =====
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'https://via.placeholder.com/180x180?text=MF';
    }
}, true);

// ===== PERFORMANCE - IMAGES LAZY LOAD =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== DÉTECTION THÈME SYSTÈME =====
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Optionnel : ajouter une classe pour le mode sombre
    // document.body.classList.add('dark-mode');
}

// ===== EXPOSITION DES FONCTIONS GLOBALES =====
window.copyToClipboard = copyToClipboard;
window.showToast = showToast;
window.showDiploma = showDiploma;
window.showSkill = showSkill;
window.showHobby = showHobby;
window.scrollToTop = scrollToTop;