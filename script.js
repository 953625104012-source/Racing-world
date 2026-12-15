const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const notice = document.querySelector('#form-notice');
    if (form.reportValidity()) {
      notice.style.display = 'block';
      notice.textContent = 'Thanks for reaching out! This demo form is front-end only. Connect it to a form service or backend to receive messages.';
      form.reset();
    }
  });
}
