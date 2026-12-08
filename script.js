if (location.hostname === '127.0.0.1') {
  location.replace(`${location.protocol}//localhost:${location.port}${location.pathname}${location.search}${location.hash}`);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.site-nav a')];

const setActiveLink = () => {
  const current = sections.reduce((active, section) =>
    window.scrollY >= section.offsetTop - 160 ? section.id : active, 'home');
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();
