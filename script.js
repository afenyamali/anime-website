const faqItems = document.querySelectorAll('.faq-item');
const yearEl = document.getElementById('year');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    faqItems.forEach((entry) => {
      entry.classList.remove('open');
      entry.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
