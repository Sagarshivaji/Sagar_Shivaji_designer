(function () {
  const path = window.location.pathname.replace(/\\/g, '/');
  const cssUrl = path.includes('/work/design system/')
    ? '../../case-study-carousel.css'
    : path.includes('/work/')
      ? '../case-study-carousel.css'
      : 'case-study-carousel.css';

  if (!document.querySelector('link[href*="case-study-carousel.css"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    document.head.appendChild(link);
  }

  if (!document.querySelector('link[href*="Material+Symbols+Outlined"]')) {
    const iconLink = document.createElement('link');
    iconLink.rel = 'stylesheet';
    iconLink.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200';
    document.head.appendChild(iconLink);
  }

  document.querySelectorAll('section.section').forEach((section) => {
    const container = section.querySelector(':scope > .container.content-block');
    if (!container || container.classList.contains('case-study-split')) return;

    const heading = container.querySelector('h2');
    if (!heading) return;

    container.classList.add('case-study-split');
    const headingWrap = document.createElement('div');
    headingWrap.className = 'case-study-heading';

    const copyWrap = document.createElement('div');
    copyWrap.className = 'case-study-copy';

    const phase = heading.previousElementSibling;
    headingWrap.appendChild(heading);
    if (phase && phase.tagName === 'SPAN') headingWrap.insertBefore(phase, heading);

    Array.from(container.childNodes).forEach((node) => {
      if (headingWrap.contains(node)) return;
      copyWrap.appendChild(node);
    });

    container.appendChild(headingWrap);
    container.appendChild(copyWrap);
  });

  const splitStyle = document.createElement('style');
  splitStyle.textContent = `
    .case-study-split { display:grid; grid-template-columns:minmax(220px,.34fr) minmax(0,.66fr); column-gap:64px; align-items:start; }
    .case-study-heading { grid-column:1; }
    .case-study-heading h2 { margin:0; }
    .case-study-copy { grid-column:2; min-width:0; }
    @media(max-width:860px){ .case-study-split{display:block!important;} .case-study-heading{margin-bottom:28px;} }
  `;
  document.head.appendChild(splitStyle);

  const relatedGrid = document.querySelector('.related-case-studies .grid-3, .related-case-studies .related-grid, .related-case_studies .grid-3');

  if (relatedGrid) {
    relatedGrid.querySelectorAll('.other-card').forEach((card, index) => {
      if (index >= 3) {
        card.remove();
        return;
      }

      const href = (card.getAttribute('href') || '').split('/').pop();
      if (href === 'case-study-benchsales.html' || href === 'case-study-leadgenerator.html') {
        const imgBox = card.querySelector('.other-card-img');
        if (imgBox && !imgBox.classList.contains('is-locked-media')) {
          imgBox.classList.add('is-locked-media');
          if (!imgBox.querySelector('.nda-lock-badge')) {
            const badge = document.createElement('span');
            badge.className = 'nda-lock-badge';
            badge.setAttribute('aria-label', 'Confidential company work');
            badge.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">lock</span><span>Company Work · NDA</span>';
            imgBox.appendChild(badge);
          }
        }
      }
    });

    relatedGrid.querySelectorAll('.other-card .link-arrow').forEach((cta) => {
      if (!cta.querySelector('.material-symbols-outlined')) {
        const text = cta.textContent.trim();
        cta.innerHTML = `<span>${text}</span><span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>`;
      }
    });
  }
})();
