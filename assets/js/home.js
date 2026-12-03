/**
 * Tredex - Home Page Script
 * Handles: Hero Slider, Pricing Preview Layers, Plan Toggles, Scroll Animations
 * Safe for multi-page architecture (gracefully exits if elements are missing)
 */
(function() {
  'use strict';

  // 🔹 Safe DOM Helpers
  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => [...document.querySelectorAll(sel)];

  // =========================================
  // 🔹 MODULE 1: HERO SLIDER
  // =========================================
  const initHeroSlider = () => {
    const hero = qs('.hero');
    if (!hero) return;

    const slides = qsa('.hero__slide');
    const dots = qsa('.hero__dot');
    const counter = qs('#slideCounter');
    const arrows = qsa('.hero__arrow');
    let current = 0;
    let interval;

    const update = (idx) => {
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      if (counter) counter.textContent = `${idx + 1} / ${slides.length}`;
      current = idx;
    };

    const next = () => update((current + 1) % slides.length);
    const reset = () => { clearInterval(interval); interval = setInterval(next, 7000); };

    // Arrow navigation
    if (arrows[0]) arrows[0].addEventListener('click', () => {
      update((current - 1 + slides.length) % slides.length);
      reset();
    });
    if (arrows[1]) arrows[1].addEventListener('click', () => { next(); reset(); });

    // Dot navigation
    dots.forEach((dot, idx) => dot.addEventListener('click', () => { update(idx); reset(); }));

    // Hover pause
    hero.addEventListener('mouseenter', () => clearInterval(interval));
    hero.addEventListener('mouseleave', reset);

    // Keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (!document.activeElement.closest('.hero')) return;
      if (e.key === 'ArrowLeft') { update((current - 1 + slides.length) % slides.length); reset(); }
      if (e.key === 'ArrowRight') { next(); reset(); }
    });

    reset();
  };

  // =========================================
  // 🔹 MODULE 2: PRICING PREVIEW LAYER SYSTEM
  // =========================================
  const initPricingPreview = () => {
    const exploreBtn = qs('#explorePackagesBtn');
    const packagesGrid = qs('#pricingPackages');
    const cards = qsa('.package-card');
    const panels = {
      startup: qs('#servicesPanelStartup'),
      zoom: qs('#servicesPanelZoom'),
      hatch: qs('#servicesPanelHatch')
    };
    const bottomSheet = qs('#servicesBottomSheet');
    const sheetTitle = qs('#bottomSheetTitle');
    const sheetContent = qs('#bottomSheetServices');
    const sheetCta = qs('#bottomSheetCta');
    const sheetClose = qs('#closeBottomSheet');
    const progressSteps = qsa('.pricing-progress__step');

    if (!exploreBtn || !packagesGrid) return;

    const servicesData = {
      startup: ['Store Setup (Shopify)', 'Theme Installation & Customization', 'Essential Pages', 'Product Upload (up to 20)', 'Payment Gateway Setup', 'Mobile Optimization', 'Basic SEO Setup'],
      zoom: ['Advanced SEO Strategy', 'Product Page Optimization', 'Meta Ads Setup & Management', 'Pixel Integration & Tracking', 'Google Analytics Setup', 'Traffic Strategy & Targeting'],
      hatch: ['Conversion Rate Optimization (CRO)', 'Sales Funnel Optimization', 'Email Marketing Automation', 'A/B Testing Framework', 'Upsell/Cross-sell Systems', 'Customer Retention Strategy']
    };

    const icons = { startup: 'fa-rocket', zoom: 'fa-chart-line', hatch: 'fa-bullseye' };

    // Layer 1 → Layer 2
    exploreBtn.addEventListener('click', () => {
      packagesGrid.classList.add('visible');
      packagesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      progressSteps[0]?.classList.add('completed');
      progressSteps[1]?.classList.add('active');
    });

    const closeAllPanels = () => {
      Object.values(panels).forEach(p => p?.classList.remove('active'));
      cards.forEach(c => c.classList.remove('active'));
      bottomSheet?.classList.remove('active');
      document.body.classList.remove('menu-open');
    };

    const showMobileSheet = (pkg) => {
      if (!bottomSheet) return;
      sheetTitle.innerHTML = `<i class="fas ${icons[pkg]}"></i> ${pkg.toUpperCase()} SERVICES`;
      sheetCta.href = `Pricing.html?plan=${pkg}`;
      sheetContent.innerHTML = servicesData[pkg].map((s, i) => `
        <div class="service-item">
          <input type="checkbox" id="${pkg}-${i}" disabled>
          <label for="${pkg}-${i}">${s}</label>
        </div>
      `).join('');
      bottomSheet.classList.add('active');
      document.body.classList.add('menu-open');
    };

    // Package card clicks
    cards.forEach(card => {
  card.addEventListener('click', (e) => {

    // Prevent conflict with modal button
    if (e.target.closest('.package-card__btn')) return;

    if (e.target.closest('.services-panel__cta')) return;

    const pkg = card.dataset.package;

    closeAllPanels();

    card.classList.add('active');

    if (panels[pkg]) {
      panels[pkg].classList.add('active');
    }

    if (window.innerWidth <= 768) {
      showMobileSheet(pkg);
    }

    progressSteps[1]?.classList.add('completed');
    progressSteps[2]?.classList.add('active');
  });
});
   

    sheetClose?.addEventListener('click', closeAllPanels);
    bottomSheet?.addEventListener('click', e => e.target === bottomSheet && closeAllPanels());
    window.addEventListener('resize', () => window.innerWidth > 768 && closeAllPanels());
  };

  // =========================================
  // 🔹 MODULE 3: HOMEPAGE PLAN TOGGLES
  // =========================================
  const initPlanToggles = () => {
    qsa('.plan-card').forEach(card => {
      const btn = card.querySelector('.plan-card__toggle');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const icon = btn.querySelector('i');
        const isActive = card.classList.contains('active');

        // Close all
        qsa('.plan-card').forEach(c => {
          c.classList.remove('active');
          const ic = c.querySelector('.plan-card__toggle i');
          ic?.classList.remove('fa-minus');
          ic?.classList.add('fa-plus');
        });

        // Toggle current
        if (!isActive) {
          card.classList.add('active');
          icon.classList.remove('fa-plus');
          icon.classList.add('fa-minus');
        }
      });
    });
  };

  // =========================================
  // 🔹 MODULE 4: SCROLL ANIMATIONS (Intersection Observer)
  // =========================================
  const initScrollAnimations = () => {
    const targets = qsa('.card, .plan-card, .portfolio-card, .process__step, .package-card');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target); // Performance: stop observing after animation
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    targets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  };

  // =========================================
  // 🔹 INITIALIZATION
  // =========================================
  const init = () => {
    initHeroSlider();
    initPricingPreview();
    initPlanToggles();
    initScrollAnimations();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();