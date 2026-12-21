const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

if (new URLSearchParams(window.location.search).get('sent') === '1') {
  const hireSent = document.getElementById('hireSent');
  if (hireSent) hireSent.hidden = false;
}

const hireForm = document.getElementById('hireForm');
const hireSubmit = document.getElementById('hireSubmit');
if (hireForm && hireSubmit) {
  const idleLabel = hireSubmit.textContent;
  const resetSubmit = () => {
    hireSubmit.disabled = false;
    hireSubmit.classList.remove('is-loading');
    hireSubmit.removeAttribute('aria-busy');
    hireSubmit.textContent = idleLabel;
  };

  // Fires only after the browser's required/email validation passes.
  hireForm.addEventListener('submit', (event) => {
    if (hireSubmit.disabled) {
      event.preventDefault();
      return;
    }
    hireSubmit.disabled = true;
    hireSubmit.classList.add('is-loading');
    hireSubmit.setAttribute('aria-busy', 'true');
    hireSubmit.textContent = 'Sending…';
  });

  // Re-enable if the visitor comes back with the Back button (page restored from cache).
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resetSubmit();
  });
}
