// Fonction pour afficher ou masquer la fenêtre de contact
function toggleContact() {
    const modal = document.getElementById('contact-modal');
    
    if (modal.style.display === 'flex') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'flex';
    }
}

// Fonctions pour la Lightbox (Zoom image)
function openLightbox(imgElement) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgElement.src;
    lightbox.style.display = 'flex';
    setTimeout(() => lightbox.classList.add('active'), 10);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    setTimeout(() => lightbox.style.display = 'none', 300);
}

// Fermer la fenêtre si l'utilisateur clique en dehors de la boîte
window.onclick = function(event) {
    const modal = document.getElementById('contact-modal');
    const lightbox = document.getElementById('lightbox');
    if (event.target === modal || event.target === lightbox) {
        modal.style.display = 'none';
        if (lightbox) closeLightbox();
    }
}

// Gallery Carousel Navigation
document.addEventListener('DOMContentLoaded', () => {
    const carouselContainers = document.querySelectorAll('.gallery-carousel-container');

    carouselContainers.forEach(container => {
        const galleryGrid = container.querySelector('.gallery-grid');
        const prevBtn = container.querySelector('.gallery-nav-btn.prev-btn');
        const nextBtn = container.querySelector('.gallery-nav-btn.next-btn');

        if (galleryGrid && prevBtn && nextBtn) {
            // Calcul dynamique de la distance de défilement (largeur item + gap)
            const getScrollDistance = () => {
                const firstItem = galleryGrid.querySelector('.gallery-item');
                return firstItem ? firstItem.offsetWidth + 20 : 320;
            };

            prevBtn.addEventListener('click', () => {
                galleryGrid.scrollBy({ left: -getScrollDistance(), behavior: 'smooth' });
            });

            nextBtn.addEventListener('click', () => {
                galleryGrid.scrollBy({ left: getScrollDistance(), behavior: 'smooth' });
            });

            // Défilement automatique pour les conteneurs avec la classe 'auto-scroll'
            if (container.classList.contains('auto-scroll')) {
                let autoScrollInterval;
                const startAutoScroll = () => {
                    autoScrollInterval = setInterval(() => {
                        // Si on arrive à la fin, on revient au début, sinon on défile à droite
                        if (galleryGrid.scrollLeft + galleryGrid.clientWidth >= galleryGrid.scrollWidth - 10) {
                            galleryGrid.scrollTo({ left: 0, behavior: 'smooth' });
                        } else {
                            galleryGrid.scrollBy({ left: getScrollDistance(), behavior: 'smooth' });
                        }
                    }, 4000); // Défilement toutes les 4 secondes
                };

                startAutoScroll();

                // Pause le défilement lors du survol de la souris
                container.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
                container.addEventListener('mouseleave', startAutoScroll);
            }
        }
    });
});

// Menu mobile hamburger
function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    if (navLinks && hamburger) {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    }
}

// Fermer le menu mobile quand on clique sur un lien ou en dehors
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    
    if (navLinks && hamburger) {
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
        
        // Fermer si clic en dehors du menu et du hamburger
        document.addEventListener('click', (event) => {
            if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});

// Animations au défilement (Scroll Reveal)
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Cesse d'observer une fois affiché
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });
    
    reveals.forEach(el => revealObserver.observe(el));
});
