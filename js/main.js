document.documentElement.classList.add('js');

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function setMenuOpen(isOpen) {
  mainNav.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(!mainNav.classList.contains('is-open'));
});

mainNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('.reveal').forEach((element) => {
  const siblings = [...element.parentElement.children].filter((child) => child.classList.contains('reveal'));
  element.style.transitionDelay = `${siblings.indexOf(element) * 200}ms`;
  revealObserver.observe(element);
});

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  const status = contactForm.querySelector('.contact-form__status');
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Form submission failed');
      window.location.href = 'thank-you.html';
    } catch (error) {
      status.hidden = false;
      submitButton.disabled = false;
      submitButton.textContent = 'Send message';
    }
  });
}
