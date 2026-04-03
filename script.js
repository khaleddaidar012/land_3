// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== PARTICLE BACKGROUND =====
(function createParticles() {
  const container = document.getElementById('particles');
  const count = 40;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    dot.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      border-radius:50%;
      left:${x}%;top:${y}%;
      background:rgba(${Math.random()>0.5?'108,58,255':'255,107,53'},${Math.random()*0.4+0.1});
      animation: floatParticle ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    container.appendChild(dot);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%   { transform: translate(0, 0) scale(1); opacity: 0.3; }
      100% { transform: translate(${randomRange(-60, 60)}px, ${randomRange(-60, 60)}px) scale(1.5); opacity: 0.8; }
    }
  `;
  document.head.appendChild(style);

  function randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }
})();

// ===== INTERSECTION OBSERVER – REVEAL ANIMATIONS =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ===== TESTIMONIALS DOTS =====
(function setupDots() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('tDots');

  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dotsContainer.appendChild(dot);
  });

  // On scroll/hover, update active dot
  const track = document.getElementById('testimonialsTrack');
  const dots = document.querySelectorAll('.t-dot');

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = Array.from(cards).indexOf(entry.target);
        dots.forEach(d => d.classList.remove('active'));
        if (dots[idx]) dots[idx].classList.add('active');
      }
    });
  }, { threshold: 0.6, root: null });

  cards.forEach(c => cardObserver.observe(c));
})();

// ===== SMOOTH COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
  const suffix = el.textContent.replace(/[0-9.]/g, '').trim();
  const prefix = el.textContent.match(/^\+/) ? '+' : '';
  const duration = 1800;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const scrolled = window.scrollY;
  const heroContent = hero.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.18}px)`;
    heroContent.style.opacity = Math.max(1 - scrolled / 600, 0);
  }
});

// ===== BANNER TILT EFFECT =====
document.querySelectorAll('.banner-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) translateY(-10px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});
