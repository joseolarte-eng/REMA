document.addEventListener('DOMContentLoaded', () => {
  const trackTruckBtn = document.getElementById('btn-track-truck');
  const mapeoSection = document.getElementById('mapeo');
  const navLinks = document.querySelectorAll('.nav-links a');

  const setActiveNav = (hash) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === hash);
    });
  };

  if (trackTruckBtn && mapeoSection) {
    trackTruckBtn.addEventListener('click', (event) => {
      event.preventDefault();
      mapeoSection.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', '#mapeo');
      setActiveNav('#mapeo');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setActiveNav(link.getAttribute('href'));
    });
  });
});