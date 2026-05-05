/* ═══════════════════════════════════════════════
   REVIORA MOTORS — JS V1
   ═══════════════════════════════════════════════ */

const navbar    = document.getElementById('navbar');
const heroBg    = document.getElementById('heroBg');
const heroContent = document.getElementById('heroContent');

/* ── Navbar scroll effect ── */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Hero entrance + parallax ── */
window.addEventListener('load', () => {
  heroContent.classList.add('visible');
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight && heroBg) {
    heroBg.style.transform = `translateY(${scrollY * 0.28}px)`;
  }
}, { passive: true });

/* ── Scroll reveal (Intersection Observer) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Smooth scroll pour les liens internes ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Formulaire de contact ── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.cta-btn');
  const original = btn.textContent;
  btn.textContent = 'Message envoyé ✓';
  btn.style.borderColor = '#4CAF50';
  btn.style.color = '#4CAF50';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.borderColor = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
}
