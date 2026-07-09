const yearEl = document.getElementById('year');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const backToTop = document.getElementById('backToTop');
const loadingScreen = document.querySelector('.loading-screen');
const revealItems = document.querySelectorAll('.reveal');
const typingText = document.getElementById('typingText');
const searchInput = document.querySelector('.search-input');
const projectCards = document.querySelectorAll('.project-card');
const contactForm = document.querySelector('.contact-form');

const storedTheme = localStorage.getItem('portfolio-theme') || 'dark';
document.body.setAttribute('data-theme', storedTheme);
if (themeToggle) {
  themeToggle.textContent = storedTheme === 'dark' ? '☀' : '☾';
}

if (loadingScreen) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 700);
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
    themeToggle.textContent = nextTheme === 'dark' ? '☀' : '☾';
  });
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const navLinks = document.querySelectorAll('.nav-link');
const currentPage = document.body.dataset.page;
navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (href && href.includes(currentPage)) {
    link.classList.add('active');
  }
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

const titles = ['Web Developer', 'Future Full-Stack Developer', 'Aspiring Game Developer'];
let titleIndex = 0;
let characterIndex = 0;

function typeText() {
  if (typingText) {
    typingText.textContent = titles[titleIndex].slice(0, characterIndex);
    characterIndex += 1;

    if (characterIndex > titles[titleIndex].length) {
      setTimeout(() => {
        characterIndex = 0;
        titleIndex = (titleIndex + 1) % titles.length;
        typeText();
      }, 1200);
      return;
    }

    setTimeout(typeText, 90);
  }
}

typeText();

window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.style.display = window.scrollY > 400 ? 'grid' : 'none';
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();
    projectCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'block' : 'none';
    });
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = contactForm.querySelector('input[type="text"]');
    const emailInput = contactForm.querySelector('input[type="email"]');
    const messageInput = contactForm.querySelector('textarea');

    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      alert('Please fill in your name, email, and message before submitting.');
      return;
    }

    if (!emailInput.value.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    alert('Thanks for reaching out! Your message has been captured.');
    contactForm.reset();
  });
}
