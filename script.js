const menuButton = document.querySelector('.menu');
const navigationLinks = document.querySelector('.links');

menuButton.addEventListener('click', () => {
  const isOpen = navigationLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

navigationLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigationLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-note').textContent =
      'Thanks for your enquiry. Please email contact@saifgroupuk.com and our team will be in touch.';
    contactForm.reset();
  });
}

const projectFilterForm = document.querySelector('#project-filters');
if (projectFilterForm) {
  const projectCards = [...document.querySelectorAll('.portfolio-card')];
  const projectCount = document.querySelector('#project-count');
  const noProjectsMessage = document.querySelector('#no-projects');
  const resetFiltersButton = document.querySelector('#filter-reset');

  const applyProjectFilters = () => {
    const status = projectFilterForm.elements.status.value;
    const type = projectFilterForm.elements.type.value;
    const location = projectFilterForm.elements.location.value;
    let visibleProjects = 0;

    projectCards.forEach((card) => {
      const matches =
        (!status || card.dataset.status === status) &&
        (!type || card.dataset.type === type) &&
        (!location || card.dataset.location === location);

      card.hidden = !matches;
      if (matches) visibleProjects += 1;
    });

    projectCount.textContent = `${visibleProjects} project${visibleProjects === 1 ? '' : 's'}`;
    noProjectsMessage.hidden = visibleProjects !== 0;
    resetFiltersButton.hidden = !status && !type && !location;
  };

  projectFilterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    applyProjectFilters();
  });

  resetFiltersButton.addEventListener('click', () => {
    projectFilterForm.reset();
    applyProjectFilters();
  });
}
