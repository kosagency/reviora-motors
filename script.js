/* ═══════════════════════════════════════════════
   REVIORA MOTORS — JS V2
   GSAP 3 + ScrollTrigger
   ═══════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════════
   ÉTATS INITIAUX — établis avant tout paint
   ══════════════════════════════════════ */
gsap.set('.hero-eyebrow',        { opacity: 0, y: 14 });
gsap.set('.hero-title .char',    { opacity: 0, y: 52, rotateX: -75 });
gsap.set('.hero-sub',            { opacity: 0, y: 14 });
gsap.set('#heroContent .cta-btn',{ opacity: 0, y: 14 });
gsap.set('.hero-car-wrap',       { opacity: 0, y: 28 });
gsap.set('.hero-spec',           { opacity: 0, y: 10 });

/* ══════════════════════════════════════
   NAVBAR — transparente → solide au scroll
   ══════════════════════════════════════ */
ScrollTrigger.create({
  start:       'top -80',
  onEnter:     () => document.getElementById('navbar').classList.add('scrolled'),
  onLeaveBack: () => document.getElementById('navbar').classList.remove('scrolled'),
});

/* ══════════════════════════════════════
   HERO — Timeline d'entrée
   ══════════════════════════════════════ */
const heroTl = gsap.timeline({ delay: 0.2, defaults: { ease: 'power3.out' } });

heroTl
  .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.55 })
  .to('.hero-title .char', {
    opacity: 1, y: 0, rotateX: 0,
    stagger: 0.036,
    duration: 0.68,
  }, '-=0.2')
  .to('.hero-sub',             { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
  .to('#heroContent .cta-btn', { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
  .to('.hero-car-wrap', { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out' }, 0.35)
  .to('.hero-spec', {
    opacity: 1, y: 0,
    stagger: 0.12,
    duration: 0.65,
    ease: 'power2.out',
  }, '-=0.6');

/* ══════════════════════════════════════
   HERO — Parallax voiture au scroll
   ══════════════════════════════════════ */
gsap.to('.hero-car-wrap', {
  yPercent: 18,
  ease: 'none',
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   'bottom top',
    scrub: 1.2,
  },
});

/* Specs s'estompent en scrollant */
gsap.to('.hero-spec', {
  opacity: 0, y: -16,
  ease: 'none',
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   '28% top',
    scrub: true,
  },
});

/* ══════════════════════════════════════
   SCROLL REVEALS GÉNÉRIQUES
   ══════════════════════════════════════ */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.95,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start:   'top 87%',
      toggleActions: 'play none none none',
    },
  });
});

/* ══════════════════════════════════════
   SECTION VÉHICULES — animation par scène
   ══════════════════════════════════════ */
gsap.utils.toArray('.vehicle-scene').forEach(scene => {
  const card = scene.querySelector('.vehicle-card');
  const info = scene.querySelector('.vehicle-info');

  gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start:   'top 72%',
      toggleActions: 'play none none none',
    },
  })
  .from(card, {
    opacity: 0, y: 60, duration: 1.1, ease: 'power2.out',
    onComplete() { gsap.set(card, { clearProps: 'transform' }); },
  })
  .from(info, { opacity: 0, y: 28, duration: 0.75, ease: 'power2.out' }, '-=0.4');
});

/* ══════════════════════════════════════
   SMOOTH SCROLL INTERNE
   ══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════════════
   FORMULAIRE DE CONTACT
   ══════════════════════════════════════ */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.cta-btn');
  const original = btn.textContent;
  btn.textContent = 'Message envoyé ✓';
  btn.style.borderColor = '#4CAF50';
  btn.style.color       = '#4CAF50';
  setTimeout(() => {
    btn.textContent   = original;
    btn.style.borderColor = '';
    btn.style.color       = '';
    e.target.reset();
  }, 3000);
}
