// ─── NAV SCROLL ───
const navbar = document.getElementById('navbar');
function updateNavOnScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    navbar.classList.remove('light');
  } else {
    navbar.classList.remove('scrolled');
    navbar.classList.add('light');
  }
}

window.addEventListener('scroll', updateNavOnScroll);
// run on load to set correct state
updateNavOnScroll();

// ─── MOBILE NAV ───
function openMobileNav() { document.getElementById('mobileNav').classList.add('open'); }
function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); }

// ─── SCROLL REVEAL ───
const revealElements = document.querySelectorAll('.reveal, .diferencial-card, .masonry-item, .timeline-item, .processo-step, .depoimento-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
revealElements.forEach(el => observer.observe(el));

// ─── FAQ ───
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── PARALLAX HERO ───
const heroImage = document.querySelector('.hero-img-main');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;

  if (heroImage && scrolled < window.innerHeight) {
    heroImage.style.transform =
      `scale(1.05) translateY(${scrolled * 0.08}px)`;
  }
});

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── PROCESS STEPS STAGGER ───
const steps = document.querySelectorAll('.processo-step');
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.2 });
steps.forEach(s => stepObserver.observe(s));

// ─── MASONRY STAGGER ───
const masonryItems = document.querySelectorAll('.masonry-item');
const masonryObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
masonryItems.forEach(m => masonryObs.observe(m));
