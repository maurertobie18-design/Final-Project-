const nav = document.getElementById('mainNav');
const toggle = document.getElementById('menuToggle');
const links = [...document.querySelectorAll('.nav-link')];
const pages = [...document.querySelectorAll('.page')];

function showPage(id, updateHash = true) {
  const target = document.getElementById(id);
  if (!target || !target.classList.contains('page')) return;
  pages.forEach(page => page.classList.toggle('active', page.id === id));
  links.forEach(link => {
    const selected = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  if (updateHash && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const id = link.getAttribute('href').slice(1);
    if (document.getElementById(id)?.classList.contains('page')) {
      event.preventDefault();
      showPage(id);
    }
  });
});

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

window.addEventListener('popstate', () => showPage(location.hash.slice(1) || 'home', false));
const initial = location.hash.slice(1);
showPage(pages.some(page => page.id === initial) ? initial : 'home', false);
