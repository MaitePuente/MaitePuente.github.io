// Activar únicamente después de agregar el PDF en assets/cv/.
const cvAvailable = false;

if (cvAvailable) {
  document.querySelector('.cv-link').hidden = false;
  document.querySelector('.cv-pending').hidden = true;
}

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const mobile = window.matchMedia('(max-width: 1023px)');
const setMenu = (open) => {
  menuButton.setAttribute('aria-expanded', String(open));
  navLinks.hidden = !open;
};
const syncMenu = () => {
  menuButton.hidden = !mobile.matches;
  setMenu(!mobile.matches);
};
syncMenu();
mobile.addEventListener('change', syncMenu);
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});
navLinks.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !navLinks.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((section) => {
    section.classList.add('is-pending');
    observer.observe(section);
  });
}
