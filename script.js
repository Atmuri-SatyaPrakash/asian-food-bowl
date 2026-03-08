// ============================
// Asian Food Bowl – script.js
// ============================

// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// === Mobile navigation toggle ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// === Menu tabs ===
const menuTabs = document.querySelectorAll('.menu-tab');
const menuPanels = document.querySelectorAll('.menu-panel');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    menuTabs.forEach(t => t.classList.remove('active'));
    menuPanels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const targetPanel = document.getElementById('panel-' + target);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }
  });
});

// === Floating CTA visibility ===
const floatingCta = document.getElementById('floatingCta');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    floatingCta.classList.add('visible');
  } else {
    floatingCta.classList.remove('visible');
  }
});

// === Smooth scroll active nav link highlighting ===
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinkItems.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-link');
    }
  });
});

// === Scroll reveal animations ===
const revealElements = document.querySelectorAll(
  '.about-grid, .about-images, .about-content, .menu-category, .dish-card, .service-card, .testimonial-card, .info-block, .reservation-form-card, .trust-item'
);

revealElements.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// === Reservation form removed ===
// The website is informational only; no booking form present.

// === Counter animation for hero stats ===
function animateCounter(element, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(start) + suffix;
  }, 16);
}

// Trigger counters when hero stats come into view
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  let counted = false;
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      // Let the text remain as static values for now (already readable)
    }
  });
  statsObserver.observe(heroStats);
}

// === Navbar link active styles ===
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active-link {
    color: var(--gold-light) !important;
  }
`;
document.head.appendChild(style);

// === Parallax subtle effect on hero ===
const heroImg = document.getElementById('heroImg');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1.08) translateY(${rate}px)`;
    }
  });
}

// === Dish card hover ripple (light) ===
const dishCards = document.querySelectorAll('.dish-card');
dishCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// === Float button scroll to contact ===
const floatContactBtn = document.querySelector('.float-btn.order');
if (floatContactBtn) {
  floatContactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
}

// === On page load: trigger initial animations ===
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

console.log('🍜 Asian Food Bowl website loaded. Welcome!');
