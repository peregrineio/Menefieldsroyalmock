/* ===========================
   MRC - Menefield's Royal Cleaning
   v1.1 - Clean & Elegant
   =========================== */

// Sticky header
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav
const toggle = document.getElementById('mobileToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

// Spring-in scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.spring-in').forEach(el => observer.observe(el));

// Subtle hero sparkles only
const heroSparkles = document.getElementById('sparkles');
if (heroSparkles) {
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle-float';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 6 + 's';
    s.style.animationDuration = (4 + Math.random() * 4) + 's';
    const size = 2 + Math.random() * 2;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    heroSparkles.appendChild(s);
  }
}

// Booking form
const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '&#10003; Request Sent!';
    btn.style.background = '#4CAF50';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = 'Request Free Estimate';
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3000);
  });
}
