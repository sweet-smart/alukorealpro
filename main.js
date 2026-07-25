/* MAIN JS - Aluko Realty */
document.addEventListener('DOMContentLoaded', () => {

const preloader = document.getElementById('preloader');
if (preloader) {
setTimeout(() => {
preloader.classList.add('hidden');
setTimeout(() => { preloader.style.display = 'none'; }, 800);
}, 2000);
}

const nav = document.getElementById('mainNav');
function updateNav() {
if (window.scrollY > 80) nav.classList.add('scrolled');
else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

const progressBar = document.querySelector('.scroll-progress-bar');
function updateProgress() {
const h = document.documentElement.scrollHeight - window.innerHeight;
const p = (window.scrollY / h) * 100;
if (progressBar) progressBar.style.height = p + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });

const fadeEls = document.querySelectorAll('.fade-in-up');
const observer = new IntersectionObserver((entries) => {
entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

const counters = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
const el = entry.target;
const target = +el.getAttribute('data-count');
const suffix = el.textContent.includes('%') ? '%' : '+';
let current = 0;
const inc = target / 60;
const timer = setInterval(() => {
current += inc;
if (current >= target) { current = target; clearInterval(timer); }
el.textContent = Math.floor(current) + suffix;
}, 30);
countObserver.unobserve(el);
}
});
}, { threshold: 0.5 });
counters.forEach(c => countObserver.observe(c));

document.querySelectorAll('[data-tilt]').forEach(card => {
card.addEventListener('mousemove', (e) => {
const rect = card.getBoundingClientRect();
const x = e.clientX - rect.left;
const y = e.clientY - rect.top;
const cx = rect.width / 2;
const cy = rect.height / 2;
const rx = (y - cy) / cy * -4;
const ry = (x - cx) / cx * 4;
card.style.transform = 'perspective(800px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale3d(1.02,1.02,1.02)';
});
card.addEventListener('mouseleave', () => {
card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
});
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
contactForm.addEventListener('submit', (e) => {
e.preventDefault();
const btn = contactForm.querySelector('.btn-submit');
const orig = btn.textContent;
btn.textContent = 'Message Sent!';
btn.style.background = 'var(--champagne)';
setTimeout(() => { btn.textContent = orig; btn.style.background = ''; contactForm.reset(); }, 2500);
});
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
a.addEventListener('click', function(e) {
const target = document.querySelector(this.getAttribute('href'));
if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); }
});
});

});