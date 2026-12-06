// Efeito de rolagem na Navbar e suavização da imagem do Hero
const navbar = document.getElementById('navbar');
const heroBg = document.getElementById('hero-bg-img');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function handleScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
        if (scrollY > 36) {
            navbar.classList.add('bg-parchment-100/90', 'backdrop-blur-md', 'border-clay-500/25', 'shadow-sm');
            navbar.classList.remove('bg-transparent', 'border-transparent');
        } else {
            navbar.classList.remove('bg-parchment-100/90', 'backdrop-blur-md', 'border-clay-500/25', 'shadow-sm');
            navbar.classList.add('bg-transparent', 'border-transparent');
        }
    }

    if (heroBg && !prefersReducedMotion) {
        const progress = Math.min(scrollY / 460, 1);
        heroBg.style.opacity = 1 - (progress * 0.55);
        heroBg.style.filter = `blur(${progress * 4}px)`;
    }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Controle do Menu Mobile
function toggleMobileMenu(forceClose = false) {
    if (!mobileMenu || !mobileMenuBtn) return;
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    const nextState = forceClose ? false : !isExpanded;

    mobileMenuBtn.setAttribute('aria-expanded', String(nextState));
    mobileMenu.classList.toggle('hidden', !nextState);
    if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle('hidden', nextState);
        menuIconClose.classList.toggle('hidden', !nextState);
    }
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
}

document.querySelectorAll('#mobile-menu a').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
});

// Controle dos Modais de Biografia
let lastFocusedElement = null;

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    lastFocusedElement = document.activeElement;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        const content = modal.querySelector('.modal-content');
        if (content) content.classList.remove('scale-95');
        const closeBtn = modal.querySelector('button[aria-label="Fechar"]');
        if (closeBtn) closeBtn.focus();
    });
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.add('opacity-0');
    const content = modal.querySelector('.modal-content');
    if (content) content.classList.add('scale-95');
    document.body.classList.remove('overflow-hidden');

    setTimeout(() => {
        modal.classList.add('hidden');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }, 250);
}

window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
});

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal:not(.hidden)').forEach((modal) => {
            closeModal(modal.id);
        });
        toggleMobileMenu(true);
    }
});
