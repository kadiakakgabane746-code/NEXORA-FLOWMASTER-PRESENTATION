const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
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
