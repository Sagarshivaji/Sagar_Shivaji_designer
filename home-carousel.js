(function () {
  if (!document.querySelector('link[href*="Material+Symbols+Outlined"]')) {
    const iconLink = document.createElement('link');
    iconLink.rel = 'stylesheet';
    iconLink.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200';
    document.head.appendChild(iconLink);
  }

  const sections = [
    { selector: '#ux .grid-2', initialCount: 4, labelMore: 'See more', labelFewer: 'See fewer' },
    { selector: '#apps .grid-2', initialCount: 2, labelMore: 'See more', labelFewer: 'See fewer' },
    { selector: '#posters .grid-3', initialCount: 3, labelMore: 'See more', labelFewer: 'See fewer' },
    { selector: '#art .grid-3', initialCount: 3, labelMore: 'See more', labelFewer: 'See fewer' }
  ];

  sections.forEach(({ selector, initialCount, labelMore, labelFewer }) => {
    const grid = document.querySelector(selector);
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll(':scope > .card'));
    if (cards.length <= initialCount) return;

    let expanded = false;

    const toggleWrap = document.createElement('div');
    toggleWrap.className = 'see-more-wrap';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn-see-more';
    toggleBtn.setAttribute('aria-expanded', 'false');

    const renderState = () => {
      cards.forEach((card, index) => {
        const shouldHide = !expanded && index >= initialCount;
        card.classList.toggle('is-collapsed-card', shouldHide);
        card.setAttribute('aria-hidden', String(shouldHide));
      });
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.innerHTML = expanded
        ? `<span>${labelFewer}</span><span class="material-symbols-outlined" aria-hidden="true">expand_less</span>`
        : `<span>${labelMore}</span><span class="material-symbols-outlined" aria-hidden="true">expand_more</span>`;
    };

    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      renderState();
    });

    toggleWrap.appendChild(toggleBtn);
    grid.insertAdjacentElement('afterend', toggleWrap);
    renderState();
  });
})();
