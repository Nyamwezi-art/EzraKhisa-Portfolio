const sidebar = document.querySelector('.sidebar');
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebarBackdrop = document.querySelector('.sidebar-backdrop');

const closeSidebar = () => {
  sidebar?.classList.remove('is-open');
  sidebarBackdrop?.classList.remove('is-open');
  sidebarToggle?.setAttribute('aria-expanded', 'false');
  sidebarToggle?.setAttribute('aria-label', 'Open sidebar');
};

sidebarToggle?.addEventListener('click', () => {
  const isOpen = sidebarToggle.getAttribute('aria-expanded') === 'true';
  sidebar?.classList.toggle('is-open', !isOpen);
  sidebarBackdrop?.classList.toggle('is-open', !isOpen);
  sidebarToggle.setAttribute('aria-expanded', String(!isOpen));
  sidebarToggle.setAttribute('aria-label', isOpen ? 'Open sidebar' : 'Close sidebar');
});

sidebarBackdrop?.addEventListener('click', closeSidebar);

const sectionLinks = [...document.querySelectorAll('.side-link')];
sectionLinks.forEach((link) => link.addEventListener('click', closeSidebar));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach((link) => {
      link.classList.toggle('active', link.hash === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-25% 0px -65% 0px' });

document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();
