/* ==========================================================================
   PORTFOLIO INTERACTIONS & DYNAMIC RENDERING
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. RENDER DYNAMIC SECTIONS FROM PORTFOLIO_DATA
     ------------------------------------------------------------------------ */
  function renderProficiencyTiers() {
    const container = document.getElementById('proficiency-bar');
    if (!container || !window.PORTFOLIO_DATA) return;

    container.innerHTML = PORTFOLIO_DATA.proficiencyTiers
      .map(
        (tier, idx) => `
        <div class="tier-card reveal reveal-delay-${idx + 1}">
          <div class="tier-title"><i class="${tier.icon}"></i> ${tier.title}</div>
          <div class="tier-items">${tier.items}</div>
        </div>`
      )
      .join('');
  }

  function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container || !window.PORTFOLIO_DATA) return;

    container.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (block, idx) => `
        <article class="skill-block reveal reveal-delay-${(idx % 4) + 1}">
          <div class="skill-head">
            <div class="skill-icon"><i class="${block.icon}"></i></div>
            <h3>${block.title}</h3>
          </div>
          <p>${block.desc}</p>
          <div class="skill-tags">
            ${block.tags
              .map(
                (t) =>
                  `<span class="skill-tag${t.highlight ? ' highlight' : ''}">${t.label}</span>`
              )
              .join('')}
          </div>
        </article>`
      )
      .join('');
  }

  function renderCertifications() {
    const container = document.getElementById('certs-grid');
    if (!container || !window.PORTFOLIO_DATA) return;

    container.innerHTML = PORTFOLIO_DATA.certifications
      .map(
        (cert, idx) => `
        <a href="${cert.url}" target="_blank" rel="noopener noreferrer"
           class="cert-card reveal reveal-delay-${(idx % 4) + 1}">
          <div>
            <div class="cert-top">
              <span class="cert-issuer"><i class="fab fa-hackerrank"></i> ${cert.issuer}</span>
              <span class="cert-level ${cert.levelClass}">${cert.level}</span>
            </div>
            <h3 class="cert-name" style="margin-top: 14px;">${cert.name}</h3>
          </div>
          <span class="cert-link">
            Xem chứng chỉ <i class="fas fa-arrow-up-right-from-square"></i>
          </span>
        </a>`
      )
      .join('');
  }

  function renderProjectFilters(activeCategory) {
    const container = document.getElementById('project-filters');
    if (!container || !window.PORTFOLIO_DATA) return;

    container.innerHTML = PORTFOLIO_DATA.projectCategories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? PORTFOLIO_DATA.projects.length
            : PORTFOLIO_DATA.projects.filter((p) => p.category === cat.id).length;
        const isActive = cat.id === activeCategory;
        return `
          <button type="button" class="filter-btn${isActive ? ' active' : ''}" data-filter="${cat.id}">
            ${cat.label} <span class="filter-count">${count}</span>
          </button>`;
      })
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        renderProjectFilters(filter);
        renderProjects(filter);
      });
    });
  }

  function renderProjects(filter = 'all') {
    const container = document.getElementById('projects-grid');
    if (!container || !window.PORTFOLIO_DATA) return;

    const list =
      filter === 'all'
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

    container.innerHTML = list
      .map((p, idx) => {
        const isFeatured = p.featured && filter === 'all';
        const thumbContent = p.image
          ? `<img src="${p.image}" alt="${p.alt}" loading="lazy">`
          : `<div class="project-thumb-generated">
               <div class="gen-icon"><i class="${p.generatedIcon || 'fas fa-code'}"></i></div>
               <div class="gen-caption">${p.generatedCaption || p.title}</div>
             </div>`;

        const linksHtml = p.links
          .map(
            (l) => `
            <a href="${l.url}" target="_blank" rel="noopener noreferrer"
               class="project-link${l.type === 'secondary' ? ' secondary' : ''}">
              <i class="${l.icon}"></i> ${l.label}
            </a>`
          )
          .join('');

        return `
          <article class="project-card${isFeatured ? ' featured' : ''} reveal reveal-delay-${(idx % 3) + 1}">
            <div class="project-thumb">
              <span class="project-cat-badge">${p.categoryLabel}</span>
              ${thumbContent}
            </div>
            <div class="project-body">
              <div class="project-meta-row">
                <span class="project-number">Dự án ${p.number}</span>
                ${p.version ? `<span class="project-version">${p.version}</span>` : ''}
              </div>
              <h3 class="project-title">${p.title}</h3>
              <div class="project-tags">
                ${p.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join('')}
              </div>
              <p class="project-desc">${p.desc}</p>
              <div class="project-links-row">${linksHtml}</div>
            </div>
          </article>`;
      })
      .join('');

    observeReveals();
  }

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function observeReveals() {
    const els = document.querySelectorAll('.reveal:not(.active)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('active'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
    }

    els.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL, ACTIVE NAV SPY, PROGRESS BAR & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    const header = document.getElementById('header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');
    const sections = Array.from(document.querySelectorAll('section[id]'));

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 36);
      if (backToTop) backToTop.classList.toggle('visible', y > 480);

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      // Active navigation link spy
      let currentId = '';
      for (const sec of sections) {
        if (y >= sec.offsetTop - 160) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        const target = link.getAttribute('href').slice(1);
        link.classList.toggle('active', target === currentId && target !== 'contact');
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (!hamburger || !navMenu) return;

    function closeMenu() {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     5. AMBIENT PARTICLES CANVAS (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initParticles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 768 ? 24 : 44;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      o: Math.random() * 0.45 + 0.12
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(91, 223, 138, ${p.o})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(91, 223, 138, ${0.065 * (1 - dist / 115)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderProficiencyTiers();
    renderSkills();
    renderCertifications();
    renderProjectFilters('all');
    renderProjects('all');
    observeReveals();
    initScrollUI();
    initMobileNav();
    initParticles();
  });
})();
