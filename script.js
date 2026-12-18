// ── EDITORIAL PRELOADER (SAMPLE) ──
window.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const counter = document.getElementById('preloader-counter');
  const bar = document.getElementById('preloader-bar');
  const status = document.getElementById('preloader-status');
  if (!preloader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (counter) counter.textContent = '100%';
      if (bar) bar.style.width = '100%';
      if (status) status.textContent = 'WELCOME';
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 300);
    } else {
      if (counter) counter.textContent = String(progress).padStart(2, '0') + '%';
      if (bar) bar.style.width = progress + '%';
    }
  }, 45);
});

// ── ANIMATED SKILL BARS ──
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const targetWidth = bar.dataset.width + '%';
        setTimeout(() => { bar.style.width = targetWidth; }, 200);
      });
      skillBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-visual-card').forEach(card => skillBarObserver.observe(card));

// ── READING PROGRESS BAR ──
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
});

// ── BACK TO TOP BUTTON ──
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── COPY EMAIL TOAST ──
function copyEmail() {
  navigator.clipboard.writeText('hrshtchakraborty@gmail.com').then(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  });
}

// ── ANIMATED STAT COUNTER ──
function animateCount(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const target = parseInt(num.textContent);
        animateCount(num, target, 1000);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statBar = document.querySelector('.stat-bar');
if (statBar) statObserver.observe(statBar);

// ── SCROLL FADE-IN OBSERVER ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── SIMULATION FILTER TABS ──
function filterSims(category, btnEl) {
  const cards = document.querySelectorAll('.flip-card');
  const buttons = document.querySelectorAll('#simulations .filter-btn');

  buttons.forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');

  cards.forEach(card => {
    const matches = category === 'all' || card.dataset.simCategory === category;
    if (matches) {
      card.style.display = 'block';
      requestAnimationFrame(() => card.classList.add('visible'));
    } else {
      card.style.display = 'none';
    }
  });
}

// Click to toggle flip on mobile/tablet or when hint clicked
document.addEventListener('click', (e) => {
  const hint = e.target.closest('.flip-hint-pill');
  if (hint) {
    const card = hint.closest('.flip-card');
    if (card) {
      card.classList.toggle('flipped');
    }
  }
});

// ── PROJECT FILTER TABS ──
function filterProjects(category, btnEl) {
  const cards = document.querySelectorAll('.project-card');
  const buttons = document.querySelectorAll('#projects .filter-btn');

  buttons.forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');

  cards.forEach(card => {
    const matches = category === 'all' || card.dataset.category === category;
    if (matches) {
      card.style.display = 'flex';
      requestAnimationFrame(() => card.classList.add('visible'));
    } else {
      card.style.display = 'none';
    }
  });
}

// ── SLIDE-OPEN LETTER ACCORDION DRAWERS ──
function toggleDrawer(el) {
  el.classList.toggle('open');
  const indicator = el.querySelector('.letter-toggle-indicator');
  if (indicator) {
    indicator.textContent = el.classList.contains('open') ? 'Close Details \u2191' : 'View Sessions \u2193';
  }
}
