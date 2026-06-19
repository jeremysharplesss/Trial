// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('done'), 350);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ===== HAMBURGER =====
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    mobileMenu.setAttribute('aria-hidden', !open);
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });
}

// ===== HERO PARTICLES =====
(() => {
  const fx = document.querySelector('.hero-bg-fx');
  if (!fx) return;
  const count = window.innerWidth < 600 ? 14 : 26;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    const size = 2 + Math.random() * 4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.bottom = (Math.random() * 20 - 10) + '%';
    p.style.animationDuration = (10 + Math.random() * 14) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    fx.appendChild(p);
  }
})();

// ===== COUNTER ANIMATION =====
let countered = false;
function runCounters() {
  if (countered) return;
  const bar = document.querySelector('.stats-bar');
  if (bar && bar.getBoundingClientRect().top < window.innerHeight * 0.92) {
    countered = true;
    document.querySelectorAll('.counter').forEach(el => {
      const target = +el.dataset.target;
      const step   = target / (1800 / 16);
      let c = 0;
      const tick = () => {
        c += step;
        if (c < target) { el.textContent = Math.ceil(c).toLocaleString(); requestAnimationFrame(tick); }
        else { el.textContent = target.toLocaleString(); }
      };
      tick();
    });
  }
}
window.addEventListener('scroll', runCounters, { passive: true });
runCounters();

// ===== SCROLL REVEAL =====
(() => {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => obs.observe(el));
})();

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const a = item.querySelector('.faq-a');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!wasOpen) {
      item.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// ===== FORMS =====
const WA_NUMBER = '919179818227';

const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name    = document.getElementById('eq-name').value.trim();
    const phone   = document.getElementById('eq-phone').value.trim();
    const service = document.getElementById('eq-service').value;
    const budget  = document.getElementById('eq-budget').value;
    const msg     = document.getElementById('eq-msg').value.trim();

    const waMsg =
      `New Project Enquiry — Webloft\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Service needed: ${service || 'Not specified'}\n` +
      `Budget: ${budget || 'Not specified'}\n` +
      `Details: ${msg || 'Not specified'}\n\n` +
      `Sent from website`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`, '_blank');

    const s = document.getElementById('eq-success');
    if (s) {
      s.style.display = 'block';
      setTimeout(() => s.style.display = 'none', 6000);
    }
    this.reset();
  });
}
