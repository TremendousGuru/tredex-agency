/**
 * Tredex - Shared Application Script
 * Handles: Mobile Menu, Header Scroll, Active Nav, State Cleanup, Smooth Scroll, Audit Form
 * Safe for multi-page architecture (gracefully exits if elements are missing)
 * Designed to work with inline onclick="closeMobileMenu()" handlers in HTML
 */
(function() {
  'use strict';

  // 🔹 Safe DOM Helpers
  const qs = (selector) => document.querySelector(selector);
  const qsa = (selector) => [...document.querySelectorAll(selector)];

  // =========================================
  // 🔹 MODULE 1: MOBILE MENU SYSTEM
  // =========================================
  const initMobileMenu = () => {
    const toggle = qs('#mobileToggle');
    const menu = qs('#mobileMenu');
    const overlay = qs('#mobileOverlay');
    
    // Exit early if menu elements don't exist on this page
    if (!toggle || !menu || !overlay) return;

    // Expose to window for inline HTML onclick="closeMobileMenu()" compatibility
    // ⚠️ IMPORTANT: Keep these exact names to match existing HTML inline handlers
    window.openMobileMenu = () => {
      menu.classList.add('active');
      overlay.classList.add('active');
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-hidden', 'false');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
    };

    window.closeMobileMenu = () => {
      menu.classList.remove('active');
      overlay.classList.remove('active');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
    };

    window.toggleMobileMenu = () => {
      menu.classList.contains('active') ? window.closeMobileMenu() : window.openMobileMenu();
    };

    // Event Listeners
    toggle.addEventListener('click', window.toggleMobileMenu);
    overlay.addEventListener('click', window.closeMobileMenu);
    
    // Escape key closes menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('active')) window.closeMobileMenu();
    });

    // Auto-close when clicking navigation links or CTA buttons (delayed for animation)
    qsa('.mobile-menu__link, .mobile-menu__btn').forEach(link => {
      link.addEventListener('click', () => setTimeout(window.closeMobileMenu, 200));
    });
  };

  // =========================================
  // 🔹 MODULE 2: HEADER SCROLL EFFECT
  // =========================================
  const initHeaderScroll = () => {
    const header = qs('.header');
    if (!header) return;

    const handleScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };

    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run once to set initial state on page load
  };

  // =========================================
  // 🔹 MODULE 3: ACTIVE NAVIGATION HIGHLIGHTER
  // =========================================
  const updateActiveNav = () => {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    
    // Map actual filenames to data-page attributes
    const pageMap = {
      'index.html': 'home',
      'Pricing.html': 'pricing',
      'portfolio.html': 'portfolio',
      'blog.html': 'blog',
      'about.html': 'about',
      'start-project.html': 'start'
    };

    const currentPage = pageMap[path] || 'home';
    
    qsa('.nav__link, .mobile-menu__link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === currentPage);
    });
  };

  // =========================================
  // 🔹 MODULE 4: STATE CLEANUP (Prevents stuck UI)
  // =========================================
  const cleanupOnLoad = () => {
    // Clear lingering menu/overlay states from previous page visits or cache
    document.body.classList.remove('menu-open');
    qsa('.mobile-menu.active, .mobile-overlay.active, .mobile-toggle.active').forEach(el => {
      el.classList.remove('active');
    });
    
    const toggle = qs('#mobileToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  };

  // =========================================
  // 🔹 MODULE 5: SMOOTH ANCHOR SCROLL (Fallback)
  // =========================================
  const initSmoothScroll = () => {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return; // Ignore bare "#" links
      
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update URL without page reload
        window.history.pushState(null, '', `#${targetId}`);
      }
    });
  };

  // =========================================
  // 🔹 MODULE 6: FREE AUDIT FORM (Formspree + WhatsApp)
  // =========================================
  const initAuditForm = () => {
    const auditForm = qs('#auditForm');
    if (!auditForm) return;

    auditForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(auditForm);
      const storeUrl = formData.get('store_url') || 'Not provided';
      const email = formData.get('email') || 'Not provided';

      const submitBtn = auditForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      
      // Loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';

      try {
        const response = await fetch(auditForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          // Show success UI
          const formContainer = qs('#auditFormContainer');
          const successContainer = qs('#auditSuccessContainer');
          
          if (formContainer) formContainer.style.display = 'none';
          if (successContainer) successContainer.style.display = 'block';

          // WhatsApp redirect after brief delay
          setTimeout(() => {
            const message = `Hi TREDEX, I just requested a free audit.\n\n🌐 Store: ${storeUrl}\n📧 Email: ${email}`;
            const waUrl = `https://wa.me/2348106109492?text=${encodeURIComponent(message)}`;
            window.open(waUrl, '_blank', 'noopener,noreferrer');
          }, 1500);

        } else {
          // Formspree returned error
          const errorData = await response.json().catch(() => ({}));
          console.error('[TREDEX] Formspree error:', errorData);
          alert('Submission failed. Please try again or contact us directly on WhatsApp.');
        }

      } catch (error) {
        console.error('[TREDEX] Network error:', error);
        alert('Network error. Please check your connection and try again.');
      } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  };

  // =========================================
  // 🔹 INITIALIZATION ORCHESTRATOR
  // =========================================
  const init = () => {
    cleanupOnLoad();
    updateActiveNav();
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initAuditForm(); // Initialize audit form submission
  };

  // Run when DOM is ready (handles both deferred scripts and inline execution)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();