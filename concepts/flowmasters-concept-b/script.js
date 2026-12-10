const menuButton = document.querySelector('.menu-button');
const primaryNav = document.querySelector('#primary-nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  primaryNav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
  menuButton.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
});

primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && primaryNav.classList.contains('open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    primaryNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (primaryNav.classList.contains('open') &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    primaryNav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900 && primaryNav.classList.contains('open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    primaryNav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }
});

document.querySelectorAll('.service-accordion article').forEach((item) => {
  const button = item.querySelector('button');
  button.addEventListener('click', () => {
    const open = item.classList.contains('open');
    document.querySelectorAll('.service-accordion article').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('button').setAttribute('aria-expanded', 'false');
      other.querySelector('i').textContent = '+';
    });
    if (!open) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('i').textContent = '−';
    }
  });
});

document.querySelectorAll('.service-jump a').forEach((link) => {
  link.addEventListener('click', () => {
    const article = document.querySelector(link.getAttribute('href'));
    if (!article) return;
    const button = article.querySelector('button');
    if (!article.classList.contains('open')) {
      button.click();
    }
  });
});

const form = document.querySelector('.quote-form');
const formNote = document.querySelector('.form-note');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    formNote.textContent = 'Please complete the required fields.';
    form.reportValidity();
    return;
  }
  formNote.textContent = 'Demonstration complete — this form has not sent or stored your information.';
});
