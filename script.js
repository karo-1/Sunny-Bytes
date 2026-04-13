/* ===========================
   SUNNY BYTES — SCRIPT.JS
   =========================== */

// ---- Navbar scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Mobile hamburger ----
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks     = document.getElementById('nav-links');

hamburgerBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Fruit filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const fruitCards = document.querySelectorAll('.fruit-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    fruitCards.forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        // Staggered re-entry animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'fadeInUp 0.45s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- Cart Toast ----
const cartToast   = document.getElementById('cart-toast');
const cartToastMsg = document.getElementById('cart-toast-msg');
let toastTimer;

function showToast(message) {
  clearTimeout(toastTimer);
  cartToastMsg.textContent = message;
  cartToast.classList.add('show');
  toastTimer = setTimeout(() => cartToast.classList.remove('show'), 3000);
}

// Add to cart buttons
const cartButtons = [
  { id: 'add-orange',     name: 'Valencia Orange' },
  { id: 'add-mango',      name: 'Alphonso Mango' },
  { id: 'add-strawberry', name: 'Garden Strawberry' },
  { id: 'add-kiwi',       name: 'Golden Kiwi' },
  { id: 'add-apple',      name: 'Gala Apple' },
  { id: 'add-lemon',      name: 'Sicilian Lemon' },
  { id: 'add-blueberry',  name: 'Wild Blueberry' },
  { id: 'add-pineapple',  name: 'Sweet Pineapple' },
];

cartButtons.forEach(({ id, name }) => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', () => {
      showToast(`${name} added to cart! 🛒`);
      btn.textContent = '✓ Added';
      btn.style.background = '#06d6a0';
      setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '';
      }, 2000);
    });
  }
});

// ---- Order form ----
const orderForm   = document.getElementById('order-form');
const formSuccess = document.getElementById('form-success');

if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fname    = document.getElementById('fname').value.trim();
    const email    = document.getElementById('email').value.trim();
    const boxType  = document.getElementById('box-type').value;

    if (!fname || !email || !boxType) {
      // Shake animation on missing fields
      [document.getElementById('fname'), document.getElementById('email'), document.getElementById('box-type')]
        .forEach(el => {
          if (!el.value.trim()) {
            el.style.borderColor = '#ff6b6b';
            el.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
              el.style.borderColor = '';
              el.style.animation = '';
            }, 1000);
          }
        });
      return;
    }

    // Simulate form submit
    const submitBtn = document.getElementById('submit-order-btn');
    submitBtn.textContent = 'Sending... 🌿';
    submitBtn.disabled = true;

    setTimeout(() => {
      orderForm.style.display = 'none';
      formSuccess.style.display = 'block';
    }, 1200);
  });
}

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll(
  '.about-card, .fruit-card, .why-card, .testimonial-card, .about-features li, .stat'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (Array.from(revealEls).indexOf(entry.target) % 8));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Shake animation (injected dynamically) ----
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-6px); }
    40%       { transform: translateX(6px); }
    60%       { transform: translateX(-4px); }
    80%       { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);

// ---- Smooth hero image loading ----
const heroImg = document.getElementById('hero-img');
if (heroImg) {
  heroImg.style.opacity = '0';
  heroImg.style.transition = 'opacity 0.8s ease';
  heroImg.addEventListener('load', () => {
    heroImg.style.opacity = '1';
  });
  if (heroImg.complete) heroImg.style.opacity = '1';
}

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        a.style.background = '';
      });
      const activeAnchor = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeAnchor) {
        activeAnchor.style.color = 'var(--green)';
        activeAnchor.style.background = 'rgba(45,106,79,0.07)';
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

console.log('🌿 Sunny Bytes loaded — fresh and eco-friendly!');
